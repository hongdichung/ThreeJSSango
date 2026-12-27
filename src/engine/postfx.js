import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

/**
 * 輕量 SSAO（螢幕空間環境光遮蔽）Pass，搭配 WebGLRenderer + EffectComposer。
 * - 讀取 composer 讀取緩衝上（MSAA 解析後）的場景深度，不需額外的法線 pass
 * - 半解析度單通道算 AO（黃金角螺旋取樣，4x4 重複旋轉圖樣）
 * - 水平＋垂直雙邊模糊抵消旋轉雜訊，再依全解析度深度上採樣並乘到 HDR 顏色
 * 用來加深屋簷下、甲片接縫、兵士之間與腳邊的暗部。
 */

const SSAO_VERTEX = /* glsl */ `
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// 三個 shader 共用：一律用 texelFetch 取全解析度深度；半解析度像素 h 固定代表全解析度像素 2h
const SSAO_DEPTH_GLSL = /* glsl */ `
  uniform sampler2D tDepth;
  uniform float uNear;
  uniform float uFar;

  float rawDepth(ivec2 p) {
    return texelFetch(tDepth, clamp(p, ivec2(0), textureSize(tDepth, 0) - 1), 0).x;
  }

  // 1 / 視空間距離：平面在螢幕座標上呈線性，方便預測鄰點深度
  float invZFrom(float d) {
    return (uFar - d * (uFar - uNear)) / (uNear * uFar);
  }

  float invZAt(ivec2 p) {
    return invZFrom(rawDepth(p));
  }

  // 取兩側差值較小的一側作斜率，避免跨越輪廓
  float slopeAt(ivec2 p, ivec2 stepDir, float center) {
    float a = invZAt(p + stepDir) - center;
    float b = center - invZAt(p - stepDir);
    return abs(a) < abs(b) ? a : b;
  }

  // 與切平面預測值的相對差距越大，權重越低（門檻隨距離等比放寬）
  float depthWeight(float sampleInvZ, float expected, float center) {
    return max(0.0, 1.0 - abs(sampleInvZ - expected) / (center * 0.015));
  }
`;

const SSAO_AO_FRAGMENT = /* glsl */ `
  ${SSAO_DEPTH_GLSL}
  uniform vec4 uProj; // P00, P11, P20, P21
  uniform float uRadius;
  uniform float uIntensity;
  uniform float uMaxDistance;

  vec3 viewPosAt(ivec2 p) {
    vec2 ndc = (vec2(p) + 0.5) / vec2(textureSize(tDepth, 0)) * 2.0 - 1.0;
    float dist = 1.0 / invZAt(p);
    return vec3((ndc + uProj.zw) / uProj.xy * dist, -dist);
  }

  void main() {
    ivec2 h = ivec2(gl_FragCoord.xy);
    ivec2 p = h * 2;
    float depth = rawDepth(p);
    vec3 vp = viewPosAt(p);
    float dist = -vp.z;
    if (depth >= 0.99999 || dist > uMaxDistance) {
      gl_FragColor = vec4(1.0);
      return;
    }

    // 法線：每軸取深度差較小的一側算切線，方向固定朝 +x / +y
    vec3 l = viewPosAt(p - ivec2(1, 0));
    vec3 r = viewPosAt(p + ivec2(1, 0));
    vec3 d = viewPosAt(p - ivec2(0, 1));
    vec3 u = viewPosAt(p + ivec2(0, 1));
    vec3 ddxP = abs(r.z - vp.z) < abs(vp.z - l.z) ? r - vp : vp - l;
    vec3 ddyP = abs(u.z - vp.z) < abs(vp.z - d.z) ? u - vp : vp - d;
    vec3 normal = normalize(cross(ddxP, ddyP));

    // 4x4 重複圖樣（週期與模糊核寬一致，模糊後可完全抵消）
    ivec2 c = h & 3;
    float pattern = float((c.x * 4 + c.y * 7) & 15);
    float rot = pattern * 0.3926991;
    float jitter = fract(pattern * 0.3125 + 0.125);

    float fullH = float(textureSize(tDepth, 0).y);
    float radiusPx = clamp(uRadius * uProj.y * 0.5 * fullH / dist, 3.0, fullH * 0.08);
    float bias = 0.02 + dist * 0.0015;

    float occlusion = 0.0;
    for (int i = 0; i < SAMPLES; i++) {
      float t = (float(i) + jitter) / float(SAMPLES);
      float ang = float(i) * 2.3999632 + rot;
      vec2 offset = vec2(cos(ang), sin(ang)) * max(1.5, sqrt(t) * radiusPx);
      ivec2 q = p + ivec2(floor(offset + 0.5));
      if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, textureSize(tDepth, 0)))) continue;

      vec3 v = viewPosAt(q) - vp;
      float d2 = dot(v, v);
      float falloff = max(0.0, 1.0 - d2 / (uRadius * uRadius)); // 超出半徑不計，避免光暈
      occlusion += max(0.0, dot(v, normal) - bias) / sqrt(d2 + 0.0001) * falloff;
    }

    float fade = 1.0 - smoothstep(uMaxDistance * 0.55, uMaxDistance, dist);
    // 6.5 為取樣公式的內部校正係數（乘在建構子的 intensity 上）
    float ao = 1.0 - occlusion / float(SAMPLES) * uIntensity * 6.5 * fade;
    gl_FragColor = vec4(clamp(ao, 0.32, 1.0));
  }
`;

const SSAO_BLUR_FRAGMENT = /* glsl */ `
  ${SSAO_DEPTH_GLSL}
  uniform sampler2D tAO;
  uniform ivec2 uDirection;

  void main() {
    ivec2 h = ivec2(gl_FragCoord.xy);
    ivec2 p = h * 2;
    float center = invZAt(p);
    float slope = slopeAt(p, uDirection * 2, center);
    ivec2 maxH = textureSize(tAO, 0) - 1;

    float sum = 0.0;
    float wsum = 0.0;
    for (int i = -2; i <= 2; i++) {
      ivec2 q = clamp(h + uDirection * i, ivec2(0), maxH);
      // 兩端半權重：有效寬度為 4
      float w = (i == -2 || i == 2 ? 0.5 : 1.0) * depthWeight(invZAt(q * 2), center + slope * float(i), center);
      sum += texelFetch(tAO, q, 0).r * w;
      wsum += w;
    }
    gl_FragColor = vec4(wsum > 0.0 ? sum / wsum : texelFetch(tAO, h, 0).r);
  }
`;

const SSAO_COMPOSITE_FRAGMENT = /* glsl */ `
  ${SSAO_DEPTH_GLSL}
  uniform sampler2D tDiffuse;
  uniform sampler2D tAO;
  uniform float uMaxDistance;

  void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    vec4 color = texelFetch(tDiffuse, p, 0);
    float depth = rawDepth(p);
    float center = invZFrom(depth);

    // 天空與超過最大距離的像素原樣輸出
    if (depth >= 0.99999 || center * uMaxDistance < 1.0) {
      gl_FragColor = color;
      return;
    }

    vec2 grad = vec2(slopeAt(p, ivec2(1, 0), center), slopeAt(p, ivec2(0, 1), center));
    ivec2 base = p >> 1;
    ivec2 maxH = textureSize(tAO, 0) - 1;
    vec2 f = vec2(p & 1) * 0.5;

    float sum = 0.0;
    float wsum = 0.0;
    for (int y = 0; y < 2; y++) {
      for (int x = 0; x < 2; x++) {
        ivec2 q = min(base + ivec2(x, y), maxH);
        float bilinear = (x == 0 ? 1.0 - f.x : f.x) * (y == 0 ? 1.0 - f.y : f.y);
        float w = bilinear * depthWeight(invZAt(q * 2), center + dot(grad, vec2(q * 2 - p)), center);
        sum += texelFetch(tAO, q, 0).r * w;
        wsum += w;
      }
    }
    // 找不到深度相符的樣本（細長物、輪廓）時退回不遮蔽，避免黑邊
    float ao = (sum + 0.001) / (wsum + 0.001);

    // 亮部（bloom 來源）逐漸取消 AO
    float luma = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
    ao = mix(ao, 1.0, smoothstep(0.85, 1.15, luma));

    gl_FragColor = vec4(color.rgb * ao, color.a);
  }
`;

export class HeroSSAOPass extends Pass {
  constructor(camera, { radius = 0.6, intensity = 1.15, samples = 12, maxDistance = 70 } = {}) {
    super();
    this.camera = camera;
    this.needsSwap = true;

    const depthUniforms = {
      tDepth: { value: null },
      uNear: { value: 0.5 },
      uFar: { value: 250 },
    };
    const makeMaterial = (fragmentShader, uniforms, defines = {}) => new THREE.ShaderMaterial({
      defines,
      depthTest: false,
      depthWrite: false,
      uniforms: { ...depthUniforms, ...uniforms }, // 深度相關 uniform 由三個材質共用
      vertexShader: SSAO_VERTEX,
      fragmentShader,
    });

    this.depthUniforms = depthUniforms;
    this.aoMaterial = makeMaterial(SSAO_AO_FRAGMENT, {
      uProj: { value: new THREE.Vector4(1, 1, 0, 0) },
      uRadius: { value: radius },
      uIntensity: { value: intensity },
      uMaxDistance: { value: maxDistance },
    }, { SAMPLES: samples });
    this.blurMaterial = makeMaterial(SSAO_BLUR_FRAGMENT, {
      tAO: { value: null },
      uDirection: { value: new Int32Array([1, 0]) },
    });
    this.compositeMaterial = makeMaterial(SSAO_COMPOSITE_FRAGMENT, {
      tDiffuse: { value: null },
      tAO: { value: null },
      uMaxDistance: { value: maxDistance },
    });

    const targetOptions = {
      format: THREE.RedFormat,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: false,
    };
    this.aoTarget = new THREE.WebGLRenderTarget(1, 1, targetOptions);
    this.blurTarget = new THREE.WebGLRenderTarget(1, 1, targetOptions);

    this.fsQuad = new FullScreenQuad(this.aoMaterial);
  }

  // width/height 為已含 pixelRatio 的實際像素
  setSize(width, height) {
    const w = Math.max(1, Math.ceil(width / 2));
    const h = Math.max(1, Math.ceil(height / 2));
    this.aoTarget.setSize(w, h);
    this.blurTarget.setSize(w, h);
  }

  _draw(renderer, material, target) {
    this.fsQuad.material = material;
    renderer.setRenderTarget(target);
    this.fsQuad.render(renderer);
  }

  render(renderer, writeBuffer, readBuffer) {
    const oldTarget = renderer.getRenderTarget();
    const oldAutoClear = renderer.autoClear;
    renderer.autoClear = false;

    // 以實際緩衝尺寸為準（相同尺寸時 setSize 不做事）
    this.setSize(readBuffer.width, readBuffer.height);

    const camera = this.camera;
    const e = camera.projectionMatrix.elements;
    this.depthUniforms.tDepth.value = readBuffer.depthTexture;
    this.depthUniforms.uNear.value = camera.near;
    this.depthUniforms.uFar.value = camera.far;
    this.aoMaterial.uniforms.uProj.value.set(e[0], e[5], e[8], e[9]);

    this._draw(renderer, this.aoMaterial, this.aoTarget);

    const blur = this.blurMaterial.uniforms;
    blur.tAO.value = this.aoTarget.texture;
    blur.uDirection.value.set([1, 0]);
    this._draw(renderer, this.blurMaterial, this.blurTarget);
    blur.tAO.value = this.blurTarget.texture;
    blur.uDirection.value.set([0, 1]);
    this._draw(renderer, this.blurMaterial, this.aoTarget);

    const comp = this.compositeMaterial.uniforms;
    comp.tDiffuse.value = readBuffer.texture;
    comp.tAO.value = this.aoTarget.texture;
    const output = this.renderToScreen ? null : writeBuffer;
    if (this.clear) {
      renderer.setRenderTarget(output);
      renderer.clear();
    }
    this._draw(renderer, this.compositeMaterial, output);

    renderer.autoClear = oldAutoClear;
    renderer.setRenderTarget(oldTarget);
  }

  dispose() {
    this.aoMaterial.dispose();
    this.blurMaterial.dispose();
    this.compositeMaterial.dispose();
    this.aoTarget.dispose();
    this.blurTarget.dispose();
    this.fsQuad.dispose();
  }
}

/**
 * Shared GPU wind / march-bob animation for InstancedMesh materials (zero CPU cost per instance).
 * mode 'wind'  : sways vertices proportionally to their local height (trees, bamboo, banners)
 * mode 'march' : gently bobs each soldier instance with a per-instance phase
 */
export function applyInstancedAnimation(material, timeUniform, mode = 'wind', strength = 1) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uAnimTime = timeUniform;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uAnimTime;')
      .replace(
        '#include <begin_vertex>',
        mode === 'wind'
          ? `#include <begin_vertex>
            #ifdef USE_INSTANCING
              vec3 instPos = instanceMatrix[3].xyz;
            #else
              vec3 instPos = vec3(0.0);
            #endif
            float hW = max(0.0, position.y + 0.5);
            float gust = sin(uAnimTime * 1.7 + instPos.x * 0.63 + instPos.z * 0.41) * 0.6
                       + sin(uAnimTime * 3.1 + instPos.z * 1.3) * 0.25;
            transformed.x += gust * 0.05 * ${strength.toFixed(3)} * hW;
            transformed.z += cos(uAnimTime * 1.3 + instPos.x * 0.9) * 0.025 * ${strength.toFixed(3)} * hW;`
          : `#include <begin_vertex>
            #ifdef USE_INSTANCING
              vec3 instPos = instanceMatrix[3].xyz;
            #else
              vec3 instPos = vec3(0.0);
            #endif
            float ph = instPos.x * 1.73 + instPos.z * 2.31;
            transformed.y += abs(sin(uAnimTime * 2.6 + ph)) * 0.045 * ${strength.toFixed(3)};
            transformed.x += sin(uAnimTime * 1.3 + ph) * 0.02 * ${strength.toFixed(3)} * max(0.0, position.y);`
      );
  };
  material.customProgramCacheKey = () => `instanced_${mode}_${strength}`;
  return material;
}

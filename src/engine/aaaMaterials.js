import * as THREE from 'three';

/**
 * Desktop GPU (GTX 1060 6GB+) High-Definition Procedural PBR Material Library:
 * - 1024×1024 Sobel Tangent-Space RGB Normal Maps + Roughness + Metalness Maps
 * - 16x Anisotropic Filtering
 * - 512×512 HD Painted Heroic Faces & Warhorse Coat Fur Sheen
 * - 3D Curved Weapon Slash Ribbon Trail GLSL Shader
 * - High-Subdivision Curved Han Architecture with Dougong (斗拱) & Chiwen (鴟吻)
 */

const _cache = new Map();
const IS_DESKTOP_GPU = typeof window === 'undefined' || window.innerWidth > 820;
const TEX_1K = IS_DESKTOP_GPU ? 1024 : 512;
const TEX_512 = IS_DESKTOP_GPU ? 512 : 256;

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

/** 可重現的均勻亂數（0～1）。直接用 sin 當座標會集中在兩端，平鋪時在接縫堆成一條線 */
function scatter(v) {
  const s = Math.sin(v) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Re-use one generated 1K texture set for many tiling variants.
 * Cloned textures share the same image Source, so the GPU uploads each 1K map only once.
 */
function cloneWithRepeat(base, repeatX, repeatY) {
  const out = {};
  for (const [k, tex] of Object.entries(base)) {
    if (!tex || !tex.isTexture) continue;
    const t = tex.clone();
    t.repeat.set(repeatX, repeatY);
    t.needsUpdate = true;
    out[k] = t;
  }
  return out;
}

function cachedVariant(baseKey, key, repeatX, repeatY, build) {
  if (_cache.has(key)) return _cache.get(key);
  let base = _cache.get(baseKey);
  if (!base) {
    base = build();
    _cache.set(baseKey, base);
  }
  const out = cloneWithRepeat(base, repeatX, repeatY);
  _cache.set(key, out);
  return out;
}

/**
 * Seamless Wrap-Around 3×3 Sobel Heightmap -> RGB Tangent-Space Normal Map Converter
 */
export function heightCanvasToNormalTexture(heightCanvas, strength = 2.6, { repeatX = 1, repeatY = 1 } = {}) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const ctx = heightCanvas.getContext('2d');
  const src = ctx.getImageData(0, 0, w, h).data;

  const outCanvas = makeCanvas(w, h);
  const outCtx = outCanvas.getContext('2d');
  const outImg = outCtx.createImageData(w, h);
  const dst = outImg.data;

  const sampleH = (x, y) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255.0;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sampleH(x - 1, y - 1);
      const t = sampleH(x, y - 1);
      const tr = sampleH(x + 1, y - 1);
      const l = sampleH(x - 1, y);
      const r = sampleH(x + 1, y);
      const bl = sampleH(x - 1, y + 1);
      const b = sampleH(x, y + 1);
      const br = sampleH(x + 1, y + 1);

      const dX = tr + 2.0 * r + br - (tl + 2.0 * l + bl);
      const dY = bl + 2.0 * b + br - (tl + 2.0 * t + tr);

      let nx = -dX * strength;
      // CanvasTexture 預設 flipY：畫布往下等於 -v，故 v 方向的法線分量為 +dY（縫隙才會是凹的）
      let ny = dY * strength;
      let nz = 1.0;
      const invLen = 1.0 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const idx = (y * w + x) * 4;
      dst[idx] = Math.max(0, Math.min(255, Math.round((nx * 0.5 + 0.5) * 255)));
      dst[idx + 1] = Math.max(0, Math.min(255, Math.round((ny * 0.5 + 0.5) * 255)));
      dst[idx + 2] = Math.max(0, Math.min(255, Math.round((nz * 0.5 + 0.5) * 255)));
      dst[idx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  return finalizeTexture(outCanvas, { repeatX, repeatY, srgb: false });
}

/**
 * 1. 1K 山文甲 / 魚鱗鎖子鎧 (1024×1024 Chinese Mountain-Scale Lamellar Armor PBR)
 */
export function getArmorPBRTextures() {
  if (_cache.has('armor_1k')) return _cache.get('armor_1k');
  const size = TEX_1K;
  const diffC = makeCanvas(size, size);
  const heightC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);

  const dCtx = diffC.getContext('2d');
  const hCtx = heightC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  // Deep leather/chain backing
  dCtx.fillStyle = '#7a787e';
  dCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = '#181818';
  hCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#b8b8b8';
  rCtx.fillRect(0, 0, size, size);

  const cols = 12;
  const rows = 14;
  const cw = size / cols;
  const ch = size / rows;
  const radS = cw * 0.12;
  const radB = cw * 0.42;

  for (let r = -1; r <= rows; r++) {
    for (let c = -1; c <= cols; c++) {
      const ox = c * cw + (r % 2 === 0 ? 0 : cw * 0.5);
      const oy = r * ch;

      // Sculpted steel/lacquered lamellar plate diffuse
      const grad = dCtx.createLinearGradient(ox, oy, ox + cw * 0.3, oy + ch * 1.15);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.28, '#e6e4e0');
      grad.addColorStop(0.68, '#bcb8b0');
      grad.addColorStop(1, '#58534c');
      dCtx.fillStyle = grad;
      dCtx.beginPath();
      dCtx.roundRect(ox + cw * 0.05, oy + ch * 0.05, cw * 0.9, ch * 1.04, [radS, radS, radB, radB]);
      dCtx.fill();

      // Inner Mountain-Pattern (山文甲) raised ridge motif
      dCtx.strokeStyle = 'rgba(255, 232, 165, 0.58)';
      dCtx.lineWidth = Math.max(1.5, size / 360);
      dCtx.stroke();

      dCtx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
      dCtx.beginPath();
      dCtx.moveTo(ox + cw * 0.5, oy + ch * 0.2);
      dCtx.lineTo(ox + cw * 0.5, oy + ch * 0.78);
      dCtx.moveTo(ox + cw * 0.26, oy + ch * 0.52);
      dCtx.lineTo(ox + cw * 0.5, oy + ch * 0.32);
      dCtx.lineTo(ox + cw * 0.74, oy + ch * 0.52);
      dCtx.stroke();

      // Silk lacing cords (甲絛) & brass rivet studs
      dCtx.fillStyle = '#ffe08c';
      dCtx.beginPath();
      dCtx.arc(ox + cw * 0.28, oy + ch * 0.24, cw * 0.055, 0, Math.PI * 2);
      dCtx.arc(ox + cw * 0.72, oy + ch * 0.24, cw * 0.055, 0, Math.PI * 2);
      dCtx.fill();

      // Heightmap for crisp 3D Sobel Normal Map
      const hGrad = hCtx.createLinearGradient(ox, oy, ox, oy + ch * 1.02);
      hGrad.addColorStop(0, '#f0f0f0');
      hGrad.addColorStop(0.55, '#c4c4c4');
      hGrad.addColorStop(0.88, '#767676');
      hGrad.addColorStop(1, '#1a1a1a');
      hCtx.fillStyle = hGrad;
      hCtx.beginPath();
      hCtx.roundRect(ox + cw * 0.06, oy + ch * 0.06, cw * 0.88, ch * 0.98, [radS, radS, radB, radB]);
      hCtx.fill();

      // Raised center spine & rivets in heightmap
      hCtx.strokeStyle = '#ffffff';
      hCtx.lineWidth = Math.max(2, size / 280);
      hCtx.beginPath();
      hCtx.moveTo(ox + cw * 0.5, oy + ch * 0.2);
      hCtx.lineTo(ox + cw * 0.5, oy + ch * 0.78);
      hCtx.stroke();

      hCtx.fillStyle = '#ffffff';
      hCtx.beginPath();
      hCtx.arc(ox + cw * 0.28, oy + ch * 0.24, cw * 0.06, 0, Math.PI * 2);
      hCtx.arc(ox + cw * 0.72, oy + ch * 0.24, cw * 0.06, 0, Math.PI * 2);
      hCtx.fill();

      // Roughness map (polished metallic mirror center, rougher recesses)
      const rGrad = rCtx.createRadialGradient(
        ox + cw * 0.5, oy + ch * 0.45, cw * 0.05,
        ox + cw * 0.5, oy + ch * 0.5, cw * 0.55
      );
      rGrad.addColorStop(0, '#2a2a2a');
      rGrad.addColorStop(0.7, '#4a4a4a');
      rGrad.addColorStop(1, '#9a9a9a');
      rCtx.fillStyle = rGrad;
      rCtx.beginPath();
      rCtx.roundRect(ox + cw * 0.08, oy + ch * 0.08, cw * 0.84, ch * 0.9, [radS, radS, radB, radB]);
      rCtx.fill();
    }
  }

  // Micro-brushed forged metal scratches
  dCtx.strokeStyle = 'rgba(255,255,255,0.06)';
  dCtx.lineWidth = 1;
  for (let i = 0; i < 420; i++) {
    const sx = (Math.sin(i * 37.3) * 0.5 + 0.5) * size;
    const sy = (Math.cos(i * 91.7) * 0.5 + 0.5) * size;
    dCtx.beginPath();
    dCtx.moveTo(sx, sy);
    dCtx.lineTo(sx + 18, sy + 4);
    dCtx.stroke();
  }

  const normalMap = heightCanvasToNormalTexture(heightC, 3.1, { repeatX: 2, repeatY: 2 });
  const bumpMap = finalizeTexture(heightC, { repeatX: 2, repeatY: 2, srgb: false });
  const out = {
    map: finalizeTexture(diffC, { repeatX: 2, repeatY: 2, srgb: true }),
    normalMap,
    bumpMap,
    roughnessMap: finalizeTexture(roughC, { repeatX: 2, repeatY: 2, srgb: false }),
  };
  _cache.set('armor_1k', out);
  return out;
}

/**
 * 2. 1K 蜀錦織金雲紋布料 (1024×1024 Embroidered Imperial Silk & Gold Brocade PBR)
 */
export function getSilkBrocadeTextures() {
  if (_cache.has('silk_1k')) return _cache.get('silk_1k');
  const size = TEX_1K;
  const diffC = makeCanvas(size, size);
  const heightC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const hCtx = heightC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  dCtx.fillStyle = '#e6e1d8';
  dCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = '#747474';
  hCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#8e8e8e';
  rCtx.fillRect(0, 0, size, size);

  // Fine criss-cross silk twill weave threads
  const step = Math.max(4, Math.floor(size / 140));
  dCtx.strokeStyle = 'rgba(255,255,255,0.15)';
  dCtx.lineWidth = 1;
  hCtx.strokeStyle = '#929292';
  hCtx.lineWidth = 1;
  for (let i = -size; i < size * 2; i += step) {
    dCtx.beginPath();
    dCtx.moveTo(i, 0);
    dCtx.lineTo(i + size, size);
    dCtx.stroke();

    hCtx.beginPath();
    hCtx.moveTo(i, 0);
    hCtx.lineTo(i + size, size);
    hCtx.stroke();
  }

  // Woven gold cloud-dragon & coin-fret medallions (織金團花雲紋)
  const cell = size / 4;
  dCtx.strokeStyle = 'rgba(248, 212, 124, 0.56)';
  dCtx.lineWidth = Math.max(2, size / 320);
  hCtx.strokeStyle = '#e6e6e6';
  hCtx.lineWidth = Math.max(2, size / 320);
  rCtx.strokeStyle = '#383838';
  rCtx.lineWidth = Math.max(2, size / 320);

  for (let y = cell * 0.5; y < size; y += cell) {
    for (let x = cell * 0.5; x < size; x += cell) {
      for (const rad of [cell * 0.28, cell * 0.17, cell * 0.08]) {
        dCtx.beginPath();
        dCtx.arc(x, y, rad, 0, Math.PI * 2);
        dCtx.stroke();

        hCtx.beginPath();
        hCtx.arc(x, y, rad, 0, Math.PI * 2);
        hCtx.stroke();

        rCtx.beginPath();
        rCtx.arc(x, y, rad, 0, Math.PI * 2);
        rCtx.stroke();
      }
      // Four cardinal cloud scrolls
      for (let a = 0; a < 4; a++) {
        const ang = (a * Math.PI) / 2;
        const cx = x + Math.cos(ang) * cell * 0.22;
        const cy = y + Math.sin(ang) * cell * 0.22;
        dCtx.beginPath();
        dCtx.arc(cx, cy, cell * 0.07, 0, Math.PI * 2);
        dCtx.stroke();
        hCtx.beginPath();
        hCtx.arc(cx, cy, cell * 0.07, 0, Math.PI * 2);
        hCtx.stroke();
      }
    }
  }

  // Imperial gold key-fret hem border (回紋金邊)
  const hemH = Math.floor(size * 0.075);
  const hemY = size - Math.floor(size * 0.095);
  dCtx.fillStyle = 'rgba(242, 198, 96, 0.85)';
  dCtx.fillRect(0, hemY, size, hemH);
  dCtx.fillStyle = 'rgba(135, 38, 26, 0.55)';
  dCtx.fillRect(0, hemY - Math.floor(size * 0.018), size, Math.floor(size * 0.018));

  hCtx.fillStyle = '#e8e8e8';
  hCtx.fillRect(0, hemY, size, hemH);
  rCtx.fillStyle = '#2c2c2c';
  rCtx.fillRect(0, hemY, size, hemH);

  const normalMap = heightCanvasToNormalTexture(heightC, 1.9, { repeatX: 1, repeatY: 1 });
  const out = {
    map: finalizeTexture(diffC, { repeatX: 1, repeatY: 1, srgb: true }),
    normalMap,
    bumpMap: finalizeTexture(heightC, { repeatX: 1, repeatY: 1, srgb: false }),
    roughnessMap: finalizeTexture(roughC, { repeatX: 1, repeatY: 1, srgb: false }),
  };
  _cache.set('silk_1k', out);
  return out;
}

/**
 * 3. 1K 古建築琉璃筒瓦 (1024×1024 Glazed Han Barrel Roof Tiles PBR)
 */
export function getRoofTileTextures(repeatX = 4, repeatY = 3) {
  return cachedVariant('roof_1k_base', `roof_1k_${repeatX}_${repeatY}`, repeatX, repeatY, () => buildRoofTileTextures(1, 1));
}

function buildRoofTileTextures(repeatX, repeatY) {

  const size = TEX_1K;
  const diffC = makeCanvas(size, size);
  const heightC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const hCtx = heightC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  const ribCount = 16;
  const rw = size / ribCount;
  for (let i = 0; i < ribCount; i++) {
    const x = i * rw;
    const g = dCtx.createLinearGradient(x, 0, x + rw, 0);
    g.addColorStop(0, '#54504a');
    g.addColorStop(0.22, '#cfc9bf');
    g.addColorStop(0.48, '#ffffff');
    g.addColorStop(0.76, '#9c958b');
    g.addColorStop(1, '#3e3a35');
    dCtx.fillStyle = g;
    dCtx.fillRect(x, 0, rw, size);

    const hg = hCtx.createLinearGradient(x, 0, x + rw, 0);
    hg.addColorStop(0, '#161616');
    hg.addColorStop(0.2, '#888888');
    hg.addColorStop(0.5, '#f8f8f8');
    hg.addColorStop(0.8, '#888888');
    hg.addColorStop(1, '#161616');
    hCtx.fillStyle = hg;
    hCtx.fillRect(x, 0, rw, size);

    const rg = rCtx.createLinearGradient(x, 0, x + rw, 0);
    rg.addColorStop(0, '#969696');
    rg.addColorStop(0.5, '#343434');
    rg.addColorStop(1, '#969696');
    rCtx.fillStyle = rg;
    rCtx.fillRect(x, 0, rw, size);
  }

  // Overlapping horizontal barrel-tile lip steps
  const rowH = size / 10;
  for (let y = 0; y < size; y += rowH) {
    dCtx.fillStyle = 'rgba(18, 12, 10, 0.44)';
    dCtx.fillRect(0, y, size, Math.max(3, size / 130));
    dCtx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    dCtx.fillRect(0, y + Math.max(3, size / 130), size, Math.max(2, size / 220));

    hCtx.fillStyle = '#0a0a0a';
    hCtx.fillRect(0, y, size, Math.max(3, size / 140));
    hCtx.fillStyle = '#ffffff';
    hCtx.fillRect(0, y + Math.max(3, size / 140), size, Math.max(2, size / 240));
  }

  const normalMap = heightCanvasToNormalTexture(heightC, 3.4, { repeatX, repeatY });
  return {
    map: finalizeTexture(diffC, { repeatX, repeatY, srgb: true }),
    normalMap,
    bumpMap: finalizeTexture(heightC, { repeatX, repeatY, srgb: false }),
    roughnessMap: finalizeTexture(roughC, { repeatX, repeatY, srgb: false }),
  };
}

/**
 * 4. 1K 青石板古道 (1024×1024 Carved Han Flagstone Cobbles + Mossy Mortar PBR)
 */
export function getFlagstoneTextures(repeatX = 6, repeatY = 12) {
  return cachedVariant('flagstone_1k_base', `flagstone_1k_${repeatX}_${repeatY}`, repeatX, repeatY, () => buildFlagstoneTextures(1, 1));
}

function buildFlagstoneTextures(repeatX, repeatY) {

  const size = TEX_1K;
  const diffC = makeCanvas(size, size);
  const heightC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const hCtx = heightC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  // Deep mossy mortar bed
  dCtx.fillStyle = '#3c3a32';
  dCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = '#101010';
  hCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#e0e0e0';
  rCtx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const rh = size / rows;
  const cw = size / cols;
  const gap = Math.max(4, size / 140);

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset;
      const y = r * rh;
      const seed = Math.sin(r * 19.3 + c * 47.7) * 0.5 + 0.5;
      const shade = Math.floor(132 + seed * 38);
      const warm = Math.floor(125 + seed * 33);
      const cool = Math.floor(115 + seed * 29);

      const sGrad = dCtx.createLinearGradient(x, y, x + cw, y + rh);
      sGrad.addColorStop(0, `rgb(${shade + 12},${warm + 10},${cool + 8})`);
      sGrad.addColorStop(1, `rgb(${shade - 10},${warm - 10},${cool - 8})`);
      dCtx.fillStyle = sGrad;
      dCtx.beginPath();
      dCtx.roundRect(x + gap, y + gap, cw - gap * 2, rh - gap * 2, gap * 1.4);
      dCtx.fill();

      // Chiseled bevel highlight & moss edge
      dCtx.strokeStyle = 'rgba(255, 250, 238, 0.18)';
      dCtx.lineWidth = Math.max(1.5, size / 380);
      dCtx.stroke();

      const hVal = Math.floor(182 + seed * 56);
      hCtx.fillStyle = `rgb(${hVal},${hVal},${hVal})`;
      hCtx.beginPath();
      hCtx.roundRect(x + gap * 1.2, y + gap * 1.2, cw - gap * 2.4, rh - gap * 2.4, gap * 1.3);
      hCtx.fill();

      const rVal = Math.floor(88 + seed * 60);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.beginPath();
      rCtx.roundRect(x + gap * 1.3, y + gap * 1.3, cw - gap * 2.6, rh - gap * 2.6, gap * 1.2);
      rCtx.fill();
    }
  }

  // Fine stone grain & micro-fissures
  for (let i = 0; i < 2400; i++) {
    const px = (Math.sin(i * 29.7) * 0.5 + 0.5) * size;
    const py = (Math.cos(i * 83.1) * 0.5 + 0.5) * size;
    dCtx.fillStyle = i % 2 === 0 ? 'rgba(25,24,20,0.12)' : 'rgba(255,252,242,0.1)';
    dCtx.fillRect(px, py, 3, 3);
    hCtx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.1)';
    hCtx.fillRect(px, py, 3, 3);
  }

  const normalMap = heightCanvasToNormalTexture(heightC, 2.8, { repeatX, repeatY });
  return {
    map: finalizeTexture(diffC, { repeatX, repeatY, srgb: true }),
    normalMap,
    bumpMap: finalizeTexture(heightC, { repeatX, repeatY, srgb: false }),
    roughnessMap: finalizeTexture(roughC, { repeatX, repeatY, srgb: false }),
  };
}

/**
 * 5. 1K 漢代城磚 (1024×1024 Ancient Fortress Ashlar Stone Masonry PBR)
 */
export function getBrickWallTextures(repeatX = 6, repeatY = 2) {
  return cachedVariant('brick_1k_base', `brick_1k_${repeatX}_${repeatY}`, repeatX, repeatY, () => buildBrickWallTextures(1, 1));
}

function buildBrickWallTextures(repeatX, repeatY) {

  const size = TEX_1K;
  const diffC = makeCanvas(size, size);
  const heightC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const hCtx = heightC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  dCtx.fillStyle = '#403b35';
  dCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = '#141414';
  hCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#d8d8d8';
  rCtx.fillRect(0, 0, size, size);

  const rows = 10;
  const cols = 5;
  const rh = size / rows;
  const cw = size / cols;
  const gap = Math.max(3, size / 180);

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + off;
      const y = r * rh;
      const s = Math.sin(r * 31.1 + c * 17.7) * 0.5 + 0.5;
      const v = Math.floor(136 + s * 38);
      dCtx.fillStyle = `rgb(${v},${v - 5},${v - 13})`;
      dCtx.beginPath();
      dCtx.roundRect(x + gap, y + gap, cw - gap * 2, rh - gap * 2, gap);
      dCtx.fill();

      const hv = Math.floor(170 + s * 68);
      hCtx.fillStyle = `rgb(${hv},${hv},${hv})`;
      hCtx.beginPath();
      hCtx.roundRect(x + gap, y + gap, cw - gap * 2, rh - gap * 2, gap);
      hCtx.fill();

      const rv = Math.floor(145 + s * 55);
      rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rCtx.fillRect(x + gap, y + gap, cw - gap * 2, rh - gap * 2);
    }
  }

  // Battle-weathered stone pitting
  for (let i = 0; i < 1800; i++) {
    const px = (Math.sin(i * 41.3) * 0.5 + 0.5) * size;
    const py = (Math.cos(i * 67.9) * 0.5 + 0.5) * size;
    dCtx.fillStyle = 'rgba(20,18,15,0.14)';
    dCtx.fillRect(px, py, 4, 3);
    hCtx.fillStyle = 'rgba(0,0,0,0.18)';
    hCtx.fillRect(px, py, 4, 3);
  }

  const normalMap = heightCanvasToNormalTexture(heightC, 3.0, { repeatX, repeatY });
  return {
    map: finalizeTexture(diffC, { repeatX, repeatY, srgb: true }),
    normalMap,
    bumpMap: finalizeTexture(heightC, { repeatX, repeatY, srgb: false }),
    roughnessMap: finalizeTexture(roughC, { repeatX, repeatY, srgb: false }),
  };
}

/**
 * 6. 漢白灰壁與木格窗框 (Traditional Plaster Wall + Carved Timber Lattice PBR)
 */
export function getPlasterWallTextures() {
  if (_cache.has('plaster_1k')) return _cache.get('plaster_1k');
  const size = TEX_512;
  const diffC = makeCanvas(size, size);
  const heightC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const hCtx = heightC.getContext('2d');

  dCtx.fillStyle = '#e8decb';
  dCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = '#929292';
  hCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 1100; i++) {
    const x = (Math.sin(i * 12.7) * 0.5 + 0.5) * size;
    const y = (Math.cos(i * 43.3) * 0.5 + 0.5) * size;
    dCtx.fillStyle = i % 2 === 0 ? 'rgba(120, 104, 82, 0.08)' : 'rgba(255, 252, 244, 0.1)';
    dCtx.fillRect(x, y, 10, 8);
    hCtx.fillStyle = i % 2 === 0 ? '#808080' : '#a8a8a8';
    hCtx.fillRect(x, y, 8, 8);
  }

  // Carved vermilion cedar dado rail, wainscot & top architrave beam
  const topH = Math.floor(size * 0.07);
  const botH = Math.floor(size * 0.14);
  dCtx.fillStyle = '#5c2419';
  dCtx.fillRect(0, 0, size, topH);
  dCtx.fillRect(0, size - botH, size, botH);
  dCtx.fillStyle = '#e0b658';
  dCtx.fillRect(0, topH, size, Math.max(4, size / 72));
  dCtx.fillRect(0, size - botH - Math.max(3, size / 96), size, Math.max(3, size / 96));

  hCtx.fillStyle = '#e6e6e6';
  hCtx.fillRect(0, 0, size, topH);
  hCtx.fillRect(0, size - botH, size, botH);

  const normalMap = heightCanvasToNormalTexture(heightC, 2.2, { repeatX: 2, repeatY: 1 });
  const out = {
    map: finalizeTexture(diffC, { repeatX: 2, repeatY: 1, srgb: true }),
    normalMap,
    bumpMap: finalizeTexture(heightC, { repeatX: 2, repeatY: 1, srgb: false }),
  };
  _cache.set('plaster_1k', out);
  return out;
}

/**
 * 7. 地形細緻法線與凹凸貼圖 (1K Micro-Detail Normal & Bump Grain for 3D Overworld)
 */
export function getTerrainDetailTexture(repeat = 18) {
  const key = `terrain_grain_1k_${repeat}`;
  if (_cache.has(key)) return _cache.get(key);
  const base = _cache.get('terrain_grain_base');
  if (base) {
    const t = base.clone();
    t.repeat.set(repeat, repeat);
    t.needsUpdate = true;
    const n = base.userData.normalMap.clone();
    n.repeat.set(repeat, repeat);
    n.needsUpdate = true;
    t.userData = { normalMap: n };
    _cache.set(key, t);
    return t;
  }
  const size = TEX_512;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 6400; i++) {
    const x = scatter(i * 19.19) * size;
    const y = scatter(i * 73.13 + 1.7) * size;
    const v = 86 + Math.floor(((Math.sin(i * 7.3) + 1) * 0.5) * 88);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 3, 3);
  }
  const tex = finalizeTexture(c, { repeatX: repeat, repeatY: repeat, srgb: false });
  tex.userData = {
    normalMap: heightCanvasToNormalTexture(c, 1.85, { repeatX: repeat, repeatY: repeat }),
  };
  _cache.set('terrain_grain_base', tex);
  _cache.set(key, tex);
  return tex;
}

/**
 * 7b. 1K AAA Battlefield Mottled Earth, Chariot Ruts & Grass Albedo/Normal/Roughness
 */
export function getBattlefieldGroundTextures(envType = 'plains') {
  const key = `bf_ground_1k_${envType}`;
  if (_cache.has(key)) return _cache.get(key);
  const size = TEX_1K;
  const diffC = makeCanvas(size, size);
  const heightC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const hCtx = heightC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  const palettes = {
    plains: ['#4e6936', '#5e7a3f', '#73684a', '#3d542b'],
    forest: ['#34542b', '#416634', '#594b36', '#284020'],
    pass: ['#6e614e', '#82735c', '#574e42', '#91836b'],
    city: ['#7a6e5a', '#8c7f68', '#635949', '#576348'],
  };
  const pal = palettes[envType] || palettes.plains;
  dCtx.fillStyle = pal[0];
  dCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = '#787878';
  hCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#c8c8c8';
  rCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 620; i++) {
    const x = scatter(i * 23.71) * size;
    const y = scatter(i * 61.13 + 1.7) * size;
    const r = (16 + (i % 44)) * (size / 512);
    dCtx.fillStyle = pal[i % pal.length];
    dCtx.globalAlpha = 0.28;
    const hv = 95 + (i % 55);
    hCtx.fillStyle = `rgba(${hv},${hv},${hv},0.22)`;
    // 跨出邊界的色斑在對側補畫，平鋪時才接得起來
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        if (x + ox + r < 0 || x + ox - r > size || y + oy + r < 0 || y + oy - r > size) continue;
        dCtx.beginPath();
        dCtx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
        dCtx.fill();
        hCtx.beginPath();
        hCtx.arc(x + ox, y + oy, r * 0.85, 0, Math.PI * 2);
        hCtx.fill();
      }
    }
  }
  dCtx.globalAlpha = 1;

  for (let i = 0; i < 7200; i++) {
    const x = scatter(i * 19.19) * size;
    const y = scatter(i * 73.13 + 1.7) * size;
    dCtx.fillStyle = i % 3 === 0 ? 'rgba(25, 22, 16, 0.24)' : 'rgba(230, 218, 175, 0.16)';
    dCtx.fillRect(x, y, 2, 5);
    const bv = 68 + ((i * 37) % 130);
    hCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    hCtx.fillRect(x, y, 3, 4);
  }

  const normalMap = heightCanvasToNormalTexture(heightC, 2.5, { repeatX: 6, repeatY: 6 });
  const out = {
    map: finalizeTexture(diffC, { repeatX: 6, repeatY: 6, srgb: true }),
    normalMap,
    bumpMap: finalizeTexture(heightC, { repeatX: 6, repeatY: 6, srgb: false }),
    roughnessMap: finalizeTexture(roughC, { repeatX: 6, repeatY: 6, srgb: false }),
  };
  _cache.set(key, out);
  return out;
}

/**
 * 7c. 戰馬汗血毛皮肌理 PBR (Warhorse Muscular Fur Sheen & Normal Texture)
 */
export function getHorseCoatTextures() {
  if (_cache.has('horse_coat')) return _cache.get('horse_coat');
  const size = TEX_512;
  const heightC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);
  const hCtx = heightC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  hCtx.fillStyle = '#808080';
  hCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#6e6e6e';
  rCtx.fillRect(0, 0, size, size);

  // Directional fine sleek horsehair strokes
  for (let i = 0; i < 4200; i++) {
    const x = (Math.sin(i * 17.31) * 0.5 + 0.5) * size;
    const y = (Math.cos(i * 53.79) * 0.5 + 0.5) * size;
    const v = 104 + (i % 48);
    hCtx.strokeStyle = `rgb(${v},${v},${v})`;
    hCtx.lineWidth = 1.2;
    hCtx.beginPath();
    hCtx.moveTo(x, y);
    hCtx.lineTo(x + 10, y + 3);
    hCtx.stroke();

    const rv = 70 + (i % 55);
    rCtx.strokeStyle = `rgb(${rv},${rv},${rv})`;
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    rCtx.lineTo(x + 10, y + 3);
    rCtx.stroke();
  }

  const out = {
    normalMap: heightCanvasToNormalTexture(heightC, 1.35, { repeatX: 3, repeatY: 2 }),
    roughnessMap: finalizeTexture(roughC, { repeatX: 3, repeatY: 2, srgb: false }),
  };
  _cache.set('horse_coat', out);
  return out;
}

/**
 * 8. 512×512 HD Painted AAA Heroic Face Texture
 */
export function createHeroFaceTexture({ skinHex = 0xf0c8a0, isFemale = false, isFierce = false, isOld = false, hasBeard = false }) {
  const key = `face_hd_${skinHex}_${isFemale}_${isFierce}_${isOld}_${hasBeard}`;
  if (_cache.has(key)) return _cache.get(key);

  const w = 512;
  const h = 512;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.scale(2, 2); // Author in crisp 256-unit coordinates at 2x retina resolution!

  const col = new THREE.Color(skinHex);
  const baseCSS = `#${col.getHexString()}`;
  const shadowCol = col.clone().multiplyScalar(0.74);
  const deepShadowCol = col.clone().multiplyScalar(0.58);
  const highCol = col.clone().lerp(new THREE.Color(0xffffff), 0.22);

  ctx.fillStyle = baseCSS;
  ctx.fillRect(0, 0, 256, 256);

  // Cheekbone, forehead & jawline multi-stop 3D subsurface shading
  const faceGrad = ctx.createRadialGradient(128, 118, 10, 128, 128, 90);
  faceGrad.addColorStop(0, `#${highCol.getHexString()}`);
  faceGrad.addColorStop(0.62, baseCSS);
  faceGrad.addColorStop(1, `#${shadowCol.getHexString()}`);
  ctx.fillStyle = faceGrad;
  ctx.fillRect(42, 42, 172, 172);

  // Eye socket subtle depth AO
  ctx.fillStyle = `rgba(${Math.round(deepShadowCol.r * 255)}, ${Math.round(deepShadowCol.g * 255)}, ${Math.round(deepShadowCol.b * 255)}, 0.24)`;
  ctx.beginPath();
  ctx.ellipse(104, 123, 15, 8.5, 0, 0, Math.PI * 2);
  ctx.ellipse(152, 123, 15, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isFemale) {
    ctx.fillStyle = 'rgba(228, 105, 112, 0.26)';
    ctx.beginPath();
    ctx.ellipse(97, 140, 15, 8.5, 0, 0, Math.PI * 2);
    ctx.ellipse(159, 140, 15, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // HD Sculpted Dynasty Warriors Eyes (sclera shading, layered iris, pupil, dual catchlights)
  const drawEye = (cx, dir) => {
    ctx.fillStyle = '#faf7f2';
    ctx.beginPath();
    ctx.ellipse(cx, 124, 11.4, isFemale ? 6.8 : 5.4, dir * -0.08, 0, Math.PI * 2);
    ctx.fill();

    const irisR = isFemale ? 5.0 : 4.4;
    const irisGrad = ctx.createRadialGradient(cx + dir * 0.5, 124.5, 0.8, cx + dir * 0.5, 124, irisR);
    irisGrad.addColorStop(0, '#0f0a08');
    irisGrad.addColorStop(0.55, isFierce ? '#4a2414' : '#2e1e16');
    irisGrad.addColorStop(1, '#140e0b');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.arc(cx + dir * 0.5, 124, irisR, 0, Math.PI * 2);
    ctx.fill();

    // Pupil
    ctx.fillStyle = '#080605';
    ctx.beginPath();
    ctx.arc(cx + dir * 0.5, 124, irisR * 0.46, 0, Math.PI * 2);
    ctx.fill();

    // Dual specular catchlights
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - 1.6, 122.0, 1.55, 0, Math.PI * 2);
    ctx.arc(cx + 1.8, 125.6, 0.75, 0, Math.PI * 2);
    ctx.fill();

    // Upper eyelid & crisp lash line
    ctx.strokeStyle = '#140f0d';
    ctx.lineWidth = isFemale ? 2.5 : 2.1;
    ctx.beginPath();
    ctx.moveTo(cx - 12.4, 123.5);
    ctx.quadraticCurveTo(cx, 115.6, cx + 12.4, 123.5);
    ctx.stroke();

    // Lower lash subtle definition
    ctx.strokeStyle = 'rgba(42, 26, 20, 0.45)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(cx - 10, 125.5);
    ctx.quadraticCurveTo(cx, 129.5, cx + 10, 125.5);
    ctx.stroke();

    // Heroic Sword-Brows (劍眉 / 臥蠶眉)
    ctx.strokeStyle = isOld ? '#e2e7ed' : '#181310';
    ctx.lineWidth = isFemale ? 2.4 : isFierce ? 4.6 : 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - dir * 13.5, isFierce ? 114.5 : 111.5);
    ctx.quadraticCurveTo(cx, isFierce ? 104.5 : 106, cx + dir * 14.5, isFierce ? 103.5 : 108.5);
    ctx.stroke();
  };
  drawEye(104, -1);
  drawEye(152, 1);

  // Subtle nose bridge shading (augments real 3D nose mesh!)
  ctx.fillStyle = 'rgba(255, 250, 240, 0.3)';
  ctx.fillRect(126.2, 122, 3.6, 22);
  ctx.fillStyle = `#${shadowCol.getHexString()}`;
  ctx.beginPath();
  ctx.ellipse(128, 146.5, 6.5, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expressive sculpted lips
  if (isFemale) {
    ctx.fillStyle = 'rgba(198, 66, 72, 0.85)';
    ctx.beginPath();
    ctx.moveTo(118, 161);
    ctx.quadraticCurveTo(128, 157.5, 138, 161);
    ctx.quadraticCurveTo(128, 166.5, 118, 161);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#6e3f31';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    if (isFierce) {
      ctx.moveTo(115, 164);
      ctx.quadraticCurveTo(128, 158.5, 141, 164);
    } else {
      ctx.moveTo(117.5, 161);
      ctx.quadraticCurveTo(128, 164, 138.5, 161);
    }
    ctx.stroke();
  }

  if (isOld) {
    ctx.strokeStyle = 'rgba(85, 58, 42, 0.32)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(112, 148);
    ctx.quadraticCurveTo(106, 158, 108, 167);
    ctx.moveTo(144, 148);
    ctx.quadraticCurveTo(150, 158, 148, 167);
    ctx.stroke();
  }

  if (hasBeard) {
    ctx.strokeStyle = isOld ? '#dce2e8' : '#181310';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(128, 152.5);
    ctx.quadraticCurveTo(115, 153.5, 105, 165);
    ctx.moveTo(128, 152.5);
    ctx.quadraticCurveTo(141, 153.5, 151, 165);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  _cache.set(key, tex);
  return tex;
}

/**
 * 9. Custom GLSL 3D Curved Weapon Slash Ribbon Trail Material (無雙刀光劍氣殘影 Shader)
 * Emits > 1.5 HDR luminance along the blade edge to ignite UnrealBloomPass!
 */
export function createSlashRibbonMaterial(primaryHex = 0xffdf78, coreHex = 0xffffff) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(primaryHex) },
      uCoreColor: { value: new THREE.Color(coreHex) },
      uProgress: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform vec3 uCoreColor;
      uniform float uProgress;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        // vUv.x = along arc (0 tail -> 1 head), vUv.y = across blade width (0 inner -> 1 outer edge)
        float headWindow = smoothstep(uProgress - 0.85, uProgress + 0.06, vUv.x) *
                           (1.0 - smoothstep(uProgress + 0.02, uProgress + 0.16, vUv.x));

        // Razor-sharp glowing outer cutting edge + wispy inner wake
        float outerEdge = smoothstep(0.18, 0.92, vUv.y);
        float tipTaper = sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);

        // Flowing energy streaks along the arc
        float streak = 0.72 + 0.28 * sin(vUv.x * 26.0 - uTime * 28.0 + vUv.y * 9.0);
        float coreMask = smoothstep(0.72, 0.98, vUv.y);

        vec3 hdrCol = mix(uColor * 1.45, uCoreColor * 2.6, coreMask) * streak;
        float alpha = headWindow * outerEdge * tipTaper * (1.0 - uProgress * 0.68);

        if (alpha < 0.01) discard;
        gl_FragColor = vec4(hdrCol, clamp(alpha, 0.0, 1.0));
      }
    `,
  });
}

/**
 * 10. Custom GLSL Atmospheric Sky Dome (Golden Hour / Red Cliffs Ember / Imperial Dusk)
 */
export function createAtmosphericSkyDome(preset = 'day') {
  const presets = {
    day: {
      top: new THREE.Color(0x24517a),
      mid: new THREE.Color(0x7cb2ce),
      horizon: new THREE.Color(0xf6dfc0),
      sunColor: new THREE.Color(0xfff2cf),
      sunDir: new THREE.Vector3(0.45, 0.42, -0.78).normalize(),
    },
    town: {
      top: new THREE.Color(0x2e5882),
      mid: new THREE.Color(0x92bed4),
      horizon: new THREE.Color(0xf8dfb8),
      sunColor: new THREE.Color(0xffebc2),
      sunDir: new THREE.Vector3(0.55, 0.36, -0.75).normalize(),
    },
    chibi: {
      top: new THREE.Color(0x160b0f),
      mid: new THREE.Color(0x5a1d14),
      horizon: new THREE.Color(0xd9571e),
      sunColor: new THREE.Color(0xff9b3d),
      sunDir: new THREE.Vector3(-0.3, 0.16, -0.94).normalize(),
    },
    palace: {
      top: new THREE.Color(0x1d1a2c),
      mid: new THREE.Color(0x693b37),
      horizon: new THREE.Color(0xe69f60),
      sunColor: new THREE.Color(0xffd28a),
      sunDir: new THREE.Vector3(0.2, 0.24, -0.95).normalize(),
    },
    pass: {
      top: new THREE.Color(0x2c3e4f),
      mid: new THREE.Color(0x6e8594),
      horizon: new THREE.Color(0xd6cfc2),
      sunColor: new THREE.Color(0xffe9c4),
      sunDir: new THREE.Vector3(0.5, 0.3, -0.8).normalize(),
    },
  };
  const cfg = presets[preset] || presets.day;

  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: cfg.top },
      uMidColor: { value: cfg.mid },
      uHorizonColor: { value: cfg.horizon },
      uSunColor: { value: cfg.sunColor },
      uSunDir: { value: cfg.sunDir },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);

        vec3 sky = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
        sky = mix(sky, uTopColor, smoothstep(0.24, 0.85, h));

        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += uSunColor * pow(sunAmt, 8.0) * 0.36;
        sky += uSunColor * pow(sunAmt, 150.0) * 1.5;

        if (d.y > 0.025) {
          vec2 uv = d.xz / (d.y + 0.22) * 1.6 + vec2(uTime * 0.015, uTime * 0.006);
          float c = noise(uv) * 0.55 + noise(uv * 2.3 + 4.2) * 0.3 + noise(uv * 5.1) * 0.15;
          float cloudMask = smoothstep(0.50, 0.78, c) * smoothstep(0.025, 0.22, d.y) * (1.0 - smoothstep(0.65, 0.98, d.y));
          vec3 cloudCol = mix(uHorizonColor * 1.08, uSunColor * 1.18, pow(sunAmt, 3.0));
          sky = mix(sky, cloudCol, cloudMask * 0.58);
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });

  const dome = new THREE.Mesh(new THREE.SphereGeometry(150, 40, 24), mat);
  dome.renderOrder = -10;
  return dome;
}

/**
 * 11. Custom GLSL Animated Shimmering Water Shader (Rivers, Seas, Red Cliffs Yangtze)
 */
export function createAnimatedWaterMaterial(deepHex = 0x16465c, shallowHex = 0x2c86a3, sunHex = 0xfff0cc) {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color(deepHex) },
      uShallowColor: { value: new THREE.Color(shallowHex) },
      uSunColor: { value: new THREE.Color(sunHex) },
    },
    vertexShader: `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float wave = sin(pos.x * 0.7 + uTime * 1.8) * 0.048 + cos(pos.z * 0.65 + uTime * 1.4) * 0.042;
        pos.y += wave;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSunColor;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vec2 p = vWorldPos.xz;
        float r1 = sin(p.x * 1.8 + uTime * 2.1 + sin(p.y * 1.4)) * 0.5 + 0.5;
        float r2 = cos(p.y * 2.3 - uTime * 1.7 + cos(p.x * 1.6)) * 0.5 + 0.5;
        float r3 = sin((p.x + p.y) * 3.6 - uTime * 2.5) * 0.5 + 0.5;
        float ripple = r1 * 0.45 + r2 * 0.35 + r3 * 0.2;

        vec3 base = mix(uDeepColor, uShallowColor, ripple * 0.68 + 0.14);

        float sparkle = pow(max(0.0, sin(p.x * 3.3 + p.y * 2.8 + uTime * 2.8) * cos(p.x * 2.3 - p.y * 3.5 - uTime * 2.2)), 6.0);
        vec3 col = base + uSunColor * sparkle * 0.95;

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 2.6);
        col = mix(col, uSunColor * 0.78 + uShallowColor * 0.42, fresnel * 0.48);

        gl_FragColor = vec4(col, 0.9);
      }
    `,
  });
}

/**
 * 12. High-Subdivision Curved Chinese Hip-and-Gable Pagoda Roof (廡殿頂・斗拱飛簷・鴟吻驚鳥鈴)
 */
export function createCurvedChineseRoof(width, depth, height, roofMat, goldMat, darkWoodMat) {
  const group = new THREE.Group();

  const segX = IS_DESKTOP_GPU ? 16 : 10;
  const segZ = IS_DESKTOP_GPU ? 16 : 10;
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const halfW = width * 0.5;
  const halfD = depth * 0.5;
  const ridgeHalf = Math.max(0, (width - depth) * 0.36);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);

    const dxRidge = Math.max(0, Math.abs(x) - ridgeHalf) / Math.max(0.01, halfW - ridgeHalf);
    const dzRidge = Math.abs(z) / halfD;
    const edgeDist = Math.min(1, Math.max(dxRidge, dzRidge));

    const t = 1 - edgeDist;
    let y = Math.pow(t, 1.52) * height;

    // Sweeping corner flying-eave upturn (飛簷翹角)
    const cornerFactor = Math.pow((Math.abs(x) / halfW) * (Math.abs(z) / halfD), 2.1);
    y += cornerFactor * height * 0.38;

    pos.setY(i, y);
  }
  geo.computeVertexNormals();

  const roofMesh = new THREE.Mesh(geo, roofMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Carved wooden eave soffit + authentic stepped Dougong bracket tier (斗拱層)
  const soffit = new THREE.Mesh(new THREE.BoxGeometry(width * 0.94, 0.14, depth * 0.94), darkWoodMat);
  soffit.position.y = -0.06;
  group.add(soffit);

  if (width >= 3.2) {
    const dougongTier = new THREE.Mesh(new THREE.BoxGeometry(width * 0.84, 0.18, depth * 0.84), darkWoodMat);
    dougongTier.position.y = -0.2;
    group.add(dougongTier);

    // Individual carved Dougong corbel blocks along front & back eaves
    const bracketCount = Math.min(7, Math.max(3, Math.floor(width / 1.8)));
    for (let b = 0; b < bracketCount; b++) {
      const bx = ((b / (bracketCount - 1)) - 0.5) * (width * 0.74);
      [-1, 1].forEach((sz) => {
        const blk = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.32), goldMat);
        blk.position.set(bx, -0.18, sz * depth * 0.43);
        group.add(blk);
      });
    }
  }

  // Ornate Main Roof Ridge (正脊) + Sculpted Dragon-Tail Chiwen Finials (龍吻鴟尾)
  const ridgeLen = Math.max(0.7, ridgeHalf * 2.06);
  const mainRidge = new THREE.Mesh(new THREE.BoxGeometry(ridgeLen, 0.22, 0.2), goldMat);
  mainRidge.position.y = height + 0.06;
  group.add(mainRidge);

  [-1, 1].forEach((s) => {
    const chiwenCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * (ridgeLen * 0.5), height + 0.08, 0),
      new THREE.Vector3(s * (ridgeLen * 0.5 + 0.14), height + 0.28, 0),
      new THREE.Vector3(s * (ridgeLen * 0.5 + 0.04), height + 0.48, 0),
    ]);
    const chiwen = new THREE.Mesh(new THREE.TubeGeometry(chiwenCurve, 8, 0.075, 6, false), goldMat);
    group.add(chiwen);
  });

  // 4 Diagonal Hip Ridges (垂脊) + Upturned Corner Guardian Beasts & Wind-Bells (仙人走獸 + 驚鳥鈴)
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.32, 5), goldMat);
    tip.position.set(sx * halfW * 0.98, height * 0.42, sz * halfD * 0.98);
    tip.rotation.z = -sx * 0.42;
    tip.rotation.x = sz * 0.42;
    group.add(tip);

    if (width >= 4.0) {
      const bell = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.15, 6), goldMat);
      bell.position.set(sx * halfW * 0.95, height * 0.18, sz * halfD * 0.95);
      group.add(bell);
    }
  });

  return group;
}

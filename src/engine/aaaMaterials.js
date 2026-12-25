import * as THREE from 'three';

/**
 * AAA Procedural PBR Material Library, GLSL Sky & Water Shaders,
 * Painted Heroic Face Textures, and Authentic Curved Chinese Architecture Geometry.
 */

const _cache = new Map();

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
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 1. 山文甲 / 魚鱗鎧 (Chinese Mountain-Pattern & Scale Armor PBR)
 */
export function getArmorPBRTextures() {
  if (_cache.has('armor')) return _cache.get('armor');
  const size = 256;
  const diffC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);

  const dCtx = diffC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  // Base metallic backing
  dCtx.fillStyle = '#c8c8cc';
  dCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#202020';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#999999';
  rCtx.fillRect(0, 0, size, size);

  // Interlocking lamellar scale plates
  const cols = 8;
  const rows = 10;
  const cw = size / cols;
  const ch = size / rows;

  for (let r = -1; r <= rows; r++) {
    for (let c = -1; c <= cols; c++) {
      const ox = c * cw + (r % 2 === 0 ? 0 : cw * 0.5);
      const oy = r * ch;

      // Scale diffuse plate with beveled top highlight and dark overlap shadow
      const grad = dCtx.createLinearGradient(ox, oy, ox, oy + ch * 1.15);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.55, '#d6d4d0');
      grad.addColorStop(1, '#7a756c');
      dCtx.fillStyle = grad;
      dCtx.beginPath();
      dCtx.roundRect(ox + 1.5, oy + 1.5, cw - 3, ch * 1.05, [3, 3, 10, 10]);
      dCtx.fill();

      // Fine engraved golden border rivet
      dCtx.strokeStyle = 'rgba(255, 224, 145, 0.52)';
      dCtx.lineWidth = 1.2;
      dCtx.stroke();

      // Bump height
      const bGrad = bCtx.createLinearGradient(ox, oy, ox, oy + ch);
      bGrad.addColorStop(0, '#e8e8e8');
      bGrad.addColorStop(0.8, '#969696');
      bGrad.addColorStop(1, '#1c1c1c');
      bCtx.fillStyle = bGrad;
      bCtx.beginPath();
      bCtx.roundRect(ox + 2, oy + 2, cw - 4, ch * 0.98, [3, 3, 10, 10]);
      bCtx.fill();

      // Roughness (glossy center, rougher recessed seams)
      rCtx.fillStyle = '#3c3c3c';
      rCtx.beginPath();
      rCtx.roundRect(ox + 3, oy + 3, cw - 6, ch * 0.85, [3, 3, 9, 9]);
      rCtx.fill();
    }
  }

  const out = {
    map: finalizeTexture(diffC, { repeatX: 2, repeatY: 2, srgb: true }),
    bumpMap: finalizeTexture(bumpC, { repeatX: 2, repeatY: 2, srgb: false }),
    roughnessMap: finalizeTexture(roughC, { repeatX: 2, repeatY: 2, srgb: false }),
  };
  _cache.set('armor', out);
  return out;
}

/**
 * 2. 蜀錦織金布料 (Embroidered Imperial Silk & Cape Brocade)
 */
export function getSilkBrocadeTextures() {
  if (_cache.has('silk')) return _cache.get('silk');
  const size = 256;
  const diffC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  dCtx.fillStyle = '#e5e0d8';
  dCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#707070';
  bCtx.fillRect(0, 0, size, size);

  // Fine woven silk threads
  dCtx.strokeStyle = 'rgba(255,255,255,0.14)';
  bCtx.strokeStyle = '#999999';
  for (let i = -size; i < size * 2; i += 6) {
    dCtx.beginPath();
    dCtx.moveTo(i, 0);
    dCtx.lineTo(i + size, size);
    dCtx.stroke();
    bCtx.beginPath();
    bCtx.moveTo(i, 0);
    bCtx.lineTo(i + size, size);
    bCtx.stroke();
  }

  // Subtle gold brocade cloud-fret medallions
  dCtx.strokeStyle = 'rgba(245, 206, 118, 0.42)';
  dCtx.lineWidth = 2;
  bCtx.strokeStyle = '#d8d8d8';
  bCtx.lineWidth = 2;
  for (let y = 32; y < size; y += 64) {
    for (let x = 32; x < size; x += 64) {
      dCtx.beginPath();
      dCtx.arc(x, y, 16, 0, Math.PI * 2);
      dCtx.stroke();
      dCtx.beginPath();
      dCtx.arc(x, y, 8, 0, Math.PI * 2);
      dCtx.stroke();

      bCtx.beginPath();
      bCtx.arc(x, y, 16, 0, Math.PI * 2);
      bCtx.stroke();
    }
  }

  // Ornate gold border trim along bottom hem
  dCtx.fillStyle = 'rgba(235, 190, 92, 0.72)';
  dCtx.fillRect(0, size - 22, size, 16);
  dCtx.fillStyle = 'rgba(130, 42, 28, 0.45)';
  dCtx.fillRect(0, size - 26, size, 4);

  const out = {
    map: finalizeTexture(diffC, { repeatX: 1, repeatY: 1, srgb: true }),
    bumpMap: finalizeTexture(bumpC, { repeatX: 1, repeatY: 1, srgb: false }),
  };
  _cache.set('silk', out);
  return out;
}

/**
 * 3. 古建築琉璃瓦 (Curved Chinese Roof Tile Ribs PBR)
 */
export function getRoofTileTextures(repeatX = 4, repeatY = 3) {
  const key = `roof_${repeatX}_${repeatY}`;
  if (_cache.has(key)) return _cache.get(key);

  const size = 256;
  const diffC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  // Vertical ribbed curved tiles (筒瓦)
  const ribCount = 12;
  const rw = size / ribCount;
  for (let i = 0; i < ribCount; i++) {
    const x = i * rw;
    const g = dCtx.createLinearGradient(x, 0, x + rw, 0);
    g.addColorStop(0, '#6e6a64');
    g.addColorStop(0.28, '#e8e4dc');
    g.addColorStop(0.55, '#ffffff');
    g.addColorStop(0.85, '#8c857d');
    g.addColorStop(1, '#4a4540');
    dCtx.fillStyle = g;
    dCtx.fillRect(x, 0, rw, size);

    const bg = bCtx.createLinearGradient(x, 0, x + rw, 0);
    bg.addColorStop(0, '#181818');
    bg.addColorStop(0.5, '#f2f2f2');
    bg.addColorStop(1, '#181818');
    bCtx.fillStyle = bg;
    bCtx.fillRect(x, 0, rw, size);
  }

  // Horizontal overlapping tile row seams
  for (let y = 0; y < size; y += 32) {
    dCtx.fillStyle = 'rgba(20, 15, 12, 0.35)';
    dCtx.fillRect(0, y, size, 3);
    dCtx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    dCtx.fillRect(0, y + 3, size, 2);

    bCtx.fillStyle = '#101010';
    bCtx.fillRect(0, y, size, 3);
  }

  const out = {
    map: finalizeTexture(diffC, { repeatX, repeatY, srgb: true }),
    bumpMap: finalizeTexture(bumpC, { repeatX, repeatY, srgb: false }),
  };
  _cache.set(key, out);
  return out;
}

/**
 * 4. 青石板古道 (Han Dynasty Carved Flagstone Cobbles PBR)
 */
export function getFlagstoneTextures(repeatX = 6, repeatY = 12) {
  const key = `flagstone_${repeatX}_${repeatY}`;
  if (_cache.has(key)) return _cache.get(key);

  const size = 512;
  const diffC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const roughC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const bCtx = bumpC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  // Mossy earth mortar bed
  dCtx.fillStyle = '#47433b';
  dCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#121212';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#d8d8d8';
  rCtx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const rh = size / rows;
  const cw = size / cols;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset;
      const y = r * rh;
      const seed = Math.sin(r * 19.3 + c * 47.7) * 0.5 + 0.5;
      const shade = Math.floor(132 + seed * 36);
      const warm = Math.floor(124 + seed * 32);
      const cool = Math.floor(114 + seed * 28);

      dCtx.fillStyle = `rgb(${shade},${warm},${cool})`;
      dCtx.beginPath();
      dCtx.roundRect(x + 3, y + 3, cw - 6, rh - 6, 4);
      dCtx.fill();

      // Subtle weathered speckles & highlights
      dCtx.fillStyle = 'rgba(255, 250, 238, 0.12)';
      dCtx.fillRect(x + 5, y + 5, cw - 10, 4);
      dCtx.fillStyle = 'rgba(30, 38, 28, 0.12)';
      dCtx.fillRect(x + 6, y + rh - 9, cw - 12, 4);

      const bVal = Math.floor(175 + seed * 55);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.beginPath();
      bCtx.roundRect(x + 4, y + 4, cw - 8, rh - 8, 4);
      bCtx.fill();

      // Polished stone center (lower roughness = subtle sunlit sheen)
      const rVal = Math.floor(105 + seed * 55);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.beginPath();
      rCtx.roundRect(x + 5, y + 5, cw - 10, rh - 10, 4);
      rCtx.fill();
    }
  }

  const out = {
    map: finalizeTexture(diffC, { repeatX, repeatY, srgb: true }),
    bumpMap: finalizeTexture(bumpC, { repeatX, repeatY, srgb: false }),
    roughnessMap: finalizeTexture(roughC, { repeatX, repeatY, srgb: false }),
  };
  _cache.set(key, out);
  return out;
}

/**
 * 5. 漢代城磚 (Ancient Fortress Ashlar Stone Masonry PBR)
 */
export function getBrickWallTextures(repeatX = 6, repeatY = 2) {
  const key = `brick_${repeatX}_${repeatY}`;
  if (_cache.has(key)) return _cache.get(key);

  const size = 256;
  const diffC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  dCtx.fillStyle = '#4a453e';
  dCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#181818';
  bCtx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const rh = size / rows;
  const cw = size / cols;

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + off;
      const y = r * rh;
      const s = Math.sin(r * 31.1 + c * 17.7) * 0.5 + 0.5;
      const v = Math.floor(138 + s * 34);
      dCtx.fillStyle = `rgb(${v},${v - 5},${v - 13})`;
      dCtx.fillRect(x + 2, y + 2, cw - 4, rh - 4);

      const bv = Math.floor(165 + s * 65);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
    }
  }

  const out = {
    map: finalizeTexture(diffC, { repeatX, repeatY, srgb: true }),
    bumpMap: finalizeTexture(bumpC, { repeatX, repeatY, srgb: false }),
  };
  _cache.set(key, out);
  return out;
}

/**
 * 6. 漢白灰壁與木格窗框 (Traditional Plaster Wall + Timber Lattice Texture)
 */
export function getPlasterWallTextures() {
  if (_cache.has('plaster')) return _cache.get('plaster');
  const size = 256;
  const diffC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  // Warm aged lime plaster
  dCtx.fillStyle = '#e6dcc8';
  dCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#909090';
  bCtx.fillRect(0, 0, size, size);

  // Subtle weathered plaster patina
  for (let i = 0; i < 600; i++) {
    const x = (Math.sin(i * 12.7) * 0.5 + 0.5) * size;
    const y = (Math.cos(i * 43.3) * 0.5 + 0.5) * size;
    dCtx.fillStyle = i % 2 === 0 ? 'rgba(120, 104, 82, 0.08)' : 'rgba(255, 252, 244, 0.09)';
    dCtx.fillRect(x, y, 8, 6);
    bCtx.fillStyle = i % 2 === 0 ? '#808080' : '#a8a8a8';
    bCtx.fillRect(x, y, 6, 6);
  }

  // Dark carved cedar horizontal dado rail & top beam
  dCtx.fillStyle = '#5a261c';
  dCtx.fillRect(0, 0, size, 16);
  dCtx.fillRect(0, size - 36, size, 36);
  dCtx.fillStyle = '#d9b056';
  dCtx.fillRect(0, 16, size, 4);

  bCtx.fillStyle = '#e0e0e0';
  bCtx.fillRect(0, 0, size, 16);
  bCtx.fillRect(0, size - 36, size, 36);

  const out = {
    map: finalizeTexture(diffC, { repeatX: 2, repeatY: 1, srgb: true }),
    bumpMap: finalizeTexture(bumpC, { repeatX: 2, repeatY: 1, srgb: false }),
  };
  _cache.set('plaster', out);
  return out;
}

/**
 * 7. 地形細緻顆粒貼圖 (Micro-Detail Bump & Albedo Grain for 3D Overworld & Battle Ground)
 */
export function getTerrainDetailTexture(repeat = 18) {
  const key = `terrain_grain_${repeat}`;
  if (_cache.has(key)) return _cache.get(key);
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 3200; i++) {
    const x = (Math.sin(i * 19.19) * 0.5 + 0.5) * size;
    const y = (Math.cos(i * 73.13) * 0.5 + 0.5) * size;
    const v = 90 + Math.floor(((Math.sin(i * 7.3) + 1) * 0.5) * 80);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 3, 3);
  }
  const tex = finalizeTexture(c, { repeatX: repeat, repeatY: repeat, srgb: false });
  _cache.set(key, tex);
  return tex;
}

/**
 * 7b. AAA Battlefield Mottled Earth & Grass Albedo/Bump Texture (Total War / Dynasty Warriors style)
 */
export function getBattlefieldGroundTextures(envType = 'plains') {
  const key = `bf_ground_${envType}`;
  if (_cache.has(key)) return _cache.get(key);
  const size = 512;
  const diffC = makeCanvas(size, size);
  const bumpC = makeCanvas(size, size);
  const dCtx = diffC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  const palettes = {
    plains: ['#4e6936', '#5e7a3f', '#73684a', '#3d542b'],
    forest: ['#34542b', '#416634', '#594b36', '#284020'],
    pass: ['#6e614e', '#82735c', '#574e42', '#91836b'],
    city: ['#7a6e5a', '#8c7f68', '#635949', '#576348'],
  };
  const pal = palettes[envType] || palettes.plains;
  dCtx.fillStyle = pal[0];
  dCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#787878';
  bCtx.fillRect(0, 0, size, size);

  // Layered painterly soil & meadow patches
  for (let i = 0; i < 420; i++) {
    const x = (Math.sin(i * 23.71) * 0.5 + 0.5) * size;
    const y = (Math.cos(i * 61.13) * 0.5 + 0.5) * size;
    const r = 14 + (i % 34);
    dCtx.fillStyle = pal[i % pal.length];
    dCtx.globalAlpha = 0.28;
    dCtx.beginPath();
    dCtx.arc(x, y, r, 0, Math.PI * 2);
    dCtx.fill();
  }
  dCtx.globalAlpha = 1;

  // Fine grass tufts, pebbles & battle-churned dirt speckles
  for (let i = 0; i < 3800; i++) {
    const x = (Math.sin(i * 19.19) * 0.5 + 0.5) * size;
    const y = (Math.cos(i * 73.13) * 0.5 + 0.5) * size;
    dCtx.fillStyle = i % 3 === 0 ? 'rgba(25, 22, 16, 0.22)' : 'rgba(230, 218, 175, 0.14)';
    dCtx.fillRect(x, y, 2, 4);
    const bv = 80 + ((i * 37) % 110);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, 3, 3);
  }

  const out = {
    map: finalizeTexture(diffC, { repeatX: 5, repeatY: 5, srgb: true }),
    bumpMap: finalizeTexture(bumpC, { repeatX: 5, repeatY: 5, srgb: false }),
  };
  _cache.set(key, out);
  return out;
}

/**
 * 8. Painted AAA Heroic Face Texture (replaces simple black dot eyes!)
 */
export function createHeroFaceTexture({ skinHex = 0xf0c8a0, isFemale = false, isFierce = false, isOld = false, hasBeard = false }) {
  const key = `face_${skinHex}_${isFemale}_${isFierce}_${isOld}_${hasBeard}`;
  if (_cache.has(key)) return _cache.get(key);

  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');

  const col = new THREE.Color(skinHex);
  const baseCSS = `#${col.getHexString()}`;
  const shadowCol = col.clone().multiplyScalar(0.76);
  const highCol = col.clone().lerp(new THREE.Color(0xffffff), 0.2);

  // Base skin tone
  ctx.fillStyle = baseCSS;
  ctx.fillRect(0, 0, w, h);

  // Cheekbone & jawline soft 3D shading (UV front face sits around x=128, y=128)
  const faceGrad = ctx.createRadialGradient(128, 120, 12, 128, 128, 86);
  faceGrad.addColorStop(0, `#${highCol.getHexString()}`);
  faceGrad.addColorStop(0.65, baseCSS);
  faceGrad.addColorStop(1, `#${shadowCol.getHexString()}`);
  ctx.fillStyle = faceGrad;
  ctx.fillRect(50, 50, 156, 156);

  // Subtle rosy warmth for female / heroic flush
  if (isFemale) {
    ctx.fillStyle = 'rgba(226, 108, 108, 0.24)';
    ctx.beginPath();
    ctx.ellipse(98, 140, 14, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(158, 140, 14, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sculpted Eyes (Almond heroic Dynasty Warriors eyes with iris + white catchlight)
  const drawEye = (cx, dir) => {
    // Sclera
    ctx.fillStyle = '#f8f5ef';
    ctx.beginPath();
    ctx.ellipse(cx, 124, 11, isFemale ? 6.5 : 5.2, dir * -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Iris
    ctx.fillStyle = '#241a15';
    ctx.beginPath();
    ctx.arc(cx + dir * 0.5, 124, isFemale ? 4.8 : 4.2, 0, Math.PI * 2);
    ctx.fill();

    // Specular catchlight dot
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - 1.5, 122.2, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Upper eyelid & heroic eyeliner
    ctx.strokeStyle = '#181210';
    ctx.lineWidth = isFemale ? 2.6 : 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 12, 123);
    ctx.quadraticCurveTo(cx, 116, cx + 12, 123);
    ctx.stroke();

    // Sharp sword-like arched eyebrows (劍眉)
    ctx.strokeStyle = isOld ? '#d8dde3' : '#1b1512';
    ctx.lineWidth = isFemale ? 2.5 : isFierce ? 4.4 : 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - dir * 13, isFierce ? 114 : 111);
    ctx.quadraticCurveTo(cx, 106, cx + dir * 13, isFierce ? 105 : 109);
    ctx.stroke();
  };
  drawEye(104, -1);
  drawEye(152, 1);

  // Nose bridge highlight & underside shadow
  ctx.fillStyle = `rgba(255, 248, 238, 0.28)`;
  ctx.fillRect(126, 124, 4, 20);
  ctx.fillStyle = `#${shadowCol.getHexString()}`;
  ctx.beginPath();
  ctx.ellipse(128, 146, 7, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expressive Mouth / Lips
  ctx.strokeStyle = isFemale ? '#b94141' : '#7c4b3b';
  ctx.lineWidth = isFemale ? 3.2 : 2.2;
  ctx.beginPath();
  if (isFierce) {
    ctx.moveTo(116, 164);
    ctx.quadraticCurveTo(128, 159, 140, 164);
  } else {
    ctx.moveTo(118, 161);
    ctx.quadraticCurveTo(128, 164, 138, 161);
  }
  ctx.stroke();

  // Painted sideburns & upper mustache detail for bearded generals
  if (hasBeard) {
    ctx.strokeStyle = isOld ? '#d8dde3' : '#1b1512';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(128, 153);
    ctx.quadraticCurveTo(116, 154, 106, 164);
    ctx.moveTo(128, 153);
    ctx.quadraticCurveTo(140, 154, 150, 164);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  _cache.set(key, tex);
  return tex;
}

/**
 * 9. Custom GLSL Atmospheric Sky Dome (Golden Hour / Red Cliffs Ember / Imperial Dusk)
 */
export function createAtmosphericSkyDome(preset = 'day') {
  const presets = {
    day: {
      top: new THREE.Color(0x285680),
      mid: new THREE.Color(0x7fb4ce),
      horizon: new THREE.Color(0xf5dfc0),
      sunColor: new THREE.Color(0xfff1cc),
      sunDir: new THREE.Vector3(0.45, 0.42, -0.78).normalize(),
    },
    town: {
      top: new THREE.Color(0x325c85),
      mid: new THREE.Color(0x95bfd4),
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

        // Glowing sun disc + atmospheric mie halo
        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += uSunColor * pow(sunAmt, 8.0) * 0.36;
        sky += uSunColor * pow(sunAmt, 140.0) * 1.45;

        // Soft painterly drifting clouds in upper sky
        if (d.y > 0.03) {
          vec2 uv = d.xz / (d.y + 0.22) * 1.6 + vec2(uTime * 0.015, uTime * 0.006);
          float c = noise(uv) * 0.6 + noise(uv * 2.3 + 4.2) * 0.3 + noise(uv * 5.1) * 0.1;
          float cloudMask = smoothstep(0.52, 0.78, c) * smoothstep(0.03, 0.22, d.y) * (1.0 - smoothstep(0.65, 0.98, d.y));
          vec3 cloudCol = mix(uHorizonColor * 1.08, uSunColor * 1.15, pow(sunAmt, 3.0));
          sky = mix(sky, cloudCol, cloudMask * 0.55);
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });

  const dome = new THREE.Mesh(new THREE.SphereGeometry(145, 32, 20), mat);
  dome.renderOrder = -10;
  return dome;
}

/**
 * 10. Custom GLSL Animated Shimmering Water Shader (Rivers, Seas, Red Cliffs Yangtze)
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
        float wave = sin(pos.x * 0.7 + uTime * 1.8) * 0.045 + cos(pos.z * 0.65 + uTime * 1.4) * 0.04;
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
        float ripple = r1 * 0.55 + r2 * 0.45;

        vec3 base = mix(uDeepColor, uShallowColor, ripple * 0.65 + 0.15);

        // Sunlit specular glint ripples
        float sparkle = pow(max(0.0, sin(p.x * 3.1 + p.y * 2.7 + uTime * 2.8) * cos(p.x * 2.2 - p.y * 3.4 - uTime * 2.1)), 6.0);
        vec3 col = base + uSunColor * sparkle * 0.85;

        // Subtle fresnel horizon sheen
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 2.8);
        col = mix(col, uSunColor * 0.75 + uShallowColor * 0.4, fresnel * 0.45);

        gl_FragColor = vec4(col, 0.88);
      }
    `,
  });
}

/**
 * 11. Authentic Curved Chinese Hip-and-Gable Pagoda Roof (廡殿頂・飛簷翹角)
 * Sculpted concave sweeping eaves with ornate golden ridge beams & corner finials!
 */
export function createCurvedChineseRoof(width, depth, height, roofMat, goldMat, darkWoodMat) {
  const group = new THREE.Group();

  // Build subdivided pyramid roof and curve vertices inward (concave sweep) + upturn corners!
  const segX = 8;
  const segZ = 8;
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const halfW = width * 0.5;
  const halfD = depth * 0.5;
  const ridgeHalf = Math.max(0, (width - depth) * 0.36);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);

    // Distance from center ridge line (0 at ridge, 1 at eave edge)
    const dxRidge = Math.max(0, Math.abs(x) - ridgeHalf) / Math.max(0.01, halfW - ridgeHalf);
    const dzRidge = Math.abs(z) / halfD;
    const edgeDist = Math.min(1, Math.max(dxRidge, dzRidge));

    // Classic concave Chinese roof curve: steep near ridge, flattening & swooping UP at eaves!
    const t = 1 - edgeDist;
    let y = Math.pow(t, 1.48) * height;

    // Corner flying-eave upturn (飛簷翹角!)
    const cornerFactor = Math.pow((Math.abs(x) / halfW) * (Math.abs(z) / halfD), 2.2);
    y += cornerFactor * height * 0.34;

    pos.setY(i, y);
  }
  geo.computeVertexNormals();

  const roofMesh = new THREE.Mesh(geo, roofMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Dark carved wooden underside soffit + bracket cornice (斗拱簷底)
  const soffit = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.94, 0.16, depth * 0.94),
    darkWoodMat
  );
  soffit.position.y = -0.06;
  group.add(soffit);

  // Ornate Main Roof Ridge (正脊) + Golden Chiwen Finials (鴟吻)
  const ridgeLen = Math.max(0.7, ridgeHalf * 2.05);
  const mainRidge = new THREE.Mesh(new THREE.BoxGeometry(ridgeLen, 0.2, 0.18), goldMat);
  mainRidge.position.y = height + 0.06;
  group.add(mainRidge);

  [-1, 1].forEach((s) => {
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 5), goldMat);
    finial.position.set(s * (ridgeLen * 0.5 + 0.05), height + 0.24, 0);
    finial.rotation.z = -s * 0.28;
    group.add(finial);
  });

  // 4 Upturned Corner Eave Ornaments (翹角寶頂)
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 4), goldMat);
    tip.position.set(sx * halfW * 0.98, height * 0.38, sz * halfD * 0.98);
    tip.rotation.z = -sx * 0.4;
    tip.rotation.x = sz * 0.4;
    group.add(tip);
  });

  return group;
}

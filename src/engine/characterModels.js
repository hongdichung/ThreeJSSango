import * as THREE from 'three';
import {
  getArmorPBRTextures,
  getSilkBrocadeTextures,
  getHorseCoatTextures,
  createHeroFaceTexture,
} from './aaaMaterials.js';
import { mergeStaticMeshes } from './meshUtils.js';

/**
 * Signature Dynasty Warriors (三國無雙) Musou Rage Arts per hero
 */
export const MUSOU_ARTS = {
  liubei: {
    name: '仁德雙龍無雙斬',
    desc: '雙股劍化作青金雙龍橫掃全體敵軍，並激勵我軍恢復 20% 兵力！',
    target: 'all_enemies',
    power: 2.35,
    vfx: 'slash_gold',
    teamHealPct: 0.2,
  },
  guanyu: {
    name: '青龍偃月・武聖絕斬',
    desc: '青龍刀氣衝霄而起，對單一敵將施展毀滅級破甲斬擊！',
    target: 'single_enemy',
    power: 3.45,
    vfx: 'musou_jade',
  },
  zhangfei: {
    name: '長坂橋・萬人敵咆哮',
    desc: '狂雷怒吼震碎敵陣！對全體造成重創並高機率令敵軍陷入混亂！',
    target: 'all_enemies',
    power: 2.45,
    vfx: 'thunder',
    confuseChance: 0.65,
  },
  jianyong: {
    name: '涿郡奇策・連環烈火',
    desc: '號令火矢齊發，焚燒敵軍全體並回復我軍 10 點謀略！',
    target: 'all_enemies',
    power: 2.0,
    vfx: 'fire',
    spGain: 10,
  },
  zhaoyun: {
    name: '常山七進・銀龍亂舞',
    desc: '白銀槍影如暴雨疾馳，貫穿敵軍陣線造成暴烈傷害！',
    target: 'all_enemies',
    power: 2.75,
    vfx: 'musou_silver',
  },
  xushu: {
    name: '八門金鎖・劍氣縱橫',
    desc: '識破敵軍破綻，釋放鋒銳劍陣重創敵將全體！',
    target: 'all_enemies',
    power: 2.4,
    vfx: 'slash_gold',
  },
  zhugeliang: {
    name: '臥龍借東風・八陣天雷',
    desc: '羽扇輕揮召喚八卦奇陣，天火神雷席捲全場！',
    target: 'all_enemies',
    power: 2.95,
    vfx: 'thunder',
  },
  sunshangxiang: {
    name: '弓腰姬・流星烈炎舞',
    desc: '騰空連射赤焰箭雨，華麗貫穿全體敵陣！',
    target: 'all_enemies',
    power: 2.6,
    vfx: 'fire',
  },
  huangzhong: {
    name: '定軍神射・百步穿楊',
    desc: '滿月雕弓射出金虹貫日之箭，一擊重創主將！',
    target: 'single_enemy',
    power: 3.4,
    vfx: 'slash_gold',
  },
  weiyan: {
    name: '狂骨猛襲・子午斷空斬',
    desc: '旋風般猛砍敵陣，造成猛烈全體物理斬擊！',
    target: 'all_enemies',
    power: 2.65,
    vfx: 'fire',
  },
  pangtong: {
    name: '鳳雛連環・赤焰焚天',
    desc: '鐵索連環火勢衝天，對全體造成極致烈焰傷害！',
    target: 'all_enemies',
    power: 2.85,
    vfx: 'fire',
  },
  machao: {
    name: '西涼錦騎・神威無雙刺',
    desc: '金色槍芒如奔雷突進，以雷霆之勢擊潰敵方主將！',
    target: 'single_enemy',
    power: 3.55,
    vfx: 'musou_silver',
  },
  jiangwei: {
    name: '麒麟繼志・星落破軍槍',
    desc: '文武雙全的麒麟槍勢，引發星辰雷光席捲全體！',
    target: 'all_enemies',
    power: 2.85,
    vfx: 'thunder',
  },
  lvbu: {
    name: '鬼神無雙・方天滅世斬',
    desc: '天下無雙的鬼神霸氣橫掃千軍，對全體敵陣造成毀天滅地斬擊！',
    target: 'all_enemies',
    power: 3.2,
    vfx: 'fire',
  },
  xiahoudun: {
    name: '拔矢啖睛・蒼狼烈破斬',
    desc: '獨眼蒼狼狂猛突進，對單一敵將施展破山重斬！',
    target: 'single_enemy',
    power: 3.45,
    vfx: 'musou_silver',
  },
  zhangliao: {
    name: '威震逍遙・疾風破陣斬',
    desc: '五子良將之首疾馳突襲，刀芒席捲全體敵軍！',
    target: 'all_enemies',
    power: 2.85,
    vfx: 'musou_silver',
  },
  ganning: {
    name: '百騎劫營・錦帆怒濤斬',
    desc: '錦帆鈴響如怒濤狂瀾，連環猛斬橫掃全場！',
    target: 'all_enemies',
    power: 2.9,
    vfx: 'water',
  },
  luxun: {
    name: '夷陵火海・紅蓮焚天陣',
    desc: '江東神策引動漫天紅蓮業火，焚盡全體敵軍！',
    target: 'all_enemies',
    power: 3.0,
    vfx: 'fire',
  },
  simayi: {
    name: '狼顧天下・奇門星落雷',
    desc: '塚虎鬼才召喚暗夜雷霆與隕星轟擊全場並震懾敵心！',
    target: 'all_enemies',
    power: 3.05,
    vfx: 'thunder',
    confuseChance: 0.5,
  },
};

export function getMusouArt(generalId) {
  return (
    MUSOU_ARTS[generalId] || {
      name: '無雙亂舞',
      desc: '爆發全身鬥氣，橫掃敵軍陣線！',
      target: 'all_enemies',
      power: 2.3,
      vfx: 'slash_gold',
    }
  );
}

/**
 * Signature Famous Three Kingdoms Warhorses (名將專屬神駒配色)
 */
const FAMOUS_STEEDS = {
  lvbu: { name: '赤兔馬', coat: 0x9e1f18, mane: 0x3b0a07, saddle: 0xd4af37, glow: 0xff451f },
  guanyu: { name: '赤兔戰馬', coat: 0x8f241c, mane: 0x240b08, saddle: 0x1e6b3a, glow: 0 },
  zhaoyun: { name: '照夜玉獅子', coat: 0xb9bdc2, mane: 0xc6c8ca, saddle: 0x2563eb, glow: 0 },
  machao: { name: '西涼白龍駒', coat: 0xb6b7b9, mane: 0xc3c3c0, saddle: 0xd4af37, glow: 0 },
  machao_boss: { name: '西涼白龍駒', coat: 0xb6b7b9, mane: 0xc3c3c0, saddle: 0xd4af37, glow: 0 },
  zhangfei: { name: '烏騅踏雪', coat: 0x1c1b20, mane: 0x0b0b0d, saddle: 0x8f2424, glow: 0 },
  liubei: { name: '的盧神駒', coat: 0xb8b0a1, mane: 0x968c7a, saddle: 0x2d7d46, glow: 0 },
  caocao_chibi: { name: '絕影神駒', coat: 0x231f28, mane: 0x111015, saddle: 0x1e3a8a, glow: 0 },
  caocao_final: { name: '爪黃飛電', coat: 0xd9a74a, mane: 0xcdbd8a, saddle: 0x1e3a8a, glow: 0 },
  huaxiong: { name: '西涼戰馬', coat: 0x542c1e, mane: 0x1c110c, saddle: 0x7f1d1d, glow: 0 },
  xiliang_cav: { name: '西涼鐵騎', coat: 0x5c3322, mane: 0x1f130d, saddle: 0x7f1d1d, glow: 0 },
  wei_elite: { name: '虎豹騎戰馬', coat: 0x26242b, mane: 0x121216, saddle: 0x1d4ed8, glow: 0 },
  zhangliao: { name: '雁門駿馬', coat: 0x473325, mane: 0x1a120c, saddle: 0x1e40af, glow: 0 },
  xiahoudun: { name: '蒼狼戰馬', coat: 0x3b2d26, mane: 0x171210, saddle: 0x1e3a8a, glow: 0 },
};

export function isCavalryGeneral(generalId) {
  return Boolean(FAMOUS_STEEDS[generalId]);
}

export function getSteedInfo(generalId) {
  return FAMOUS_STEEDS[generalId] || null;
}

/**
 * Real-time AAA Cloth, Plume & Beard Simulation helper for hero war capes
 */
export function animateHeroCloth(mesh, elapsed, speedBoost = 0) {
  const rider = mesh?.userData?.riderMesh || mesh;
  const capeMesh = rider?.userData?.capeMesh;
  if (capeMesh && capeMesh.userData.basePos) {
    const pos = capeMesh.geometry.attributes.position;
    const base = capeMesh.userData.basePos;
    const phase = rider.id * 0.37;
    const amp = 0.088 + speedBoost * 0.13;
    const freq = 4.3 + speedBoost * 4.6;

    for (let i = 0; i < pos.count; i++) {
      const bx = base[i * 3];
      const by = base[i * 3 + 1];
      const bz = base[i * 3 + 2];
      const hemT = Math.max(0, Math.min(1, (0.58 - by) / 1.16));
      const wave =
        Math.sin(elapsed * freq - hemT * 4.4 + bx * 2.8 + phase) * amp * hemT +
        Math.cos(elapsed * (freq * 0.65) + bx * 4.1) * (amp * 0.25) * hemT;
      pos.setZ(i, bz - speedBoost * 0.3 * hemT + wave);
    }
    pos.needsUpdate = true;
    capeMesh.geometry.computeVertexNormals();
  }

  if (rider?.userData?.beardGroup) {
    rider.userData.beardGroup.rotation.x = Math.sin(elapsed * 3.8 + rider.id) * (0.04 + speedBoost * 0.06);
  }
  if (rider?.userData?.plumeGroup) {
    rider.userData.plumeGroup.rotation.x = -speedBoost * 0.12 + Math.sin(elapsed * 5.2 + rider.id) * (0.05 + speedBoost * 0.08);
  }

  // If mounted on a 3D warhorse, animate the steed as well!
  if (mesh?.userData?.horse) {
    animateWarhorse(mesh.userData.horse, elapsed, speedBoost);
  }
}

/**
 * Real-time 4-Beat Gallop / Idle Breathing Animation for 3D Warhorses
 */
export function animateWarhorse(horse, elapsed, speedBoost = 0) {
  if (!horse || !horse.userData) return;
  const ud = horse.userData;
  const isGalloping = speedBoost > 0.45;
  const phase = horse.id * 0.29;

  if (isGalloping) {
    const t = elapsed * (11.5 + speedBoost * 2.5) + phase;
    // Authentic rotary 4-beat gallop phase offsets
    const fl = Math.sin(t);
    const fr = Math.sin(t + 0.65);
    const hl = Math.sin(t + Math.PI + 0.2);
    const hr = Math.sin(t + Math.PI + 0.85);

    if (ud.frontLeft) {
      ud.frontLeft.rotation.x = fl * 0.68;
      ud.frontLeftKnee.rotation.x = Math.max(0, -fl) * 0.75;
    }
    if (ud.frontRight) {
      ud.frontRight.rotation.x = fr * 0.68;
      ud.frontRightKnee.rotation.x = Math.max(0, -fr) * 0.75;
    }
    if (ud.hindLeft) {
      ud.hindLeft.rotation.x = hl * 0.64;
      ud.hindLeftKnee.rotation.x = -Math.max(0, hl) * 0.65;
    }
    if (ud.hindRight) {
      ud.hindRight.rotation.x = hr * 0.64;
      ud.hindRightKnee.rotation.x = -Math.max(0, hr) * 0.65;
    }

    if (ud.bodyPivot) {
      ud.bodyPivot.position.y = Math.abs(Math.sin(t)) * 0.085;
      ud.bodyPivot.rotation.x = Math.cos(t) * 0.065;
    }
    if (ud.neckPivot) {
      ud.neckPivot.rotation.x = 0.34 + Math.sin(t - 0.5) * 0.11;
    }
    if (ud.tailPivot) {
      ud.tailPivot.rotation.x = 0.58 + Math.sin(t * 1.3) * 0.22;
      ud.tailPivot.rotation.z = Math.cos(t * 0.8) * 0.14;
    }
  } else {
    const idleT = elapsed * 2.4 + phase;
    if (ud.frontLeft) {
      ud.frontLeft.rotation.x = 0;
      ud.frontLeftKnee.rotation.x = 0;
      ud.frontRight.rotation.x = Math.sin(idleT * 0.7) > 0.88 ? -0.18 : 0;
      ud.frontRightKnee.rotation.x = Math.sin(idleT * 0.7) > 0.88 ? 0.32 : 0;
      ud.hindLeft.rotation.x = 0.04;
      ud.hindLeftKnee.rotation.x = 0;
      ud.hindRight.rotation.x = -0.03;
      ud.hindRightKnee.rotation.x = 0;
    }
    if (ud.bodyPivot) {
      ud.bodyPivot.position.y = Math.sin(idleT) * 0.018;
      ud.bodyPivot.rotation.x = 0;
    }
    if (ud.neckPivot) {
      ud.neckPivot.rotation.x = 0.28 + Math.sin(idleT * 0.85) * 0.045;
    }
    if (ud.tailPivot) {
      ud.tailPivot.rotation.x = 0.26 + Math.sin(idleT * 1.4) * 0.08;
      ud.tailPivot.rotation.z = Math.sin(idleT * 1.1) * 0.12;
    }
  }
}

/**
 * 合併模型的靜態零件以減少 draw call。
 * 同一樞紐下同材質的網格先統一陰影旗標（有一件大零件要投影／受影就整組開啟），
 * 否則旗標不同會被拆成兩個 draw call。
 */
function mergeModel(root, anchors) {
  const anchorSet = new Set(anchors.filter(Boolean));
  for (const anchor of [root, ...anchorSet]) {
    const groups = new Map();
    const visit = (node) => {
      for (const child of node.children) {
        if (anchorSet.has(child)) continue;
        if (child.isMesh && !child.material.transparent) {
          if (!groups.has(child.material)) groups.set(child.material, []);
          groups.get(child.material).push(child);
        }
        visit(child);
      }
    };
    visit(anchor);
    for (const meshes of groups.values()) {
      const cast = meshes.some((m) => m.castShadow);
      const receive = meshes.some((m) => m.receiveShadow);
      meshes.forEach((m) => {
        m.castShadow = cast;
        m.receiveShadow = receive;
      });
    }
  }
  return mergeStaticMeshes(root, anchorSet);
}

/** 近似中性的白色在強光下會超過 bloom 門檻糊成一團，壓低反照率；彩色（含金黃）維持原樣 */
function tameWhite(hex) {
  const c = new THREE.Color(hex);
  const srgb = [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
  const lum = c.r * 0.2126 + c.g * 0.7152 + c.b * 0.0722;
  if (lum > 0.5 && Math.max(...srgb) - Math.min(...srgb) < 32) c.multiplyScalar(0.5 / lum);
  return c;
}

/** 騎乘跨坐腿姿（合併前先擺好，腿部才能併入軀幹） */
function applyRidingPose(mesh) {
  const { leftLeg, rightLeg } = mesh.userData;
  if (leftLeg) {
    leftLeg.rotation.z = -0.52;
    leftLeg.rotation.x = -0.34;
  }
  if (rightLeg) {
    rightLeg.rotation.z = 0.52;
    rightLeg.rotation.x = -0.34;
  }
}

/**
 * Build an Anatomically Sculpted, Articulated 3D Three Kingdoms Warhorse (赤兔馬 / 白龍駒 / 戰馬)
 */
export function createWarhorseMesh(presetOrId = 'guanyu') {
  const cfg =
    (typeof presetOrId === 'string' ? FAMOUS_STEEDS[presetOrId] : presetOrId) || {
      coat: 0x6e3b26,
      mane: 0x1c120d,
      saddle: 0x8f2822,
      glow: 0,
    };

  const coatTex = getHorseCoatTextures();
  const silkTex = getSilkBrocadeTextures();

  const coatMat = new THREE.MeshStandardMaterial({
    color: cfg.coat,
    normalMap: coatTex.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: coatTex.roughnessMap,
    // 會再乘上 roughnessMap（約 0.27–0.49），設 1.0 才有毛皮質感而非塑膠鏡面
    roughness: 1.0,
    metalness: 0.02,
    emissive: cfg.glow || 0x000000,
    emissiveIntensity: cfg.glow ? 0.14 : 0,
  });

  const maneMat = new THREE.MeshStandardMaterial({
    color: cfg.mane,
    roughness: 0.68,
    metalness: 0.08,
  });

  const hoofMat = new THREE.MeshStandardMaterial({
    color: 0x1c1917,
    roughness: 0.36,
    metalness: 0.35,
  });

  const saddleSilkMat = new THREE.MeshStandardMaterial({
    color: cfg.saddle,
    map: silkTex.map,
    normalMap: silkTex.normalMap,
    roughness: 0.5,
    metalness: 0.15,
    side: THREE.DoubleSide,
  });

  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x3b1f12,
    roughness: 0.58,
    metalness: 0.1,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf0c75e,
    roughness: 0.18,
    metalness: 0.94,
  });

  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Ground oval shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.85, 28),
    new THREE.MeshBasicMaterial({ color: 0x050404, transparent: true, opacity: 0.38, depthWrite: false })
  );
  shadow.scale.set(0.82, 1.38, 1);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);

  // === MUSCULAR EQUINE BARREL, CHEST & HINDQUARTERS ===
  const barrel = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.76, 10, 18), coatMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.scale.set(0.94, 1.0, 1.06);
  barrel.position.set(0, 1.06, -0.02);
  barrel.castShadow = true;
  barrel.receiveShadow = true;
  bodyPivot.add(barrel);

  // Powerful muscular front chestpectorals
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.345, 16, 14), coatMat);
  chest.scale.set(0.92, 1.04, 1.08);
  chest.position.set(0, 1.09, 0.44);
  chest.castShadow = true;
  bodyPivot.add(chest);

  // Rounded muscular croup / hindquarters
  const croup = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 14), coatMat);
  croup.scale.set(0.94, 1.02, 1.08);
  croup.position.set(0, 1.1, -0.46);
  croup.castShadow = true;
  bodyPivot.add(croup);

  // Imperial Brocade Saddle Blanket + Carved Leather & Gold Saddle + Stirrups
  const blanket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.355, 0.365, 0.58, 16, 1, true, -Math.PI * 0.62, Math.PI * 1.24),
    saddleSilkMat
  );
  blanket.rotation.z = Math.PI / 2;
  blanket.rotation.y = Math.PI / 2;
  blanket.position.set(0, 1.09, 0.02);
  bodyPivot.add(blanket);

  const saddleSeat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.44), leatherMat);
  saddleSeat.position.set(0, 1.38, 0.02);
  const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 0.18, 10), goldMat);
  pommel.position.set(0, 1.47, 0.22);
  pommel.rotation.x = 0.25;
  const cantle = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 0.16, 10), goldMat);
  cantle.position.set(0, 1.46, -0.19);
  cantle.rotation.x = -0.28;
  bodyPivot.add(saddleSeat, pommel, cantle);

  // Hanging leather straps & golden stirrups (馬鐙)
  [-1, 1].forEach((s) => {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.46, 0.04), leatherMat);
    strap.position.set(s * 0.34, 1.12, 0.04);
    const stirrup = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 6, 12), goldMat);
    stirrup.rotation.y = Math.PI / 2;
    stirrup.position.set(s * 0.35, 0.86, 0.04);
    bodyPivot.add(strap, stirrup);
  });

  // Ornate Breastplate Strap & Golden War Bell (胸前銅鈴紅纓)
  const breastStrap = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.024, 8, 18, Math.PI * 1.1),
    leatherMat
  );
  breastStrap.rotation.x = Math.PI * 0.54;
  breastStrap.rotation.z = -Math.PI * 0.05;
  breastStrap.position.set(0, 1.1, 0.45);
  const chestBell = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), goldMat);
  chestBell.position.set(0, 0.98, 0.79);
  const chestTassel = new THREE.Mesh(
    new THREE.ConeGeometry(0.055, 0.2, 8),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 })
  );
  chestTassel.rotation.x = Math.PI;
  chestTassel.position.set(0, 0.84, 0.79);
  bodyPivot.add(breastStrap, chestBell, chestTassel);

  // === ARCHED NECK, SCULPTED HEAD, CHAMFRON & FLOWING MANE ===
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0, 1.24, 0.54);
  neckPivot.rotation.x = 0.28;
  bodyPivot.add(neckPivot);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.255, 0.64, 14), coatMat);
  neck.position.set(0, 0.28, 0.06);
  neck.scale.set(0.84, 1, 1.12);
  neck.castShadow = true;
  neckPivot.add(neck);

  // Sculpted Layered Flowing Mane along neck ridge
  for (let i = 0; i < 6; i++) {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.24, 6), maneMat);
    lock.position.set(0.03, 0.08 + i * 0.095, -0.11 + i * 0.012);
    lock.rotation.x = -2.2;
    lock.rotation.z = 0.22;
    neckPivot.add(lock);
  }

  // Sculpted Equine Head + Tapered Muzzle + Golden Chamfron (當盧額飾)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.58, 0.14);
  headGroup.rotation.x = 0.42;
  neckPivot.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 12), coatMat);
  cranium.scale.set(0.84, 0.95, 1.15);
  headGroup.add(cranium);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.132, 0.36, 12), coatMat);
  muzzle.rotation.x = Math.PI / 2 + 0.15;
  muzzle.scale.set(0.84, 1, 0.94);
  muzzle.position.set(0, -0.06, 0.22);
  muzzle.castShadow = true;
  headGroup.add(muzzle);

  const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 10), coatMat);
  noseTip.scale.set(0.88, 0.82, 0.9);
  noseTip.position.set(0, -0.09, 0.38);
  headGroup.add(noseTip);

  // Alert Horse Eyes, Ears & Golden Chamfron Crest
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x120d0a, roughness: 0.12 });
  [-1, 1].forEach((s) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), eyeMat);
    eye.position.set(s * 0.128, 0.03, 0.08);
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.17, 6), coatMat);
    ear.position.set(s * 0.085, 0.19, -0.04);
    ear.rotation.z = -s * 0.22;
    ear.rotation.x = 0.18;
    headGroup.add(eye, ear);
  });

  // Golden Chamfron Forehead Armor Plate (當盧) & Bridle Bit
  const chamfron = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.28, 4), goldMat);
  chamfron.rotation.x = Math.PI / 2 + 0.12;
  chamfron.scale.set(1.1, 1, 0.35);
  chamfron.position.set(0, 0.02, 0.22);
  const bridleRingL = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 6, 10), goldMat);
  bridleRingL.rotation.y = Math.PI / 2;
  bridleRingL.position.set(-0.088, -0.09, 0.33);
  const bridleRingR = bridleRingL.clone();
  bridleRingR.position.x = 0.088;
  headGroup.add(chamfron, bridleRingL, bridleRingR);

  // Reins (韁繩) curving back toward saddle pommel
  [-1, 1].forEach((s) => {
    const reinCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.09, 0.5, 0.44),
      new THREE.Vector3(s * 0.16, 0.25, 0.18),
      new THREE.Vector3(s * 0.11, 0.16, -0.22),
    ]);
    const rein = new THREE.Mesh(new THREE.TubeGeometry(reinCurve, 8, 0.011, 5, false), leatherMat);
    neckPivot.add(rein);
  });

  // === FLOWING MULTI-STRAND HORSE TAIL ===
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 1.2, -0.76);
  tailPivot.rotation.x = 0.26;
  bodyPivot.add(tailPivot);

  [-0.03, 0, 0.03].forEach((ox, idx) => {
    const tCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(ox, 0, 0),
      new THREE.Vector3(ox * 1.6, -0.24, -0.16),
      new THREE.Vector3(ox * 2.1, -0.56, -0.22 - idx * 0.03),
      new THREE.Vector3(ox * 1.5, -0.82, -0.15),
    ]);
    const strand = new THREE.Mesh(new THREE.TubeGeometry(tCurve, 10, 0.048 - idx * 0.006, 7, false), maneMat);
    strand.castShadow = true;
    tailPivot.add(strand);
  });

  // === 4 ARTICULATED EQUINE LEGS (Thigh/Shoulder + Knee/Hock + Cannon + Iron-Shod Hoof) ===
  const buildLeg = (x, z, isHind) => {
    const hip = new THREE.Group();
    hip.position.set(x, 0.96, z);

    const upperLen = isHind ? 0.44 : 0.42;
    const upper = new THREE.Mesh(
      new THREE.CylinderGeometry(isHind ? 0.115 : 0.098, 0.068, upperLen, 10),
      coatMat
    );
    upper.position.y = -upperLen * 0.5;
    upper.castShadow = true;
    hip.add(upper);

    const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), coatMat);
    kneeJoint.position.y = -upperLen;
    hip.add(kneeJoint);

    const kneePivot = new THREE.Group();
    kneePivot.position.y = -upperLen;
    hip.add(kneePivot);

    const lowerLen = 0.42;
    const cannon = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.046, lowerLen, 10), coatMat);
    cannon.position.y = -lowerLen * 0.5;
    cannon.castShadow = true;
    kneePivot.add(cannon);

    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.074, 0.11, 10), hoofMat);
    hoof.position.set(0, -lowerLen - 0.045, 0.018);
    kneePivot.add(hoof);

    bodyPivot.add(hip);
    return { hip, kneePivot };
  };

  const fl = buildLeg(-0.2, 0.44, false);
  const fr = buildLeg(0.2, 0.44, false);
  const hl = buildLeg(-0.21, -0.45, true);
  const hr = buildLeg(0.21, -0.45, true);

  root.userData = {
    bodyPivot,
    neckPivot,
    tailPivot,
    frontLeft: fl.hip,
    frontLeftKnee: fl.kneePivot,
    frontRight: fr.hip,
    frontRightKnee: fr.kneePivot,
    hindLeft: hl.hip,
    hindLeftKnee: hl.kneePivot,
    hindRight: hr.hip,
    hindRightKnee: hr.kneePivot,
  };

  // userData 內全是會動的樞紐；此時騎手尚未掛上，只合併馬匹本身
  return mergeModel(root, Object.values(root.userData));
}

/**
 * Mount a Heroic General onto their Signature 3D Warhorse!
 * Adjusts rider leg straddle & sitting height while keeping full weapon/arm/cloth animation compatibility.
 */
export function mountGeneralOnHorse(generalMesh, presetOrId = 'guanyu') {
  const mountRoot = new THREE.Group();
  const horse = createWarhorseMesh(presetOrId);
  mountRoot.add(horse);

  // Detach rider's own flat ground shadow circle (horse provides oval ground shadow)
  for (const child of generalMesh.children) {
    if (child.geometry?.type === 'CircleGeometry') child.visible = false;
  }

  // Pose rider's legs straddling the warhorse saddle & stirrups naturally
  generalMesh.scale.setScalar(0.92);
  generalMesh.position.set(0, 0.72, 0.02);
  applyRidingPose(generalMesh);
  if (generalMesh.userData.bossAura) {
    generalMesh.userData.bossAura.position.y = -0.74;
    generalMesh.userData.bossAura.scale.setScalar(1.32);
  }

  horse.userData.bodyPivot.add(generalMesh);

  // Proxy key userData handles so battle & cloth animations drive the rider seamlessly!
  mountRoot.userData = {
    isMounted: true,
    horse,
    riderMesh: generalMesh,
    body: generalMesh.userData.body,
    weapon: generalMesh.userData.weapon,
    weaponTipLocal: generalMesh.userData.weaponTipLocal,
    cape: generalMesh.userData.cape,
    capeMesh: generalMesh.userData.capeMesh,
    leftArm: generalMesh.userData.leftArm,
    rightArm: generalMesh.userData.rightArm,
    head: generalMesh.userData.head,
    bossAura: generalMesh.userData.bossAura,
  };

  return mountRoot;
}

/**
 * AAA Dynasty Warriors: Origins / Wo Long Style Sculpted Heroic 3D Character Builder
 * Upgraded for Desktop GPU (GTX 1060 6GB):
 * - 1024×1024 RGB Normal-Mapped 山文甲 lamellar armor & 蜀錦 silk brocade
 * - LatheGeometry contoured athletic cuirass, sculpted facial bridge/ears, articulated grip hands
 * - Multi-strand sculpted beards, character-specific crowns/helmets (including Sun Shangxiang phoenix hairpin!)
 * - Bezier ExtrudeGeometry & LatheGeometry legendary Three Kingdoms weapons
 */
export function createHeroicGeneralMesh(appearance = {}, weaponType = 'sword', options = {}) {
  const {
    armor = 0x2d7d46,
    cape = 0xb93227,
    skin = 0xf0c8a0,
    helmet = 0xd4af37,
    plume = 0xc0392b,
    beard = false,
  } = appearance;

  const id = options.id || '';
  const scale = options.scale || 1;
  const isBoss = !!options.isBoss;
  const mounted = !!options.mounted;

  const isFemale = id === 'sunshangxiang';
  const isOld = id === 'huangzhong' || id === 'huangzhong_boss' || id === 'zhangjiao';
  const isFierce =
    id === 'zhangfei' ||
    id === 'lvbu' ||
    id === 'huaxiong' ||
    id === 'dianwei' ||
    id === 'xuchu' ||
    id === 'weiyan' ||
    id === 'weiyan_boss' ||
    id === 'dongzhuo' ||
    id === 'ganning';
  const isStrategist =
    weaponType === 'fan' ||
    id === 'zhugeliang' ||
    id === 'pangtong' ||
    id === 'simayi_changan' ||
    id === 'simayi_final' ||
    id === 'zhangjiao' ||
    id === 'jianyong' ||
    id === 'luxun';

  const armorTex = getArmorPBRTextures();
  const silkTex = getSilkBrocadeTextures();

  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  // === 1K NORMAL-MAPPED AAA PBR MATERIALS ===
  const armorMat = new THREE.MeshStandardMaterial({
    color: tameWhite(armor),
    map: isStrategist ? silkTex.map : armorTex.map,
    normalMap: isStrategist ? silkTex.normalMap : armorTex.normalMap,
    normalScale: new THREE.Vector2(isStrategist ? 0.8 : 1.25, isStrategist ? 0.8 : 1.25),
    roughnessMap: isStrategist ? silkTex.roughnessMap : armorTex.roughnessMap,
    roughness: isStrategist ? 0.54 : 0.3,
    metalness: isStrategist ? 0.15 : 0.72,
  });

  const underSuitMat = new THREE.MeshStandardMaterial({
    color: 0x1e2026,
    map: silkTex.map,
    normalMap: silkTex.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.7,
    metalness: 0.2,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf0c75e,
    roughness: 0.18,
    metalness: 0.94,
  });

  const silkMat = new THREE.MeshStandardMaterial({
    color: tameWhite(cape),
    map: silkTex.map,
    normalMap: silkTex.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: silkTex.roughnessMap,
    roughness: 0.55,
    metalness: 0.14,
    side: THREE.DoubleSide,
  });

  const skinMat = new THREE.MeshStandardMaterial({
    color: skin,
    roughness: 0.52,
    metalness: 0.02,
  });

  const hairMat = new THREE.MeshStandardMaterial({
    color: isOld ? 0xbcc1c8 : 0x151316,
    roughness: 0.58,
    metalness: 0.14,
  });

  const plumeMat = new THREE.MeshStandardMaterial({
    color: tameWhite(plume),
    roughness: 0.38,
    emissive: tameWhite(plume),
    emissiveIntensity: 0.28,
  });

  // Ground Contact Shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.56, 28),
    new THREE.MeshBasicMaterial({ color: 0x050404, transparent: true, opacity: 0.38, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);

  // === ARTICULATED ARMORED LEGS WITH SCULPTED GREAVES & BEAST KNEE-GUARDS ===
  const createLeg = (xSign) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xSign * 0.145, 0.78, 0);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.22, 8, 14), underSuitMat);
    thigh.position.y = -0.18;
    thigh.castShadow = true;

    const thighPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.108, 0.09, 0.24, 14, 1, true, -Math.PI * 0.65, Math.PI * 1.3),
      armorMat
    );
    thighPlate.position.y = -0.16;

    // Sculpted Lion-Claw Knee Guard (護膝獸吞)
    const kneeGuard = new THREE.Mesh(new THREE.OctahedronGeometry(0.082, 1), goldMat);
    kneeGuard.scale.set(0.95, 1.15, 0.75);
    kneeGuard.position.set(0, -0.37, 0.062);

    // Contoured LatheGeometry Shin Greave (脛甲)
    const greavePts = [
      new THREE.Vector2(0.064, -0.17),
      new THREE.Vector2(0.072, -0.06),
      new THREE.Vector2(0.088, 0.08),
      new THREE.Vector2(0.08, 0.17),
    ];
    const greave = new THREE.Mesh(new THREE.LatheGeometry(greavePts, 14), armorMat);
    greave.position.y = -0.54;
    greave.castShadow = true;

    const boot = new THREE.Mesh(new THREE.CapsuleGeometry(0.066, 0.13, 8, 12), underSuitMat);
    boot.rotation.x = Math.PI / 2;
    boot.position.set(0, -0.71, 0.052);

    const bootToe = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), goldMat);
    bootToe.scale.set(1, 0.76, 1.22);
    bootToe.position.set(0, -0.72, 0.128);

    legPivot.add(thigh, thighPlate, kneeGuard, greave, boot, bootToe);
    return legPivot;
  };

  const leftLeg = createLeg(-1);
  const rightLeg = createLeg(1);
  body.add(leftLeg, rightLeg);

  // === WAIST, IMPERIAL BELT, TAOTIE BUCKLE, JADE PENDANT & LAYERED TASSETS ===
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.22, 0.18, 16), underSuitMat);
  waist.position.y = 0.84;
  body.add(waist);

  const sashBelt = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.048, 10, 24), silkMat);
  sashBelt.rotation.x = Math.PI / 2;
  sashBelt.position.y = 0.87;
  body.add(sashBelt);

  const goldClasp = new THREE.Mesh(new THREE.OctahedronGeometry(0.088, 1), goldMat);
  goldClasp.scale.set(1.25, 0.92, 0.58);
  goldClasp.position.set(0, 0.87, 0.235);
  body.add(goldClasp);

  const skirtLen = isStrategist ? 0.64 : 0.48;
  const frontTabard = new THREE.Mesh(new THREE.BoxGeometry(0.25, skirtLen, 0.032), silkMat);
  frontTabard.position.set(0, 0.84 - skirtLen * 0.5, 0.198);
  frontTabard.rotation.x = -0.14;
  frontTabard.castShadow = true;
  body.add(frontTabard);

  // Carved Jade Bi-Disc Pendant (漢白玉雙環佩)
  const jadeMat = new THREE.MeshStandardMaterial({
    color: 0x3ee09c,
    emissive: 0x168a5c,
    emissiveIntensity: 0.42,
    roughness: 0.14,
    metalness: 0.2,
  });
  const jadeRing = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.015, 8, 16), jadeMat);
  jadeRing.position.set(0.165, 0.72, 0.195);
  body.add(jadeRing);

  // Dual-tier Curved Armored Hip Tassets (雙層草摺甲裙)
  [-1, 1].forEach((s) => {
    const tassetUpper = new THREE.Mesh(
      new THREE.BoxGeometry(0.062, isStrategist ? 0.56 : 0.36, 0.29),
      armorMat
    );
    tassetUpper.position.set(s * 0.248, 0.68, 0);
    tassetUpper.rotation.z = s * 0.19;
    const tassetRim = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.046, 0.3), goldMat);
    tassetRim.position.set(s * 0.28, isStrategist ? 0.42 : 0.52, 0);
    body.add(tassetUpper, tassetRim);
  });

  // === LATHE-SCULPTED ATHLETIC CUIRASS TORSO (車削曲面立體收腰胸甲) ===
  const chestTopR = isFemale ? 0.205 : isStrategist ? 0.228 : 0.288;
  const waistR = isFemale ? 0.146 : 0.184;
  const torsoPts = [
    new THREE.Vector2(waistR * 1.04, 0.0),
    new THREE.Vector2(waistR, 0.12),
    new THREE.Vector2((waistR + chestTopR) * 0.52, 0.28),
    new THREE.Vector2(chestTopR * 1.03, 0.44),
    new THREE.Vector2(chestTopR * 0.88, 0.54),
  ];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 20), armorMat);
  torso.position.y = 0.91;
  torso.scale.set(1.14, 1, 0.79);
  torso.castShadow = true;
  torso.receiveShadow = true;
  body.add(torso);

  // Sculpted Twin Pectoral Plates + Embossed Dragon Heart-Mirror (護心鏡)
  const pecPlate = new THREE.Mesh(
    new THREE.SphereGeometry(chestTopR * 0.86, 18, 12, 0, Math.PI, 0.18, Math.PI * 0.62),
    armorMat
  );
  pecPlate.position.set(0, 1.24, 0.055);
  pecPlate.scale.set(1.14, 0.76, 0.86);
  body.add(pecPlate);

  const medallionRing = new THREE.Mesh(new THREE.TorusGeometry(0.116, 0.024, 10, 22), goldMat);
  medallionRing.position.set(0, 1.24, 0.238);
  const medallionCore = new THREE.Mesh(new THREE.SphereGeometry(0.096, 16, 12), goldMat);
  medallionCore.scale.set(1, 1, 0.36);
  medallionCore.position.set(0, 1.24, 0.228);
  body.add(medallionRing, medallionCore);

  // High Armored Imperial Gorget Collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.175, 0.192, 0.115, 16, 1, true, Math.PI * 0.24, Math.PI * 1.52),
    goldMat
  );
  collar.position.set(0, 1.44, -0.02);
  collar.rotation.y = Math.PI;
  body.add(collar);

  // === MULTI-LAYERED TAOTIE BEAST-HEAD PAULDRONS (立體饕餮吞獸飛翼肩鎧) ===
  [-1, 1].forEach((s) => {
    const pg = new THREE.Group();
    pg.position.set(s * (chestTopR + 0.082), 1.4, 0);

    const pMain = new THREE.Mesh(
      new THREE.SphereGeometry(isStrategist ? 0.138 : 0.194, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
      armorMat
    );
    pMain.scale.set(1.24, 0.84, 1.1);
    pMain.rotation.z = -s * 0.38;
    pMain.castShadow = true;

    const pTrim = new THREE.Mesh(
      new THREE.TorusGeometry(isStrategist ? 0.132 : 0.178, 0.024, 10, 20),
      goldMat
    );
    pTrim.rotation.x = Math.PI / 2;
    pTrim.rotation.y = s * 0.38;
    pTrim.position.y = 0.015;

    pg.add(pMain, pTrim);

    if (!isStrategist) {
      // Sculpted Golden Beast-Head Snout & Brow Boss on Shoulder
      const beastBoss = new THREE.Mesh(new THREE.OctahedronGeometry(0.068, 1), goldMat);
      beastBoss.scale.set(0.85, 0.9, 1.25);
      beastBoss.position.set(s * 0.08, 0.05, 0.08);
      pg.add(beastBoss);

      const pLower = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.046, 0.25), armorMat);
      pLower.position.set(s * 0.095, -0.095, 0);
      pLower.rotation.z = -s * 0.55;

      const wingCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.06, 0.06, 0),
        new THREE.Vector3(s * 0.23, 0.19, -0.04),
        new THREE.Vector3(s * 0.3, 0.31, -0.09),
      ]);
      const wing = new THREE.Mesh(new THREE.TubeGeometry(wingCurve, 10, 0.032, 8, false), goldMat);
      pg.add(pLower, wing);
    }
    body.add(pg);
  });

  // === HIGH-SUBDIVISION DYNAMIC SILK WAR CAPE (12×16 Smooth Cloth Mesh!) ===
  const capePivot = new THREE.Group();
  capePivot.position.set(0, 1.42, -0.175);
  const capeGeo = new THREE.PlaneGeometry(0.7, 1.16, 12, 16);
  const cPos = capeGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const y = cPos.getY(i);
    const t = (0.58 - y) / 1.16;
    cPos.setX(i, cPos.getX(i) * (0.68 + t * 0.64));
    cPos.setZ(i, -t * 0.26);
  }
  capeGeo.computeVertexNormals();
  const capeMesh = new THREE.Mesh(capeGeo, silkMat);
  capeMesh.position.y = -0.58;
  capeMesh.castShadow = true;
  capeMesh.userData.basePos = new Float32Array(cPos.array);
  capeMesh.userData.noMerge = true; // 布料逐幀改頂點，不可合併
  capePivot.add(capeMesh);
  body.add(capePivot);

  // === ARTICULATED ARMS, DRAGON VAMBRACES & SCULPTED GRIP HANDS ===
  const createArm = (xSign) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(xSign * (chestTopR + 0.1), 1.36, 0);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.2, 8, 12), armorMat);
    upper.position.y = -0.15;
    upper.castShadow = true;

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), goldMat);
    elbow.position.y = -0.29;

    const gauntletPts = [
      new THREE.Vector2(0.052, -0.14),
      new THREE.Vector2(0.06, 0.0),
      new THREE.Vector2(0.072, 0.14),
    ];
    const gauntlet = new THREE.Mesh(new THREE.LatheGeometry(gauntletPts, 12), goldMat);
    gauntlet.position.y = -0.44;

    // Sculpted Hand: Palm + Thumb + Curled Finger Grip Block
    const handGroup = new THREE.Group();
    handGroup.position.y = -0.6;
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 10), skinMat);
    palm.scale.set(0.92, 1.05, 1.08);
    const fingers = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.055, 6, 8), skinMat);
    fingers.rotation.z = Math.PI / 2;
    fingers.position.set(0, -0.02, 0.042);
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.038, 5, 6), skinMat);
    thumb.position.set(-xSign * 0.042, 0.005, 0.035);
    thumb.rotation.z = xSign * 0.5;
    handGroup.add(palm, fingers, thumb);

    armPivot.add(upper, elbow, gauntlet, handGroup);
    return armPivot;
  };

  const leftArm = createArm(-1);
  const rightArm = createArm(1);
  rightArm.rotation.x = -0.46;
  leftArm.rotation.x = 0.14;
  body.add(leftArm, rightArm);

  // === SCULPTED HEAD (3D Nose Bridge, Ears, 512px HD Face, Multi-Strand Beards, Iconic Crowns) ===
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.66, 0);
  body.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, 0.15, 12), skinMat);
  neck.position.y = -0.12;
  headGroup.add(neck);

  const faceTex = createHeroFaceTexture({
    skinHex: skin,
    isFemale,
    isFierce,
    isOld,
    hasBeard: beard,
  });
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTex,
    roughness: 0.46,
    metalness: 0.02,
  });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 24), faceMat);
  head.scale.set(0.92, 1.1, 0.96);
  head.rotation.y = -Math.PI / 2;
  head.castShadow = true;
  headGroup.add(head);

  // Real 3D Sculpted Nose Bridge & 3D Ears for crisp profile silhouette!
  const noseBridge = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.072, 5), skinMat);
  noseBridge.scale.set(0.85, 1, 1.15);
  noseBridge.rotation.x = 0.24;
  noseBridge.position.set(0, -0.012, 0.184);
  headGroup.add(noseBridge);

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), skinMat);
    ear.scale.set(0.45, 1.05, 0.72);
    ear.position.set(s * 0.172, -0.01, -0.01);
    headGroup.add(ear);
  });

  // Sculpted Hair Volume & Flowing Side Locks
  const hairBack = new THREE.Mesh(
    new THREE.SphereGeometry(0.205, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hairBack.position.set(0, 0.035, -0.025);
  hairBack.rotation.x = -0.28;
  headGroup.add(hairBack);

  [-1, 1].forEach((s) => {
    const lockCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.155, 0.04, 0.03),
      new THREE.Vector3(s * 0.168, -0.08, 0.045),
      new THREE.Vector3(s * 0.148, -0.2, 0.06),
    ]);
    const lock = new THREE.Mesh(new THREE.TubeGeometry(lockCurve, 8, 0.022, 6, false), hairMat);
    headGroup.add(lock);
  });

  // Multi-Strand Sculpted Heroic Beards (關羽三縷美髯 / 張飛炸裂虎鬚 / 老將長鬚)
  if (beard) {
    const beardGroup = new THREE.Group();
    headGroup.add(beardGroup);
    root.userData.beardGroup = beardGroup;

    if (id === 'guanyu' || id === 'zhangjiao') {
      // Iconic Three-Strand Flowing Long Silk Beard (三縷長髯)
      [-0.048, 0, 0.048].forEach((bx, idx) => {
        const len = idx === 1 ? 0.48 : 0.41;
        const bCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(bx, -0.11, 0.155),
          new THREE.Vector3(bx * 1.15, -0.26, 0.175),
          new THREE.Vector3(bx * 0.9, -0.11 - len, 0.145),
        ]);
        const strand = new THREE.Mesh(
          new THREE.TubeGeometry(bCurve, 10, idx === 1 ? 0.032 : 0.024, 7, false),
          hairMat
        );
        beardGroup.add(strand);
      });
    } else if (id === 'zhangfei' || id === 'dongzhuo') {
      // Bristling Tiger-Whisker Fanned Beard (燕頷虎鬚・虬髯)
      for (let i = -3; i <= 3; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.21, 6), hairMat);
        spike.rotation.x = Math.PI - 0.25;
        spike.rotation.z = i * 0.26;
        spike.position.set(i * 0.034, -0.16 + Math.abs(i) * 0.015, 0.14 - Math.abs(i) * 0.012);
        beardGroup.add(spike);
      }
    } else {
      [-0.03, 0, 0.03].forEach((bx, idx) => {
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(idx === 1 ? 0.048 : 0.032, idx === 1 ? 0.24 : 0.18, 8),
          hairMat
        );
        cone.rotation.x = Math.PI - 0.12;
        cone.position.set(bx, -0.2, 0.15);
        beardGroup.add(cone);
      });
    }
  }

  // === CHARACTER-SPECIFIC SCULPTED CROWNS, HAIRPINS & WAR HELMETS ===
  const helmetMat = new THREE.MeshStandardMaterial({
    color: tameWhite(helmet),
    map: armorTex.map,
    normalMap: armorTex.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.2,
    metalness: 0.82,
  });

  const plumeGroup = new THREE.Group();
  headGroup.add(plumeGroup);
  root.userData.plumeGroup = plumeGroup;

  if (isFemale) {
    // Sun Shangxiang: Sculpted High Chignon Hair Bun + Golden Phoenix Hairpin (鳳釵步搖) + Silk Headband
    const headband = new THREE.Mesh(new THREE.TorusGeometry(0.186, 0.022, 8, 22), silkMat);
    headband.rotation.x = Math.PI / 2 - 0.15;
    headband.position.y = 0.09;
    const diadem = new THREE.Mesh(new THREE.OctahedronGeometry(0.046, 1), goldMat);
    diadem.scale.set(1.2, 0.9, 0.55);
    diadem.position.set(0, 0.12, 0.185);

    const chignon = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), hairMat);
    chignon.scale.set(0.9, 1.18, 0.9);
    chignon.position.set(0, 0.23, -0.05);

    const hairpinBar = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.34, 8), goldMat);
    hairpinBar.rotation.z = Math.PI / 2 - 0.18;
    hairpinBar.position.set(0, 0.24, -0.05);
    const phoenixWing = new THREE.Mesh(new THREE.OctahedronGeometry(0.038, 0), plumeMat);
    phoenixWing.position.set(0.17, 0.27, -0.05);

    headGroup.add(headband, diadem, chignon, hairpinBar, phoenixWing);
  } else if (
    id === 'zhugeliang' ||
    id === 'pangtong' ||
    id === 'simayi_changan' ||
    id === 'simayi_final' ||
    id === 'jianyong' ||
    id === 'xushu' ||
    id === 'luxun'
  ) {
    // Tiered LatheGeometry Scholar Guan-Jin Crown (臥龍綸巾 / 道冠)
    const crownPts = [
      new THREE.Vector2(0.182, 0.0),
      new THREE.Vector2(0.176, 0.08),
      new THREE.Vector2(0.158, 0.19),
      new THREE.Vector2(0.132, 0.28),
      new THREE.Vector2(0.0, 0.3),
    ];
    const cap = new THREE.Mesh(new THREE.LatheGeometry(crownPts, 16), helmetMat);
    cap.position.y = 0.085;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.182, 0.024, 8, 20), goldMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.11;
    const jadePin = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), jadeMat);
    jadePin.position.set(0, 0.16, 0.175);
    headGroup.add(cap, band, jadePin);
  } else if (id === 'lvbu') {
    // Lu Bu: Filigree Purple-Gold Crown (束髮紫金冠) + High-Detail Dual Pheasant Plumes (雙雉雞翎)
    const crownPts = [
      new THREE.Vector2(0.188, 0.0),
      new THREE.Vector2(0.195, 0.06),
      new THREE.Vector2(0.152, 0.18),
      new THREE.Vector2(0.165, 0.24),
      new THREE.Vector2(0.0, 0.25),
    ];
    const crown = new THREE.Mesh(new THREE.LatheGeometry(crownPts, 14), goldMat);
    crown.position.y = 0.095;
    headGroup.add(crown);

    [-1, 1].forEach((s) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.07, 0.28, -0.02),
        new THREE.Vector3(s * 0.28, 0.68, -0.2),
        new THREE.Vector3(s * 0.48, 0.64, -0.58),
        new THREE.Vector3(s * 0.58, 0.32, -0.96),
      ]);
      const feather = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.024, 8, false), plumeMat);
      const featherGold = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.011, 6, false), goldMat);
      featherGold.position.y = 0.012;
      plumeGroup.add(feather, featherGold);
    });
  } else if (id === 'guanyu') {
    // Guan Yu: Sculpted Emerald Brocade War-Wrap + Engraved Dragon Headband
    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.192, 0.16, 18), helmetMat);
    wrap.position.y = 0.155;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.48),
      helmetMat
    );
    dome.position.y = 0.23;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.026, 10, 22), goldMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.11;
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.44, 0.022), silkMat);
    tailL.position.set(-0.045, -0.02, -0.21);
    tailL.rotation.x = 0.38;
    const tailR = tailL.clone();
    tailR.position.x = 0.045;
    headGroup.add(wrap, dome, band);
    plumeGroup.add(tailL, tailR);
  } else {
    // Sculpted Han War Helmet with Cheek-Guards (頓項護耳), Brow Visor & Horsehair Plume
    const helm = new THREE.Mesh(
      new THREE.SphereGeometry(0.214, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
      helmetMat
    );
    helm.position.y = 0.055;
    helm.castShadow = true;

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.024, 10, 22), goldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.06;

    // Armored Cheek-Guards (護耳甲片)
    [-1, 1].forEach((s) => {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.16, 0.12), helmetMat);
      cheek.position.set(s * 0.192, -0.02, -0.01);
      cheek.rotation.z = s * 0.16;
      headGroup.add(cheek);

      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.24, 5), goldMat);
      crest.position.set(s * 0.068, 0.2, 0.185);
      crest.rotation.z = -s * 0.45;
      headGroup.add(crest);
    });

    const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.055, 0.09, 10), goldMat);
    finial.position.y = 0.27;
    headGroup.add(helm, rim, finial);

    const pCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.3, 0),
      new THREE.Vector3(0, 0.46, -0.15),
      new THREE.Vector3(0, 0.26, -0.44),
    ]);
    const pTube = new THREE.Mesh(new THREE.TubeGeometry(pCurve, 16, 0.048, 10, false), plumeMat);
    plumeGroup.add(pTube);
  }

  // === BEZIER EXTRUDED & LATHE-SCULPTED LEGENDARY THREE KINGDOMS WEAPONS ===
  const weaponGroup = new THREE.Group();
  weaponGroup.position.set(0, -0.6, 0.06);
  rightArm.add(weaponGroup);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4f2b14, roughness: 0.58, metalness: 0.08 });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xaab5c1,
    roughness: 0.52,
    metalness: 0.92,
    emissive: 0x3b5978,
    emissiveIntensity: 0.08,
  });
  const darkIronMat = new THREE.MeshStandardMaterial({
    color: 0x2c323d,
    roughness: 0.28,
    metalness: 0.88,
  });

  // Track local weapon tip position for 3D Ribbon Trail emission
  let weaponTipLocal = new THREE.Vector3(0, 1.9, 0);

  if (weaponType === 'guandao') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.033, 2.28, 14), woodMat);
    shaft.position.y = 0.5;

    // Coiled Golden Grip Rings & Butt-Spike (鐏)
    const buttSpike = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.16, 10), goldMat);
    buttSpike.rotation.x = Math.PI;
    buttSpike.position.y = -0.7;
    const gripRing = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.012, 8, 14), goldMat);
    gripRing.rotation.x = Math.PI / 2;
    gripRing.position.y = 0.92;
    weaponGroup.add(shaft, buttSpike, gripRing);

    if (id === 'lvbu') {
      // ★ 呂布專屬：方天畫戟 (Sky Piercer Halberd — Central Spear + Dual Sculpted Crescent Moon Blades)
      const collar = new THREE.Mesh(new THREE.OctahedronGeometry(0.088, 1), goldMat);
      collar.position.y = 1.58;

      const tipShape = new THREE.Shape();
      tipShape.moveTo(0, 0);
      tipShape.lineTo(0.058, 0.14);
      tipShape.lineTo(0, 0.66);
      tipShape.lineTo(-0.058, 0.14);
      tipShape.closePath();
      const centerSpear = new THREE.Mesh(
        new THREE.ExtrudeGeometry(tipShape, {
          depth: 0.022,
          bevelEnabled: true,
          bevelThickness: 0.012,
          bevelSize: 0.01,
          bevelSegments: 2,
        }),
        steelMat
      );
      centerSpear.position.set(0, 1.62, -0.011);

      // Sculpted Double-Crescent Moon Ear-Blades (雙月牙戟耳)
      const crescentShape = new THREE.Shape();
      crescentShape.moveTo(0.05, 0.04);
      crescentShape.quadraticCurveTo(0.32, 0.1, 0.34, 0.36);
      crescentShape.quadraticCurveTo(0.32, 0.62, 0.05, 0.68);
      crescentShape.quadraticCurveTo(0.2, 0.52, 0.2, 0.36);
      crescentShape.quadraticCurveTo(0.2, 0.2, 0.05, 0.04);

      const crescentGeo = new THREE.ExtrudeGeometry(crescentShape, {
        depth: 0.018,
        bevelEnabled: true,
        bevelThickness: 0.009,
        bevelSize: 0.008,
        bevelSegments: 2,
      });

      [-1, 1].forEach((s) => {
        const ear = new THREE.Mesh(crescentGeo, steelMat);
        ear.scale.x = s;
        ear.position.set(0, 1.48, -0.009);
        const strut1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.036, 0.036), goldMat);
        strut1.position.set(s * 0.09, 1.72, 0);
        const strut2 = strut1.clone();
        strut2.position.y = 1.92;
        weaponGroup.add(ear, strut1, strut2);
      });

      const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.32, 10), plumeMat);
      tassel.position.set(0, 1.42, 0);
      tassel.rotation.x = Math.PI;
      weaponGroup.add(collar, centerSpear, tassel);
      weaponTipLocal.set(0, 2.28, 0);
    } else {
      // ★ 關羽青龍偃月刀 / 名將偃月大刀 (Sculpted Dragon-Jaws Collar + Curved Beveled Saber + Spine Notch)
      const dragonJaws = new THREE.Mesh(new THREE.OctahedronGeometry(0.092, 1), goldMat);
      dragonJaws.scale.set(0.95, 1.25, 1.35);
      dragonJaws.position.y = 1.54;

      const bladeShape = new THREE.Shape();
      bladeShape.moveTo(-0.03, 0);
      bladeShape.quadraticCurveTo(0.28, 0.16, 0.32, 0.56);
      bladeShape.quadraticCurveTo(0.33, 0.78, 0.08, 0.96);
      bladeShape.lineTo(-0.05, 0.72);
      bladeShape.lineTo(-0.02, 0.64);
      bladeShape.lineTo(-0.055, 0.52);
      bladeShape.lineTo(-0.035, 0);
      bladeShape.closePath();

      const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.022,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.012,
        bevelSegments: 2,
      });
      const blade = new THREE.Mesh(bladeGeo, steelMat);
      blade.position.set(0, 1.56, -0.011);
      blade.rotation.y = Math.PI / 2;

      // Golden engraved dragon spine along the back of the blade
      const spine = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.62, 0.044), goldMat);
      spine.position.set(0, 1.88, -0.035);

      const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.3, 10), plumeMat);
      tassel.position.set(0, 1.42, -0.095);
      tassel.rotation.x = Math.PI;

      weaponGroup.add(dragonJaws, blade, spine, tassel);
      weaponTipLocal.set(0, 2.48, 0);
    }
    weaponGroup.rotation.x = 0.72;
  } else if (weaponType === 'spear') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 2.46, 14), woodMat);
    shaft.position.y = 0.58;
    const buttSpike = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.15, 10), goldMat);
    buttSpike.rotation.x = Math.PI;
    buttSpike.position.y = -0.7;

    let spearTip;
    if (id === 'zhangfei') {
      // ★ 張飛專屬：丈八點鋼蛇矛 (Continuous S-Wave Undulating Serpent Blade via Bezier ExtrudeGeometry!)
      const sShape = new THREE.Shape();
      sShape.moveTo(-0.038, 0);
      sShape.bezierCurveTo(-0.095, 0.14, 0.055, 0.28, -0.065, 0.44);
      sShape.bezierCurveTo(-0.115, 0.56, 0.045, 0.68, 0.0, 0.84);
      sShape.bezierCurveTo(0.095, 0.68, -0.045, 0.56, 0.065, 0.44);
      sShape.bezierCurveTo(0.125, 0.28, -0.025, 0.14, 0.038, 0);
      sShape.closePath();

      const serpentGeo = new THREE.ExtrudeGeometry(sShape, {
        depth: 0.02,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 2,
      });
      spearTip = new THREE.Mesh(serpentGeo, steelMat);
      spearTip.position.set(0, 1.76, -0.01);
      weaponTipLocal.set(0, 2.58, 0);
    } else {
      // ★ 趙雲龍膽亮銀槍 / 馬超虎頭湛金槍 (Diamond-Bevel Ribbed Spearhead)
      const pShape = new THREE.Shape();
      pShape.moveTo(0, 0);
      pShape.lineTo(0.072, 0.15);
      pShape.lineTo(0, 0.68);
      pShape.lineTo(-0.072, 0.15);
      pShape.closePath();
      const pGeo = new THREE.ExtrudeGeometry(pShape, {
        depth: 0.022,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.01,
        bevelSegments: 2,
      });
      spearTip = new THREE.Mesh(pGeo, steelMat);
      spearTip.position.set(0, 1.78, -0.011);
      weaponTipLocal.set(0, 2.45, 0);
    }

    const collarRing = new THREE.Mesh(new THREE.OctahedronGeometry(0.076, 1), goldMat);
    collarRing.position.y = 1.74;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.086, 0.32, 10), plumeMat);
    tassel.position.y = 1.58;
    tassel.rotation.x = Math.PI;
    weaponGroup.add(shaft, buttSpike, spearTip, collarRing, tassel);
    weaponGroup.rotation.x = 0.74;
  } else if (weaponType === 'fan') {
    // ★ 諸葛亮鶴羽扇 / 鳳雛赤羽扇 (11 Sculpted Individual Overlapping Feathers + Golden Quills + Jade Handle)
    const fanGroup = new THREE.Group();
    const isPhoenix = id === 'pangtong';
    const featherMat = new THREE.MeshStandardMaterial({
      color: isPhoenix ? 0xf7a928 : 0xcecbbf,
      emissive: id === 'zhugeliang' ? 0x3b82f6 : isPhoenix ? 0xea580c : 0x000000,
      emissiveIntensity: isPhoenix ? 0.2 : id === 'zhugeliang' ? 0.1 : 0,
      roughness: 0.32,
      side: THREE.DoubleSide,
    });

    const fShape = new THREE.Shape();
    fShape.moveTo(0, 0);
    fShape.quadraticCurveTo(0.044, 0.16, 0.036, 0.38);
    fShape.quadraticCurveTo(0, 0.48, -0.036, 0.38);
    fShape.quadraticCurveTo(-0.044, 0.16, 0, 0);
    const fGeo = new THREE.ExtrudeGeometry(fShape, { depth: 0.005, bevelEnabled: false });

    for (let i = -5; i <= 5; i++) {
      const vane = new THREE.Group();
      const feather = new THREE.Mesh(fGeo, featherMat);
      const quill = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.005, 0.38, 5), goldMat);
      quill.position.set(0, 0.19, 0.004);
      vane.add(feather, quill);
      vane.position.set(0, 0.11, i * 0.002);
      vane.rotation.z = -i * 0.135;
      fanGroup.add(vane);
    }

    const guard = new THREE.Mesh(new THREE.OctahedronGeometry(0.052, 1), goldMat);
    guard.scale.set(1.3, 0.7, 0.5);
    guard.position.y = 0.11;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.26, 10), jadeMat);
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.16, 8), plumeMat);
    tassel.rotation.x = Math.PI;
    tassel.position.y = -0.2;

    fanGroup.add(guard, handle, tassel);
    fanGroup.rotation.x = 0.55;
    weaponGroup.add(fanGroup);
    weaponTipLocal.set(0, 0.65, 0);
  } else if (weaponType === 'bow') {
    // ★ 養由基複合反曲雕弓 + 背負箭壺 (Double-Recurve Composite Bow + Nocked Arrow + Back Quiver)
    const bowPts = [
      new THREE.Vector3(0, -0.52, -0.06),
      new THREE.Vector3(0, -0.36, 0.18),
      new THREE.Vector3(0, -0.14, 0.24),
      new THREE.Vector3(0, 0, 0.16),
      new THREE.Vector3(0, 0.14, 0.24),
      new THREE.Vector3(0, 0.36, 0.18),
      new THREE.Vector3(0, 0.52, -0.06),
    ];
    const bowCurve = new THREE.CatmullRomCurve3(bowPts);
    const bowLimb = new THREE.Mesh(new THREE.TubeGeometry(bowCurve, 24, 0.028, 10, false), goldMat);
    bowLimb.position.set(0, 0.12, 0.06);

    const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.22, 10), darkIronMat);
    riser.position.set(0, 0.12, 0.22);

    const bowString = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.04, 6), steelMat);
    bowString.position.set(0, 0.12, 0.0);

    // Nocked golden arrow ready to fire
    const arrowShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.76, 6), woodMat);
    arrowShaft.rotation.x = Math.PI / 2;
    arrowShaft.position.set(0, 0.12, 0.24);
    const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.11, 4), steelMat);
    arrowHead.rotation.x = Math.PI / 2;
    arrowHead.position.set(0, 0.12, 0.65);

    weaponGroup.add(bowLimb, riser, bowString, arrowShaft, arrowHead);

    // Back-mounted Ornate Quiver with Fletched Arrows
    const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.07, 0.58, 12), darkIronMat);
    quiver.position.set(0.18, 1.24, -0.24);
    quiver.rotation.z = -0.32;
    for (let a = -1; a <= 1; a++) {
      const fletch = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.12, 4), plumeMat);
      fletch.position.set(0.24 + a * 0.025, 1.56, -0.24);
      body.add(fletch);
    }
    body.add(quiver);
    weaponTipLocal.set(0, 0.15, 0.68);
  } else if (weaponType === 'dual_sword') {
    // ★ 劉備專屬：仁德雌雄雙股劍 (Dual Diamond-Beveled Han Jian + Winged Dragon-Phoenix Crossguards + Scabbard)
    const buildHanJian = (accentMat) => {
      const sg = new THREE.Group();
      const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.044, 1), accentMat);
      pommel.position.y = -0.13;
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.22, 10), woodMat);

      const gShape = new THREE.Shape();
      gShape.moveTo(0, -0.02);
      gShape.quadraticCurveTo(0.14, 0.02, 0.16, 0.08);
      gShape.quadraticCurveTo(0.06, 0.04, 0, 0.05);
      gShape.quadraticCurveTo(-0.06, 0.04, -0.16, 0.08);
      gShape.quadraticCurveTo(-0.14, 0.02, 0, -0.02);
      const guard = new THREE.Mesh(
        new THREE.ExtrudeGeometry(gShape, { depth: 0.036, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008 }),
        accentMat
      );
      guard.position.set(0, 0.11, -0.018);

      const bShape = new THREE.Shape();
      bShape.moveTo(-0.036, 0);
      bShape.lineTo(0.036, 0);
      bShape.lineTo(0.028, 1.06);
      bShape.lineTo(0, 1.26);
      bShape.lineTo(-0.028, 1.06);
      bShape.closePath();
      const blade = new THREE.Mesh(
        new THREE.ExtrudeGeometry(bShape, {
          depth: 0.014,
          bevelEnabled: true,
          bevelThickness: 0.01,
          bevelSize: 0.008,
          bevelSegments: 2,
        }),
        steelMat
      );
      blade.position.set(0, 0.14, -0.007);

      sg.add(pommel, grip, guard, blade);
      sg.rotation.x = 0.78;
      return sg;
    };

    weaponGroup.add(buildHanJian(goldMat));
    const leftWeapon = buildHanJian(jadeMat);
    leftWeapon.position.set(0, -0.6, 0.06);
    leftArm.rotation.x = -0.38;
    leftArm.add(leftWeapon);

    // Waist-hung Twin Lacquered Scabbard (雙股劍鞘)
    const scabbard = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.92, 0.045), darkIronMat);
    scabbard.position.set(-0.26, 0.62, -0.06);
    scabbard.rotation.x = 0.55;
    body.add(scabbard);
    weaponTipLocal.set(0, 1.45, 0);
  } else if (weaponType === 'blade') {
    // ★ 漢代環首大刀 / 古錠刀 (Authentic Han Ring-Pommel Curved Broadsaber!)
    const ringPommel = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.013, 8, 16), goldMat);
    ringPommel.position.y = -0.16;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.24, 10), woodMat);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.048, 0.085), goldMat);
    guard.position.y = 0.13;

    const saberShape = new THREE.Shape();
    saberShape.moveTo(-0.038, 0);
    saberShape.quadraticCurveTo(0.06, 0.45, 0.095, 0.98);
    saberShape.lineTo(0.01, 1.24);
    saberShape.quadraticCurveTo(-0.045, 0.65, -0.042, 0);
    saberShape.closePath();

    const saber = new THREE.Mesh(
      new THREE.ExtrudeGeometry(saberShape, {
        depth: 0.018,
        bevelEnabled: true,
        bevelThickness: 0.011,
        bevelSize: 0.009,
        bevelSegments: 2,
      }),
      steelMat
    );
    saber.position.set(0, 0.15, -0.009);
    saber.rotation.y = Math.PI / 2;

    weaponGroup.add(ringPommel, grip, guard, saber);
    weaponGroup.rotation.x = 0.78;
    weaponTipLocal.set(0, 1.42, 0);
  } else {
    // ★ 倚天劍 / 王道漢劍 (Imperial Beveled Broad-Jian with Carved Crossguard)
    const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.05, 1), goldMat);
    pommel.position.y = -0.15;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.24, 10), woodMat);

    const gShape = new THREE.Shape();
    gShape.moveTo(0, -0.025);
    gShape.quadraticCurveTo(0.16, 0.02, 0.18, 0.085);
    gShape.quadraticCurveTo(0.07, 0.045, 0, 0.06);
    gShape.quadraticCurveTo(-0.07, 0.045, -0.18, 0.085);
    gShape.quadraticCurveTo(-0.16, 0.02, 0, -0.025);
    const guard = new THREE.Mesh(
      new THREE.ExtrudeGeometry(gShape, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01 }),
      goldMat
    );
    guard.position.set(0, 0.12, -0.02);

    const bShape = new THREE.Shape();
    bShape.moveTo(-0.045, 0);
    bShape.lineTo(0.045, 0);
    bShape.lineTo(0.034, 1.12);
    bShape.lineTo(0, 1.34);
    bShape.lineTo(-0.034, 1.12);
    bShape.closePath();
    const blade = new THREE.Mesh(
      new THREE.ExtrudeGeometry(bShape, {
        depth: 0.016,
        bevelEnabled: true,
        bevelThickness: 0.011,
        bevelSize: 0.009,
        bevelSegments: 2,
      }),
      steelMat
    );
    blade.position.set(0, 0.15, -0.008);

    weaponGroup.add(pommel, grip, guard, blade);
    weaponGroup.rotation.x = 0.78;
    weaponTipLocal.set(0, 1.5, 0);
  }

  // Boss War Banner + Luminous HDR Bloom Aura Ring
  if (isBoss) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 2.65, 10), woodMat);
    pole.position.set(-0.28, 1.32, -0.3);
    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 1.12),
      new THREE.MeshStandardMaterial({
        color: cape,
        map: silkTex.map,
        normalMap: silkTex.normalMap,
        emissive: cape,
        emissiveIntensity: 0.42,
        side: THREE.DoubleSide,
      })
    );
    flag.position.set(-0.28, 2.08, -0.64);
    flag.rotation.y = Math.PI / 2;
    body.add(pole, flag);

    const aura = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.78, 36),
      new THREE.MeshBasicMaterial({
        color: 0xffc13b,
        transparent: true,
        opacity: 0.86,
        side: THREE.DoubleSide,
      })
    );
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.04;
    root.add(aura);
    root.userData.bossAura = aura;
  }

  root.scale.setScalar(scale * (isBoss ? 1.15 : 1));
  root.userData.body = body;
  root.userData.weapon = weaponGroup;
  root.userData.weaponTipLocal = weaponTipLocal;
  root.userData.cape = capePivot;
  root.userData.capeMesh = capeMesh;
  root.userData.leftLeg = leftLeg;
  root.userData.rightLeg = rightLeg;
  root.userData.leftArm = leftArm;
  root.userData.rightArm = rightArm;
  root.userData.head = headGroup;

  // 合併靜態零件；騎乘時腿部固定不動，擺好跨坐姿勢後併入軀幹
  if (mounted) applyRidingPose(root);
  const anchors = Object.values(root.userData).filter(
    (v) => v?.isObject3D && !(mounted && (v === leftLeg || v === rightLeg))
  );
  mergeModel(root, anchors);

  if (mounted) {
    const mountedGroup = mountGeneralOnHorse(root, id);
    mountedGroup.scale.setScalar(scale * (isBoss ? 1.12 : 1));
    return mountedGroup;
  }

  return root;
}

/**
 * Create a detailed Ancient Chinese Town NPC with HD painted face & silk robes
 */
export function createTownNPCMesh(role = 'villager') {
  const presets = {
    inn: { armor: 0x8f4e27, cape: 0xd9a24c, helmet: 0x3b281c, plume: 0xe6c15c, weapon: 'fan', skin: 0xf2ccb0 },
    blacksmith: { armor: 0x3f2e28, cape: 0x992b24, helmet: 0x262120, plume: 0xf97316, weapon: 'blade', skin: 0xdba882, beard: true },
    merchant: { armor: 0x2c6e5c, cape: 0xd4af37, helmet: 0x234f42, plume: 0x86efac, weapon: 'fan', skin: 0xf0cba8 },
    governor: { armor: 0x8f2822, cape: 0xd9b35c, helmet: 0x222026, plume: 0xfacc15, weapon: 'sword', skin: 0xf2ccb0, beard: true },
    guard: { armor: 0x2a6640, cape: 0x1b472b, helmet: 0x94a3b8, plume: 0xdc2626, weapon: 'spear', skin: 0xe8be98 },
    villager: { armor: 0x5c6b73, cape: 0x475569, helmet: 0x3b3530, plume: 0xcbd5e1, weapon: 'fan', skin: 0xefd0b4 },
  };
  const p = presets[role] || presets.villager;
  const mesh = createHeroicGeneralMesh(
    {
      armor: p.armor,
      cape: p.cape,
      skin: p.skin,
      helmet: p.helmet,
      plume: p.plume,
      beard: !!p.beard,
    },
    p.weapon,
    { scale: 0.94 }
  );
  if (role === 'villager' || role === 'inn' || role === 'merchant') {
    if (mesh.userData.weapon) mesh.userData.weapon.visible = false;
  }
  return mesh;
}

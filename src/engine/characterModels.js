import * as THREE from 'three';
import {
  getArmorPBRTextures,
  getSilkBrocadeTextures,
  createHeroFaceTexture,
} from './aaaMaterials.js';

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
 * Real-time AAA Cloth Simulation helper for hero war capes
 */
export function animateHeroCloth(mesh, elapsed, speedBoost = 0) {
  const capeMesh = mesh?.userData?.capeMesh;
  if (!capeMesh || !capeMesh.userData.basePos) return;
  const pos = capeMesh.geometry.attributes.position;
  const base = capeMesh.userData.basePos;
  const phase = mesh.id * 0.37;
  const amp = 0.085 + speedBoost * 0.12;
  const freq = 4.2 + speedBoost * 4.5;

  for (let i = 0; i < pos.count; i++) {
    const bx = base[i * 3];
    const by = base[i * 3 + 1];
    const bz = base[i * 3 + 2];
    const hemT = Math.max(0, Math.min(1, (0.58 - by) / 1.16));
    const wave = Math.sin(elapsed * freq - hemT * 4.2 + bx * 2.5 + phase) * amp * hemT;
    pos.setZ(i, bz - speedBoost * 0.28 * hemT + wave);
  }
  pos.needsUpdate = true;
}

/**
 * AAA Dynasty Warriors: Origins / Wo Long Style Articulated Heroic 3D Character Builder
 * Uses real procedural PBR 山文甲 lamellar armor, 蜀錦 brocade silk, painted faces,
 * metallic reflections (IBL), sculpted layered pauldrons, flowing cloth cape, and glowing weapon trails.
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
  const isFemale = id === 'sunshangxiang';
  const isOld = id === 'huangzhong' || id === 'huangzhong_boss' || id === 'zhangjiao';
  const isFierce = id === 'zhangfei' || id === 'lvbu' || id === 'huaxiong' || id === 'dianwei' || id === 'xuchu' || id === 'weiyan' || id === 'dongzhuo';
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

  // === AAA PBR MATERIALS ===
  const armorMat = new THREE.MeshStandardMaterial({
    color: armor,
    map: isStrategist ? silkTex.map : armorTex.map,
    bumpMap: isStrategist ? silkTex.bumpMap : armorTex.bumpMap,
    bumpScale: isStrategist ? 0.015 : 0.035,
    roughnessMap: isStrategist ? null : armorTex.roughnessMap,
    roughness: isStrategist ? 0.56 : 0.34,
    metalness: isStrategist ? 0.14 : 0.68,
  });

  const underSuitMat = new THREE.MeshStandardMaterial({
    color: 0x1e2026,
    map: silkTex.map,
    roughness: 0.72,
    metalness: 0.2,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xefc660,
    roughness: 0.2,
    metalness: 0.92,
  });

  const silkMat = new THREE.MeshStandardMaterial({
    color: cape,
    map: silkTex.map,
    bumpMap: silkTex.bumpMap,
    bumpScale: 0.014,
    roughness: 0.58,
    metalness: 0.12,
    side: THREE.DoubleSide,
  });

  const skinMat = new THREE.MeshStandardMaterial({
    color: skin,
    roughness: 0.55,
    metalness: 0.02,
  });

  const hairMat = new THREE.MeshStandardMaterial({
    color: isOld ? 0xe0e6ed : 0x151316,
    roughness: 0.62,
    metalness: 0.12,
  });

  const plumeMat = new THREE.MeshStandardMaterial({
    color: plume,
    roughness: 0.42,
    emissive: plume,
    emissiveIntensity: 0.25,
  });

  // Soft Ground Contact Shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.55, 24),
    new THREE.MeshBasicMaterial({ color: 0x050404, transparent: true, opacity: 0.38, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);

  // === ARTICULATED ARMORED LEGS ===
  const createLeg = (xSign) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xSign * 0.145, 0.78, 0);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.22, 6, 12), underSuitMat);
    thigh.position.y = -0.18;
    thigh.castShadow = true;

    const thighPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.088, 0.24, 10, 1, true, -Math.PI * 0.65, Math.PI * 1.3), armorMat);
    thighPlate.position.y = -0.16;

    const kneeGuard = new THREE.Mesh(new THREE.DodecahedronGeometry(0.082, 0), goldMat);
    kneeGuard.scale.set(0.95, 1.15, 0.8);
    kneeGuard.position.set(0, -0.37, 0.055);

    const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.068, 0.34, 12), armorMat);
    greave.position.y = -0.54;
    greave.castShadow = true;

    const boot = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.12, 6, 10), underSuitMat);
    boot.rotation.x = Math.PI / 2;
    boot.position.set(0, -0.71, 0.05);

    const bootToe = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), goldMat);
    bootToe.scale.set(1, 0.75, 1.15);
    bootToe.position.set(0, -0.72, 0.12);

    legPivot.add(thigh, thighPlate, kneeGuard, greave, boot, bootToe);
    return legPivot;
  };

  const leftLeg = createLeg(-1);
  const rightLeg = createLeg(1);
  body.add(leftLeg, rightLeg);

  // === WAIST, ORNATE IMPERIAL BELT, JADE PENDANT & LAYERED BATTLE SKIRT ===
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.22, 0.18, 14), underSuitMat);
  waist.position.y = 0.84;
  body.add(waist);

  const sashBelt = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.048, 8, 20), silkMat);
  sashBelt.rotation.x = Math.PI / 2;
  sashBelt.position.y = 0.87;
  body.add(sashBelt);

  const goldClasp = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 1), goldMat);
  goldClasp.scale.set(1.2, 0.9, 0.55);
  goldClasp.position.set(0, 0.87, 0.23);
  body.add(goldClasp);

  // Layered Front Brocade Tabard & Hanging Jade Pendant (玉佩)
  const skirtLen = isStrategist ? 0.62 : 0.46;
  const frontTabard = new THREE.Mesh(new THREE.BoxGeometry(0.24, skirtLen, 0.032), silkMat);
  frontTabard.position.set(0, 0.84 - skirtLen * 0.5, 0.195);
  frontTabard.rotation.x = -0.14;
  frontTabard.castShadow = true;
  body.add(frontTabard);

  const jadePendant = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.052, 0),
    new THREE.MeshStandardMaterial({ color: 0x3ee09c, emissive: 0x168a5c, emissiveIntensity: 0.4, roughness: 0.15, metalness: 0.2 })
  );
  jadePendant.position.set(0.16, 0.72, 0.18);
  body.add(jadePendant);

  // Layered Side Armored Tassets (甲裙)
  [-1, 1].forEach((s) => {
    const tassetUpper = new THREE.Mesh(new THREE.BoxGeometry(0.06, isStrategist ? 0.56 : 0.36, 0.28), armorMat);
    tassetUpper.position.set(s * 0.245, 0.68, 0);
    tassetUpper.rotation.z = s * 0.18;
    const tassetRim = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.045, 0.29), goldMat);
    tassetRim.position.set(s * 0.275, isStrategist ? 0.42 : 0.52, 0);
    body.add(tassetUpper, tassetRim);
  });

  // === SCULPTED HEROIC TORSO (V-Tapered PBR 山文甲 Breastplate) ===
  const chestTopR = isFemale ? 0.2 : isStrategist ? 0.225 : 0.285;
  const chestBotR = isFemale ? 0.15 : 0.19;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(chestTopR, chestBotR, 0.54, 16), armorMat);
  torso.position.y = 1.18;
  torso.scale.set(1.14, 1, 0.78);
  torso.castShadow = true;
  body.add(torso);

  // Sculpted Pectoral Armor Plate + Embossed Gold Heart-Mirror (護心鏡)
  const pecPlate = new THREE.Mesh(new THREE.SphereGeometry(chestTopR * 0.85, 14, 10, 0, Math.PI, 0.2, Math.PI * 0.6), armorMat);
  pecPlate.position.set(0, 1.24, 0.05);
  pecPlate.scale.set(1.12, 0.75, 0.85);
  body.add(pecPlate);

  const medallionRing = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.022, 8, 18), goldMat);
  medallionRing.position.set(0, 1.24, 0.235);
  const medallionCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.095, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xf6d476, roughness: 0.16, metalness: 0.96 })
  );
  medallionCore.scale.set(1, 1, 0.35);
  medallionCore.position.set(0, 1.24, 0.225);
  body.add(medallionRing, medallionCore);

  // High Armored Imperial Collar
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.19, 0.11, 14, 1, true, Math.PI * 0.25, Math.PI * 1.5), goldMat);
  collar.position.set(0, 1.44, -0.02);
  collar.rotation.y = Math.PI;
  body.add(collar);

  // === MULTI-LAYERED BEAST-HEAD PAULDRONS (三國無雙吞獸飛翼肩甲) ===
  [-1, 1].forEach((s) => {
    const pg = new THREE.Group();
    pg.position.set(s * (chestTopR + 0.08), 1.4, 0);

    const pMain = new THREE.Mesh(
      new THREE.SphereGeometry(isStrategist ? 0.135 : 0.19, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
      armorMat
    );
    pMain.scale.set(1.22, 0.82, 1.08);
    pMain.rotation.z = -s * 0.38;
    pMain.castShadow = true;

    const pTrim = new THREE.Mesh(new THREE.TorusGeometry(isStrategist ? 0.13 : 0.175, 0.024, 8, 16), goldMat);
    pTrim.rotation.x = Math.PI / 2;
    pTrim.rotation.y = s * 0.38;
    pTrim.position.y = 0.015;

    pg.add(pMain, pTrim);

    if (!isStrategist) {
      // Second layered lamellar shoulder plate + golden dragon horn wing
      const pLower = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.045, 0.24), armorMat);
      pLower.position.set(s * 0.09, -0.09, 0);
      pLower.rotation.z = -s * 0.55;

      const wingCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.06, 0.06, 0),
        new THREE.Vector3(s * 0.22, 0.18, -0.04),
        new THREE.Vector3(s * 0.28, 0.28, -0.08),
      ]);
      const wing = new THREE.Mesh(new THREE.TubeGeometry(wingCurve, 8, 0.032, 6, false), goldMat);
      pg.add(pLower, wing);
    }
    body.add(pg);
  });

  // === DYNAMIC SUBDIVIDED SILK WAR CAPE (Animated Cloth Wave!) ===
  const capePivot = new THREE.Group();
  capePivot.position.set(0, 1.42, -0.17);
  const capeGeo = new THREE.PlaneGeometry(0.68, 1.16, 6, 8);
  const cPos = capeGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const y = cPos.getY(i);
    const t = (0.58 - y) / 1.16;
    cPos.setX(i, cPos.getX(i) * (0.68 + t * 0.62));
    cPos.setZ(i, -t * 0.26);
  }
  capeGeo.computeVertexNormals();
  const capeMesh = new THREE.Mesh(capeGeo, silkMat);
  capeMesh.position.y = -0.58;
  capeMesh.castShadow = true;
  capeMesh.userData.basePos = new Float32Array(cPos.array);
  capePivot.add(capeMesh);
  body.add(capePivot);

  // === ARTICULATED ARMS & ARMORED GAUNTLETS ===
  const createArm = (xSign) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(xSign * (chestTopR + 0.1), 1.36, 0);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.2, 6, 10), armorMat);
    upper.position.y = -0.15;
    upper.castShadow = true;

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.072, 8, 8), goldMat);
    elbow.position.y = -0.29;

    const gauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.28, 10), goldMat);
    gauntlet.position.y = -0.44;
    gauntlet.castShadow = true;

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), skinMat);
    hand.position.y = -0.6;

    armPivot.add(upper, elbow, gauntlet, hand);
    return armPivot;
  };

  const leftArm = createArm(-1);
  const rightArm = createArm(1);
  rightArm.rotation.x = -0.46;
  leftArm.rotation.x = 0.14;
  body.add(leftArm, rightArm);

  // === SCULPTED HEAD + HIGH-RES PAINTED AAA FACE TEXTURE ===
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.66, 0);
  body.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, 0.15, 10), skinMat);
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
    roughness: 0.48,
    metalness: 0.02,
  });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 24, 18), faceMat);
  head.scale.set(0.92, 1.1, 0.96);
  // Rotate -PI/2 around Y so UV center (u=0.5) faces directly forward (+Z)!
  head.rotation.y = -Math.PI / 2;
  head.castShadow = true;
  headGroup.add(head);

  // Sculpted Hair Volume & Flowing Side Locks
  const hairBack = new THREE.Mesh(
    new THREE.SphereGeometry(0.204, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hairBack.position.set(0, 0.035, -0.025);
  hairBack.rotation.x = -0.28;
  headGroup.add(hairBack);

  [-1, 1].forEach((s) => {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.24, 6), hairMat);
    lock.rotation.x = Math.PI;
    lock.position.set(s * 0.155, -0.05, 0.03);
    lock.rotation.z = s * 0.15;
    headGroup.add(lock);
  });

  // Sculpted Heroic Beards (關羽長美髯 / 張飛虬髯 / 黃忠 / 曹操 / 張角)
  if (beard) {
    const isLongBeard = id === 'guanyu' || id === 'zhangjiao';
    const bLen = isLongBeard ? 0.38 : 0.2;
    const beardGeo = new THREE.ConeGeometry(isLongBeard ? 0.072 : 0.098, bLen, 10);
    const beardMesh = new THREE.Mesh(beardGeo, hairMat);
    beardMesh.rotation.x = Math.PI;
    beardMesh.position.set(0, -0.15 - bLen * 0.32, 0.145);
    headGroup.add(beardMesh);
  }

  // Ornate Character-Specific War Helmet / Imperial Crown / Scholar Guan-Jin
  const helmetMat = new THREE.MeshStandardMaterial({
    color: helmet,
    map: armorTex.map,
    bumpMap: armorTex.bumpMap,
    bumpScale: 0.02,
    roughness: 0.22,
    metalness: 0.8,
  });

  if (id === 'zhugeliang' || id === 'simayi_changan' || id === 'simayi_final' || id === 'jianyong' || id === 'xushu') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.175, 0.25, 12), helmetMat);
    cap.position.y = 0.21;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.024, 8, 16), goldMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.11;
    const jadePin = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.045, 0),
      new THREE.MeshStandardMaterial({ color: 0x38e89e, emissive: 0x16a34a, emissiveIntensity: 0.55 })
    );
    jadePin.position.set(0, 0.16, 0.165);
    headGroup.add(cap, band, jadePin);
  } else if (id === 'lvbu') {
    // Lu Bu Imperial Golden Crown + Towering Dual Pheasant Plumes (雙雉雞翎)
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.185, 0.2, 8), goldMat);
    crown.position.y = 0.2;
    headGroup.add(crown);
    [-1, 1].forEach((s) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.07, 0.26, -0.02),
        new THREE.Vector3(s * 0.3, 0.62, -0.22),
        new THREE.Vector3(s * 0.48, 0.54, -0.58),
        new THREE.Vector3(s * 0.56, 0.2, -0.88),
      ]);
      const feather = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.022, 6, false), plumeMat);
      headGroup.add(feather);
    });
  } else if (id === 'guanyu') {
    // Guan Yu Iconic Emerald Silk War-Wrap + Engraved Gold Headband + Flowing Ribbons
    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.15, 14), helmetMat);
    wrap.position.y = 0.155;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.188, 0.026, 8, 18), goldMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.11;
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.022), silkMat);
    tailL.position.set(-0.04, -0.02, -0.21);
    tailL.rotation.x = 0.38;
    const tailR = tailL.clone();
    tailR.position.x = 0.04;
    headGroup.add(wrap, band, tailL, tailR);
  } else {
    // Detailed Dynasty Warriors General Helmet with Dragon Crest & Plume
    const helm = new THREE.Mesh(
      new THREE.SphereGeometry(0.212, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
      helmetMat
    );
    helm.position.y = 0.055;
    helm.castShadow = true;

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.208, 0.024, 8, 18), goldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.06;

    // Winged Gold V-Crest
    [-1, 1].forEach((s) => {
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 4), goldMat);
      crest.position.set(s * 0.065, 0.19, 0.18);
      crest.rotation.z = -s * 0.45;
      headGroup.add(crest);
    });

    const pCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.26, 0),
      new THREE.Vector3(0, 0.42, -0.15),
      new THREE.Vector3(0, 0.24, -0.4),
    ]);
    const pTube = new THREE.Mesh(new THREE.TubeGeometry(pCurve, 12, 0.048, 8, false), plumeMat);
    headGroup.add(helm, rim, pTube);
  }

  // === MASTERWORK THREE KINGDOMS WEAPONS (With Metallic IBL & Emissive Edge Sheen) ===
  const weaponGroup = new THREE.Group();
  weaponGroup.position.set(0, -0.6, 0.06);
  rightArm.add(weaponGroup);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x522e16, roughness: 0.65 });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xf0f6fc,
    roughness: 0.12,
    metalness: 0.96,
    emissive: 0x3b5978,
    emissiveIntensity: 0.22,
  });

  if (weaponType === 'guandao') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 2.25, 10), woodMat);
    shaft.position.y = 0.5;
    const dragonCollar = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), goldMat);
    dragonCollar.position.y = 1.54;
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.quadraticCurveTo(0.32, 0.22, 0.24, 0.68);
    bladeShape.lineTo(0.04, 0.86);
    bladeShape.lineTo(-0.04, 0.58);
    bladeShape.lineTo(-0.03, 0);
    bladeShape.closePath();
    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.026, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012 });
    const blade = new THREE.Mesh(bladeGeo, steelMat);
    blade.position.set(0, 1.56, -0.013);
    blade.rotation.y = Math.PI / 2;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.28, 8), plumeMat);
    tassel.position.set(0, 1.42, -0.09);
    tassel.rotation.x = Math.PI;
    weaponGroup.add(shaft, dragonCollar, blade, tassel);

    // Extra Crescent Side-Blade for Lu Bu's 方天畫戟!
    if (id === 'lvbu') {
      const sideBlade = blade.clone();
      sideBlade.scale.set(0.72, 0.72, 1);
      sideBlade.rotation.y = -Math.PI / 2;
      sideBlade.position.set(0, 1.62, 0.013);
      weaponGroup.add(sideBlade);
    }
    weaponGroup.rotation.x = 0.72;
  } else if (weaponType === 'spear') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 2.45, 10), woodMat);
    shaft.position.y = 0.58;
    const spearTip =
      id === 'zhangfei'
        ? (() => {
            const g = new THREE.Group();
            for (let i = 0; i < 5; i++) {
              const seg = new THREE.Mesh(new THREE.ConeGeometry(0.056 - i * 0.008, 0.21, 6), steelMat);
              seg.position.set(0, 1.76 + i * 0.135, (i % 2 === 0 ? 1 : -1) * 0.032);
              g.add(seg);
            }
            return g;
          })()
        : new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.58, 6), steelMat);
    if (id !== 'zhangfei') spearTip.position.y = 2.02;
    const collarRing = new THREE.Mesh(new THREE.OctahedronGeometry(0.072, 1), goldMat);
    collarRing.position.y = 1.72;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.082, 0.3, 8), plumeMat);
    tassel.position.y = 1.58;
    tassel.rotation.x = Math.PI;
    weaponGroup.add(shaft, spearTip, collarRing, tassel);
    weaponGroup.rotation.x = 0.74;
  } else if (weaponType === 'fan') {
    const fanGroup = new THREE.Group();
    const featherMat = new THREE.MeshStandardMaterial({
      color: id === 'pangtong' ? 0xf7a928 : 0xfffdf5,
      emissive: id === 'zhugeliang' ? 0x3b82f6 : 0x000000,
      emissiveIntensity: id === 'zhugeliang' ? 0.16 : 0,
      roughness: 0.35,
      side: THREE.DoubleSide,
    });
    for (let i = -4; i <= 4; i++) {
      const feather = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.46), featherMat);
      feather.position.set(i * 0.04, 0.26, 0.02);
      feather.rotation.z = -i * 0.14;
      fanGroup.add(feather);
    }
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.24, 8), goldMat);
    fanGroup.add(handle);
    fanGroup.rotation.x = 0.55;
    weaponGroup.add(fanGroup);
  } else if (weaponType === 'bow') {
    const bowArc = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.036, 8, 20, Math.PI * 1.18), goldMat);
    bowArc.rotation.z = -Math.PI * 0.59;
    bowArc.position.set(0, 0.15, 0.18);
    const bowString = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.92, 4), steelMat);
    bowString.position.set(0, 0.15, 0.01);
    weaponGroup.add(bowArc, bowString);
  } else if (weaponType === 'dual_sword') {
    const makeSword = () => {
      const sg = new THREE.Group();
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 8), woodMat);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.085), goldMat);
      guard.position.y = 0.12;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.14, 0.024), steelMat);
      blade.position.y = 0.72;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.18, 4), steelMat);
      tip.position.y = 1.36;
      sg.add(grip, guard, blade, tip);
      sg.rotation.x = 0.78;
      return sg;
    };
    weaponGroup.add(makeSword());
    const leftWeapon = makeSword();
    leftWeapon.position.set(0, -0.6, 0.06);
    leftArm.rotation.x = -0.38;
    leftArm.add(leftWeapon);
  } else {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.24, 8), woodMat);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.055, 0.1), goldMat);
    guard.position.y = 0.13;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.085, 1.18, 0.03), steelMat);
    blade.position.y = 0.73;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.2, 4), steelMat);
    tip.position.y = 1.4;
    weaponGroup.add(grip, guard, blade, tip);
    weaponGroup.rotation.x = 0.78;
  }

  // Boss war banner + Luminous Bloom Aura Ring
  if (isBoss) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 2.65, 8), woodMat);
    pole.position.set(-0.28, 1.32, -0.3);
    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 1.12),
      new THREE.MeshStandardMaterial({
        color: cape,
        map: silkTex.map,
        emissive: cape,
        emissiveIntensity: 0.35,
        side: THREE.DoubleSide,
      })
    );
    flag.position.set(-0.28, 2.08, -0.64);
    flag.rotation.y = Math.PI / 2;
    body.add(pole, flag);

    const aura = new THREE.Mesh(
      new THREE.RingGeometry(0.6, 0.76, 32),
      new THREE.MeshBasicMaterial({
        color: 0xffb72b,
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
      })
    );
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.04;
    root.add(aura);
    root.userData.bossAura = aura;
  }

  root.scale.setScalar(scale * (isBoss ? 1.16 : 1));
  root.userData.body = body;
  root.userData.weapon = weaponGroup;
  root.userData.cape = capePivot;
  root.userData.capeMesh = capeMesh;
  root.userData.leftLeg = leftLeg;
  root.userData.rightLeg = rightLeg;
  root.userData.leftArm = leftArm;
  root.userData.rightArm = rightArm;
  root.userData.head = headGroup;

  return root;
}

/**
 * Create a detailed Ancient Chinese Town NPC with painted face & silk robes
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

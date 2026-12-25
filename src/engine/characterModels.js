import * as THREE from 'three';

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
 * Dynasty Warriors (三國無雙) Heroic Articulated 3D Character Factory
 * Features:
 * - Athletic heroic proportions (sculpted chest cuirass, waist sash, battle skirt tassets)
 * - Articulated upper/lower limbs for fluid stride & martial weapon swings
 * - Ornate flared pauldrons, flowing multi-piece war cape & ribbons
 * - Distinctive character silhouettes (Guan Yu beard & dragon guandao, Lu Bu twin pheasant plumes & halberd,
 *   Zhuge Liang scholar crown & crane robe, Zhao Yun silver dragon armor, Zhang Fei serpent spear, etc.)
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
  const isStrategist = weaponType === 'fan' || id === 'zhugeliang' || id === 'pangtong' || id === 'simayi_changan' || id === 'simayi_final' || id === 'zhangjiao' || id === 'jianyong' || id === 'luxun';

  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  // Materials
  const armorMat = new THREE.MeshStandardMaterial({
    color: armor,
    roughness: 0.34,
    metalness: 0.45,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x24262b,
    roughness: 0.42,
    metalness: 0.62,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe0b752,
    roughness: 0.24,
    metalness: 0.78,
  });
  const clothMat = new THREE.MeshStandardMaterial({
    color: cape,
    roughness: 0.72,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: skin,
    roughness: 0.58,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: id === 'huangzhong' || id === 'huangzhong_boss' ? 0xdde2e8 : 0x1a1718,
    roughness: 0.82,
  });
  const plumeMat = new THREE.MeshStandardMaterial({
    color: plume,
    roughness: 0.5,
    emissive: plume,
    emissiveIntensity: 0.14,
  });

  // Ground shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.5, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.025;
  root.add(shadow);

  // === LEGS (Articulated thighs + armored greaves + war boots) ===
  const createLeg = (xSign) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xSign * 0.14, 0.72, 0);

    const thigh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.08, 0.36, 8),
      darkMetalMat
    );
    thigh.position.y = -0.18;
    thigh.castShadow = true;

    const kneeGuard = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), goldMat);
    kneeGuard.position.set(0, -0.35, 0.05);

    const greave = new THREE.Mesh(
      new THREE.CylinderGeometry(0.078, 0.068, 0.34, 8),
      armorMat
    );
    greave.position.y = -0.52;
    greave.castShadow = true;

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.24), darkMetalMat);
    boot.position.set(0, -0.68, 0.04);

    legPivot.add(thigh, kneeGuard, greave, boot);
    return legPivot;
  };

  const leftLeg = createLeg(-1);
  const rightLeg = createLeg(1);
  body.add(leftLeg, rightLeg);

  // === PELVIS & BATTLE TASSETS (戰裙甲片 / 袍擺) ===
  const waist = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.22, 0.16, 10),
    darkMetalMat
  );
  waist.position.y = 0.78;
  body.add(waist);

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.042, 6, 14), goldMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.81;
  body.add(belt);

  const beltBuckle = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), goldMat);
  beltBuckle.position.set(0, 0.81, 0.23);
  body.add(beltBuckle);

  // Front & side armored tassets / flowing robe skirt
  const skirtLen = isStrategist ? 0.56 : 0.42;
  const frontSkirt = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, skirtLen, 0.04),
    isStrategist ? armorMat : clothMat
  );
  frontSkirt.position.set(0, 0.78 - skirtLen * 0.5, 0.18);
  frontSkirt.rotation.x = -0.14;
  body.add(frontSkirt);

  const skirtTrim = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.05, 0.05), goldMat);
  skirtTrim.position.set(0, 0.78 - skirtLen + 0.03, 0.19 + skirtLen * 0.12);
  body.add(skirtTrim);

  [-1, 1].forEach((s) => {
    const tasset = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, isStrategist ? 0.52 : 0.34, 0.26),
      armorMat
    );
    tasset.position.set(s * 0.24, 0.62, 0);
    tasset.rotation.z = s * 0.16;
    body.add(tasset);
  });

  // === HEROIC TORSO (V-tapered Dynasty Warriors cuirass!) ===
  const chestTopR = isFemale ? 0.2 : isStrategist ? 0.22 : 0.27;
  const chestBotR = isFemale ? 0.15 : 0.19;
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(chestTopR, chestBotR, 0.52, 10),
    armorMat
  );
  torso.position.y = 1.1;
  torso.scale.set(1.12, 1, 0.78);
  torso.castShadow = true;
  body.add(torso);

  // Imperial Chest Medallion (護心鏡) & Diagonal Sash
  const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 12), goldMat);
  medallion.rotation.x = Math.PI / 2;
  medallion.position.set(0, 1.15, 0.21);
  body.add(medallion);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.038, 6, 12), goldMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.36;
  body.add(collar);

  // === FLARED DYNASTY WARRIORS PAULDRONS (飛翼吞獸肩甲) ===
  [-1, 1].forEach((s) => {
    const pauldronGroup = new THREE.Group();
    pauldronGroup.position.set(s * (chestTopR + 0.07), 1.32, 0);

    const pMain = new THREE.Mesh(
      new THREE.SphereGeometry(isStrategist ? 0.13 : 0.17, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.6),
      armorMat
    );
    pMain.scale.set(1.15, 0.85, 1.05);
    pMain.rotation.z = -s * 0.35;
    pMain.castShadow = true;

    const pRim = new THREE.Mesh(new THREE.TorusGeometry(isStrategist ? 0.12 : 0.15, 0.025, 6, 10), goldMat);
    pRim.rotation.x = Math.PI / 2;
    pRim.rotation.y = s * 0.35;
    pRim.position.y = 0.02;

    pauldronGroup.add(pMain, pRim);

    // Heroic flared shoulder wing/spike for fierce warriors
    if (!isStrategist) {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 4), goldMat);
      wing.position.set(s * 0.12, 0.1, 0);
      wing.rotation.z = -s * 0.9;
      pauldronGroup.add(wing);
    }
    body.add(pauldronGroup);
  });

  // === FLOWING WAR CAPE & FLOATING RIBBON SASH (無雙飄逸披風) ===
  const capePivot = new THREE.Group();
  capePivot.position.set(0, 1.34, -0.16);
  const capeGeo = new THREE.PlaneGeometry(0.62, 1.08, 2, 3);
  // Slight dramatic arch outward
  const cPos = capeGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const y = cPos.getY(i);
    const t = (0.54 - y) / 1.08; // 0 at top, 1 at hem
    cPos.setX(i, cPos.getX(i) * (0.7 + t * 0.55));
    cPos.setZ(i, -t * 0.24);
  }
  capeGeo.computeVertexNormals();
  const capeMesh = new THREE.Mesh(capeGeo, clothMat);
  capeMesh.position.y = -0.54;
  capeMesh.castShadow = true;
  capePivot.add(capeMesh);
  body.add(capePivot);

  // === ARTICULATED ARMS + WEAPON ===
  const createArm = (xSign) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(xSign * (chestTopR + 0.09), 1.28, 0);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.064, 0.3, 8), armorMat);
    upper.position.y = -0.15;
    upper.castShadow = true;

    const vambrace = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.056, 0.28, 8), goldMat);
    vambrace.position.y = -0.4;

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 8), skinMat);
    hand.position.y = -0.56;

    armPivot.add(upper, vambrace, hand);
    return armPivot;
  };

  const leftArm = createArm(-1);
  const rightArm = createArm(1);
  rightArm.rotation.x = -0.42; // Weapon-ready stance
  leftArm.rotation.x = 0.12;
  body.add(leftArm, rightArm);

  // === HEAD, FACE, HAIR, BEARD & ICONIC HEADGEAR ===
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.56, 0);
  body.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.14, 8), skinMat);
  neck.position.y = -0.12;
  headGroup.add(neck);

  // Sculpted slightly oval heroic head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 14, 12), skinMat);
  head.scale.set(0.92, 1.08, 0.96);
  head.castShadow = true;
  headGroup.add(head);

  // Hair base (back & sides)
  const hairBack = new THREE.Mesh(
    new THREE.SphereGeometry(0.195, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.65),
    hairMat
  );
  hairBack.position.set(0, 0.03, -0.02);
  hairBack.rotation.x = -0.25;
  headGroup.add(hairBack);

  // Expressive Eyes & Sharp Dynasty Warriors Brows
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x161210 });
  const browMat = new THREE.MeshBasicMaterial({ color: id === 'huangzhong' || id === 'huangzhong_boss' ? 0xdde2e8 : 0x181412 });
  [-1, 1].forEach((s) => {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.025, 0.02), eyeMat);
    eye.position.set(s * 0.06, 0.01, 0.168);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.018, 0.02), browMat);
    brow.position.set(s * 0.06, 0.046, 0.172);
    brow.rotation.z = -s * 0.18;
    headGroup.add(eye, brow);
  });

  // Iconic Beards (關羽長美髯 / 張飛虬髯 / 曹操 / 黃忠白鬚 / 張角)
  if (beard) {
    const isLongBeard = id === 'guanyu' || id === 'zhangjiao';
    const bLen = isLongBeard ? 0.34 : 0.18;
    const beardMesh = new THREE.Mesh(
      new THREE.ConeGeometry(isLongBeard ? 0.075 : 0.1, bLen, 7),
      hairMat
    );
    beardMesh.rotation.x = Math.PI;
    beardMesh.position.set(0, -0.14 - bLen * 0.35, 0.14);
    headGroup.add(beardMesh);
  }

  // Helmet / Crown / Scholar Hat
  const helmetMat = new THREE.MeshStandardMaterial({
    color: helmet,
    roughness: 0.28,
    metalness: 0.62,
  });

  if (id === 'zhugeliang' || id === 'simayi_changan' || id === 'simayi_final' || id === 'jianyong' || id === 'xushu') {
    // Tall scholar Guan-jin crown (綸巾)
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.24, 8), helmetMat);
    cap.position.y = 0.2;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.024, 6, 12), goldMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.1;
    const jadePin = new THREE.Mesh(new THREE.OctahedronGeometry(0.04, 0), new THREE.MeshStandardMaterial({ color: 0x38d996, emissive: 0x1e8a5c, emissiveIntensity: 0.35 }));
    jadePin.position.set(0, 0.15, 0.16);
    headGroup.add(cap, band, jadePin);
  } else if (id === 'lvbu') {
    // Iconic Lu Bu Golden Crown + Twin Curved Pheasant Tail Plumes (雉雞翎)!
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.18, 6), goldMat);
    crown.position.y = 0.19;
    headGroup.add(crown);
    [-1, 1].forEach((s) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.07, 0.24, -0.02),
        new THREE.Vector3(s * 0.28, 0.56, -0.22),
        new THREE.Vector3(s * 0.44, 0.48, -0.56),
        new THREE.Vector3(s * 0.52, 0.18, -0.82),
      ]);
      const plumeGeo = new THREE.TubeGeometry(curve, 12, 0.022, 5, false);
      const feather = new THREE.Mesh(plumeGeo, plumeMat);
      headGroup.add(feather);
    });
  } else if (id === 'guanyu') {
    // Guan Yu's Iconic Green War Turban + Gold Headband + Flowing Tails
    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.185, 0.14, 10), helmetMat);
    wrap.position.y = 0.15;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.182, 0.025, 6, 14), goldMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.11;
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.36, 0.03), helmetMat);
    tail.position.set(0, 0.0, -0.21);
    tail.rotation.x = 0.35;
    headGroup.add(wrap, band, tail);
  } else {
    // Ornate Dynasty Warriors War Helmet with Golden Crest & Flowing Plume
    const helm = new THREE.Mesh(
      new THREE.SphereGeometry(0.205, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56),
      helmetMat
    );
    helm.position.y = 0.05;
    helm.castShadow = true;

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.024, 6, 14), goldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.06;

    // Front V-crest (將軍頭冠前飾)
    const crestL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.02), goldMat);
    crestL.position.set(-0.055, 0.17, 0.18);
    crestL.rotation.z = 0.35;
    const crestR = crestL.clone();
    crestR.position.x = 0.055;
    crestR.rotation.z = -0.35;

    // Sweeping ponytail helmet plume
    const pCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(0, 0.38, -0.14),
      new THREE.Vector3(0, 0.22, -0.36),
    ]);
    const pTube = new THREE.Mesh(new THREE.TubeGeometry(pCurve, 8, 0.045, 6, false), plumeMat);

    headGroup.add(helm, rim, crestL, crestR, pTube);
  }

  // === ICONIC HEROIC WEAPONS (Larger, Dramatic Three Kingdoms Proportions!) ===
  const weaponGroup = new THREE.Group();
  weaponGroup.position.set(0, -0.56, 0.06);
  rightArm.add(weaponGroup);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c361c, roughness: 0.72 });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xeaf2f8,
    roughness: 0.16,
    metalness: 0.9,
    emissive: 0x3b4d63,
    emissiveIntensity: 0.16,
  });

  if (weaponType === 'guandao') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 2.15, 8), woodMat);
    shaft.position.y = 0.48;
    const collarRing = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.14, 8), goldMat);
    collarRing.position.y = 1.48;
    // Curved heavy crescent blade (青龍偃月刀 / 方天畫戟)
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.quadraticCurveTo(0.28, 0.18, 0.22, 0.62);
    bladeShape.lineTo(0.04, 0.78);
    bladeShape.lineTo(-0.04, 0.55);
    bladeShape.lineTo(-0.03, 0);
    bladeShape.closePath();
    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.025, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01 });
    const blade = new THREE.Mesh(bladeGeo, steelMat);
    blade.position.set(0, 1.5, -0.012);
    blade.rotation.y = Math.PI / 2;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.24, 6), plumeMat);
    tassel.position.set(0, 1.38, -0.08);
    tassel.rotation.x = Math.PI;
    weaponGroup.add(shaft, collarRing, blade, tassel);
    weaponGroup.rotation.x = 0.7;
  } else if (weaponType === 'spear') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 2.35, 8), woodMat);
    shaft.position.y = 0.55;
    const spearTip =
      id === 'zhangfei'
        ? // Wavy Serpent Spear (丈八蛇矛)
          (() => {
            const g = new THREE.Group();
            for (let i = 0; i < 4; i++) {
              const seg = new THREE.Mesh(new THREE.ConeGeometry(0.052 - i * 0.008, 0.2, 4), steelMat);
              seg.position.set(0, 1.72 + i * 0.14, (i % 2 === 0 ? 1 : -1) * 0.03);
              g.add(seg);
            }
            return g;
          })()
        : new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.52, 4), steelMat);
    if (id !== 'zhangfei') spearTip.position.y = 1.92;
    const collarRing = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), goldMat);
    collarRing.position.y = 1.66;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.26, 7), plumeMat);
    tassel.position.y = 1.54;
    tassel.rotation.x = Math.PI;
    weaponGroup.add(shaft, spearTip, collarRing, tassel);
    weaponGroup.rotation.x = 0.72;
  } else if (weaponType === 'fan') {
    const fanGroup = new THREE.Group();
    const featherMat = new THREE.MeshStandardMaterial({
      color: id === 'pangtong' ? 0xf59e0b : 0xfbf8f0,
      roughness: 0.4,
      side: THREE.DoubleSide,
    });
    for (let i = -3; i <= 3; i++) {
      const feather = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.42), featherMat);
      feather.position.set(i * 0.045, 0.24, 0.02);
      feather.rotation.z = -i * 0.16;
      fanGroup.add(feather);
    }
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.22, 6), goldMat);
    fanGroup.add(handle);
    fanGroup.rotation.x = 0.55;
    weaponGroup.add(fanGroup);
  } else if (weaponType === 'bow') {
    const bowArc = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.032, 6, 16, Math.PI * 1.15), goldMat);
    bowArc.rotation.z = -Math.PI * 0.58;
    bowArc.position.set(0, 0.15, 0.18);
    const bowString = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.88, 4), steelMat);
    bowString.position.set(0, 0.15, 0.02);
    weaponGroup.add(bowArc, bowString);
  } else if (weaponType === 'dual_sword') {
    const makeSword = () => {
      const sg = new THREE.Group();
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 6), woodMat);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.045, 0.08), goldMat);
      guard.position.y = 0.12;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.08, 0.022), steelMat);
      blade.position.y = 0.68;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.16, 4), steelMat);
      tip.position.y = 1.28;
      sg.add(grip, guard, blade, tip);
      sg.rotation.x = 0.78;
      return sg;
    };
    weaponGroup.add(makeSword());
    const leftWeapon = makeSword();
    leftWeapon.position.set(0, -0.56, 0.06);
    leftArm.rotation.x = -0.35;
    leftArm.add(leftWeapon);
  } else {
    // Broadsword / Dao
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.24, 6), woodMat);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.1), goldMat);
    guard.position.y = 0.13;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.12, 0.028), steelMat);
    blade.position.y = 0.7;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 4), steelMat);
    tip.position.y = 1.32;
    weaponGroup.add(grip, guard, blade, tip);
    weaponGroup.rotation.x = 0.78;
  }

  // Boss war banner + Musou golden aura ring
  if (isBoss) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 2.5, 6), woodMat);
    pole.position.set(-0.28, 1.25, -0.28);
    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.62, 1.05),
      new THREE.MeshStandardMaterial({
        color: cape,
        emissive: cape,
        emissiveIntensity: 0.24,
        side: THREE.DoubleSide,
      })
    );
    flag.position.set(-0.28, 1.95, -0.58);
    flag.rotation.y = Math.PI / 2;
    body.add(pole, flag);

    const aura = new THREE.Mesh(
      new THREE.RingGeometry(0.56, 0.72, 28),
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      })
    );
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.04;
    root.add(aura);
    root.userData.bossAura = aura;
  }

  // Scale so heroic stature reads dramatically in both Overworld, Town, and Battle
  root.scale.setScalar(scale * (isBoss ? 1.16 : 1));
  root.userData.body = body;
  root.userData.weapon = weaponGroup;
  root.userData.cape = capePivot;
  root.userData.leftLeg = leftLeg;
  root.userData.rightLeg = rightLeg;
  root.userData.leftArm = leftArm;
  root.userData.rightArm = rightArm;
  root.userData.head = headGroup;

  return root;
}

/**
 * Create a lightweight stylized Ancient Chinese Town NPC (Innkeeper, Blacksmith, Merchant, Villager, Guard)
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
    { scale: 0.92 }
  );
  // Hide weapon for unarmed townsfolk
  if (role === 'villager' || role === 'inn' || role === 'merchant') {
    if (mesh.userData.weapon) mesh.userData.weapon.visible = false;
  }
  return mesh;
}

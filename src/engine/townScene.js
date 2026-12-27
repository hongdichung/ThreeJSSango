import * as THREE from 'three';
import {
  createHeroicGeneralMesh,
  createTownNPCMesh,
  animateHeroCloth,
} from './characterModels.js';
import {
  getFlagstoneTextures,
  getBrickWallTextures,
  getRoofTileTextures,
  getPlasterWallTextures,
  getSilkBrocadeTextures,
  createAtmosphericSkyDome,
  createCurvedChineseRoof,
} from './aaaMaterials.js';
import { mergeStaticMeshes, retireObject3D } from './meshUtils.js';

/** 法線強度（u、v 同值） */
const townNormalScale = (s) => new THREE.Vector2(s, s);

const TOWN_CHEST_REWARDS = {
  zhuojun: [
    { id: 'zhuojun_1', x: -16.5, z: 13.5, gold: 180, item: 'chixin_dan', itemQty: 2, label: '桃園藏金（180 金 + 赤心丹×2）' },
    { id: 'zhuojun_2', x: 16.5, z: -13.5, gold: 120, item: 'zhifu_dan', itemQty: 2, label: '義軍秘囊（120 金 + 智復丹×2）' },
  ],
  guangzong: [
    { id: 'guangzong_1', x: -16.5, z: -13.5, gold: 320, item: 'yinxian_dan', itemQty: 1, label: '黃巾糧庫（320 金 + 銀仙丹×1）' },
    { id: 'guangzong_2', x: 16.5, z: 13.5, gold: 240, item: 'zhaohun_dan', itemQty: 1, label: '軍醫藥箱（240 金 + 招魂丹×1）' },
  ],
  hulaoguan: [
    { id: 'hulaoguan_1', x: -16, z: 13, gold: 480, item: 'yinxian_dan', itemQty: 2, label: '關隘軍餉（480 金 + 銀仙丹×2）' },
    { id: 'hulaoguan_2', x: 16, z: -13, gold: 400, item: 'yeying_zhang', itemQty: 1, label: '虎牢營帳（400 金 + 野營帳×1）' },
  ],
  luoyang: [
    { id: 'luoyang_1', x: -16.5, z: -14, gold: 750, item: 'jinxian_dan', itemQty: 1, label: '皇宮密庫（750 金 + 金仙丹×1）' },
    { id: 'luoyang_2', x: 16.5, z: 13, gold: 520, item: 'zhifu_dan', itemQty: 2, label: '太學竹簡（520 金 + 智復丹×2）' },
  ],
};

function getTownChests(loc) {
  if (TOWN_CHEST_REWARDS[loc.id]) return TOWN_CHEST_REWARDS[loc.id];
  const tierGold = (loc.shopTier || 1) * 320;
  return [
    { id: `${loc.id}_1`, x: -16.5, z: 13.5, gold: tierGold, item: 'yinxian_dan', itemQty: 2, label: `${loc.name}秘庫（${tierGold} 金 + 銀仙丹×2）` },
    { id: `${loc.id}_2`, x: 16.5, z: -13.5, gold: Math.floor(tierGold * 0.8), item: 'jinxian_dan', itemQty: 1, label: `${loc.name}軍資箱（${Math.floor(tierGold * 0.8)} 金 + 金仙丹×1）` },
  ];
}

function createSignboardSprite(text, bgHex = '#23140f', borderHex = '#e6bd64') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 76;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(8, 8, 240, 60, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fff5dc';
  ctx.font = 'bold 28px "Noto Serif TC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 39);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.material.userData.ownsMap = true; // 專屬 CanvasTexture，可隨場景釋放
  sprite.scale.set(3.4, 1.0, 1);
  return sprite;
}

function createVerticalBannerTexture(charText, bgHex = '#9c261f') {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 64, 160);
  ctx.strokeStyle = '#e5bd64';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 56, 152);
  ctx.fillStyle = '#fff6df';
  ctx.font = 'bold 34px "Noto Serif TC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(charText, 32, 74);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * AAA 3D Explorable Han Dynasty Ancient Chinese Town Scene
 * Curved upturned glazed roofs, PBR flagstone avenues, crenellated brick walls,
 * atmospheric sky dome, distant misty mountain vista, guardian lions, glowing lanterns, and cloth sim.
 */
export class Town3DBuilder {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.colliders = [];
    this.interactables = [];
    this.lanterns = [];
    this.banners = [];
    this.strollers = [];
    this.petals = [];
    this.petalMesh = null;
    this.sharedMats = new Map();
    this.forgeLight = null;
    this.skyDome = null;
    this.playerPos = { x: 0, z: 10.6 };
    this.playerMeshes = [];
    this.pathHistory = [];
    this.chestMeshes = new Map();
    this.currentLoc = null;
  }

  buildTown(loc, state) {
    this.clear();
    this.currentLoc = loc;

    const isImperial = loc.type === 'capital';
    const isPeach = loc.id === 'zhuojun';
    const isBamboo = loc.id === 'chengdu' || loc.id === 'changsha' || loc.id === 'jianye' || loc.id === 'wolonggang';

    // === AAA ATMOSPHERIC SKY DOME & GOLDEN HOUR FOG ===
    this.skyDome = createAtmosphericSkyDome(isImperial ? 'palace' : 'town');
    this.root.add(this.skyDome);
    this.scene.fog = new THREE.FogExp2(isImperial ? 0xcca482 : 0xc9d7db, 0.0115);

    // === SHARED AAA PBR MATERIALS ===
    const flagTex = getFlagstoneTextures(9, 9);
    const roadTex = getFlagstoneTextures(3, 14);
    const brickTex = getBrickWallTextures(8, 2);
    const roofTex = getRoofTileTextures(4, 3);
    const plasterTex = getPlasterWallTextures();

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xebc25c, roughness: 0.22, metalness: 0.88 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2116, roughness: 0.72, metalness: 0.05 });
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x8f221b, roughness: 0.36, metalness: 0.14 });
    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd0, roughness: 0.42, metalness: 0.08 });

    const roofColorHex = isImperial ? 0xd9a132 : 0x5c2b24;
    const mainRoofMat = new THREE.MeshStandardMaterial({
      color: roofColorHex,
      map: roofTex.map,
      normalMap: roofTex.normalMap,
      normalScale: townNormalScale(0.9),
      roughnessMap: roofTex.roughnessMap,
      roughness: isImperial ? 0.65 : 0.95, // 乘上粗糙度貼圖（平均約 0.4）後接近原本質感
      metalness: isImperial ? 0.38 : 0.16,
    });

    const brickMat = new THREE.MeshStandardMaterial({
      color: 0x999286,
      map: brickTex.map,
      normalMap: brickTex.normalMap,
      normalScale: townNormalScale(1.0),
      roughnessMap: brickTex.roughnessMap,
      roughness: 1.2,
    });

    const plasterMat = new THREE.MeshStandardMaterial({
      map: plasterTex.map,
      normalMap: plasterTex.normalMap,
      normalScale: townNormalScale(0.6),
      roughness: 0.78,
    });

    // === DISTANT MISTY MOUNTAINS SKYLINE (遠山如黛) ===
    const mountainMat = new THREE.MeshStandardMaterial({
      color: isImperial ? 0x6b5c58 : 0x58717d,
      roughness: 0.96,
      flatShading: true,
    });
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const dist = 56 + (i % 3) * 14;
      const mh = 18 + ((i * 7) % 15);
      const mr = 14 + ((i * 5) % 10);
      const peak = new THREE.Mesh(new THREE.ConeGeometry(mr, mh, 7), mountainMat);
      peak.position.set(Math.cos(ang) * dist, mh * 0.42 - 2, Math.sin(ang) * dist);
      peak.rotation.y = i * 1.1;
      this.root.add(peak);
    }

    // === PBR FLAGSTONE TOWN GROUND, IMPERIAL AVENUE & PLAZA ===
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 54),
      new THREE.MeshStandardMaterial({
        color: 0xb0a998,
        map: flagTex.map,
        normalMap: flagTex.normalMap,
        normalScale: townNormalScale(0.9),
        roughnessMap: flagTex.roughnessMap,
        roughness: 0.78,
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.root.add(ground);

    const roadMat = new THREE.MeshStandardMaterial({
      color: 0xd8d0be,
      map: roadTex.map,
      normalMap: roadTex.normalMap,
      normalScale: townNormalScale(1.0),
      roughnessMap: roadTex.roughnessMap,
      roughness: 0.62,
      metalness: 0.06,
    });
    const mainRoad = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 38), roadMat);
    mainRoad.rotation.x = -Math.PI / 2;
    mainRoad.position.set(0, 0.025, 2);
    mainRoad.receiveShadow = true;
    this.root.add(mainRoad);

    const crossRoad = new THREE.Mesh(new THREE.PlaneGeometry(36, 5.2), roadMat);
    crossRoad.rotation.x = -Math.PI / 2;
    crossRoad.position.set(0, 0.025, 1.2);
    crossRoad.receiveShadow = true;
    this.root.add(crossRoad);

    // Ornate Carved Octagonal Plaza Centerpiece (八角青石廣場)
    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(5.8, 6.1, 0.09, 8),
      new THREE.MeshStandardMaterial({
        color: 0xe2d9c5,
        map: flagTex.map,
        normalMap: flagTex.normalMap,
        normalScale: townNormalScale(0.7),
        roughnessMap: flagTex.roughnessMap,
        roughness: 1.15,
      })
    );
    plaza.position.set(0, 0.04, 1.2);
    plaza.receiveShadow = true;
    this.root.add(plaza);

    // Subtle warm central plaza ambient lantern light
    const plazaLight = new THREE.PointLight(0xffb86c, 2.2, 26);
    plazaLight.position.set(0, 5.2, 2.5);
    this.root.add(plazaLight);

    // === CRENELLATED HAN CITY WALLS & GRAND SOUTH GATE ===
    this._buildPerimeterWalls(brickMat, mainRoofMat, goldMat, darkWoodMat);

    // === GRAND IMPERIAL ARCHWAY (三間四柱漢代牌坊) ===
    this._buildArchway(0, 7.6, `${loc.name}大街`, mainRoofMat, pillarMat, goldMat, darkWoodMat);

    // === 5 AAA CURVED-EAVE ANCIENT CHINESE BUILDINGS ===
    // 1. 太守府 / 皇殿 (North Center)
    const palaceRoofMat = new THREE.MeshStandardMaterial({
      color: isImperial ? 0xe0a62f : 0x7d251e,
      map: roofTex.map,
      normalMap: roofTex.normalMap,
      normalScale: townNormalScale(0.9),
      roughnessMap: roofTex.roughnessMap,
      roughness: 0.65,
      metalness: 0.4,
    });
    this._buildPavilion({
      x: 0,
      z: -14.8,
      w: 11.8,
      d: 6.4,
      h: 4.3,
      roofMat: palaceRoofMat,
      plasterMat,
      pillarMat,
      marbleMat,
      goldMat,
      darkWoodMat,
      label: `${loc.name}・太守府`,
      bannerChar: '漢',
      twoStory: true,
      hasSteps: true,
      hasLions: true,
    });
    this._addNPCInteractable({
      id: 'npc_governor',
      role: 'governor',
      x: 0,
      z: -9.8,
      rotY: 0,
      actionType: 'hall',
      label: '與太守交談（役所情報／存檔）',
      sublabel: '打聽軍情・紀錄進度',
    });

    // 2. 大漢客棧・宿屋 (West South)
    this._buildPavilion({
      x: -12.2,
      z: 6.5,
      w: 7.4,
      d: 5.8,
      h: 3.6,
      roofMat: mainRoofMat,
      plasterMat,
      pillarMat,
      marbleMat,
      goldMat,
      darkWoodMat,
      label: '大漢客棧・宿屋',
      bannerChar: '酒',
      twoStory: true,
      warmWindows: true,
    });
    this._addNPCInteractable({
      id: 'npc_inn',
      role: 'inn',
      x: -7.2,
      z: 6.5,
      rotY: Math.PI / 2,
      actionType: 'inn',
      label: '客棧掌櫃（宿屋休整）',
      sublabel: `恢復全軍兵力與謀略（${loc.innCost} 金）`,
    });

    // 3. 百煉武防工坊 (West North)
    const slateRoofMat = new THREE.MeshStandardMaterial({
      color: 0x454a52,
      map: roofTex.map,
      normalMap: roofTex.normalMap,
      normalScale: townNormalScale(0.9),
      roughnessMap: roofTex.roughnessMap,
      roughness: 1.1,
      metalness: 0.24,
    });
    this._buildPavilion({
      x: -12.2,
      z: -5.5,
      w: 7.2,
      d: 5.4,
      h: 3.1,
      roofMat: slateRoofMat,
      plasterMat,
      pillarMat,
      marbleMat,
      goldMat,
      darkWoodMat,
      label: '百煉武防工坊',
      bannerChar: '兵',
      hasForge: true,
    });
    this._addNPCInteractable({
      id: 'npc_blacksmith',
      role: 'blacksmith',
      x: -7.2,
      z: -5.5,
      rotY: Math.PI / 2,
      actionType: 'equip',
      label: '歐冶鐵匠（武防工坊）',
      sublabel: '鑄造購買神兵利器與戰鎧',
    });

    // 4. 回春軍資藥鋪 (East South)
    const jadeRoofMat = new THREE.MeshStandardMaterial({
      color: 0x265c45,
      map: roofTex.map,
      normalMap: roofTex.normalMap,
      normalScale: townNormalScale(0.9),
      roughnessMap: roofTex.roughnessMap,
      roughness: 0.75,
      metalness: 0.25,
    });
    this._buildPavilion({
      x: 12.2,
      z: 6.5,
      w: 7.2,
      d: 5.4,
      h: 3.1,
      roofMat: jadeRoofMat,
      plasterMat,
      pillarMat,
      marbleMat,
      goldMat,
      darkWoodMat,
      label: '回春軍資藥鋪',
      bannerChar: '藥',
      warmWindows: true,
    });
    this._addNPCInteractable({
      id: 'npc_merchant',
      role: 'merchant',
      x: 7.2,
      z: 6.5,
      rotY: -Math.PI / 2,
      actionType: 'items',
      label: '華佗藥商（軍資藥鋪）',
      sublabel: '採購丹藥、招魂丹與野營帳',
    });

    // 5. 點將編所・校場 (East North)
    this._buildBarracksYard(12.2, -5.5, state, goldMat, darkWoodMat);
    this._addNPCInteractable({
      id: 'npc_barracks',
      role: 'guard',
      x: 7.2,
      z: -5.5,
      rotY: -Math.PI / 2,
      actionType: 'barracks',
      label: '點將校尉（編所點將）',
      sublabel: '更換出陣名將・任命軍師',
    });

    // === SOUTH GATE EXIT INTERACTABLE ===
    const exitMat = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.5, 28),
      new THREE.MeshBasicMaterial({ color: 0xffd24d, transparent: true, opacity: 0.85, side: THREE.DoubleSide, forceSinglePass: true })
    );
    exitMat.rotation.x = -Math.PI / 2;
    exitMat.position.set(0, 0.05, 17.6);
    this.root.add(exitMat);
    const exitSign = createSignboardSprite('南門・出城', '#4f1814', '#facc15');
    exitSign.position.set(0, 3.3, 17.8);
    this.root.add(exitSign);

    this.interactables.push({
      id: 'gate_exit',
      type: 'exit',
      label: `離開【${loc.name}】前往神州大地`,
      sublabel: '返回 3D 大地圖',
      x: 0,
      z: 17.6,
      radius: 2.8,
    });

    [-2.8, 2.8].forEach((gx) => {
      const gMesh = createTownNPCMesh('guard');
      gMesh.position.set(gx, 0, 16.6);
      gMesh.rotation.y = Math.PI;
      gMesh.userData.noMerge = true; // 角色網格由 characterModels 自行合併
      this.root.add(gMesh);
    });

    // === ORGANIC TREES, BLOSSOMS, LANTERNS & STALLS ===
    this._populateDecorations(isPeach, isBamboo, darkWoodMat, pillarMat, goldMat);

    // === STROLLING TOWNSFOLK ===
    this._spawnStrollers(loc);

    // === HIDDEN 3D TREASURE CHESTS ===
    this._spawnTreasureChests(loc, state, goldMat);

    // === 合併靜態建築與裝飾以降低 draw call ===
    // 燈籠、幡旗、寶箱蓋會在執行期旋轉，列為 anchors；角色以 noMerge 排除
    mergeStaticMeshes(this.root, [
      ...this.lanterns.map((l) => l.group),
      ...this.banners.map((b) => b.mesh),
      ...[...this.chestMeshes.values()].map((c) => c.lidPivot),
    ]);

    // === PLAYER HERO + PARTY LEADER ===
    this.playerPos = { x: 0, z: 10.6 };
    this.syncTownParty(state.getActiveParty());
  }

  _buildPerimeterWalls(brickMat, roofMat, goldMat, darkWoodMat) {
    const northWall = new THREE.Mesh(new THREE.BoxGeometry(42, 4.8, 2.0), brickMat);
    northWall.position.set(0, 2.4, -20.5);
    northWall.receiveShadow = true;
    const westWall = new THREE.Mesh(new THREE.BoxGeometry(2.0, 4.8, 42), brickMat);
    westWall.position.set(-20.5, 2.4, 0);
    const eastWall = new THREE.Mesh(new THREE.BoxGeometry(2.0, 4.8, 42), brickMat);
    eastWall.position.set(20.5, 2.4, 0);
    this.root.add(northWall, westWall, eastWall);

    // Authentic Han Battlement Crenellations (女牆垛口) along North, West, East walls!
    for (let i = -18; i <= 18; i += 2.4) {
      const merlonN = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 0.6), brickMat);
      merlonN.position.set(i, 5.2, -19.8);
      const merlonW = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.85, 1.3), brickMat);
      merlonW.position.set(-19.8, 5.2, i);
      const merlonE = merlonW.clone();
      merlonE.position.x = 19.8;
      this.root.add(merlonN, merlonW, merlonE);
    }

    // Low-profile South Wall & Gatehouse (keeps initial camera completely clear)
    const southL = new THREE.Mesh(new THREE.BoxGeometry(16.5, 3.6, 1.8), brickMat);
    southL.position.set(-12.2, 1.8, 21.4);
    const southR = new THREE.Mesh(new THREE.BoxGeometry(16.5, 3.6, 1.8), brickMat);
    southR.position.set(12.2, 1.8, 21.4);
    const gateBridge = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.2, 2.2), brickMat);
    gateBridge.position.set(0, 3.7, 21.4);
    const gateRoof = createCurvedChineseRoof(10.6, 4.0, 1.8, roofMat, goldMat, darkWoodMat);
    gateRoof.position.set(0, 4.35, 21.4);
    this.root.add(southL, southR, gateBridge, gateRoof);

    // 4 Corner Watchtowers with Curved Chinese Pagoda Roofs
    [[-20, -20], [20, -20], [-20, 20.5], [20, 20.5]].forEach(([tx, tz]) => {
      const tw = new THREE.Mesh(new THREE.BoxGeometry(3.8, 6.2, 3.8), brickMat);
      tw.position.set(tx, 3.1, tz);
      const tr = createCurvedChineseRoof(5.4, 5.4, 2.2, roofMat, goldMat, darkWoodMat);
      tr.position.set(tx, 6.25, tz);
      this.root.add(tw, tr);
    });
  }

  _buildArchway(x, z, text, roofMat, pillarMat, goldMat, darkWoodMat) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const stonePlinthMat = this._sharedMat('plinth', { color: 0xcbc2b0, roughness: 0.65 });

    [-3.8, 3.8].forEach((px) => {
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.55, 8), stonePlinthMat);
      plinth.position.set(px, 0.28, 0);
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 4.6, 12), pillarMat);
      p.position.set(px, 2.5, 0);
      p.castShadow = true;
      g.add(plinth, p);
    });

    const beam1 = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.36, 0.45), pillarMat);
    beam1.position.set(0, 4.2, 0);
    const beam2 = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.24, 0.52), goldMat);
    beam2.position.set(0, 4.62, 0);
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.9, 0.2), goldMat);
    plaque.position.set(0, 4.45, 0.24);

    // Curved upturned Chinese archway roof!
    const archRoof = createCurvedChineseRoof(10.2, 2.2, 1.35, roofMat, goldMat, darkWoodMat);
    archRoof.position.set(0, 4.82, 0);
    g.add(beam1, beam2, plaque, archRoof);

    const sign = createSignboardSprite(text, '#28130e', '#ebc25c');
    sign.position.set(0, 6.6, 0);
    g.add(sign);

    this._addLantern(x - 3.1, 3.6, z + 0.45);
    this._addLantern(x + 3.1, 3.6, z + 0.45);
    this.root.add(g);
  }

  _buildPavilion({
    x, z, w, d, h, roofMat, plasterMat, pillarMat, marbleMat, goldMat, darkWoodMat,
    label, bannerChar = null, twoStory = false, warmWindows = false, hasForge = false, hasSteps = false, hasLions = false,
  }) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);

    // Carved Han Marble Stone Terrace Foundation
    const base = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.58, d + 1.2), marbleMat);
    base.position.y = 0.29;
    base.receiveShadow = true;
    group.add(base);

    // Main Aged Plaster & Timber Walls
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plasterMat);
    body.position.y = 0.58 + h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Vermilion Pillars resting on Carved Stone Drum Plinths (柱礎)
    const pXs = [-w / 2 + 0.12, 0, w / 2 - 0.12];
    const pZs = [-d / 2 + 0.12, d / 2 - 0.12];
    for (const px of pXs) {
      for (const pz of pZs) {
        if (px === 0 && pz > 0 && hasSteps) continue; // Keep palace doorway open
        const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.22, 8), marbleMat);
        plinth.position.set(px, 0.68, pz);
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, h, 10), pillarMat);
        pillar.position.set(px, 0.58 + h / 2, pz);
        pillar.castShadow = true;
        group.add(plinth, pillar);
      }
    }

    // Carved Wooden Doorway Frame
    const doorMat = this._sharedMat('door', { color: 0x451a14, roughness: 0.6 });
    const isFacingCenterZ = x === 0;
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(isFacingCenterZ ? 2.2 : 0.16, 2.35, isFacingCenterZ ? 0.16 : 2.0),
      doorMat
    );
    door.position.set(
      isFacingCenterZ ? 0 : x < 0 ? w / 2 + 0.04 : -w / 2 - 0.04,
      0.58 + 1.18,
      isFacingCenterZ ? d / 2 + 0.04 : 0
    );
    group.add(door);

    // Warm Glowing Paper Lattice Windows (triggers tasteful UnrealBloom!)
    if (warmWindows) {
      const winMat = this._sharedMat('window', {
        color: 0xffe4a0,
        emissive: 0xffa838,
        emissiveIntensity: 1.25,
      });
      const win = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.9, d * 0.48), winMat);
      win.position.y = 2.05;
      group.add(win);
    }

    // === CURVED UPTURNED CHINESE ROOF (飛簷翹角) ===
    const roof1 = createCurvedChineseRoof(w + 2.3, d + 2.1, 2.1, roofMat, goldMat, darkWoodMat);
    roof1.position.y = 0.58 + h;
    group.add(roof1);

    if (twoStory) {
      const upperW = w * 0.58;
      const upperD = d * 0.56;
      const upperH = h * 0.48;
      const upper = new THREE.Mesh(new THREE.BoxGeometry(upperW, upperH, upperD), plasterMat);
      upper.position.y = 0.58 + h + 1.35 + upperH * 0.35;
      upper.castShadow = true;

      // Upper balcony balustrade
      const rail = new THREE.Mesh(new THREE.BoxGeometry(upperW + 0.45, 0.42, upperD + 0.45), pillarMat);
      rail.position.y = 0.58 + h + 1.32;

      const roof2 = createCurvedChineseRoof(upperW + 2.1, upperD + 1.9, 1.75, roofMat, goldMat, darkWoodMat);
      roof2.position.y = 0.58 + h + 1.35 + upperH * 0.82;
      group.add(upper, rail, roof2);
    }

    // Grand Palace Steps & Stone Guardian Lions (石獅子)
    if (hasSteps) {
      for (let s = 0; s < 3; s++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.2, 0.55), marbleMat);
        step.position.set(0, 0.1 + (2 - s) * 0.18, d / 2 + 0.6 + s * 0.45);
        group.add(step);
      }
    }
    if (hasLions) {
      [-2.8, 2.8].forEach((lx) => {
        const ped = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.95), marbleMat);
        ped.position.set(lx, 0.42, d / 2 + 1.5);
        const lionBody = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 1), marbleMat);
        lionBody.scale.set(0.9, 1.15, 1.05);
        lionBody.position.set(lx, 1.25, d / 2 + 1.5);
        const lionHead = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), marbleMat);
        lionHead.position.set(lx, 1.72, d / 2 + 1.68);
        group.add(ped, lionBody, lionHead);
      });
    }

    // Blacksmith Glowing Forge Hearth (Triggers luminous orange bloom!)
    if (hasForge) {
      const furnace = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.9, 1.2, 10),
        this._sharedMat('furnace', { color: 0x35302d, roughness: 0.92 })
      );
      furnace.position.set(w / 2 + 1.15, 0.6, 1.25);
      const fireCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.48, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xff8024 })
      );
      fireCore.position.set(w / 2 + 1.15, 1.12, 1.25);
      const fLight = new THREE.PointLight(0xff7426, 3.6, 12);
      fLight.position.set(w / 2 + 1.25, 1.8, 1.25);
      this.forgeLight = fLight;
      group.add(furnace, fireCore, fLight);
    }

    // Hanging Vertical Silk Shop Pennant (酒／兵／藥／漢 招牌幡旗)
    if (bannerChar) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.8, 6), darkWoodMat);
      const bx = isFacingCenterZ ? 4.4 : x < 0 ? w / 2 + 1.2 : -w / 2 - 1.2;
      const bz = isFacingCenterZ ? d / 2 + 1.0 : -1.9;
      pole.position.set(bx, 1.9, bz);
      const bTex = createVerticalBannerTexture(bannerChar, bannerChar === '藥' ? '#1f5e43' : '#9c261f');
      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(0.76, 1.8),
        new THREE.MeshStandardMaterial({ map: bTex, side: THREE.DoubleSide, roughness: 0.55 })
      );
      flag.position.set(bx + (isFacingCenterZ ? 0.42 : x < 0 ? 0.42 : -0.42), 2.75, bz);
      flag.material.userData.ownsMap = true; // 每次進城新建的幡旗貼圖
      group.add(pole, flag);
      this.banners.push({ mesh: flag, phase: x + z });
    }

    // Floating crisp signboard
    const sign = createSignboardSprite(label);
    sign.position.set(0, twoStory ? h + 5.1 : h + 3.4, 0);
    group.add(sign);

    this._addLantern(x + (x < 0 ? w / 2 + 0.65 : x > 0 ? -w / 2 - 0.65 : -2.2), 2.8, z + (x === 0 ? d / 2 + 0.7 : -1.5));
    this._addLantern(x + (x < 0 ? w / 2 + 0.65 : x > 0 ? -w / 2 - 0.65 : 2.2), 2.8, z + (x === 0 ? d / 2 + 0.7 : 1.5));

    this.root.add(group);
    this.colliders.push({
      minX: x - w / 2 - 0.7,
      maxX: x + w / 2 + 0.7,
      minZ: z - d / 2 - 0.7,
      maxZ: z + d / 2 + 0.7,
    });
  }

  _buildBarracksYard(x, z, state, goldMat, darkWoodMat) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const silkTex = getSilkBrocadeTextures();

    const dirt = new THREE.Mesh(
      new THREE.PlaneGeometry(8.8, 7.6),
      new THREE.MeshStandardMaterial({ color: 0xa68c65, roughness: 0.94 })
    );
    dirt.rotation.x = -Math.PI / 2;
    dirt.position.y = 0.04;
    dirt.receiveShadow = true;
    g.add(dirt);

    const flagMat = new THREE.MeshStandardMaterial({
      color: 0x26804e,
      map: silkTex.map,
      normalMap: silkTex.normalMap,
      normalScale: townNormalScale(0.8),
      roughnessMap: silkTex.roughnessMap,
      side: THREE.DoubleSide,
      roughness: 1.0,
    });
    [[-4.1, -3.4], [4.1, -3.4], [4.1, 3.4], [-4.1, 3.4]].forEach(([px, pz]) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 4.0, 8), darkWoodMat);
      pole.position.set(px, 2.0, pz);
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), goldMat);
      finial.position.set(px, 4.05, pz);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.78), flagMat);
      flag.position.set(px + 0.6, 3.4, pz);
      g.add(pole, finial, flag);
      this.banners.push({ mesh: flag, phase: px + pz });
    });

    // War Drum on stand (戰鼓)
    const drum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.75, 16),
      new THREE.MeshStandardMaterial({ color: 0x8f241e, roughness: 0.45 })
    );
    drum.rotation.z = Math.PI / 2;
    drum.position.set(2.2, 1.05, 1.6);
    const drumSkin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.78, 16),
      new THREE.MeshStandardMaterial({ color: 0xe6d3ae, roughness: 0.75 })
    );
    drumSkin.rotation.z = Math.PI / 2;
    drumSkin.position.set(2.2, 1.05, 1.6);
    g.add(drum, drumSkin);

    // Recruited Reserve Generals standing in the courtyard!
    const reserves = state.getReserveGenerals().slice(0, 3);
    reserves.forEach((gen, idx) => {
      const m = createHeroicGeneralMesh(gen.appearance, gen.weaponType, { id: gen.id, scale: 0.94 });
      m.position.set(-1.3 + idx * 1.45, 0, -1.6);
      m.userData.noMerge = true;
      g.add(m);
    });

    const sign = createSignboardSprite('點將編所・校場', '#193020', '#7ee8a9');
    sign.position.set(0, 4.6, 0);
    g.add(sign);

    this.root.add(g);
    this.colliders.push({ minX: x - 3.9, maxX: x + 4.3, minZ: z - 3.5, maxZ: z + 3.5 });
  }

  _addLantern(x, y, z) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 12, 10),
      this._sharedMat('lanternBulb', {
        color: 0xff4526,
        emissive: 0xff6b24,
        emissiveIntensity: 1.55, // Crisp warm UnrealBloom glow!
      })
    );
    bulb.scale.set(0.95, 1.28, 0.95);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.08, 8),
      this._sharedMat('lanternCap', { color: 0xe6bc55, metalness: 0.8, roughness: 0.25 })
    );
    cap.position.y = 0.3;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.26, 6), this._sharedMat('lanternTassel', { color: 0xe6392e }, THREE.MeshBasicMaterial));
    tassel.position.y = -0.42;
    tassel.rotation.x = Math.PI;
    group.add(bulb, cap, tassel);
    this.root.add(group);
    this.lanterns.push({ group, phase: x + z });
  }

  _populateDecorations(isPeach, isBamboo, darkWoodMat, pillarMat, goldMat) {
    const treePositions = [
      [-16.5, 14.8], [-5.4, 14.5], [5.4, 14.5], [16.5, 14.8],
      [-16.8, 0.8], [16.8, 0.8], [-16.2, -14.8], [16.2, -14.8],
      [-7.2, -14.5], [7.2, -14.5],
    ];
    const leafColor = isPeach ? 0xf5a8be : isBamboo ? 0x3b8c4e : 0x2f6b36;
    const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.72, flatShading: true });

    treePositions.forEach(([tx, tz], idx) => {
      const tg = new THREE.Group();
      tg.position.set(tx, 0, tz);
      if (isBamboo) {
        for (let i = 0; i < 5; i++) {
          const stalk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.075, 0.1, 3.8 + (i % 2) * 0.9, 6),
            this._sharedMat('bamboo', { color: 0x4aa35a, roughness: 0.55 })
          );
          stalk.position.set((i - 2) * 0.26, 1.9, ((i % 2) - 0.5) * 0.34);
          stalk.rotation.z = (i - 2) * 0.04;
          tg.add(stalk);
        }
      } else {
        // Multi-branch organic gnarled trunk + layered blossom/foliage clusters
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 2.0, 8), darkWoodMat);
        trunk.position.y = 1.0;
        trunk.rotation.z = Math.sin(idx) * 0.08;
        trunk.castShadow = true;
        tg.add(trunk);

        const clusterOffsets = [
          [0, 2.75, 0, 1.15],
          [-0.75, 2.35, 0.45, 0.85],
          [0.78, 2.45, -0.35, 0.9],
          [0.15, 2.25, 0.72, 0.78],
        ];
        clusterOffsets.forEach(([cx, cy, cz, r]) => {
          const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), leafMat);
          puff.position.set(cx, cy, cz);
          puff.castShadow = true;
          tg.add(puff);
        });
      }
      this.root.add(tg);
    });

    // Drifting peach blossoms / golden sunlit dust motes
    const petalMat = new THREE.MeshBasicMaterial({
      color: isPeach ? 0xffc4d6 : 0xffe8a8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
      forceSinglePass: true,
    });
    // 42 片花瓣用單一 InstancedMesh，dummy 保存各片的位置與旋轉
    this.petalMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.15, 0.11), petalMat, 42);
    this.petalMesh.frustumCulled = false; // 花瓣持續移動，不依賴固定的包圍球
    for (let i = 0; i < 42; i++) {
      const dummy = new THREE.Object3D();
      dummy.position.set((Math.random() - 0.5) * 34, 0.8 + Math.random() * 6.5, (Math.random() - 0.5) * 34);
      dummy.updateMatrix();
      this.petalMesh.setMatrixAt(i, dummy.matrix);
      this.petals.push({ dummy, speed: 0.38 + Math.random() * 0.55, sway: Math.random() * 6 });
    }
    this.root.add(this.petalMesh);

    // Market Stalls with solid 4-post wooden frames & brocade awnings
    const silkTex = getSilkBrocadeTextures();
    [[-5.8, 1.2], [5.8, 1.2]].forEach(([sx, sz], i) => {
      const stall = new THREE.Group();
      stall.position.set(sx, 0, sz);
      const table = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.85, 1.15), darkWoodMat);
      table.position.y = 0.42;
      table.castShadow = true;

      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(2.38, 0.14, 1.58),
        new THREE.MeshStandardMaterial({
          color: i === 0 ? 0xb53026 : 0x265f8a,
          map: silkTex.map,
          normalMap: silkTex.normalMap,
          normalScale: townNormalScale(0.8),
          roughnessMap: silkTex.roughnessMap,
          roughness: 1.0,
        })
      );
      canopy.position.y = 2.15;
      canopy.rotation.x = 0.12;
      canopy.castShadow = true;

      [[-0.95, -0.52], [0.95, -0.52], [-0.95, 0.52], [0.95, 0.52]].forEach(([px, pz]) => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.15, 6), pillarMat);
        pole.position.set(px, 1.07, pz);
        stall.add(pole);
      });

      // Decorative ceramic wine/tea jars on the stall counter
      [-0.55, 0.1, 0.62].forEach((jx) => {
        const jar = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 10, 8),
          this._sharedMat('jar', { color: 0xb06c3b, roughness: 0.35, metalness: 0.12 })
        );
        jar.scale.set(0.85, 1.15, 0.85);
        jar.position.set(jx, 1.02, 0.1);
        stall.add(jar);
      });

      stall.add(table, canopy);
      this.root.add(stall);
    });
  }

  _addNPCInteractable({ id, role, x, z, rotY, actionType, label, sublabel }) {
    const mesh = createTownNPCMesh(role);
    mesh.position.set(x, 0, z);
    mesh.rotation.y = rotY;
    mesh.userData.noMerge = true;
    this.root.add(mesh);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.58, 0.72, 24),
      new THREE.MeshBasicMaterial({ color: 0xebc25c, transparent: true, opacity: 0.62, side: THREE.DoubleSide, forceSinglePass: true })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.04, z);
    this.root.add(ring);

    this.interactables.push({ id, type: actionType, label, sublabel, x, z, radius: 2.35, mesh });
  }

  _spawnStrollers(loc) {
    const tips = [
      `城中百姓：「歡迎劉皇叔光臨${loc.name}！城裡巷弄常藏有秘寶木箱，不妨四處逛逛！」`,
      `行腳商人：「聽說軍師的智力越高，在【策略・陣型】中能領悟的陣型與神雷策略就越強大！」`,
      `老兵：「戰鬥中累積滿無雙值，就能施放三國無雙奧義，一舉逆轉戰局！」`,
    ];
    const routes = [
      { ax: -2.2, az: 12, bx: -2.2, bz: -4, quote: tips[0] },
      { ax: 2.3, az: -6, bx: 2.3, bz: 11, quote: tips[1] },
      { ax: -6, az: 1.2, bx: 6, bz: 1.2, quote: tips[2] },
    ];
    routes.forEach((r, idx) => {
      const m = createTownNPCMesh('villager');
      m.position.set(r.ax, 0, r.az);
      m.userData.noMerge = true;
      this.root.add(m);
      this.strollers.push({ mesh: m, ...r, t: idx * 0.33, dir: 1 });
      this.interactables.push({
        id: `stroller_${idx}`,
        type: 'chat',
        label: '與城民交談',
        sublabel: '打聽三國傳聞',
        x: r.ax,
        z: r.az,
        radius: 2.0,
        quote: r.quote,
        strollerIdx: idx,
      });
    });
  }

  _spawnTreasureChests(loc, state, goldMat) {
    const chests = getTownChests(loc);
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b3818, roughness: 0.62 });

    chests.forEach((c) => {
      const opened = !!(state.openedChests && state.openedChests[c.id]);
      const group = new THREE.Group();
      group.position.set(c.x, 0, c.z);

      const box = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.56, 0.65), woodMat);
      box.position.y = 0.28;
      box.castShadow = true;

      const trim = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 0.7), goldMat);
      trim.position.y = 0.54;

      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.56, -0.32);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.22, 0.66), woodMat);
      lid.position.set(0, 0.1, 0.32);
      const lock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.08), goldMat);
      lock.position.set(0, 0.02, 0.66);
      lidPivot.add(lid, lock);
      if (opened) lidPivot.rotation.x = -1.25;

      const glow = new THREE.Mesh(
        new THREE.RingGeometry(0.62, 0.78, 22),
        new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: opened ? 0 : 0.9, side: THREE.DoubleSide, forceSinglePass: true })
      );
      glow.rotation.x = -Math.PI / 2;
      glow.position.y = 0.04;

      group.add(box, trim, lidPivot, glow);
      this.root.add(group);
      this.chestMeshes.set(c.id, { group, lidPivot, glow });

      if (!opened) {
        this.interactables.push({
          id: `chest_${c.id}`,
          type: 'chest',
          label: '開啟城中寶箱！',
          sublabel: '探索獲得隱藏軍資',
          x: c.x,
          z: c.z,
          radius: 2.1,
          chestData: c,
        });
      }
    });
  }

  markChestOpened(chestId) {
    const entry = this.chestMeshes.get(chestId);
    if (entry) {
      entry.lidPivot.rotation.x = -1.25;
      entry.glow.material.opacity = 0;
    }
    this.interactables = this.interactables.filter((i) => i.id !== `chest_${chestId}`);
  }

  syncTownParty(activeGenerals) {
    for (const m of this.playerMeshes) retireObject3D(this.scene, m);
    this.playerMeshes = [];

    activeGenerals.slice(0, 3).forEach((g, idx) => {
      const m = createHeroicGeneralMesh(g.appearance, g.weaponType, { id: g.id, scale: 0.96 });
      m.position.set(this.playerPos.x, 0, this.playerPos.z + idx * 1.15);
      this.root.add(m);
      this.playerMeshes.push(m);
    });

    this.pathHistory = [];
    for (let i = 0; i < 50; i++) {
      this.pathHistory.push({ x: this.playerPos.x, z: this.playerPos.z + i * 0.08, rotY: Math.PI });
    }
  }

  isTownWalkable(x, z) {
    if (x < -18.6 || x > 18.6 || z < -18.6 || z > 18.8) return false;
    for (const c of this.colliders) {
      if (x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ) return false;
    }
    return true;
  }

  findNearbyInteractable() {
    let best = null;
    let bestDist = Infinity;
    for (const item of this.interactables) {
      const d = Math.hypot(this.playerPos.x - item.x, this.playerPos.z - item.z);
      if (d <= item.radius && d < bestDist) {
        bestDist = d;
        best = item;
      }
    }
    return best;
  }

  update(dt, elapsed, isMoving, facingAngle, camera) {
    if (this.skyDome?.material?.uniforms?.uTime) {
      this.skyDome.material.uniforms.uTime.value = elapsed;
    }

    const head = this.pathHistory[0];
    if (!head || Math.hypot(this.playerPos.x - head.x, this.playerPos.z - head.z) > 0.14) {
      this.pathHistory.unshift({ x: this.playerPos.x, z: this.playerPos.z, rotY: facingAngle });
      if (this.pathHistory.length > 60) this.pathHistory.pop();
    }

    this.playerMeshes.forEach((mesh, idx) => {
      const hIdx = Math.min(idx * 9, this.pathHistory.length - 1);
      const pt = this.pathHistory[hIdx] || { x: this.playerPos.x, z: this.playerPos.z, rotY: facingAngle };
      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, pt.x, 0.35);
      mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, pt.z, 0.35);
      mesh.rotation.y = pt.rotY;

      const stride = isMoving ? Math.sin(elapsed * 10.5 + idx * 1.1) : 0;
      mesh.position.y = isMoving ? Math.abs(stride) * 0.1 : 0;
      if (mesh.userData.leftLeg && mesh.userData.rightLeg) {
        mesh.userData.leftLeg.rotation.x = stride * 0.55;
        mesh.userData.rightLeg.rotation.x = -stride * 0.55;
      }
      if (mesh.userData.leftArm) {
        mesh.userData.leftArm.rotation.x = -stride * 0.35;
      }
      animateHeroCloth(mesh, elapsed, isMoving ? 0.9 : 0.15);
    });

    this.strollers.forEach((s, idx) => {
      s.t += dt * 0.085 * s.dir;
      if (s.t >= 1) { s.t = 1; s.dir = -1; }
      if (s.t <= 0) { s.t = 0; s.dir = 1; }
      const nx = THREE.MathUtils.lerp(s.ax, s.bx, s.t);
      const nz = THREE.MathUtils.lerp(s.az, s.bz, s.t);
      const angle = Math.atan2(nx - s.mesh.position.x, nz - s.mesh.position.z);
      s.mesh.position.set(nx, Math.abs(Math.sin(elapsed * 7 + idx)) * 0.05, nz);
      s.mesh.rotation.y = angle;
      if (s.mesh.userData.leftLeg && s.mesh.userData.rightLeg) {
        const sw = Math.sin(elapsed * 7 + idx) * 0.4;
        s.mesh.userData.leftLeg.rotation.x = sw;
        s.mesh.userData.rightLeg.rotation.x = -sw;
      }
      animateHeroCloth(s.mesh, elapsed, 0.4);
      const inter = this.interactables.find((i) => i.strollerIdx === idx);
      if (inter) { inter.x = nx; inter.z = nz; }
    });

    this.lanterns.forEach(({ group, phase }) => {
      group.rotation.z = Math.sin(elapsed * 2.1 + phase) * 0.1;
    });
    this.banners.forEach(({ mesh, phase }) => {
      mesh.rotation.y = Math.sin(elapsed * 3.0 + phase) * 0.18;
    });
    if (this.forgeLight) {
      this.forgeLight.intensity = 3.2 + Math.sin(elapsed * 14) * 0.7;
    }

    this.petals.forEach((pt, i) => {
      pt.dummy.position.y -= dt * pt.speed;
      pt.dummy.position.x += Math.sin(elapsed + pt.sway) * dt * 0.45;
      pt.dummy.rotation.x += dt * 1.5;
      pt.dummy.rotation.y += dt * 1.2;
      if (pt.dummy.position.y < 0.1) {
        pt.dummy.position.y = 6.5;
        pt.dummy.position.x = (Math.random() - 0.5) * 34;
        pt.dummy.position.z = (Math.random() - 0.5) * 34;
      }
      pt.dummy.updateMatrix();
      this.petalMesh.setMatrixAt(i, pt.dummy.matrix);
    });
    if (this.petalMesh) this.petalMesh.instanceMatrix.needsUpdate = true;

    const targetCamX = THREE.MathUtils.clamp(this.playerPos.x * 0.88, -14, 14);
    const targetCamY = 8.0;
    const targetCamZ = this.playerPos.z + 9.2;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.14);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.14);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.14);
    camera.lookAt(this.playerPos.x, 1.45, this.playerPos.z - 1.4);
  }

  /** 同一次建城內參數相同的材質只建一份，才能合併成同一個 draw call */
  _sharedMat(key, params, Material = THREE.MeshStandardMaterial) {
    if (!this.sharedMats.has(key)) this.sharedMats.set(key, new Material(params));
    return this.sharedMats.get(key);
  }

  clear() {
    // 釋放 GPU 資源（aaaMaterials 快取貼圖不受影響）
    for (const child of [...this.root.children]) retireObject3D(this.scene, child);
    this.colliders = [];
    this.interactables = [];
    this.lanterns = [];
    this.banners = [];
    this.strollers = [];
    this.petals = [];
    this.petalMesh = null;
    this.sharedMats.clear();
    this.playerMeshes = [];
    this.chestMeshes.clear();
    this.forgeLight = null;
    this.skyDome = null;
  }
}

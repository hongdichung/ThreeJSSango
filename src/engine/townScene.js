import * as THREE from 'three';
import { createHeroicGeneralMesh, createTownNPCMesh } from './characterModels.js';

/**
 * Town Chest Loot Table (2 hidden 3D chests per town)
 */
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

function createSignboardSprite(text, bgHex = '#2a1812', borderHex = '#e1b860') {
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

  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 30px "Noto Serif TC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 39);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(3.4, 1.0, 1);
  return sprite;
}

/**
 * Full 3D Explorable Ancient Chinese Town Scene Manager
 */
export class Town3DBuilder {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.colliders = []; // { minX, maxX, minZ, maxZ }
    this.interactables = []; // { id, type, label, sublabel, x, z, radius, data, mesh? }
    this.lanterns = [];
    this.strollers = [];
    this.petals = [];
    this.forgeLight = null;
    this.playerPos = { x: 0, z: 14.5 };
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
    const roofColor = isImperial ? 0xc8952e : 0x7d2922;

    // Sky & atmosphere
    this.scene.background = new THREE.Color(isImperial ? 0xd9c5a3 : 0xa6cad9);
    this.scene.fog = new THREE.FogExp2(isImperial ? 0xd9c5a3 : 0xbdd8e3, 0.014);

    // === GROUND & STONE AVENUES ===
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 54),
      new THREE.MeshStandardMaterial({ color: 0x7a7568, roughness: 0.92 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.root.add(ground);

    // Main North-South Imperial Flagstone Road (青石板大街)
    const roadMat = new THREE.MeshStandardMaterial({ color: 0xaca494, roughness: 0.82 });
    const mainRoad = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 38), roadMat);
    mainRoad.rotation.x = -Math.PI / 2;
    mainRoad.position.set(0, 0.02, 2);
    mainRoad.receiveShadow = true;
    this.root.add(mainRoad);

    // East-West Cross Street
    const crossRoad = new THREE.Mesh(new THREE.PlaneGeometry(36, 5.2), roadMat);
    crossRoad.rotation.x = -Math.PI / 2;
    crossRoad.position.set(0, 0.02, 1.2);
    crossRoad.receiveShadow = true;
    this.root.add(crossRoad);

    // Central Octagonal Plaza Paving
    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(5.6, 5.8, 0.06, 8),
      new THREE.MeshStandardMaterial({ color: 0xc2b7a1, roughness: 0.78 })
    );
    plaza.position.set(0, 0.03, 1.2);
    plaza.receiveShadow = true;
    this.root.add(plaza);

    // Stone Curb Borders along the main road
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x878074, roughness: 0.9 });
    [-3.8, 3.8].forEach((x) => {
      const curbS = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.16, 12), curbMat);
      curbS.position.set(x, 0.08, 12.2);
      const curbN = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.16, 10), curbMat);
      curbN.position.set(x, 0.08, -7.8);
      this.root.add(curbS, curbN);
    });

    // === ENCLOSING ANCIENT CITY WALLS & GRAND SOUTH GATE ===
    this._buildPerimeterWalls(roofColor);

    // === CENTRAL IMPERIAL ARCHWAY (牌坊) ===
    this._buildArchway(0, 8.2, `${loc.name}大街`, roofColor);

    // === 5 SIGNATURE EXPLORABLE BUILDINGS ===
    // 1. 太守府 / 役所 (North Center, x: 0, z: -14.5)
    this._buildPavilion({
      x: 0,
      z: -14.8,
      w: 11.5,
      d: 6.2,
      h: 4.2,
      roofColor: isImperial ? 0xd9a634 : 0x8f2822,
      label: `${loc.name}・太守府`,
      twoStory: true,
      hasSteps: true,
    });
    this._addNPCInteractable({
      id: 'npc_governor',
      role: 'governor',
      x: 0,
      z: -10.2,
      rotY: 0,
      actionType: 'hall',
      label: '與太守交談（役所情報／存檔）',
      sublabel: '打聽軍情・紀錄進度',
    });

    // 2. 大漢客棧・宿屋 (West South, x: -11.8, z: 6.5)
    this._buildPavilion({
      x: -12.2,
      z: 6.5,
      w: 7.4,
      d: 5.8,
      h: 3.6,
      roofColor,
      label: '大漢客棧・宿屋',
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

    // 3. 百煉武防工坊 (West North, x: -12.2, z: -5.5)
    this._buildPavilion({
      x: -12.2,
      z: -5.5,
      w: 7.2,
      d: 5.4,
      h: 3.0,
      roofColor: 0x4d3c34,
      label: '百煉武防工坊',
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

    // 4. 回春軍資藥鋪 (East South, x: 12.2, z: 6.5)
    this._buildPavilion({
      x: 12.2,
      z: 6.5,
      w: 7.2,
      d: 5.4,
      h: 3.1,
      roofColor: 0x2e664b,
      label: '回春軍資藥鋪',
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

    // 5. 點將編所・校場 (East North, x: 12.2, z: -5.5)
    this._buildBarracksYard(12.2, -5.5, state);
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
      new THREE.RingGeometry(1.1, 1.5, 24),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    exitMat.rotation.x = -Math.PI / 2;
    exitMat.position.set(0, 0.05, 17.5);
    this.root.add(exitMat);
    const exitSign = createSignboardSprite('南門・出城', '#5c1f1a', '#facc15');
    exitSign.position.set(0, 3.3, 17.8);
    this.root.add(exitSign);

    this.interactables.push({
      id: 'gate_exit',
      type: 'exit',
      label: `離開【${loc.name}】前往神州大地`,
      sublabel: '返回 3D 大地圖',
      x: 0,
      z: 17.5,
      radius: 2.8,
    });

    // Guard pair flanking South Gate
    [-2.8, 2.8].forEach((gx) => {
      const gMesh = createTownNPCMesh('guard');
      gMesh.position.set(gx, 0, 16.5);
      gMesh.rotation.y = Math.PI;
      this.root.add(gMesh);
    });

    // === DECORATIVE TREES, PEACH BLOSSOMS, LANTERNS & MARKET STALLS ===
    this._populateDecorations(isPeach, isBamboo);

    // === STROLLING TOWNSFOLK ===
    this._spawnStrollers(loc);

    // === HIDDEN 3D TREASURE CHESTS ===
    this._spawnTreasureChests(loc, state);

    // === PLAYER HERO + PARTY LEADER IN TOWN ===
    this.playerPos = { x: 0, z: 10.6 };
    this.syncTownParty(state.getActiveParty());
  }

  _buildPerimeterWalls(roofColor) {
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x999183, roughness: 0.88 });
    const darkRoof = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.52 });

    // North, West, East outer fortress walls
    const northWall = new THREE.Mesh(new THREE.BoxGeometry(42, 4.4, 1.8), wallMat);
    northWall.position.set(0, 2.2, -20.5);
    const westWall = new THREE.Mesh(new THREE.BoxGeometry(1.8, 4.4, 42), wallMat);
    westWall.position.set(-20.5, 2.2, 0);
    const eastWall = new THREE.Mesh(new THREE.BoxGeometry(1.8, 4.4, 42), wallMat);
    eastWall.position.set(20.5, 2.2, 0);
    this.root.add(northWall, westWall, eastWall);

    // South wall split for the Grand City Gate (kept low-profile so south camera stays unobstructed)
    const southL = new THREE.Mesh(new THREE.BoxGeometry(16.5, 3.6, 1.6), wallMat);
    southL.position.set(-12.2, 1.8, 21.2);
    const southR = new THREE.Mesh(new THREE.BoxGeometry(16.5, 3.6, 1.6), wallMat);
    southR.position.set(12.2, 1.8, 21.2);
    const gateBridge = new THREE.Mesh(new THREE.BoxGeometry(9.0, 1.3, 2.0), wallMat);
    gateBridge.position.set(0, 3.8, 21.2);
    const gateRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.7, 4), darkRoof);
    gateRoof.position.set(0, 5.2, 21.2);
    gateRoof.rotation.y = Math.PI / 4;
    this.root.add(southL, southR, gateBridge, gateRoof);

    // Corner watchtowers
    [[-20, -20], [20, -20], [-20, 20], [20, 20]].forEach(([tx, tz]) => {
      const tw = new THREE.Mesh(new THREE.BoxGeometry(3.4, 6.0, 3.4), wallMat);
      tw.position.set(tx, 3.0, tz);
      const tr = new THREE.Mesh(new THREE.ConeGeometry(2.9, 1.8, 4), darkRoof);
      tr.position.set(tx, 6.8, tz);
      tr.rotation.y = Math.PI / 4;
      this.root.add(tw, tr);
    });
  }

  _buildArchway(x, z, text, roofColor) {
    const redWood = new THREE.MeshStandardMaterial({ color: 0x8f241e, roughness: 0.6 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd9ad4a, roughness: 0.3, metalness: 0.65 });
    const roofMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.5 });

    const g = new THREE.Group();
    g.position.set(x, 0, z);
    [-3.6, 3.6].forEach((px) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 4.4, 8), redWood);
      p.position.set(px, 2.2, 0);
      p.castShadow = true;
      g.add(p);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.45, 0.48), redWood);
    beam.position.set(0, 4.2, 0);
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.85, 0.2), goldMat);
    plaque.position.set(0, 4.3, 0.22);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.45, 1.45), roofMat);
    roof.position.set(0, 4.85, 0);
    g.add(beam, plaque, roof);

    const sign = createSignboardSprite(text, '#2e1612', '#e1b860');
    sign.position.set(0, 5.9, 0);
    g.add(sign);

    this._addLantern(x - 3.0, 3.6, z + 0.4);
    this._addLantern(x + 3.0, 3.6, z + 0.4);
    this.root.add(g);
  }

  _buildPavilion({ x, z, w, d, h, roofColor, label, twoStory = false, warmWindows = false, hasForge = false, hasSteps = false }) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x999184, roughness: 0.88 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe3d8c5, roughness: 0.8 });
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x8f241e, roughness: 0.6 });
    const roofMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.48 });

    // Raised stone foundation
    const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 0.5, d + 0.9), stoneMat);
    base.position.y = 0.25;
    base.receiveShadow = true;
    group.add(base);

    // Main timber & plaster walls
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = 0.5 + h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Red corner pillars
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, h, 8), pillarMat);
      p.position.set(sx * (w / 2 - 0.1), 0.5 + h / 2, sz * (d / 2 - 0.1));
      group.add(p);
    });

    // Warm glowing paper lattice windows
    if (warmWindows) {
      const winMat = new THREE.MeshStandardMaterial({
        color: 0xffd27d,
        emissive: 0xff9e2c,
        emissiveIntensity: 0.55,
      });
      const win = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.95, d * 0.42), winMat);
      win.position.y = 1.85;
      group.add(win);
    }

    // Sweeping upturned roof
    const roof1 = new THREE.Mesh(
      new THREE.ConeGeometry(Math.max(w, d) * 0.82, 1.8, 4),
      roofMat
    );
    roof1.scale.set(w / Math.max(w, d) * 1.08, 1, d / Math.max(w, d) * 1.08);
    roof1.position.y = 0.5 + h + 0.82;
    roof1.rotation.y = Math.PI / 4;
    roof1.castShadow = true;
    group.add(roof1);

    if (twoStory) {
      const upper = new THREE.Mesh(new THREE.BoxGeometry(w * 0.52, h * 0.5, d * 0.52), wallMat);
      upper.position.y = 0.5 + h + 1.15;
      const roof2 = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.55, 1.45, 4), roofMat);
      roof2.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
      roof2.position.y = 0.5 + h + 2.35;
      roof2.rotation.y = Math.PI / 4;
      roof2.castShadow = true;
      group.add(upper, roof2);
    }

    if (hasSteps) {
      const steps = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.35, 1.4), stoneMat);
      steps.position.set(0, 0.18, d / 2 + 0.85);
      group.add(steps);
    }

    if (hasForge) {
      // Glowing blacksmith furnace hearth right outside
      const furnace = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.15, 8),
        new THREE.MeshStandardMaterial({ color: 0x3b3532, roughness: 0.9 })
      );
      furnace.position.set(w / 2 + 1.1, 0.58, 1.2);
      const fireCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xff6b1a })
      );
      fireCore.position.set(w / 2 + 1.1, 1.05, 1.2);
      const fLight = new THREE.PointLight(0xff7426, 2.8, 10);
      fLight.position.set(w / 2 + 1.2, 1.6, 1.2);
      this.forgeLight = fLight;
      group.add(furnace, fireCore, fLight);
    }

    // Floating wooden signboard
    const sign = createSignboardSprite(label);
    sign.position.set(0, twoStory ? h + 4.2 : h + 2.9, 0);
    group.add(sign);

    // Hanging lanterns near doorway
    this._addLantern(x + (x < 0 ? w / 2 + 0.6 : x > 0 ? -w / 2 - 0.6 : -2.2), 2.7, z + (x === 0 ? d / 2 + 0.6 : -1.5));
    this._addLantern(x + (x < 0 ? w / 2 + 0.6 : x > 0 ? -w / 2 - 0.6 : 2.2), 2.7, z + (x === 0 ? d / 2 + 0.6 : 1.5));

    this.root.add(group);
    this.colliders.push({
      minX: x - w / 2 - 0.6,
      maxX: x + w / 2 + 0.6,
      minZ: z - d / 2 - 0.6,
      maxZ: z + d / 2 + 0.6,
    });
  }

  _buildBarracksYard(x, z, state) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const dirt = new THREE.Mesh(
      new THREE.PlaneGeometry(8.5, 7.2),
      new THREE.MeshStandardMaterial({ color: 0xa68c65, roughness: 0.95 })
    );
    dirt.rotation.x = -Math.PI / 2;
    dirt.position.y = 0.03;
    g.add(dirt);

    // Wooden fence & Shu war banners
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.85 });
    const flagMat = new THREE.MeshStandardMaterial({ color: 0x2e8b57, side: THREE.DoubleSide });
    [[-4, -3.3], [4, -3.3], [4, 3.3], [-4, 3.3]].forEach(([px, pz]) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 3.6, 6), woodMat);
      pole.position.set(px, 1.8, pz);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.72), flagMat);
      flag.position.set(px + 0.55, 3.1, pz);
      g.add(pole, flag);
    });

    // Training dummy
    const dummyPost = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.6, 6), woodMat);
    dummyPost.position.set(1.5, 0.8, 0);
    const dummyArms = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 0.18), woodMat);
    dummyArms.position.set(1.5, 1.25, 0);
    g.add(dummyPost, dummyArms);

    // Show up to 3 recruited reserve generals standing right in the barracks courtyard!
    const reserves = state.getReserveGenerals().slice(0, 3);
    reserves.forEach((gen, idx) => {
      const m = createHeroicGeneralMesh(gen.appearance, gen.weaponType, { id: gen.id, scale: 0.92 });
      m.position.set(-1.2 + idx * 1.4, 0, -1.6);
      g.add(m);
    });

    const sign = createSignboardSprite('點將編所・校場', '#1d3525', '#7ee8a9');
    sign.position.set(0, 4.3, 0);
    g.add(sign);

    this.root.add(g);
    this.colliders.push({
      minX: x - 3.8,
      maxX: x + 4.2,
      minZ: z - 3.4,
      maxZ: z + 3.4,
    });
  }

  _addLantern(x, y, z) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 10, 8),
      new THREE.MeshStandardMaterial({
        color: 0xe6392e,
        emissive: 0xff5a26,
        emissiveIntensity: 0.85,
      })
    );
    bulb.scale.set(0.95, 1.25, 0.95);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 8), new THREE.MeshStandardMaterial({ color: 0xd9a841 }));
    cap.position.y = 0.28;
    group.add(bulb, cap);
    this.root.add(group);
    this.lanterns.push({ group, phase: x + z });
  }

  _populateDecorations(isPeach, isBamboo) {
    const treePositions = [
      [-16.5, 14.8], [-5.4, 14.5], [5.4, 14.5], [16.5, 14.8],
      [-16.8, 0.8], [16.8, 0.8], [-16.2, -14.8], [16.2, -14.8],
      [-6.8, -14.5], [6.8, -14.5],
    ];
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.88 });
    const leafColor = isPeach ? 0xf2a2b8 : isBamboo ? 0x3b8c4e : 0x2f6b36;
    const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.8, flatShading: true });

    treePositions.forEach(([tx, tz]) => {
      const tg = new THREE.Group();
      tg.position.set(tx, 0, tz);
      if (isBamboo) {
        for (let i = 0; i < 4; i++) {
          const stalk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.1, 3.6 + (i % 2) * 0.8, 6),
            new THREE.MeshStandardMaterial({ color: 0x4ca65b })
          );
          stalk.position.set((i - 1.5) * 0.28, 1.8, (i % 2 - 0.5) * 0.3);
          tg.add(stalk);
        }
      } else {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.9, 6), trunkMat);
        trunk.position.y = 0.95;
        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.35, 1), leafMat);
        crown.position.y = 2.55;
        crown.castShadow = true;
        tg.add(trunk, crown);
      }
      this.root.add(tg);
    });

    // Drifting peach blossoms / golden leaves
    const petalMat = new THREE.MeshBasicMaterial({
      color: isPeach ? 0xffb7cc : 0xffe4a1,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.82,
    });
    for (let i = 0; i < 34; i++) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.12), petalMat);
      p.position.set((Math.random() - 0.5) * 34, 1 + Math.random() * 6, (Math.random() - 0.5) * 34);
      this.root.add(p);
      this.petals.push({ mesh: p, speed: 0.4 + Math.random() * 0.6, sway: Math.random() * 6 });
    }

    // Market Stalls flanking the central plaza
    [[-5.8, 1.2], [5.8, 1.2]].forEach(([sx, sz], i) => {
      const stall = new THREE.Group();
      stall.position.set(sx, 0, sz);
      const table = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.85, 1.1), trunkMat);
      table.position.y = 0.42;
      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.14, 1.5),
        new THREE.MeshStandardMaterial({ color: i === 0 ? 0xb93227 : 0x2c6b96 })
      );
      canopy.position.y = 2.1;
      canopy.rotation.x = 0.12;
      [[-0.95, -0.5], [0.95, -0.5], [-0.95, 0.5], [0.95, 0.5]].forEach(([px, pz]) => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.1, 6), trunkMat);
        pole.position.set(px, 1.05, pz);
        stall.add(pole);
      });
      stall.add(table, canopy);
      this.root.add(stall);
    });
  }

  _addNPCInteractable({ id, role, x, z, rotY, actionType, label, sublabel }) {
    const mesh = createTownNPCMesh(role);
    mesh.position.set(x, 0, z);
    mesh.rotation.y = rotY;
    this.root.add(mesh);

    // Golden floor marker ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.58, 0.72, 20),
      new THREE.MeshBasicMaterial({ color: 0xe1b860, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.04, z);
    this.root.add(ring);

    this.interactables.push({
      id,
      type: actionType,
      label,
      sublabel,
      x,
      z,
      radius: 2.35,
      mesh,
    });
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

  _spawnTreasureChests(loc, state) {
    const chests = getTownChests(loc);
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6e3d1a, roughness: 0.72 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6b84c, roughness: 0.28, metalness: 0.78 });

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

      // Subtle glowing beacon for unopened chest
      const glow = new THREE.Mesh(
        new THREE.RingGeometry(0.62, 0.78, 18),
        new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: opened ? 0 : 0.78, side: THREE.DoubleSide })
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
    for (const m of this.playerMeshes) this.root.remove(m);
    this.playerMeshes = [];

    // Show up to 3 leading heroes walking together in town so alleys stay spacious!
    activeGenerals.slice(0, 3).forEach((g, idx) => {
      const m = createHeroicGeneralMesh(g.appearance, g.weaponType, { id: g.id, scale: 0.96 });
      m.position.set(this.playerPos.x, 0, this.playerPos.z + idx * 1.1);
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
    // Breadcrumb trail for walking heroes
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
      if (mesh.userData.cape) {
        mesh.userData.cape.rotation.x = 0.16 + (isMoving ? 0.25 : 0) + Math.sin(elapsed * 4 + idx) * 0.08;
      }
    });

    // Update strolling townsfolk
    this.strollers.forEach((s, idx) => {
      s.t += dt * 0.085 * s.dir;
      if (s.t >= 1) { s.t = 1; s.dir = -1; }
      if (s.t <= 0) { s.t = 0; s.dir = 1; }
      const nx = THREE.MathUtils.lerp(s.ax, s.bx, s.t);
      const nz = THREE.MathUtils.lerp(s.az, s.bz, s.t);
      const angle = Math.atan2(nx - s.mesh.position.x, nz - s.mesh.position.z);
      s.mesh.position.set(nx, Math.abs(Math.sin(elapsed * 7 + idx)) * 0.06, nz);
      s.mesh.rotation.y = angle;
      if (s.mesh.userData.leftLeg && s.mesh.userData.rightLeg) {
        const sw = Math.sin(elapsed * 7 + idx) * 0.4;
        s.mesh.userData.leftLeg.rotation.x = sw;
        s.mesh.userData.rightLeg.rotation.x = -sw;
      }
      // Keep interactable position synced to strolling NPC
      const inter = this.interactables.find((i) => i.strollerIdx === idx);
      if (inter) { inter.x = nx; inter.z = nz; }
    });

    // Sway lanterns
    this.lanterns.forEach(({ group, phase }) => {
      group.rotation.z = Math.sin(elapsed * 2.1 + phase) * 0.1;
    });

    // Flicker forge firelight
    if (this.forgeLight) {
      this.forgeLight.intensity = 2.4 + Math.sin(elapsed * 14) * 0.5;
    }

    // Drift blossoms
    this.petals.forEach((pt) => {
      pt.mesh.position.y -= dt * pt.speed;
      pt.mesh.position.x += Math.sin(elapsed + pt.sway) * dt * 0.45;
      pt.mesh.rotation.x += dt * 1.5;
      pt.mesh.rotation.y += dt * 1.2;
      if (pt.mesh.position.y < 0.1) {
        pt.mesh.position.y = 6.5;
        pt.mesh.position.x = (Math.random() - 0.5) * 34;
        pt.mesh.position.z = (Math.random() - 0.5) * 34;
      }
    });

    // Third-person immersive 3D town camera
    const targetCamX = THREE.MathUtils.clamp(this.playerPos.x * 0.88, -14, 14);
    const targetCamY = 8.4;
    const targetCamZ = this.playerPos.z + 9.4;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.14);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.14);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.14);
    camera.lookAt(this.playerPos.x, 1.35, this.playerPos.z - 1.2);
  }

  clear() {
    while (this.root.children.length > 0) {
      this.root.remove(this.root.children[0]);
    }
    this.colliders = [];
    this.interactables = [];
    this.lanterns = [];
    this.strollers = [];
    this.petals = [];
    this.playerMeshes = [];
    this.chestMeshes.clear();
    this.forgeLight = null;
  }
}

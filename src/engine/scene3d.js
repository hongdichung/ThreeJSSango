import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  LOCATIONS,
  FACTION_COLORS,
  MAP_BOUNDS,
  getTerrainAt,
} from '../data/worldData.js';
import { createHeroicGeneralMesh, animateHeroCloth } from './characterModels.js';
import { Town3DBuilder } from './townScene.js';
import {
  getFlagstoneTextures,
  getBrickWallTextures,
  getRoofTileTextures,
  getTerrainDetailTexture,
  getBattlefieldGroundTextures,
  getSilkBrocadeTextures,
  createAtmosphericSkyDome,
  createAnimatedWaterMaterial,
  createCurvedChineseRoof,
} from './aaaMaterials.js';

function createCityLabelSprite(text, factionColorHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(18, 13, 10, 0.88)';
  ctx.strokeStyle = '#d9b35c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(10, 10, 236, 52, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = factionColorHex;
  ctx.beginPath();
  ctx.arc(36, 36, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff5dc';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 28px "Noto Serif TC", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 58, 37);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(3.5, 0.98, 1);
  sprite.renderOrder = 10;
  return sprite;
}

export class Scene3DEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.mode = 'overworld'; // 'overworld' | 'town' | 'battle'
    this.clock = new THREE.Clock();

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    const isMobile = window.innerWidth <= 820;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.65 : 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;

    // === AAA REAL-TIME IBL ENVIRONMENT REFLECTIONS ===
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.raycaster = new THREE.Raycaster();
    this.mouseNDC = new THREE.Vector2();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    const aspect = window.innerWidth / window.innerHeight;
    this.overworldScene = new THREE.Scene();
    this.overworldScene.environment = this.envTexture;
    this.overworldScene.environmentIntensity = 0.65;
    this.overworldCamera = new THREE.PerspectiveCamera(44, aspect, 0.5, 280);

    this.townScene = new THREE.Scene();
    this.townScene.environment = this.envTexture;
    this.townScene.environmentIntensity = 0.72;
    this.townCamera = new THREE.PerspectiveCamera(46, aspect, 0.4, 240);

    this.battleScene = new THREE.Scene();
    this.battleScene.environment = this.envTexture;
    this.battleScene.environmentIntensity = 0.82;
    this.battleCamera = new THREE.PerspectiveCamera(42, aspect, 0.5, 240);

    // === AAA POST-PROCESSING COMPOSER (UnrealBloom + ACES OutputPass) ===
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.overworldScene, this.overworldCamera);
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.26, // refined cinematic bloom
      0.4,  // crisp halo radius
      1.18  // true HDR threshold: only emissive flames, lanterns, slashes & sun bloom!
    );
    this.outputPass = new OutputPass();
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.outputPass);

    // Caches
    this.cityObjects = new Map();
    this.partyMeshes = [];
    this.pathHistory = [];
    this.battleUnitMeshes = new Map();
    this.particles = [];
    this.shockwaves = [];
    this.slashArcs = [];
    this.clouds = [];
    this.battleEmbers = [];
    this.clickRing = null;
    this.questBeacon = null;
    this.cameraShake = 0;
    this.musouZoomTimer = 0;
    this.musouFocusPos = new THREE.Vector3(0, 1.2, 0);
    this.battleBaseCamPos = new THREE.Vector3(0, 3.8, 10.6);
    this.battleLookAt = new THREE.Vector3(0, 1.55, -0.4);
    this.overworldGround = null;
    this.waterMat = null;
    this.overworldSky = null;
    this.battleSky = null;
    this.battleWaterMat = null;
    this.battleEnvGroup = null;
    this.battleActiveRing = null;

    this._initOverworld();
    this._initTownScene();
    this._initBattleScene();
    this.onResize();

    window.addEventListener('resize', () => this.onResize());
  }

  onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / h;
    const isPortrait = aspect < 0.85;
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);
    this.battleBaseCamPos.set(0, isPortrait ? 5.2 : 3.7, isPortrait ? 14.4 : 10.6);
    [this.overworldCamera, this.townCamera, this.battleCamera].forEach((cam) => {
      cam.aspect = aspect;
      cam.fov = isPortrait ? 52 : 44;
      cam.updateProjectionMatrix();
    });
  }

  // =========================================================================
  // 1. AAA OVERWORLD 3D MAP OF ANCIENT CHINA
  // =========================================================================
  _initOverworld() {
    const scene = this.overworldScene;
    this.overworldSky = createAtmosphericSkyDome('day');
    scene.add(this.overworldSky);
    scene.fog = new THREE.FogExp2(0xc4d8de, 0.0095);

    const hemi = new THREE.HemisphereLight(0xfff4dc, 0x3b593c, 0.85);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffeed0, 1.65);
    sun.position.set(24, 38, 18);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 120;
    const d = 40;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0007;
    scene.add(sun);

    const width = MAP_BOUNDS.maxX - MAP_BOUNDS.minX + 16;
    const depth = MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ + 16;
    const geo = new THREE.PlaneGeometry(width, depth, 160, 132);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = [];
    const cPlain = new THREE.Color(0x5d8d44);
    const cPlainVar = new THREE.Color(0x6c9c4e);
    const cForest = new THREE.Color(0x3f6e36);
    const cRoad = new THREE.Color(0xc2a576);
    const cMountain = new THREE.Color(0x645e56);
    const cRiverBed = new THREE.Color(0x235663);
    const cOcean = new THREE.Color(0x164257);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const t = getTerrainAt(x, z);
      let y = 0;
      let col = cPlain;

      if (t === 'water') {
        y = -1.0;
        col = cOcean;
      } else if (t === 'river') {
        y = -0.62;
        col = cRiverBed;
      } else if (t === 'road') {
        y = 0.08;
        col = cRoad;
      } else if (t === 'forest') {
        y = 0.16 + Math.sin(x * 0.6) * Math.cos(z * 0.6) * 0.08;
        col = cForest;
      } else if (t === 'mountain') {
        // Multi-octave craggy ridge elevation
        const ridge = Math.abs(Math.sin(x * 0.65) * Math.cos(z * 0.65)) + Math.abs(Math.sin(x * 1.4 + z * 1.1)) * 0.35;
        y = 0.9 + ridge * 1.15;
        col = cMountain;
      } else {
        y = 0.1 + Math.sin(x * 0.4 + z * 0.3) * 0.08;
        col = ((Math.floor(x) + Math.floor(z)) & 1) ? cPlain : cPlainVar;
      }

      pos.setY(i, y);
      colors.push(col.r, col.g, col.b);
    }

    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const terrainBump = getTerrainDetailTexture(22);
    const terrain = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        bumpMap: terrainBump,
        bumpScale: 0.09,
        roughness: 0.9,
        metalness: 0.02,
      })
    );
    terrain.receiveShadow = true;
    scene.add(terrain);
    this.overworldGround = terrain;

    // === GLSL SHIMMERING REFLECTIVE WATER (Yellow River, Yangtze, Sea) ===
    const waterGeo = new THREE.PlaneGeometry(width + 30, depth + 30, 48, 48);
    waterGeo.rotateX(-Math.PI / 2);
    this.waterMat = createAnimatedWaterMaterial(0x164a63, 0x2f8dab, 0xfff0cc);
    const waterMesh = new THREE.Mesh(waterGeo, this.waterMat);
    waterMesh.position.y = -0.22;
    scene.add(waterMesh);

    // Drifting High-Altitude Translucent Clouds over Ancient China
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xfff9ee,
      roughness: 1,
      transparent: true,
      opacity: 0.48,
    });
    for (let i = 0; i < 14; i++) {
      const cg = new THREE.Group();
      for (let j = 0; j < 3; j++) {
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8 + (j % 2) * 0.7, 1), cloudMat);
        puff.scale.set(1.5, 0.45, 1.0);
        puff.position.set((j - 1) * 1.8, (j % 2) * 0.25, (j % 2 - 0.5) * 0.6);
        cg.add(puff);
      }
      cg.position.set((Math.random() - 0.5) * 62, 10.5 + Math.random() * 2.5, (Math.random() - 0.5) * 48);
      scene.add(cg);
      this.clouds.push({ group: cg, speed: 0.28 + Math.random() * 0.3 });
    }

    this._populateOverworldProps();
    this._buildLocations();

    // Golden Quest Target Beacon (Blooms softly!)
    const beaconGroup = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 1.0, 8.2, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffd54f,
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    beam.position.y = 4.1;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.15, 1.5, 28),
      new THREE.MeshBasicMaterial({ color: 0xffe46b, transparent: true, opacity: 0.92, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.2;
    beaconGroup.add(beam, ring);
    scene.add(beaconGroup);
    this.questBeacon = beaconGroup;

    this.clickRing = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.48, 24),
      new THREE.MeshBasicMaterial({ color: 0xfff08a, transparent: true, opacity: 0, side: THREE.DoubleSide })
    );
    this.clickRing.rotation.x = -Math.PI / 2;
    this.clickRing.position.y = 0.18;
    scene.add(this.clickRing);
  }

  _populateOverworldProps() {
    const scene = this.overworldScene;
    const treePositions = [];
    const mountainPositions = [];

    for (let x = MAP_BOUNDS.minX + 1; x <= MAP_BOUNDS.maxX - 1; x += 1.65) {
      for (let z = MAP_BOUNDS.minZ + 1; z <= MAP_BOUNDS.maxZ - 1; z += 1.65) {
        const jx = x + Math.sin(x * 12.98 + z * 78.23) * 0.45;
        const jz = z + Math.cos(x * 39.42 + z * 11.17) * 0.45;
        const t = getTerrainAt(jx, jz);
        if (t === 'forest') {
          treePositions.push({ x: jx, z: jz, s: 0.8 + Math.abs(Math.sin(jx + jz)) * 0.55 });
        } else if (t === 'mountain') {
          mountainPositions.push({ x: jx, z: jz, s: 1.0 + Math.abs(Math.cos(jx * 1.3 - jz)) * 1.15 });
        }
      }
    }

    const dummy = new THREE.Object3D();
    if (treePositions.length > 0) {
      const trunks = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.08, 0.12, 0.48, 6),
        new THREE.MeshStandardMaterial({ color: 0x52341c, roughness: 0.9 }),
        treePositions.length
      );
      const canopyLow = new THREE.InstancedMesh(
        new THREE.ConeGeometry(0.48, 0.88, 7),
        new THREE.MeshStandardMaterial({ color: 0x265c2e, roughness: 0.82, flatShading: true }),
        treePositions.length
      );
      const canopyTop = new THREE.InstancedMesh(
        new THREE.ConeGeometry(0.34, 0.72, 7),
        new THREE.MeshStandardMaterial({ color: 0x35783d, roughness: 0.78, flatShading: true }),
        treePositions.length
      );
      canopyLow.castShadow = true;

      treePositions.forEach((p, idx) => {
        dummy.position.set(p.x, 0.32, p.z);
        dummy.scale.setScalar(p.s);
        dummy.rotation.y = p.x * 1.7;
        dummy.updateMatrix();
        trunks.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(p.x, 0.32 + 0.42 * p.s, p.z);
        dummy.updateMatrix();
        canopyLow.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(p.x, 0.32 + 0.84 * p.s, p.z);
        dummy.updateMatrix();
        canopyTop.setMatrixAt(idx, dummy.matrix);
      });
      scene.add(trunks, canopyLow, canopyTop);
    }

    if (mountainPositions.length > 0) {
      const peakGeo = new THREE.ConeGeometry(1.22, 2.55, 6);
      const peakMat = new THREE.MeshStandardMaterial({ color: 0x5d5a54, roughness: 0.92, flatShading: true });
      const snowGeo = new THREE.ConeGeometry(0.45, 0.78, 6);
      const snowMat = new THREE.MeshStandardMaterial({ color: 0xeae5db, roughness: 0.72, flatShading: true });

      const peaks = new THREE.InstancedMesh(peakGeo, peakMat, mountainPositions.length);
      const caps = new THREE.InstancedMesh(snowGeo, snowMat, mountainPositions.length);
      peaks.castShadow = true;
      peaks.receiveShadow = true;

      mountainPositions.forEach((p, idx) => {
        dummy.position.set(p.x, 0.95 + 0.38 * p.s, p.z);
        dummy.scale.set(p.s * 0.98, p.s * 1.12, p.s * 0.98);
        dummy.rotation.y = (p.x + p.z) * 0.8;
        dummy.updateMatrix();
        peaks.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(p.x, 0.95 + 0.38 * p.s + 0.98 * p.s, p.z);
        dummy.scale.set(p.s * 0.88, p.s * 0.95, p.s * 0.88);
        dummy.updateMatrix();
        caps.setMatrixAt(idx, dummy.matrix);
      });
      scene.add(peaks, caps);
    }
  }

  _buildLocations() {
    const scene = this.overworldScene;
    const brickTex = getBrickWallTextures(2, 1);
    const roofTex = getRoofTileTextures(2, 2);

    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xbcb3a3,
      map: brickTex.map,
      bumpMap: brickTex.bumpMap,
      bumpScale: 0.04,
      roughness: 0.82,
    });
    const roofCrimson = new THREE.MeshStandardMaterial({
      color: 0x8f2822,
      map: roofTex.map,
      bumpMap: roofTex.bumpMap,
      bumpScale: 0.05,
      roughness: 0.35,
      metalness: 0.2,
    });
    const roofGold = new THREE.MeshStandardMaterial({
      color: 0xd9a12b,
      map: roofTex.map,
      bumpMap: roofTex.bumpMap,
      bumpScale: 0.05,
      roughness: 0.25,
      metalness: 0.45,
    });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6bc55, roughness: 0.22, metalness: 0.85 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x422518, roughness: 0.75 });
    const thatchMat = new THREE.MeshStandardMaterial({ color: 0xb89c62, roughness: 0.95 });
    const silkTex = getSilkBrocadeTextures();

    for (const loc of LOCATIONS) {
      const group = new THREE.Group();
      group.position.set(loc.x, 0.1, loc.z);
      const ownerInfo = FACTION_COLORS[loc.initialOwner] || FACTION_COLORS.neutral;

      if (loc.type === 'shrine') {
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.68, 1.2), darkWoodMat);
        base.position.y = 0.34;
        const roof = createCurvedChineseRoof(2.2, 1.9, 0.85, thatchMat, darkWoodMat, darkWoodMat);
        roof.position.y = 0.68;
        group.add(base, roof);
      } else if (loc.type === 'pass') {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 0.85), wallMat);
        wall.position.y = 0.45;
        const gate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.62, 0.9), new THREE.MeshStandardMaterial({ color: 0x211814 }));
        gate.position.y = 0.31;
        const towerL = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.4, 0.75), wallMat);
        towerL.position.set(-0.95, 0.7, 0);
        const towerR = towerL.clone();
        towerR.position.x = 0.95;
        const roofL = createCurvedChineseRoof(1.15, 1.15, 0.55, roofCrimson, goldMat, darkWoodMat);
        roofL.position.set(-0.95, 1.4, 0);
        const roofR = createCurvedChineseRoof(1.15, 1.15, 0.55, roofCrimson, goldMat, darkWoodMat);
        roofR.position.set(0.95, 1.4, 0);
        group.add(wall, gate, towerL, towerR, roofL, roofR);
      } else {
        const isCap = loc.type === 'capital';
        const s = isCap ? 1.28 : 1.02;
        const baseWall = new THREE.Mesh(new THREE.BoxGeometry(2.2 * s, 0.82, 1.95 * s), wallMat);
        baseWall.position.y = 0.41;
        baseWall.castShadow = true;
        const gate = new THREE.Mesh(new THREE.BoxGeometry(0.58 * s, 0.56, 2.0 * s), new THREE.MeshStandardMaterial({ color: 0x201713 }));
        gate.position.y = 0.28;
        const keep = new THREE.Mesh(
          new THREE.BoxGeometry(1.22 * s, 0.92 * s, 1.12 * s),
          new THREE.MeshStandardMaterial({ color: 0xe3d8c5, roughness: 0.75 })
        );
        keep.position.y = 0.82 + 0.44 * s;
        keep.castShadow = true;

        const roof = createCurvedChineseRoof(1.85 * s, 1.65 * s, 0.88 * s, isCap ? roofGold : roofCrimson, goldMat, darkWoodMat);
        roof.position.y = 0.82 + 0.9 * s;
        group.add(baseWall, gate, keep, roof);
      }

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.45, 6), darkWoodMat);
      pole.position.set(1.18, 1.22, 0.65);
      const flagMat = new THREE.MeshStandardMaterial({
        color: ownerInfo.num,
        map: silkTex.map,
        emissive: ownerInfo.num,
        emissiveIntensity: 0.35,
        side: THREE.DoubleSide,
      });
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.56), flagMat);
      flag.position.set(1.64, 2.12, 0.65);
      group.add(pole, flag);

      const label = createCityLabelSprite(loc.name, ownerInfo.hex);
      label.position.set(0, 3.25, 0);
      group.add(label);

      scene.add(group);
      this.cityObjects.set(loc.id, { group, flag, flagMat, label, loc });
    }
  }

  updateCityOwner(locationId, ownerKey) {
    const entry = this.cityObjects.get(locationId);
    if (!entry) return;
    const info = FACTION_COLORS[ownerKey] || FACTION_COLORS.neutral;
    entry.flagMat.color.setHex(info.num);
    entry.flagMat.emissive.setHex(info.num);

    entry.group.remove(entry.label);
    entry.label.material.map.dispose();
    entry.label.material.dispose();
    const newLabel = createCityLabelSprite(entry.loc.name, info.hex);
    newLabel.position.set(0, 3.25, 0);
    entry.group.add(newLabel);
    entry.label = newLabel;
  }

  setQuestTarget(locationId) {
    const entry = this.cityObjects.get(locationId);
    if (!entry || !this.questBeacon) return;
    this.questBeacon.visible = true;
    this.questBeacon.position.set(entry.loc.x, 0.1, entry.loc.z);
  }

  hideQuestTarget() {
    if (this.questBeacon) this.questBeacon.visible = false;
  }

  syncOverworldParty(activeGenerals, playerPos) {
    for (const m of this.partyMeshes) {
      this.overworldScene.remove(m);
    }
    this.partyMeshes = [];

    activeGenerals.forEach((g, idx) => {
      const mesh = createHeroicGeneralMesh(g.appearance, g.weaponType, { id: g.id, scale: 0.72 });
      mesh.position.set(playerPos.x, 0.12, playerPos.z + idx * 0.95);
      this.overworldScene.add(mesh);
      this.partyMeshes.push(mesh);
    });

    this.pathHistory = [];
    for (let i = 0; i < 80; i++) {
      this.pathHistory.push({ x: playerPos.x, z: playerPos.z + i * 0.08, rotY: 0 });
    }
  }

  updateOverworldPartyTransform(playerPos, isMoving, facingAngle) {
    if (this.partyMeshes.length === 0) return;

    const head = this.pathHistory[0];
    if (!head || Math.hypot(playerPos.x - head.x, playerPos.z - head.z) > 0.12) {
      this.pathHistory.unshift({ x: playerPos.x, z: playerPos.z, rotY: facingAngle });
      if (this.pathHistory.length > 90) this.pathHistory.pop();
    }

    const t = this.clock.getElapsedTime();

    this.partyMeshes.forEach((mesh, idx) => {
      const histIdx = Math.min(idx * 8, this.pathHistory.length - 1);
      const pt = this.pathHistory[histIdx] || { x: playerPos.x, z: playerPos.z, rotY: facingAngle };
      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, pt.x, 0.35);
      mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, pt.z, 0.35);
      mesh.rotation.y = pt.rotY;

      const stride = isMoving ? Math.sin(t * 11 + idx * 1.1) : 0;
      mesh.position.y = 0.12 + (isMoving ? Math.abs(stride) * 0.11 : 0);

      if (mesh.userData.leftLeg && mesh.userData.rightLeg) {
        mesh.userData.leftLeg.rotation.x = stride * 0.55;
        mesh.userData.rightLeg.rotation.x = -stride * 0.55;
      }
      animateHeroCloth(mesh, t, isMoving ? 0.95 : 0.2);
    });

    const targetCamX = playerPos.x;
    const targetCamY = 12.2;
    const targetCamZ = playerPos.z + 11.8;
    this.overworldCamera.position.x = THREE.MathUtils.lerp(this.overworldCamera.position.x, targetCamX, 0.12);
    this.overworldCamera.position.y = THREE.MathUtils.lerp(this.overworldCamera.position.y, targetCamY, 0.12);
    this.overworldCamera.position.z = THREE.MathUtils.lerp(this.overworldCamera.position.z, targetCamZ, 0.12);
    this.overworldCamera.lookAt(
      THREE.MathUtils.lerp(this.overworldCamera.position.x, playerPos.x, 0.5),
      0.5,
      playerPos.z - 0.6
    );
  }

  snapOverworldCamera(playerPos) {
    this.overworldCamera.position.set(playerPos.x, 12.2, playerPos.z + 11.8);
    this.overworldCamera.lookAt(playerPos.x, 0.5, playerPos.z - 0.6);
  }

  showClickIndicator(x, z) {
    if (!this.clickRing) return;
    this.clickRing.position.set(x, 0.2, z);
    this.clickRing.scale.setScalar(0.6);
    this.clickRing.material.opacity = 0.95;
  }

  raycastOverworld(clientX, clientY) {
    if (this.mode !== 'overworld' || !this.overworldGround) return null;
    const rect = this.canvas.getBoundingClientRect();
    this.mouseNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.mouseNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.mouseNDC, this.overworldCamera);
    const hits = this.raycaster.intersectObject(this.overworldGround);
    return hits.length > 0 ? { x: hits[0].point.x, z: hits[0].point.z } : null;
  }

  // =========================================================================
  // 2. AAA EXPLORABLE 3D ANCIENT CHINESE TOWN
  // =========================================================================
  _initTownScene() {
    const scene = this.townScene;
    const hemi = new THREE.HemisphereLight(0xfff2d8, 0x453d34, 0.92);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffe7bd, 1.72);
    sun.position.set(18, 30, 16);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    const d = 26;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0006;
    scene.add(sun);

    this.townBuilder = new Town3DBuilder(scene);
  }

  enterTown(loc, state) {
    this.mode = 'town';
    this.townBuilder.buildTown(loc, state);
    this.townCamera.position.set(0, 8.2, 19.8);
    this.townCamera.lookAt(0, 1.45, 9.2);
    this.onResize();
  }

  exitTown() {
    this.mode = 'overworld';
  }

  raycastTown(clientX, clientY) {
    if (this.mode !== 'town') return null;
    const rect = this.canvas.getBoundingClientRect();
    this.mouseNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.mouseNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.mouseNDC, this.townCamera);
    const pt = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.groundPlane, pt)) {
      return { x: pt.x, z: pt.z };
    }
    return null;
  }

  // =========================================================================
  // 3. AAA CINEMATIC 3D BATTLE ARENAS (Red Cliffs, Imperial Palace, Passes)
  // =========================================================================
  _initBattleScene() {
    const scene = this.battleScene;
    scene.fog = new THREE.FogExp2(0x3a4854, 0.018);

    this.battleHemi = new THREE.HemisphereLight(0xffeec8, 0x2c2930, 0.95);
    scene.add(this.battleHemi);

    this.battleSun = new THREE.DirectionalLight(0xffebd0, 1.85);
    this.battleSun.position.set(10, 18, 12);
    this.battleSun.castShadow = true;
    this.battleSun.shadow.mapSize.width = 2048;
    this.battleSun.shadow.mapSize.height = 2048;
    this.battleSun.shadow.bias = -0.0006;
    scene.add(this.battleSun);

    // Dramatic AAA Rim Backlight for heroic armor silhouette gleam!
    this.battleRim = new THREE.DirectionalLight(0x9bc7ff, 1.05);
    this.battleRim.position.set(-10, 10, -12);
    scene.add(this.battleRim);

    this.battleEnvGroup = new THREE.Group();
    scene.add(this.battleEnvGroup);

    this.battleActiveRing = new THREE.Mesh(
      new THREE.RingGeometry(0.68, 0.88, 32),
      new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.95, side: THREE.DoubleSide })
    );
    this.battleActiveRing.rotation.x = -Math.PI / 2;
    this.battleActiveRing.position.y = 0.06;
    this.battleActiveRing.visible = false;
    scene.add(this.battleActiveRing);
  }

  setupBattleArena(envType, playerUnits, enemyUnits) {
    this.mode = 'battle';
    const scene = this.battleScene;

    while (this.battleEnvGroup.children.length > 0) {
      this.battleEnvGroup.remove(this.battleEnvGroup.children[0]);
    }
    for (const entry of this.battleUnitMeshes.values()) {
      scene.remove(entry.mesh);
    }
    this.battleUnitMeshes.clear();
    this.battleEmbers = [];
    this.battleWaterMat = null;
    this.musouZoomTimer = 0;

    // Atmospheric Sky Dome per Battlefield
    const skyPreset = envType === 'chibi' ? 'chibi' : envType === 'palace' ? 'palace' : envType === 'pass' ? 'pass' : 'day';
    this.battleSky = createAtmosphericSkyDome(skyPreset);
    this.battleEnvGroup.add(this.battleSky);

    const flagTex = getFlagstoneTextures(7, 5);
    const brickTex = getBrickWallTextures(8, 2);
    const roofTex = getRoofTileTextures(5, 2);
    const terrainBump = getTerrainDetailTexture(12);
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xebc25c, roughness: 0.22, metalness: 0.9 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x422518, roughness: 0.72 });

    // Mood Lighting & Fog
    if (envType === 'chibi') {
      scene.fog = new THREE.FogExp2(0x3b1811, 0.018);
      this.battleSun.color.setHex(0xff9c54);
      this.battleRim.color.setHex(0xff6b26);
    } else if (envType === 'palace') {
      scene.fog = new THREE.FogExp2(0x3b2626, 0.015);
      this.battleSun.color.setHex(0xffdfa8);
      this.battleRim.color.setHex(0xfacc15);
    } else {
      scene.fog = new THREE.FogExp2(0x9fb5be, 0.013);
      this.battleSun.color.setHex(0xffeed0);
      this.battleRim.color.setHex(0x93c5fd);
    }

    // Battlefield Ground & Iconic Architecture
    if (envType === 'chibi') {
      // Burning Chained Warships on GLSL Animated Yangtze Waves!
      this.battleWaterMat = createAnimatedWaterMaterial(0x0c1e2e, 0x264454, 0xff8c38);
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(110, 90, 48, 48), this.battleWaterMat);
      sea.rotation.x = -Math.PI / 2;
      sea.position.y = -0.35;
      this.battleEnvGroup.add(sea);

      // Detailed Wooden Warship Deck with Planks & Gunwales
      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(17.5, 0.55, 11.5),
        new THREE.MeshStandardMaterial({ color: 0x5c3920, bumpMap: terrainBump, bumpScale: 0.05, roughness: 0.8 })
      );
      deck.position.y = -0.22;
      deck.receiveShadow = true;
      this.battleEnvGroup.add(deck);

      // Towering Mast & Burning Sails + 4 Blazing Fire Braziers
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 9.5, 10), darkWoodMat);
      mast.position.set(0, 4.5, -5.8);
      const sail = new THREE.Mesh(
        new THREE.PlaneGeometry(5.5, 4.6),
        new THREE.MeshStandardMaterial({ color: 0xd9c7a3, emissive: 0xff5a1f, emissiveIntensity: 0.45, side: THREE.DoubleSide })
      );
      sail.position.set(0, 5.4, -5.5);
      this.battleEnvGroup.add(mast, sail);

      const fireLight = new THREE.PointLight(0xff7426, 4.5, 28);
      fireLight.position.set(0, 4.5, -4);
      this.battleEnvGroup.add(fireLight);

      for (const [bx, bz] of [[-7.2, -4.6], [7.2, -4.6], [-7.2, 4.2], [7.2, 4.2]]) {
        const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.28, 0.85, 8), new THREE.MeshStandardMaterial({ color: 0x2b2421, metalness: 0.6 }));
        brazier.position.set(bx, 0.42, bz);
        const flame = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.45, 7), new THREE.MeshBasicMaterial({ color: 0xff8c24 }));
        flame.position.set(bx, 1.4, bz);
        this.battleEnvGroup.add(brazier, flame);
      }

      // Rising glowing embers across Red Cliffs!
      const emberMat = new THREE.MeshBasicMaterial({ color: 0xff9b38 });
      for (let i = 0; i < 45; i++) {
        const em = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), emberMat);
        em.position.set((Math.random() - 0.5) * 20, Math.random() * 6, (Math.random() - 0.5) * 14);
        this.battleEnvGroup.add(em);
        this.battleEmbers.push({ mesh: em, vy: 1.0 + Math.random() * 1.4, phase: Math.random() * 6 });
      }
    } else if (envType === 'palace') {
      // Grand Han Imperial Marble Courtyard & Crimson Palace Hall
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(42, 32),
        new THREE.MeshStandardMaterial({
          color: 0xd8cfc0,
          map: flagTex.map,
          bumpMap: flagTex.bumpMap,
          bumpScale: 0.04,
          roughnessMap: flagTex.roughnessMap,
          roughness: 0.5,
        })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      this.battleEnvGroup.add(floor);

      const hallWall = new THREE.Mesh(
        new THREE.BoxGeometry(26, 5.4, 2.2),
        new THREE.MeshStandardMaterial({ color: 0x8c231c, roughness: 0.55 })
      );
      hallWall.position.set(0, 2.7, -9.2);
      const palRoof = createCurvedChineseRoof(29, 5.8, 3.2, new THREE.MeshStandardMaterial({
        color: 0xe3a832, map: roofTex.map, bumpMap: roofTex.bumpMap, bumpScale: 0.06, roughness: 0.22, metalness: 0.5,
      }), goldMat, darkWoodMat);
      palRoof.position.set(0, 5.45, -9.2);
      this.battleEnvGroup.add(hallWall, palRoof);

      // Golden imperial fire braziers
      [-6.5, 6.5].forEach((bx) => {
        const br = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.35, 1.0, 10), goldMat);
        br.position.set(bx, 0.5, -6.5);
        const fl = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.15, 7), new THREE.MeshBasicMaterial({ color: 0xff9e2c }));
        fl.position.set(bx, 1.45, -6.5);
        this.battleEnvGroup.add(br, fl);
      });
    } else {
      // AAA Mottled PBR Earth & Grass Battlefield (Total War / Dynasty Warriors style)
      const bfTex = getBattlefieldGroundTextures(envType);
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(70, 56),
        new THREE.MeshStandardMaterial({
          map: bfTex.map,
          bumpMap: bfTex.bumpMap,
          bumpScale: 0.12,
          roughness: 0.88,
        })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      this.battleEnvGroup.add(floor);

      // Distant Misty Three Kingdoms Mountain Range behind the Battlefield
      const mtnMat = new THREE.MeshStandardMaterial({ color: 0x4f616b, roughness: 0.96, flatShading: true });
      for (let i = -3; i <= 3; i++) {
        const mh = 11 + Math.abs(Math.sin(i * 1.7)) * 10;
        const mtn = new THREE.Mesh(new THREE.ConeGeometry(8.5 + (i % 2) * 3, mh, 6), mtnMat);
        mtn.position.set(i * 9.2, mh * 0.44 - 1.5, -24 - Math.abs(i) * 2.5);
        mtn.rotation.y = i * 0.9;
        this.battleEnvGroup.add(mtn);
      }

      // Scattered Craggy Boulders & Wooden War Barricades (拒馬) framing the combat arena
      const rockMat = new THREE.MeshStandardMaterial({ color: 0x6b665d, roughness: 0.92, flatShading: true });
      [[-8.5, -5.5], [8.5, -5.8], [-9.2, 3.6], [9.0, 3.8]].forEach(([rx, rz], idx) => {
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8 + (idx % 2) * 0.45, 0), rockMat);
        rock.scale.set(1.3, 0.72, 1.0);
        rock.position.set(rx, 0.35, rz);
        rock.rotation.y = idx * 1.4;
        rock.castShadow = true;
        this.battleEnvGroup.add(rock);
      });

      // Flanking War Banners (軍旗) behind each army!
      const silkTex = getSilkBrocadeTextures();
      [[-6.8, -4.5, 0xc97b1c], [-7.6, 3.2, 0xb83327], [6.8, -4.5, 0x2a7d4a], [7.6, 3.2, 0x2a7d4a]].forEach(([bx, bz, col]) => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 4.2, 6), darkWoodMat);
        pole.position.set(bx, 2.1, bz);
        const flag = new THREE.Mesh(
          new THREE.PlaneGeometry(1.15, 1.85),
          new THREE.MeshStandardMaterial({ color: col, map: silkTex.map, side: THREE.DoubleSide, roughness: 0.55 })
        );
        flag.position.set(bx + (bx < 0 ? 0.58 : -0.58), 3.1, bz);
        this.battleEnvGroup.add(pole, flag);
      });

      if (envType === 'pass' || envType === 'city') {
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x8e867a, map: brickTex.map, bumpMap: brickTex.bumpMap, bumpScale: 0.06, roughness: 0.84 });
        const wall = new THREE.Mesh(new THREE.BoxGeometry(30, 5.2, 2.2), wallMat);
        wall.position.set(0, 2.6, -10.0);
        const gateRoof = createCurvedChineseRoof(12.2, 4.6, 2.3, new THREE.MeshStandardMaterial({
          color: 0x6e2720, map: roofTex.map, bumpMap: roofTex.bumpMap, bumpScale: 0.06, roughness: 0.38,
        }), goldMat, darkWoodMat);
        gateRoof.position.set(0, 5.25, -10.0);
        this.battleEnvGroup.add(wall, gateRoof);
      } else {
        // Organic Varied Pine Clusters + Wooden Chevaux-de-Frise Barricades
        const pineDark = new THREE.MeshStandardMaterial({ color: 0x24522a, roughness: 0.85, flatShading: true });
        const pineMid = new THREE.MeshStandardMaterial({ color: 0x336b38, roughness: 0.8, flatShading: true });
        const treeSpots = [[-13, -9.5, 1.2], [-9.2, -11.2, 1.45], [-4.5, -10.4, 1.1], [4.8, -10.8, 1.35], [9.5, -9.8, 1.25], [13.2, -11.0, 1.4]];
        treeSpots.forEach(([tx, tz, ts]) => {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * ts, 0.25 * ts, 1.5 * ts, 6), darkWoodMat);
          trunk.position.set(tx, 0.75 * ts, tz);
          const c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15 * ts, 1), pineDark);
          c1.position.set(tx, 2.2 * ts, tz);
          const c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.88 * ts, 1), pineMid);
          c2.position.set(tx + 0.45 * ts, 2.75 * ts, tz + 0.25);
          this.battleEnvGroup.add(trunk, c1, c2);
        });
      }
    }

    // Heroic AAA Lineup — Player Side (Right)
    const pCount = playerUnits.length;
    playerUnits.forEach((u, idx) => {
      const zSpread = (idx - (pCount - 1) / 2) * 1.9;
      const xPos = 3.8 + (idx % 2) * 0.65;
      const mesh = createHeroicGeneralMesh(u.appearance, u.weaponType, { id: u.id, scale: 1.08 });
      mesh.position.set(xPos, 0, zSpread);
      mesh.rotation.y = -Math.PI / 2;
      scene.add(mesh);
      this.battleUnitMeshes.set(u.uid, {
        mesh,
        homePos: new THREE.Vector3(xPos, 0, zSpread),
        side: 'player',
        anim: null,
      });
    });

    // Enemy Side (Left)
    const eCount = enemyUnits.length;
    enemyUnits.forEach((u, idx) => {
      const zSpread = (idx - (eCount - 1) / 2) * 2.0;
      const xPos = -3.8 - (idx % 2) * 0.65;
      const mesh = createHeroicGeneralMesh(u.appearance, u.weaponType, {
        id: u.id,
        scale: 1.08,
        isBoss: !!u.isBoss,
      });
      mesh.position.set(xPos, 0, zSpread);
      mesh.rotation.y = Math.PI / 2;
      scene.add(mesh);
      this.battleUnitMeshes.set(u.uid, {
        mesh,
        homePos: new THREE.Vector3(xPos, 0, zSpread),
        side: 'enemy',
        anim: null,
      });
    });

    this.onResize();
    this.battleCamera.position.copy(this.battleBaseCamPos);
    this.battleCamera.lookAt(this.battleLookAt);
  }

  returnToOverworld() {
    this.mode = 'overworld';
    this.battleActiveRing.visible = false;
  }

  highlightBattleUnit(uid) {
    const entry = this.battleUnitMeshes.get(uid);
    if (!entry) {
      this.battleActiveRing.visible = false;
      return;
    }
    this.battleActiveRing.visible = true;
    this.battleActiveRing.position.set(entry.homePos.x, 0.06, entry.homePos.z);
    this.battleActiveRing.material.color.setHex(entry.side === 'player' ? 0x4ade80 : 0xf87171);
  }

  playAttackAnim(attackerUid, targetUid) {
    const atk = this.battleUnitMeshes.get(attackerUid);
    const tgt = this.battleUnitMeshes.get(targetUid);
    if (!atk || !tgt) return;

    const targetPos = tgt.homePos.clone();
    const dir = new THREE.Vector3().subVectors(atk.homePos, targetPos).normalize();
    const strikePos = targetPos.add(dir.multiplyScalar(1.45));

    atk.anim = { type: 'lunge', elapsed: 0, duration: 0.48, strikePos };
    this.spawnSlashArc(tgt.homePos.clone().add(new THREE.Vector3(0, 1.15, 0)), atk.side === 'player' ? 0xffdf78 : 0xff6b52);
    this.triggerShake(0.2);
  }

  spawnSlashArc(pos, colorHex = 0xffe478) {
    const arc = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 1.35, 24, 1, -Math.PI * 0.45, Math.PI * 0.9),
      new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
      })
    );
    arc.position.copy(pos);
    arc.rotation.set(Math.random() * 0.8 - 0.4, Math.random() * 0.8, Math.random() * Math.PI);
    this.battleScene.add(arc);
    this.slashArcs.push({ mesh: arc, life: 0, maxLife: 0.34 });
  }

  playMusouAnim(attackerUid, vfxType = 'slash_gold') {
    const atk = this.battleUnitMeshes.get(attackerUid);
    if (!atk) return;

    atk.anim = {
      type: 'musou',
      elapsed: 0,
      duration: 0.88,
      strikePos: new THREE.Vector3(0, 0, atk.homePos.z * 0.4),
    };
    this.musouFocusPos.copy(atk.homePos).add(new THREE.Vector3(0, 1.35, 0));
    this.musouZoomTimer = 0.88;
    this.triggerShake(0.45);
    const col = vfxType === 'musou_jade' ? 0x34f0a8 : vfxType === 'musou_silver' ? 0x93d5ff : 0xffd54f;
    this.spawnShockwave(atk.homePos.clone(), col);
    this.spawnSlashArc(atk.homePos.clone().add(new THREE.Vector3(0, 1.2, 0)), col);
    this.spawnVFX(vfxType, atk.homePos.clone().add(new THREE.Vector3(0, 1.15, 0)));
  }

  spawnShockwave(origin, colorHex = 0xffd54f) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.98, 36),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(origin.x, 0.25, origin.z);
    this.battleScene.add(ring);
    this.shockwaves.push({ mesh: ring, life: 0, maxLife: 0.68 });
  }

  playHitAnim(targetUid, vfxType = 'slash') {
    const tgt = this.battleUnitMeshes.get(targetUid);
    if (!tgt) return;
    tgt.anim = { type: 'hurt', elapsed: 0, duration: 0.36 };
    this.spawnVFX(vfxType, tgt.homePos.clone().add(new THREE.Vector3(0, 1.05, 0)));
    if (vfxType === 'fire' || vfxType === 'thunder' || vfxType === 'stone' || vfxType.startsWith('musou') || vfxType === 'slash_gold') {
      this.triggerShake(0.35);
    }
  }

  markUnitDefeated(uid, defeated) {
    const entry = this.battleUnitMeshes.get(uid);
    if (!entry) return;
    if (defeated) {
      entry.mesh.rotation.z = entry.side === 'player' ? -Math.PI / 2.2 : Math.PI / 2.2;
      entry.mesh.position.y = -0.15;
    } else {
      entry.mesh.rotation.z = 0;
      entry.mesh.position.y = 0;
    }
  }

  triggerShake(amount = 0.25) {
    this.cameraShake = Math.max(this.cameraShake, amount);
  }

  spawnVFX(type, origin) {
    const colorMap = {
      fire: [0xff6b24, 0xffa62b, 0xfff066],
      water: [0x14b8ff, 0x67d8ff, 0xe8f9ff],
      thunder: [0xfff48a, 0x70b5ff, 0xffffff],
      stone: [0x78716c, 0xa8a29e, 0x57534e],
      heal: [0x4ade80, 0x86efac, 0xfef08a],
      buff: [0xffb72b, 0xffe46b, 0xffffff],
      mind: [0xb36bff, 0xe2b8ff, 0x7a7dff],
      slash: [0xffffff, 0xffe670, 0xff8a24],
      slash_gold: [0xffd54f, 0xfff59d, 0xff8c00],
      musou_jade: [0x34f0a8, 0x10d68c, 0xfff59d],
      musou_silver: [0xe8f7ff, 0x70c2ff, 0xffffff],
    };
    const palette = colorMap[type] || colorMap.slash;
    const count = type === 'slash' ? 18 : 32;

    for (let i = 0; i < count; i++) {
      const col = palette[i % palette.length];
      const size = type === 'stone' ? 0.24 : type === 'fire' ? 0.22 : 0.17;
      const geo = type === 'stone' ? new THREE.DodecahedronGeometry(size) : new THREE.OctahedronGeometry(size, 0);
      const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 1 });
      const p = new THREE.Mesh(geo, mat);

      p.position.copy(origin);
      if (type === 'thunder') {
        p.position.y += Math.random() * 4.4;
        p.position.x += (Math.random() - 0.5) * 0.8;
        p.position.z += (Math.random() - 0.5) * 0.8;
      } else if (type === 'stone') {
        p.position.y += 2.8 + Math.random() * 1.5;
        p.position.x += (Math.random() - 0.5) * 1.3;
        p.position.z += (Math.random() - 0.5) * 1.3;
      }

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 5.4,
        type === 'stone' ? -6.5 : type === 'heal' ? 2.6 + Math.random() * 2.4 : 1.6 + Math.random() * 4.4,
        (Math.random() - 0.5) * 5.4
      );

      this.battleScene.add(p);
      this.particles.push({
        mesh: p,
        vel,
        life: 0,
        maxLife: 0.6 + Math.random() * 0.35,
        gravity: type === 'heal' || type === 'buff' ? -1.5 : 6.2,
      });
    }
  }

  projectBattleUnit(uid) {
    const entry = this.battleUnitMeshes.get(uid);
    if (!entry) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = entry.homePos.clone().add(new THREE.Vector3(0, 2.35, 0));
    pos.project(this.battleCamera);
    return {
      x: (pos.x * 0.5 + 0.5) * window.innerWidth,
      y: (-pos.y * 0.5 + 0.5) * window.innerHeight,
    };
  }

  // =========================================================================
  // FRAME UPDATE & AAA POST-PROCESSED RENDER
  // =========================================================================
  render(townMoveState = null) {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.getElapsedTime();

    if (this.mode === 'overworld') {
      if (this.overworldSky?.material?.uniforms?.uTime) {
        this.overworldSky.material.uniforms.uTime.value = elapsed;
      }
      if (this.waterMat?.uniforms?.uTime) {
        this.waterMat.uniforms.uTime.value = elapsed;
      }
      for (const { flag } of this.cityObjects.values()) {
        flag.rotation.y = Math.sin(elapsed * 3.5 + flag.position.x) * 0.22;
      }
      for (const c of this.clouds) {
        c.group.position.x += dt * c.speed;
        if (c.group.position.x > 36) c.group.position.x = -36;
      }
      if (this.questBeacon && this.questBeacon.visible) {
        this.questBeacon.rotation.y = elapsed * 1.2;
        const pulse = 1 + Math.sin(elapsed * 3.5) * 0.14;
        this.questBeacon.children[1].scale.setScalar(pulse);
      }
      if (this.clickRing && this.clickRing.material.opacity > 0.01) {
        this.clickRing.scale.addScalar(dt * 2.2);
        this.clickRing.material.opacity = Math.max(0, this.clickRing.material.opacity - dt * 1.8);
      }
      this.renderPass.scene = this.overworldScene;
      this.renderPass.camera = this.overworldCamera;
    } else if (this.mode === 'town') {
      const moving = townMoveState ? townMoveState.moving : false;
      const angle = townMoveState ? townMoveState.angle : Math.PI;
      this.townBuilder.update(dt, elapsed, moving, angle, this.townCamera);
      this.renderPass.scene = this.townScene;
      this.renderPass.camera = this.townCamera;
    } else {
      if (this.battleSky?.material?.uniforms?.uTime) {
        this.battleSky.material.uniforms.uTime.value = elapsed;
      }
      if (this.battleWaterMat?.uniforms?.uTime) {
        this.battleWaterMat.uniforms.uTime.value = elapsed;
      }
      for (const em of this.battleEmbers) {
        em.mesh.position.y += dt * em.vy;
        em.mesh.position.x += Math.sin(elapsed * 2 + em.phase) * dt * 0.6;
        if (em.mesh.position.y > 7.5) em.mesh.position.y = 0.2;
      }

      for (const entry of this.battleUnitMeshes.values()) {
        const m = entry.mesh;
        if (m.userData.bossAura) m.userData.bossAura.rotation.z = elapsed * 1.4;
        animateHeroCloth(m, elapsed, entry.anim ? 1.2 : 0.35);

        if (entry.anim) {
          entry.anim.elapsed += dt;
          const p = Math.min(1, entry.anim.elapsed / entry.anim.duration);
          if (entry.anim.type === 'lunge') {
            const k = p < 0.5 ? p * 2 : (1 - p) * 2;
            m.position.lerpVectors(entry.homePos, entry.anim.strikePos, k);
            m.position.y = Math.sin(k * Math.PI) * 0.55;
            if (m.userData.rightArm) m.userData.rightArm.rotation.x = -0.46 - Math.sin(p * Math.PI * 2) * 1.65;
          } else if (entry.anim.type === 'musou') {
            const k = p < 0.55 ? p / 0.55 : (1 - p) / 0.45;
            m.position.lerpVectors(entry.homePos, entry.anim.strikePos, Math.min(1, k));
            m.position.y = Math.sin(p * Math.PI) * 1.15;
            m.rotation.y = (entry.side === 'player' ? -Math.PI / 2 : Math.PI / 2) + p * Math.PI * 4;
            if (m.userData.rightArm) m.userData.rightArm.rotation.x = -1.45;
          } else if (entry.anim.type === 'hurt') {
            const recoil = Math.sin(p * Math.PI) * (entry.side === 'player' ? 0.5 : -0.5);
            m.position.x = entry.homePos.x + recoil;
          }
          if (p >= 1) {
            m.position.copy(entry.homePos);
            m.rotation.y = entry.side === 'player' ? -Math.PI / 2 : Math.PI / 2;
            if (m.userData.rightArm) m.userData.rightArm.rotation.x = -0.46;
            entry.anim = null;
          }
        } else if (m.rotation.z === 0) {
          m.userData.body.position.y = Math.sin(elapsed * 3.4 + entry.homePos.z) * 0.04;
        }
      }

      // Crescent Slash Arcs
      for (let i = this.slashArcs.length - 1; i >= 0; i--) {
        const s = this.slashArcs[i];
        s.life += dt;
        const p = s.life / s.maxLife;
        s.mesh.scale.setScalar(1 + p * 1.8);
        s.mesh.rotation.z += dt * 11;
        s.mesh.material.opacity = Math.max(0, 1 - p);
        if (p >= 1) {
          this.battleScene.remove(s.mesh);
          s.mesh.geometry.dispose();
          s.mesh.material.dispose();
          this.slashArcs.splice(i, 1);
        }
      }

      // Shockwaves
      for (let i = this.shockwaves.length - 1; i >= 0; i--) {
        const sw = this.shockwaves[i];
        sw.life += dt;
        const p = sw.life / sw.maxLife;
        sw.mesh.scale.setScalar(1 + p * 8.8);
        sw.mesh.material.opacity = Math.max(0, 1 - p);
        if (p >= 1) {
          this.battleScene.remove(sw.mesh);
          sw.mesh.geometry.dispose();
          sw.mesh.material.dispose();
          this.shockwaves.splice(i, 1);
        }
      }

      // Particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life += dt;
        pt.vel.y -= pt.gravity * dt;
        pt.mesh.position.addScaledVector(pt.vel, dt);
        pt.mesh.rotation.x += dt * 5;
        pt.mesh.rotation.y += dt * 6;
        const remain = 1 - pt.life / pt.maxLife;
        pt.mesh.material.opacity = Math.max(0, remain);
        pt.mesh.scale.setScalar(Math.max(0.01, remain));
        if (pt.life >= pt.maxLife) {
          this.battleScene.remove(pt.mesh);
          pt.mesh.geometry.dispose();
          pt.mesh.material.dispose();
          this.particles.splice(i, 1);
        }
      }

      let sx = 0;
      let sy = 0;
      if (this.cameraShake > 0.005) {
        sx = (Math.random() - 0.5) * this.cameraShake;
        sy = (Math.random() - 0.5) * this.cameraShake;
        this.cameraShake = Math.max(0, this.cameraShake - dt * 1.8);
      }

      if (this.musouZoomTimer > 0) {
        this.musouZoomTimer = Math.max(0, this.musouZoomTimer - dt);
        this.battleCamera.position.lerp(
          new THREE.Vector3(this.musouFocusPos.x * 0.4 + sx, 4.1 + sy, 7.5),
          0.16
        );
        this.battleCamera.lookAt(this.musouFocusPos.x * 0.3, 1.35, 0);
      } else {
        this.battleCamera.position.lerp(
          new THREE.Vector3(
            this.battleBaseCamPos.x + Math.sin(elapsed * 0.45) * 0.45 + sx,
            this.battleBaseCamPos.y + sy,
            this.battleBaseCamPos.z + Math.cos(elapsed * 0.35) * 0.3
          ),
          0.12
        );
        this.battleCamera.lookAt(this.battleLookAt);
      }

      this.renderPass.scene = this.battleScene;
      this.renderPass.camera = this.battleCamera;
    }

    // Render through AAA EffectComposer (UnrealBloom + ACES OutputPass)
    this.composer.render();
  }
}

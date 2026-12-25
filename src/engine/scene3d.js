import * as THREE from 'three';
import {
  LOCATIONS,
  FACTION_COLORS,
  MAP_BOUNDS,
  getTerrainAt,
} from '../data/worldData.js';
import { createHeroicGeneralMesh } from './characterModels.js';
import { Town3DBuilder } from './townScene.js';

/**
 * Create a crisp floating canvas Sprite label (used for Overworld City Names).
 */
function createCityLabelSprite(text, factionColorHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(20, 16, 14, 0.86)';
  ctx.strokeStyle = '#c8a45c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(10, 10, 236, 52, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = factionColorHex;
  ctx.beginPath();
  ctx.arc(36, 36, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f5e6c8';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#f8ecd4';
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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    this.raycaster = new THREE.Raycaster();
    this.mouseNDC = new THREE.Vector2();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    // 3 Scenes & Cameras: Overworld, Explorable 3D Town, Tactical Battle Arena
    const aspect = window.innerWidth / window.innerHeight;
    this.overworldScene = new THREE.Scene();
    this.overworldCamera = new THREE.PerspectiveCamera(45, aspect, 0.5, 220);

    this.townScene = new THREE.Scene();
    this.townCamera = new THREE.PerspectiveCamera(48, aspect, 0.4, 150);

    this.battleScene = new THREE.Scene();
    this.battleCamera = new THREE.PerspectiveCamera(42, aspect, 0.5, 160);

    // Caches
    this.cityObjects = new Map();
    this.partyMeshes = [];
    this.pathHistory = [];
    this.battleUnitMeshes = new Map();
    this.particles = [];
    this.shockwaves = [];
    this.clickRing = null;
    this.questBeacon = null;
    this.cameraShake = 0;
    this.musouZoomTimer = 0;
    this.musouFocusPos = new THREE.Vector3(0, 1.2, 0);
    this.battleBaseCamPos = new THREE.Vector3(0, 5.8, 11.2);
    this.battleLookAt = new THREE.Vector3(0, 1.15, 0);
    this.overworldGround = null;
    this.waterMesh = null;
    this.battleEnvGroup = null;
    this.battleActiveRing = null;

    this._initOverworld();
    this._initTownScene();
    this._initBattleScene();

    window.addEventListener('resize', () => this.onResize());
  }

  onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / h;
    this.renderer.setSize(w, h);
    const isPortrait = aspect < 0.85;
    this.battleBaseCamPos.set(0, isPortrait ? 6.8 : 5.8, isPortrait ? 14.8 : 11.2);
    [this.overworldCamera, this.townCamera, this.battleCamera].forEach((cam) => {
      cam.aspect = aspect;
      cam.fov = isPortrait ? 52 : 44;
      cam.updateProjectionMatrix();
    });
  }

  // =========================================================================
  // 1. OVERWORLD 3D MAP OF ANCIENT CHINA
  // =========================================================================
  _initOverworld() {
    const scene = this.overworldScene;
    scene.background = new THREE.Color(0x9fc8d8);
    scene.fog = new THREE.FogExp2(0xbad6df, 0.011);

    const hemi = new THREE.HemisphereLight(0xfff6e0, 0x3b593c, 0.98);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff1d0, 1.48);
    sun.position.set(22, 36, 20);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 110;
    const d = 38;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0008;
    scene.add(sun);

    const width = MAP_BOUNDS.maxX - MAP_BOUNDS.minX + 14;
    const depth = MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ + 14;
    const geo = new THREE.PlaneGeometry(width, depth, 128, 104);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = [];
    const cPlain = new THREE.Color(0x6b9e4f);
    const cPlainVar = new THREE.Color(0x7ab058);
    const cForest = new THREE.Color(0x4a7d3e);
    const cRoad = new THREE.Color(0xc5a87a);
    const cMountain = new THREE.Color(0x6f685f);
    const cRiverBed = new THREE.Color(0x2c6e7a);
    const cOcean = new THREE.Color(0x1f556b);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const t = getTerrainAt(x, z);
      let y = 0;
      let col = cPlain;

      if (t === 'water') {
        y = -0.95;
        col = cOcean;
      } else if (t === 'river') {
        y = -0.58;
        col = cRiverBed;
      } else if (t === 'road') {
        y = 0.08;
        col = cRoad;
      } else if (t === 'forest') {
        y = 0.16 + Math.sin(x * 0.6) * Math.cos(z * 0.6) * 0.06;
        col = cForest;
      } else if (t === 'mountain') {
        y = 0.85 + Math.abs(Math.sin(x * 0.7) * Math.cos(z * 0.7)) * 1.1;
        col = cMountain;
      } else {
        y = 0.1 + Math.sin(x * 0.4 + z * 0.3) * 0.07;
        col = ((Math.floor(x) + Math.floor(z)) & 1) ? cPlain : cPlainVar;
      }

      pos.setY(i, y);
      colors.push(col.r, col.g, col.b);
    }

    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const terrain = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, flatShading: true })
    );
    terrain.receiveShadow = true;
    scene.add(terrain);
    this.overworldGround = terrain;

    const waterGeo = new THREE.PlaneGeometry(width + 20, depth + 20, 24, 24);
    waterGeo.rotateX(-Math.PI / 2);
    this.waterMesh = new THREE.Mesh(
      waterGeo,
      new THREE.MeshStandardMaterial({
        color: 0x2d88a8,
        roughness: 0.25,
        metalness: 0.15,
        transparent: true,
        opacity: 0.82,
      })
    );
    this.waterMesh.position.y = -0.22;
    scene.add(this.waterMesh);

    this._populateOverworldProps();
    this._buildLocations();

    // Golden Quest Target Beacon
    const beaconGroup = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.95, 7.5, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xf6c959,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    beam.position.y = 3.75;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.15, 1.45, 24),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.2;
    beaconGroup.add(beam, ring);
    scene.add(beaconGroup);
    this.questBeacon = beaconGroup;

    // Click indicator ring
    this.clickRing = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.45, 20),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0, side: THREE.DoubleSide })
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
          mountainPositions.push({ x: jx, z: jz, s: 1.0 + Math.abs(Math.cos(jx * 1.3 - jz)) * 1.1 });
        }
      }
    }

    const dummy = new THREE.Object3D();
    if (treePositions.length > 0) {
      const trunks = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.08, 0.12, 0.45, 5),
        new THREE.MeshStandardMaterial({ color: 0x5c3d24, roughness: 0.9 }),
        treePositions.length
      );
      const canopies = new THREE.InstancedMesh(
        new THREE.ConeGeometry(0.45, 1.05, 6),
        new THREE.MeshStandardMaterial({ color: 0x2d6a36, roughness: 0.85, flatShading: true }),
        treePositions.length
      );
      canopies.castShadow = true;

      treePositions.forEach((p, idx) => {
        dummy.position.set(p.x, 0.32, p.z);
        dummy.scale.setScalar(p.s);
        dummy.rotation.y = p.x * 1.7;
        dummy.updateMatrix();
        trunks.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(p.x, 0.32 + 0.55 * p.s, p.z);
        dummy.updateMatrix();
        canopies.setMatrixAt(idx, dummy.matrix);
      });
      scene.add(trunks, canopies);
    }

    if (mountainPositions.length > 0) {
      const peaks = new THREE.InstancedMesh(
        new THREE.ConeGeometry(1.15, 2.35, 5),
        new THREE.MeshStandardMaterial({ color: 0x6b6760, roughness: 0.92, flatShading: true }),
        mountainPositions.length
      );
      const caps = new THREE.InstancedMesh(
        new THREE.ConeGeometry(0.42, 0.72, 5),
        new THREE.MeshStandardMaterial({ color: 0xdfd8cb, roughness: 0.8, flatShading: true }),
        mountainPositions.length
      );
      peaks.castShadow = true;
      peaks.receiveShadow = true;

      mountainPositions.forEach((p, idx) => {
        dummy.position.set(p.x, 0.95 + 0.35 * p.s, p.z);
        dummy.scale.set(p.s * 0.95, p.s * 1.05, p.s * 0.95);
        dummy.rotation.y = (p.x + p.z) * 0.8;
        dummy.updateMatrix();
        peaks.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(p.x, 0.95 + 0.35 * p.s + 0.9 * p.s, p.z);
        dummy.scale.set(p.s * 0.85, p.s * 0.9, p.s * 0.85);
        dummy.updateMatrix();
        caps.setMatrixAt(idx, dummy.matrix);
      });
      scene.add(peaks, caps);
    }
  }

  _buildLocations() {
    const scene = this.overworldScene;
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xbcb3a3, roughness: 0.85 });
    const roofCrimson = new THREE.MeshStandardMaterial({ color: 0x8f2822, roughness: 0.55 });
    const roofGold = new THREE.MeshStandardMaterial({ color: 0xc29332, roughness: 0.45, metalness: 0.35 });
    const thatchMat = new THREE.MeshStandardMaterial({ color: 0xb89c62, roughness: 0.95 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.8 });

    for (const loc of LOCATIONS) {
      const group = new THREE.Group();
      group.position.set(loc.x, 0.1, loc.z);
      const ownerInfo = FACTION_COLORS[loc.initialOwner] || FACTION_COLORS.neutral;

      if (loc.type === 'shrine') {
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.65, 1.1), woodMat);
        base.position.y = 0.32;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.72, 4), thatchMat);
        roof.position.y = 0.98;
        roof.rotation.y = Math.PI / 4;
        group.add(base, roof);
      } else if (loc.type === 'pass') {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.85, 0.8), wallMat);
        wall.position.y = 0.42;
        const gate = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.58, 0.85), new THREE.MeshStandardMaterial({ color: 0x261d19 }));
        gate.position.y = 0.29;
        const towerL = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.35, 0.7), wallMat);
        towerL.position.set(-0.9, 0.68, 0);
        const towerR = towerL.clone();
        towerR.position.x = 0.9;
        const roofL = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.48, 4), roofCrimson);
        roofL.position.set(-0.9, 1.56, 0);
        roofL.rotation.y = Math.PI / 4;
        const roofR = roofL.clone();
        roofR.position.x = 0.9;
        group.add(wall, gate, towerL, towerR, roofL, roofR);
      } else {
        const isCap = loc.type === 'capital';
        const s = isCap ? 1.25 : 1.0;
        const baseWall = new THREE.Mesh(new THREE.BoxGeometry(2.1 * s, 0.78, 1.85 * s), wallMat);
        baseWall.position.y = 0.39;
        baseWall.castShadow = true;
        const gate = new THREE.Mesh(new THREE.BoxGeometry(0.55 * s, 0.52, 1.9 * s), new THREE.MeshStandardMaterial({ color: 0x261c18 }));
        gate.position.y = 0.26;
        const keep = new THREE.Mesh(new THREE.BoxGeometry(1.15 * s, 0.85 * s, 1.05 * s), new THREE.MeshStandardMaterial({ color: 0xd9cfc0, roughness: 0.8 }));
        keep.position.y = 0.78 + 0.4 * s;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(1.05 * s, 0.68 * s, 4), isCap ? roofGold : roofCrimson);
        roof.position.y = 0.78 + 0.85 * s + 0.3 * s;
        roof.rotation.y = Math.PI / 4;
        group.add(baseWall, gate, keep, roof);
      }

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.3, 6), woodMat);
      pole.position.set(1.1, 1.15, 0.6);
      const flagMat = new THREE.MeshStandardMaterial({
        color: ownerInfo.num,
        emissive: ownerInfo.num,
        emissiveIntensity: 0.25,
        side: THREE.DoubleSide,
      });
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.52), flagMat);
      flag.position.set(1.54, 1.98, 0.6);
      group.add(pole, flag);

      const label = createCityLabelSprite(loc.name, ownerInfo.hex);
      label.position.set(0, 3.05, 0);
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
    newLabel.position.set(0, 3.05, 0);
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
      if (mesh.userData.cape) {
        mesh.userData.cape.rotation.x = 0.15 + (isMoving ? 0.25 : 0) + Math.sin(t * 4 + idx) * 0.08;
      }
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
  // 2. EXPLORABLE 3D ANCIENT CHINESE TOWN
  // =========================================================================
  _initTownScene() {
    const scene = this.townScene;
    scene.background = new THREE.Color(0xa6cad9);
    scene.fog = new THREE.FogExp2(0xbdd8e3, 0.014);

    const hemi = new THREE.HemisphereLight(0xfff5e0, 0x454038, 1.05);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffe9c2, 1.5);
    sun.position.set(16, 28, 18);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    const d = 26;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    scene.add(sun);

    this.townBuilder = new Town3DBuilder(scene);
  }

  enterTown(loc, state) {
    this.mode = 'town';
    this.townBuilder.buildTown(loc, state);
    this.townCamera.position.set(0, 8.8, 23.2);
    this.townCamera.lookAt(0, 1.4, 12);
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
  // 3. 3D TACTICAL BATTLE ARENA (Dynasty Warriors Heroic Scale + Musou VFX)
  // =========================================================================
  _initBattleScene() {
    const scene = this.battleScene;
    scene.background = new THREE.Color(0x2d3a4b);
    scene.fog = new THREE.FogExp2(0x2d3a4b, 0.024);

    scene.add(new THREE.HemisphereLight(0xffeedd, 0x2c2a30, 1.1));

    const dir = new THREE.DirectionalLight(0xfff0d4, 1.65);
    dir.position.set(8, 16, 10);
    dir.castShadow = true;
    dir.shadow.mapSize.width = 1024;
    dir.shadow.mapSize.height = 1024;
    scene.add(dir);

    // Subtle heroic rim light for Dynasty Warriors armor gleam!
    const rim = new THREE.DirectionalLight(0x93c5fd, 0.7);
    rim.position.set(-10, 9, -8);
    scene.add(rim);

    this.battleEnvGroup = new THREE.Group();
    scene.add(this.battleEnvGroup);

    this.battleActiveRing = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 0.86, 24),
      new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.92, side: THREE.DoubleSide })
    );
    this.battleActiveRing.rotation.x = -Math.PI / 2;
    this.battleActiveRing.position.y = 0.06;
    this.battleActiveRing.visible = false;
    scene.add(this.battleActiveRing);

    this.battleCamera.position.copy(this.battleBaseCamPos);
    this.battleCamera.lookAt(this.battleLookAt);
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
    this.musouZoomTimer = 0;

    let bgHex = 0x7398ad;
    let groundHex = 0x6f934c;
    if (envType === 'chibi') {
      bgHex = 0x3b1d16;
      groundHex = 0x5c3e26;
    } else if (envType === 'palace') {
      bgHex = 0x2a1d1f;
      groundHex = 0x9b9285;
    } else if (envType === 'pass') {
      bgHex = 0x6b7c87;
      groundHex = 0x8c7b65;
    } else if (envType === 'forest') {
      bgHex = 0x4b6e58;
      groundHex = 0x4c783f;
    } else if (envType === 'city') {
      bgHex = 0x6e8599;
      groundHex = 0xa39175;
    }

    scene.background.setHex(bgHex);
    scene.fog.color.setHex(bgHex);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 26),
      new THREE.MeshStandardMaterial({ color: groundHex, roughness: 0.86 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.battleEnvGroup.add(floor);

    if (envType === 'chibi') {
      const sea = new THREE.Mesh(
        new THREE.PlaneGeometry(80, 60),
        new THREE.MeshStandardMaterial({ color: 0x162b38, roughness: 0.25 })
      );
      sea.rotation.x = -Math.PI / 2;
      sea.position.y = -0.12;
      floor.scale.set(0.55, 0.55, 1);
      this.battleEnvGroup.add(sea);

      const fireLight = new THREE.PointLight(0xff6b2b, 3.2, 24);
      fireLight.position.set(0, 4, -5);
      this.battleEnvGroup.add(fireLight);
      for (const [bx, bz] of [[-7, -5], [7, -5], [-7, 4], [7, 4]]) {
        const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.25, 0.8, 8), new THREE.MeshStandardMaterial({ color: 0x2d2420 }));
        brazier.position.set(bx, 0.4, bz);
        const flame = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.3, 6), new THREE.MeshBasicMaterial({ color: 0xff7b1c }));
        flame.position.set(bx, 1.35, bz);
        this.battleEnvGroup.add(brazier, flame);
      }
    } else if (envType === 'palace' || envType === 'city' || envType === 'pass') {
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(28, 4.8, 1.6),
        new THREE.MeshStandardMaterial({ color: envType === 'palace' ? 0x8f2822 : 0x857c70, roughness: 0.85 })
      );
      wall.position.set(0, 2.4, -8.5);
      this.battleEnvGroup.add(wall);
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(30, 0.65, 2.5),
        new THREE.MeshStandardMaterial({ color: envType === 'palace' ? 0xd4a537 : 0x4a433d })
      );
      roof.position.set(0, 5.0, -8.5);
      this.battleEnvGroup.add(roof);
    } else {
      const treeMat = new THREE.MeshStandardMaterial({ color: 0x2f6834, flatShading: true });
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21 });
      for (let i = -10; i <= 10; i += 3.2) {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.0, 5), trunkMat);
        trunk.position.set(i, 0.5, -7.5 - Math.abs(Math.sin(i)) * 2);
        const top = new THREE.Mesh(new THREE.ConeGeometry(1.0, 2.4, 6), treeMat);
        top.position.set(i, 2.0, trunk.position.z);
        this.battleEnvGroup.add(trunk, top);
      }
    }

    // Heroic Dynasty Warriors Lineup — Player Side (Right)
    const pCount = playerUnits.length;
    playerUnits.forEach((u, idx) => {
      const zSpread = (idx - (pCount - 1) / 2) * 1.9;
      const xPos = 3.9 + (idx % 2) * 0.65;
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
      const xPos = -3.9 - (idx % 2) * 0.65;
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

    atk.anim = {
      type: 'lunge',
      elapsed: 0,
      duration: 0.48,
      strikePos,
    };
    this.triggerShake(0.2);
  }

  playMusouAnim(attackerUid, vfxType = 'slash_gold') {
    const atk = this.battleUnitMeshes.get(attackerUid);
    if (!atk) return;

    atk.anim = {
      type: 'musou',
      elapsed: 0,
      duration: 0.85,
      strikePos: new THREE.Vector3(0, 0, atk.homePos.z * 0.4),
    };
    this.musouFocusPos.copy(atk.homePos).add(new THREE.Vector3(0, 1.3, 0));
    this.musouZoomTimer = 0.85;
    this.triggerShake(0.42);
    this.spawnShockwave(atk.homePos.clone(), vfxType === 'musou_jade' ? 0x34d399 : vfxType === 'musou_silver' ? 0x93c5fd : 0xfacc15);
    this.spawnVFX(vfxType, atk.homePos.clone().add(new THREE.Vector3(0, 1.1, 0)));
  }

  spawnShockwave(origin, colorHex = 0xfacc15) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.4, 0.9, 32),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(origin.x, 0.25, origin.z);
    this.battleScene.add(ring);
    this.shockwaves.push({ mesh: ring, life: 0, maxLife: 0.65 });
  }

  playHitAnim(targetUid, vfxType = 'slash') {
    const tgt = this.battleUnitMeshes.get(targetUid);
    if (!tgt) return;
    tgt.anim = { type: 'hurt', elapsed: 0, duration: 0.36 };
    this.spawnVFX(vfxType, tgt.homePos.clone().add(new THREE.Vector3(0, 1.0, 0)));
    if (vfxType === 'fire' || vfxType === 'thunder' || vfxType === 'stone' || vfxType.startsWith('musou') || vfxType === 'slash_gold') {
      this.triggerShake(0.34);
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
      fire: [0xff5722, 0xff9800, 0xffeb3b],
      water: [0x0ea5e9, 0x38bdf8, 0xe0f2fe],
      thunder: [0xfef08a, 0x60a5fa, 0xffffff],
      stone: [0x78716c, 0xa8a29e, 0x57534e],
      heal: [0x4ade80, 0x86efac, 0xfef08a],
      buff: [0xf59e0b, 0xfde047, 0xffffff],
      mind: [0xa855f7, 0xd8b4fe, 0x6366f1],
      slash: [0xffffff, 0xfde047, 0xf97316],
      slash_gold: [0xfacc15, 0xfef08a, 0xff8c00],
      musou_jade: [0x34d399, 0x10b981, 0xfef08a],
      musou_silver: [0xe0f2fe, 0x60a5fa, 0xffffff],
    };
    const palette = colorMap[type] || colorMap.slash;
    const count = type === 'slash' ? 16 : 30;

    for (let i = 0; i < count; i++) {
      const col = palette[i % palette.length];
      const size = type === 'stone' ? 0.24 : type === 'fire' ? 0.22 : 0.17;
      const geo =
        type === 'stone'
          ? new THREE.DodecahedronGeometry(size)
          : new THREE.OctahedronGeometry(size, 0);
      const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 1 });
      const p = new THREE.Mesh(geo, mat);

      p.position.copy(origin);
      if (type === 'thunder') {
        p.position.y += Math.random() * 4.2;
        p.position.x += (Math.random() - 0.5) * 0.8;
        p.position.z += (Math.random() - 0.5) * 0.8;
      } else if (type === 'stone') {
        p.position.y += 2.8 + Math.random() * 1.5;
        p.position.x += (Math.random() - 0.5) * 1.3;
        p.position.z += (Math.random() - 0.5) * 1.3;
      }

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 5.2,
        type === 'stone' ? -6.5 : type === 'heal' ? 2.6 + Math.random() * 2.4 : 1.6 + Math.random() * 4.2,
        (Math.random() - 0.5) * 5.2
      );

      this.battleScene.add(p);
      this.particles.push({
        mesh: p,
        vel,
        life: 0,
        maxLife: 0.58 + Math.random() * 0.35,
        gravity: type === 'heal' || type === 'buff' ? -1.5 : 6.2,
      });
    }
  }

  projectBattleUnit(uid) {
    const entry = this.battleUnitMeshes.get(uid);
    if (!entry) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = entry.homePos.clone().add(new THREE.Vector3(0, 2.25, 0));
    pos.project(this.battleCamera);
    return {
      x: (pos.x * 0.5 + 0.5) * window.innerWidth,
      y: (-pos.y * 0.5 + 0.5) * window.innerHeight,
    };
  }

  // =========================================================================
  // FRAME UPDATE & RENDER
  // =========================================================================
  render(townMoveState = null) {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.getElapsedTime();

    if (this.mode === 'overworld') {
      for (const { flag } of this.cityObjects.values()) {
        flag.rotation.y = Math.sin(elapsed * 3.5 + flag.position.x) * 0.22;
      }
      if (this.waterMesh) {
        this.waterMesh.position.y = -0.22 + Math.sin(elapsed * 1.6) * 0.04;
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
      this.renderer.render(this.overworldScene, this.overworldCamera);
    } else if (this.mode === 'town') {
      const moving = townMoveState ? townMoveState.moving : false;
      const angle = townMoveState ? townMoveState.angle : Math.PI;
      this.townBuilder.update(dt, elapsed, moving, angle, this.townCamera);
      this.renderer.render(this.townScene, this.townCamera);
    } else {
      // Battle Scene Updates
      for (const entry of this.battleUnitMeshes.values()) {
        const m = entry.mesh;
        if (m.userData.bossAura) m.userData.bossAura.rotation.z = elapsed * 1.4;
        if (m.userData.cape) {
          m.userData.cape.rotation.x = 0.22 + Math.sin(elapsed * 4.5 + entry.homePos.z) * 0.12;
        }
        if (entry.anim) {
          entry.anim.elapsed += dt;
          const p = Math.min(1, entry.anim.elapsed / entry.anim.duration);
          if (entry.anim.type === 'lunge') {
            const k = p < 0.5 ? p * 2 : (1 - p) * 2;
            m.position.lerpVectors(entry.homePos, entry.anim.strikePos, k);
            m.position.y = Math.sin(k * Math.PI) * 0.55;
            if (m.userData.rightArm) {
              m.userData.rightArm.rotation.x = -0.42 - Math.sin(p * Math.PI * 2) * 1.6;
            }
          } else if (entry.anim.type === 'musou') {
            const k = p < 0.55 ? p / 0.55 : (1 - p) / 0.45;
            m.position.lerpVectors(entry.homePos, entry.anim.strikePos, Math.min(1, k));
            m.position.y = Math.sin(p * Math.PI) * 1.15;
            // Dramatic 360-degree Dynasty Warriors Musou spin slash!
            m.rotation.y = (entry.side === 'player' ? -Math.PI / 2 : Math.PI / 2) + p * Math.PI * 4;
            if (m.userData.rightArm) m.userData.rightArm.rotation.x = -1.4;
          } else if (entry.anim.type === 'hurt') {
            const recoil = Math.sin(p * Math.PI) * (entry.side === 'player' ? 0.5 : -0.5);
            m.position.x = entry.homePos.x + recoil;
          }
          if (p >= 1) {
            m.position.copy(entry.homePos);
            m.rotation.y = entry.side === 'player' ? -Math.PI / 2 : Math.PI / 2;
            if (m.userData.rightArm) m.userData.rightArm.rotation.x = -0.42;
            entry.anim = null;
          }
        } else if (m.rotation.z === 0) {
          m.userData.body.position.y = Math.sin(elapsed * 3.4 + entry.homePos.z) * 0.04;
        }
      }

      // Shockwaves
      for (let i = this.shockwaves.length - 1; i >= 0; i--) {
        const sw = this.shockwaves[i];
        sw.life += dt;
        const p = sw.life / sw.maxLife;
        sw.mesh.scale.setScalar(1 + p * 8.5);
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

      // Camera shake + Musou cinematic zoom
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
          new THREE.Vector3(this.musouFocusPos.x * 0.4 + sx, 4.2 + sy, 7.6),
          0.16
        );
        this.battleCamera.lookAt(this.musouFocusPos.x * 0.3, 1.3, 0);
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

      this.renderer.render(this.battleScene, this.battleCamera);
    }
  }
}

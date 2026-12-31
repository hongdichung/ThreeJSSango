import './styles/main.css';
import { Scene3DEngine } from './engine/scene3d.js';
import { GameState } from './engine/gameState.js';
import { BattleEngine } from './engine/battle.js';
import { UIManager } from './ui/uiManager.js';
import { audio } from './engine/audio.js';
import {
  LOCATIONS,
  CHAPTERS,
  isWalkable,
  getRandomEncounter,
} from './data/worldData.js';
import { PLAYABLE_GENERALS } from './data/generals.js';

/**
 * Main Entry Point — 吞食天地：天下歸一 (Three.js 三國無雙風 3D RPG)
 * Supports:
 * - Expanded 132×108 3D Ancient China Overworld Exploration + Camera Zoom + Grand World Map
 * - 3D Explorable Ancient Chinese Towns (Inn, Blacksmith/Siege Workshop, Apothecary, Barracks, Hall, Chests)
 * - 3D Dynasty Warriors-style Tactical, Musou, 1v1 Duel (一騎討), Siege Engine & Rival Recruitment Arena
 * - Desktop Keyboard/Mouse + Mobile Virtual Analog Touch Joystick
 */
const canvas = document.getElementById('game-canvas');
const state = new GameState();
const scene3d = new Scene3DEngine(canvas);

const keys = {};
let clickTarget = null;
let facingAngle = 0;
let townFacingAngle = Math.PI;
let pendingBattleResolve = null;

// Virtual Analog Touch Joystick Vector (-1..1)
const joyVec = { x: 0, z: 0, active: false, pointerId: null };

function setupTouchJoystick() {
  const base = document.getElementById('touch-joystick');
  const knob = document.getElementById('touch-joystick-knob');
  if (!base || !knob) return;
  const maxR = 34;

  const updateFromClient = (cx, cy) => {
    const rect = base.getBoundingClientRect();
    const dx = cx - (rect.left + rect.width / 2);
    const dy = cy - (rect.top + rect.height / 2);
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const nx = dist > 2 ? (dx / dist) * (clamped / maxR) : 0;
    const nz = dist > 2 ? (dy / dist) * (clamped / maxR) : 0;
    joyVec.x = nx;
    joyVec.z = nz;
    knob.style.transform = `translate(${nx * maxR}px, ${nz * maxR}px)`;
  };

  base.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    joyVec.active = true;
    joyVec.pointerId = e.pointerId;
    base.setPointerCapture(e.pointerId);
    updateFromClient(e.clientX, e.clientY);
  });

  base.addEventListener('pointermove', (e) => {
    if (!joyVec.active || e.pointerId !== joyVec.pointerId) return;
    e.preventDefault();
    updateFromClient(e.clientX, e.clientY);
  });

  const endJoy = (e) => {
    if (e.pointerId !== joyVec.pointerId) return;
    joyVec.active = false;
    joyVec.pointerId = null;
    joyVec.x = 0;
    joyVec.z = 0;
    knob.style.transform = 'translate(0px, 0px)';
  };
  base.addEventListener('pointerup', endJoy);
  base.addEventListener('pointercancel', endJoy);
}
setupTouchJoystick();

// Battle Engine
const battle = new BattleEngine(state, scene3d, {
  onLog: (msg) => ui.setBattleLog(msg),
  onPopup: (uid, text, cls) => ui.spawnBattlePopup(uid, text, cls),
  onMusouCutIn: (gid, gname, artName) => ui.showMusouCutIn(gid, gname, artName),
  onDuelUpdate: (duel) => ui.updateDuelHUD(duel),
  onUpdateUI: () => ui.refreshBattleHUD(),
  onBattleEnd: (result) => {
    ui.updateDuelHUD(null);
    ui.showOverworldHUD();
    if (!result.victory && !result.retreated) {
      const safeCity = LOCATIONS.find((l) => l.id === state.lastFriendlyCityId) || LOCATIONS[0];
      state.playerPos.x = safeCity.x;
      state.playerPos.z = safeCity.z + 3.1;
      scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
      scene3d.snapOverworldCamera(state.playerPos);
      ui.showToast(`撤回【${safeCity.name}】休整，兵力已重整完畢！`);
    } else if (result.recruitedId && PLAYABLE_GENERALS[result.recruitedId]) {
      const rec = PLAYABLE_GENERALS[result.recruitedId];
      const via = result.usedScroll ? '憑【勸降詔書】' : '感佩主公仁義與武勇';
      ui.showToast(`★ ${via}，名將【${rec.name}】正式歸降入帳！（可於編所調遣）`);
    }
    audio.playBGM('overworld');
    if (pendingBattleResolve) {
      const r = pendingBattleResolve;
      pendingBattleResolve = null;
      r(result);
    }
  },
});

function runBattlePromise(config) {
  return new Promise((resolve) => {
    pendingBattleResolve = resolve;
    audio.sfx('encounter');
    battle.start(config);
    ui.showBattleHUD();
  });
}

// Town 3D Destination Shortcuts
const TOWN_SPOTS = {
  hall: { x: 0, z: -8.6 },
  inn: { x: -5.6, z: 6.5 },
  equip: { x: -5.6, z: -5.5 },
  items: { x: 5.6, z: 6.5 },
  barracks: { x: 5.6, z: -5.5 },
};

// UI Manager
const ui = new UIManager(state, scene3d, battle, {
  onStartNew: async () => {
    state.reset();
    syncWorldVisuals();
    ui.showOverworldHUD();
    audio.playBGM('overworld');
    await ui.playChapterCinematic(CHAPTERS[0]);
    await ui.playDialogue(CHAPTERS[0].introDialogue);
    state.save();
  },
  onContinue: () => {
    if (state.load()) {
      syncWorldVisuals();
      ui.showOverworldHUD();
      audio.playBGM('overworld');
      ui.showToast(`歡迎回到征途（第 ${state.chapter} 章・Lv.${state.level}）`);
    }
  },
  onEnterLocation: (loc) => handleLocationInteraction(loc),
  onExitTown: () => leave3DTown(),
  onTownInteract: (item) => handleTownInteraction(item),
  onTownQuickWalk: (spotKey) => {
    const dest = TOWN_SPOTS[spotKey];
    if (dest) clickTarget = { x: dest.x, z: dest.z };
  },
  onFastTravel: (loc) => {
    clickTarget = null;
    if (scene3d.mode === 'town') scene3d.exitTown();
    state.playerPos.x = loc.x;
    state.playerPos.z = loc.z + 3.1;
    scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
    scene3d.snapOverworldCamera(state.playerPos);
    ui.showOverworldHUD();
    ui.showToast(`施展神行縮地，抵達【${loc.name}】！`);
  },
  onWorldMapNavigate: (loc) => {
    if (scene3d.mode === 'town') leave3DTown();
    clickTarget = { x: loc.x, z: loc.z + 2.4 };
    scene3d.showClickIndicator(loc.x, loc.z + 2.4);
    ui.showToast(`全軍開拔，朝【${loc.name}】行軍進發！`);
  },
  onPartyChanged: () => {
    scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
    if (scene3d.mode === 'town') {
      scene3d.townBuilder.syncTownParty(state.getActiveParty());
    }
    ui.refreshOverworldHUD();
  },
});

function syncWorldVisuals() {
  for (const loc of LOCATIONS) {
    scene3d.updateCityOwner(loc.id, state.cityOwners[loc.id]);
  }
  const targetId = state.getNextTargetLocationId();
  if (targetId) scene3d.setQuestTarget(targetId);
  else scene3d.hideQuestTarget();

  scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
  scene3d.snapOverworldCamera(state.playerPos);
  ui.refreshOverworldHUD();
}

// =========================================================================
// 3D TOWN ENTER / EXIT & INTERACTION
// =========================================================================
function enter3DTown(loc) {
  clickTarget = null;
  townFacingAngle = Math.PI;
  state.lastFriendlyCityId = loc.id;
  scene3d.enterTown(loc, state);
  ui.showTownHUD(loc);
  ui.showToast(`進入【${loc.name}】3D 街市！可自由逛街與 NPC 互動、尋找隱藏寶箱`);
}

function leave3DTown() {
  clickTarget = null;
  const loc = scene3d.townBuilder.currentLoc;
  scene3d.exitTown();
  if (loc) {
    state.playerPos.x = loc.x;
    state.playerPos.z = loc.z + 3.1;
  }
  scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
  scene3d.snapOverworldCamera(state.playerPos);
  ui.showOverworldHUD();
}

async function handleTownInteraction(item) {
  const loc = scene3d.townBuilder.currentLoc;
  if (!item || !loc) return;
  clickTarget = null;

  if (item.type === 'exit') {
    leave3DTown();
    return;
  }
  if (item.type === 'chat') {
    await ui.playDialogue([{ speaker: `${loc.name}百姓`, text: item.quote }]);
    return;
  }
  if (item.type === 'chest') {
    if (state.claimChest(item.chestData)) {
      audio.sfx('levelup');
      scene3d.townBuilder.markChestOpened(item.chestData.id);
      ui.refreshTownHUD(loc);
      ui.updateTownInteractable(null);
      state.save();
      ui.showToast(`★ 開啟寶箱！獲得 ${item.chestData.label}`);
    }
    return;
  }
  // Open specific NPC service tab ('hall' | 'inn' | 'equip' | 'items' | 'barracks')
  ui.openTownServiceModal(loc, item.type);
}

// =========================================================================
// HISTORICAL CAMPAIGN PROGRESSION & CITY INTERACTION
// =========================================================================
async function handleLocationInteraction(loc) {
  clickTarget = null;
  const owner = state.cityOwners[loc.id];

  // Friendly city -> ENTER REAL 3D EXPLORABLE TOWN!
  if (owner === 'shu') {
    enter3DTown(loc);
    return;
  }

  if (loc.type === 'shrine' && state.completedSteps['ch4_wolonggang']) {
    await ui.playDialogue([{ speaker: '臥龍崗童子', text: loc.npcQuote }]);
    return;
  }

  const ch = state.getCurrentChapterData();
  const nextTargetId = state.getNextTargetLocationId();

  if (!state.unified && loc.id === nextTargetId) {
    await runChapterStep(ch, loc);
    return;
  }

  const targetLoc = LOCATIONS.find((l) => l.id === nextTargetId);
  await ui.playDialogue([
    {
      speaker: '軍師進言',
      text: `主公，【${loc.name}】敵勢浩大，目前時機未到！請先按照戰略前往【${targetLoc ? targetLoc.name : '主線目標'}】推進章節（地圖上金色光柱指引處）。`,
    },
  ]);
}

async function runChapterStep(ch, loc) {
  if (ch.chapter === 1 && loc.id === 'guangzong') {
    for (const stage of ch.bossStages) {
      await ui.playDialogue(stage.preDialogue);
      const res = await runBattlePromise({
        enemies: stage.enemies,
        env: stage.env,
        title: stage.title,
        isBoss: true,
      });
      if (!res.victory) return;
    }

    state.completedSteps['ch1_guangzong'] = true;
    state.cityOwners['guangzong'] = 'shu';
    state.gold += ch.rewards.gold;
    state.chapter = 2;
    state.fullRestoreParty();
    await ui.playDialogue(ch.victoryDialogue);
    state.save();
    syncWorldVisuals();
    await ui.playChapterCinematic(state.getCurrentChapterData());
    ui.showToast('★ 黃巾之亂平定！進入第二章：討伐董卓！');
    return;
  }

  const step = (ch.subSteps || []).find((s) => s.locationId === loc.id);
  if (!step) return;

  if (step.noBattleRecruit) {
    step.noBattleRecruit.forEach((gid) => state.recruitGeneral(gid, true));
    state.completedSteps[`ch${ch.chapter}_${loc.id}`] = true;
    await ui.playDialogue(step.dialogue);
    state.save();
    syncWorldVisuals();
    ui.showToast('★ 臥龍諸葛亮出山並出任全軍軍師！');
    return;
  }

  if (step.preRecruit) {
    step.preRecruit.forEach((gid) => state.recruitGeneral(gid, true));
    scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
  }

  for (const stage of step.stages) {
    await ui.playDialogue(stage.preDialogue);
    const res = await runBattlePromise({
      enemies: stage.enemies,
      env: stage.env || loc.battleEnv || 'city',
      title: stage.title,
      isBoss: true,
    });
    if (!res.victory) return;
  }

  state.completedSteps[`ch${ch.chapter}_${loc.id}`] = true;
  state.cityOwners[loc.id] = 'shu';
  state.lastFriendlyCityId = loc.id;

  if (step.postRecruit) {
    step.postRecruit.forEach((gid) => state.recruitGeneral(gid, false));
  }

  await ui.playDialogue(step.postDialogue);

  const allDone = ch.subSteps.every((s) => state.completedSteps[`ch${ch.chapter}_${s.locationId}`]);
  if (allDone) {
    if (ch.rewards?.gold) state.gold += ch.rewards.gold;
    state.fullRestoreParty();

    if (ch.chapter >= 8) {
      state.unified = true;
      state.save();
      syncWorldVisuals();
      ui.showUnificationEnding();
      return;
    } else {
      state.chapter = ch.chapter + 1;
      const nextCh = state.getCurrentChapterData();
      state.save();
      syncWorldVisuals();
      await ui.playChapterCinematic(nextCh);
      ui.showToast(`★ 進入 ${nextCh.title}！（軍餉賞賜 +${ch.rewards?.gold || 0} 金）`);
      return;
    }
  }

  state.save();
  syncWorldVisuals();
}

// =========================================================================
// KEYBOARD & POINTER INPUT
// =========================================================================
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;

  if (e.code === 'Enter' || e.code === 'Space') {
    if (ui.isDialogueOpen()) {
      e.preventDefault();
      ui.advanceDialogue();
    } else if (!ui.isOverlayBlockingMovement()) {
      if (scene3d.mode === 'town' && ui.nearbyTownInteractable) {
        e.preventDefault();
        audio.sfx('click');
        handleTownInteraction(ui.nearbyTownInteractable);
      } else if (scene3d.mode === 'overworld' && ui.nearbyLocation) {
        e.preventDefault();
        audio.sfx('click');
        handleLocationInteraction(ui.nearbyLocation);
      }
    }
  } else if (e.code === 'Escape') {
    if (ui.isModalOpen()) {
      ui.closeModal();
    } else if (scene3d.mode === 'town' && !ui.isOverlayBlockingMovement()) {
      leave3DTown();
    }
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

// Tap / Click-to-move on BOTH 3D Overworld AND 3D Town street!
canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || ui.isOverlayBlockingMovement()) return;
  if (scene3d.mode === 'overworld') {
    const hit = scene3d.raycastOverworld(e.clientX, e.clientY);
    if (hit) {
      clickTarget = hit;
      scene3d.showClickIndicator(hit.x, hit.z);
    }
  } else if (scene3d.mode === 'town') {
    const hit = scene3d.raycastTown(e.clientX, e.clientY);
    if (hit) {
      clickTarget = hit;
    }
  }
});

// Mouse wheel smooth camera zoom on Overworld!
canvas.addEventListener(
  'wheel',
  (e) => {
    if (scene3d.mode !== 'overworld' || ui.isOverlayBlockingMovement()) return;
    e.preventDefault();
    scene3d.adjustOverworldZoom(e.deltaY > 0 ? 0.14 : -0.14);
  },
  { passive: false }
);

// =========================================================================
// MAIN GAME LOOP
// =========================================================================
let lastTime = performance.now();

function getDirectionalInput(currentPos) {
  let dx = 0;
  let dz = 0;
  if (keys.KeyW || keys.ArrowUp) dz -= 1;
  if (keys.KeyS || keys.ArrowDown) dz += 1;
  if (keys.KeyA || keys.ArrowLeft) dx -= 1;
  if (keys.KeyD || keys.ArrowRight) dx += 1;

  // Virtual touch joystick overrides clickTarget
  if (joyVec.active && (Math.abs(joyVec.x) > 0.08 || Math.abs(joyVec.z) > 0.08)) {
    dx = joyVec.x;
    dz = joyVec.z;
    clickTarget = null;
  } else if (dx !== 0 || dz !== 0) {
    clickTarget = null;
  } else if (clickTarget) {
    const toX = clickTarget.x - currentPos.x;
    const toZ = clickTarget.z - currentPos.z;
    const dist = Math.hypot(toX, toZ);
    if (dist > 0.45) {
      dx = toX / dist;
      dz = toZ / dist;
    } else {
      clickTarget = null;
    }
  }
  return { dx, dz };
}

function gameLoop(now) {
  requestAnimationFrame(gameLoop);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (ui.isTitleOpen()) {
    const t = now * 0.00022;
    const focus = { x: 8 + Math.sin(t) * 18, z: -4 + Math.cos(t) * 12 };
    scene3d.overworldCamera.position.set(focus.x, 24, focus.z + 22);
    scene3d.overworldCamera.lookAt(focus.x, 0, focus.z);
    scene3d.render();
    return;
  }

  let townMoveState = null;

  if (!ui.isOverlayBlockingMovement()) {
    if (scene3d.mode === 'overworld') {
      const { dx, dz } = getDirectionalInput(state.playerPos);
      const moving = dx !== 0 || dz !== 0;

      if (moving) {
        const len = Math.hypot(dx, dz);
        const ndx = dx / len;
        const ndz = dz / len;
        const speed = 11.4;
        const nextX = state.playerPos.x + ndx * speed * dt;
        const nextZ = state.playerPos.z + ndz * speed * dt;

        let movedDist = 0;
        if (isWalkable(nextX, nextZ)) {
          movedDist = Math.hypot(nextX - state.playerPos.x, nextZ - state.playerPos.z);
          state.playerPos.x = nextX;
          state.playerPos.z = nextZ;
        } else if (isWalkable(nextX, state.playerPos.z)) {
          movedDist = Math.abs(nextX - state.playerPos.x);
          state.playerPos.x = nextX;
        } else if (isWalkable(state.playerPos.x, nextZ)) {
          movedDist = Math.abs(nextZ - state.playerPos.z);
          state.playerPos.z = nextZ;
        } else {
          clickTarget = null;
        }

        facingAngle = Math.atan2(ndx, ndz);
        state.stepCounter += movedDist;

        const nearLoc = findNearbyLocation(state.playerPos.x, state.playerPos.z);
        ui.updateNearbyLocation(nearLoc);

        if (!nearLoc && !state.unified && state.stepCounter > 28.5) {
          state.stepCounter = 0;
          if (Math.random() < 0.58) {
            clickTarget = null;
            const enc = getRandomEncounter(state.playerPos.x, state.playerPos.z, state.chapter);
            runBattlePromise({ ...enc, isBoss: false });
          }
        }
        ui.drawMinimap();
      } else {
        const nearLoc = findNearbyLocation(state.playerPos.x, state.playerPos.z);
        ui.updateNearbyLocation(nearLoc);
      }

      scene3d.updateOverworldPartyTransform(state.playerPos, moving, facingAngle);
    } else if (scene3d.mode === 'town') {
      const tb = scene3d.townBuilder;
      const { dx, dz } = getDirectionalInput(tb.playerPos);
      const moving = dx !== 0 || dz !== 0;

      if (moving) {
        const len = Math.hypot(dx, dz);
        const ndx = dx / len;
        const ndz = dz / len;
        const speed = 6.8;
        const nextX = tb.playerPos.x + ndx * speed * dt;
        const nextZ = tb.playerPos.z + ndz * speed * dt;

        if (tb.isTownWalkable(nextX, nextZ)) {
          tb.playerPos.x = nextX;
          tb.playerPos.z = nextZ;
        } else if (tb.isTownWalkable(nextX, tb.playerPos.z)) {
          tb.playerPos.x = nextX;
        } else if (tb.isTownWalkable(tb.playerPos.x, nextZ)) {
          tb.playerPos.z = nextZ;
        } else {
          clickTarget = null;
        }
        townFacingAngle = Math.atan2(ndx, ndz);
      }

      const nearInter = tb.findNearbyInteractable();
      ui.updateTownInteractable(nearInter);
      townMoveState = { moving, angle: townFacingAngle };
    }
  }

  scene3d.render(townMoveState);
}

function findNearbyLocation(x, z) {
  let closest = null;
  let bestDist = 3.85;
  for (const loc of LOCATIONS) {
    const d = Math.hypot(x - loc.x, z - loc.z);
    if (d < bestDist) {
      bestDist = d;
      closest = loc;
    }
  }
  return closest;
}

syncWorldVisuals();
requestAnimationFrame(gameLoop);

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

/**
 * Main Entry Point — 吞食天地：天下歸一 (Three.js 3D RPG)
 */
const canvas = document.getElementById('game-canvas');
const state = new GameState();
const scene3d = new Scene3DEngine(canvas);

// Movement & Input State
const keys = {};
let clickTarget = null;
let facingAngle = 0;
let pendingBattleResolve = null;

// Battle Engine
const battle = new BattleEngine(state, scene3d, {
  onLog: (msg) => ui.setBattleLog(msg),
  onPopup: (uid, text, cls) => ui.spawnBattlePopup(uid, text, cls),
  onUpdateUI: () => ui.refreshBattleHUD(),
  onBattleEnd: (result) => {
    ui.showOverworldHUD();
    if (!result.victory && !result.retreated) {
      // Defeat -> respawn safely at last liberated city
      const safeCity = LOCATIONS.find((l) => l.id === state.lastFriendlyCityId) || LOCATIONS[0];
      state.playerPos.x = safeCity.x;
      state.playerPos.z = safeCity.z + 2.2;
      scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
      scene3d.snapOverworldCamera(state.playerPos);
      ui.showToast(`撤回【${safeCity.name}】休整，兵力已重整完畢！`);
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

// UI Manager
const ui = new UIManager(state, scene3d, battle, {
  onStartNew: async () => {
    state.reset();
    syncWorldVisuals();
    ui.showOverworldHUD();
    audio.playBGM('overworld');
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
  onFastTravel: (loc) => {
    clickTarget = null;
    state.playerPos.x = loc.x;
    state.playerPos.z = loc.z + 2.2;
    scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
    scene3d.snapOverworldCamera(state.playerPos);
    ui.refreshOverworldHUD();
    ui.showToast(`施展神行縮地，抵達【${loc.name}】！`);
  },
  onPartyChanged: () => {
    scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
    ui.refreshOverworldHUD();
  },
});

function syncWorldVisuals() {
  // Update all 3D city banners to match state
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
// HISTORICAL CAMPAIGN PROGRESSION & CITY INTERACTION
// =========================================================================
async function handleLocationInteraction(loc) {
  clickTarget = null;
  const owner = state.cityOwners[loc.id];

  // Friendly city -> open Town Services
  if (owner === 'shu') {
    ui.openTownModal(loc);
    return;
  }

  // Shrine already visited -> friendly dialogue
  if (loc.type === 'shrine' && state.completedSteps['ch4_wolonggang']) {
    await ui.playDialogue([{ speaker: '臥龍崗童子', text: loc.npcQuote }]);
    return;
  }

  const ch = state.getCurrentChapterData();
  const nextTargetId = state.getNextTargetLocationId();

  // Check if this location is the current chapter's active story target!
  if (!state.unified && loc.id === nextTargetId) {
    await runChapterStep(ch, loc);
    return;
  }

  // Visiting an enemy city out of order -> warn player with historical hint
  const targetLoc = LOCATIONS.find((l) => l.id === nextTargetId);
  await ui.playDialogue([
    {
      speaker: '軍師進言',
      text: `主公，【${loc.name}】敵勢浩大，目前時機未到！請先按照戰略前往【${targetLoc ? targetLoc.name : '主線目標'}】推進章節（地圖上金色光柱指引處）。`,
    },
  ]);
}

async function runChapterStep(ch, loc) {
  // Chapter 1 special structure (bossStages on ch directly)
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

    // Chapter 1 victory!
    state.completedSteps['ch1_guangzong'] = true;
    state.cityOwners['guangzong'] = 'shu';
    state.gold += ch.rewards.gold;
    state.chapter = 2;
    state.fullRestoreParty();
    await ui.playDialogue(ch.victoryDialogue);
    state.save();
    syncWorldVisuals();
    ui.showToast('★ 黃巾之亂平定！進入第二章：討伐董卓！');
    return;
  }

  // Chapters 2–8 subSteps
  const step = (ch.subSteps || []).find((s) => s.locationId === loc.id);
  if (!step) return;

  // Non-battle recruitment event (e.g., 三顧茅廬 臥龍崗 -> 諸葛亮!)
  if (step.noBattleRecruit) {
    step.noBattleRecruit.forEach((gid) => state.recruitGeneral(gid, true));
    state.completedSteps[`ch${ch.chapter}_${loc.id}`] = true;
    await ui.playDialogue(step.dialogue);
    state.save();
    syncWorldVisuals();
    ui.showToast('★ 臥龍諸葛亮出山並出任全軍軍師！');
    return;
  }

  // Pre-battle recruits (e.g., 趙雲 & 徐庶 joining at 徐州!)
  if (step.preRecruit) {
    step.preRecruit.forEach((gid) => state.recruitGeneral(gid, true));
    scene3d.syncOverworldParty(state.getActiveParty(), state.playerPos);
  }

  // Execute multi-stage historic battle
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

  // Conquer city & mark step complete
  state.completedSteps[`ch${ch.chapter}_${loc.id}`] = true;
  state.cityOwners[loc.id] = 'shu';
  state.lastFriendlyCityId = loc.id;

  if (step.postRecruit) {
    step.postRecruit.forEach((gid) => state.recruitGeneral(gid, false));
  }

  await ui.playDialogue(step.postDialogue);

  // Check if all subSteps in this chapter are complete
  const allDone = ch.subSteps.every((s) => state.completedSteps[`ch${ch.chapter}_${s.locationId}`]);
  if (allDone) {
    if (ch.rewards?.gold) state.gold += ch.rewards.gold;
    state.fullRestoreParty();

    if (ch.chapter >= 8) {
      // UNIFICATION OF CHINA!
      state.unified = true;
      state.save();
      syncWorldVisuals();
      ui.showUnificationEnding();
      return;
    } else {
      state.chapter = ch.chapter + 1;
      const nextCh = state.getCurrentChapterData();
      ui.showToast(`★ 進入 ${nextCh.title}！（軍餉賞賜 +${ch.rewards?.gold || 0} 金）`);
    }
  }

  state.save();
  syncWorldVisuals();
}

// =========================================================================
// KEYBOARD & MOUSE INPUT
// =========================================================================
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;

  if (e.code === 'Enter' || e.code === 'Space') {
    if (ui.isDialogueOpen()) {
      e.preventDefault();
      ui.advanceDialogue();
    } else if (!ui.isOverlayBlockingMovement() && ui.nearbyLocation) {
      e.preventDefault();
      audio.sfx('click');
      handleLocationInteraction(ui.nearbyLocation);
    }
  } else if (e.code === 'Escape') {
    if (ui.isModalOpen()) {
      ui.closeModal();
    }
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

// Click-to-move on 3D overworld terrain
canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || ui.isOverlayBlockingMovement()) return;
  const hit = scene3d.raycastOverworld(e.clientX, e.clientY);
  if (hit) {
    clickTarget = hit;
    scene3d.showClickIndicator(hit.x, hit.z);
  }
});

// =========================================================================
// MAIN GAME LOOP
// =========================================================================
let lastTime = performance.now();

function gameLoop(now) {
  requestAnimationFrame(gameLoop);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  // Title screen gentle ambient pan
  if (ui.isTitleOpen()) {
    const t = now * 0.00025;
    const focus = { x: 4 + Math.sin(t) * 6, z: -2 + Math.cos(t) * 4 };
    scene3d.overworldCamera.position.set(focus.x, 16, focus.z + 15);
    scene3d.overworldCamera.lookAt(focus.x, 0, focus.z);
    scene3d.render();
    return;
  }

  // Overworld Exploration Loop
  if (!ui.isOverlayBlockingMovement()) {
    let dx = 0;
    let dz = 0;
    if (keys.KeyW || keys.ArrowUp) dz -= 1;
    if (keys.KeyS || keys.ArrowDown) dz += 1;
    if (keys.KeyA || keys.ArrowLeft) dx -= 1;
    if (keys.KeyD || keys.ArrowRight) dx += 1;

    if (dx !== 0 || dz !== 0) {
      clickTarget = null;
    } else if (clickTarget) {
      const toX = clickTarget.x - state.playerPos.x;
      const toZ = clickTarget.z - state.playerPos.z;
      const dist = Math.hypot(toX, toZ);
      if (dist > 0.35) {
        dx = toX / dist;
        dz = toZ / dist;
      } else {
        clickTarget = null;
      }
    }

    const moving = dx !== 0 || dz !== 0;
    if (moving) {
      const len = Math.hypot(dx, dz);
      dx /= len;
      dz /= len;
      const speed = 7.4;
      const nextX = state.playerPos.x + dx * speed * dt;
      const nextZ = state.playerPos.z + dz * speed * dt;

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

      facingAngle = Math.atan2(dx, dz);
      state.stepCounter += movedDist;

      // Check proximity to cities
      const nearLoc = findNearbyLocation(state.playerPos.x, state.playerPos.z);
      ui.updateNearbyLocation(nearLoc);

      // Random wild encounters (only outside safe city radii & not after unification)
      if (!nearLoc && !state.unified && state.stepCounter > 16.5) {
        state.stepCounter = 0;
        if (Math.random() < 0.62) {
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
  }

  scene3d.render();
}

function findNearbyLocation(x, z) {
  let closest = null;
  let bestDist = 2.65;
  for (const loc of LOCATIONS) {
    const d = Math.hypot(x - loc.x, z - loc.z);
    if (d < bestDist) {
      bestDist = d;
      closest = loc;
    }
  }
  return closest;
}

// Initial preview render setup
syncWorldVisuals();
requestAnimationFrame(gameLoop);

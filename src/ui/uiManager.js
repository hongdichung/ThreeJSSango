import {
  LOCATIONS,
  CHAPTERS,
  FACTION_COLORS,
  MAP_BOUNDS,
  ROAD_SEGMENTS,
  getTerrainAt,
} from '../data/worldData.js';
import { WEAPONS, ARMORS, CONSUMABLES, SIEGE_ENGINES, getShopInventoryForTier } from '../data/items.js';
import {
  FORMATIONS,
  getUnlockedStratagems,
  getUnlockedFormations,
} from '../data/skills.js';
import { getMusouArt, getSteedInfo } from '../engine/characterModels.js';
import { SIDE_QUESTS } from '../engine/gameState.js';
import { getHeroPortraitDataUrl } from './portraits.js';
import { audio } from '../engine/audio.js';

/**
 * UI Manager — supports Desktop + Mobile Responsive HUD, Virtual Touch Controls,
 * Explorable 3D Town HUD, Grand Interactive World Map, 1v1 Duel HUD, Siege Workshop,
 * Hero Portraits, Musou Cut-Ins, Chapter Cinematics, and Side Quests.
 */
export class UIManager {
  constructor(state, scene3d, battle, handlers) {
    this.state = state;
    this.scene3d = scene3d;
    this.battle = battle;
    this.handlers = handlers;

    this.el = {
      titleScreen: document.getElementById('title-screen'),
      btnNewGame: document.getElementById('btn-new-game'),
      btnContinue: document.getElementById('btn-continue-game'),
      overworldHud: document.getElementById('overworld-hud'),
      townHud: document.getElementById('town-hud'),
      battleHud: document.getElementById('battle-hud'),
      battleTop: document.querySelector('.battle-top'),
      battleBottom: document.querySelector('.battle-bottom'),
      duelHud: document.getElementById('duel-hud'),
      duelEPortrait: document.getElementById('duel-e-portrait'),
      duelEName: document.getElementById('duel-e-name'),
      duelEStr: document.getElementById('duel-e-str'),
      duelEHp: document.getElementById('duel-e-hp'),
      duelETroops: document.getElementById('duel-e-troops'),
      duelPPortrait: document.getElementById('duel-p-portrait'),
      duelPName: document.getElementById('duel-p-name'),
      duelPStr: document.getElementById('duel-p-str'),
      duelPHp: document.getElementById('duel-p-hp'),
      duelPTroops: document.getElementById('duel-p-troops'),
      duelRoundBadge: document.getElementById('duel-round-badge'),
      duelLog: document.getElementById('duel-log'),
      duelMomentumFill: document.getElementById('duel-momentum-fill'),
      duelMomentumTxt: document.getElementById('duel-momentum-txt'),
      dcmdHeavy: document.getElementById('dcmd-heavy'),
      dcmdBreak: document.getElementById('dcmd-break'),
      dcmdParry: document.getElementById('dcmd-parry'),
      dcmdFinisher: document.getElementById('dcmd-finisher'),
      touchControls: document.getElementById('touch-controls'),
      btnTouchAction: document.getElementById('btn-touch-action'),
      musouCutin: document.getElementById('musou-cutin'),
      musouCutinImg: document.getElementById('musou-cutin-img'),
      musouCutinHero: document.getElementById('musou-cutin-hero'),
      musouCutinArt: document.getElementById('musou-cutin-art'),
      chapterCinematic: document.getElementById('chapter-cinematic'),
      cinematicYear: document.getElementById('cinematic-year'),
      cinematicTitle: document.getElementById('cinematic-title'),
      cinematicSub: document.getElementById('cinematic-sub'),
      dialogueOverlay: document.getElementById('dialogue-overlay'),
      dialoguePortrait: document.getElementById('dialogue-portrait'),
      dialogueSpeaker: document.getElementById('dialogue-speaker'),
      dialogueProgress: document.getElementById('dialogue-progress'),
      dialogueText: document.getElementById('dialogue-text'),
      btnDialogueNext: document.getElementById('btn-dialogue-next'),
      modalOverlay: document.getElementById('modal-overlay'),
      modalTitle: document.getElementById('modal-title'),
      modalSubtitle: document.getElementById('modal-subtitle'),
      modalTabs: document.getElementById('modal-tabs'),
      modalBody: document.getElementById('modal-body'),
      btnModalClose: document.getElementById('btn-modal-close'),
      popupLayer: document.getElementById('popup-layer'),
      toast: document.getElementById('toast-banner'),
      endingScreen: document.getElementById('ending-screen'),
      endingSummary: document.getElementById('ending-summary'),
      endingStats: document.getElementById('ending-stats'),

      // Overworld HUD (Desktop + Mobile)
      chapterBadge: document.getElementById('hud-chapter-badge'),
      chapterTitle: document.getElementById('hud-chapter-title'),
      chapterYear: document.getElementById('hud-chapter-year'),
      objective: document.getElementById('hud-objective'),
      level: document.getElementById('hud-level'),
      gold: document.getElementById('hud-gold'),
      sp: document.getElementById('hud-sp'),
      territory: document.getElementById('hud-territory'),
      expBar: document.getElementById('hud-exp-bar'),
      tactician: document.getElementById('hud-tactician'),
      formation: document.getElementById('hud-formation'),
      regionName: document.getElementById('hud-region-name'),
      minimapPanel: document.getElementById('minimap-panel'),
      minimapCanvas: document.getElementById('minimap-canvas'),
      partyStrip: document.getElementById('overworld-party-strip'),
      locPrompt: document.getElementById('location-prompt'),
      locPromptName: document.getElementById('loc-prompt-name'),
      locPromptDesc: document.getElementById('loc-prompt-desc'),
      btnEnterLoc: document.getElementById('btn-enter-location'),
      mobChapterBadge: document.getElementById('mob-chapter-badge'),
      mobStatsText: document.getElementById('mob-stats-text'),
      mobObjectivePill: document.getElementById('mob-objective-pill'),

      // Town 3D HUD
      townHudName: document.getElementById('town-hud-name'),
      townHudMeta: document.getElementById('town-hud-meta'),
      townPrompt: document.getElementById('town-interact-prompt'),
      townPromptLabel: document.getElementById('town-prompt-label'),
      townPromptSub: document.getElementById('town-prompt-sub'),
      btnTownInteract: document.getElementById('btn-town-interact'),

      // Battle HUD
      battleTitle: document.getElementById('battle-title'),
      battleEnvBadge: document.getElementById('battle-env-badge'),
      battleEnemyBar: document.getElementById('battle-enemy-bar'),
      battlePartyList: document.getElementById('battle-party-list'),
      battleSpReadout: document.getElementById('battle-sp-readout'),
      battleFormReadout: document.getElementById('battle-form-readout'),
      battleLog: document.getElementById('battle-log'),
      battleActorPrompt: document.getElementById('battle-actor-prompt'),
      battleCmdMain: document.getElementById('battle-commands-main'),
      battleSubmenu: document.getElementById('battle-submenu'),
      bcmdAttack: document.getElementById('bcmd-attack'),
      bcmdMusou: document.getElementById('bcmd-musou'),
      bcmdStratagem: document.getElementById('bcmd-stratagem'),
      bcmdItem: document.getElementById('bcmd-item'),
      bcmdDuel: document.getElementById('bcmd-duel'),
      bcmdSiege: document.getElementById('bcmd-siege'),
      bcmdDefend: document.getElementById('bcmd-defend'),
      bcmdAuto: document.getElementById('bcmd-auto'),
      bcmdRetreat: document.getElementById('bcmd-retreat'),
    };

    this.dialogueQueue = [];
    this.dialogueIndex = 0;
    this.dialogueResolve = null;
    this.nearbyLocation = null;
    this.nearbyTownInteractable = null;
    this.minimapBaseCanvas = null;
    this.worldMapBaseCanvas = null;
    this.battleTargetingMode = null;
    this.toastTimer = null;

    this._prebakeMinimapTerrain();
    this._bindEvents();
    this._updateTouchControlsVisibility();
    window.addEventListener('resize', () => this._updateTouchControlsVisibility());
  }

  _isTouchOrMobile() {
    return window.innerWidth <= 900 || ('ontouchstart' in window && navigator.maxTouchPoints > 0);
  }

  _updateTouchControlsVisibility() {
    const show =
      this._isTouchOrMobile() &&
      !this.isOverlayBlockingMovement() &&
      (this.scene3d.mode === 'overworld' || this.scene3d.mode === 'town');
    this.el.touchControls.classList.toggle('hidden', !show);
  }

  _bindEvents() {
    if (this.state.hasSave()) {
      this.el.btnContinue.classList.remove('hidden');
    }

    this.el.btnNewGame.addEventListener('click', () => {
      audio.sfx('click');
      this.handlers.onStartNew();
    });
    this.el.btnContinue.addEventListener('click', () => {
      audio.sfx('click');
      this.handlers.onContinue();
    });

    const toggleMute = () => {
      const muted = audio.toggleMute();
      const label = muted ? '靜' : '音';
      document.getElementById('btn-mute').textContent = label;
      document.getElementById('btn-mob-mute').textContent = label;
      this.showToast(muted ? '已靜音' : '音效已開啟');
    };
    const quickSave = () => {
      audio.sfx('click');
      this.state.save();
      this.showToast('軍情進度已儲存！');
    };
    const toggleZoom = () => {
      audio.sfx('click');
      const nextZoom = this.scene3d.overworldZoom > 1.35 ? 1.0 : 1.78;
      this.scene3d.setOverworldZoom(nextZoom);
      const label = nextZoom > 1.35 ? '近' : '遠';
      const b1 = document.getElementById('btn-zoom-toggle');
      const b2 = document.getElementById('btn-mob-zoom');
      if (b1) b1.textContent = label;
      if (b2) b2.textContent = label;
      this.showToast(nextZoom > 1.35 ? '切換至廣域鳥瞰視角（可用滾輪微調）' : '切換至近景行軍視角');
    };

    document.getElementById('btn-mute').addEventListener('click', toggleMute);
    document.getElementById('btn-mob-mute').addEventListener('click', toggleMute);
    document.getElementById('btn-quick-save').addEventListener('click', quickSave);
    document.getElementById('btn-mob-save').addEventListener('click', quickSave);
    document.getElementById('btn-zoom-toggle')?.addEventListener('click', toggleZoom);
    document.getElementById('btn-mob-zoom')?.addEventListener('click', toggleZoom);

    document.getElementById('btn-mob-map').addEventListener('click', () => {
      audio.sfx('click');
      this.openWorldMapModal();
    });
    document.getElementById('btn-open-worldmap')?.addEventListener('click', () => {
      audio.sfx('click');
      this.openWorldMapModal();
    });

    this.el.btnEnterLoc.addEventListener('click', () => {
      if (this.nearbyLocation) {
        audio.sfx('click');
        this.handlers.onEnterLocation(this.nearbyLocation);
      }
    });

    // Town 3D HUD Buttons
    document.getElementById('btn-town-exit').addEventListener('click', () => {
      audio.sfx('click');
      this.handlers.onExitTown();
    });
    document.getElementById('btn-town-party').addEventListener('click', () => {
      audio.sfx('click');
      this.openPartyModal();
    });
    this.el.btnTownInteract.addEventListener('click', () => {
      if (this.nearbyTownInteractable) {
        audio.sfx('click');
        this.handlers.onTownInteract(this.nearbyTownInteractable);
      }
    });
    document.querySelectorAll('[data-town-walk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.sfx('click');
        this.handlers.onTownQuickWalk(btn.dataset.townWalk);
      });
    });

    // Touch context action button (triggers city entry OR town NPC/chest/gate interaction!)
    this.el.btnTouchAction.addEventListener('click', () => {
      audio.sfx('click');
      if (this.scene3d.mode === 'town' && this.nearbyTownInteractable) {
        this.handlers.onTownInteract(this.nearbyTownInteractable);
      } else if (this.scene3d.mode === 'overworld' && this.nearbyLocation) {
        this.handlers.onEnterLocation(this.nearbyLocation);
      }
    });

    document.getElementById('btn-menu-worldmap')?.addEventListener('click', () => { audio.sfx('click'); this.openWorldMapModal(); });
    document.getElementById('btn-menu-party').addEventListener('click', () => { audio.sfx('click'); this.openPartyModal(); });
    document.getElementById('btn-menu-tactics').addEventListener('click', () => { audio.sfx('click'); this.openTacticsModal(); });
    document.getElementById('btn-menu-items').addEventListener('click', () => { audio.sfx('click'); this.openItemsModal(); });
    document.getElementById('btn-menu-travel').addEventListener('click', () => { audio.sfx('click'); this.openFastTravelModal(); });
    document.getElementById('btn-menu-chronicle').addEventListener('click', () => { audio.sfx('click'); this.openChronicleModal(); });

    this.el.btnModalClose.addEventListener('click', () => { audio.sfx('click'); this.closeModal(); });
    this.el.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.el.modalOverlay) this.closeModal();
    });

    this.el.btnDialogueNext.addEventListener('click', () => this.advanceDialogue());

    // Battle commands
    this.el.bcmdAttack.addEventListener('click', () => {
      audio.sfx('click');
      this._beginBattleTargetPick({ type: 'attack' });
    });
    this.el.bcmdMusou.addEventListener('click', () => {
      const actor = this.battle.getSelectingUnit();
      if (!actor || actor.musou < 100) return;
      audio.sfx('crit');
      const art = getMusouArt(actor.id);
      if (art.target === 'all_enemies') {
        this.battleTargetingMode = null;
        this.battle.submitCommand({ type: 'musou' });
      } else {
        this._beginBattleTargetPick({ type: 'musou' });
      }
    });
    this.el.bcmdStratagem.addEventListener('click', () => {
      audio.sfx('click');
      this._showBattleStratagemMenu();
    });
    this.el.bcmdItem.addEventListener('click', () => {
      audio.sfx('click');
      this._showBattleItemMenu();
    });
    this.el.bcmdDuel?.addEventListener('click', () => {
      if (!this.battle.canStartDuel()) return;
      audio.sfx('crit');
      this.battleTargetingMode = null;
      this.battle.startDuel();
    });
    this.el.bcmdSiege?.addEventListener('click', () => {
      if (!this.battle.canUseSiege()) return;
      audio.sfx('crit');
      this.battleTargetingMode = null;
      this.battle.triggerSiegeStrike();
    });
    this.el.bcmdDefend.addEventListener('click', () => {
      audio.sfx('click');
      this.battleTargetingMode = null;
      this.battle.submitCommand({ type: 'defend' });
    });
    this.el.bcmdAuto.addEventListener('click', () => {
      audio.sfx('click');
      this.battleTargetingMode = null;
      this.battle.triggerAutoAttack(!this.battle.autoAttack);
    });
    this.el.bcmdRetreat.addEventListener('click', () => {
      audio.sfx('click');
      this.battleTargetingMode = null;
      this.battle.submitCommand({ type: 'retreat' });
    });

    // 1v1 Duel Stance Controls
    this.el.dcmdHeavy?.addEventListener('click', () => this.battle.resolveDuelRound('heavy'));
    this.el.dcmdBreak?.addEventListener('click', () => this.battle.resolveDuelRound('break'));
    this.el.dcmdParry?.addEventListener('click', () => this.battle.resolveDuelRound('parry'));
    this.el.dcmdFinisher?.addEventListener('click', () => this.battle.resolveDuelRound('finisher'));

    document.getElementById('btn-continue-free').addEventListener('click', () => {
      audio.sfx('click');
      this.el.endingScreen.classList.add('hidden');
      this.showOverworldHUD();
      audio.playBGM('overworld');
    });
    document.getElementById('btn-restart-campaign').addEventListener('click', () => {
      audio.sfx('click');
      this.el.endingScreen.classList.add('hidden');
      this.handlers.onStartNew();
    });

    this.el.minimapCanvas.addEventListener('click', () => {
      audio.sfx('click');
      this.el.minimapPanel.classList.remove('mobile-open');
      this.openWorldMapModal();
    });
  }

  isModalOpen() { return !this.el.modalOverlay.classList.contains('hidden'); }
  isDialogueOpen() { return !this.el.dialogueOverlay.classList.contains('hidden'); }
  isTitleOpen() { return !this.el.titleScreen.classList.contains('hidden'); }

  isOverlayBlockingMovement() {
    return (
      this.isTitleOpen() ||
      this.isModalOpen() ||
      this.isDialogueOpen() ||
      !this.el.endingScreen.classList.contains('hidden') ||
      this.battle.active
    );
  }

  showToast(msg) {
    this.el.toast.textContent = msg;
    this.el.toast.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.el.toast.classList.add('hidden');
    }, 2600);
  }

  showOverworldHUD() {
    this.el.titleScreen.classList.add('hidden');
    this.el.battleHud.classList.add('hidden');
    this.el.townHud.classList.add('hidden');
    this.el.overworldHud.classList.remove('hidden');
    this.refreshOverworldHUD();
    this._updateTouchControlsVisibility();
  }

  showTownHUD(loc) {
    this.el.titleScreen.classList.add('hidden');
    this.el.overworldHud.classList.add('hidden');
    this.el.battleHud.classList.add('hidden');
    this.el.townHud.classList.remove('hidden');
    this.refreshTownHUD(loc);
    this._updateTouchControlsVisibility();
  }

  refreshTownHUD(loc) {
    if (!loc) return;
    const c1 = this.state.openedChests?.[`${loc.id}_1`] ? 1 : 0;
    const c2 = this.state.openedChests?.[`${loc.id}_2`] ? 1 : 0;
    this.el.townHudName.textContent = `${loc.name}（${loc.region}）`;
    this.el.townHudMeta.textContent = `軍餉 ${this.state.gold} 金 ｜ 城中寶箱 ${c1 + c2}/2`;
  }

  updateTownInteractable(item) {
    this.nearbyTownInteractable = item;
    if (!item) {
      this.el.townPrompt.classList.add('hidden');
      this.el.btnTouchAction.classList.add('hidden');
      return;
    }
    this.el.townPromptLabel.textContent = item.label;
    this.el.townPromptSub.textContent = item.sublabel || '';
    const shortAction =
      item.type === 'exit' ? '出城' : item.type === 'chest' ? '開箱' : item.type === 'chat' ? '交談' : '進入';
    this.el.btnTownInteract.textContent = `${shortAction} [Enter]`;
    this.el.townPrompt.classList.remove('hidden');

    this.el.btnTouchAction.textContent = shortAction;
    this.el.btnTouchAction.classList.remove('hidden');
  }

  showBattleHUD() {
    this.el.overworldHud.classList.add('hidden');
    this.el.townHud.classList.add('hidden');
    this.el.touchControls.classList.add('hidden');
    this.closeModal();
    this.el.battleHud.classList.remove('hidden');
    this.battleTargetingMode = null;
    this.refreshBattleHUD();
  }

  // =========================================================================
  // OVERWORLD HUD & MINIMAP
  // =========================================================================
  refreshOverworldHUD() {
    const ch = this.state.getCurrentChapterData();
    const prog = this.state.getUnificationProgress();
    const tact = this.state.getTactician();
    const form = this.state.getFormation();

    const chBadge = this.state.unified ? '一統' : `第${ch.chapter}章`;
    this.el.chapterBadge.textContent = chBadge;
    this.el.chapterTitle.textContent = this.state.unified ? '炎漢中興・九州一統' : ch.title.replace(/^第.章：/, '');
    this.el.chapterYear.textContent = ch.year;
    const objTxt = this.state.unified
      ? '四海已定！可自由漫遊神州大地與 3D 城鎮。'
      : ch.objective;
    this.el.objective.textContent = objTxt;

    // Sync mobile slim header
    this.el.mobChapterBadge.textContent = chBadge;
    this.el.mobStatsText.textContent = `Lv.${this.state.level} · ${this.state.gold}金 · SP${this.state.sp}`;
    this.el.mobObjectivePill.textContent = objTxt;

    this.el.level.textContent = `Lv.${this.state.level}`;
    this.el.gold.textContent = `${this.state.gold} 金`;
    this.el.sp.textContent = `${this.state.sp}/${this.state.maxSp}`;
    this.el.territory.textContent = `${prog.owned}/${prog.total}`;
    const expPct = Math.min(100, (this.state.exp / this.state.calcExpToNext()) * 100);
    this.el.expBar.style.width = `${expPct}%`;

    this.el.tactician.textContent = tact ? tact.name : '無';
    this.el.formation.textContent = form.name;

    const party = this.state.getActiveParty();
    this.el.partyStrip.innerHTML = party
      .map((g) => {
        const pct = Math.max(0, Math.min(100, (g.troops / g.maxTroops) * 100));
        return `
          <div class="mini-gen-card">
            <div class="mini-gen-top">
              <span class="mini-gen-name">${g.name}</span>
              <span class="mini-gen-troops">${g.troops}/${g.maxTroops}</span>
            </div>
            <div class="hp-bar"><div class="hp-bar-fill ${pct < 30 ? 'low' : ''}" style="width:${pct}%"></div></div>
          </div>
        `;
      })
      .join('');

    this.drawMinimap();
  }

  updateNearbyLocation(loc) {
    this.nearbyLocation = loc;
    if (!loc) {
      this.el.locPrompt.classList.add('hidden');
      if (this.scene3d.mode === 'overworld') this.el.btnTouchAction.classList.add('hidden');
      return;
    }
    const owner = this.state.cityOwners[loc.id];
    const isFriendly = owner === 'shu';
    const isShrine = loc.type === 'shrine';
    const nextTarget = this.state.getNextTargetLocationId();

    this.el.regionName.textContent = `${loc.region}・${loc.name}`;
    this.el.locPromptName.textContent = loc.name;
    this.el.locPromptDesc.textContent = isFriendly
      ? `進入 3D 實景城鎮漫步（客棧／武防／藥鋪／編所／寶箱）`
      : isShrine
      ? loc.desc
      : `${(FACTION_COLORS[owner] || FACTION_COLORS.neutral).name} 據守${loc.id === nextTarget ? ' ★ 主線戰役' : ''}`;

    const btnWord = isFriendly ? '進城漫步' : isShrine ? '拜訪' : '攻城出戰';
    this.el.btnEnterLoc.textContent = `${btnWord} [Enter]`;
    this.el.locPrompt.classList.remove('hidden');

    if (this.scene3d.mode === 'overworld') {
      this.el.btnTouchAction.textContent = isFriendly ? '進城' : isShrine ? '拜訪' : '攻城';
      this.el.btnTouchAction.classList.remove('hidden');
    }
  }

  _bakeTerrainCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(w, h);

    const colors = {
      water: [20, 62, 86],
      river: [44, 134, 170],
      plain: [96, 142, 74],
      forest: [58, 108, 54],
      road: [188, 162, 118],
      mountain: [108, 99, 88],
    };

    for (let py = 0; py < h; py++) {
      const wz = MAP_BOUNDS.minZ + (py / h) * (MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ);
      for (let px = 0; px < w; px++) {
        const wx = MAP_BOUNDS.minX + (px / w) * (MAP_BOUNDS.maxX - MAP_BOUNDS.minX);
        const t = getTerrainAt(wx, wz);
        const rgb = colors[t] || colors.plain;
        const idx = (py * w + px) * 4;
        img.data[idx] = rgb[0];
        img.data[idx + 1] = rgb[1];
        img.data[idx + 2] = rgb[2];
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  _prebakeMinimapTerrain() {
    this.minimapBaseCanvas = this._bakeTerrainCanvas(256, 204);
  }

  drawMinimap() {
    const canvas = this.el.minimapCanvas;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.drawImage(this.minimapBaseCanvas, 0, 0, w, h);

    const toPx = (x, z) => ({
      px: ((x - MAP_BOUNDS.minX) / (MAP_BOUNDS.maxX - MAP_BOUNDS.minX)) * w,
      py: ((z - MAP_BOUNDS.minZ) / (MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ)) * h,
    });

    const targetId = this.state.getNextTargetLocationId();
    for (const loc of LOCATIONS) {
      const { px, py } = toPx(loc.x, loc.z);
      const owner = this.state.cityOwners[loc.id];
      const col = (FACTION_COLORS[owner] || FACTION_COLORS.neutral).hex;

      if (loc.id === targetId) {
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(px, py, 7.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(px, py, loc.type === 'capital' ? 4.8 : 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff5e0';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    const p = toPx(this.state.playerPos.x, this.state.playerPos.z);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(p.px, p.py, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#14100d';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // =========================================================================
  // STORY DIALOGUE
  // =========================================================================
  playDialogue(lines) {
    if (!lines || lines.length === 0) return Promise.resolve();
    this.dialogueQueue = lines;
    this.dialogueIndex = 0;
    this.el.dialogueOverlay.classList.remove('hidden');
    this._updateTouchControlsVisibility();
    this._renderDialogueLine();
    return new Promise((resolve) => {
      this.dialogueResolve = resolve;
    });
  }

  _renderDialogueLine() {
    const line = this.dialogueQueue[this.dialogueIndex];
    if (!line) return;
    const speaker = line.speaker || '旁白';
    this.el.dialogueSpeaker.textContent = speaker;
    this.el.dialogueProgress.textContent = `${this.dialogueIndex + 1} / ${this.dialogueQueue.length}`;
    this.el.dialogueText.textContent = line.text;
    if (this.el.dialoguePortrait) {
      this.el.dialoguePortrait.src = getHeroPortraitDataUrl(speaker);
    }
  }

  showMusouCutIn(generalId, generalName, artName) {
    if (!this.el.musouCutin) return;
    this.el.musouCutinImg.src = getHeroPortraitDataUrl(generalId || generalName);
    this.el.musouCutinHero.textContent = `${generalName}・無雙亂舞`;
    this.el.musouCutinArt.textContent = artName;
    this.el.musouCutin.classList.remove('hidden');
    const strip = this.el.musouCutin.firstElementChild;
    if (strip) {
      strip.style.animation = 'none';
      void strip.offsetWidth;
      strip.style.animation = '';
    }
    clearTimeout(this._cutinTimer);
    this._cutinTimer = setTimeout(() => {
      this.el.musouCutin.classList.add('hidden');
    }, 1360);
  }

  playChapterCinematic(ch) {
    if (!ch || !this.el.chapterCinematic) return Promise.resolve();
    this.el.cinematicYear.textContent = ch.year;
    this.el.cinematicTitle.textContent = ch.title;
    this.el.cinematicSub.textContent = ch.subtitle;
    this.el.chapterCinematic.classList.remove('hidden');
    this.el.chapterCinematic.style.animation = 'none';
    void this.el.chapterCinematic.offsetWidth;
    this.el.chapterCinematic.style.animation = '';
    audio.sfx('levelup');
    return new Promise((resolve) => {
      const done = () => {
        this.el.chapterCinematic.classList.add('hidden');
        this.el.chapterCinematic.removeEventListener('click', done);
        clearTimeout(timer);
        resolve();
      };
      this.el.chapterCinematic.addEventListener('click', done);
      const timer = setTimeout(done, 2350);
    });
  }

  advanceDialogue() {
    if (!this.isDialogueOpen()) return;
    audio.sfx('click');
    this.dialogueIndex++;
    if (this.dialogueIndex >= this.dialogueQueue.length) {
      this.el.dialogueOverlay.classList.add('hidden');
      this._updateTouchControlsVisibility();
      const done = this.dialogueResolve;
      this.dialogueResolve = null;
      if (done) done();
    } else {
      this._renderDialogueLine();
    }
  }

  // =========================================================================
  // BATTLE HUD (With Dynasty Warriors Musou Gauge & Signature Arts!)
  // =========================================================================
  setBattleLog(msg) {
    this.el.battleLog.textContent = msg;
  }

  spawnBattlePopup(uid, text, styleClass = 'dmg') {
    const pos = this.scene3d.projectBattleUnit(uid);
    const node = document.createElement('div');
    node.className = `float-popup ${styleClass}`;
    node.textContent = text;
    node.style.left = `${pos.x}px`;
    node.style.top = `${pos.y}px`;
    this.el.popupLayer.appendChild(node);
    setTimeout(() => node.remove(), 1100);
  }

  refreshBattleHUD() {
    const envNames = {
      plains: '平原會戰',
      forest: '密林火攻',
      pass: '關隘攻堅',
      city: '城下決戰',
      chibi: '赤壁火水戰',
      palace: '皇城決戰',
    };
    this.el.battleTitle.textContent = this.battle.title;
    this.el.battleEnvBadge.textContent = envNames[this.battle.env] || '野戰';
    this.el.battleSpReadout.textContent = `SP: ${this.state.sp}/${this.state.maxSp}`;
    this.el.battleFormReadout.textContent = this.state.getFormation().name;

    const targetingEnemy =
      this.battleTargetingMode &&
      (this.battleTargetingMode.type === 'attack' ||
        this.battleTargetingMode.type === 'musou' ||
        this.battleTargetingMode.targetSide === 'enemy');

    this.el.battleEnemyBar.innerHTML = this.battle.enemyUnits
      .map((e) => {
        const pct = Math.max(0, Math.min(100, (e.troops / e.maxTroops) * 100));
        const dead = e.troops <= 0;
        return `
          <div class="enemy-card ${dead ? 'dead' : ''} ${targetingEnemy && !dead ? 'targetable' : ''}" data-enemy-uid="${e.uid}">
            <div class="enemy-card-head">
              <span>${e.name}${e.confused > 0 ? '(亂)' : ''}</span>
              ${e.isBoss ? '<span class="boss-tag">大將</span>' : ''}
            </div>
            <div class="hp-bar"><div class="hp-bar-fill enemy" style="width:${pct}%"></div></div>
            <div class="enemy-troop-txt">兵力 ${e.troops}/${e.maxTroops}</div>
          </div>
        `;
      })
      .join('');

    this.el.battleEnemyBar.querySelectorAll('.enemy-card:not(.dead)').forEach((card) => {
      card.addEventListener('click', () => {
        const uid = card.dataset.enemyUid;
        if (this.battleTargetingMode && targetingEnemy) {
          audio.sfx('click');
          const mode = this.battleTargetingMode;
          this.battleTargetingMode = null;
          this.el.battleSubmenu.classList.add('hidden');
          this.el.battleCmdMain.classList.remove('hidden');
          this.battle.submitCommand({ ...mode, targetUid: uid });
        } else if (this.battle.phase === 'selecting' && !this.battle.autoAttack) {
          audio.sfx('click');
          this.battle.submitCommand({ type: 'attack', targetUid: uid });
        }
      });
    });

    const selecting = this.battle.getSelectingUnit();
    this.el.battlePartyList.innerHTML = this.battle.playerUnits
      .map((u) => {
        const pct = Math.max(0, Math.min(100, (u.troops / u.maxTroops) * 100));
        const mPct = Math.max(0, Math.min(100, u.musou || 0));
        const isTurn = selecting && selecting.uid === u.uid;
        return `
          <div class="bp-row ${isTurn ? 'active-turn' : ''} ${u.troops <= 0 ? 'dead' : ''}">
            <span class="bp-name">${u.name}${u.confused > 0 ? '(亂)' : ''}</span>
            <div>
              <div class="hp-bar"><div class="hp-bar-fill ${pct < 30 ? 'low' : ''}" style="width:${pct}%"></div></div>
              <div class="musou-bar"><div class="musou-bar-fill ${mPct >= 100 ? 'full' : ''}" style="width:${mPct}%"></div></div>
            </div>
            <span class="bp-troops">${u.troops}/${u.maxTroops}</span>
          </div>
        `;
      })
      .join('');

    this.el.bcmdAuto.classList.toggle('active', this.battle.autoAttack);
    this.el.bcmdAuto.textContent = this.battle.autoAttack ? '停總攻' : '總攻擊';

    const canCommand = this.battle.phase === 'selecting' && !this.battle.autoAttack;
    [this.el.bcmdAttack, this.el.bcmdStratagem, this.el.bcmdItem, this.el.bcmdDefend, this.el.bcmdRetreat].forEach(
      (b) => (b.disabled = !canCommand)
    );

    // Duel & Siege Button States
    if (this.el.bcmdDuel) {
      const canDuel = this.battle.canStartDuel();
      this.el.bcmdDuel.disabled = !canDuel;
      this.el.bcmdDuel.textContent = this.battle.duelUsed ? '已單挑' : '一騎討';
    }
    if (this.el.bcmdSiege) {
      const canSiege = this.battle.canUseSiege();
      const siege = this.state.equippedSiegeId ? SIEGE_ENGINES[this.state.equippedSiegeId] : null;
      this.el.bcmdSiege.disabled = !canSiege;
      this.el.bcmdSiege.textContent = !siege
        ? '無攻城器'
        : this.battle.siegeUsed
        ? '重器已發'
        : siege.name.slice(0, 4);
    }

    // Musou Button State
    if (selecting) {
      const mVal = Math.floor(selecting.musou || 0);
      const art = getMusouArt(selecting.id);
      const ready = canCommand && mVal >= 100;
      this.el.bcmdMusou.disabled = !ready;
      this.el.bcmdMusou.classList.toggle('ready', ready);
      this.el.bcmdMusou.textContent = ready ? `★ ${art.name.slice(0, 4)}` : `無雙 (${mVal}%)`;
    } else {
      this.el.bcmdMusou.disabled = true;
      this.el.bcmdMusou.classList.remove('ready');
    }

    if (this.battle.autoAttack) {
      this.el.battleActorPrompt.textContent = '★ 全軍總攻擊進行中（集滿無雙將自動施放奧義！）';
      this.el.battleSubmenu.classList.add('hidden');
      this.el.battleCmdMain.classList.remove('hidden');
    } else if (selecting && !this.battleTargetingMode) {
      this.el.battleActorPrompt.textContent = `輪到【${selecting.name}】下令（點敵將快攻／可發起一騎討）`;
      this.el.battleSubmenu.classList.add('hidden');
      this.el.battleCmdMain.classList.remove('hidden');
    } else if (!selecting) {
      this.el.battleActorPrompt.textContent = this.battle.phase === 'duel' ? '陣前一騎討進行中！' : '武將交鋒中……';
      this.el.battleSubmenu.classList.add('hidden');
      this.el.battleCmdMain.classList.remove('hidden');
    }
  }

  updateDuelHUD(duel) {
    if (!this.el.duelHud) return;
    if (!duel) {
      this.el.duelHud.classList.add('hidden');
      this.el.battleTop?.classList.remove('hidden');
      this.el.battleBottom?.classList.remove('hidden');
      return;
    }

    this.el.battleTop?.classList.add('hidden');
    this.el.battleBottom?.classList.add('hidden');
    this.el.duelHud.classList.remove('hidden');

    const { player: p, enemy: e } = duel;
    this.el.duelEPortrait.src = getHeroPortraitDataUrl(e.id || e.name);
    this.el.duelEName.textContent = e.name;
    this.el.duelEStr.textContent = `武 ${e.str}`;
    this.el.duelEHp.style.width = `${Math.max(0, Math.min(100, (e.troops / e.maxTroops) * 100))}%`;
    this.el.duelETroops.textContent = `${e.troops} / ${e.maxTroops}`;

    this.el.duelPPortrait.src = getHeroPortraitDataUrl(p.id || p.name);
    this.el.duelPName.textContent = p.name;
    this.el.duelPStr.textContent = `武 ${p.str}`;
    this.el.duelPHp.style.width = `${Math.max(0, Math.min(100, (p.troops / p.maxTroops) * 100))}%`;
    this.el.duelPTroops.textContent = `${p.troops} / ${p.maxTroops}`;

    this.el.duelRoundBadge.textContent = `第 ${Math.min(duel.round, duel.maxRounds)} / ${duel.maxRounds} 合`;
    this.el.duelLog.textContent = duel.lastMsg || '';
    const mom = Math.floor(duel.pMomentum || 0);
    this.el.duelMomentumFill.style.width = `${mom}%`;
    this.el.duelMomentumTxt.textContent = `${mom}%`;

    const locked = duel.finished || this.battle._duelResolving;
    this.el.dcmdHeavy.disabled = locked;
    this.el.dcmdBreak.disabled = locked;
    this.el.dcmdParry.disabled = locked;
    const finReady = !locked && mom >= 100;
    this.el.dcmdFinisher.disabled = !finReady;
    this.el.dcmdFinisher.classList.toggle('ready', finReady);
  }

  _beginBattleTargetPick(cmd) {
    this.battleTargetingMode = { ...cmd, targetSide: 'enemy' };
    this.el.battleActorPrompt.textContent = cmd.type === 'musou' ? '請選擇無雙奧義目標：' : '請選擇要攻擊的敵將：';
    this.el.battleCmdMain.classList.add('hidden');
    this.el.battleSubmenu.classList.remove('hidden');

    const living = this.battle.enemyUnits.filter((e) => e.troops > 0);
    this.el.battleSubmenu.innerHTML =
      living
        .map(
          (e) => `
        <button class="sub-choice-row" data-pick-uid="${e.uid}">
          <span><strong>${e.name}</strong>${e.isBoss ? ' [大將]' : ''}</span>
          <span>兵力 ${e.troops}/${e.maxTroops}</span>
        </button>`
        )
        .join('') +
      `<button class="sub-choice-row" data-cancel="1">← 返回指令</button>`;

    this._wireSubmenuPickers();
    this.refreshBattleHUD();
  }

  _showBattleStratagemMenu() {
    const tact = this.state.getTactician();
    const tactInt = tact ? this.state.getEffectiveInt(tact) : 60;
    const skills = getUnlockedStratagems(tactInt, this.state.level);

    this.el.battleActorPrompt.textContent = `選擇軍師策略（SP: ${this.state.sp}/${this.state.maxSp}）：`;
    this.el.battleCmdMain.classList.add('hidden');
    this.el.battleSubmenu.classList.remove('hidden');

    this.el.battleSubmenu.innerHTML =
      skills
        .map(
          (sk) => `
        <button class="sub-choice-row" data-skill-id="${sk.id}" ${this.state.sp < sk.spCost ? 'disabled' : ''}>
          <span><strong>${sk.name}</strong> — <small>${sk.desc}</small></span>
          <span>${sk.spCost} SP</span>
        </button>`
        )
        .join('') +
      `<button class="sub-choice-row" data-cancel="1">← 返回指令</button>`;

    this.el.battleSubmenu.querySelectorAll('[data-skill-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.sfx('click');
        const skillId = btn.dataset.skillId;
        const sk = skills.find((s) => s.id === skillId);
        if (sk.target === 'all_enemies' || sk.target === 'all_allies') {
          this.el.battleSubmenu.classList.add('hidden');
          this.el.battleCmdMain.classList.remove('hidden');
          this.battle.submitCommand({ type: 'stratagem', skillId });
        } else if (sk.target === 'single_ally') {
          this._pickBattleAllyTarget({ type: 'stratagem', skillId });
        } else {
          this._beginBattleTargetPick({ type: 'stratagem', skillId });
        }
      });
    });

    this.el.battleSubmenu.querySelector('[data-cancel]')?.addEventListener('click', () => {
      this.battleTargetingMode = null;
      this.el.battleSubmenu.classList.add('hidden');
      this.el.battleCmdMain.classList.remove('hidden');
      this.refreshBattleHUD();
    });
  }

  _showBattleItemMenu() {
    const usable = Object.values(CONSUMABLES).filter(
      (it) => it.type !== 'camp' && it.type !== 'persuade' && (this.state.inventory[it.id] || 0) > 0
    );

    this.el.battleActorPrompt.textContent = '選擇戰鬥道具：';
    this.el.battleCmdMain.classList.add('hidden');
    this.el.battleSubmenu.classList.remove('hidden');

    if (usable.length === 0) {
      this.el.battleSubmenu.innerHTML =
        `<div class="card-meta">行囊中暫無可用戰鬥丹藥。</div>` +
        `<button class="sub-choice-row" data-cancel="1">← 返回指令</button>`;
    } else {
      this.el.battleSubmenu.innerHTML =
        usable
          .map(
            (it) => `
          <button class="sub-choice-row" data-item-id="${it.id}">
            <span><strong>${it.name}</strong> — <small>${it.desc}</small></span>
            <span>×${this.state.inventory[it.id]}</span>
          </button>`
          )
          .join('') +
        `<button class="sub-choice-row" data-cancel="1">← 返回指令</button>`;
    }

    this.el.battleSubmenu.querySelectorAll('[data-item-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.sfx('click');
        const itemId = btn.dataset.itemId;
        const item = CONSUMABLES[itemId];
        if (item.type === 'heal_sp') {
          this.el.battleSubmenu.classList.add('hidden');
          this.el.battleCmdMain.classList.remove('hidden');
          this.battle.submitCommand({ type: 'item', itemId });
        } else {
          this._pickBattleAllyTarget({ type: 'item', itemId });
        }
      });
    });

    this.el.battleSubmenu.querySelector('[data-cancel]')?.addEventListener('click', () => {
      this.battleTargetingMode = null;
      this.el.battleSubmenu.classList.add('hidden');
      this.el.battleCmdMain.classList.remove('hidden');
      this.refreshBattleHUD();
    });
  }

  _pickBattleAllyTarget(cmd) {
    this.el.battleActorPrompt.textContent = '選擇施放對象（我方武將）：';
    this.el.battleSubmenu.innerHTML =
      this.battle.playerUnits
        .map(
          (u) => `
        <button class="sub-choice-row" data-ally-uid="${u.uid}">
          <span><strong>${u.name}</strong></span>
          <span>兵力 ${u.troops}/${u.maxTroops}</span>
        </button>`
        )
        .join('') +
      `<button class="sub-choice-row" data-cancel="1">← 返回</button>`;

    this.el.battleSubmenu.querySelectorAll('[data-ally-uid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.sfx('click');
        this.el.battleSubmenu.classList.add('hidden');
        this.el.battleCmdMain.classList.remove('hidden');
        this.battle.submitCommand({ ...cmd, targetUid: btn.dataset.allyUid });
      });
    });
    this.el.battleSubmenu.querySelector('[data-cancel]')?.addEventListener('click', () => {
      this.battleTargetingMode = null;
      this.el.battleSubmenu.classList.add('hidden');
      this.el.battleCmdMain.classList.remove('hidden');
      this.refreshBattleHUD();
    });
  }

  _wireSubmenuPickers() {
    this.el.battleSubmenu.querySelectorAll('[data-pick-uid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.sfx('click');
        const mode = this.battleTargetingMode;
        this.battleTargetingMode = null;
        this.el.battleSubmenu.classList.add('hidden');
        this.el.battleCmdMain.classList.remove('hidden');
        this.battle.submitCommand({ ...mode, targetUid: btn.dataset.pickUid });
      });
    });
    this.el.battleSubmenu.querySelector('[data-cancel]')?.addEventListener('click', () => {
      this.battleTargetingMode = null;
      this.el.battleSubmenu.classList.add('hidden');
      this.el.battleCmdMain.classList.remove('hidden');
      this.refreshBattleHUD();
    });
  }

  // =========================================================================
  // MODALS (Opened directly by 3D Town NPCs or Overworld Dock!)
  // =========================================================================
  _openModal(title, subtitle, tabs = null) {
    this.el.modalTitle.textContent = title;
    this.el.modalSubtitle.textContent = subtitle || '';
    if (tabs && tabs.length > 0) {
      this.el.modalTabs.classList.remove('hidden');
      this.el.modalTabs.innerHTML = tabs
        .map(
          (t, idx) =>
            `<button class="tab-btn ${idx === 0 ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`
        )
        .join('');
    } else {
      this.el.modalTabs.classList.add('hidden');
      this.el.modalTabs.innerHTML = '';
    }
    this.el.modalOverlay.classList.remove('hidden');
    this._updateTouchControlsVisibility();
  }

  closeModal() {
    this.el.modalOverlay.classList.add('hidden');
    if (this.scene3d.mode === 'town' && this.scene3d.townBuilder.currentLoc) {
      this.refreshTownHUD(this.scene3d.townBuilder.currentLoc);
    } else {
      this.refreshOverworldHUD();
    }
    this._updateTouchControlsVisibility();
  }

  /**
   * Open a specific town building/NPC service modal directly (e.g. 'hall' | 'inn' | 'equip' | 'items' | 'barracks')
   */
  openTownServiceModal(loc, initialTab = 'hall') {
    this.state.lastFriendlyCityId = loc.id;
    const tabs = [
      { id: 'hall', label: '太守府情報' },
      { id: 'inn', label: '客棧宿屋' },
      { id: 'equip', label: '武防工坊' },
      { id: 'items', label: '軍資藥鋪' },
      { id: 'barracks', label: '編所點將' },
    ];
    this._openModal(`${loc.name}`, `${loc.region}・${loc.desc}`, tabs);

    const renderTab = (tabId) => {
      this.el.modalTabs.querySelectorAll('.tab-btn').forEach((b) =>
        b.classList.toggle('active', b.dataset.tab === tabId)
      );
      if (tabId === 'hall') this._renderTownHall(loc);
      else if (tabId === 'inn') this._renderTownInn(loc);
      else if (tabId === 'equip') this._renderTownEquipShop(loc);
      else if (tabId === 'items') this._renderTownItemShop(loc);
      else if (tabId === 'barracks') this._renderPartyBody();
    };

    this.el.modalTabs.querySelectorAll('.tab-btn').forEach((b) => {
      b.addEventListener('click', () => {
        audio.sfx('click');
        renderTab(b.dataset.tab);
      });
    });

    renderTab(initialTab);
  }

  _renderTownHall(loc) {
    const ch = this.state.getCurrentChapterData();
    const questHtml = SIDE_QUESTS.map((q) => {
      const claimed = !!this.state.claimedQuests?.[q.id];
      const ready = !claimed && q.check(this.state);
      return `
        <div class="card-box ${ready ? 'highlight' : ''}">
          <div class="card-head">
            <span>${q.title}</span>
            ${claimed ? '<span class="tag-badge green">已領賞</span>' : ready ? '<span class="tag-badge">可領賞！</span>' : '<span class="tag-badge">進行中</span>'}
          </div>
          <div class="card-meta">${q.desc}<br/>賞賜：<strong style="color:#e1b860">${q.rewardLabel}</strong></div>
          ${ready ? `<button class="btn-imperial btn-jade btn-sm" data-claim-quest="${q.id}">領取賞賜</button>` : ''}
        </div>
      `;
    }).join('');

    this.el.modalBody.innerHTML = `
      <div class="npc-box">${loc.npcQuote}</div>
      <div class="card-box">
        <div class="card-head">
          <span>當前主線目標（${ch.title}）</span>
          <span class="tag-badge">${ch.year}</span>
        </div>
        <p class="card-meta">${this.state.unified ? '天下已定，四海承平！' : ch.objective}</p>
        <div class="card-actions">
          <button id="town-save-btn" class="btn-imperial btn-primary btn-sm">紀錄軍情（存檔）</button>
        </div>
      </div>
      <div class="card-head"><span>太守府・支線懸賞榜</span></div>
      <div class="grid-2">${questHtml}</div>
    `;
    document.getElementById('town-save-btn').addEventListener('click', () => {
      audio.sfx('click');
      this.state.save();
      this.showToast(`已於【${loc.name}】完成存檔！`);
    });
    this.el.modalBody.querySelectorAll('[data-claim-quest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.claimQuest;
        if (this.state.claimSideQuest(qid)) {
          audio.sfx('levelup');
          this.state.save();
          this.refreshTownHUD(loc);
          this.showToast('★ 懸賞任務完成！已領取豐厚神兵與賞賜！');
          this._renderTownHall(loc);
        }
      });
    });
  }

  _renderTownInn(loc) {
    const cost = loc.innCost;
    this.el.modalBody.innerHTML = `
      <div class="card-box">
        <div class="card-head">
          <span>${loc.name}・大漢客棧</span>
          <span class="tag-badge">軍餉：${this.state.gold} 金</span>
        </div>
        <p class="card-meta">花費 <strong>${cost} 金</strong> 歇息一宿，完全恢復所有武將兵力、復活潰散武將並補滿謀略點 (SP)。</p>
        <div class="card-actions">
          <button id="btn-rest-inn" class="btn-imperial btn-jade" ${this.state.gold < cost ? 'disabled' : ''}>
            宿屋休整（${cost} 金）
          </button>
        </div>
      </div>
    `;
    document.getElementById('btn-rest-inn').addEventListener('click', () => {
      if (this.state.gold < cost) return;
      this.state.gold -= cost;
      this.state.fullRestoreParty();
      audio.sfx('heal');
      this.refreshTownHUD(loc);
      this.showToast('全軍兵力與謀略點已完全恢復！');
      this._renderTownInn(loc);
    });
  }

  _renderTownEquipShop(loc) {
    const inv = getShopInventoryForTier(loc.shopTier);
    const party = this.state.getActiveParty();
    const generalOptions = party
      .map((g) => `<option value="${g.id}">${g.name}（武:${g.str} 智:${g.int}）</option>`)
      .join('');

    this.el.modalBody.innerHTML = `
      <div class="card-box">
        <div class="card-head">
          <span>軍餉：${this.state.gold} 金</span>
          <label>裝備武將：
            <select id="shop-target-gen" class="select-inline">${generalOptions}</select>
          </label>
        </div>
      </div>
      <div class="card-head"><span>神兵利器（武器）</span></div>
      <div class="grid-2">
        ${inv.weapons
          .map(
            (w) => `
          <div class="card-box">
            <div class="card-head">
              <span>${w.name}</span>
              <span class="tag-badge">${w.price} 金</span>
            </div>
            <div class="card-meta">攻擊 +${w.atk}${w.intBonus ? `　智力 +${w.intBonus}` : ''}</div>
            <button class="btn-imperial btn-primary btn-sm" data-buy-weapon="${w.id}" ${this.state.gold < w.price ? 'disabled' : ''}>購買並裝備</button>
          </div>`
          )
          .join('')}
      </div>
      <div class="card-head"><span>護身戰鎧（防具）</span></div>
      <div class="grid-2">
        ${inv.armors
          .map(
            (a) => `
          <div class="card-box">
            <div class="card-head">
              <span>${a.name}</span>
              <span class="tag-badge">${a.price} 金</span>
            </div>
            <div class="card-meta">防禦 +${a.def}${a.intBonus ? `　智力 +${a.intBonus}` : ''}</div>
            <button class="btn-imperial btn-secondary btn-sm" data-buy-armor="${a.id}" ${this.state.gold < a.price ? 'disabled' : ''}>購買並裝備</button>
          </div>`
          )
          .join('')}
      </div>
      <div class="card-head"><span>攻城重器製造與部署（3D 戰場支援）</span></div>
      <div class="grid-2">
        ${(inv.siege || [])
          .map((s) => {
            const owned = !!this.state.ownedSiege?.[s.id];
            const equipped = this.state.equippedSiegeId === s.id;
            return `
              <div class="card-box ${equipped ? 'highlight' : ''}">
                <div class="card-head">
                  <span>${s.name}</span>
                  ${equipped ? '<span class="tag-badge green">已部署</span>' : owned ? '<span class="tag-badge">已擁有</span>' : `<span class="tag-badge">${s.price} 金</span>`}
                </div>
                <div class="card-meta">${s.desc}</div>
                ${
                  equipped
                    ? `<button class="btn-imperial btn-jade btn-sm" disabled>戰場部署中</button>`
                    : owned
                    ? `<button class="btn-imperial btn-primary btn-sm" data-equip-siege="${s.id}">部署出陣</button>`
                    : `<button class="btn-imperial btn-primary btn-sm" data-buy-siege="${s.id}" ${this.state.gold < s.price ? 'disabled' : ''}>打造並部署（${s.price} 金）</button>`
                }
              </div>`;
          })
          .join('')}
      </div>
    `;

    this.el.modalBody.querySelectorAll('[data-buy-weapon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = WEAPONS[btn.dataset.buyWeapon];
        const gid = document.getElementById('shop-target-gen').value;
        const g = this.state.roster[gid];
        if (!w || !g || this.state.gold < w.price) return;
        this.state.gold -= w.price;
        g.weaponId = w.id;
        audio.sfx('click');
        this.refreshTownHUD(loc);
        this.showToast(`${g.name} 裝備了【${w.name}】！`);
        this._renderTownEquipShop(loc);
      });
    });

    this.el.modalBody.querySelectorAll('[data-buy-armor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const a = ARMORS[btn.dataset.buyArmor];
        const gid = document.getElementById('shop-target-gen').value;
        const g = this.state.roster[gid];
        if (!a || !g || this.state.gold < a.price) return;
        this.state.gold -= a.price;
        g.armorId = a.id;
        audio.sfx('click');
        this.refreshTownHUD(loc);
        this.showToast(`${g.name} 穿上了【${a.name}】！`);
        this._renderTownEquipShop(loc);
      });
    });

    this.el.modalBody.querySelectorAll('[data-buy-siege]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = SIEGE_ENGINES[btn.dataset.buySiege];
        if (!s || this.state.gold < s.price) return;
        this.state.gold -= s.price;
        this.state.ownedSiege = this.state.ownedSiege || {};
        this.state.ownedSiege[s.id] = true;
        this.state.equippedSiegeId = s.id;
        audio.sfx('levelup');
        this.state.save();
        this.refreshTownHUD(loc);
        this.showToast(`★ 成功打造【${s.name}】並部署至 3D 戰場！`);
        this._renderTownEquipShop(loc);
      });
    });

    this.el.modalBody.querySelectorAll('[data-equip-siege]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = SIEGE_ENGINES[btn.dataset.equipSiege];
        if (!s || !this.state.ownedSiege?.[s.id]) return;
        this.state.equippedSiegeId = s.id;
        audio.sfx('click');
        this.showToast(`已切換戰場攻城重器為【${s.name}】！`);
        this._renderTownEquipShop(loc);
      });
    });
  }

  _renderTownItemShop(loc) {
    const { items } = getShopInventoryForTier(loc.shopTier);
    this.el.modalBody.innerHTML = `
      <div class="card-head"><span>軍資藥鋪（軍餉：${this.state.gold} 金）</span></div>
      <div class="grid-2">
        ${items
          .map(
            (it) => `
          <div class="card-box">
            <div class="card-head">
              <span>${it.name} <small>(×${this.state.inventory[it.id] || 0})</small></span>
              <span class="tag-badge">${it.price} 金</span>
            </div>
            <div class="card-meta">${it.desc}</div>
            <button class="btn-imperial btn-primary btn-sm" data-buy-item="${it.id}" ${this.state.gold < it.price ? 'disabled' : ''}>購買 ×1</button>
          </div>`
          )
          .join('')}
      </div>
    `;
    this.el.modalBody.querySelectorAll('[data-buy-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const it = CONSUMABLES[btn.dataset.buyItem];
        if (!it || this.state.gold < it.price) return;
        this.state.gold -= it.price;
        this.state.inventory[it.id] = (this.state.inventory[it.id] || 0) + 1;
        audio.sfx('click');
        this.refreshTownHUD(loc);
        this.showToast(`購入【${it.name}】！`);
        this._renderTownItemShop(loc);
      });
    });
  }

  openPartyModal() {
    this._openModal('隊伍與編所點將', '最多 5 名武將出陣；每位名將皆擁有專屬三國無雙奧義！');
    this._renderPartyBody();
  }

  _renderPartyBody() {
    const active = this.state.getActiveParty();
    const reserve = this.state.getReserveGenerals();
    const tactId = this.state.tacticianId;

    const renderCard = (g, isActive) => {
      const w = WEAPONS[g.weaponId];
      const a = ARMORS[g.armorId];
      const steed = getSteedInfo(g.id);
      const art = getMusouArt(g.id);
      const isTact = g.id === tactId;
      const portraitUrl = getHeroPortraitDataUrl(g.id);
      return `
        <div class="card-box ${isActive ? 'highlight' : ''}">
          <div class="party-card-top">
            <img class="party-portrait" src="${portraitUrl}" alt="${g.name}" />
            <div style="flex:1;min-width:0">
              <div class="card-head" style="margin-bottom:2px">
                <span>${g.name}</span>
                ${isTact ? '<span class="tag-badge green">現任軍師</span>' : isActive ? '<span class="tag-badge">出陣中</span>' : ''}
              </div>
              <div style="font-size:0.74rem;color:var(--text-muted)">${g.title}</div>
            </div>
          </div>
          <div class="card-meta">
            兵力：<strong>${g.troops}/${g.maxTroops}</strong> ｜ 武:${g.str} 智:${this.state.getEffectiveInt(g)} 速:${g.spd}<br/>
            武：${w ? w.name : '無'} ｜ 甲：${a ? a.name : '無'} ｜ 騎：${steed ? steed.name : '步戰'}<br/>
            無雙奧義：<strong style="color:#facc15">${art.name}</strong>
          </div>
          <div class="card-actions">
            ${!isTact ? `<button class="btn-imperial btn-secondary btn-sm" data-set-tact="${g.id}">任命軍師</button>` : ''}
            ${isActive && active.length > 1 ? `<button class="btn-imperial btn-secondary btn-sm" data-bench="${g.id}">調入預備</button>` : ''}
            ${!isActive && active.length < 5 ? `<button class="btn-imperial btn-primary btn-sm" data-deploy="${g.id}">編入出陣</button>` : ''}
          </div>
        </div>
      `;
    };

    this.el.modalBody.innerHTML = `
      <div class="card-head"><span>出陣主力（${active.length} / 5）</span></div>
      <div class="grid-2">${active.map((g) => renderCard(g, true)).join('')}</div>
      <div class="card-head"><span>編所預備武將（${reserve.length} 名）</span></div>
      <div class="grid-2">
        ${reserve.length > 0 ? reserve.map((g) => renderCard(g, false)).join('') : '<div class="card-meta">隨章節推進可招募趙雲、徐庶、諸葛亮、孫尚香、黃忠、魏延、龐統、馬超、姜維等三國名將！</div>'}
      </div>
    `;

    this.el.modalBody.querySelectorAll('[data-set-tact]').forEach((b) => {
      b.addEventListener('click', () => {
        audio.sfx('click');
        this.state.setTactician(b.dataset.setTact);
        this.showToast(`已任命【${this.state.roster[b.dataset.setTact].name}】為全軍軍師！`);
        this.refreshOverworldHUD();
        this._renderPartyBody();
      });
    });
    this.el.modalBody.querySelectorAll('[data-bench]').forEach((b) => {
      b.addEventListener('click', () => {
        audio.sfx('click');
        this.state.removePartyMember(b.dataset.bench);
        this.handlers.onPartyChanged();
        this._renderPartyBody();
      });
    });
    this.el.modalBody.querySelectorAll('[data-deploy]').forEach((b) => {
      b.addEventListener('click', () => {
        audio.sfx('click');
        this.state.addPartyMember(b.dataset.deploy);
        this.handlers.onPartyChanged();
        this._renderPartyBody();
      });
    });
  }

  openTacticsModal() {
    const tact = this.state.getTactician();
    const tactInt = tact ? this.state.getEffectiveInt(tact) : 60;
    const unlockedForms = getUnlockedFormations(tactInt, this.state.level);
    const unlockedSkills = getUnlockedStratagems(tactInt, this.state.level);

    this._openModal(
      '軍師策略與陣型',
      `現任軍師：${tact ? `${tact.name}（智力 ${tactInt}）` : '無'} ｜ 全軍等級 Lv.${this.state.level}`
    );

    this.el.modalBody.innerHTML = `
      <div class="card-head"><span>佈陣切換</span></div>
      <div class="grid-2">
        ${Object.values(FORMATIONS)
          .map((f) => {
            const unlocked = unlockedForms.some((u) => u.id === f.id);
            const active = this.state.formationId === f.id;
            return `
              <div class="card-box ${active ? 'highlight' : ''}">
                <div class="card-head">
                  <span>${f.name}</span>
                  ${active ? '<span class="tag-badge green">佈陣中</span>' : unlocked ? '' : `<span class="tag-badge">需智${f.reqInt}/Lv.${f.reqLevel}</span>`}
                </div>
                <div class="card-meta">${f.desc}</div>
                <button class="btn-imperial ${active ? 'btn-jade' : 'btn-primary'} btn-sm" data-set-form="${f.id}" ${!unlocked || active ? 'disabled' : ''}>
                  ${active ? '已啟用' : unlocked ? '切換此陣' : '尚未領悟'}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
      <div class="card-head"><span>已領悟策略（${unlockedSkills.length} 項）</span></div>
      <div class="grid-2">
        ${unlockedSkills
          .map(
            (s) => `
          <div class="card-box">
            <div class="card-head"><span>${s.name}</span><span class="tag-badge">${s.spCost} SP</span></div>
            <div class="card-meta">${s.desc}</div>
          </div>`
          )
          .join('')}
      </div>
    `;

    this.el.modalBody.querySelectorAll('[data-set-form]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.sfx('click');
        this.state.formationId = btn.dataset.setForm;
        this.showToast(`全軍切換為【${FORMATIONS[this.state.formationId].name}】！`);
        this.refreshOverworldHUD();
        this.openTacticsModal();
      });
    });
  }

  openItemsModal() {
    this._openModal('行囊與軍資道具', '於大地圖中使用丹藥恢復兵力，或使用野營帳全軍紮營。');
    const party = this.state.getActiveParty();
    const opts = party.map((g) => `<option value="${g.id}">${g.name}（${g.troops}/${g.maxTroops}）</option>`).join('');

    const owned = Object.values(CONSUMABLES).filter((it) => (this.state.inventory[it.id] || 0) > 0);
    this.el.modalBody.innerHTML = `
      <div class="card-box">
        <label>使用對象：<select id="item-target-gen" class="select-inline">${opts}</select></label>
      </div>
      <div class="grid-2">
        ${
          owned.length > 0
            ? owned
                .map(
                  (it) => `
              <div class="card-box">
                <div class="card-head"><span>${it.name}</span><span class="tag-badge">×${this.state.inventory[it.id]}</span></div>
                <div class="card-meta">${it.desc}</div>
                ${
                  it.type === 'persuade'
                    ? '<span class="tag-badge green">戰勝名將時自動生效</span>'
                    : `<button class="btn-imperial btn-jade btn-sm" data-use-item="${it.id}">使用</button>`
                }
              </div>`
                )
                .join('')
            : '<div class="card-meta">目前行囊空空如也，可進入 3D 城鎮藥鋪補給。</div>'
        }
      </div>
    `;

    this.el.modalBody.querySelectorAll('[data-use-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gid = document.getElementById('item-target-gen').value;
        const res = this.state.useConsumable(btn.dataset.useItem, gid);
        audio.sfx(res.ok ? 'heal' : 'click');
        this.showToast(res.msg);
        this.refreshOverworldHUD();
        this.openItemsModal();
      });
    });
  }

  openWorldMapModal() {
    this._openModal(
      '神州大輿圖（132×108 擴大版版圖）',
      '點擊地圖上任意城池可檢視勢力、神行傳送或自動行軍導航！'
    );
    if (!this.worldMapBaseCanvas) {
      this.worldMapBaseCanvas = this._bakeTerrainCanvas(740, 560);
    }

    const nextTargetId = this.state.getNextTargetLocationId();
    let selectedLoc = LOCATIONS.find((l) => l.id === nextTargetId) || LOCATIONS[0];

    this.el.modalBody.innerHTML = `
      <div class="worldmap-wrap">
        <div class="worldmap-canvas-frame">
          <canvas id="worldmap-canvas" width="740" height="560"></canvas>
        </div>
        <div id="worldmap-info-bar" class="worldmap-info-bar"></div>
      </div>
    `;

    const canvas = document.getElementById('worldmap-canvas');
    const infoBar = document.getElementById('worldmap-info-bar');
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    const toPx = (x, z) => ({
      px: ((x - MAP_BOUNDS.minX) / (MAP_BOUNDS.maxX - MAP_BOUNDS.minX)) * w,
      py: ((z - MAP_BOUNDS.minZ) / (MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ)) * h,
    });

    const renderMap = () => {
      ctx.drawImage(this.worldMapBaseCanvas, 0, 0, w, h);

      // Draw crisp imperial road lines
      ctx.strokeStyle = 'rgba(246, 224, 174, 0.48)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([6, 4]);
      for (const [x1, z1, x2, z2] of ROAD_SEGMENTS) {
        const a = toPx(x1, z1);
        const b = toPx(x2, z2);
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // River & Region calligraphy watermarks
      ctx.font = 'bold 14px "Noto Serif TC", serif';
      ctx.fillStyle = 'rgba(186, 232, 248, 0.85)';
      ctx.textAlign = 'center';
      ctx.fillText('～ 黃 河 ～', w * 0.42, h * 0.29);
      ctx.fillText('～ 長 江 ～', w * 0.52, h * 0.72);
      ctx.fillStyle = 'rgba(246, 236, 215, 0.55)';
      ctx.font = 'bold 13px "Noto Serif TC", serif';
      ctx.fillText('東 海', w * 0.93, h * 0.42);
      ctx.fillText('西 涼 群 山', w * 0.11, h * 0.28);

      // Draw 16 Historic Cities with labels
      for (const loc of LOCATIONS) {
        const { px, py } = toPx(loc.x, loc.z);
        const owner = this.state.cityOwners[loc.id];
        const fInfo = FACTION_COLORS[owner] || FACTION_COLORS.neutral;
        const isTarget = loc.id === nextTargetId;
        const isSelected = selectedLoc && loc.id === selectedLoc.id;

        if (isTarget) {
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(px, py, 14, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (isSelected) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(px, py, 18, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = fInfo.hex;
        ctx.beginPath();
        ctx.arc(px, py, loc.type === 'capital' ? 8.5 : 6.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff6e0';
        ctx.lineWidth = 2;
        ctx.stroke();

        // City name plaque
        ctx.font = 'bold 13px "Noto Serif TC", serif';
        ctx.textAlign = 'center';
        const labelY = py - (loc.type === 'capital' ? 14 : 12);
        ctx.fillStyle = 'rgba(18, 13, 10, 0.82)';
        const tw = ctx.measureText(loc.name).width + 10;
        ctx.fillRect(px - tw / 2, labelY - 12, tw, 16);
        ctx.fillStyle = isTarget ? '#fef08a' : '#f6ecd7';
        ctx.fillText(loc.name, px, labelY + 1);
      }

      // Live Player Army Marker
      const p = toPx(this.state.playerPos.x, this.state.playerPos.z);
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(p.px, p.py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#14100d';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.font = 'bold 12px "Noto Sans TC", sans-serif';
      ctx.fillStyle = '#86efac';
      ctx.fillText('★我軍', p.px, p.py + 19);
    };

    const renderInfo = () => {
      if (!selectedLoc) return;
      const owner = this.state.cityOwners[selectedLoc.id];
      const fInfo = FACTION_COLORS[owner] || FACTION_COLORS.neutral;
      const canTeleport = owner === 'shu' || (selectedLoc.id === 'wolonggang' && this.state.completedSteps?.ch4_wolonggang);
      infoBar.innerHTML = `
        <div class="worldmap-info-text">
          <strong>${selectedLoc.name}</strong>
          <span class="tag-badge ${owner === 'shu' ? 'green' : ''}">${selectedLoc.region}・${fInfo.name}</span>
          ${selectedLoc.id === nextTargetId ? '<span class="tag-badge">★ 當前主線目標</span>' : ''}
          <p>${selectedLoc.desc}</p>
        </div>
        <div class="card-actions">
          ${canTeleport ? `<button id="wm-btn-tp" class="btn-imperial btn-jade btn-sm">神行傳送</button>` : ''}
          <button id="wm-btn-nav" class="btn-imperial btn-primary btn-sm">行軍導航</button>
        </div>
      `;

      document.getElementById('wm-btn-tp')?.addEventListener('click', () => {
        audio.sfx('magic');
        const target = selectedLoc;
        this.closeModal();
        this.handlers.onFastTravel(target);
      });
      document.getElementById('wm-btn-nav')?.addEventListener('click', () => {
        audio.sfx('click');
        const target = selectedLoc;
        this.closeModal();
        this.handlers.onWorldMapNavigate?.(target);
      });
    };

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * w;
      const cy = ((e.clientY - rect.top) / rect.height) * h;

      let best = null;
      let bestDist = 36;
      for (const loc of LOCATIONS) {
        const { px, py } = toPx(loc.x, loc.z);
        const d = Math.hypot(cx - px, cy - py);
        if (d < bestDist) {
          bestDist = d;
          best = loc;
        }
      }
      if (best) {
        audio.sfx('click');
        selectedLoc = best;
        renderMap();
        renderInfo();
      }
    });

    renderMap();
    renderInfo();
  }

  openFastTravelModal() {
    this._openModal('神行縮地・城池傳送', '瞬間傳送至任何已收復的我軍城池！');
    const cities = this.state.getLiberatedCities();
    this.el.modalBody.innerHTML = `
      <div class="grid-2">
        ${cities
          .map(
            (c) => `
          <div class="card-box">
            <div class="card-head"><span>${c.name}</span><span class="tag-badge green">${c.region}</span></div>
            <div class="card-meta">${c.desc}</div>
            <button class="btn-imperial btn-primary btn-sm" data-travel-id="${c.id}">神行前往</button>
          </div>`
          )
          .join('')}
      </div>
    `;

    this.el.modalBody.querySelectorAll('[data-travel-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.sfx('magic');
        const loc = LOCATIONS.find((l) => l.id === btn.dataset.travelId);
        this.closeModal();
        if (loc) this.handlers.onFastTravel(loc);
      });
    });
  }

  openChronicleModal() {
    this._openModal('三國征戰紀略（黃巾之亂 → 天下歸一）', '檢視八大歷史章節進度與即時存檔');
    this.el.modalBody.innerHTML = `
      <div class="grid-2">
        ${CHAPTERS.map((ch) => {
          const done = this.state.unified || this.state.chapter > ch.chapter;
          const curr = !this.state.unified && this.state.chapter === ch.chapter;
          return `
            <div class="card-box ${curr ? 'highlight' : ''}">
              <div class="card-head">
                <span>${ch.title}</span>
                ${done ? '<span class="tag-badge green">已平定</span>' : curr ? '<span class="tag-badge">進行中</span>' : '<span class="tag-badge">未開啟</span>'}
              </div>
              <div class="card-meta">${ch.year} — ${ch.subtitle}</div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="card-actions">
        <button id="btn-chron-save" class="btn-imperial btn-primary btn-sm">立即存檔</button>
      </div>
    `;
    document.getElementById('btn-chron-save').addEventListener('click', () => {
      audio.sfx('click');
      this.state.save();
      this.showToast('進度已儲存！');
    });
  }

  showUnificationEnding() {
    this.el.overworldHud.classList.add('hidden');
    this.el.townHud.classList.add('hidden');
    this.el.battleHud.classList.add('hidden');
    this.el.touchControls.classList.add('hidden');
    this.closeModal();
    audio.playBGM('victory');

    const generalCount = Object.keys(this.state.roster).length;
    this.el.endingSummary.textContent =
      '自中平元年涿郡桃園起兵平黃巾，歷虎牢、徐州、赤壁、平荊南、定西川、奪漢中、北伐長安、收建業、克許昌——大漢江山終於重歸一統，史冊永載千秋偉業！';
    this.el.endingStats.innerHTML = `
      <div class="stat-pill"><span>最終軍等</span><strong>Lv.${this.state.level}</strong></div>
      <div class="stat-pill"><span>麾下名將</span><strong>${generalCount} 位</strong></div>
      <div class="stat-pill"><span>勝仗紀錄</span><strong>${this.state.battlesWon} 戰</strong></div>
    `;
    this.el.endingScreen.classList.remove('hidden');
  }
}

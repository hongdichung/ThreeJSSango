import { ENEMY_TEMPLATES } from '../data/generals.js';
import { STRATAGEMS } from '../data/skills.js';
import { CONSUMABLES } from '../data/items.js';
import { audio } from './audio.js';

/**
 * 吞食天地 (Destiny of an Emperor) Turn-Based Tactical Battle Engine
 * - Troop-scaled physical attacks (兵力越多攻擊越猛!)
 * - Formations (陣型加成 / 白馬陣連擊)
 * - Stratagems (火計/水計/落雷/疑心/暗殺/完復/免擊)
 * - Terrain element bonus (赤壁火攻 +35%!)
 * - Auto-Battle (總攻擊) mode
 */

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export class BattleEngine {
  constructor(gameState, scene3d, callbacks) {
    this.state = gameState;
    this.scene3d = scene3d;
    this.cb = callbacks; // { onLog, onPopup, onUpdateUI, onBattleEnd }
    this.active = false;
    this.isBossBattle = false;
    this.env = 'plains';
    this.title = '';
    this.playerUnits = [];
    this.enemyUnits = [];
    this.turnOrder = [];
    this.pendingCommands = [];
    this.currentSelectingIdx = 0;
    this.autoAttack = false;
    this.partyShieldTurns = 0;
    this.phase = 'idle'; // 'selecting' | 'executing' | 'ended'
  }

  start({ enemies, env = 'plains', title = '遭遇戰', isBoss = false }) {
    this.active = true;
    this.isBossBattle = isBoss;
    this.env = env;
    this.title = title;
    this.autoAttack = false;
    this.partyShieldTurns = 0;
    this.phase = 'selecting';

    // Build Player Battle Units from active party
    this.playerUnits = this.state.getActiveParty().map((g, idx) => ({
      uid: `p_${idx}_${g.id}`,
      side: 'player',
      ref: g,
      id: g.id,
      name: g.name,
      str: g.str,
      int: this.state.getEffectiveInt(g),
      spd: g.spd,
      atk: this.state.getEffectiveAtk(g),
      def: this.state.getEffectiveDef(g),
      troops: g.troops,
      maxTroops: g.maxTroops,
      appearance: g.appearance,
      weaponType: g.weaponType,
      confused: 0,
      defending: false,
    }));

    // Build Enemy Battle Units from templates
    this.enemyUnits = enemies.map((enemyId, idx) => {
      const tmpl = ENEMY_TEMPLATES[enemyId] || ENEMY_TEMPLATES.yt_soldier;
      return {
        uid: `e_${idx}_${tmpl.id}`,
        side: 'enemy',
        id: tmpl.id,
        name: tmpl.name,
        str: tmpl.str,
        int: tmpl.int,
        spd: tmpl.spd,
        atk: tmpl.str + Math.floor(tmpl.troops * 0.015),
        def: Math.floor(tmpl.str * 0.55 + tmpl.int * 0.2),
        troops: tmpl.troops,
        maxTroops: tmpl.troops,
        exp: tmpl.exp,
        gold: tmpl.gold,
        skills: tmpl.skills || [],
        isBoss: !!tmpl.isBoss,
        appearance: tmpl.appearance,
        weaponType: tmpl.weaponType,
        confused: 0,
        defending: false,
      };
    });

    // Launch 3D Battle Arena
    this.scene3d.setupBattleArena(env, this.playerUnits, this.enemyUnits);
    this.playerUnits.forEach((u) => {
      if (u.troops <= 0) this.scene3d.markUnitDefeated(u.uid, true);
    });

    audio.playBGM(isBoss ? 'boss' : 'battle');
    this.cb.onLog(`【${title}】開戰！請下達我軍指令！`);
    this._startCommandPhase();
  }

  _startCommandPhase() {
    if (!this.active) return;
    this.phase = 'selecting';
    this.pendingCommands = [];
    this.currentSelectingIdx = this._findNextLivingPlayerIndex(0);

    if (this.currentSelectingIdx === -1) {
      this._finishBattle(false);
      return;
    }

    if (this.autoAttack) {
      this._queueAutoAttackCommands();
      return;
    }

    const activeUnit = this.playerUnits[this.currentSelectingIdx];
    this.scene3d.highlightBattleUnit(activeUnit.uid);
    this.cb.onUpdateUI();
  }

  _findNextLivingPlayerIndex(startIdx) {
    for (let i = startIdx; i < this.playerUnits.length; i++) {
      if (this.playerUnits[i].troops > 0) return i;
    }
    return -1;
  }

  getSelectingUnit() {
    if (this.phase !== 'selecting') return null;
    return this.playerUnits[this.currentSelectingIdx] || null;
  }

  /**
   * Submit command for the currently selected player general
   * cmd: { type: 'attack' | 'stratagem' | 'item' | 'defend' | 'retreat', targetUid?, skillId?, itemId? }
   */
  submitCommand(cmd) {
    if (this.phase !== 'selecting') return;
    const actor = this.playerUnits[this.currentSelectingIdx];
    if (!actor) return;

    if (cmd.type === 'retreat') {
      this._attemptRetreat();
      return;
    }

    this.pendingCommands.push({ actor, ...cmd });
    const nextIdx = this._findNextLivingPlayerIndex(this.currentSelectingIdx + 1);
    if (nextIdx === -1) {
      this._executeRound();
    } else {
      this.currentSelectingIdx = nextIdx;
      this.scene3d.highlightBattleUnit(this.playerUnits[nextIdx].uid);
      this.cb.onUpdateUI();
    }
  }

  triggerAutoAttack(toggle = true) {
    this.autoAttack = toggle;
    if (this.autoAttack && this.phase === 'selecting') {
      this._queueAutoAttackCommands();
    } else {
      this.cb.onUpdateUI();
    }
  }

  _queueAutoAttackCommands() {
    this.pendingCommands = [];
    for (const u of this.playerUnits) {
      if (u.troops > 0) {
        this.pendingCommands.push({ actor: u, type: 'attack', autoTarget: true });
      }
    }
    this._executeRound();
  }

  async _attemptRetreat() {
    if (this.isBossBattle) {
      this.cb.onLog('此乃關鍵戰役，全軍將士豈可臨陣退縮！（可改採策略與補血反攻）');
      return;
    }
    this.phase = 'executing';
    this.cb.onLog('鳴金收兵！我軍順利撤離戰場！');
    await wait(550);
    this._syncTroopsBack();
    this.active = false;
    this.scene3d.returnToOverworld();
    this.cb.onBattleEnd({ victory: false, retreated: true });
  }

  async _executeRound() {
    this.phase = 'executing';
    this.scene3d.highlightBattleUnit(null);
    this.cb.onUpdateUI();

    const form = this.state.getFormation();

    // Reset defending flag
    this.playerUnits.forEach((u) => (u.defending = false));
    this.enemyUnits.forEach((u) => (u.defending = false));

    // Build enemy AI actions
    const enemyActions = this.enemyUnits
      .filter((e) => e.troops > 0)
      .map((e) => this._decideEnemyAction(e));

    // Combine all actions and sort by Speed (with formation speed modifier)
    const allActions = [...this.pendingCommands, ...enemyActions];
    allActions.sort((a, b) => {
      const spdA = a.actor.spd * (a.actor.side === 'player' ? form.spdMod : 1) + Math.random() * 12;
      const spdB = b.actor.spd * (b.actor.side === 'player' ? form.spdMod : 1) + Math.random() * 12;
      return spdB - spdA;
    });

    for (const action of allActions) {
      if (!this.active) return;
      const actor = action.actor;
      if (actor.troops <= 0) continue;

      // Check victory/defeat mid-round
      if (this._checkEnded()) return;

      this.scene3d.highlightBattleUnit(actor.uid);

      // Handle confusion status (疑心計)
      if (actor.confused > 0) {
        actor.confused--;
        this.cb.onLog(`${actor.name} 陷入疑心混亂，無法行動！`);
        this.cb.onPopup(actor.uid, '混亂！', 'status');
        await wait(520);
        continue;
      }

      if (action.type === 'defend') {
        actor.defending = true;
        this.cb.onLog(`${actor.name} 舉盾固守陣線！`);
        this.cb.onPopup(actor.uid, '防禦', 'buff');
        await wait(380);
      } else if (action.type === 'attack') {
        await this._execPhysicalAttack(actor, action);
        // White Horse / Eight Trigrams double-strike chance!
        if (
          actor.side === 'player' &&
          form.doubleStrike > 0 &&
          Math.random() < form.doubleStrike &&
          !this._checkEnded()
        ) {
          this.cb.onLog(`【${form.name}】疾風連擊！${actor.name} 趁勢追加一擊！`);
          await this._execPhysicalAttack(actor, { ...action, autoTarget: true });
        }
      } else if (action.type === 'stratagem') {
        await this._execStratagem(actor, action);
      } else if (action.type === 'item') {
        await this._execItem(actor, action);
      }

      this._syncTroopsBack();
      this.cb.onUpdateUI();
      if (this._checkEnded()) return;
    }

    // Decrement party shield turns
    if (this.partyShieldTurns > 0) {
      this.partyShieldTurns--;
      if (this.partyShieldTurns === 0) {
        this.cb.onLog('我軍【免擊計】防護效果結束。');
      }
    }

    if (!this._checkEnded()) {
      this._startCommandPhase();
    }
  }

  _decideEnemyAction(enemy) {
    const livingPlayers = this.playerUnits.filter((p) => p.troops > 0);
    if (livingPlayers.length === 0) return { actor: enemy, type: 'defend' };

    // Use a stratagem 32% of the time if enemy has skills
    if (enemy.skills && enemy.skills.length > 0 && Math.random() < 0.34) {
      const skillId = enemy.skills[Math.floor(Math.random() * enemy.skills.length)];
      const sk = STRATAGEMS[skillId];
      if (sk) {
        if (sk.type === 'heal') {
          const hurtAlly = this.enemyUnits
            .filter((e) => e.troops > 0)
            .sort((a, b) => a.troops / a.maxTroops - b.troops / b.maxTroops)[0];
          if (hurtAlly && hurtAlly.troops / hurtAlly.maxTroops < 0.65) {
            return { actor: enemy, type: 'stratagem', skillId, targetUid: hurtAlly.uid };
          }
        } else {
          const target = livingPlayers[Math.floor(Math.random() * livingPlayers.length)];
          return { actor: enemy, type: 'stratagem', skillId, targetUid: target.uid };
        }
      }
    }

    // Otherwise physical attack (favoring lowest HP slightly)
    const target =
      Math.random() < 0.35
        ? livingPlayers.sort((a, b) => a.troops - b.troops)[0]
        : livingPlayers[Math.floor(Math.random() * livingPlayers.length)];
    return { actor: enemy, type: 'attack', targetUid: target.uid };
  }

  async _execPhysicalAttack(actor, action) {
    const opponents = actor.side === 'player' ? this.enemyUnits : this.playerUnits;
    const livingOpps = opponents.filter((o) => o.troops > 0);
    if (livingOpps.length === 0) return;

    let target = livingOpps.find((o) => o.uid === action.targetUid);
    if (!target || action.autoTarget) {
      target = livingOpps[0];
    }

    const form = this.state.getFormation();
    const atkMod = actor.side === 'player' ? form.atkMod : 1;
    const defMod = target.side === 'player' ? form.defMod : 1;

    // Classic 吞食天地 Troop-Scaled Formula:
    // Higher current troop count boosts attack power!
    const troopFactor = Math.sqrt(Math.max(100, actor.troops)) * 0.42;
    const raw = (actor.atk * atkMod * 1.42 + troopFactor * 3.1) - target.def * defMod * 0.52;
    let dmg = Math.max(18, Math.floor(raw * (0.9 + Math.random() * 0.22)));

    // Crit chance based on speed & strength
    const isCrit = Math.random() < (actor.side === 'player' ? 0.14 : 0.08);
    if (isCrit) dmg = Math.floor(dmg * 1.55);

    if (target.defending) dmg = Math.floor(dmg * 0.5);
    if (target.side === 'player' && this.partyShieldTurns > 0) dmg = Math.floor(dmg * 0.65);

    this.scene3d.playAttackAnim(actor.uid, target.uid);
    await wait(240);

    audio.sfx(isCrit ? 'crit' : 'hit');
    this.scene3d.playHitAnim(target.uid, 'slash');
    target.troops = Math.max(0, target.troops - dmg);
    if (target.troops <= 0) {
      this.scene3d.markUnitDefeated(target.uid, true);
    }

    const critLabel = isCrit ? '會心一擊！' : '';
    this.cb.onLog(`${actor.name} 攻擊 ${target.name}！${critLabel}造成 ${dmg} 兵力損傷！`);
    this.cb.onPopup(target.uid, isCrit ? `會心 -${dmg}` : `-${dmg}`, isCrit ? 'crit' : 'dmg');
    await wait(380);
  }

  async _execStratagem(actor, action) {
    const skill = STRATAGEMS[action.skillId];
    if (!skill) return;

    if (actor.side === 'player') {
      if (this.state.sp < skill.spCost) {
        this.cb.onLog(`謀略點不足！${actor.name} 改為普通攻擊。`);
        await this._execPhysicalAttack(actor, { ...action, autoTarget: true });
        return;
      }
      this.state.sp -= skill.spCost;
    }

    const form = this.state.getFormation();
    const stratMod = actor.side === 'player' ? form.stratMod : 1;
    const allies = actor.side === 'player' ? this.playerUnits : this.enemyUnits;
    const enemies = actor.side === 'player' ? this.enemyUnits : this.playerUnits;

    // Terrain elemental synergy (e.g. Red Cliffs / Forest bonus for Fire!)
    let envMod = 1.0;
    if (skill.element === 'fire' && (this.env === 'chibi' || this.env === 'forest')) envMod = 1.35;
    if (skill.element === 'water' && this.env === 'chibi') envMod = 1.3;

    this.cb.onLog(`${actor.name} 施展策略【${skill.name}】！`);
    audio.sfx(skill.type === 'heal' || skill.type === 'buff' ? 'heal' : 'magic');
    await wait(260);

    if (skill.type === 'heal') {
      const targets =
        skill.target === 'all_allies'
          ? allies.filter((u) => u.troops > 0)
          : [allies.find((u) => u.uid === action.targetUid && u.troops > 0) || allies.find((u) => u.troops > 0)].filter(Boolean);

      for (const t of targets) {
        const healAmt = Math.floor(t.maxTroops * skill.power);
        t.troops = Math.min(t.maxTroops, t.troops + healAmt);
        this.scene3d.playHitAnim(t.uid, 'heal');
        this.cb.onPopup(t.uid, `+${healAmt}`, 'heal');
      }
      this.cb.onLog(`我軍士氣大振，兵力獲得恢復！`);
    } else if (skill.type === 'buff') {
      if (actor.side === 'player') {
        this.partyShieldTurns = 3;
      }
      for (const t of allies.filter((u) => u.troops > 0)) {
        this.scene3d.playHitAnim(t.uid, 'buff');
        this.cb.onPopup(t.uid, '免擊護盾', 'buff');
      }
    } else if (skill.type === 'status') {
      const target =
        enemies.find((e) => e.uid === action.targetUid && e.troops > 0) ||
        enemies.find((e) => e.troops > 0);
      if (target) {
        const chance = Math.min(0.85, Math.max(0.25, skill.power + (actor.int - target.int) * 0.008));
        this.scene3d.playHitAnim(target.uid, 'mind');
        if (Math.random() < chance) {
          target.confused = 2;
          this.cb.onLog(`${target.name} 中了【${skill.name}】，陷入混亂！`);
          this.cb.onPopup(target.uid, '疑心混亂！', 'status');
        } else {
          this.cb.onLog(`${target.name} 識破了【${skill.name}】！`);
          this.cb.onPopup(target.uid, '識破', 'status');
        }
      }
    } else if (skill.type === 'assassinate') {
      const target =
        enemies.find((e) => e.uid === action.targetUid && e.troops > 0) ||
        enemies.find((e) => e.troops > 0);
      if (target) {
        this.scene3d.playHitAnim(target.uid, 'mind');
        const intDiff = actor.int - target.int;
        if (!target.isBoss && Math.random() < Math.min(0.75, 0.35 + intDiff * 0.01)) {
          target.troops = 0;
          this.scene3d.markUnitDefeated(target.uid, true);
          this.cb.onLog(`奇兵暗襲！${target.name} 被一擊擊潰！`);
          this.cb.onPopup(target.uid, '暗殺擊破！', 'crit');
        } else {
          const dmg = Math.floor((actor.int * 4.5 + this.state.level * 22) * stratMod);
          target.troops = Math.max(0, target.troops - dmg);
          if (target.troops <= 0) this.scene3d.markUnitDefeated(target.uid, true);
          this.cb.onLog(`暗襲重創 ${target.name}，造成 ${dmg} 兵力損傷！`);
          this.cb.onPopup(target.uid, `-${dmg}`, 'crit');
        }
      }
    } else {
      // Elemental Damage Stratagem
      const targets =
        skill.target === 'all_enemies'
          ? enemies.filter((e) => e.troops > 0)
          : [enemies.find((e) => e.uid === action.targetUid && e.troops > 0) || enemies.find((e) => e.troops > 0)].filter(Boolean);

      for (const t of targets) {
        const intScale = actor.int * 2.6 + (actor.side === 'player' ? this.state.level * 18 : t.maxTroops * 0.04);
        const resist = t.int * 0.65;
        let dmg = Math.max(
          35,
          Math.floor((intScale - resist) * skill.power * stratMod * envMod * (0.92 + Math.random() * 0.18))
        );
        if (t.side === 'player' && this.partyShieldTurns > 0) dmg = Math.floor(dmg * 0.65);

        t.troops = Math.max(0, t.troops - dmg);
        if (t.troops <= 0) this.scene3d.markUnitDefeated(t.uid, true);
        this.scene3d.playHitAnim(t.uid, skill.element);
        this.cb.onPopup(t.uid, `-${dmg}`, 'magic');
      }
      const bonusNote = envMod > 1.05 ? '（地形相助，威力大增！）' : '';
      this.cb.onLog(`【${skill.name}】席捲敵陣！${bonusNote}`);
    }

    await wait(480);
  }

  async _execItem(actor, action) {
    const item = CONSUMABLES[action.itemId];
    if (!item) return;
    const targetUnit =
      this.playerUnits.find((u) => u.uid === action.targetUid) || actor;

    // Sync before applying item so GameState has latest troops
    this._syncTroopsBack();
    const res = this.state.useConsumable(action.itemId, targetUnit.id);
    if (res.ok) {
      audio.sfx('heal');
      // Refresh troop values from roster
      for (const u of this.playerUnits) {
        u.troops = u.ref.troops;
        this.scene3d.markUnitDefeated(u.uid, u.troops <= 0);
      }
      this.scene3d.playHitAnim(targetUnit.uid, 'heal');
      this.cb.onLog(res.msg);
      this.cb.onPopup(targetUnit.uid, item.name, 'heal');
    } else {
      this.cb.onLog(res.msg);
    }
    await wait(450);
  }

  _syncTroopsBack() {
    for (const u of this.playerUnits) {
      u.ref.troops = Math.max(0, Math.min(u.ref.maxTroops, u.troops));
    }
  }

  _checkEnded() {
    const enemiesAlive = this.enemyUnits.some((e) => e.troops > 0);
    const playersAlive = this.playerUnits.some((p) => p.troops > 0);
    if (!enemiesAlive) {
      this._finishBattle(true);
      return true;
    }
    if (!playersAlive) {
      this._finishBattle(false);
      return true;
    }
    return false;
  }

  async _finishBattle(victory) {
    if (this.phase === 'ended') return;
    this.phase = 'ended';
    this._syncTroopsBack();

    if (victory) {
      const totalExp = this.enemyUnits.reduce((sum, e) => sum + (e.exp || 50), 0);
      const totalGold = this.enemyUnits.reduce((sum, e) => sum + (e.gold || 40), 0);
      const res = this.state.gainRewards(totalExp, totalGold);
      audio.playBGM('victory');
      if (res.leveledUp) audio.sfx('levelup');

      this.cb.onLog(
        `大獲全勝！獲得經驗值 ${totalExp}、軍餉 ${totalGold} 金！` +
          (res.leveledUp ? ` ★ 全軍晉升至 Lv.${res.newLevel}！兵力上限大幅提升！` : '')
      );
      this.cb.onUpdateUI();
      await wait(1400);

      this.active = false;
      this.scene3d.returnToOverworld();
      this.cb.onBattleEnd({
        victory: true,
        exp: totalExp,
        gold: totalGold,
        leveledUp: res.leveledUp,
        newLevel: res.newLevel,
      });
    } else {
      this.cb.onLog('我軍兵力耗盡，暫且撤回後方城池重整旗鼓……');
      this.cb.onUpdateUI();
      await wait(1400);

      // Classic 吞食天地 defeat handling: return to last friendly city, keep EXP/items, lose 25% gold
      this.state.gold = Math.floor(this.state.gold * 0.75);
      this.state.fullRestoreParty();
      this.active = false;
      this.scene3d.returnToOverworld();
      this.cb.onBattleEnd({ victory: false, retreated: false });
    }
  }
}

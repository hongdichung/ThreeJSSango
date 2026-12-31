import { ENEMY_TEMPLATES, PLAYABLE_GENERALS, RECRUITABLE_BOSS_MAP } from '../data/generals.js';
import { STRATAGEMS } from '../data/skills.js';
import { CONSUMABLES, SIEGE_ENGINES } from '../data/items.js';
import { getMusouArt } from './characterModels.js';
import { audio } from './audio.js';

/**
 * 吞食天地 × 三國無雙 Turn-Based Tactical Battle Engine
 * - Troop-scaled physical attacks (兵力越高攻擊越強)
 * - Dynasty Warriors Musou Rage Gauge (0–100%) & Signature 無雙奧義
 * - 3D 一騎討 (1v1 Heroic Duel with 3-stance clash & Finisher)
 * - 3D Siege Engine Battlefield Strikes (霹靂投石車 / 諸葛元戎連弩 / 神機木牛流馬)
 * - Classic 吞食天地 Post-Battle Rival General Persuasion & Recruitment (名將招降)
 * - Formations, Stratagems + Terrain Synergy, Auto-Battle
 */

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export class BattleEngine {
  constructor(gameState, scene3d, callbacks) {
    this.state = gameState;
    this.scene3d = scene3d;
    this.cb = callbacks;
    this.active = false;
    this.isBossBattle = false;
    this.env = 'plains';
    this.title = '';
    this.playerUnits = [];
    this.enemyUnits = [];
    this.pendingCommands = [];
    this.currentSelectingIdx = 0;
    this.autoAttack = false;
    this.partyShieldTurns = 0;
    this.siegeUsed = false;
    this.duelUsed = false;
    this.activeDuel = null;
    this._duelResolving = false;
    this.phase = 'idle';
  }

  start({ enemies, env = 'plains', title = '遭遇戰', isBoss = false }) {
    this.active = true;
    this.isBossBattle = isBoss;
    this.env = env;
    this.title = title;
    this.autoAttack = false;
    this.partyShieldTurns = 0;
    this.siegeUsed = false;
    this.duelUsed = false;
    this.activeDuel = null;
    this._duelResolving = false;
    this.phase = 'selecting';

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
      musou: 45, // Starts with fighting spirit charged partway for fun Musou bursts!
      appearance: g.appearance,
      weaponType: g.weaponType,
      confused: 0,
      defending: false,
    }));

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

    this.scene3d.setupBattleArena(env, this.playerUnits, this.enemyUnits, this.state.equippedSiegeId);
    this.playerUnits.forEach((u) => {
      if (u.troops <= 0) this.scene3d.markUnitDefeated(u.uid, true);
    });
    if (this.cb.onDuelUpdate) this.cb.onDuelUpdate(null);

    audio.playBGM(isBoss ? 'boss' : 'battle');
    const siegeNote = this.state.equippedSiegeId && SIEGE_ENGINES[this.state.equippedSiegeId]
      ? `（【${SIEGE_ENGINES[this.state.equippedSiegeId].name}】已部署就緒！）`
      : '';
    this.cb.onLog(`【${title}】開戰！集滿無雙值可釋放奧義，亦可發起「一騎討」單挑！${siegeNote}`);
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

  canUseSiege() {
    return (
      this.active &&
      this.phase === 'selecting' &&
      !this.autoAttack &&
      !this.siegeUsed &&
      !!this.state.equippedSiegeId &&
      !!SIEGE_ENGINES[this.state.equippedSiegeId]
    );
  }

  async triggerSiegeStrike() {
    if (!this.canUseSiege()) return;
    const siegeId = this.state.equippedSiegeId;
    const siege = SIEGE_ENGINES[siegeId];
    this.siegeUsed = true;
    this.phase = 'executing';
    this.cb.onUpdateUI();

    this.cb.onLog(`★【攻城重器】啟動【${siege.name}】轟擊全軍戰場！`);
    this.scene3d.playSiegeStrikeAnim(siegeId);
    audio.sfx(siegeId === 'muniu_liuma' ? 'heal' : 'crit');
    await wait(580);

    if (siegeId === 'muniu_liuma') {
      for (const ally of this.playerUnits.filter((u) => u.troops > 0)) {
        const heal = Math.floor(ally.maxTroops * siege.power);
        ally.troops = Math.min(ally.maxTroops, ally.troops + heal);
        ally.musou = Math.min(100, (ally.musou || 0) + 30);
        this.scene3d.playHitAnim(ally.uid, 'heal');
        this.cb.onPopup(ally.uid, `+${heal} / 無雙+30%`, 'heal');
      }
      this.state.sp = Math.min(this.state.maxSp, this.state.sp + (siege.spRestore || 18));
      this.cb.onLog(`【神機木牛流馬】運糧馳援！全軍兵力大增、SP +${siege.spRestore || 18}、無雙值暴漲！`);
    } else {
      const livingEnemies = this.enemyUnits.filter((e) => e.troops > 0);
      for (const t of livingEnemies) {
        const base = siegeId === 'zhuge_nu'
          ? (this.state.level * 34 + 180) * siege.power - t.def * 0.15
          : (this.state.level * 28 + 140) * siege.power - t.def * 0.35;
        const dmg = Math.max(85, Math.floor(base * (0.94 + Math.random() * 0.14)));
        t.troops = Math.max(0, t.troops - dmg);
        if (t.troops <= 0) this.scene3d.markUnitDefeated(t.uid, true);
        if (siege.stunChance && t.troops > 0 && Math.random() < siege.stunChance) {
          t.confused = 2;
        }
        this.scene3d.playHitAnim(t.uid, siege.vfx);
        this.cb.onPopup(t.uid, `重器 -${dmg}`, 'crit');
      }
      this.cb.onLog(`【${siege.name}】火力覆蓋敵陣，敵軍陣腳大亂！`);
    }

    this._syncTroopsBack();
    this.cb.onUpdateUI();
    await wait(520);

    if (!this._checkEnded()) {
      this.phase = 'selecting';
      const cur = this.playerUnits[this.currentSelectingIdx];
      if (cur) this.scene3d.highlightBattleUnit(cur.uid);
      this.cb.onUpdateUI();
    }
  }

  _findDuelTarget() {
    const living = this.enemyUnits.filter((e) => e.troops > 0);
    if (living.length === 0) return null;
    const boss = living.find((e) => e.isBoss);
    if (boss) return boss;
    return [...living].sort((a, b) => b.str - a.str)[0];
  }

  canStartDuel() {
    return (
      this.active &&
      this.phase === 'selecting' &&
      !this.autoAttack &&
      !this.duelUsed &&
      !!this.getSelectingUnit() &&
      !!this._findDuelTarget()
    );
  }

  startDuel() {
    if (!this.canStartDuel()) return;
    const player = this.getSelectingUnit();
    const enemy = this._findDuelTarget();
    if (!player || !enemy) return;

    this.duelUsed = true;
    this.phase = 'duel';
    this._duelResolving = false;
    this.activeDuel = {
      player,
      enemy,
      round: 1,
      maxRounds: 3,
      pMomentum: 40,
      pDmgDealt: 0,
      eDmgDealt: 0,
      lastMsg: `${player.name} 拍馬殺入戰圈，向【${enemy.name}】發起一騎討！請選招式（猛攻克破防・破防克架招・架招克猛攻）`,
      finished: false,
    };

    audio.sfx('encounter');
    this.scene3d.enterDuelMode(player.uid, enemy.uid);
    this.cb.onLog(`★【一騎討】${player.name} 與 ${enemy.name} 展開陣前單挑！`);
    this.cb.onUpdateUI();
    if (this.cb.onDuelUpdate) this.cb.onDuelUpdate(this.activeDuel);
  }

  async resolveDuelRound(stance) {
    if (this.phase !== 'duel' || !this.activeDuel || this._duelResolving) return;
    const d = this.activeDuel;
    if (stance === 'finisher' && d.pMomentum < 100) return;

    this._duelResolving = true;
    const p = d.player;
    const e = d.enemy;

    const stanceLabel = { heavy: '猛攻', break: '破防', parry: '架招', finisher: '無雙一閃' };
    const aiPool = ['heavy', 'break', 'parry'];
    const eStance = aiPool[Math.floor(Math.random() * aiPool.length)];

    let outcome = 'tie';
    if (stance === 'finisher') {
      outcome = 'finisher';
    } else if (
      (stance === 'heavy' && eStance === 'break') ||
      (stance === 'break' && eStance === 'parry') ||
      (stance === 'parry' && eStance === 'heavy')
    ) {
      outcome = 'player_win';
    } else if (stance !== eStance) {
      outcome = 'enemy_win';
    }

    this.scene3d.playDuelClashAnim(p.uid, e.uid, outcome);
    audio.sfx(outcome === 'finisher' || outcome === 'player_win' ? 'crit' : 'hit');
    await wait(340);

    const pBase = Math.max(45, Math.floor(p.atk * 1.45 + p.str * 1.15 - e.def * 0.3));
    const eBase = Math.max(30, Math.floor(e.atk * 1.05 + e.str * 0.75 - p.def * 0.45));

    if (outcome === 'finisher') {
      const dmg = Math.floor(pBase * 2.55);
      e.troops = Math.max(0, e.troops - dmg);
      d.pDmgDealt += dmg;
      d.pMomentum = 0;
      this.scene3d.playHitAnim(e.uid, 'slash_gold');
      this.cb.onPopup(e.uid, `一閃 -${dmg}`, 'crit');
      d.lastMsg = `★【無雙一閃】${p.name} 斬破 ${e.name} 陣勢，重創 ${dmg} 兵力！`;
    } else if (outcome === 'player_win') {
      const dmg = Math.floor(pBase * 1.48);
      e.troops = Math.max(0, e.troops - dmg);
      d.pDmgDealt += dmg;
      d.pMomentum = Math.min(100, d.pMomentum + 45);
      this.scene3d.playHitAnim(e.uid, 'slash_gold');
      this.cb.onPopup(e.uid, `破招 -${dmg}`, 'crit');
      d.lastMsg = `${p.name}「${stanceLabel[stance]}」克制 ${e.name}「${stanceLabel[eStance]}」！重創 ${dmg} 兵力！`;
    } else if (outcome === 'tie') {
      const pd = Math.floor(pBase * 0.78);
      const ed = Math.floor(eBase * 0.55);
      e.troops = Math.max(0, e.troops - pd);
      p.troops = Math.max(1, p.troops - ed);
      d.pDmgDealt += pd;
      d.eDmgDealt += ed;
      d.pMomentum = Math.min(100, d.pMomentum + 30);
      this.scene3d.playHitAnim(e.uid, 'slash');
      this.cb.onPopup(e.uid, `-${pd}`, 'dmg');
      this.cb.onPopup(p.uid, `-${ed}`, 'dmg');
      d.lastMsg = `雙方皆出「${stanceLabel[stance]}」兵器相交火星四濺！（敵 -${pd} ／ 我 -${ed}）`;
    } else {
      const pd = Math.floor(pBase * 0.35);
      const ed = Math.floor(eBase * 1.05);
      e.troops = Math.max(0, e.troops - pd);
      p.troops = Math.max(0, p.troops - ed);
      d.pDmgDealt += pd;
      d.eDmgDealt += ed;
      d.pMomentum = Math.min(100, d.pMomentum + 25);
      this.scene3d.playHitAnim(p.uid, 'slash');
      this.cb.onPopup(p.uid, `被破招 -${ed}`, 'crit');
      d.lastMsg = `${e.name}「${stanceLabel[eStance]}」反制了我方「${stanceLabel[stance]}」！（我 -${ed} ／ 敵 -${pd}）`;
    }

    if (e.troops <= 0) this.scene3d.markUnitDefeated(e.uid, true);
    if (p.troops <= 0) this.scene3d.markUnitDefeated(p.uid, true);
    this._syncTroopsBack();

    const duelOver = e.troops <= 0 || p.troops <= 0 || d.round >= d.maxRounds || stance === 'finisher';
    if (duelOver) {
      d.finished = true;
      const playerWon = e.troops <= 0 || (p.troops > 0 && d.pDmgDealt >= d.eDmgDealt);
      if (playerWon) {
        this.state.duelsWon = (this.state.duelsWon || 0) + 1;
        for (const ally of this.playerUnits.filter((u) => u.troops > 0)) {
          ally.musou = Math.min(100, (ally.musou || 0) + 32);
        }
        d.lastMsg += ` ★ 單挑大勝！全軍士氣暴漲，全員無雙值 +32%！`;
        this.cb.onLog(`★【一騎討大勝】${p.name} 陣前立威，全軍無雙鬥氣大幅提升！`);
        audio.sfx('levelup');
      } else {
        d.lastMsg += ` 單挑收兵！雙方各回本陣續戰！`;
        this.cb.onLog(`一騎討結束，兩軍重整陣列繼續激戰！`);
      }
      if (this.cb.onDuelUpdate) this.cb.onDuelUpdate(d);
      this.cb.onUpdateUI();
      await wait(1150);

      this.scene3d.exitDuelMode();
      this.activeDuel = null;
      this._duelResolving = false;
      if (this.cb.onDuelUpdate) this.cb.onDuelUpdate(null);

      if (!this._checkEnded()) {
        this.phase = 'selecting';
        if (this.playerUnits[this.currentSelectingIdx]?.troops <= 0) {
          this.currentSelectingIdx = this._findNextLivingPlayerIndex(0);
        }
        const cur = this.playerUnits[this.currentSelectingIdx];
        if (cur) this.scene3d.highlightBattleUnit(cur.uid);
        this.cb.onUpdateUI();
      }
    } else {
      d.round++;
      this._duelResolving = false;
      if (this.cb.onDuelUpdate) this.cb.onDuelUpdate(d);
      this.cb.onUpdateUI();
    }
  }

  _queueAutoAttackCommands() {
    this.pendingCommands = [];
    for (const u of this.playerUnits) {
      if (u.troops > 0) {
        if (u.musou >= 100) {
          this.pendingCommands.push({ actor: u, type: 'musou', autoTarget: true });
        } else {
          this.pendingCommands.push({ actor: u, type: 'attack', autoTarget: true });
        }
      }
    }
    this._executeRound();
  }

  async _attemptRetreat() {
    if (this.isBossBattle) {
      this.cb.onLog('此乃關鍵戰役，全軍將士豈可臨陣退縮！（善用無雙奧義與策略反攻）');
      return;
    }
    this.phase = 'executing';
    this.cb.onLog('鳴金收兵！我軍順利撤離戰場！');
    await wait(520);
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

    this.playerUnits.forEach((u) => (u.defending = false));
    this.enemyUnits.forEach((u) => (u.defending = false));

    const enemyActions = this.enemyUnits
      .filter((e) => e.troops > 0)
      .map((e) => this._decideEnemyAction(e));

    const allActions = [...this.pendingCommands, ...enemyActions];
    allActions.sort((a, b) => {
      // Musou arts get priority speed surge!
      const boostA = a.type === 'musou' ? 35 : 0;
      const boostB = b.type === 'musou' ? 35 : 0;
      const spdA = a.actor.spd * (a.actor.side === 'player' ? form.spdMod : 1) + boostA + Math.random() * 12;
      const spdB = b.actor.spd * (b.actor.side === 'player' ? form.spdMod : 1) + boostB + Math.random() * 12;
      return spdB - spdA;
    });

    for (const action of allActions) {
      if (!this.active) return;
      const actor = action.actor;
      if (actor.troops <= 0) continue;
      if (this._checkEnded()) return;

      this.scene3d.highlightBattleUnit(actor.uid);

      if (actor.confused > 0) {
        actor.confused--;
        this.cb.onLog(`${actor.name} 陷入疑心混亂，無法行動！`);
        this.cb.onPopup(actor.uid, '混亂！', 'status');
        await wait(500);
        continue;
      }

      if (action.type === 'defend') {
        actor.defending = true;
        if (actor.side === 'player') actor.musou = Math.min(100, actor.musou + 24);
        this.cb.onLog(`${actor.name} 舉盾蓄氣固守陣線！（無雙值提升）`);
        this.cb.onPopup(actor.uid, '防禦蓄氣', 'buff');
        await wait(380);
      } else if (action.type === 'musou') {
        await this._execMusouArt(actor, action);
      } else if (action.type === 'attack') {
        await this._execPhysicalAttack(actor, action);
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

  async _execMusouArt(actor, action) {
    if (actor.musou < 100) {
      await this._execPhysicalAttack(actor, { ...action, autoTarget: true });
      return;
    }
    actor.musou = 0;
    const art = getMusouArt(actor.id);
    const livingEnemies = this.enemyUnits.filter((e) => e.troops > 0);
    if (livingEnemies.length === 0) return;

    const form = this.state.getFormation();
    this.cb.onLog(`★【無雙亂舞】${actor.name} 爆發鬥氣，施展「${art.name}」！`);
    this.cb.onPopup(actor.uid, `無雙・${art.name}`, 'crit');
    if (this.cb.onMusouCutIn) {
      this.cb.onMusouCutIn(actor.id, actor.name, art.name);
    }
    audio.sfx('crit');
    this.scene3d.playMusouAnim(actor.uid, art.vfx);
    await wait(680);

    const targets =
      art.target === 'all_enemies'
        ? livingEnemies
        : [livingEnemies.find((e) => e.uid === action.targetUid) || livingEnemies[0]];

    for (const t of targets) {
      const basePower = Math.max(actor.atk, actor.int * 1.45);
      const troopFactor = Math.sqrt(Math.max(120, actor.troops)) * 0.45;
      const dmg = Math.max(
        90,
        Math.floor(((basePower * form.atkMod * 1.35 + troopFactor * 3.0) * art.power - t.def * 0.25) * (0.94 + Math.random() * 0.14))
      );
      t.troops = Math.max(0, t.troops - dmg);
      if (t.troops <= 0) this.scene3d.markUnitDefeated(t.uid, true);
      if (art.confuseChance && t.troops > 0 && Math.random() < art.confuseChance) {
        t.confused = 2;
      }
      this.scene3d.playHitAnim(t.uid, art.vfx);
      this.cb.onPopup(t.uid, `無雙 -${dmg}`, 'crit');
    }

    if (art.teamHealPct) {
      for (const ally of this.playerUnits.filter((u) => u.troops > 0)) {
        const heal = Math.floor(ally.maxTroops * art.teamHealPct);
        ally.troops = Math.min(ally.maxTroops, ally.troops + heal);
        this.cb.onPopup(ally.uid, `+${heal}`, 'heal');
      }
    }
    if (art.spGain) {
      this.state.sp = Math.min(this.state.maxSp, this.state.sp + art.spGain);
    }

    audio.sfx('magic');
    await wait(550);
  }

  _decideEnemyAction(enemy) {
    const livingPlayers = this.playerUnits.filter((p) => p.troops > 0);
    if (livingPlayers.length === 0) return { actor: enemy, type: 'defend' };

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
    if (!target || action.autoTarget) target = livingOpps[0];

    const form = this.state.getFormation();
    const atkMod = actor.side === 'player' ? form.atkMod : 1;
    const defMod = target.side === 'player' ? form.defMod : 1;

    const troopFactor = Math.sqrt(Math.max(100, actor.troops)) * 0.42;
    const raw = (actor.atk * atkMod * 1.42 + troopFactor * 3.1) - target.def * defMod * 0.52;
    let dmg = Math.max(18, Math.floor(raw * (0.9 + Math.random() * 0.22)));

    const isCrit = Math.random() < (actor.side === 'player' ? 0.16 : 0.08);
    if (isCrit) dmg = Math.floor(dmg * 1.55);
    if (target.defending) dmg = Math.floor(dmg * 0.5);
    if (target.side === 'player' && this.partyShieldTurns > 0) dmg = Math.floor(dmg * 0.65);

    this.scene3d.playAttackAnim(actor.uid, target.uid);
    await wait(240);

    audio.sfx(isCrit ? 'crit' : 'hit');
    this.scene3d.playHitAnim(target.uid, isCrit ? 'slash_gold' : 'slash');
    target.troops = Math.max(0, target.troops - dmg);

    // Charge Dynasty Warriors Musou gauge on attacking & taking damage!
    if (actor.side === 'player') {
      actor.musou = Math.min(100, actor.musou + (isCrit ? 34 : 26));
    }
    if (target.side === 'player' && target.troops > 0) {
      target.musou = Math.min(100, target.musou + 22);
    }

    if (target.troops <= 0) {
      this.scene3d.markUnitDefeated(target.uid, true);
    }

    const critLabel = isCrit ? '會心一擊！' : '';
    this.cb.onLog(`${actor.name} 攻擊 ${target.name}！${critLabel}造成 ${dmg} 兵力損傷！`);
    this.cb.onPopup(target.uid, isCrit ? `會心 -${dmg}` : `-${dmg}`, isCrit ? 'crit' : 'dmg');
    await wait(360);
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
      actor.musou = Math.min(100, actor.musou + 20);
    }

    const form = this.state.getFormation();
    const stratMod = actor.side === 'player' ? form.stratMod : 1;
    const allies = actor.side === 'player' ? this.playerUnits : this.enemyUnits;
    const enemies = actor.side === 'player' ? this.enemyUnits : this.playerUnits;

    let envMod = 1.0;
    if (skill.element === 'fire' && (this.env === 'chibi' || this.env === 'forest')) envMod = 1.35;
    if (skill.element === 'water' && this.env === 'chibi') envMod = 1.3;

    this.cb.onLog(`${actor.name} 施展策略【${skill.name}】！`);
    audio.sfx(skill.type === 'heal' || skill.type === 'buff' ? 'heal' : 'magic');
    await wait(250);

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
      if (actor.side === 'player') this.partyShieldTurns = 3;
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
        if (t.side === 'player' && t.troops > 0) t.musou = Math.min(100, t.musou + 18);
        if (t.troops <= 0) this.scene3d.markUnitDefeated(t.uid, true);
        this.scene3d.playHitAnim(t.uid, skill.element);
        this.cb.onPopup(t.uid, `-${dmg}`, 'magic');
      }
      const bonusNote = envMod > 1.05 ? '（地形相助，威力大增！）' : '';
      this.cb.onLog(`【${skill.name}】席捲敵陣！${bonusNote}`);
    }

    await wait(460);
  }

  async _execItem(actor, action) {
    const item = CONSUMABLES[action.itemId];
    if (!item) return;
    const targetUnit = this.playerUnits.find((u) => u.uid === action.targetUid) || actor;

    this._syncTroopsBack();
    const res = this.state.useConsumable(action.itemId, targetUnit.id);
    if (res.ok) {
      audio.sfx('heal');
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
    await wait(420);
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

      // 吞食天地經典：名將招降判定 (勸降詔書 100% 招降；一騎討立威 78%；常規 48%)
      let recruitedId = null;
      let usedScroll = false;
      for (const e of this.enemyUnits) {
        const playableId = RECRUITABLE_BOSS_MAP[e.id];
        if (playableId && !this.state.roster[playableId] && PLAYABLE_GENERALS[playableId]) {
          const hasScroll = (this.state.inventory.quanxiang_shu || 0) > 0;
          const chance = hasScroll ? 1.0 : this.duelUsed ? 0.78 : 0.48;
          if (Math.random() < chance) {
            if (hasScroll) {
              this.state.inventory.quanxiang_shu--;
              usedScroll = true;
            }
            this.state.recruitGeneral(playableId, false);
            recruitedId = playableId;
            audio.sfx('levelup');
            break;
          }
        }
      }

      const recruitMsg = recruitedId
        ? ` ★ 名將【${PLAYABLE_GENERALS[recruitedId].name}】感佩仁義，歸降加入編所！`
        : '';
      this.cb.onLog(
        `大獲全勝！獲得經驗值 ${totalExp}、軍餉 ${totalGold} 金！` +
          (res.leveledUp ? ` ★ 全軍晉升至 Lv.${res.newLevel}！` : '') +
          recruitMsg
      );
      this.cb.onUpdateUI();
      await wait(recruitedId ? 1750 : 1350);

      this.active = false;
      this.scene3d.returnToOverworld();
      this.cb.onBattleEnd({
        victory: true,
        exp: totalExp,
        gold: totalGold,
        leveledUp: res.leveledUp,
        newLevel: res.newLevel,
        recruitedId,
        usedScroll,
      });
    } else {
      this.cb.onLog('我軍兵力耗盡，暫且撤回後方城池重整旗鼓……');
      this.cb.onUpdateUI();
      await wait(1350);

      this.state.gold = Math.floor(this.state.gold * 0.75);
      this.state.fullRestoreParty();
      this.active = false;
      this.scene3d.returnToOverworld();
      this.cb.onBattleEnd({ victory: false, retreated: false });
    }
  }
}

import { PLAYABLE_GENERALS } from '../data/generals.js';
import { WEAPONS, ARMORS, CONSUMABLES } from '../data/items.js';
import { FORMATIONS, getUnlockedFormations } from '../data/skills.js';
import { LOCATIONS, CHAPTERS } from '../data/worldData.js';

const SAVE_KEY = 'threejssango_save_v1';

export const SIDE_QUESTS = [
  {
    id: 'q_chest_1',
    title: '城中尋寶記',
    desc: '於 3D 城鎮巷弄中尋獲並開啟至少 1 個隱藏寶箱',
    rewardLabel: '450 金 + 雌雄雙股劍（配發劉備）',
    check: (st) => Object.keys(st.openedChests || {}).length >= 1,
    grant: (st) => {
      st.gold += 450;
      if (st.roster.liubei) st.roster.liubei.weaponId = 'twin_swords';
    },
  },
  {
    id: 'q_battles_3',
    title: '義軍初試啼聲',
    desc: '在神州戰場上累積贏得 3 場勝利',
    rewardLabel: '650 金 + 勸降詔書 ×1 + 銀仙丹 ×2',
    check: (st) => (st.battlesWon || 0) >= 3,
    grant: (st) => {
      st.gold += 650;
      st.inventory.quanxiang_shu = (st.inventory.quanxiang_shu || 0) + 1;
      st.inventory.yinxian_dan = (st.inventory.yinxian_dan || 0) + 2;
    },
  },
  {
    id: 'q_duel_1',
    title: '陣前一騎討立威',
    desc: '於首領戰中發起並贏得至少 1 次「一騎討（武將單挑）」',
    rewardLabel: '800 金 + 霹靂投石車（自動部署攻城重器）',
    check: (st) => (st.duelsWon || 0) >= 1,
    grant: (st) => {
      st.gold += 800;
      st.ownedSiege = st.ownedSiege || {};
      st.ownedSiege.pili_che = true;
      if (!st.equippedSiegeId) st.equippedSiegeId = 'pili_che';
    },
  },
  {
    id: 'q_hulao',
    title: '虎牢關戰呂布',
    desc: '攻克虎牢關，破除西涼鐵騎防線',
    rewardLabel: '1200 金 + 青龍偃月刀（配發關羽）',
    check: (st) => !!st.completedSteps?.ch2_hulaoguan,
    grant: (st) => {
      st.gold += 1200;
      if (st.roster.guanyu) st.roster.guanyu.weaponId = 'green_dragon';
    },
  },
  {
    id: 'q_chibi',
    title: '赤壁東風破曹',
    desc: '於長江赤壁水寨大破曹操大軍',
    rewardLabel: '2200 金 + 黃金龍鱗甲（配發劉備）',
    check: (st) => !!st.completedSteps?.ch4_chibi,
    grant: (st) => {
      st.gold += 2200;
      if (st.roster.liubei) st.roster.liubei.armorId = 'dragon_armor';
    },
  },
  {
    id: 'q_chengdu',
    title: '五虎上將齊聚',
    desc: '平定益州成都，收服西涼錦馬超',
    rewardLabel: '3500 金 + 龍膽亮銀槍（配發趙雲）',
    check: (st) => !!st.completedSteps?.ch6_chengdu,
    grant: (st) => {
      st.gold += 3500;
      if (st.roster.zhaoyun) st.roster.zhaoyun.weaponId = 'dragon_spear';
    },
  },
];

/**
 * Core Game State Manager
 */
export class GameState {
  constructor() {
    this.reset();
  }

  reset() {
    this.level = 1;
    this.exp = 0;
    this.gold = 320;
    this.chapter = 1;
    this.completedSteps = {};
    this.openedChests = {};
    this.claimedQuests = {};
    this.ownedSiege = {};
    this.equippedSiegeId = null;
    this.duelsWon = 0;
    this.unified = false;

    // City ownership map
    this.cityOwners = {};
    for (const loc of LOCATIONS) {
      this.cityOwners[loc.id] = loc.initialOwner;
    }

    // Recruited generals roster (map by id -> runtime instance)
    this.roster = {};
    this.activePartyIds = [];
    this.tacticianId = 'jianyong';
    this.formationId = 'sankai';

    // Starting heroes: 桃園三結義 + 簡雍 (initial tactician)
    ['liubei', 'guanyu', 'zhangfei', 'jianyong'].forEach((id) => {
      this.recruitGeneral(id, true);
    });

    // Strategy Points (謀略點 — shared across army, classic 吞食天地!)
    this.maxSp = this.calcMaxSp();
    this.sp = this.maxSp;

    // Inventory (consumables count)
    this.inventory = {
      chixin_dan: 5,
      zhifu_dan: 2,
      zhaohun_dan: 1,
      yeying_zhang: 1,
    };

    // Player overworld position (Start right outside 涿郡城)
    const startCity = LOCATIONS.find((l) => l.id === 'zhuojun');
    this.playerPos = { x: startCity.x, z: startCity.z + 3.1 };
    this.mapScaleVersion = 2;
    this.lastFriendlyCityId = 'zhuojun';
    this.stepCounter = 0;
    this.battlesWon = 0;
  }

  calcExpToNext(lvl = this.level) {
    return Math.floor(110 * Math.pow(lvl, 1.55));
  }

  calcMaxTroops(template, lvl = this.level) {
    return Math.floor(template.baseTroops + (lvl - 1) * template.troopGrowth * (1 + lvl * 0.045));
  }

  calcMaxSp() {
    const tact = this.getTactician();
    const intBase = tact ? this.getEffectiveInt(tact) : 60;
    return Math.floor(24 + this.level * 5 + Math.max(0, intBase - 50) * 0.7);
  }

  recruitGeneral(id, autoAddToParty = false) {
    if (this.roster[id]) return false;
    const tmpl = PLAYABLE_GENERALS[id];
    if (!tmpl) return false;
    const maxTroops = this.calcMaxTroops(tmpl, this.level);
    this.roster[id] = {
      id: tmpl.id,
      name: tmpl.name,
      courtesy: tmpl.courtesy,
      title: tmpl.title,
      str: tmpl.str,
      int: tmpl.int,
      spd: tmpl.spd,
      weaponType: tmpl.weaponType,
      appearance: tmpl.appearance,
      quote: tmpl.quote,
      weaponId: tmpl.defaultWeapon,
      armorId: tmpl.defaultArmor,
      maxTroops,
      troops: maxTroops,
    };
    if ((autoAddToParty || this.activePartyIds.length < 5) && !this.activePartyIds.includes(id)) {
      this.activePartyIds.push(id);
    }
    // Auto-appoint superior tactician when Zhuge Liang or Xu Shu joins
    if (id === 'zhugeliang' || (id === 'xushu' && this.tacticianId === 'jianyong')) {
      this.tacticianId = id;
      this.maxSp = this.calcMaxSp();
      this.sp = this.maxSp;
    }
    return true;
  }

  getActiveParty() {
    return this.activePartyIds.map((id) => this.roster[id]).filter(Boolean);
  }

  getReserveGenerals() {
    return Object.values(this.roster).filter((g) => !this.activePartyIds.includes(g.id));
  }

  getTactician() {
    return this.roster[this.tacticianId] || this.getActiveParty()[0] || null;
  }

  getEffectiveAtk(gen) {
    const w = WEAPONS[gen.weaponId];
    return gen.str + (w ? w.atk : 0) + Math.floor(this.level * 2.2);
  }

  getEffectiveDef(gen) {
    const a = ARMORS[gen.armorId];
    return Math.floor(gen.str * 0.35 + gen.spd * 0.25) + (a ? a.def : 0) + Math.floor(this.level * 1.8);
  }

  getEffectiveInt(gen) {
    const w = WEAPONS[gen.weaponId];
    const a = ARMORS[gen.armorId];
    return gen.int + (w?.intBonus || 0) + (a?.intBonus || 0);
  }

  getFormation() {
    return FORMATIONS[this.formationId] || FORMATIONS.sankai;
  }

  setTactician(generalId) {
    if (!this.roster[generalId]) return;
    this.tacticianId = generalId;
    const oldMax = this.maxSp;
    this.maxSp = this.calcMaxSp();
    this.sp = Math.min(this.maxSp, this.sp + Math.max(0, this.maxSp - oldMax));
    // Verify current formation is still valid
    const unlocked = getUnlockedFormations(this.getEffectiveInt(this.getTactician()), this.level);
    if (!unlocked.some((f) => f.id === this.formationId)) {
      this.formationId = 'sankai';
    }
  }

  swapPartyMember(outId, inId) {
    const idx = this.activePartyIds.indexOf(outId);
    if (idx === -1 || !this.roster[inId]) return;
    if (this.activePartyIds.includes(inId)) {
      const idx2 = this.activePartyIds.indexOf(inId);
      this.activePartyIds[idx] = inId;
      this.activePartyIds[idx2] = outId;
    } else {
      this.activePartyIds[idx] = inId;
    }
  }

  addPartyMember(inId) {
    if (this.activePartyIds.length >= 5 || this.activePartyIds.includes(inId) || !this.roster[inId]) return false;
    this.activePartyIds.push(inId);
    return true;
  }

  removePartyMember(outId) {
    if (this.activePartyIds.length <= 1) return false;
    this.activePartyIds = this.activePartyIds.filter((id) => id !== outId);
    return true;
  }

  fullRestoreParty() {
    for (const g of Object.values(this.roster)) {
      g.troops = g.maxTroops;
    }
    this.maxSp = this.calcMaxSp();
    this.sp = this.maxSp;
  }

  gainRewards(expGain, goldGain) {
    this.exp += expGain;
    this.gold += goldGain;
    this.battlesWon++;
    let leveledUp = false;
    while (this.exp >= this.calcExpToNext(this.level) && this.level < 50) {
      this.exp -= this.calcExpToNext(this.level);
      this.level++;
      leveledUp = true;
      for (const id of Object.keys(this.roster)) {
        const g = this.roster[id];
        const tmpl = PLAYABLE_GENERALS[id];
        const prevMax = g.maxTroops;
        g.maxTroops = this.calcMaxTroops(tmpl, this.level);
        if (g.troops > 0) {
          g.troops = Math.min(g.maxTroops, g.troops + (g.maxTroops - prevMax));
        }
      }
      this.maxSp = this.calcMaxSp();
      this.sp = this.maxSp;
    }
    return { leveledUp, newLevel: this.level };
  }

  useConsumable(itemId, targetGeneralId = null) {
    const count = this.inventory[itemId] || 0;
    const item = CONSUMABLES[itemId];
    if (count <= 0 || !item) return { ok: false, msg: '道具數量不足！' };

    if (item.type === 'camp') {
      this.fullRestoreParty();
      this.inventory[itemId]--;
      return { ok: true, msg: '紮營休整完畢！全軍兵力與謀略點完全恢復！' };
    }
    if (item.type === 'heal_sp') {
      this.sp = Math.min(this.maxSp, this.sp + item.amount);
      this.inventory[itemId]--;
      return { ok: true, msg: `使用【${item.name}】，謀略點恢復 ${item.amount} 點！` };
    }

    const target = this.roster[targetGeneralId];
    if (!target) return { ok: false, msg: '請選擇目標武將！' };

    if (item.type === 'revive') {
      if (target.troops > 0) return { ok: false, msg: `${target.name} 尚有兵力，無需使用招魂丹！` };
      target.troops = Math.floor(target.maxTroops * item.amount);
      this.inventory[itemId]--;
      return { ok: true, msg: `${target.name} 重整旗鼓，恢復至 ${target.troops} 兵力！` };
    }

    if (target.troops <= 0) return { ok: false, msg: `${target.name} 已潰散，請先使用招魂丹！` };
    if (target.troops >= target.maxTroops) return { ok: false, msg: `${target.name} 兵力已滿！` };

    const heal = item.type === 'heal_hp_full' ? target.maxTroops - target.troops : item.amount;
    target.troops = Math.min(target.maxTroops, target.troops + heal);
    this.inventory[itemId]--;
    return { ok: true, msg: `${target.name} 使用【${item.name}】，兵力恢復至 ${target.troops}！` };
  }

  /**
   * Determine the current active campaign chapter & exact next objective location
   */
  getCurrentChapterData() {
    return CHAPTERS.find((c) => c.chapter === this.chapter) || CHAPTERS[CHAPTERS.length - 1];
  }

  getNextTargetLocationId() {
    if (this.unified) return null;
    const ch = this.getCurrentChapterData();
    if (ch.chapter === 1) {
      return this.completedSteps['ch1_guangzong'] ? null : 'guangzong';
    }
    if (ch.subSteps) {
      for (const step of ch.subSteps) {
        const key = `ch${ch.chapter}_${step.locationId}`;
        if (!this.completedSteps[key]) {
          return step.locationId;
        }
      }
    }
    return ch.targetLocationId;
  }

  getLiberatedCities() {
    return LOCATIONS.filter((l) => this.cityOwners[l.id] === 'shu' || (l.id === 'wolonggang' && this.completedSteps['ch4_wolonggang']));
  }

  getUnificationProgress() {
    const conquerable = LOCATIONS.filter((l) => l.type !== 'shrine');
    const owned = conquerable.filter((l) => this.cityOwners[l.id] === 'shu');
    return { owned: owned.length, total: conquerable.length };
  }

  claimChest(chestData) {
    if (!chestData || this.openedChests[chestData.id]) return false;
    this.openedChests[chestData.id] = true;
    if (chestData.gold) this.gold += chestData.gold;
    if (chestData.item) {
      this.inventory[chestData.item] = (this.inventory[chestData.item] || 0) + (chestData.itemQty || 1);
    }
    return true;
  }

  claimSideQuest(questId) {
    if (!this.claimedQuests) this.claimedQuests = {};
    if (this.claimedQuests[questId]) return false;
    const q = SIDE_QUESTS.find((x) => x.id === questId);
    if (!q || !q.check(this)) return false;
    this.claimedQuests[questId] = true;
    q.grant(this);
    return true;
  }

  // Save / Load to localStorage
  save() {
    try {
      const payload = {
        level: this.level,
        exp: this.exp,
        gold: this.gold,
        chapter: this.chapter,
        completedSteps: this.completedSteps,
        openedChests: this.openedChests,
        claimedQuests: this.claimedQuests,
        ownedSiege: this.ownedSiege,
        equippedSiegeId: this.equippedSiegeId,
        duelsWon: this.duelsWon,
        unified: this.unified,
        cityOwners: this.cityOwners,
        roster: this.roster,
        activePartyIds: this.activePartyIds,
        tacticianId: this.tacticianId,
        formationId: this.formationId,
        sp: this.sp,
        maxSp: this.maxSp,
        inventory: this.inventory,
        playerPos: this.playerPos,
        mapScaleVersion: this.mapScaleVersion || 2,
        lastFriendlyCityId: this.lastFriendlyCityId,
        battlesWon: this.battlesWon,
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }

  hasSave() {
    try {
      return !!localStorage.getItem(SAVE_KEY);
    } catch {
      return false;
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      Object.assign(this, data);
      if (!data.mapScaleVersion || data.mapScaleVersion < 2) {
        const safeCity = LOCATIONS.find((l) => l.id === this.lastFriendlyCityId) || LOCATIONS[0];
        if (this.playerPos) {
          this.playerPos = { x: this.playerPos.x * 2.2, z: this.playerPos.z * 2.2 };
        } else {
          this.playerPos = { x: safeCity.x, z: safeCity.z + 3.1 };
        }
        this.mapScaleVersion = 2;
      }
      return true;
    } catch {
      return false;
    }
  }
}

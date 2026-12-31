/**
 * Equipment (Weapons, Armors) and Consumable Items
 */

export const WEAPONS = {
  bronze_sword: { id: 'bronze_sword', name: '青銅劍', atk: 14, intBonus: 0, price: 80, tier: 1 },
  wood_fan: { id: 'wood_fan', name: '竹羽扇', atk: 8, intBonus: 6, price: 90, tier: 1 },
  iron_blade: { id: 'iron_blade', name: '鐵大刀', atk: 24, intBonus: 0, price: 180, tier: 1 },
  iron_spear: { id: 'iron_spear', name: '精鐵矛', atk: 26, intBonus: 0, price: 200, tier: 1 },

  steel_sword: { id: 'steel_sword', name: '百煉鋼劍', atk: 42, intBonus: 4, price: 460, tier: 2 },
  steel_spear: { id: 'steel_spear', name: '銀尖鋼槍', atk: 48, intBonus: 0, price: 540, tier: 2 },
  flame_bow: { id: 'flame_bow', name: '赤羽長弓', atk: 52, intBonus: 0, price: 620, tier: 2 },
  feather_fan: { id: 'feather_fan', name: '白鶴羽扇', atk: 28, intBonus: 16, price: 700, tier: 2 },

  twin_swords: { id: 'twin_swords', name: '雌雄雙股劍', atk: 74, intBonus: 8, price: 1200, tier: 3 },
  tiger_blade: { id: 'tiger_blade', name: '古錠虎頭刀', atk: 82, intBonus: 0, price: 1350, tier: 3 },
  yangyouji_bow: { id: 'yangyouji_bow', name: '養由基寶弓', atk: 88, intBonus: 0, price: 1550, tier: 3 },
  phoenix_fan: { id: 'phoenix_fan', name: '鳳羽寶扇', atk: 44, intBonus: 24, price: 1600, tier: 3 },

  green_dragon: { id: 'green_dragon', name: '青龍偃月刀', atk: 122, intBonus: 6, price: 2800, tier: 4 },
  serpent_spear: { id: 'serpent_spear', name: '丈八蛇矛', atk: 126, intBonus: 0, price: 2900, tier: 4 },
  dragon_spear: { id: 'dragon_spear', name: '龍膽亮銀槍', atk: 124, intBonus: 8, price: 3000, tier: 4 },
  seven_star_sword: { id: 'seven_star_sword', name: '七星寶劍', atk: 112, intBonus: 20, price: 3200, tier: 4 },

  qilin_spear: { id: 'qilin_spear', name: '麒麟破軍槍', atk: 158, intBonus: 14, price: 5200, tier: 5 },
  heaven_fan: { id: 'heaven_fan', name: '諸葛天機扇', atk: 90, intBonus: 36, price: 5500, tier: 5 },
  imperial_blade: { id: 'imperial_blade', name: '斬蛇赤霄劍', atk: 175, intBonus: 18, price: 6800, tier: 5 },
};

export const ARMORS = {
  cloth_armor: { id: 'cloth_armor', name: '布衣戰袍', def: 10, price: 60, tier: 1 },
  leather_armor: { id: 'leather_armor', name: '犀皮輕甲', def: 20, price: 160, tier: 1 },
  scholar_robe: { id: 'scholar_robe', name: '青衿謀士服', def: 24, intBonus: 4, price: 280, tier: 2 },
  chain_armor: { id: 'chain_armor', name: '玄鐵鎖子甲', def: 38, price: 520, tier: 2 },
  crimson_mail: { id: 'crimson_mail', name: '朱雀軟甲', def: 46, price: 760, tier: 2 },
  plate_armor: { id: 'plate_armor', name: '明光連環鎧', def: 64, price: 1300, tier: 3 },
  crane_robe: { id: 'crane_robe', name: '八卦鶴氅', def: 58, intBonus: 12, price: 1450, tier: 3 },
  dragon_armor: { id: 'dragon_armor', name: '黃金龍鱗甲', def: 96, price: 2900, tier: 4 },
  imperial_armor: { id: 'imperial_armor', name: '炎漢龍紋聖鎧', def: 138, intBonus: 10, price: 5800, tier: 5 },
};

export const CONSUMABLES = {
  chixin_dan: {
    id: 'chixin_dan',
    name: '赤心丹',
    price: 45,
    type: 'heal_hp',
    amount: 280,
    desc: '恢復單一武將 280 兵力',
  },
  yinxian_dan: {
    id: 'yinxian_dan',
    name: '銀仙丹',
    price: 160,
    type: 'heal_hp',
    amount: 950,
    desc: '恢復單一武將 950 兵力',
  },
  jinxian_dan: {
    id: 'jinxian_dan',
    name: '金仙丹',
    price: 420,
    type: 'heal_hp_full',
    amount: 99999,
    desc: '完全恢復單一武將全部兵力',
  },
  zhifu_dan: {
    id: 'zhifu_dan',
    name: '智復丹',
    price: 140,
    type: 'heal_sp',
    amount: 40,
    desc: '恢復全軍謀略點 (SP) 40 點',
  },
  zhaohun_dan: {
    id: 'zhaohun_dan',
    name: '招魂丹',
    price: 260,
    type: 'revive',
    amount: 0.6,
    desc: '重整潰散武將並恢復 60% 兵力',
  },
  yeying_zhang: {
    id: 'yeying_zhang',
    name: '野營帳',
    price: 380,
    type: 'camp',
    amount: 1,
    desc: '大地圖專用：全軍紮營，完全恢復兵力與謀略點',
  },
  quanxiang_shu: {
    id: 'quanxiang_shu',
    name: '勸降詔書',
    price: 680,
    type: 'persuade',
    amount: 1,
    desc: '大漢皇叔親筆詔書：擊敗名將（呂布／張遼／夏侯惇／甘寧／陸遜／司馬懿）時自動消耗並 100% 招降入帳！',
  },
};

/**
 * 3D Battlefield Siege Engines (攻城重器) — Built in Town Blacksmiths, deployed on the 3D battlefield!
 */
export const SIEGE_ENGINES = {
  pili_che: {
    id: 'pili_che',
    name: '霹靂投石車',
    price: 450,
    tier: 1,
    vfx: 'fire',
    power: 1.9,
    stunChance: 0.35,
    desc: '每戰可發射一次烈焰巨石轟炸全體敵軍，並有 35% 機率震懾敵將陷入混亂！',
  },
  zhuge_nu: {
    id: 'zhuge_nu',
    name: '諸葛元戎連弩',
    price: 1200,
    tier: 2,
    vfx: 'slash_gold',
    power: 2.45,
    stunChance: 0,
    desc: '十矢齊發的破甲神弩！對全體敵陣傾瀉密集金芒弩箭，無視部分防禦造成重創！',
  },
  muniu_liuma: {
    id: 'muniu_liuma',
    name: '神機木牛流馬',
    price: 2200,
    tier: 3,
    vfx: 'heal',
    power: 0.35,
    spRestore: 18,
    desc: '臥龍機關輜重神車：戰場啟動可立即補給全軍 35% 兵力、+18 SP 並提升全員無雙值 +30%！',
  },
};

export function getShopInventoryForTier(tier) {
  const weapons = Object.values(WEAPONS).filter((w) => w.tier <= tier && w.tier >= Math.max(1, tier - 1));
  const armors = Object.values(ARMORS).filter((a) => a.tier <= tier && a.tier >= Math.max(1, tier - 1));
  const items = Object.values(CONSUMABLES);
  const siege = Object.values(SIEGE_ENGINES).filter((s) => s.tier <= Math.max(1, tier));
  return { weapons, armors, items, siege };
}

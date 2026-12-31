/**
 * World Map of Ancient China & 8-Chapter Campaign (黃巾之亂 → 統一天下)
 *
 * Map coordinates: X in [-30, 30] (West to East), Z in [-24, 24] (North to South)
 * 16 Historic Locations across China, connected by roads, bridges, and mountain passes.
 */

export const MAP_BOUNDS = {
  minX: -66,
  maxX: 66,
  minZ: -54,
  maxZ: 54,
};

export const WORLD_MAP_SCALE = 2.2;

export const FACTION_COLORS = {
  shu: { name: '漢／蜀漢', hex: '#2e8b57', num: 0x2e8b57 },
  yellow: { name: '黃巾軍', hex: '#d4a017', num: 0xd4a017 },
  dong: { name: '董卓軍', hex: '#8b2635', num: 0x8b2635 },
  yuanshu: { name: '袁術軍', hex: '#b45309', num: 0xb45309 },
  wei: { name: '曹魏', hex: '#2563eb', num: 0x2563eb },
  wu: { name: '東吳', hex: '#c0392b', num: 0xc0392b },
  liu_zhang: { name: '益州軍', hex: '#7c5cbf', num: 0x7c5cbf },
  neutral: { name: '中立', hex: '#94a3b8', num: 0x94a3b8 },
};

/**
 * 16 Historic Cities, Passes, and Landmarks positioned across the expanded 132×108 Ancient China map.
 */
export const LOCATIONS = [
  {
    id: 'zhuojun',
    name: '涿郡城',
    region: '幽州',
    type: 'city',
    x: 37,
    z: -37,
    initialOwner: 'shu',
    shopTier: 1,
    innCost: 20,
    desc: '桃園結義之地，劉關張起兵匡扶漢室的起點。',
    npcQuote: '涿郡太守劉焉：「黃巾賊張角於鉅鹿廣宗作亂，請玄德速往西南方的【廣宗城】平亂！」',
  },
  {
    id: 'guangzong',
    name: '廣宗城',
    region: '冀州',
    type: 'fortress',
    x: 24,
    z: -26,
    initialOwner: 'yellow',
    shopTier: 1,
    innCost: 30,
    battleEnv: 'plains',
    desc: '黃巾軍大本營，天公將軍張角盤踞於此。',
    npcQuote: '百姓歡呼：「多虧劉皇叔剿滅黃巾，天下百姓方得安寧！」',
  },
  {
    id: 'hulaoguan',
    name: '虎牢關',
    region: '司隸',
    type: 'pass',
    x: 9,
    z: -11,
    initialOwner: 'dong',
    shopTier: 2,
    innCost: 50,
    battleEnv: 'pass',
    desc: '洛陽東面天險，西涼猛將華雄與無雙呂布把守此關。',
    npcQuote: '盟軍傳令兵：「虎牢關已破！董卓正退守西方的【洛陽皇城】，快乘勝追擊！」',
  },
  {
    id: 'luoyang',
    name: '洛陽皇城',
    region: '司隸',
    type: 'capital',
    x: -7,
    z: -9,
    initialOwner: 'dong',
    shopTier: 2,
    innCost: 60,
    battleEnv: 'palace',
    desc: '大漢東都，董卓焚掠宮闕、挾持朝政之地。',
    npcQuote: '洛陽長老：「董卓雖誅，中原群雄並起！徐州陶謙來信求援，請速往東方的【徐州城】！」',
  },
  {
    id: 'xuzhou',
    name: '徐州城',
    region: '徐州',
    type: 'city',
    x: 40,
    z: -4,
    initialOwner: 'yuanshu',
    shopTier: 2,
    innCost: 80,
    battleEnv: 'city',
    desc: '江淮重鎮，袁術稱帝後遣大將紀靈進犯徐州。',
    npcQuote: '徐州軍民：「常山趙子龍與奇士徐庶已歸附主公！曹軍正逼近西南方的【博望坡】！」',
  },
  {
    id: 'bowangpo',
    name: '博望坡',
    region: '豫州',
    type: 'pass',
    x: 11,
    z: 4,
    initialOwner: 'wei',
    shopTier: 3,
    innCost: 100,
    battleEnv: 'forest',
    desc: '荊豫交界險道，徐庶獻計誘敵，夏侯惇大軍來襲！',
    npcQuote: '徐庶臨別進言：「襄陽南郊【臥龍崗】有奇人諸葛孔明，主公宜往【新野城】整軍並三顧茅廬！」',
  },
  {
    id: 'xinye',
    name: '新野城',
    region: '荊州',
    type: 'city',
    x: 2,
    z: 13,
    initialOwner: 'shu',
    shopTier: 3,
    innCost: 100,
    desc: '劉備屯駐荊北之城，往西南即是臥龍崗茅廬。',
    npcQuote: '新野百姓：「聽聞臥龍先生隱居在城西【臥龍崗】，主公快去禮賢下士吧！」',
  },
  {
    id: 'wolonggang',
    name: '臥龍崗',
    region: '荊州',
    type: 'shrine',
    x: -9,
    z: 18,
    initialOwner: 'neutral',
    shopTier: 3,
    innCost: 0,
    desc: '南陽茅廬，臥龍諸葛亮躬耕隱居之處。',
    npcQuote: '童子：「先生已隨劉皇叔出山，祝主公赤壁大捷，早成霸業！」',
  },
  {
    id: 'chibi',
    name: '赤壁水寨',
    region: '荊州・長江',
    type: 'fortress',
    x: 20,
    z: 24,
    initialOwner: 'wei',
    shopTier: 3,
    innCost: 140,
    battleEnv: 'chibi',
    desc: '長江南岸決戰地，曹操號稱八十萬水師連舟橫江！',
    npcQuote: '周瑜使者：「赤壁烈火破曹百萬！孫尚香願隨軍同行，接下來可南下平定【長沙城】！」',
  },
  {
    id: 'changsha',
    name: '長沙城',
    region: '荊南',
    type: 'city',
    x: 11,
    z: 37,
    initialOwner: 'liu_zhang',
    shopTier: 4,
    innCost: 180,
    battleEnv: 'city',
    desc: '荊南首郡，老將黃忠與勇將魏延鎮守於此。',
    npcQuote: '龐統微笑道：「荊南既定，黃忠魏延歸心！西川天府之國【成都城】正待主公西進！」',
  },
  {
    id: 'chengdu',
    name: '成都城',
    region: '益州',
    type: 'capital',
    x: -40,
    z: 22,
    initialOwner: 'liu_zhang',
    shopTier: 4,
    innCost: 220,
    battleEnv: 'city',
    desc: '天府之國益州首府，西涼錦馬超亦於西川現身。',
    npcQuote: '法正奏報：「益州平定，錦馬超歸附！曹操大將夏侯淵正據守北方【漢中城】，宜速奪漢中！」',
  },
  {
    id: 'hanzhong',
    name: '漢中城',
    region: '漢中',
    type: 'fortress',
    x: -31,
    z: 2,
    initialOwner: 'wei',
    shopTier: 4,
    innCost: 250,
    battleEnv: 'pass',
    desc: '益州北面門戶，定軍山一戰決定漢中歸屬！',
    npcQuote: '諸葛亮：「恭喜主公進位漢中王！今奉出師表北伐，首攻西北【天水城】！」',
  },
  {
    id: 'tianshui',
    name: '天水城',
    region: '涼州',
    type: 'city',
    x: -46,
    z: -15,
    initialOwner: 'wei',
    shopTier: 5,
    innCost: 300,
    battleEnv: 'pass',
    desc: '隴西重鎮，青年智將姜維智勇雙全，守禦甚嚴。',
    npcQuote: '姜維抱拳：「維蒙丞相知遇，願隨大軍東進【長安城】，與司馬懿決一雌雄！」',
  },
  {
    id: 'changan',
    name: '長安城',
    region: '關中',
    type: 'capital',
    x: -24,
    z: -13,
    initialOwner: 'wei',
    shopTier: 5,
    innCost: 350,
    battleEnv: 'palace',
    desc: '西漢古都，司馬懿於五丈原與長安布下重兵防線。',
    npcQuote: '諸葛亮羽扇輕搖：「關中已克！如今天下僅餘東吳【建業城】與曹魏【許昌皇都】，一統大業就在眼前！」',
  },
  {
    id: 'jianye',
    name: '建業城',
    region: '揚州・江東',
    type: 'capital',
    x: 46,
    z: 26,
    initialOwner: 'wu',
    shopTier: 5,
    innCost: 400,
    battleEnv: 'chibi',
    desc: '江東六朝龍蟠虎踞之都，吳主孫權與都督陸遜嚴陣以待。',
    npcQuote: '江東士民：「孫吳歸順大漢！最後只剩中原的【許昌皇都】，速往一戰定乾坤！」',
  },
  {
    id: 'xuchang',
    name: '許昌皇都',
    region: '中原・豫州',
    type: 'capital',
    x: 20,
    z: -7,
    initialOwner: 'wei',
    shopTier: 5,
    innCost: 450,
    battleEnv: 'palace',
    desc: '曹魏權力中樞！曹操、司馬懿與虎衛眾將在此展開最終決戰！',
    npcQuote: '滿朝文武齊呼：「萬歲！萬歲！萬萬歲！炎漢中興，天下歸一！」',
  },
];

export const ROAD_CONNECTIONS = [
  ['zhuojun', 'guangzong'],
  ['guangzong', 'hulaoguan'],
  ['hulaoguan', 'luoyang'],
  ['hulaoguan', 'xuchang'],
  ['xuchang', 'xuzhou'],
  ['xuzhou', 'bowangpo'],
  ['xuchang', 'bowangpo'],
  ['bowangpo', 'xinye'],
  ['xinye', 'wolonggang'],
  ['xinye', 'chibi'],
  ['chibi', 'changsha'],
  ['chibi', 'jianye'],
  ['xuzhou', 'jianye'],
  ['wolonggang', 'chengdu'],
  ['changsha', 'chengdu'],
  ['chengdu', 'hanzhong'],
  ['hanzhong', 'tianshui'],
  ['hanzhong', 'changan'],
  ['tianshui', 'changan'],
  ['changan', 'luoyang'],
];

/**
 * 8-Chapter Complete Historical Campaign (黃巾之亂 -> 統一天下)
 */
export const CHAPTERS = [
  {
    chapter: 1,
    year: '中平元年（184年）',
    title: '第一章：黃巾之亂',
    subtitle: '桃園結義起義兵，廣宗破陣斬張角',
    targetLocationId: 'guangzong',
    objective: '由涿郡出發，前往西南方【廣宗城】擊敗黃巾教主「張角」。',
    introDialogue: [
      { speaker: '旁白', text: '東漢末年，朝政昏暗，鉅鹿張角以太平道起兵，頭裹黃巾，天下震動。' },
      { speaker: '劉備', text: '「二弟、三弟，桃園結義誓言猶在耳畔。今黃巾作亂，我等當起義兵，上報國家，下安黎庶！」' },
      { speaker: '關羽', text: '「大哥所言極是！簡雍先生已願出任我軍軍師，且先在涿郡整裝，再直取西南方【廣宗城】！」' },
      { speaker: '張飛', text: '「哈哈哈！俺老張的丈八矛早就飢渴難耐了，走吧！」' },
    ],
    bossStages: [
      {
        title: '廣宗城外・黃巾先鋒陣',
        preDialogue: [
          { speaker: '程遠志', text: '「來者何人？敢犯我天公將軍大營！受死吧！」' },
          { speaker: '張飛', text: '「燕人張飛在此，黃巾逆賊休走！」' },
        ],
        enemies: ['chengyuanzhi', 'yt_soldier', 'yt_archer'],
        env: 'plains',
      },
      {
        title: '廣宗城內・太平道三公決戰',
        preDialogue: [
          { speaker: '張角', text: '「蒼天已死，黃天當立！劉備小兒，看我太平妖術與雷火之威！」' },
          { speaker: '劉備', text: '「逆賊惑亂天下，今日必將汝等一網打盡！」' },
        ],
        enemies: ['zhangjiao', 'zhangbao', 'zhangliang'],
        env: 'city',
      },
    ],
    victoryDialogue: [
      { speaker: '張角', text: '「不可能……大賢良師的夢想竟在此破滅……」' },
      { speaker: '旁白', text: '廣宗城克復，黃巾之亂宣告平定！然而數年後，西涼軍閥董卓入京廢立，殘暴專權，天下諸侯起兵討董！' },
      { speaker: '關羽', text: '「大哥，關東諸侯會盟於【虎牢關】外，我等速往助陣！」' },
    ],
    rewards: { gold: 500, unlockLocations: ['guangzong'] },
  },
  {
    chapter: 2,
    year: '初平元年（190年）',
    title: '第二章：討伐董卓',
    subtitle: '溫酒斬華雄，三英戰呂布，攻克洛陽',
    targetLocationId: 'hulaoguan',
    secondaryTargetId: 'luoyang',
    objective: '攻破【虎牢關】力戰華雄與呂布，隨即進軍西方【洛陽皇城】討伐董卓。',
    subSteps: [
      {
        locationId: 'hulaoguan',
        stages: [
          {
            title: '虎牢關前・溫酒斬華雄',
            preDialogue: [
              { speaker: '華雄', text: '「關東諸侯皆土雞瓦狗耳！誰敢出馬與我一戰？」' },
              { speaker: '關羽', text: '「酒且斟下，某去便來！」' },
            ],
            enemies: ['huaxiong', 'xiliang_cav', 'xiliang_cav'],
            env: 'pass',
          },
          {
            title: '虎牢關下・三英戰呂布',
            preDialogue: [
              { speaker: '呂布', text: '「人中呂布，馬中赤兔！區區織席販履之徒，也敢擋我方天畫戟？」' },
              { speaker: '劉備', text: '「二弟、三弟，呂布驍勇無雙，我兄弟三人齊上！」' },
            ],
            enemies: ['lvbu', 'lijue', 'xiliang_cav'],
            env: 'pass',
          },
        ],
        postDialogue: [
          { speaker: '呂布', text: '「哼，今日暫且撤退！來日定再分高下！」' },
          { speaker: '關羽', text: '「虎牢關已破！董卓老賊就在西方【洛陽皇城】，速速殺入！」' },
        ],
      },
      {
        locationId: 'luoyang',
        stages: [
          {
            title: '洛陽皇城・誅殺國賊董卓',
            preDialogue: [
              { speaker: '董卓', text: '「區區劉備竟敢闖入皇城！李儒、李傕，替我殺光這些叛賊！」' },
              { speaker: '劉備', text: '「國賊董卓，禍亂漢室，今日便是你的末日！」' },
            ],
            enemies: ['dongzhuo', 'liru', 'lijue', 'xiliang_cav'],
            env: 'palace',
          },
        ],
        postDialogue: [
          { speaker: '旁白', text: '董卓伏誅，洛陽重光！然群雄割據之世已然開啟。' },
          { speaker: '信使', text: '「報！淮南袁術僭號稱帝，派紀靈猛攻【徐州城】！且有常山猛將趙雲、穎川奇士徐庶正欲投奔主公！」' },
          { speaker: '劉備', text: '「快馬加鞭，馳援東方【徐州城】！」' },
        ],
      },
    ],
    rewards: { gold: 900 },
  },
  {
    chapter: 3,
    year: '建安四年（199年）',
    title: '第三章：徐州風雲與博望坡',
    subtitle: '子龍元直來投，破袁術、火燒博望坡',
    targetLocationId: 'xuzhou',
    secondaryTargetId: 'bowangpo',
    objective: '前往東方【徐州城】討伐稱帝逆賊袁術，再轉戰【博望坡】抵禦曹軍先鋒！',
    subSteps: [
      {
        locationId: 'xuzhou',
        preRecruit: ['zhaoyun', 'xushu'],
        stages: [
          {
            title: '徐州城外・討伐偽帝袁術',
            preDialogue: [
              { speaker: '趙雲', text: '「常山趙子龍願隨劉皇叔左右，共破逆賊！」' },
              { speaker: '徐庶', text: '「徐元直願暫任軍師！袁術無道稱帝，今日正是揚威之時！」' },
              { speaker: '袁術', text: '「朕乃大仲皇帝！紀靈，替朕踏平劉備！」' },
            ],
            enemies: ['yuanshu', 'jiling', 'yuanshu_guard', 'yuanshu_guard'],
            env: 'city',
          },
        ],
        postDialogue: [
          { speaker: '旁白', text: '袁術敗亡，徐州平定！趙雲與徐庶正式加入陣營（可於城中【編所】調整出戰陣容與軍師）。' },
          { speaker: '徐庶', text: '「主公，北方曹操已統一河北，遣大將夏侯惇、曹仁直逼【博望坡】！請速往西南方迎敵！」' },
        ],
      },
      {
        locationId: 'bowangpo',
        stages: [
          {
            title: '博望坡・奇謀破曹軍先鋒',
            preDialogue: [
              { speaker: '夏侯惇', text: '「劉備小兒，丞相命我領十萬雄師前來，還不束手就擒！」' },
              { speaker: '徐庶', text: '「博望坡林木茂密，正宜用火計破之！全軍出擊！」' },
            ],
            enemies: ['xiahoudun', 'caoren', 'wei_vanguard', 'wei_vanguard'],
            env: 'forest',
          },
        ],
        postDialogue: [
          { speaker: '夏侯惇', text: '「可惡！竟然中了埋伏，全軍撤退！」' },
          { speaker: '徐庶', text: '「主公，曹操必將傾巢南下。庶才疏學淺，舉薦襄陽【臥龍崗】隱士諸葛亮！請先往【新野城】休整，再親赴【臥龍崗】三顧茅廬！」' },
        ],
      },
    ],
    rewards: { gold: 1300 },
  },
  {
    chapter: 4,
    year: '建安十三年（208年）',
    title: '第四章：三顧茅廬與赤壁大戰',
    subtitle: '隆中定三分，東風焚曹艦',
    targetLocationId: 'wolonggang',
    secondaryTargetId: 'chibi',
    objective: '前往【臥龍崗】請出諸葛亮出山，隨後東進長江【赤壁水寨】大破曹操水師！',
    subSteps: [
      {
        locationId: 'wolonggang',
        noBattleRecruit: ['zhugeliang'],
        dialogue: [
          { speaker: '劉備', text: '「漢室傾頹，奸臣竊命，備不量力，欲伸大義於天下，敢請先生教我！」' },
          { speaker: '諸葛亮', text: '「將軍既帝室之冑，信義著於四海。若跨有荊、益，外結好孫權，內修政理，則霸業可成，漢室可興矣！」' },
          { speaker: '旁白', text: '《隆中對》定鼎天下三分大計！臥龍【諸葛亮】正式加入並接任軍師，解鎖高階策略與強陣！' },
          { speaker: '諸葛亮', text: '「曹操水師已陳兵長江【赤壁水寨】，亮已借得東南風，請主公點兵直撲赤壁！」' },
        ],
      },
      {
        locationId: 'chibi',
        stages: [
          {
            title: '赤壁水寨・先鋒水師戰',
            preDialogue: [
              { speaker: '蔡瑁', text: '「荊州水軍鐵索連舟，劉備你們竟敢以卵擊石！」' },
              { speaker: '諸葛亮', text: '「萬事俱備，只欠東風——如今東風已起，火攻！」' },
            ],
            enemies: ['caimao', 'wei_marine', 'wei_marine', 'wei_vanguard'],
            env: 'chibi',
          },
          {
            title: '赤壁火海・決戰丞相曹操',
            preDialogue: [
              { speaker: '曹操', text: '「竟被諸葛村夫算計！張遼、曹仁護駕，殺出一條血路！」' },
              { speaker: '劉備', text: '「天火助我漢室！眾將士，今日一舉大破曹軍！」' },
            ],
            enemies: ['caocao_chibi', 'zhangliao', 'caoren', 'wei_marine'],
            env: 'chibi',
          },
        ],
        postDialogue: [
          { speaker: '曹操', text: '「赤壁一戰……折我數十萬大軍！撤回許昌！」' },
          { speaker: '孫尚香', text: '「赤壁大捷真是痛快！我孫尚香願隨劉軍征戰天下！」' },
          { speaker: '旁白', text: '【孫尚香】加入陣營！諸葛亮建議趁勝南下平定荊南重鎮【長沙城】！' },
        ],
        postRecruit: ['sunshangxiang'],
      },
    ],
    rewards: { gold: 2200 },
  },
  {
    chapter: 5,
    year: '建安十四年（209年）',
    title: '第五章：平定荊南四郡',
    subtitle: '長沙收黃忠魏延，鳳雛龐統歸心',
    targetLocationId: 'changsha',
    objective: '進軍荊南【長沙城】，力戰老將黃忠與魏延，收服荊南英傑。',
    subSteps: [
      {
        locationId: 'changsha',
        stages: [
          {
            title: '長沙城下・義戰黃忠魏延',
            preDialogue: [
              { speaker: '黃忠', text: '「關將軍威名震世，老夫黃漢升雖年逾六旬，今日亦要領教一二！」' },
              { speaker: '關羽', text: '「老將軍寶刀未老，正合某意，請出招！」' },
            ],
            enemies: ['huangzhong_boss', 'weiyan_boss', 'hanxuan', 'jingnan_guard'],
            env: 'city',
          },
        ],
        postDialogue: [
          { speaker: '黃忠', text: '「劉皇叔仁義無雙，老夫願傾盡餘生報效！」' },
          { speaker: '魏延', text: '「韓玄昏庸，某早欲投明主！魏延願為前部先鋒！」' },
          { speaker: '龐統', text: '「哈哈哈，臥龍既在，怎少得了鳳雛龐士元？西川益州富庶，請隨我西進【成都城】！」' },
          { speaker: '旁白', text: '【黃忠】、【魏延】、【龐統】加入陣營！西川天府之國就在西方！' },
        ],
        postRecruit: ['huangzhong', 'weiyan', 'pangtong'],
      },
    ],
    rewards: { gold: 2800 },
  },
  {
    chapter: 6,
    year: '建安十九年（214年）',
    title: '第六章：入蜀與漢中爭奪戰',
    subtitle: '克成都收錦馬超，定軍山奪漢中',
    targetLocationId: 'chengdu',
    secondaryTargetId: 'hanzhong',
    objective: '西征益州【成都城】收服錦馬超，隨後北上【漢中城】擊敗夏侯淵奪取漢中！',
    subSteps: [
      {
        locationId: 'chengdu',
        stages: [
          {
            title: '成都城外・西川決戰與錦馬超',
            preDialogue: [
              { speaker: '馬超', text: '「西涼馬孟起奉命前來較量！若能勝我手中銀槍，便心服口服歸順蜀漢！」' },
              { speaker: '張飛', text: '「好小子！俺老張正想和你挑燈夜戰三百回合！」' },
            ],
            enemies: ['machao_boss', 'zhangren', 'yizhou_guard', 'yizhou_guard'],
            env: 'city',
          },
        ],
        postDialogue: [
          { speaker: '馬超', text: '「果真名不虛傳！馬超願率西涼鐵騎歸附漢室，共報父仇！」' },
          { speaker: '旁白', text: '成都平定，五虎上將（關羽、張飛、趙雲、黃忠、馬超）全數齊聚！【馬超】加入陣營！' },
          { speaker: '諸葛亮', text: '「益州既得，北面門戶【漢中城】正被曹將夏侯淵、張郃盤踞，速往定軍山決戰！」' },
        ],
        postRecruit: ['machao'],
      },
      {
        locationId: 'hanzhong',
        stages: [
          {
            title: '定軍山・漢中爭奪戰',
            preDialogue: [
              { speaker: '夏侯淵', text: '「妙才在此，誰敢越定軍山雷池一步！」' },
              { speaker: '黃忠', text: '「老夫正要於定軍山斬將奪旗，建不世之功！」' },
            ],
            enemies: ['xiahouyuan', 'zhanghe', 'wei_vanguard', 'wei_elite'],
            env: 'pass',
          },
        ],
        postDialogue: [
          { speaker: '旁白', text: '漢中克復，劉備進位漢中王，蜀漢基業大成！' },
          { speaker: '諸葛亮', text: '「今南方已定，兵甲已足，當獎率三軍，北定中原！請向西北【天水城】進發！」' },
        ],
      },
    ],
    rewards: { gold: 3800 },
  },
  {
    chapter: 7,
    year: '建興六年（228年）',
    title: '第七章：北伐中原',
    subtitle: '天水收姜維，長安破司馬懿',
    targetLocationId: 'tianshui',
    secondaryTargetId: 'changan',
    objective: '出師北伐！先克西北【天水城】收服姜維，再直搗【長安城】大破司馬懿！',
    subSteps: [
      {
        locationId: 'tianshui',
        stages: [
          {
            title: '天水城・智取麒麟兒姜維',
            preDialogue: [
              { speaker: '姜維', text: '「諸葛丞相果真神機妙算！然天水乃我守土，請先過維這一關！」' },
              { speaker: '諸葛亮', text: '「好一個文武雙全的青年奇才！全軍不可輕敵！」' },
            ],
            enemies: ['jiangwei_boss', 'caozhen', 'wei_elite', 'wei_elite'],
            env: 'pass',
          },
        ],
        postDialogue: [
          { speaker: '姜維', text: '「丞相仁德智計，維願拜於門下，誓死匡扶大漢！」' },
          { speaker: '旁白', text: '天水麒麟兒【姜維】加入陣營！前方即是司馬懿重兵把守的關中重鎮【長安城】！' },
        ],
        postRecruit: ['jiangwei'],
      },
      {
        locationId: 'changan',
        stages: [
          {
            title: '五丈原與長安・臥龍對決塚虎',
            preDialogue: [
              { speaker: '司馬懿', text: '「孔明，你六出祁山，今日竟能兵臨長安城下！且看誰的八卦奇陣更勝一籌！」' },
              { speaker: '諸葛亮', text: '「司馬仲達，漢賊不兩立，王業不偏安——今日便是見分曉之時！」' },
            ],
            enemies: ['simayi_changan', 'caozhen', 'zhanghe', 'wei_elite', 'wei_elite'],
            env: 'palace',
          },
        ],
        postDialogue: [
          { speaker: '司馬懿', text: '「可恨……諸葛亮竟真的攻破長安！急撤回許昌拱衛魏王！」' },
          { speaker: '諸葛亮', text: '「長安重歸大漢！如今大勢已定，先赴江東【建業城】一統東南，再決戰中原【許昌皇都】，則天下歸一！」' },
        ],
      },
    ],
    rewards: { gold: 5200 },
  },
  {
    chapter: 8,
    year: '延熙元年（238年）',
    title: '第八章：天下歸一',
    subtitle: '平定江東建業，決戰許昌皇都，一統華夏',
    targetLocationId: 'jianye',
    secondaryTargetId: 'xuchang',
    objective: '平定江東【建業城】孫權，並直搗中原【許昌皇都】決戰曹魏，完成統一天下大業！',
    subSteps: [
      {
        locationId: 'jianye',
        stages: [
          {
            title: '建業決戰・江東霸主孫權',
            preDialogue: [
              { speaker: '孫權', text: '「江東三世基業，豈容拱手讓人！陸遜、甘寧，傾江東全力迎敵！」' },
              { speaker: '劉備', text: '「為免蒼生再受戰火之苦，今日必當一統南北！」' },
            ],
            enemies: ['sunquan', 'luxun', 'ganning', 'wu_elite', 'wu_elite'],
            env: 'chibi',
          },
        ],
        postDialogue: [
          { speaker: '孫權', text: '「大勢所趨，非人力可違……江東願歸大漢一統！」' },
          { speaker: '諸葛亮', text: '「東南已定！天下僅餘中原【許昌皇都】最後一戰，主公，全軍直指許昌！」' },
        ],
      },
      {
        locationId: 'xuchang',
        stages: [
          {
            title: '許昌皇都・虎衛雙雄防線',
            preDialogue: [
              { speaker: '典韋', text: '「想見魏王，先過俺典韋與許褚這關！」' },
              { speaker: '關羽', text: '「虎衛猛將，來得好！眾將隨我衝破宮門！」' },
            ],
            enemies: ['dianwei', 'xuchu', 'zhangliao', 'wei_elite', 'wei_elite'],
            env: 'palace',
          },
          {
            title: '許昌金鑾殿・天下歸一終極決戰',
            preDialogue: [
              { speaker: '曹操', text: '「劉玄德！當年青梅煮酒，孤言天下英雄唯使君與操耳——如今數十載風雲，就在今日了斷吧！」' },
              { speaker: '司馬懿', text: '「大魏國運在此一舉，全軍死戰！」' },
              { speaker: '劉備', text: '「自桃園結義以來，多少英傑浴血沙場，皆為天下蒼生！諸將隨我，成就千秋一統！」' },
            ],
            enemies: ['caocao_final', 'simayi_final', 'zhangliao', 'xiahoudun', 'wei_elite'],
            env: 'palace',
          },
        ],
        postDialogue: [
          { speaker: '曹操', text: '「哈哈哈哈……玄德，你贏了。這片江山與百姓，便託付於你吧！」' },
          { speaker: '諸葛亮', text: '「恭喜主公！四海歸心，九州一統，炎漢中興大業終於功成！」' },
          { speaker: '旁白', text: '自黃巾起義起兵涿郡，歷經虎牢、徐州、赤壁、入蜀、漢中、北伐，終至許昌一統華夏！天下太平，千古傳頌！' },
        ],
      },
    ],
    rewards: { gold: 10000 },
  },
];

/**
 * Random encounter tables by map region / chapter progression
 */
export function getRandomEncounter(x, z, chapter) {
  // Determine enemy tier based on chapter & distance from starting area
  if (chapter === 1) {
    const pools = [
      ['yt_soldier', 'yt_soldier'],
      ['yt_soldier', 'yt_archer'],
      ['yt_soldier', 'yt_soldier', 'yt_archer'],
    ];
    return { enemies: pools[Math.floor(Math.random() * pools.length)], env: 'plains', title: '黃巾游擊隊' };
  }
  if (chapter === 2) {
    const pools = [
      ['xiliang_cav', 'xiliang_cav'],
      ['xiliang_cav', 'yt_archer', 'xiliang_cav'],
      ['xiliang_cav', 'xiliang_cav', 'xiliang_cav'],
    ];
    return { enemies: pools[Math.floor(Math.random() * pools.length)], env: 'pass', title: '西涼巡邏騎兵' };
  }
  if (chapter === 3) {
    const pools = [
      ['yuanshu_guard', 'yuanshu_guard', 'yuanshu_guard'],
      ['wei_vanguard', 'wei_vanguard'],
      ['yuanshu_guard', 'wei_vanguard', 'yuanshu_guard'],
    ];
    return { enemies: pools[Math.floor(Math.random() * pools.length)], env: 'forest', title: '敵軍斥候部隊' };
  }
  if (chapter === 4) {
    const pools = [
      ['wei_marine', 'wei_marine', 'wei_vanguard'],
      ['wei_marine', 'wei_marine', 'wei_marine'],
    ];
    return { enemies: pools[Math.floor(Math.random() * pools.length)], env: 'chibi', title: '長江曹軍巡船' };
  }
  if (chapter === 5) {
    const pools = [
      ['jingnan_guard', 'jingnan_guard', 'jingnan_guard'],
      ['jingnan_guard', 'wei_marine', 'jingnan_guard'],
    ];
    return { enemies: pools[Math.floor(Math.random() * pools.length)], env: 'plains', title: '荊南巡防軍' };
  }
  if (chapter === 6) {
    const pools = [
      ['yizhou_guard', 'yizhou_guard', 'yizhou_guard'],
      ['yizhou_guard', 'wei_vanguard', 'yizhou_guard', 'yizhou_guard'],
    ];
    return { enemies: pools[Math.floor(Math.random() * pools.length)], env: 'pass', title: '蜀道守關精兵' };
  }
  if (chapter === 7) {
    const pools = [
      ['wei_elite', 'wei_elite', 'wei_elite'],
      ['wei_elite', 'wei_elite', 'wei_vanguard', 'wei_elite'],
    ];
    return { enemies: pools[Math.floor(Math.random() * pools.length)], env: 'pass', title: '曹魏虎豹騎' };
  }
  const pools = [
    ['wu_elite', 'wu_elite', 'wu_elite'],
    ['wei_elite', 'wei_elite', 'wei_elite', 'wei_elite'],
  ];
  return { enemies: pools[Math.floor(Math.random() * pools.length)], env: 'plains', title: '決戰精銳部隊' };
}

const LOC_BY_ID = Object.fromEntries(LOCATIONS.map((l) => [l.id, l]));
export const ROAD_SEGMENTS = ROAD_CONNECTIONS.map(([a, b]) => {
  const la = LOC_BY_ID[a];
  const lb = LOC_BY_ID[b];
  return [la.x, la.z, lb.x, lb.z];
});

export function getYellowRiverZ(x) {
  const sx = x / WORLD_MAP_SCALE;
  return (-10.5 + Math.sin(sx * 0.14) * 2.2 + (sx > 8 ? -1.5 : 0)) * WORLD_MAP_SCALE;
}

export function getYangtzeRiverZ(x) {
  const sx = x / WORLD_MAP_SCALE;
  return (10.5 + Math.sin(sx * 0.15 + 0.5) * 2.0 + (sx < -8 ? 2.8 : 0)) * WORLD_MAP_SCALE;
}

/**
 * Find scenic bridge points where major Imperial Roads cross the Yellow River or Yangtze River!
 */
export function getRoadRiverBridges() {
  const bridges = [];
  for (const [x1, z1, x2, z2] of ROAD_SEGMENTS) {
    const steps = 40;
    const angle = Math.atan2(x2 - x1, z2 - z1);
    for (const riverFn of [getYellowRiverZ, getYangtzeRiverZ]) {
      let prevDiff = null;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = x1 + (x2 - x1) * t;
        const pz = z1 + (z2 - z1) * t;
        const diff = pz - riverFn(px);
        if (prevDiff !== null && ((prevDiff <= 0 && diff >= 0) || (prevDiff >= 0 && diff <= 0))) {
          if (px > -54 && px < 56) {
            bridges.push({ x: px, z: riverFn(px), angle });
          }
          break;
        }
        prevDiff = diff;
      }
    }
  }
  return bridges;
}

/**
 * Helper: evaluate terrain type at continuous world coordinate (x, z).
 * Used by both 3D terrain mesh builder, movement collision, minimap, and Grand World Map!
 */
export function getTerrainAt(x, z) {
  // Outside map bounds -> ocean/impassable border
  if (x < MAP_BOUNDS.minX || x > MAP_BOUNDS.maxX || z < MAP_BOUNDS.minZ || z > MAP_BOUNDS.maxZ) {
    return 'water';
  }
  const sx = x / WORLD_MAP_SCALE;
  const sz = z / WORLD_MAP_SCALE;

  // East China Sea / coastline on far east
  const coastX = 25.5 + Math.sin(sz * 0.16) * 2.4 - Math.max(0, (sz - 8) * 0.2);
  if (sx > coastX) return 'water';
  // South China Sea
  if (sz > 21.5 + Math.sin(sx * 0.2) * 1.2) return 'water';

  // Ensure all cities & immediate approaches are always walkable plains/roads!
  for (const loc of LOCATIONS) {
    const dx = x - loc.x;
    const dz = z - loc.z;
    if (dx * dx + dz * dz < 16.0) return 'road';
  }

  // Major Imperial Roads connecting story cities (always walkable, including river bridges!)
  for (const [x1, z1, x2, z2] of ROAD_SEGMENTS) {
    const d = distToSegment(x, z, x1, z1, x2, z2);
    if (d < 2.2) return 'road';
  }

  // Yellow River (黃河) flowing across the north
  const yellowRiverZ = getYellowRiverZ(x);
  if (Math.abs(z - yellowRiverZ) < 2.35 && sx > -24 && sx < 26) {
    return 'river';
  }

  // Yangtze River (長江) flowing across the south-central map
  const yangtzeZ = getYangtzeRiverZ(x);
  if (Math.abs(z - yangtzeZ) < 2.85 && sx > -25 && sx < 26) {
    return 'river';
  }

  // Mountain ranges (Qinling, Taihang, Ba-Shu mountains)
  const n1 = Math.sin(sx * 0.27) * Math.cos(sz * 0.27);
  const n2 = Math.sin((sx + sz) * 0.2);
  if (sx < -24.5) return 'mountain';
  if (sz < -20.5) return 'mountain';
  if (n1 + n2 * 0.5 > 0.85) return 'mountain';

  // Lush forests & groves across the expanded terrain
  if (Math.sin(sx * 0.34 + 1.2) * Math.cos(sz * 0.32 - 0.7) > 0.32) {
    return 'forest';
  }

  return 'plain';
}

function distToSegment(px, pz, x1, z1, x2, z2) {
  const vx = x2 - x1;
  const vz = z2 - z1;
  const wx = px - x1;
  const wz = pz - z1;
  const c1 = vx * wx + vz * wz;
  if (c1 <= 0) return Math.hypot(px - x1, pz - z1);
  const c2 = vx * vx + vz * vz;
  if (c2 <= c1) return Math.hypot(px - x2, pz - z2);
  const b = c1 / c2;
  const bx = x1 + b * vx;
  const bz = z1 + b * vz;
  return Math.hypot(px - bx, pz - bz);
}

export function isWalkable(x, z) {
  const t = getTerrainAt(x, z);
  return t === 'plain' || t === 'forest' || t === 'road';
}

window.XC3_COLLECTIBLES = {
  gems: [
    { id: "tailwind", nameZh: "疾风", nameEn: "Tailwind", category: "defender", effect: "提升敏捷（Lv.I +10 → Lv.X +35）。", bestFor: "回避型防御者，如疾风士。" },
    { id: "steel-protection", nameZh: "钢之守护", nameEn: "Steel Protection", category: "defender", effect: "提升格挡率（Lv.I +5 → Lv.X +30 个百分点）。", bestFor: "格挡型防御者，如守卫指挥官。" },
    { id: "ultimate-counter", nameZh: "终极反击", nameEn: "Ultimate Counter", category: "defender", effect: "受到伤害时，以一定比例攻击力反击（Lv.I 80% → Lv.X 280%）。", bestFor: "高耐久、常被集火的防御者。" },
    { id: "brimming-spirit", nameZh: "斗志昂扬", nameEn: "Brimming Spirit", category: "defender", effect: "使用战技产生的仇恨提升（Lv.I +20% → Lv.X +45%）。", bestFor: "需要稳定接仇的防御者。" },
    { id: "perilous-presence", nameZh: "危险气息", nameEn: "Perilous Presence", category: "defender", effect: "战斗开始时即带有敌人仇恨。", bestFor: "开场拉怪、保护脆皮队友。" },
    { id: "steelcleaver", nameZh: "斩钢", nameEn: "Steelcleaver", category: "attacker", effect: "提升攻击力（Lv.I +20 → Lv.X +70）。", bestFor: "所有攻击者，尤其是物理输出。" },
    { id: "accurate-grace", nameZh: "精准", nameEn: "Accurate Grace", category: "attacker", effect: "提升命中（Lv.I +20 → Lv.X +45）。", bestFor: "高闪避敌人、越级挑战。" },
    { id: "analyze-weakness", nameZh: "弱点分析", nameEn: "Analyze Weakness", category: "attacker", effect: "提升暴击伤害加成（Lv.I +20% → Lv.X +70 个百分点）。", bestFor: "高暴击率职阶，如攻骑士、全金属猎豹。" },
    { id: "swelling-scourge", nameZh: "增幅灾厄", nameEn: "Swelling Scourge", category: "attacker", effect: "提升对敌人施加减益的效果（Lv.I +25% → Lv.X +50%）。", bestFor: "减益流，如机械刺客。" },
    { id: "refined-incantation", nameZh: "增幅咏唱", nameEn: "Refined Incantation", category: "attacker", effect: "延长对敌人减益的持续时间（Lv.I +25% → Lv.X +50%）。", bestFor: "需要长期维持减益的队伍。" },
    { id: "lifebearer", nameZh: "生命承载", nameEn: "Lifebearer", category: "healer", effect: "提升治疗力（Lv.I +20 → Lv.X +45）。", bestFor: "所有治疗者。" },
    { id: "soothing-breath", nameZh: "治愈气息", nameEn: "Soothing Breath", category: "healer", effect: "复活队友时恢复更多 HP（Lv.I +20% → Lv.X +45%），并提升治疗力 +15。", bestFor: "高难、容易倒人的队伍。" },
    { id: "lifesaving-expertise", nameZh: "救命技巧", nameEn: "Lifesaving Expertise", category: "healer", effect: "加快复活队友的速度（Lv.I +20% → Lv.X +45%），并提升治疗力 +15。", bestFor: "需要快速救人的治疗者。" },
    { id: "swelling-blessing", nameZh: "增幅祝福", nameEn: "Swelling Blessing", category: "healer", effect: "提升自身施放增益的效果（Lv.I +25% → Lv.X +50%）。", bestFor: "增益型治疗者，如星辉士。" },
    { id: "refined-blessing", nameZh: "增幅庇护", nameEn: "Refined Blessing", category: "healer", effect: "延长自身施放增益的持续时间（Lv.I +25% → Lv.X +50%）。", bestFor: "领域与持续增益流派。" },
    { id: "ironclad", nameZh: "铁壁", nameEn: "Ironclad", category: "general", effect: "提升最大 HP（Lv.I +100 → Lv.X +1500）。", bestFor: "所有角色，尤其是前排与新手。" },
    { id: "steady-striker", nameZh: "连续攻击", nameEn: "Steady Striker", category: "general", effect: "缩短自动攻击间隔（Lv.I -15% → Lv.X -40%）。", bestFor: "依赖自动攻击填充的安格努斯职阶。" },
    { id: "doublestrike", nameZh: "双击", nameEn: "Doublestrike", category: "general", effect: "自动攻击有概率追加一次攻击（Lv.I 15% → Lv.X 40%）。", bestFor: "自动攻击型输出。" },
    { id: "empowered-combo", nameZh: "强化连击", nameEn: "Empowered Combo", category: "general", effect: "提升取消攻击的伤害加成（Lv.I +25% → Lv.X +75%）。", bestFor: "手动操作角色、取消流。" },
    { id: "disperse-bloodlust", nameZh: "分散杀气", nameEn: "Disperse Bloodlust", category: "general", effect: "降低使用战技产生的仇恨（Lv.I -20% → Lv.X -45%）。", bestFor: "容易 OT 的攻击者/治疗者。" }
  ],
  gemTips: [
    "宝珠只需要制作一次，全队共用；制作后可以给多名角色装备。",
    "每种宝珠有 10 级，高等级直接覆盖低等级；不用从 I 级一路做上去。",
    "每个角色最多装备 3 个宝珠，按当前职阶切换，不要一套用到死。",
    "推荐通用组合：攻击者「斩钢 + 弱点分析 + 强化连击」；防御者「钢之守护/疾风 + 斗志昂扬 + 铁壁」；治疗者「生命承载 + 增幅祝福 + 治愈气息」。",
    "Lv.X 宝珠需要 5 个超纯宝石与 3 个以太圆筒，材料主要来自后期冠名怪与最终区域。"
  ],
  recipes: [
    { id: "field-soup", nameZh: "玛娜娜亲手做的野战汤", effect: "等级经验 +5%，职阶经验 +5%", ingredients: "辉星萝卜×2、彗星胡萝卜×2、兔妖的肉×1", unlock: "到达雷森特湖休息点后" },
    { id: "bestir-wrap", nameZh: "绵绵极品巴思提尔卷饼", effect: "打倒敌人获得 G +10%，掉落率 +5%", ingredients: "甜甜小香肠×2、糕粉小麦×3、缤纷芹菜×2、薄雾芦笋×1", unlock: "在 4 号殖民地野外食堂品尝蔬菜丝巴思提尔卷饼后" },
    { id: "bayssandwich", nameZh: "清爽凉风拜斯三明治", effect: "掉落率 +15%，收藏道具取得数 +15%", ingredients: "长足兽的面膜×2、糕粉小麦×3、盐味高丽菜×1、渺小坚果×1、蓝龙苦瓜×1", unlock: "在 30 号殖民地洞内食堂品尝鱼片拜斯三明治后" },
    { id: "korgali", nameZh: "分量十足的烤柯尔加利", effect: "打倒敌人获得 G +25%，收藏道具取得数 +15%", ingredients: "母甲兽熟成沙朗×1、红壳大戟×1、马吉罗勒×2、优雅菠萝果×1、巨蜂的蜜×3", unlock: "在约塔殖民地野外食堂品尝川乌肉烤柯尔加利后" },
    { id: "spicy-beans", nameZh: "呛辣卤豆", effect: "职阶经验 +15%，收藏道具取得数 +5%", ingredients: "乳白大豆×1、香辣坚果×4、酥脆坚果×1、赤月花×3、火焰杏子×2", unlock: "在 9 号殖民地野外食堂品尝菜豆卤布鲁培后" },
    { id: "vegetable-raklati", nameZh: "浓稠蔬菜雷克拉缇", effect: "等级经验 +5%，打倒敌人获得 G +15%", ingredients: "公甲兽的香酥肉×2、纵横纹瓜×2、膨胀葱×2、粘稠青豆×3、国王万寿菊×1", unlock: "在伽玛殖民地野外食堂品尝蔬菜嫩肉雷克拉缇后" },
    { id: "grilled-fish", nameZh: "烤津美美肥嫩大鱼", effect: "等级经验 +15%，收藏道具取得数 +5%", ingredients: "怪鲑鱼的清爽白肉×2、银色坚果×2、丛生姬菇×2、硬板大叶×1、调味种子×2", unlock: "在拉姆达殖民地洞内食堂品尝烤津美美红肉鱼后" },
    { id: "morcna-salad", nameZh: "爽脆莫尔克纳沙拉", effect: "打倒敌人获得 G +10%，掉落率 +20%", ingredients: "巨魔的压缩肉×4、紫色甜椒×2、爵士青菜×3、摩孟芒果×1、昨明叶×2", unlock: "在塔乌殖民地野外食堂品尝常绿草莫尔克纳沙拉后" },
    { id: "meruti-stew", nameZh: "咕噜咕噜炖麦鲁堤", effect: "职阶经验 +20%，收藏道具取得数 +10%", ingredients: "母甲兽熟成沙朗×2、漆黑葡萄×2、百万芹菜×3、坚硬李子×1、贝米尼洋葱×2", unlock: "在 11 号殖民地野外食堂品尝兽肉炖麦鲁堤后" },
    { id: "red-boiled-fish", nameZh: "暗红色松软水煮鱼", effect: "等级经验 +20%，掉落率 +10%", ingredients: "怪鲑鱼的清爽白肉×2、三胞胎番茄×1、异色豌豆×3、酿成香檬×1、速生鼠尾草×2", unlock: "在都市赛琪巴食堂品尝利剑水煮活鱼后" },
    { id: "shrimp", nameZh: "水煮光辉宝珠虾", effect: "打倒敌人获得 G +30%，掉落率 +25%，收藏道具取得数 +10%", ingredients: "琅玕龙虾×1、分身薯×3、紫晶柠檬×1、净白圆瓜×3", unlock: "在都市赛琪巴食堂品尝鲁莽水煮全虾后" },
    { id: "ninin", nameZh: "绵密酥皮尼宁", effect: "掉落率 +20%，收藏道具取得数 +45%", ingredients: "斑点龙鱼的前腹肉×3、七色苦薯×2、罕见莓果×3、慕斯胡桃×2、挤挤莱姆×2", unlock: "在缪乌殖民地野外食堂品尝酥皮尼宁后" },
    { id: "visiad", nameZh: "醇郁奢华维思亚德", effect: "等级经验 +30%，收藏道具取得数 +20%", ingredients: "翻车鲀的厚实肉鳍×1、向阳花×1、廷命胡桃×2、覆盆豆×3、玉板鱿参×1", unlock: "在奥利维尔要塞舞者食堂品尝熟成柔肉维思亚德后" },
    { id: "emergency-rations", nameZh: "震撼味觉的紧急粮食", effect: "掉落率 +35%，收藏道具取得数 +35%", ingredients: "杂音矿石×3、雪晶花雕×2、弹性木耳×3、火辣芥末×1、虫卵种子×2", unlock: "在中央军房食堂品尝追求营养的紧急粮食后" },
    { id: "sashimi-platter", nameZh: "大海原善良生鱼片拼盘", effect: "职阶经验 +30%，掉落率 +10%", ingredients: "日光鲑的发光鱼鳍×2、斑点龙鱼的前腹肉×2、短吻怪鱼的顶级红肉×1、韧滑血叶×1、银河紫苏×3", unlock: "在天归处刑场执勤室休息区品尝文尔缇亚综合生鱼片拼盘后" },
    { id: "miyabi-rice", nameZh: "美雅的真诚蒸饭", effect: "职阶经验 +15%，打倒敌人获得 G +15%，掉落率 +15%", ingredients: "螺旋水稻×3、辉星萝卜×2、怪鲑鱼的清爽白肉×1、甘甜酱油×2", unlock: "完成美雅突破任务" },
    { id: "secret-noodles", nameZh: "秘传什锦面·玛娜娜改", effect: "等级经验 +35%，职阶经验 +35%", ingredients: "母羊角兽的点点霜降肉×1、巨魔的喉咙玉蜜×1、铤蛇的气心脊肉×1、尖角龙鱼福极致前腹肉×1", unlock: "完成美雅突破任务" },
    { id: "monica-curry", nameZh: "莫妮卡特制咖喱", effect: "等级经验 +25%，打倒敌人获得 G +25%，掉落率 +20%", ingredients: "甜甜小香肠×3、炸弹芦笋×1、千愈胡萝卜×3、金粟薯×2、幸运香料×1", unlock: "完成美雅突破任务" },
    { id: "miso-soup", nameZh: "玛娜娜亲手做的味噌汤", effect: "等级经验 +15%，职阶经验 +25%，收藏道具取得数 +20%", ingredients: "辉星萝卜×2、彗星胡萝卜×2、兔妖的肉×1、味噌×1", unlock: "完成特莱登突破任务" },
    { id: "improved-soup", nameZh: "玛娜娜的改良野战汤", effect: "等级经验 +15%，职阶经验 +10%，掉落率 +15%", ingredients: "辉星萝卜×1、彗星胡萝卜×1、腰部刺槐豆×3", unlock: "基础食谱 / 后续解锁" }
  ],
  recipeTips: [
    "料理在任意殖民地食堂或休息点食用，效果有时限；进 BOSS 战前再补。",
    "没有足够食材时可用 1 枚诺彭硬币代替，但硬币还有更重要的用途，非紧急不建议。",
    "经验类料理适合练职阶，掉落类料理适合刷宝珠材料与冠名怪。",
    "「美雅的真诚蒸饭」「秘传什锦面」「莫妮卡特制咖喱」是后期高效练级/练职阶料理。"
  ],
  accessories: {
    image: "assets/tables/accessories.jpg",
    notes: [
      "「传说咬咬」：每秒逐渐获得仇恨（效果特大），位于莫尔克纳大森林下层「遗忘大窟」深处，需先击败 Lv105 惨烈龙尼尔兹宾忒，再从后方藤蔓爬上去。",
      "「七铁巨神的遗产」：玛尔斯、墨丘利、露娜、朱比特、维纳斯、萨图恩、索尔七只耳环，分散在各地隐藏区域；部分需要第七章开船后才能返回。",
      "「螺旋存储器」：HP 变为 1 并在 5 秒内无敌，常用于越级开箱/跑图。",
      "「破防别针」「疾风手环」「光学头带」「熟习首饰/学习首饰」都是流程中值得留意的功能性饰品。",
      "完整饰品表见本页下方速查图；具体数值以游戏内为准。"
    ]
  },
  traversal: [
    { id: "wall", name: "攀墙", unlock: "第三章「温柔的右手」", use: "攀爬紫色藤蔓墙面。" },
    { id: "scree", name: "流沙行走", unlock: "第三章「力量的方向」", use: "在流沙斜坡上移动。" },
    { id: "rope", name: "滑索", unlock: "第四章「自然」", use: "沿绳索滑过峡谷。" },
    { id: "hazard", name: "危险地形无效化", unlock: "第六章「非人少女」", use: "免疫毒沼/灼热地面等地形伤害。" }
  ],
  collectopaedia: [
    { region: "亚艾提亚", note: "起点区域，9 号殖民地与米利库平原。适合刷早期食材与基础素材。" },
    { region: "佛尼斯", note: "沙漠、湿原与雷贝高原，冠名怪密集，中期练级与宝珠材料主产地。" },
    { region: "潘特拉斯", note: "森林、瀑布与地下洞窟；莫尔克纳大森林下层是后期高等级区域。" },
    { region: "希维拉浮游岩礁", note: "主堡外围的浮岛群，需要滑索与攀墙，冠名怪等级约 38-64。" },
    { region: "主堡", note: "主线后期区域，室内宝箱与冠名怪较多。" },
    { region: "嘉登西亚", note: "大剑与艾尔提亚海；第五章后开放，海图探索、支线与最强珍稀种。" },
    { region: "亚艾提亚上层部", note: "第六章后开放，卡普托柯尔山岭、都市周边与灭光之虚。" }
  ],
  collectTips: [
    "收藏道具（Collectibles）在发光点拾取；每个区域的图鉴会记录已发现种类。",
    "殖民地「收藏手册卡片」需要提交指定道具，是殖民地羁绊与奖励的重要来源。",
    "以太传输线（Ether Channel）需要先用场景技能清除障碍或从高处滑入。",
    "物资箱分普通箱、以太箱与冠名怪掉落；后期可回头补前期的物资箱。",
    "诺彭硬币分银/金，用于交换、料理与宝珠；前期不要全部花在料理上。",
    "诺彭名册需要找到各地诺彭并收集石头，最终在第六章完成。"
  ],
  nopon: [
    { title: "银诺彭硬币", text: "最常见的诺彭硬币，用于交换、料理与部分宝珠制作。" },
    { title: "金诺彭硬币", text: "稀有硬币，通常来自冠名怪、任务与后期交换。" },
    { title: "诺彭名册", text: "第二章在山丘铁巨神处接取，寻找各地诺彭；第六章可完成。" },
    { title: "七名诺彭", text: "与诺彭名册相关的收集线，位置分散，建议按章节顺路完成。" }
  ]
};

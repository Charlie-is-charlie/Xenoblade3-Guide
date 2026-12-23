window.XC3_OVERVIEW = {
  meta: {
    title: "异度神剑3 攻略",
    subtitle: "Aionios Guide",
    game: "异度神剑3（异度之刃3）",
    gameEn: "Xenoblade Chronicles 3",
    tagline: "从第一章到第七章，从 6 名主角到 22 位英雄、28 个职阶。",
    edition: "本体 + 扩展票 + Switch 2 Edition",
    updated: "2026-12-23",
    version: "1.1.0",
    description: "《异度神剑3》中文离线攻略：主线七章、配装推荐、英雄与觉醒、28 职阶、战斗系统、衔尾蛇、任务、冠名怪、宝珠、料理、收集、DLC 与 Switch 2 新增内容。"
  },
  stats: [
    { value: "7", label: "主线章节", sub: "第一章～第七章" },
    { value: "22", label: "英雄", sub: "本体 19 + DLC 3" },
    { value: "28", label: "职阶", sub: "含 3 个新增职阶" },
    { value: "99", label: "冠名怪", sub: "含 5 只最强珍稀种" }
  ],
  editions: [
    {
      id: "base",
      name: "本体",
      date: "2022-07-29",
      color: "teal",
      summary: "六名主角、七章主线、19 位英雄与 25 个职阶。",
      items: ["主线七章", "19 位英雄", "25 个职阶", "4 个场景技能", "冠名怪 / 宝珠 / 料理"]
    },
    {
      id: "expansion",
      name: "扩展票",
      date: "2022-2023",
      color: "amber",
      summary: "伊诺、玛蒂亚与《崭新的未来》剧本。",
      items: ["Wave 2：伊诺", "Wave 3：玛蒂亚", "Wave 4：崭新的未来", "挑战战斗与服装"]
    },
    {
      id: "switch2",
      name: "Switch 2 Edition",
      date: "2026-12-03",
      color: "violet",
      summary: "4K/60fps、Heroes' Vault 与新英雄 Shimmer。",
      items: ["新英雄 Shimmer", "Heroes' Vault 模式", "画质与帧率升级", "存档继承 / 升级包"]
    }
  ],
  quickStart: [
    {
      step: "01",
      title: "先设定你的周目",
      text: "在右上角「我的计划」里选当前章节、版本与难度。攻略会按你的进度显示提示，所有勾选只保存在本机。",
      page: "plan"
    },
    {
      step: "02",
      title: "主线优先，支线随缘",
      text: "主线会持续解锁英雄、职阶与场景技能。卡关时先做附近支线、休息点讨论情报，再回来推进。",
      page: "story"
    },
    {
      step: "03",
      title: "把英雄变成职阶",
      text: "招募英雄后，先用继承者把该职阶练到 10 级，再做觉醒任务把上限提到 20 级。",
      page: "heroes"
    },
    {
      step: "04",
      title: "战斗先学三件事",
      text: "保持攻/防/疗平衡；用战技取消自动攻击；把职阶战技与精通战技合成融合战技。",
      page: "combat"
    },
    {
      step: "05",
      title: "探索不要只走主线",
      text: "攀墙、流沙、滑索、危险地形无效化会打开大量隐藏区域；冠名怪、宝珠与料理是主要成长来源。",
      page: "collect"
    },
    {
      step: "06",
      title: "终盘再收尾",
      text: "通关后可继续收集英雄、觉醒、冠名怪与宝珠 X。2026 版新增 Shimmer 在第六章后即可开始。",
      page: "dlc"
    }
  ],
  routes: [
    {
      title: "第一章～第二章",
      subtitle: "打好系统基础",
      text: "熟悉自动攻击、战技、取消、连锁与职阶。第二章解锁宝珠与料理，优先把「野战汤」做出来。",
      tags: ["教学", "宝珠", "料理"]
    },
    {
      title: "第三章",
      subtitle: "英雄爆发期",
      text: "艾赛尔、鲁迪、泽恩、师道、里克&玛娜娜、格雷、新名等陆续加入。优先拿攀墙与流沙技能。",
      tags: ["英雄", "攀墙", "流沙"]
    },
    {
      title: "第四章",
      subtitle: "探索加速",
      text: "让叶加入后获得滑索。开始清理殖民地支线，准备第五章的大规模战斗。",
      tags: ["滑索", "殖民地", "支线"]
    },
    {
      title: "第五章",
      subtitle: "转折点",
      text: "城市、海图与特莱登、真白、莫妮卡等英雄开放。建议在进入第六章前把能做的觉醒与支线清一清。",
      tags: ["城市", "海图", "觉醒"]
    },
    {
      title: "第六章",
      subtitle: "收束与选择",
      text: "冈度、美雅、神南火、七饭等加入；七饭提供危险地形无效化。开始处理主力的职阶 20 级。",
      tags: ["七饭", "职阶 20", "Side Story"]
    },
    {
      title: "第七章～通关后",
      subtitle: "终盘与隐藏内容",
      text: "主线终盘、尼娅与梅利娅、四只最强珍稀种、Lv120 隐藏 BOSS。2026 版 Shimmer 也可在此阶段收尾。",
      tags: ["终盘", "最强珍稀种", "DLC"]
    }
  ],
  features: [
    {
      icon: "star",
      title: "配装推荐",
      text: "主角与英雄的职阶、宝珠、饰品、战技/技能优先级与队伍分工，直接照着配。",
      page: "builds"
    },
    {
      icon: "book",
      title: "主线七章",
      text: "每章的目标、BOSS、解锁与避坑提示，按你的当前章节高亮。",
      page: "story"
    },
    {
      icon: "users",
      title: "22 位英雄",
      text: "招募、觉醒、继承者与内容版本筛选，一张表看清谁该先练。",
      page: "heroes"
    },
    {
      icon: "layers",
      title: "28 个职阶",
      text: "定位、解锁、觉醒、核心战技与配装提示，附官方风格速查表。",
      page: "classes"
    },
    {
      icon: "skull",
      title: "冠名怪图鉴",
      text: "按地区与等级筛选，标记击败进度，快速定位灵魂骇客素材。",
      page: "monsters"
    },
    {
      icon: "gem",
      title: "宝珠与料理",
      text: "20 种宝珠、20 道料理、饰品与场景技能，全部可勾选。",
      page: "collect"
    },
    {
      icon: "sparkles",
      title: "DLC 与 2026 新增",
      text: "伊诺、玛蒂亚、崭新的未来，以及 Shimmer 的完整解锁步骤。",
      page: "dlc"
    }
  ],
  tips: [
    "主菜单 → 系统 → 训练：任何时候都能复习战斗教学。",
    "休息点的「讨论」是大量支线的真正起点，看到情报气泡就顺手收集。",
    "职阶经验主要来自用该职阶战斗；低等级敌人给的经验会递减，别只刷低级怪。",
    "英雄的继承者先用对应职阶练到 10 级，再去做觉醒任务，能少走很多弯路。",
    "宝珠只需要做一次，全队可共用；优先做当前主力职阶需要的三类。",
    "料理效果有时限，进 BOSS 战前再吃；没食材时可用诺彭硬币应急。",
    "连锁攻击里，攻击者先手、治疗者卡 99%、防御者收尾是稳定的 Amazing 思路。",
    "冠名怪全部可重复挑战，前期打不过可以记下位置，终盘回来补。",
    "通关后不要急着开二周目：先做隐藏英雄、觉醒与 Lv120 隐藏 BOSS。",
    "2026 Switch 2 版的 Shimmer 是独立英雄任务，不依赖通关，但需要先完成 Heroes' Vault 教学。"
  ]
};

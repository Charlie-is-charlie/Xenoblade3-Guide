window.XC3_BUILDS = {
  meta: {
    title: "配装推荐",
    lead: "不是资料表，而是可以直接照着配的方案：职阶、宝珠、饰品、战技/技能优先级、队伍分工与连锁顺序。"
  },
  party: {
    templates: [
      {
        title: "均衡队（推荐）",
        roles: "2 攻击 + 2 防御 + 2 治疗",
        picks: ["flash-fencer", "incursor", "zephyr", "guardian-commander", "war-medic", "signifer"],
        text: "最稳的通用配置。攻击者负责输出，防御者保持目标线，治疗者保证续航；英雄位按需要补输出、坦克或增益。"
      },
      {
        title: "速杀队",
        roles: "3 攻击 + 1 防御 + 2 治疗",
        picks: ["flash-fencer", "incursor", "ogre", "zephyr", "war-medic", "signifer"],
        text: "适合杂兵和普通冠名怪。三个攻击者要有人负责破防/倒地，防御者要能稳住仇恨，否则治疗者很容易被追。"
      },
      {
        title: "越级 / 冠名怪队",
        roles: "2 攻击 + 2 防御 + 2 治疗 + 1 英雄",
        picks: ["incursor", "stalker", "zephyr", "guardian-commander", "war-medic", "signifer"],
        text: "越级时优先保证生存和反应连携：破防 → 倒地 → 眩晕 → 爆裂，或破防 → 倒地 → 浮空 → 猛击。"
      }
    ],
    chain: [
      "先手用高 TP 攻击者，第二个上低 TP 角色，第三个用坦克/治疗者收尾；完成指令后回收高 TP 角色。",
      "治疗者行动时 TP 不会超过 99%，适合用来卡 99% 触发最佳回归；防御者完成指令时可以让最高 TP 角色再次行动。",
      "英雄指令不消耗连锁计量表，能白嫖一轮就优先用；完成一对搭档的指令后会出现衔尾蛇指令，伤害很高但会结束本次连锁。",
      "不要只追 100%；把高 TP 角色留到下一轮更容易 AMAZING。"
    ],
    tips: [
      "队伍先保证 2 攻 2 防 2 疗，再谈个人输出；缺纯奶时优先补纯奶。",
      "攻击者别只堆攻击力：暴击率、暴击伤害、取消加成、站位特攻都要看。",
      "防御者要同时看格挡率、最大 HP 和仇恨；只堆血会拉不住。",
      "治疗者带一个纯奶（高回复量）+ 一个增益奶（堆 buff）最稳；治疗量不是越高越好，别 OT。",
      "饰品优先功能件：破防别针、风之手环、螺旋存储器、熟习首饰；数值饰品放在功能位之后。",
      "宝珠按当前职阶换，不要一套用到死；高等级宝珠直接覆盖低等级，不用从 I 级一路做。",
      "职阶经验主要来自用该职阶战斗；低等级敌人给的经验会递减，别只刷低级怪。",
      "连锁前确认 TP、指令和站位；英雄指令不耗计量表，别浪费。"
    ]
  },
  mainCharacters: [
    {
      id: "noah",
      nameZh: "诺亚",
      starterClassId: "swordfighter",
      bestClassId: "flash-fencer",
      altClassIds: ["swordfighter", "stalker", "guardian-commander"],
      bestReason: "物理攻击适性最高，适合剑斗士、闪光击剑士、幻弓士；想当 T 也可以用守卫指挥官。",
      starterBuild: {
        gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
        accessories: ["蒸汽腰带", "冰纹头带", "胜利者手套"],
        arts: ["剑刃强袭", "猛袭剑", "裂空斩", "暗影之眼"],
        skills: ["鹰眼", "必杀剑", "狩猎名物"],
        playstyle: "侧/背位输出；先用暗影之眼降仇恨，再打取消循环。天赋战技靠站位战技和暴击积累。",
        team: "配一名稳定 T 和一名纯奶；连锁里让诺亚先手叠 TP。"
      },
      bestBuild: {
        gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
        accessories: ["蒸汽腰带", "冰纹头带", "钉刺护盾"],
        masterArts: ["大地之击", "暗影之眼"],
        masterSkills: ["必杀剑", "消声息"],
        playstyle: "开场 30 秒爆发；先叠暴击再打银色风暴，天赋战技充满后打猛击。",
        team: "配能打破防/倒地的职阶，保证猛击落地；注意开场爆发后的真空期。"
      }
    },
    {
      id: "mio",
      nameZh: "弥央",
      starterClassId: "zephyr",
      bestClassId: "troubadour",
      altClassIds: ["zephyr", "thaumaturge", "lifesage", "war-medic"],
      bestReason: "高适性偏向支援/治疗：炼世士、雅乐士、命巫女、战地医护员；想当闪避 T 就用疾风士。",
      starterBuild: {
        gems: ["tailwind", "brimming-spirit", "perilous-presence"],
        accessories: ["齿轮支援器", "银鸟羽饰", "编织手镯"],
        arts: ["彩蝶刃", "空中獠牙", "大斩击", "光辉之环"],
        skills: ["舞风", "我来防守", "后发制人"],
        playstyle: "靠闪避和反击拉仇恨；光辉之环锁目标，低血时用编织手镯提高回避。",
        team: "配纯奶；她闪避高但仇恨不稳，必要时带斗志昂扬/危险气息。"
      },
      bestBuild: {
        gems: ["lifebearer", "swelling-blessing", "refined-blessing"],
        accessories: ["知识头冠", "丰饶首饰", "疾风手环"],
        masterArts: ["大斩击", "光辉之环"],
        masterSkills: ["后发制人", "舞风"],
        playstyle: "全队充能/增益奶；用领域加速全队循环，连锁里优先开大轮花。",
        team: "配高频战技队；和纯奶组成双治疗，别让她一个人扛治疗量。"
      }
    },
    {
      id: "eunie",
      nameZh: "优妮",
      starterClassId: "medic-gunner",
      bestClassId: "full-metal-jaguar",
      altClassIds: ["medic-gunner", "lone-exile", "incursor"],
      bestReason: "远程攻击适性好，可走全金属猎豹；治疗向继续用医护铳兵，也可以尝试孤独流浪者/攻骑士。",
      starterBuild: {
        gems: ["lifebearer", "soothing-breath", "lifesaving-expertise"],
        accessories: ["知识头冠", "丰饶首饰", "亲爱戒指"],
        arts: ["环绕治疗", "力量之环", "涡流", "以太加农炮"],
        skills: ["治愈的才器", "隐秘治愈", "悠久圆阵"],
        playstyle: "纯奶；环绕治疗抬血，力量之环给攻击者增益，涡流范围回复。",
        team: "配 2 攻 2 防；她治疗量高但很怕被追，站位靠后。"
      },
      bestBuild: {
        gems: ["steelcleaver", "accurate-grace", "empowered-combo"],
        accessories: ["蒸汽腰带", "冰纹头带", "白金别针"],
        masterArts: ["环绕治疗", "以太加农炮"],
        masterSkills: ["治愈的才器", "隐秘治愈"],
        playstyle: "远程位置输出；保持命中，用拆解/快速射击打侧背，别断连弹。",
        team: "配能破防/倒地的队友；如果队伍缺奶，还是用医护铳兵更稳。"
      }
    },
    {
      id: "taion",
      nameZh: "泰恩",
      starterClassId: "tactician",
      bestClassId: "strategos",
      altClassIds: ["tactician", "incursor"],
      bestReason: "战术/辅助适性：战术士、战略士；想输出可以尝试攻骑士。",
      starterBuild: {
        gems: ["lifebearer", "swelling-blessing", "refined-blessing"],
        accessories: ["知识头冠", "丰饶首饰", "风之手环"],
        arts: ["天风", "胧影", "荒鹫", "暗缠", "逆浪"],
        skills: ["以太的才器", "永劫诅咒", "绝对回避"],
        playstyle: "先手减益/领域；暗缠睡眠、逆浪降以太防，胧影提高闪避。",
        team: "配物理/以太混合队；先制强化之计能让全队开场攻击提升。"
      },
      bestBuild: {
        gems: ["lifebearer", "swelling-blessing", "refined-blessing"],
        accessories: ["知识头冠", "丰饶首饰", "风之手环"],
        masterArts: ["暗缠", "逆浪"],
        masterSkills: ["以太的才器", "永劫诅咒"],
        playstyle: "buff/debuff 双修；幻月领域+雀蜂回复，无相刃降物防。",
        team: "配物理攻击者；先手 buff 比单纯治疗更有价值。"
      }
    },
    {
      id: "lanz",
      nameZh: "兰兹",
      starterClassId: "heavy-guard",
      bestClassId: "war-medic",
      altClassIds: ["heavy-guard", "guardian-commander", "signifer", "ogre"],
      bestReason: "看似坦克，其实适性很广：重装卫士/守卫指挥官当 T，战地医护员/星辉士当奶/增益，破碎士打输出。",
      starterBuild: {
        gems: ["steel-protection", "ironclad", "brimming-spirit"],
        accessories: ["重型弱点护具", "铁质护额", "传说咬咬"],
        arts: ["重装冲锋", "上钩击", "百变机枪塔", "猛砸", "防御态势"],
        skills: ["防御之鬼", "我来守护", "逆境守护"],
        playstyle: "格挡 T；重装冲锋倒地、上钩击拉仇恨，低血时靠逆境守护。",
        team: "配纯奶；他伤害低，别指望他补输出。"
      },
      bestBuild: {
        gems: ["lifebearer", "soothing-breath", "refined-blessing"],
        accessories: ["知识头冠", "丰饶首饰", "亲爱戒指"],
        masterArts: ["猛砸", "防御态势"],
        masterSkills: ["防御之鬼", "逆境守护"],
        playstyle: "战地医护员当纯奶；治疗弹/净化弹循环，利用自身高 HP 站前排。",
        team: "配一个增益奶/输出；如果队伍缺 T，换回重装卫士或守卫指挥官。"
      }
    },
    {
      id: "sena",
      nameZh: "圣奈",
      starterClassId: "ogre",
      bestClassId: "martial-artist",
      altClassIds: ["ogre", "yumsmith", "machine-assassin"],
      bestReason: "攻击者适性广：武术家、雅姆匠人、机械刺客都很合适；想简单粗暴就继续破碎士。",
      starterBuild: {
        gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
        accessories: ["蒸汽腰带", "冰纹头带", "胜利者手套"],
        arts: ["强力冲击", "战锤前突", "加农球弹", "巨人挥击", "热情澎湃"],
        skills: ["攻击的才器", "倒地杀手", "元气爆发"],
        playstyle: "物理爆发；强力冲击起手倒地，巨人挥击/热情澎湃收尾。",
        team: "配能提供破防/倒地的队友；她需要反应连携。"
      },
      bestBuild: {
        gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
        accessories: ["蒸汽腰带", "冰纹头带", "风之手环"],
        masterArts: ["巨人挥击", "热情澎湃"],
        masterSkills: ["攻击的才器", "元气爆发"],
        playstyle: "取消连打；暴击回填充，保持取消节奏，胡狼尖爪打暴击。",
        team: "配能提供破防/倒地的队友；她需要取消节奏。"
      }
    }
  ],
  heroes: [
    {
      id: "ethel",
      gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
      accessories: ["蒸汽腰带", "冰纹头带", "钉刺护盾"],
      arts: ["十字冲击", "荆棘一闪", "燕尾", "圣剑强袭"],
      skills: ["先攻必胜", "随时都能上", "突击要害"],
      playstyle: "开场 30 秒内爆发；先用十字冲击拿补充力量，再用燕尾/圣剑强袭打猛击。",
      team: "配能打破防/倒地的职阶，保证猛击落地；她爆发后真空期较长。"
    },
    {
      id: "valdi",
      gems: ["lifebearer", "soothing-breath", "refined-blessing"],
      accessories: ["知识头冠", "丰饶首饰", "亲爱戒指"],
      arts: ["治疗弹", "净化弹", "多重爆破", "进阶冷却"],
      skills: ["治疗执照", "恢复引擎", "救助执照"],
      playstyle: "纯奶；治疗弹抬血，净化弹解减益并触发恢复引擎。",
      team: "适合任何队伍；配一个增益奶更稳。"
    },
    {
      id: "zeon",
      gems: ["steel-protection", "ironclad", "brimming-spirit"],
      accessories: ["重型弱点护具", "铁质护额", "传说咬咬"],
      arts: ["高贵嘲讽", "护盾痛击", "宏伟防护", "隼落击"],
      skills: ["防御天才", "我来帮助", "守护者的骄傲"],
      playstyle: "格挡 T；开场用高贵嘲讽拉仇恨，低血靠战士的潜力自回。",
      team: "配一个闪避 T 或输出 T 分担仇恨；他自身伤害低。"
    },
    {
      id: "teach",
      gems: ["lifebearer", "swelling-blessing", "lifesaving-expertise"],
      accessories: ["知识头冠", "丰饶首饰", "风之手环"],
      arts: ["破军", "冥加", "翔流", "撞连", "崩突"],
      skills: ["真气功", "生灭流转", "轻功"],
      playstyle: "近战奶；翔流清减益，崩突触发爆发时全队大回血。",
      team: "配物理输出；他的爆发治疗需要破防→倒地→眩晕→爆裂。"
    },
    {
      id: "riku-manana",
      gems: ["steelcleaver", "swelling-scourge", "refined-incantation"],
      accessories: ["蒸汽腰带", "冰纹头带", "蛇腹腰带"],
      arts: ["延伸斩击", "能量榴弹", "人生走马灯", "坚定决心"],
      skills: ["一定会变弱嗼", "慢慢消弱嗼", "准备连携攻击嗼"],
      playstyle: "领域+减益流；能量榴弹铺领域，再用延伸斩击/人生走马灯输出。",
      team: "可以带 3 个雅姆匠人快速刷连锁；配一个纯奶。"
    },
    {
      id: "gray",
      gems: ["steelcleaver", "accurate-grace", "empowered-combo"],
      accessories: ["蒸汽腰带", "冰纹头带", "白金别针"],
      arts: ["致命枪弹", "死亡禁区", "拆解", "快速射击"],
      skills: ["第六感", "连弹", "站位精髓"],
      playstyle: "远程位置输出；连弹叠满后伤害很高，别断攻击。",
      team: "配能破防/倒地的队友；他负责远程输出。"
    },
    {
      id: "isurd",
      gems: ["lifebearer", "swelling-blessing", "refined-blessing"],
      accessories: ["知识头冠", "丰饶首饰", "风之手环"],
      arts: ["幻月", "雀蜂", "无相刃", "不知火"],
      skills: ["强化延长之计", "弱体延长之计", "先制强化之计"],
      playstyle: "先手 buff/debuff；幻月领域+雀蜂回复，适合物理队。",
      team: "配物理攻击者；先制强化之计能让全队开场攻击提升。"
    },
    {
      id: "juniper",
      gems: ["steelcleaver", "accurate-grace", "analyze-weakness"],
      accessories: ["冰纹头带", "蛇腹腰带", "疾风足链"],
      arts: ["土流坍塌", "疾飞之箭", "迅捷射击", "夜暗狩猎"],
      skills: ["出血追击", "迅捷死亡", "明镜止水"],
      playstyle: "背击出血；优先打背，出血后伤害提升，低血收割。",
      team: "配能上出血/破防的队友；她负责收割。"
    },
    {
      id: "ashera",
      gems: ["steel-protection", "ironclad", "brimming-spirit"],
      accessories: ["重型弱点护具", "铁质护额", "传说咬咬"],
      arts: ["鬼斩刃", "旋风", "疾风刃", "千刃天翔"],
      skills: ["引诱一击", "战斗狂", "生存本能"],
      playstyle: "嘲讽+反击 T；血量低时靠生存本能，适合越级打高等级冠名怪。",
      team: "配纯奶；她血量低，别让她吃大伤害。"
    },
    {
      id: "alexandria",
      gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
      accessories: ["冰纹头带", "蒸汽腰带", "风之手环"],
      arts: ["反转刀刃", "回旋蛇击", "神秘视觉", "闪光流动", "高空强击"],
      skills: ["集中力", "急所看破", "浮游杀", "冴え渡る刃"],
      playstyle: "暴击流；开场先行动叠 TP，注意别倒地重置增伤。",
      team: "配能提供浮空的队友；她的天赋战技对浮空伤害高。"
    },
    {
      id: "monica",
      gems: ["steel-protection", "ironclad", "ultimate-counter"],
      accessories: ["重型弱点护具", "铁质护额", "银鸟羽饰"],
      arts: ["冲击网", "电子领域", "嘲讽脉冲", "护盾之墙", "万钧强击"],
      skills: ["这就是战术", "来吧", "靠近我"],
      playstyle: "格挡反击 T；护盾之墙保队友，连锁开始 TP+10。",
      team: "配格挡/反击体系；她适合和格挡 T 一起。"
    },
    {
      id: "fiona",
      gems: ["lifebearer", "swelling-blessing", "refined-blessing"],
      accessories: ["知识头冠", "丰饶首饰", "风之手环"],
      arts: ["和谐治愈", "光明", "激情冲锋", "圣灵之光", "共振旗帜"],
      skills: ["给大家元气", "全力支持", "更加努力"],
      playstyle: "增益奶；堆增益数量，共振旗帜分享 buff，连锁里能回计量表。",
      team: "配一个纯奶；她的奶量偏低。"
    },
    {
      id: "triton",
      gems: ["ironclad", "steelcleaver", "lifebearer"],
      accessories: ["螺旋存储器", "风之手环", "熟习首饰"],
      arts: ["灵魂骇入战技", "最终倒数", "支援型战技", "回复型战技"],
      skills: ["灵魂骇入", "最终倒数", "可自由切换攻击/防卫/治疗定位"],
      playstyle: "灵魂骇客；按队伍缺口切换攻/防/疗，先刷珍稀种学技能。",
      team: "按当前定位配队；缺什么补什么。"
    },
    {
      id: "ghondor",
      gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
      accessories: ["蒸汽腰带", "冰纹头带", "胜利者手套"],
      arts: ["爆轰一击", "毁灭冲锋", "专心一志", "脉冲波", "胡狼尖爪"],
      skills: ["疾风怒涛", "奋迅连击", "闪光拳"],
      playstyle: "取消连打；暴击回填充，保持取消节奏。",
      team: "配能提供破防/倒地的队友；她需要取消节奏。"
    },
    {
      id: "miyabi",
      gems: ["lifebearer", "swelling-blessing", "refined-blessing"],
      accessories: ["知识头冠", "丰饶首饰", "疾风手环"],
      arts: ["丛时雨", "双月", "影太子", "道返", "大轮花"],
      skills: ["神速之调", "连击之舞", "终之调"],
      playstyle: "全队充能奶；领域加速，连锁里优先开大轮花。",
      team: "配高频战技队；她的充能能加速全队。"
    },
    {
      id: "cammuravi",
      gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
      accessories: ["胜利者手套", "蒸汽腰带", "冰纹头带"],
      arts: ["火龙烈波", "猛火乱舞", "劫火激发", "无双炎刃", "红莲枪破"],
      skills: ["修罗化", "根性", "天地灭杀", "一骑当千"],
      playstyle: "自损高伤；必须带纯奶，敌人越多伤害越高。",
      team: "必须配纯奶；配能上灼热的队友。"
    },
    {
      id: "segiri",
      gems: ["steelcleaver", "swelling-scourge", "refined-incantation"],
      accessories: ["蒸汽腰带", "蛇腹腰带", "冰纹头带"],
      arts: ["恐惧猛袭", "毁灭杀机", "巨硕新月", "暴君十字", "致命啃咬"],
      skills: ["混沌锁链", "诅咒之刃", "幻影攻击"],
      playstyle: "减益流；先用暴君十字/巨硕新月上 debuff，再用诅咒之刃打带 debuff 的敌人。",
      team: "配能上减益的队友；她负责传播减益。"
    },
    {
      id: "nia",
      gems: ["lifebearer", "soothing-breath", "lifesaving-expertise"],
      accessories: ["知识头冠", "丰饶首饰", "亲爱戒指"],
      arts: ["圣剑斩", "红心斩", "水花", "深水爆破", "水之心灵"],
      skills: ["不变的思念", "瞬间超再生", "巨大活性细胞", "丰收大海"],
      playstyle: "全能奶；群回+减伤，后期强力。",
      team: "任何队伍都能用；后期最强奶之一。"
    },
    {
      id: "melia",
      gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
      accessories: ["纯黑的歪曲别针", "蒸汽腰带", "冰纹头带"],
      arts: ["召唤元素", "元素射击", "暗影缝合", "星坠", "强能效应"],
      skills: ["元素强化", "我在此站立", "以太之神髓"],
      playstyle: "元素召唤/释放；叠元素再打元素射击，适合元素爆发。",
      team: "配元素/以太队；她需要时间叠元素。"
    },
    {
      id: "ino",
      gems: ["tailwind", "ironclad", "brimming-spirit"],
      accessories: ["齿轮支援器", "银鸟羽饰", "风之手环"],
      arts: ["双闪", "闪耀幻影", "光谱之刃", "光泽刺击", "三连斩"],
      skills: ["Nanomachine Repair", "Accelerator", "Overclock", "I'll Return the Favor"],
      playstyle: "闪避 T；闪避回填充，适合高闪避配装。",
      team: "配纯奶；她闪避高但血量一般。"
    },
    {
      id: "masha",
      gems: ["lifebearer", "swelling-blessing", "refined-blessing"],
      accessories: ["知识头冠", "冰纹头带", "丰饶首饰"],
      arts: ["Blessed Edge", "Golden Heart", "Rigid Slicer", "Prismatic Circle", "Vivid Chase"],
      skills: ["Healing Glimmer", "Aurora Blade", "Ring Dance", "A New Ring"],
      playstyle: "暴击奶；暴击触发治疗，Aurora Blade 给全队暴击。",
      team: "配暴击队；她的 Aurora Blade 提升全队暴击。"
    },
    {
      id: "shimmer",
      gems: ["steelcleaver", "analyze-weakness", "empowered-combo"],
      accessories: ["冰纹头带", "蒸汽腰带", "疾风手环"],
      arts: ["天赋战技（猛击，名称待核实）", "暴击联动战技（名称待核实）", "光辉骑士主力战技（名称待核实）"],
      skills: ["Critical Recharge", "Smash on Talent Art", "暴击率强化（待核实）", "猛击伤害强化（待核实）"],
      playstyle: "暴击回填充，天赋战技猛击；具体数值待核实。",
      team: "配能提供猛击连携的队友；具体待核实。"
    }
  ],
  classes: [
    { id: "swordfighter", masterArts: ["大地之击", "暗影之眼"], masterSkills: ["必杀剑", "消声息"], use: "物理攻击入门；继承大地之击/暗影之眼给需要 AOE/降仇恨的职阶。" },
    { id: "zephyr", masterArts: ["大斩击", "光辉之环"], masterSkills: ["后发制人", "舞风"], use: "闪避 T；继承大斩击/光辉之环，后发制人适合闪避流。" },
    { id: "medic-gunner", masterArts: ["环绕治疗", "以太加农炮"], masterSkills: ["隐秘治愈", "悠久圆阵"], use: "纯奶；继承环绕治疗/以太加农炮，隐秘治愈降低治疗仇恨。" },
    { id: "tactician", masterArts: ["暗缠", "逆浪"], masterSkills: ["以太的才器", "绝对回避"], use: "减益/闪避奶；继承暗缠/逆浪，以太的才器适合以太输出。" },
    { id: "heavy-guard", masterArts: ["猛砸", "防御态势"], masterSkills: ["防御之鬼", "逆境守护"], use: "格挡 T；继承猛砸/防御态势，防御之鬼提升物理防御。" },
    { id: "ogre", masterArts: ["巨人挥击", "热情澎湃"], masterSkills: ["攻击的才器", "元气爆发"], use: "物理爆发；继承巨人挥击/热情澎湃，攻击的才器适合物理职阶。" },
    { id: "flash-fencer", masterArts: ["加速", "燕尾"], masterSkills: ["突击要害", "随时都能上"], use: "暴击/开场爆发；继承加速/燕尾，突击要害提升暴击伤害。" },
    { id: "war-medic", masterArts: ["多重爆破", "进阶冷却"], masterSkills: ["治疗执照", "自体抗体系统"], use: "纯奶/解减益；继承多重爆破/进阶冷却，治疗执照提升治疗量。" },
    { id: "guardian-commander", masterArts: ["高贵嘲讽", "护盾痛击"], masterSkills: ["守护者的骄傲", "防御天才"], use: "格挡 T；继承高贵嘲讽/护盾痛击，防御天才提升格挡减伤。" },
    { id: "thaumaturge", masterArts: ["撞连", "崩突"], masterSkills: ["真气功", "活人拳"], use: "近战奶/爆发；继承撞连/崩突，真气功适合物理近战。" },
    { id: "yumsmith", masterArts: ["能量榴弹", "人生走马灯"], masterSkills: ["一定会变弱嗼", "慢慢消弱嗼"], use: "领域/减益；继承能量榴弹/人生走马灯，一定会变弱嗼提升减益成功率。" },
    { id: "full-metal-jaguar", masterArts: ["拆解", "快速射击"], masterSkills: ["站位精髓", "合击"], use: "远程/位置输出；继承拆解/快速射击，站位精髓增加位置战技槽。" },
    { id: "strategos", masterArts: ["无相刃", "雀蜂"], masterSkills: ["强化延长之计", "先制强化之计"], use: "buff/debuff 奶；继承无相刃/雀蜂，强化延长之计延长增益。" },
    { id: "stalker", masterArts: ["护持力量", "夜暗狩猎"], masterSkills: ["身轻如燕", "迅捷死亡"], use: "背击/出血；继承护持力量/夜暗狩猎，出血追击提升对出血敌人伤害。" },
    { id: "lone-exile", masterArts: ["疾风刃", "千刃天翔"], masterSkills: ["生存本能", "战斗狂"], use: "输出 T；继承疾风刃/千刃天翔，生存本能提升低血生存。" },
    { id: "incursor", masterArts: ["高空强击", "闪光流动"], masterSkills: ["集中力", "急所看破"], use: "暴击输出；继承高空强击/闪光流动，集中力提升自动攻击暴击率。" },
    { id: "lost-vanguard", masterArts: ["护盾之墙", "万钧强击"], masterSkills: ["这就是战术", "来吧"], use: "格挡反击 T；继承护盾之墙/万钧强击，这就是战术让连锁开局 TP+10。" },
    { id: "signifer", masterArts: ["圣灵之光", "共振旗帜"], masterSkills: ["全力支持", "更加努力"], use: "增益奶；继承圣灵之光/共振旗帜，全力支持延长自身增益。" },
    { id: "soulhacker", masterArts: [], masterSkills: [], use: "万能职阶；通过击败珍稀种学习战技/技能，按队伍缺口切换定位。" },
    { id: "martial-artist", masterArts: ["脉冲波", "胡狼尖爪"], masterSkills: ["猫式空中回旋", "奋迅连击"], use: "取消连打；继承脉冲波/胡狼尖爪，猫式空中回旋免疫击飞/浮空。" },
    { id: "troubadour", masterArts: ["道返", "大轮花"], masterSkills: ["连击之舞", "神速之调"], use: "充能奶；继承道返/大轮花，连击之舞让战技有概率不消耗填充。" },
    { id: "seraph", masterArts: ["无双炎刃", "红莲枪破"], masterSkills: ["一骑当千", "天地灭杀"], use: "自损爆发；继承无双炎刃/红莲枪破，一骑当千按敌人数增伤。" },
    { id: "machine-assassin", masterArts: ["暴君十字", "致命啃咬"], masterSkills: ["诅咒之刃", "反弱化肉体"], use: "减益输出；继承暴君十字/致命啃咬，诅咒之刃提升对减益敌人伤害。" },
    { id: "lifesage", masterArts: ["深水爆破", "水之心灵"], masterSkills: ["巨大活性细胞", "丰收大海"], use: "群奶/减伤；继承深水爆破/水之心灵，巨大活性细胞提供无视防御伤害。" },
    { id: "royal-summoner", masterArts: ["召唤元素", "元素射击"], masterSkills: ["元素强化", "以太之神髓"], use: "元素爆发；继承召唤元素/元素射击，元素强化叠加伤害。" },
    { id: "noponic-champion", masterArts: [], masterSkills: [], use: "闪避 T/辅助；DLC 职阶，精通推荐以游戏内为准。" },
    { id: "lapidarist", masterArts: [], masterSkills: [], use: "暴击奶/增益；DLC 职阶，精通推荐以游戏内为准。" },
    { id: "lumen-knight", masterArts: [], masterSkills: [], use: "暴击/猛击输出；Switch 2 新增职阶，精通推荐待核实。" }
  ],
  accessories: [
    { name: "蒸汽腰带", effect: "攻击力提升 22%", use: "物理攻击者通用", category: "攻击" },
    { name: "冰纹头带", effect: "暴击率提升 25%", use: "暴击流攻击者", category: "攻击" },
    { name: "热能头盔", effect: "暴击率增加 17%", use: "暴击流（替代）", category: "攻击" },
    { name: "探测头盔", effect: "暴击率增加 12%", use: "暴击流（早期）", category: "攻击" },
    { name: "胜利者手套", effect: "造成伤害提升 60%，受到伤害提升 20%", use: "熟练玩家/爆发输出", category: "攻击" },
    { name: "钉刺护盾", effect: "猛击伤害提升 60%", use: "猛击连携", category: "攻击" },
    { name: "黑王护肩", effect: "猛击伤害提升 85%", use: "猛击连携（后期）", category: "攻击" },
    { name: "破防别针", effect: "使攻击对象的破防抗性减少 25%", use: "破防起手", category: "攻击" },
    { name: "独角兽围巾", effect: "破防持续时间延长 22%", use: "破防/倒地连携", category: "攻击" },
    { name: "纯白的歪曲别针", effect: "攻击命中时无视敌方 30% 物理防御", use: "物理输出", category: "攻击" },
    { name: "纯黑的歪曲别针", effect: "攻击命中时无视敌方 30% 以太防御", use: "以太输出", category: "攻击" },
    { name: "白银蛇腹腰带", effect: "攻击陷入出血的敌方时造成伤害提升 80%", use: "出血流", category: "攻击" },
    { name: "蛇腹腰带", effect: "攻击陷入出血状态的敌方时造成伤害提升 60%", use: "出血流（替代）", category: "攻击" },
    { name: "疾风足链", effect: "战斗开始 30 秒内造成伤害提升 45%", use: "速杀", category: "攻击" },
    { name: "旋风足链", effect: "战斗开始 30 秒内造成伤害提升 30%", use: "速杀（替代）", category: "攻击" },
    { name: "风之手环", effect: "战斗开始时精通战技填充 50%", use: "开场爆发", category: "功能" },
    { name: "疾风手环", effect: "战斗开始时精通战技填充 100%", use: "开场爆发（后期）", category: "功能" },
    { name: "重型弱点护具", effect: "格挡率提升 32%", use: "格挡 T", category: "防御" },
    { name: "坚固弱点防具", effect: "格挡率提升原来的 42%", use: "格挡 T（后期）", category: "防御" },
    { name: "铁质护额", effect: "最大 HP 提升 27%", use: "通用 T/生存", category: "防御" },
    { name: "超级护具", effect: "HP 低于 30% 时格挡率提升 42%", use: "低血 T", category: "防御" },
    { name: "甲壳护具", effect: "HP 低于 30% 时格挡率提升 32%", use: "低血 T（替代）", category: "防御" },
    { name: "灵缴护具", effect: "HP 低于 30% 时格挡率提升 37%", use: "低血 T（替代）", category: "防御" },
    { name: "传说咬咬", effect: "每秒逐渐获得仇恨（大）", use: "防御者稳定仇恨", category: "防御" },
    { name: "银鸟羽饰", effect: "每秒获得仇恨值 + 中", use: "开场仇恨", category: "防御" },
    { name: "幻鸟羽饰", effect: "每秒获得仇恨值 + 大", use: "开场仇恨（后期）", category: "防御" },
    { name: "齿轮支援器", effect: "敏捷提升 22%", use: "闪避 T/命中", category: "防御" },
    { name: "编织手镯", effect: "HP 低于 30% 时回避率提升 17%", use: "低血闪避 T", category: "防御" },
    { name: "知识头冠", effect: "回复力提升 22%", use: "治疗者通用", category: "治疗" },
    { name: "丰饶首饰", effect: "回复战技的回复量提升 12%", use: "治疗者", category: "治疗" },
    { name: "亲爱戒指", effect: "回复战技的仇恨值获得量降低 40%", use: "治疗者防 OT", category: "治疗" },
    { name: "手足徽章", effect: "非防卫者成为目标时填充速度提升 50%", use: "被追时加快循环", category: "功能" },
    { name: "友谊徽章", effect: "非防卫者成为目标时填充速度提升 30%", use: "替代", category: "功能" },
    { name: "熟习首饰", effect: "提升职业资质", use: "练职阶/开荒", category: "功能" },
    { name: "学习首饰", effect: "提升职业资质", use: "练职阶/开荒", category: "功能" },
    { name: "螺旋存储器", effect: "HP 变为 1 并在 5 秒内无敌", use: "越级/保命", category: "功能" },
    { name: "英杰手套", effect: "灵巧提升 27%", use: "命中/灵巧", category: "功能" },
    { name: "白金别针", effect: "白天命中率提升 60%", use: "白天命中", category: "功能" },
    { name: "音波式听觉感应器", effect: "夜晚命中率提升 60%", use: "夜晚命中", category: "功能" },
    { name: "毛袜子", effect: "击退抗性增加 30%", use: "防击退", category: "防御" },
    { name: "坚固袜子", effect: "击退抗性增加 45%", use: "防击退（替代）", category: "防御" },
    { name: "洪流袜子", effect: "击退抗性增加 60%", use: "防击退（后期）", category: "防御" },
    { name: "星之脚环", effect: "通过爆裂平息敌人的愤怒时间延长 60%", use: "爆裂连携", category: "功能" },
    { name: "安慰香水", effect: "获得 70% 睡眠抗性", use: "特定 BOSS", category: "功能" },
    { name: "薄荷香氛干燥花", effect: "获得 70% 锁定目标抗性", use: "特定 BOSS", category: "功能" },
    { name: "七铁巨神的遗产", effect: "七只耳环，提供不同属性加成", use: "后期收集/按需", category: "功能" }
  ],
  gemRoles: [
    { role: "攻击者（物理）", gems: ["steelcleaver", "analyze-weakness", "empowered-combo"], note: "斩钢提升攻击，弱点分析提升暴击伤害，强化连击提升取消伤害；命中不够时把强化连击换精准。" },
    { role: "攻击者（以太）", gems: ["steelcleaver", "analyze-weakness", "accurate-grace"], note: "以太输出同样吃攻击和暴击；精准用来补命中，尤其是越级打高闪避敌人。" },
    { role: "攻击者（减益）", gems: ["steelcleaver", "swelling-scourge", "refined-incantation"], note: "增幅灾厄提升减益成功率，增幅咏唱延长减益时间；适合雅姆匠人/机械刺客。" },
    { role: "防御者（格挡）", gems: ["steel-protection", "ironclad", "brimming-spirit"], note: "钢之守护+铁壁保证格挡和血量，斗志昂扬帮助拉仇恨。" },
    { role: "防御者（闪避）", gems: ["tailwind", "ironclad", "brimming-spirit"], note: "疾风提升敏捷，铁壁补血量，斗志昂扬/危险气息补仇恨。" },
    { role: "治疗者（纯奶）", gems: ["lifebearer", "soothing-breath", "lifesaving-expertise"], note: "生命承载提升治疗力，治愈气息/救命技巧提升复活和容错。" },
    { role: "治疗者（增益）", gems: ["lifebearer", "swelling-blessing", "refined-blessing"], note: "增幅祝福提升增益效果，增幅庇护延长增益；适合星辉士/雅乐士。" },
    { role: "通用功能", gems: ["ironclad", "empowered-combo", "disperse-bloodlust"], note: "铁壁提高生存，强化连击提升手动输出，分散杀气降低仇恨；按角色替换。" }
  ],
  progression: [
    {
      rank: 1,
      title: "第一章～第二章：先用初始六职阶",
      points: [
        "队伍保持 2 攻 2 防 2 疗；诺亚剑斗士、弥央疾风士、优妮医护铳兵、泰恩战术士、兰兹重装卫士、圣奈破碎士。",
        "宝珠优先做：斩钢、疾风、钢之守护、生命承载。",
        "饰品看到就留：风之手环、蒸汽腰带、冰纹头带、重型弱点护具、知识头冠。",
        "职阶经验主要来自用该职阶战斗；别只刷低级怪。"
      ]
    },
    {
      rank: 3,
      title: "第三章：英雄爆发期",
      points: [
        "优先拿：闪光击剑士、战地医护员、守卫指挥官、雅姆匠人、全金属猎豹、攻骑士、炼世士。",
        "开始给攻击者堆暴击，给防御者堆格挡/HP；治疗者先练纯奶。",
        "战地医护员是前期最稳的纯奶，建议优先练。"
      ]
    },
    {
      rank: 4,
      title: "第四章：滑索与殖民地",
      points: [
        "优先拿：战略士、幻弓士、孤独流浪者。",
        "开始用出血/闪避体系；让叶适合背击收割，亚榭菈适合越级。",
        "殖民地任务会解锁更多交换和职阶经验来源，顺路清。"
      ]
    },
    {
      rank: 5,
      title: "第五章：城市与海图",
      points: [
        "优先拿：星辉士、失落尖兵、灵魂骇客。",
        "开始用增益奶/格挡反击体系；星辉士配纯奶打冠名怪很稳。",
        "城市开放后可以开始整理饰品和宝珠，别只堆一个角色。"
      ]
    },
    {
      rank: 6,
      title: "第六章：职业 20 级与特化",
      points: [
        "优先拿：武术家、雅乐士、武翔士、机械刺客。",
        "开始做觉醒任务，把主力职阶上限提到 20 级。",
        "队伍可以开始特化：暴击队、减益队、元素队、格挡反击队。"
      ]
    },
    {
      rank: 8,
      title: "通关后：补完与优化",
      points: [
        "补完英雄、觉醒、冠名怪与职阶 20 级；后期会开放更强的治疗/攻击职阶。",
        "把饰品从“能用”换成“功能件”：破防别针、风之手环、螺旋存储器、熟习首饰。",
        "最终配装不是唯一答案；按冠名怪机制换抗性/功能饰品。"
      ]
    }
  ],
  faq: [
    { q: "为什么我的攻击者伤害低？", a: "先看暴击率、暴击伤害、取消、站位和反应连携，不要只堆攻击力。攻击者至少带一个暴击率饰品或宝珠。" },
    { q: "防御者拉不住仇恨？", a: "带斗志昂扬/危险气息，开场先用嘲讽；别让攻击者先手。格挡 T 还要保证格挡率和最大 HP。" },
    { q: "治疗者总是 OT？", a: "带亲爱戒指或隐秘治愈，站位离怪远一点；治疗量不是越高越好，先保证不死再补输出。" },
    { q: "饰品怎么选？", a: "优先功能件：破防别针、风之手环、螺旋存储器、熟习首饰；数值饰品放在功能位之后。前期没有功能件就先用蒸汽腰带/冰纹头带/重型弱点护具/知识头冠。" },
    { q: "职阶经验怎么刷？", a: "用目标职阶战斗；低等级敌人给的经验会递减。吃职阶经验料理，或者用诺彭硬币应急。先把关键精通战技/技能练出来。" },
    { q: "DLC 职阶值得练吗？", a: "先练本体关键职阶；DLC 职阶按需。DLC 职阶的具体数值和精通推荐以游戏内为准。", content: "dlc" },
    { q: "连锁怎么打高？", a: "攻击者先手、治疗者卡 99%、防御者收尾；英雄指令不耗计量表，能白嫖就优先用；衔尾蛇指令收尾。" },
    { q: "为什么推荐职阶和角色不匹配？", a: "角色有职阶适性，优先用高适性角色；但队伍职责平衡更重要。没有高适性角色时，先用同职责的替代职阶。" }
  ]
};

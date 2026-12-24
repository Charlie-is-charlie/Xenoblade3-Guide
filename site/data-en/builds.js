window.XC3_BUILDS = {
  "meta": {
    "title": "Builds",
    "lead": "It is not a data table, but a plan that can be directly followed: class, Gems, accessories, Arts/skill priorities, team division of labor and Chain Attack order."
  },
  "party": {
    "templates": [
      {
        "title": "Balanced Team (recommended)",
        "roles": "2 Attackers + 2 Defenders + 2 Healers",
        "picks": [
          "flash-fencer",
          "incursor",
          "zephyr",
          "guardian-commander",
          "war-medic",
          "signifer"
        ],
        "text": "The most stable general configuration. The attacker is responsible for output, the defender maintains the target line, and the healer ensures sustain; the hero position provides output, tanking, or gain as needed."
      },
      {
        "title": "Quick Kill Team",
        "roles": "3 Attack + 1 Defense + 2 Heal",
        "picks": [
          "flash-fencer",
          "incursor",
          "ogre",
          "zephyr",
          "war-medic",
          "signifer"
        ],
        "text": "Suitable for miscellaneous soldiers and ordinary Unique Monsters. One of the three attackers must be responsible for breaking the defense/going down, and the defender must be able to stabilize the aggro, otherwise the healer will be easily chased."
      },
      {
        "title": "Leap level / Titled strange team",
        "roles": "2 Attackers + 2 Defenders + 2 Healers + 1 Hero",
        "picks": [
          "incursor",
          "stalker",
          "zephyr",
          "guardian-commander",
          "war-medic",
          "signifer"
        ],
        "text": "When leapfrogging, priority should be given to ensuring survival and reaction coordination: break defense → fall to the ground → stun → burst, or break defense → fall to the ground → float → smash."
      }
    ],
    "chain": [
      "Go first with a high TP attacker, second with a low TP character, and third with a tank/healer to finish; after completing the order, recycle the high TP character.",
      "The healer's TP will not exceed 99% when acting, which is suitable for 99% triggering the best return; when the defender completes the command, the character with the highest TP can act again.",
      "The hero command does not consume the chain meter, so use it first if you can get one round for free; after completing the command of a pair of partners, the Ouroboros command will appear, which will cause high damage but will end the chain.",
      "Don't just chase 100%; it's easier to AMAZING by saving the high TP character for the next round."
    ],
    "tips": [
      "The team must first ensure 2 attacks, 2 defenses and 2 heals, and then talk about personal output; when pure milk is lacking, priority is given to replenishing pure milk.",
      "The attacker should not just focus on attack power: critical hit rate, critical hit damage, canceling bonus, and positional special attack all need to be looked at.",
      "Defenders need to look at block rate, maximum HP and aggro at the same time; just stacking blood will not hold up.",
      "It is most stable for the healer to bring a pure milk (high recovery amount) + a gain milk (pile of buffs); the higher the healing amount, the better, so don’t OT.",
      "Ornaments give priority to functional parts: break-proof pins, wind bracelets, spiral memory, and familiar jewelry; numerical ornaments are placed after the functional bits.",
      "The Gems should be exchanged according to the current class, do not use one set until death; the high-level Gems directly cover the low-level ones, there is no need to do it all the way from level I.",
      "Class EXP comes mainly from fighting in that Class; low-level enemies give diminishing returns, so don't just farm weak monsters.",
      "Confirm TP, command and position before chaining; hero commands do not consume meters, so don’t waste them."
    ]
  },
  "mainCharacters": [
    {
      "id": "noah",
      "nameZh": "Noah",
      "starterClassId": "swordfighter",
      "bestClassId": "flash-fencer",
      "altClassIds": [
        "swordfighter",
        "stalker",
        "guardian-commander"
      ],
      "bestReason": "It has the highest suitability for physical attacks and is suitable for Swordfighter, Flash Fencer, and Stalker; if you want to be a T, you can also use Guardian Commander.",
      "starterBuild": {
        "gems": [
          "steelcleaver",
          "analyze-weakness",
          "empowered-combo"
        ],
        "accessories": [
          "steam belt",
          "Ice pattern headband",
          "winner's gloves"
        ],
        "arts": [
          "Blade Strike",
          "Assault Sword",
          "Sky Splitter",
          "Eye of Shadow"
        ],
        "skills": [
          "eagle eye",
          "Killing Sword",
          "hunting specialty"
        ],
        "playstyle": "Side/back output; first use Eye of Shadow to reduce aggro, then cancel the cycle. Talented Arts are accumulated through positional Arts and critical hits.",
        "team": "Equipped with a stable T and a pure milk; in the chain, let Noah stack TP first."
      },
      "bestBuild": {
        "gems": [
          "steelcleaver",
          "analyze-weakness",
          "empowered-combo"
        ],
        "accessories": [
          "steam belt",
          "Ice pattern headband",
          "Stinging Shield"
        ],
        "masterArts": [
          "earth strike",
          "Eye of Shadow"
        ],
        "masterSkills": [
          "Killing Sword",
          "news"
        ],
        "playstyle": "It explodes in the first 30 seconds; first stack critical hits and then hit Silver Storm, and then hit hard hits when the talent Arts are full.",
        "team": "Equipped with a class that can break the defense/knockdown and ensure that the smash hits the ground; pay attention to the vacuum period after the opening burst."
      }
    },
    {
      "id": "mio",
      "nameZh": "Mio",
      "starterClassId": "zephyr",
      "bestClassId": "troubadour",
      "altClassIds": [
        "zephyr",
        "thaumaturge",
        "lifesage",
        "war-medic"
      ],
      "bestReason": "Highly adaptable support/healing: Thaumaturge, Troubadour, Lifesage, War Medic; if you want to be a dodge T, use Zephyr.",
      "starterBuild": {
        "gems": [
          "tailwind",
          "brimming-spirit",
          "perilous-presence"
        ],
        "accessories": [
          "Gear supporter",
          "silver bird feathers",
          "braided bracelet"
        ],
        "arts": [
          "colorful butterfly blade",
          "air fangs",
          "Great Slash",
          "ring of radiance"
        ],
        "skills": [
          "dance style",
          "I'll defend",
          "strike later"
        ],
        "playstyle": "Rely on dodge and counterattack to draw aggro; lock the target with the Ring of Glory, and use the braided bracelet to increase evasion when the blood is low.",
        "team": "Paired with pure milk; she has high dodge but unstable aggro, and has a high-spirited/dangerous aura when necessary."
      },
      "bestBuild": {
        "gems": [
          "lifebearer",
          "swelling-blessing",
          "refined-blessing"
        ],
        "accessories": [
          "crown of knowledge",
          "Abundance Jewelry",
          "Blast Bracelet"
        ],
        "masterArts": [
          "Great Slash",
          "ring of radiance"
        ],
        "masterSkills": [
          "strike later",
          "dance style"
        ],
        "playstyle": "Recharge/gain milk for the whole team; use the field to speed up the cycle of the whole team, and give priority to big flowers in the chain.",
        "team": "Equipped with a high-frequency Arts team; form a double treatment with Pure Milk, don't let her handle the treatment alone."
      }
    },
    {
      "id": "eunie",
      "nameZh": "Eunie",
      "starterClassId": "medic-gunner",
      "bestClassId": "full-metal-jaguar",
      "altClassIds": [
        "medic-gunner",
        "lone-exile",
        "incursor"
      ],
      "bestReason": "It has good long-range attack adaptability, so you can use Full Metal Jaguar; for healing, you can continue to use Medic Gunner, or you can try Lone Exile/Incursor.",
      "starterBuild": {
        "gems": [
          "lifebearer",
          "soothing-breath",
          "lifesaving-expertise"
        ],
        "accessories": [
          "crown of knowledge",
          "Abundance Jewelry",
          "love ring"
        ],
        "arts": [
          "surround therapy",
          "ring of power",
          "vortex",
          "Aether Cannon"
        ],
        "skills": [
          "The gift of healing",
          "Secret healing",
          "long circle array"
        ],
        "playstyle": "Pure milk; Surrounding treatment to raise blood, the ring of power gives the attacker a boost, and the vortex range is restored.",
        "team": "Equipped with 2 attack and 2 defense; she has high healing capacity but is afraid of being chased, so she stays behind."
      },
      "bestBuild": {
        "gems": [
          "steelcleaver",
          "accurate-grace",
          "empowered-combo"
        ],
        "accessories": [
          "steam belt",
          "Ice pattern headband",
          "Platinum brooch"
        ],
        "masterArts": [
          "surround therapy",
          "Aether Cannon"
        ],
        "masterSkills": [
          "The gift of healing",
          "Secret healing"
        ],
        "playstyle": "Remote position output; keep hitting, use dismantling/rapid shooting to hit the side, don't break the chain.",
        "team": "Use teammates who can break defenses/go down; if the team is short of milk, it is more stable to use Medic Gunner."
      }
    },
    {
      "id": "taion",
      "nameZh": "Taion",
      "starterClassId": "tactician",
      "bestClassId": "strategos",
      "altClassIds": [
        "tactician",
        "incursor"
      ],
      "bestReason": "Tactical/auxiliary suitability: Tactician, Strategos; if you want output, try Incursor.",
      "starterBuild": {
        "gems": [
          "lifebearer",
          "swelling-blessing",
          "refined-blessing"
        ],
        "accessories": [
          "crown of knowledge",
          "Abundance Jewelry",
          "wind bracelet"
        ],
        "arts": [
          "Tianfeng",
          "hazy shadow",
          "Wild Eagle",
          "secretly entangled",
          "Against the tide"
        ],
        "skills": [
          "The gift of ether",
          "eternal damnation",
          "Absolutely avoid"
        ],
        "playstyle": "First-hand debuffs/areas; Dark Tangle Sleep, Against the Waves to lower Ether Defense, and Shadow to improve dodge.",
        "team": "Equipped with a physical/etheric mixed team; the pre-emptive strengthening strategy can improve the team's opening attack."
      },
      "bestBuild": {
        "gems": [
          "lifebearer",
          "swelling-blessing",
          "refined-blessing"
        ],
        "accessories": [
          "crown of knowledge",
          "Abundance Jewelry",
          "wind bracelet"
        ],
        "masterArts": [
          "secretly entangled",
          "Against the tide"
        ],
        "masterSkills": [
          "The gift of ether",
          "eternal damnation"
        ],
        "playstyle": "Buff/debuff dual cultivation; Phantom Moon Domain + Bird and Bee Recovery, Phaseless Blade and Object Defense.",
        "team": "Equipped with a physical attacker; the first buff is more valuable than just healing."
      }
    },
    {
      "id": "lanz",
      "nameZh": "Lanz",
      "starterClassId": "heavy-guard",
      "bestClassId": "war-medic",
      "altClassIds": [
        "heavy-guard",
        "guardian-commander",
        "signifer",
        "ogre"
      ],
      "bestReason": "It looks like a tank, but it actually has a wide range of adaptability: Heavy Guard/Guardian Commander serves as T, War Medic/Signifer serves as tank/buff, and Ogre serves as DPS.",
      "starterBuild": {
        "gems": [
          "steel-protection",
          "ironclad",
          "brimming-spirit"
        ],
        "accessories": [
          "Heavy weak point protector",
          "Iron forehead protector",
          "legend bite"
        ],
        "arts": [
          "Heavy charge",
          "Uppercut",
          "Variety machine gun tower",
          "Smash",
          "defense posture"
        ],
        "skills": [
          "Defense Ghost",
          "I'll protect you",
          "Guard against adversity"
        ],
        "playstyle": "Block T; charge with heavy equipment and fall to the ground, hook and attack to draw aggro, and rely on adversity to protect when the blood is low.",
        "team": "Pair it with pure milk; his damage is low, so don't expect him to make up for the output."
      },
      "bestBuild": {
        "gems": [
          "lifebearer",
          "soothing-breath",
          "refined-blessing"
        ],
        "accessories": [
          "crown of knowledge",
          "Abundance Jewelry",
          "love ring"
        ],
        "masterArts": [
          "Smash",
          "defense posture"
        ],
        "masterSkills": [
          "Defense Ghost",
          "Guard against adversity"
        ],
        "playstyle": "War Medic is used as pure milk; cycle of healing bombs/purifying bombs, and use your high HP to stand in the front row.",
        "team": "Equip with a buff milk/output; if the team is short of T, replace it with Heavy Guard or Guardian Commander."
      }
    },
    {
      "id": "sena",
      "nameZh": "Sena",
      "starterClassId": "ogre",
      "bestClassId": "martial-artist",
      "altClassIds": [
        "ogre",
        "yumsmith",
        "machine-assassin"
      ],
      "bestReason": "The attacker has a wide range of adaptability: Martial Artist, Yumsmith, and Machine Assassin are all suitable; if you want to be simple and rough, stick to Ogre.",
      "starterBuild": {
        "gems": [
          "steelcleaver",
          "analyze-weakness",
          "empowered-combo"
        ],
        "accessories": [
          "steam belt",
          "Ice pattern headband",
          "winner's gloves"
        ],
        "arts": [
          "strong impact",
          "Warhammer Forward",
          "Cannon ball",
          "giant swipe",
          "Passionate"
        ],
        "skills": [
          "Attack weapon",
          "Fallen killer",
          "burst of vitality"
        ],
        "playstyle": "Physical explosion; powerful impact, starting hand and falling to the ground, giant swing/passionate ending.",
        "team": "Equipped with teammates who can provide defense breaking/downing; she needs reaction and Chain Attack."
      },
      "bestBuild": {
        "gems": [
          "steelcleaver",
          "analyze-weakness",
          "empowered-combo"
        ],
        "accessories": [
          "steam belt",
          "Ice pattern headband",
          "wind bracelet"
        ],
        "masterArts": [
          "giant swipe",
          "Passionate"
        ],
        "masterSkills": [
          "Attack weapon",
          "burst of vitality"
        ],
        "playstyle": "Cancel continuous hits; critical hits will refill, keep canceling the rhythm, and jackal claws will hit critical hits.",
        "team": "Paired with teammates who can provide defense breaks/downs; she needs to take down the tempo."
      }
    }
  ],
  "heroes": [
    {
      "id": "ethel",
      "gems": [
        "steelcleaver",
        "analyze-weakness",
        "empowered-combo"
      ],
      "accessories": [
        "steam belt",
        "Ice pattern headband",
        "Stinging Shield"
      ],
      "arts": [
        "cross impact",
        "A flash of thorns",
        "swallowtail",
        "Holy Sword Assault"
      ],
      "skills": [
        "The first attack will win",
        "Available at any time",
        "Assault on vital points"
      ],
      "playstyle": "It explodes within 30 seconds of the opening; first use Cross Impact to replenish strength, and then use Swallowtail/Holy Sword to attack hard.",
      "team": "Equipped with a class that can break the defense/knockdown and ensure a hard hit to the ground; the vacuum period after her explosion is long."
    },
    {
      "id": "valdi",
      "gems": [
        "lifebearer",
        "soothing-breath",
        "refined-blessing"
      ],
      "accessories": [
        "crown of knowledge",
        "Abundance Jewelry",
        "love ring"
      ],
      "arts": [
        "healing rounds",
        "decontamination bomb",
        "Multiple blasts",
        "Advanced cooldown"
      ],
      "skills": [
        "therapeutic license",
        "Recovery engine",
        "salvage license"
      ],
      "playstyle": "Pure milk; healing bullets raise blood, purifying bullets remove debuffs and trigger the recovery engine.",
      "team": "Suitable for any team; paired with a buff milk, it is more stable."
    },
    {
      "id": "zeon",
      "gems": [
        "steel-protection",
        "ironclad",
        "brimming-spirit"
      ],
      "accessories": [
        "Heavy weak point protector",
        "Iron forehead protector",
        "legend bite"
      ],
      "arts": [
        "noble sarcasm",
        "Shield Bash",
        "magnificent protection",
        "Falcon Down"
      ],
      "skills": [
        "defensive genius",
        "I'm here to help",
        "Guardian's Pride"
      ],
      "playstyle": "Block T; use noble taunt at the beginning to attract aggro, and rely on the warrior's potential to recover low health.",
      "team": "Equipped with an dodge T or output T to share the aggro; his own damage is low."
    },
    {
      "id": "teach",
      "gems": [
        "lifebearer",
        "swelling-blessing",
        "lifesaving-expertise"
      ],
      "accessories": [
        "crown of knowledge",
        "Abundance Jewelry",
        "wind bracelet"
      ],
      "arts": [
        "Pojun",
        "Mingjia",
        "Xiangliu",
        "Collision",
        "Collapse"
      ],
      "skills": [
        "True Qigong",
        "birth and death",
        "Qinggong"
      ],
      "playstyle": "Melee milk; Xiangliu clears the debuff, and when the synapse breaks out, the whole team will recover a lot of blood.",
      "team": "Equipped with physical output; his burst treatment requires breaking defense → falling to the ground → stun → burst."
    },
    {
      "id": "riku-manana",
      "gems": [
        "steelcleaver",
        "swelling-scourge",
        "refined-incantation"
      ],
      "accessories": [
        "steam belt",
        "Ice pattern headband",
        "Snake Belt"
      ],
      "arts": [
        "extended slash",
        "energy grenade",
        "The revolving door of life",
        "firm determination"
      ],
      "skills": [
        "It will definitely become weaker",
        "slowly weakening",
        "Prepare for joint attack"
      ],
      "playstyle": "Domain + debuff flow; pave the domain with energy grenades, and then use extended slash/life revolving door output.",
      "team": "You can bring 3 Yumsmiths to quickly brush the chain; with one pure milk."
    },
    {
      "id": "gray",
      "gems": [
        "steelcleaver",
        "accurate-grace",
        "empowered-combo"
      ],
      "accessories": [
        "steam belt",
        "Ice pattern headband",
        "Platinum brooch"
      ],
      "arts": [
        "deadly bullets",
        "death zone",
        "dismantle",
        "rapid fire"
      ],
      "skills": [
        "sixth sense",
        "Continuous bombs",
        "Essence of position"
      ],
      "playstyle": "Output from a remote location; the damage is very high after the bullet stack is full, so don't stop attacking.",
      "team": "Equipped with a teammate who can break defenses/go down; he is responsible for remote output."
    },
    {
      "id": "isurd",
      "gems": [
        "lifebearer",
        "swelling-blessing",
        "refined-blessing"
      ],
      "accessories": [
        "crown of knowledge",
        "Abundance Jewelry",
        "wind bracelet"
      ],
      "arts": [
        "Phantom Moon",
        "bee",
        "No phase blade",
        "Shiranui"
      ],
      "skills": [
        "Strengthen the extension plan",
        "The plan to prolong the weak body",
        "Preemptive reinforcement strategy"
      ],
      "playstyle": "First mover buff/debuff; Phantom Moon Domain + Bird Bee Recovery, suitable for physical teams.",
      "team": "Equipped with physical attackers; the proactive strengthening strategy can improve the team's opening attack."
    },
    {
      "id": "juniper",
      "gems": [
        "steelcleaver",
        "accurate-grace",
        "analyze-weakness"
      ],
      "accessories": [
        "Ice pattern headband",
        "Snake Belt",
        "Wind Anklet"
      ],
      "arts": [
        "landslide",
        "flying arrow",
        "Swift Shot",
        "Night hunting"
      ],
      "skills": [
        "Bleeding pursuit",
        "Swift Death",
        "Mirror Shisui"
      ],
      "playstyle": "Back hits will bleed; hit the back first, the damage will be increased after bleeding, and low blood will be harvested.",
      "team": "Equipped with teammates who can bleed/break defense; she is responsible for harvesting."
    },
    {
      "id": "ashera",
      "gems": [
        "steel-protection",
        "ironclad",
        "brimming-spirit"
      ],
      "accessories": [
        "Heavy weak point protector",
        "Iron forehead protector",
        "legend bite"
      ],
      "arts": [
        "Demon Slayer",
        "whirlwind",
        "Swift Blade",
        "Thousand Blades Tianxiang"
      ],
      "skills": [
        "lure blow",
        "Fighting mania",
        "survival instinct"
      ],
      "playstyle": "Taunt + counterattack T; rely on survival instinct when the blood volume is low, suitable for leapfrogging high-level Unique Monsters.",
      "team": "Pair it with pure milk; her blood volume is low, so don't let her take too much damage."
    },
    {
      "id": "alexandria",
      "gems": [
        "steelcleaver",
        "analyze-weakness",
        "empowered-combo"
      ],
      "accessories": [
        "Ice pattern headband",
        "steam belt",
        "wind bracelet"
      ],
      "arts": [
        "reverse blade",
        "Whirling Snake Strike",
        "mysterious vision",
        "flash flow",
        "high altitude attack"
      ],
      "skills": [
        "Concentration",
        "eager to see through",
        "floating kill",
        "Razor-Sharp Blade"
      ],
      "playstyle": "Critical hit flow; act first to stack TP at the beginning, and be careful not to fall to the ground to reset the damage.",
      "team": "Equipped with teammates who can provide floatation; her natural Arts deal high damage to floaters."
    },
    {
      "id": "monica",
      "gems": [
        "steel-protection",
        "ironclad",
        "ultimate-counter"
      ],
      "accessories": [
        "Heavy weak point protector",
        "Iron forehead protector",
        "silver bird feathers"
      ],
      "arts": [
        "impact net",
        "Electronic field",
        "Taunt Pulse",
        "shield wall",
        "Wanjun strong attack"
      ],
      "skills": [
        "This is the tactic",
        "bring it on",
        "close to me"
      ],
      "playstyle": "Block and counterattack T; the shield wall protects teammates, and the chain starts with TP+10.",
      "team": "Equipped with a block/counterattack system; she is suitable with block T."
    },
    {
      "id": "fiona",
      "gems": [
        "lifebearer",
        "swelling-blessing",
        "refined-blessing"
      ],
      "accessories": [
        "crown of knowledge",
        "Abundance Jewelry",
        "wind bracelet"
      ],
      "arts": [
        "Harmony heals",
        "bright",
        "Passionate charge",
        "light of the holy spirit",
        "resonance flag"
      ],
      "skills": [
        "Give everyone energy",
        "Full support",
        "work harder"
      ],
      "playstyle": "Buff milk; stack the number of buffs, share the buff with the resonance flag, and return the meter in the chain.",
      "team": "Pair it with pure milk; her milk volume is on the low side."
    },
    {
      "id": "triton",
      "gems": [
        "ironclad",
        "steelcleaver",
        "lifebearer"
      ],
      "accessories": [
        "spiral memory",
        "wind bracelet",
        "Familiar with jewelry"
      ],
      "arts": [
        "Soul Hacking Combat Technique",
        "final countdown",
        "Support Arts",
        "Recovery Arts"
      ],
      "skills": [
        "Soul hacking",
        "final countdown",
        "Freely switch attack/defense/treatment positioning"
      ],
      "playstyle": "Soulhacker; switch attack/defense/healing according to the gap in the team, and brush up Unique Monsters skills first.",
      "team": "Team up according to current positioning; make up for waggrover is missing."
    },
    {
      "id": "ghondor",
      "gems": [
        "steelcleaver",
        "analyze-weakness",
        "empowered-combo"
      ],
      "accessories": [
        "steam belt",
        "Ice pattern headband",
        "winner's gloves"
      ],
      "arts": [
        "Explosive blow",
        "Destroying Charge",
        "Concentrate",
        "pulse wave",
        "Jackal's Claw"
      ],
      "skills": [
        "raging storm",
        "Fenxun combo",
        "flash punch"
      ],
      "playstyle": "Cancel consecutive hits; critical hits will refill and maintain the canceling rhythm.",
      "team": "Paired with teammates who can provide defense breaks/downs; she needs to take down the tempo."
    },
    {
      "id": "miyabi",
      "gems": [
        "lifebearer",
        "swelling-blessing",
        "refined-blessing"
      ],
      "accessories": [
        "crown of knowledge",
        "Abundance Jewelry",
        "Blast Bracelet"
      ],
      "arts": [
        "Cong Shiyu",
        "bimonthly",
        "shadow prince",
        "Return",
        "large round flower"
      ],
      "skills": [
        "The tune of speed",
        "dance of combos",
        "final tune"
      ],
      "playstyle": "The whole team is charged with milk; the field is accelerated, and the big flowers are given priority in the chain.",
      "team": "Equipped with high-frequency Arts team; her charge can speed up the entire team."
    },
    {
      "id": "cammuravi",
      "gems": [
        "steelcleaver",
        "analyze-weakness",
        "empowered-combo"
      ],
      "accessories": [
        "winner's gloves",
        "steam belt",
        "Ice pattern headband"
      ],
      "arts": [
        "Fire Dragon Fierce Wave",
        "Dancing with fire",
        "Fire of Tribulation",
        "Unparalleled Flame Blade",
        "Red Lotus Gun Po"
      ],
      "skills": [
        "Asura",
        "root nature",
        "Heaven and earth kill",
        "One ride is worth a thousand"
      ],
      "playstyle": "Self-destruction causes high damage; you must bring pure milk, the more enemies there are, the higher the damage.",
      "team": "It must be paired with pure milk; paired with teammates who can get hot."
    },
    {
      "id": "segiri",
      "gems": [
        "steelcleaver",
        "swelling-scourge",
        "refined-incantation"
      ],
      "accessories": [
        "steam belt",
        "Snake Belt",
        "Ice pattern headband"
      ],
      "arts": [
        "Fear strikes",
        "Destruction",
        "huge crescent moon",
        "Tyrant's Cross",
        "deadly bite"
      ],
      "skills": [
        "Chains of Chaos",
        "Cursed Blade",
        "phantom attack"
      ],
      "playstyle": "Debuff flow; first use Tyrant's Cross/Colossal Crescent to debuff, then use Cursed Blade to hit the debuffed enemy.",
      "team": "Assemble a teammate who can apply debuffs; she is responsible for spreading the debuffs."
    },
    {
      "id": "nia",
      "gems": [
        "lifebearer",
        "soothing-breath",
        "lifesaving-expertise"
      ],
      "accessories": [
        "crown of knowledge",
        "Abundance Jewelry",
        "love ring"
      ],
      "arts": [
        "Holy Sword Cut",
        "Heart cut",
        "splash",
        "deep water blasting",
        "water soul"
      ],
      "skills": [
        "constant longing",
        "Instant super regeneration",
        "giant active cells",
        "Harvest the sea"
      ],
      "playstyle": "Almighty milk; group recovery + damage reduction, powerful in the later stage.",
      "team": "Can be used by any team; one of the strongest milks in the late stage."
    },
    {
      "id": "melia",
      "gems": [
        "steelcleaver",
        "analyze-weakness",
        "empowered-combo"
      ],
      "accessories": [
        "Pure black twisted pin",
        "steam belt",
        "Ice pattern headband"
      ],
      "arts": [
        "Summon Elements",
        "elemental shot",
        "Shadow Stitch",
        "Starfall",
        "strong effect"
      ],
      "skills": [
        "Elemental Strengthening",
        "I stand here",
        "Essence of Ether"
      ],
      "playstyle": "Summon/release elements; stack elements and then shoot elements, suitable for elemental bursts.",
      "team": "With elemental/aether team; she needs time to stack elements."
    },
    {
      "id": "ino",
      "gems": [
        "tailwind",
        "ironclad",
        "brimming-spirit"
      ],
      "accessories": [
        "Gear supporter",
        "silver bird feathers",
        "wind bracelet"
      ],
      "arts": [
        "Double flash",
        "Shining Phantom",
        "Spectral Blade",
        "Glossy Sting",
        "Three consecutive cuts"
      ],
      "skills": [
        "Nanomachine Repair",
        "Accelerator",
        "Overclock",
        "I'll Return the Favor"
      ],
      "playstyle": "Dodge T; dodge backfill, suitable for high dodge builds.",
      "team": "Paired with pure milk; she has high dodge but average HP."
    },
    {
      "id": "masha",
      "gems": [
        "lifebearer",
        "swelling-blessing",
        "refined-blessing"
      ],
      "accessories": [
        "crown of knowledge",
        "Ice pattern headband",
        "Abundance Jewelry"
      ],
      "arts": [
        "Blessed Edge",
        "Golden Heart",
        "Rigid Slicer",
        "Prismatic Circle",
        "Vivid Chase"
      ],
      "skills": [
        "Healing Glimmer",
        "Aurora Blade",
        "Ring Dance",
        "A New Ring"
      ],
      "playstyle": "Critical hit milk; critical hit triggers healing, Aurora Blade gives critical hit to the whole team.",
      "team": "Equipped with a critical hit team; her Aurora Blade increases the critical hit of the entire team."
    },
    {
      "id": "shimmer",
      "gems": [
        "steelcleaver",
        "analyze-weakness",
        "empowered-combo"
      ],
      "accessories": [
        "Ice pattern headband",
        "steam belt",
        "Blast Bracelet"
      ],
      "arts": [
        "Talent Arts (smash, name to be verified)",
        "Critical hit Chain Attack Arts (name to be verified)",
        "Lumen Knight's main Art (name to be verified)"
      ],
      "skills": [
        "Critical Recharge",
        "Smash on Talent Art",
        "Critical hit rate enhancement (to be verified)",
        "Smash damage enhancement (to be verified)"
      ],
      "playstyle": "Critical hits refill, and talent Arts hit hard; the specific values ​​need to be verified.",
      "team": "Equipped with teammates who can provide smash attack Chain Attack; details need to be verified."
    }
  ],
  "classes": [
    {
      "id": "swordfighter",
      "masterArts": [
        "earth strike",
        "Eye of Shadow"
      ],
      "masterSkills": [
        "Killing Sword",
        "news"
      ],
      "use": "Introduction to physical attack; inherit Earth Strike/Shadow Eye for classes that need AOE/aggro reduction."
    },
    {
      "id": "zephyr",
      "masterArts": [
        "Great Slash",
        "ring of radiance"
      ],
      "masterSkills": [
        "strike later",
        "dance style"
      ],
      "use": "Dodge T; inherits the Great Slash/Ring of Glory, and is suitable for the dodge style as a late strike."
    },
    {
      "id": "medic-gunner",
      "masterArts": [
        "surround therapy",
        "Aether Cannon"
      ],
      "masterSkills": [
        "Secret healing",
        "long circle array"
      ],
      "use": "Pure milk; inherit surround healing/ether cannon, secret healing reduces treatment aggro."
    },
    {
      "id": "tactician",
      "masterArts": [
        "secretly entangled",
        "Against the tide"
      ],
      "masterSkills": [
        "The gift of ether",
        "Absolutely avoid"
      ],
      "use": "Debuff/dodge milk; continue to entangle/reverse the wave, Ether's ability is suitable for Ether output."
    },
    {
      "id": "heavy-guard",
      "masterArts": [
        "Smash",
        "defense posture"
      ],
      "masterSkills": [
        "Defense Ghost",
        "Guard against adversity"
      ],
      "use": "Block T; inherit the smashming/defensive posture, and the defensive ghost improves physical defense."
    },
    {
      "id": "ogre",
      "masterArts": [
        "giant swipe",
        "Passionate"
      ],
      "masterSkills": [
        "Attack weapon",
        "burst of vitality"
      ],
      "use": "Physical burst; inherits Giant Swipe/Passionate Passion, and the attacking talent is suitable for the physical class."
    },
    {
      "id": "flash-fencer",
      "masterArts": [
        "accelerate",
        "swallowtail"
      ],
      "masterSkills": [
        "Assault on vital points",
        "Available at any time"
      ],
      "use": "Critical hit/opening burst; continue to accelerate/swallow tail, attack key points to increase critical hit damage."
    },
    {
      "id": "war-medic",
      "masterArts": [
        "Multiple blasts",
        "Advanced cooldown"
      ],
      "masterSkills": [
        "therapeutic license",
        "autoantibody system"
      ],
      "use": "Pure milk/remove debuffs; inherit multiple explosions/advanced cooldown, and the treatment license increases the treatment amount."
    },
    {
      "id": "guardian-commander",
      "masterArts": [
        "noble sarcasm",
        "Shield Bash"
      ],
      "masterSkills": [
        "Guardian's Pride",
        "defensive genius"
      ],
      "use": "Block T; inherit Noble Taunt/Shield Blow, and defensive genius improves block damage reduction."
    },
    {
      "id": "thaumaturge",
      "masterArts": [
        "Collision",
        "Collapse"
      ],
      "masterSkills": [
        "True Qigong",
        "Living punch"
      ],
      "use": "Melee milk/burst; continuing the collision/collapse, Zhen Qigong is suitable for physical melee combat."
    },
    {
      "id": "yumsmith",
      "masterArts": [
        "energy grenade",
        "The revolving door of life"
      ],
      "masterSkills": [
        "It will definitely become weaker",
        "slowly weakening"
      ],
      "use": "Domain/debuff; inherit the energy grenade/life revolving door, which will definitely become weaker and increase the debuff success rate."
    },
    {
      "id": "full-metal-jaguar",
      "masterArts": [
        "dismantle",
        "rapid fire"
      ],
      "masterSkills": [
        "Essence of position",
        "combined attack"
      ],
      "use": "Remote/positional output; inherits dismantling/rapid shooting, and the essence of positioning increases the positional Art slot."
    },
    {
      "id": "strategos",
      "masterArts": [
        "No phase blade",
        "bee"
      ],
      "masterSkills": [
        "Strengthen the extension plan",
        "Preemptive reinforcement strategy"
      ],
      "use": "Buff/debuff milk; inherits the phaseless blade/bird bee, and strengthens the extension method to extend the gain."
    },
    {
      "id": "stalker",
      "masterArts": [
        "protective power",
        "Night hunting"
      ],
      "masterSkills": [
        "Light as a swallow",
        "Swift Death"
      ],
      "use": "Back strike/bleeding; inherit protective power/dark hunting, bleeding pursuit to increase damage to bleeding enemies."
    },
    {
      "id": "lone-exile",
      "masterArts": [
        "Swift Blade",
        "Thousand Blades Tianxiang"
      ],
      "masterSkills": [
        "survival instinct",
        "Fighting mania"
      ],
      "use": "Output T; inherit the Wind Blade/Thousand Blades Tianxiang, and the survival instinct improves low blood survival."
    },
    {
      "id": "incursor",
      "masterArts": [
        "high altitude attack",
        "flash flow"
      ],
      "masterSkills": [
        "Concentration",
        "eager to see through"
      ],
      "use": "Critical hit output; inherit the high-altitude attack/flash flow, and concentrate on increasing the critical hit rate of automatic attacks."
    },
    {
      "id": "lost-vanguard",
      "masterArts": [
        "shield wall",
        "Wanjun strong attack"
      ],
      "masterSkills": [
        "This is the tactic",
        "bring it on"
      ],
      "use": "Block and counterattack T; inherit the shield wall/powerful attack, this is the tactic to make the chain start TP+10."
    },
    {
      "id": "signifer",
      "masterArts": [
        "light of the holy spirit",
        "resonance flag"
      ],
      "masterSkills": [
        "Full support",
        "work harder"
      ],
      "use": "Gain milk; inherit the light of the Holy Spirit/resonance flag and fully support extending your own gain."
    },
    {
      "id": "soulhacker",
      "masterArts": [],
      "masterSkills": [],
      "use": "Universal class; learn combat techniques/skills by defeating Unique Monsters, and switch positions according to team gaps."
    },
    {
      "id": "martial-artist",
      "masterArts": [
        "pulse wave",
        "Jackal's Claw"
      ],
      "masterSkills": [
        "cat spin",
        "Fenxun combo"
      ],
      "use": "Cancel continuous hits; inherit the pulse wave/jackal claws, and the cat-style aerial spin is immune to flying/floating."
    },
    {
      "id": "troubadour",
      "masterArts": [
        "Return",
        "large round flower"
      ],
      "masterSkills": [
        "dance of combos",
        "The tune of speed"
      ],
      "use": "Recharging milk; inheriting Dao Hui/Big Wheel Flower, Combo Dance gives Arts a chance to not consume refills."
    },
    {
      "id": "seraph",
      "masterArts": [
        "Unparalleled Flame Blade",
        "Red Lotus Gun Po"
      ],
      "masterSkills": [
        "One ride is worth a thousand",
        "Heaven and earth kill"
      ],
      "use": "Self-destructive burst; inherit the Unparalleled Flame Blade/Red Lotus Spear, and increase the damage according to the number of enemies with one ride."
    },
    {
      "id": "machine-assassin",
      "masterArts": [
        "Tyrant's Cross",
        "deadly bite"
      ],
      "masterSkills": [
        "Cursed Blade",
        "Anti-weakening of the body"
      ],
      "use": "Debuff output; inheriting Tyrant's Cross/Deadly Bite, Cursed Blade increases the damage to debuffed enemies."
    },
    {
      "id": "lifesage",
      "masterArts": [
        "deep water blasting",
        "water soul"
      ],
      "masterSkills": [
        "giant active cells",
        "Harvest the sea"
      ],
      "use": "Group milk/damage reduction; inherits deep water blast/water soul, huge active cells provide ignore defensive damage."
    },
    {
      "id": "royal-summoner",
      "masterArts": [
        "Summon Elements",
        "elemental shot"
      ],
      "masterSkills": [
        "Elemental Strengthening",
        "Essence of Ether"
      ],
      "use": "Elemental burst; inherit summoned elements/elemental shots, elemental strengthening and superimposed damage."
    },
    {
      "id": "noponic-champion",
      "masterArts": [],
      "masterSkills": [],
      "use": "Dodge T/auxiliary; DLC class, mastery recommendation is based on in-game."
    },
    {
      "id": "lapidarist",
      "masterArts": [],
      "masterSkills": [],
      "use": "Critical milk/gain; DLC class, mastery recommendation is based on the in-game."
    },
    {
      "id": "lumen-knight",
      "masterArts": [],
      "masterSkills": [],
      "use": "Critical hit/punch output; Switch 2 has a new class, and mastery recommendations need to be verified."
    }
  ],
  "accessories": [
    {
      "name": "steam belt",
      "effect": "Attack power increased by 22%",
      "use": "Common to physical attackers",
      "category": "attack"
    },
    {
      "name": "Ice pattern headband",
      "effect": "Critical hit rate increased by 25%",
      "use": "Critical Attacker",
      "category": "attack"
    },
    {
      "name": "Thermal helmet",
      "effect": "Critical hit chance increased by 17%",
      "use": "Critical hit flow (replacement)",
      "category": "attack"
    },
    {
      "name": "detection helmet",
      "effect": "Critical hit chance increased by 12%",
      "use": "Critical hit flow (early stage)",
      "category": "attack"
    },
    {
      "name": "winner's gloves",
      "effect": "Damage dealt increased by 60%, damage received increased by 20%",
      "use": "Skilled player/burst output",
      "category": "attack"
    },
    {
      "name": "Stinging Shield",
      "effect": "Smash damage increased by 60%",
      "use": "Smash combo",
      "category": "attack"
    },
    {
      "name": "Black King's Shoulders",
      "effect": "Smash damage increased by 85%",
      "use": "Smash combo (late stage)",
      "category": "attack"
    },
    {
      "name": "Anti-breakage pin",
      "effect": "Reduces the attack target's defense-breaking resistance by 25%",
      "use": "Defence-breaking start",
      "category": "attack"
    },
    {
      "name": "unicorn scarf",
      "effect": "Defense break duration extended by 22%",
      "use": "Break defense/down combo",
      "category": "attack"
    },
    {
      "name": "Pure white twisted pin",
      "effect": "Ignores 30% of the enemy's physical defense when the attack hits",
      "use": "physical output",
      "category": "attack"
    },
    {
      "name": "Pure black twisted pin",
      "effect": "Ignores 30% of the enemy's aether defense when the attack hits",
      "use": "Ethernet output",
      "category": "attack"
    },
    {
      "name": "Silver Snake Belt",
      "effect": "Increases damage by 80% when attacking an enemy that is bleeding.",
      "use": "Bleeding flow",
      "category": "attack"
    },
    {
      "name": "Snake Belt",
      "effect": "Increases damage by 60% when attacking an enemy in bleeding state",
      "use": "bleed flow (alternative)",
      "category": "attack"
    },
    {
      "name": "Wind Anklet",
      "effect": "Increases damage dealt by 45% within 30 seconds of combat start",
      "use": "Quick kill",
      "category": "attack"
    },
    {
      "name": "Cyclone Anklet",
      "effect": "Increases damage dealt by 30% within 30 seconds of combat start",
      "use": "Quick Kill (replacement)",
      "category": "attack"
    },
    {
      "name": "wind bracelet",
      "effect": "Mastery of Arts is refilled by 50% at the start of the battle",
      "use": "Opening explosion",
      "category": "Function"
    },
    {
      "name": "Blast Bracelet",
      "effect": "Combat skill mastery fills 100% at the start of the battle",
      "use": "Opening explosion (late period)",
      "category": "Function"
    },
    {
      "name": "Heavy weak point protector",
      "effect": "Block rate increased by 32%",
      "use": "Block T",
      "category": "defense"
    },
    {
      "name": "Strong Weakness Armor",
      "effect": "Block rate increased by 42%.",
      "use": "Block T (late stage)",
      "category": "defense"
    },
    {
      "name": "Iron forehead protector",
      "effect": "Maximum HP increased by 27%",
      "use": "Universal T/Survival",
      "category": "defense"
    },
    {
      "name": "Super protective gear",
      "effect": "Block rate increased by 42% when HP is below 30%",
      "use": "Low blood T",
      "category": "defense"
    },
    {
      "name": "Carapace Protector",
      "effect": "Block rate increased by 32% when HP is below 30%",
      "use": "Low blood T (replacement)",
      "category": "defense"
    },
    {
      "name": "Spirit protection gear",
      "effect": "Block rate increased by 37% when HP is below 30%",
      "use": "Low blood T (replacement)",
      "category": "defense"
    },
    {
      "name": "legend bite",
      "effect": "Gradually gain aggro every second (large)",
      "use": "Defender stabilizes aggro",
      "category": "defense"
    },
    {
      "name": "silver bird feathers",
      "effect": "Gain aggro per second + Medium",
      "use": "Opening aggro",
      "category": "defense"
    },
    {
      "name": "Phantom bird feathers",
      "effect": "Gain aggro value + large per second",
      "use": "Opening aggro (late stage)",
      "category": "defense"
    },
    {
      "name": "Gear supporter",
      "effect": "Agility increased by 22%",
      "use": "Dodge T/Hit",
      "category": "defense"
    },
    {
      "name": "braided bracelet",
      "effect": "When HP is below 30%, evasion rate increases by 17%",
      "use": "Low health dodge T",
      "category": "defense"
    },
    {
      "name": "crown of knowledge",
      "effect": "Recovery power increased by 22%",
      "use": "Common to healers",
      "category": "treat"
    },
    {
      "name": "Abundance Jewelry",
      "effect": "Increase the recovery amount of Arts by 12%",
      "use": "Healer",
      "category": "treat"
    },
    {
      "name": "love ring",
      "effect": "The amount of aggro obtained by restoring Arts is reduced by 40%.",
      "use": "Healer protects against OT",
      "category": "treat"
    },
    {
      "name": "Sibling Badges",
      "effect": "Refills 50% faster when non-defenders are targeted",
      "use": "Speed ​​up the cycle when being chased",
      "category": "Function"
    },
    {
      "name": "friendship badge",
      "effect": "Refills 30% faster when non-defenders are targeted",
      "use": "substitute",
      "category": "Function"
    },
    {
      "name": "Familiar with jewelry",
      "effect": "Improve professional qualifications",
      "use": "Level training/land reclamation",
      "category": "Function"
    },
    {
      "name": "Learn jewelry",
      "effect": "Improve professional qualifications",
      "use": "Level training/land reclamation",
      "category": "Function"
    },
    {
      "name": "spiral memory",
      "effect": "HP becomes 1 and becomes invincible for 5 seconds",
      "use": "Leap level/save life",
      "category": "Function"
    },
    {
      "name": "Gloves of the Champions",
      "effect": "Dexterity increased by 27%",
      "use": "Hit/Dexterity",
      "category": "Function"
    },
    {
      "name": "Platinum brooch",
      "effect": "Increase accuracy by 60% during the day",
      "use": "daytime hit",
      "category": "Function"
    },
    {
      "name": "sonic hearing sensor",
      "effect": "Hit rate increased by 60% at night",
      "use": "night hit",
      "category": "Function"
    },
    {
      "name": "woolen socks",
      "effect": "Knockback resistance increased by 30%",
      "use": "Anti-knockback",
      "category": "defense"
    },
    {
      "name": "sturdy socks",
      "effect": "Knockback resistance increased by 45%",
      "use": "Anti-knockback (replacement)",
      "category": "defense"
    },
    {
      "name": "torrent socks",
      "effect": "Knockback resistance increased by 60%",
      "use": "Anti-knockback (late stage)",
      "category": "defense"
    },
    {
      "name": "Star anklet",
      "effect": "Calming enemies with explosions lasts 60% longer",
      "use": "Explosive Link",
      "category": "Function"
    },
    {
      "name": "comfort perfume",
      "effect": "Gain 70% sleep resistance",
      "use": "Specific BOSS",
      "category": "Function"
    },
    {
      "name": "Mint fragrance dried flowers",
      "effect": "Gain 70% target resistance",
      "use": "Specific BOSS",
      "category": "Function"
    },
    {
      "name": "The Legacy of the Seven Iron Titans",
      "effect": "Seven earrings, providing different attribute bonuses",
      "use": "Later collection/on demand",
      "category": "Function"
    }
  ],
  "gemRoles": [
    {
      "role": "Attacker (physical)",
      "gems": [
        "steelcleaver",
        "analyze-weakness",
        "empowered-combo"
      ],
      "note": "Zhan Gang increases attack, weakness analysis increases critical hit damage, and strengthened combos increase canceling damage; when the hits are not enough, the strengthened combos are replaced with accuracy."
    },
    {
      "role": "Attacker (Ether)",
      "gems": [
        "steelcleaver",
        "analyze-weakness",
        "accurate-grace"
      ],
      "note": "Ether output also relies on attacks and critical hits; accuracy is used to make up for hits, especially to avoid enemies by leapfrogging high."
    },
    {
      "role": "Attacker (debuff)",
      "gems": [
        "steelcleaver",
        "swelling-scourge",
        "refined-incantation"
      ],
      "note": "Amplified Disaster increases the debuff success rate, and Amplified Chant extends the debuff time; suitable for Yumsmith/Machine Assassin."
    },
    {
      "role": "Defender (block)",
      "gems": [
        "steel-protection",
        "ironclad",
        "brimming-spirit"
      ],
      "note": "The Guardian of Steel + Iron Wall ensures blocking and health, and high morale helps draw aggro."
    },
    {
      "role": "Defender (dodge)",
      "gems": [
        "tailwind",
        "ironclad",
        "brimming-spirit"
      ],
      "note": "The strong wind increases agility, the iron wall increases blood volume, and the high morale/dangerous aura increases aggro."
    },
    {
      "role": "Healer (pure milk)",
      "gems": [
        "lifebearer",
        "soothing-breath",
        "lifesaving-expertise"
      ],
      "note": "Life carrying increases healing power, and healing breath/life-saving skills increase resurrection and fault tolerance."
    },
    {
      "role": "Healer (Buff)",
      "gems": [
        "lifebearer",
        "swelling-blessing",
        "refined-blessing"
      ],
      "note": "Amplified Blessing increases the buff effect, Amplified Sanctuary extends the buff; suitable for Signifer/Troubadour."
    },
    {
      "role": "Common functions",
      "gems": [
        "ironclad",
        "empowered-combo",
        "disperse-bloodlust"
      ],
      "note": "The iron wall improves survival, strengthens combos to increase manual output, disperses murderous intent and reduces aggro; replace by role."
    }
  ],
  "progression": [
    {
      "rank": 1,
      "title": "Chapter 1~Chapter 2: Use the initial six levels first",
      "points": [
        "The team maintains 2 attack, 2 defense and 2 heal; NoahSwordfighter, MioZephyr, EunieMedic Gunner, TaionTactician, LanzHeavy Guard, SenaOgre.",
        "Gems give priority to: Cutting Steel, Gale Wind, Guardian of Steel, and Life Carrying.",
        "Keep the accessories you see: Wind Bracelet, Steam Belt, Ice Pattern Headband, Heavy Weakness Protector, and Knowledge Crown.",
        "Class experience mainly comes from fighting with that class; don't just farm low-level monsters."
      ]
    },
    {
      "rank": 3,
      "title": "Chapter 3: Heroic Outbreak Period",
      "points": [
        "Priority to get: Flash Fencer, War Medic, Guardian Commander, Yumsmith, Full Metal Jaguar, Incursor, Thaumaturge.",
        "Start to pile up critical hits for attackers and block/HP for defenders; healers should practice pure milk first.",
        "War Medic is the most stable pure milk in the early stage, so it is recommended to practice it first."
      ]
    },
    {
      "rank": 4,
      "title": "Chapter 4: Ziplines and Colonies",
      "points": [
        "Priority to get: Strategos, Stalker, Lone Exile.",
        "Start using the bleeding/dodge system; Juniper is suitable for back-attack harvesting, and Ashera is suitable for leapfrogging.",
        "Colony quests will unlock more sources of exchange and class experience, clear the way."
      ]
    },
    {
      "rank": 5,
      "title": "Chapter 5: Cities and Sea Maps",
      "points": [
        "Priority to get: Signifer, Lost Vanguard, Soulhacker.",
        "Start using the buff milk/block counterattack system; Signifer with pure milk is very stable against Unique Monsters.",
        "After the city is opened, you can start sorting out accessories and Gems. Don't just pile up one character."
      ]
    },
    {
      "rank": 6,
      "title": "Chapter 6: Class Level 20 and Specializations",
      "points": [
        "Priority to get: Martial Artist, Troubadour, Seraph, Machine Assassin.",
        "Start the awakening quest and raise the upper limit of the main class level to 20.",
        "Teams can start specializing: crit team, debuff team, elemental team, block counterattack team."
      ]
    },
    {
      "rank": 8,
      "title": "After clearing the level: completion and optimization",
      "points": [
        "Complete level 20 of heroes, awakenings, Unique Monsters, and classes; stronger healing/attack classes will be released later.",
        "Change the accessories from \"usable\" to \"functional\": break-proof pins, wind bracelets, spiral memory, familiar jewelry.",
        "The final outfit is not the only answer; change resistance/functional accessories according to the named monster mechanism."
      ]
    }
  ],
  "faq": [
    {
      "q": "Why is my attacker doing low damage?",
      "a": "First look at the critical hit rate, critical hit damage, canceling, positioning and reaction combination, don't just stack attack power. The attacker must bring at least one critical hit trinket or Gem."
    },
    {
      "q": "The defender can't hold back the aggro?",
      "a": "With a high-spirited/dangerous vibe, start with taunt; don't let the attacker get the first move. To block T, you also need to ensure the block rate and maximum HP."
    },
    {
      "q": "Healers are always OT?",
      "a": "Wear a love ring or secret healing, and stand farther away from monsters; the higher the healing amount, the better. Make sure you don't die first and then add output."
    },
    {
      "q": "How to choose jewelry?",
      "a": "Prioritize functional parts: anti-break pin, wind bracelet, spiral memory, familiar jewelry; numerical jewelry is placed after the functional position. If there are no functional parts in the early stage, use Steam Belt/Ice Pattern Headband/Heavy Weakness Protector/Knowledge Crown first."
    },
    {
      "q": "How to gain class experience?",
      "a": "Fight with the target class; the experience given by low-level enemies will decrease. Eat class experience dishes, or use Nopon coins for emergencies. First, practice the key proficient combat techniques/skills."
    },
    {
      "q": "Are the DLC classes worth practicing?",
      "a": "Practice the key classes of the main body first; DLC classes are on demand. The specific values ​​​​and mastery recommendations of DLC classes are subject to in-game.",
      "content": "dlc"
    },
    {
      "q": "How to increase the chain value?",
      "a": "The attacker goes first, the healer gets 99% of the cards, and the defender finishes; the hero command does not consume the meter, so use it first if you can get it for free; the Ouroboros command ends."
    },
    {
      "q": "Why don’t the recommended ranks and roles match?",
      "a": "Characters have class suitability, and characters with high suitability are given priority; but the balance of team responsibilities is more important. If there is no role with high adaptability, first replace the job with one with the same responsibilities."
    }
  ]
};

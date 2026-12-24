window.XC3_SYSTEMS = {
  "roles": [
    {
      "id": "attacker",
      "name": "Attacker",
      "short": "C",
      "color": "red",
      "summary": "Deal damage from the enemy's side or back, and don't steal aggro.",
      "points": [
        "Side/back Arts often have extra effects; reposition whenever you can.",
        "If an enemy targets you, sheathe your weapon or back off and let the Defender take aggro.",
        "Talent Arts build from positional Arts, critical hits, and combos.",
        "Representative Classes: Swordfighter, Ogre, Flash Fencer, Full Metal Jaguar, Seraph."
      ]
    },
    {
      "id": "defender",
      "name": "Defender",
      "short": "T",
      "color": "blue",
      "summary": "Use taunts, blocking, and evasion to pull enemy aggro onto yourself.",
      "points": [
        "Hold aggro with high-threat Arts and taunts.",
        "Blocking, evading, and reaction actions all build Talent Arts.",
        "Don't just stack HP: block rate, evasion, and damage reduction matter just as much.",
        "Representative Classes: Zephyr, Heavy Guard, Guardian Commander, Lone Exile, Lost Vanguard."
      ]
    },
    {
      "id": "healer",
      "name": "Healer",
      "short": "Healer",
      "color": "green",
      "summary": "Healing, reviving, buffing, and cleansing debuffs are your insurance in long fights.",
      "points": [
        "Hold A near a downed ally to revive them.",
        "Field Arts and buffs build Talent Arts quickly.",
        "Healing generates high aggro; watch your position and don't stand in front of the boss.",
        "Representative Classes: Medic Gunner, Tactician, War Medic, Strategos, Signifer."
      ]
    }
  ],
  "combat": [
    {
      "id": "basics",
      "title": "Entering Combat and Aggro Lines",
      "icon": "swords",
      "points": [
        "Approach and target an enemy, then press A to draw your weapon; hold A to sheathe it.",
        "The target line is the aggro line: red/blue shows who the enemy is currently targeting.",
        "If targeted, don't tank the Art: Attackers sheathe and reposition, Healers back off, Defenders take aggro.",
        "The right stick temporarily sheathes your weapon for faster movement, useful for revives or repositioning."
      ]
    },
    {
      "id": "arts",
      "title": "Combat Techniques and Filling",
      "icon": "zap",
      "points": [
        "Combat skills are used according to X / Y / B. Each Art has an independent fill bar.",
        "The Keves class is filled by time, and the Agnus class is filled by automatic attacks.",
        "Combat skills are divided into side, back, defense breaking, falling to the ground, floating, stun, burst, smash and other effects.",
        "Combo route: break defense → fall to the ground → stun → burst; or break defense → fall to the ground → float → smash."
      ]
    },
    {
      "id": "cancel",
      "title": "Cancel attack",
      "icon": "refresh",
      "points": [
        "If an automatic attack hits a Art and is immediately connected to a Art, or if a Art hits a talent and is instantly connected to a talent Art, the backswing will be canceled and the damage will be increased.",
        "On a success, a white light will appear around the character; the chain meter will also rise.",
        "After completing \"Nature\" in Chapter 4, you can use Arts to cancel Arts, and the output cycle will be significantly accelerated.",
        "Fusion Arts can also participate in the canceling: Arts → fusion, fusion → Arts, fusion → fusion."
      ]
    },
    {
      "id": "talent",
      "title": "Innate Arts",
      "icon": "star",
      "points": [
        "Each class has a natural Art, which can be activated by pressing A and needs to be charged by behaviors consistent with responsibilities.",
        "Attacker: Positional Arts, critical hits, combos.",
        "Defender: Maintain aggro, block, evade, reaction actions.",
        "Healer: Domain, Buff, Clear Debuff, Rescue.",
        "Ouroboros's natural Arts are accumulated by canceling attacks."
      ]
    },
    {
      "id": "master",
      "title": "Master Arts and secondary slots",
      "icon": "layers",
      "points": [
        "After the class level is improved, the Arts of that class will be changed into proficient Arts.",
        "After changing classes, mastered Arts can still be placed in the sub-slots; as the character level increases, more sub-slots will be opened.",
        "Those who are proficient in Arts can use the Arts of the opposite force, and weapons and some values ​​will refer to the original class.",
        "This is the core of the \"main class + sub-class\" mix and match. Don't just bring the Arts of this class."
      ]
    },
    {
      "id": "fusion",
      "title": "Fusion of Arts",
      "icon": "combine",
      "points": [
        "When a set of class Arts and mastery Arts are ready, hold down ZR and press the Art key to combine the two and release them at once.",
        "Fusion Arts gain the effects of two Arts at the same time and participate in the canceling cycle.",
        "Fusion Arts will increase the level of ouroboros's spirit link.",
        "During the chain attack, the proficient Arts will be automatically integrated, so you can use them with confidence in the chain."
      ]
    },
    {
      "id": "stance",
      "title": "Situational Arts and Gains",
      "icon": "shield",
      "points": [
        "The posture Arts will last until the light on the character disappears; there can only be one posture at the same time.",
        "The posture activated later will overwrite the previous one, so don't overlay them on the same character.",
        "Buffs/debuffs have a duration, and some classes extend or amplify them.",
        "You should always look at the Buff/Debuff icons during battle, especially the BOSS's anger and defense reduction."
      ]
    },
    {
      "id": "aggro",
      "title": "Aggro and position",
      "icon": "target",
      "points": [
        "High-damage Arts and treatments will generate aggro; defenders must use high-aggro Arts to pull the line away.",
        "The attacker should try to stand to the side/back, and the healer should stand at a safe distance.",
        "Some Arts only take effect in specific directions, and the arrow above the Art will show the current relative position.",
        "When being locked by multiple enemies at the same time, lure the monsters in batches, rather than pulling them all at once."
      ]
    }
  ],
  "chain": {
    "summary": "Chain attacks are team-related bursts. Complete the instructions, accumulate TP, and get an evaluation of more than 200%, which is AMAZING.",
    "rules": [
      "When the chain meter is full, press + to activate; each time a command is completed, a chain Art will be released.",
      "In each round, 3 characters are selected to take action, and each receives TP; the command is completed when TP exceeds 100%.",
      "100%+ COOL, 150%+ BRAVO, 200%+ AMAZING.",
      "The higher the rating, the more characters can act again upon completion.",
      "Hero commands do not consume the chain meter; heroes do not trigger combat type chain effects.",
      "The Ouroboros command appears after completing a pair's command; it ends the chain, but the damage is extremely high.",
      "The recovery/gain in the chain takes effect on the entire team, positional Arts no longer require positioning, and proficient Arts are automatically integrated.",
      "If the enemy's HP returns to zero in the chain, excessive kills will be triggered, and the settlement reward will increase."
    ],
    "roleEffects": [
      {
        "name": "first click points",
        "role": "Attacker",
        "text": "When the attacker makes the first move, the TP increases significantly."
      },
      {
        "name": "Limit points",
        "role": "Healer",
        "text": "The healer's TP will not exceed 99% when acting."
      },
      {
        "name": "best comeback",
        "role": "Defender",
        "text": "When the defender completes the order, the character with the highest TP can act again."
      }
    ],
    "amazing": [
      "Choose a high TP attacker to go first in the first round, a low TP character in the second, finish with a low TP tank in the third, and recycle the high TP attacker after completing the order.",
      "In the second round, choose the attack type command. First send out the high TP attacker that has just been recovered, and then use the tank to make up for it. This can usually stabilize 100% and recover again.",
      "Instructions for choosing a different partner in the third round than in the second round: first use a non-high TP attacker, then use a healer to get the value stuck at 99%, and finally recycle a high TP attacker twice to increase the value to 200%.",
      "In the fourth round, use the instructions given by your partner in the first two rounds to play out the three recovered cards to complete the game; in the fifth round, choose the Ouroboros instruction to finish.",
      "If the link level of the starting hand's spirit title is 3, you can directly activate the Ouroboros command, and the chain will not end immediately."
    ],
    "tips": [
      "Look at the rewards for completing the instructions before deciding which group to choose. Don’t just look at the colors.",
      "Hero commands do not consume meters, so use them first if you can get one round for free.",
      "If the attacker and the healer/defender have the same power or type, additional TP will be awarded, so pay attention when forming a team.",
      "Don't waste high TP characters just for 100%: save the high TP for the next round to be more profitable."
    ]
  },
  "interlink": {
    "summary": "The two partners merge into Ouroboros. After combining, the Arts will be stronger, but the overheat meter will rise; when it is full, it will be forced to cancel and enter the cooldown.",
    "rules": [
      "Press ← to connect with your partner's spirit chain; press ↑ during the combination to switch to control the partner's ouroboros.",
      "You can press ↓ at any time to cancel the combination.",
      "Use fusion Arts to increase the spirit link level (levels 1 to 3); the higher the level, the stronger the Ouroboros.",
      "When the spirit link level is 3, you can combine together and choose the Ouroboros command at the beginning of the chain attack.",
      "The superheat meter rises over time during merging; it is released after it is full and cannot be fused again for a period of time.",
      "The Soul Tree uses SP to strengthen Ouroboros and share its abilities with partners.",
      "The combined effect is based on role responsibilities: defenders draw aggro, attackers perform group damage, and healers group heal."
    ],
    "pairs": [
      {
        "id": "noah-mio",
        "names": "Noah & Mio",
        "role": "EQ/Output",
        "summary": "The most commonly used group. Noah's \"Infinity Sword\" and Mio's \"Flower of Dominance\" are both powerful cross-class talent Arts.",
        "tips": [
          "Suitable for use as the main force in combination, and can only be opened after the spirit link level is 3.",
          "Noah's Infinity Sword is not restricted by class, so remember to set it up."
        ]
      },
      {
        "id": "eunie-taion",
        "names": "Eunie & Taion",
        "role": "Treatment / Assistance",
        "summary": "A combination of endurance and support, which when combined can provide recovery and team support.",
        "tips": [
          "It is very stable in long-term battles and difficult Unique Monsters.",
          "Eunie's \"Medic Gunner\" and Taion's \"Tactician\" are both suitable as healing cores."
        ]
      },
      {
        "id": "lanz-sena",
        "names": "Lanz & Sena",
        "role": "Defense / Burst",
        "summary": "A group that combines front row and burst, suitable for allowing defenders to withstand while dealing high damage.",
        "tips": [
          "Lanz is responsible for drawing aggro, and Sena is responsible for breaking out.",
          "Suitable for \"Ogre\"'s knockdown/floating combos."
        ]
      }
    ]
  },
  "ouroboros": {
    "summary": "Ouroboros is not a single profession, but a combined system of three people. Each of the three combinations has its own position, and the soul tree can be strengthened separately.",
    "tips": [
      "Use fusion Arts to push the spirit link level to 3 first, and then combine them to get the maximum benefit.",
      "The longer the fit is, the better: proactively removing it before overheating can avoid cooling down.",
      "The soul tree prioritizes skills related to the main play style before considering sharing.",
      "After completing the command of a pair of partners in the chain attack, remember to finish with the Ouroboros command."
    ]
  },
  "traversal": [
    {
      "id": "wall-climb",
      "name": "Wall Climbing",
      "nameEn": "Wall Climbing",
      "unlock": "Chapter 3 \"The Gentle Right Hand\" (Valdi Hero Quest)",
      "how": "The main story must be unlocked.",
      "use": "Climb the wall with the purple vines to open the upper level and hidden area."
    },
    {
      "id": "scree-walk",
      "name": "walking on quicksand",
      "nameEn": "Scree Walking",
      "unlock": "Chapter 3 \"The Direction of Power\" (Teach Hero Quest)",
      "how": "Return to Colony Gamma and trigger it near the Gula Fraba camp.",
      "use": "Move up the quicksand slope and enter the upper level of Mernas."
    },
    {
      "id": "rope-slide",
      "name": "Rope Slide",
      "nameEn": "Rope Sliding",
      "unlock": "Chapter 4 \"Nature\" (Juniper Hero Quest)",
      "how": "The main story must be unlocked.",
      "use": "Rope down the canyon and into hidden areas high above."
    },
    {
      "id": "hazard",
      "name": "Dangerous terrain neutralization",
      "nameEn": "Hazard Neutralization",
      "unlock": "Chapter 6 \"Inhuman Girl\" (Segiri Hero Quest)",
      "how": "First complete the prerequisites such as \"The Lost Connection\" and \"Phantom Return\".",
      "use": "You can survive in dangerous terrains such as poisonous swamps and scorching hot ground without getting hurt, and you can also save your life in related battles."
    }
  ],
  "tips": [
    "Before the battle, make sure the team consists of 2 attack, 2 defense, and 2 healers, with the hero filling in for the seventh person.",
    "Don't be greedy when being locked by the BOSS; the attacker closes the knife, the healer pulls away, and the defender responds.",
    "Combat skill canceling is the core of output and chain meters. Practice it several times in the training ground.",
    "Fusion Arts are not only damage, but also a means to increase the level of spiritual link.",
    "Don't just chase 100% for chain attacks; it's easier to AMAZING by leaving the high TP character for the next round.",
    "On high difficulty, prioritize hitting/avoiding/blocking instead of just attacking.",
    "The named monster's anger, range skills, and status abnormalities should be reviewed in advance, and the defender should have corresponding resistance.",
    "If you can't beat them, just change classes, exchange Gems, and eat food; there are no characters that can be defeated by training in this game."
  ]
};

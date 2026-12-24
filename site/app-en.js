/* ============================================================
   异度神剑3 攻略 · Aionios Guide
   单页离线攻略应用：路由、筛选、进度、收藏、搜索、备份
   ============================================================ */
(function () {
  "use strict";

  const IS_EN = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  const D = {
    overview: window.XC3_OVERVIEW || {},
    systems: window.XC3_SYSTEMS || {},
    collect: window.XC3_COLLECTIBLES || {},
    chapters: window.XC3_CHAPTERS || [],
    heroes: window.XC3_HEROES || [],
    classes: window.XC3_CLASSES || [],
    quests: window.XC3_QUESTS || [],
    monsters: window.XC3_MONSTERS || [],
    dlc: window.XC3_DLC || {},
    sources: window.XC3_SOURCES || [],
    builds: window.XC3_BUILDS || {}
  };
  const SPOILER = window.XC3_SPOILER || {};
  const STORAGE_KEY = "zenoblade3-guide-v1";
  const DEFAULT_STATE = {
    theme: "dark",
    profile: {
      chapter: 1,
      content: "all",
      difficulty: "normal",
      cleared: false
    },
    spoilerGuard: true,
    checks: {},
    favorites: {},
    notes: ""
  };
  const HERO_IMAGES = {
    ethel: "assets/heroes/ethel.jpg",
    valdi: "assets/heroes/valdi.jpg",
    zeon: "assets/heroes/zeon.jpg",
    teach: "assets/heroes/teach.jpg",
    "riku-manana": "assets/heroes/riku-manana.jpg",
    gray: "assets/heroes/gray.jpg",
    isurd: "assets/heroes/isurd.jpg",
    juniper: "assets/heroes/juniper.jpg",
    ashera: "assets/heroes/ashera.jpg",
    alexandria: "assets/heroes/alexandria.jpg",
    monica: "assets/heroes/monica.jpg",
    fiona: "assets/heroes/fiona.jpg",
    triton: "assets/heroes/triton.jpg",
    ghondor: "assets/heroes/ghondor.jpg",
    miyabi: "assets/heroes/miyabi.jpg",
    cammuravi: "assets/heroes/cammuravi.jpg",
    segiri: "assets/heroes/segiri.jpg",
    nia: "assets/heroes/nia.jpg",
    melia: "assets/heroes/melia.jpg",
    ino: "assets/heroes/ino.jpg",
    masha: "assets/heroes/masha.png",
    shimmer: "assets/heroes/shimmer.jpg"
  };
  const CLASS_NAMES = {
    swordfighter: "Swordfighter",
    zephyr: "Zephyr",
    "medic-gunner": "Medic Gunner",
    tactician: "Tactician",
    "heavy-guard": "Heavy Guard",
    ogre: "Ogre",
    "flash-fencer": "Flash Fencer",
    "war-medic": "War Medic",
    "guardian-commander": "Guardian Commander",
    thaumaturge: "Thaumaturge",
    yumsmith: "Yumsmith",
    "full-metal-jaguar": "Full Metal Jaguar",
    strategos: "Strategos",
    stalker: "Stalker",
    "lone-exile": "Lone Exile",
    incursor: "Incursor",
    "lost-vanguard": "Lost Vanguard",
    signifer: "Signifer",
    soulhacker: "Soulhacker",
    "martial-artist": "Martial Artist",
    troubadour: "Troubadour",
    seraph: "Seraph",
    "machine-assassin": "Machine Assassin",
    lifesage: "Lifesage",
    "royal-summoner": "Royal Summoner",
    "noponic-champion": "Noponic Champion",
    lapidarist: "Lapidarist",
    "lumen-knight": "Lumen Knight (tentative translation)"
  };
  const ROLE_LABELS = {
    Attacker: "Attacker",
    Defender: "Defender",
    Healer: "Healer",
    Any: "Any",
    attacker: "Attacker",
    defender: "Defender",
    healer: "Healer",
    any: "Any"
  };
  const ROLE_CLASS = {
    Attacker: "red",
    Defender: "blue",
    Healer: "green",
    Any: "amber",
    attacker: "red",
    defender: "blue",
    healer: "green",
    any: "amber"
  };
  const CONTENT_LABELS = {
    base: "Base Game",
    expansion: "Expansion Pass",
    switch2: "Switch 2",
    all: "All Content"
  };
  const TYPE_LABELS = {
    hero: "Hero",
    ascension: "Ascension",
    "side-story": "Protagonist Stories",
    standard: "Side Quest",
    nopon: "Nopon",
    colony: "Colony"
  };
  const MAIN_NAMES = {
    noah: "Noah",
    mio: "Mio",
    eunie: "Eunie",
    taion: "Taion",
    lanz: "Lanz",
    sena: "Sena"
  };
  const ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5V21H3z"/><path d="M9.5 21v-6h5v6"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 5.3-5.3 2.2 2.2-5.3z"/>',
    swords: '<path d="M14.5 4.5 19.5 9.5M19.5 4.5l-5 5M9.5 14.5 4.5 19.5M4.5 14.5l5 5"/><path d="m8.5 8.5 7 7M15.5 15.5l4 4"/>',
    ouroboros: '<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 19V5.5M8 7h8M8 11h6"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1" fill="currentColor" stroke="none"/>',
    sparkles: '<path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5"/><path d="M16 5.5a3 3 0 0 1 0 5.8M17 14.8c2.3.5 4 2.3 4 5.2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    skull: '<path d="M12 3a7 7 0 0 0-7 7c0 2.4 1.2 4.2 3 5.3V19h8v-3.7c1.8-1.1 3-2.9 3-5.3a7 7 0 0 0-7-7z"/><circle cx="9.2" cy="11" r="1.3" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11" r="1.3" fill="currentColor" stroke="none"/><path d="M10 19v2M14 19v2"/>',
    gem: '<path d="m6 4 12 0 3 5-9 11L3 9z"/><path d="M3 9h18M9 4l-3 5 6 11 6-11-3-5"/>',
    check: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8 12 2.5 2.5L16 9"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
    moon: '<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    close: '<path d="M5 5l14 14M19 5 5 19"/>',
    arrow: '<path d="m9 5 7 7-7 7"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3 7.5 7.5 9 4.5-1.5 7.5-4.5 7.5-9V6z"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4L3 9"/><path d="M3 4v5h5M4 13a8 8 0 0 0 14.5 4L21 15"/><path d="M21 20v-5h-5"/>',
    combine: '<path d="M4 7h5l3 5-3 5H4M20 7h-5l-3 5 3 5h5"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
    filter: '<path d="M3 5h18M6 12h12M10 19h4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'
  };
  let state = loadState();
  let current = {
    page: "home",
    detail: ""
  };
  let ui = {
    heroRole: "all",
    heroContent: "all",
    heroSearch: "",
    classRole: "all",
    classSearch: "",
    questType: "all",
    questChapter: "all",
    questSearch: "",
    monsterRegion: "all",
    monsterSearch: "",
    monsterSort: "level-asc",
    monsterBoss: false,
    collectTab: "gems",
    storyChapter: null,
    storyReveal: {},
    imageReveal: {},
    buildTab: "main",
    buildHeroRole: "all",
    buildHeroSearch: "",
    buildClassRole: "all",
    buildAccessoryCat: "all"
  };
  function icon(name, size) {
    const s = size || 18;
    return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    });
  }
  function safeArray(v) {
    return Array.isArray(v) ? v : [];
  }
  function safeText(v, fallback) {
    return v == null || v === "" ? fallback || "" : String(v);
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === "light" ? "light" : "dark",
        profile: Object.assign({}, DEFAULT_STATE.profile, parsed.profile || {}),
        spoilerGuard: parsed.spoilerGuard !== false,
        checks: parsed.checks && typeof parsed.checks === "object" ? parsed.checks : {},
        favorites: parsed.favorites && typeof parsed.favorites === "object" ? parsed.favorites : {},
        notes: typeof parsed.notes === "string" ? parsed.notes : ""
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      toast("Unable to save: browser storage is disabled");
    }
  }
  function toast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      el.hidden = true;
    }, 1900);
  }
  function isChecked(key) {
    return !!state.checks[key];
  }
  function setChecked(key, value) {
    if (value === undefined) value = !isChecked(key);
    if (value) state.checks[key] = true;else delete state.checks[key];
    saveState();
    updateCheckUI(key, value);
    updateProgressUI();
  }
  function toggleFavorite(key) {
    if (state.favorites[key]) delete state.favorites[key];else state.favorites[key] = true;
    saveState();
    document.querySelectorAll('[data-star]').forEach(function (el) {
      if (el.dataset.star === key) el.setAttribute("aria-pressed", String(!!state.favorites[key]));
    });
    toast(state.favorites[key] ? "Added to favorites" : "Removed from favorites");
  }
  function updateCheckUI(key, value) {
    document.querySelectorAll("[data-check]").forEach(function (el) {
      if (el.dataset.check === key) el.setAttribute("aria-pressed", String(!!value));
    });
  }
  function progressData() {
    const p = {};
    const heroes = allowedHeroes();
    const classes = allowedClasses();
    const quests = D.quests.filter(function (q) {
      return contentAllowed(questContent(q));
    });
    function count(list, fn) {
      return list.filter(fn).length;
    }
    p.story = {
      current: count(D.chapters, function (c) {
        return !!state.checks["chapter:" + c.id];
      }),
      total: D.chapters.length
    };
    p.heroes = {
      current: count(heroes, function (h) {
        return !!state.checks["hero:" + h.id + ":unlocked"];
      }),
      total: heroes.length
    };
    p.heroesAsc = {
      current: count(heroes, function (h) {
        return !!state.checks["hero:" + h.id + ":ascended"];
      }),
      total: heroes.length
    };
    p.classes = {
      current: count(classes, function (c) {
        return !!state.checks["class:" + c.id + ":unlocked"];
      }),
      total: classes.length
    };
    p.classesRank = {
      current: count(classes, function (c) {
        return !!state.checks["class:" + c.id + ":rank20"];
      }),
      total: classes.length
    };
    p.quests = {
      current: count(quests, function (q) {
        return !!state.checks["quest:" + q.id];
      }),
      total: quests.length
    };
    p.monsters = {
      current: count(D.monsters, function (m) {
        return !!state.checks["monster:" + m.id];
      }),
      total: D.monsters.length
    };
    p.gems = {
      current: count(safeArray(D.collect.gems), function (g) {
        return !!state.checks["gem:" + g.id];
      }),
      total: safeArray(D.collect.gems).length
    };
    p.recipes = {
      current: count(safeArray(D.collect.recipes), function (r) {
        return !!state.checks["recipe:" + r.id];
      }),
      total: safeArray(D.collect.recipes).length
    };
    p.dlcHeroes = {
      current: count(heroes, function (h) {
        return h.content && h.content !== "base" && !!state.checks["hero:" + h.id + ":unlocked"];
      }),
      total: count(heroes, function (h) {
        return h.content && h.content !== "base";
      })
    };
    return p;
  }
  function progressCard(key, title, sub, color) {
    const p = progressData()[key];
    const pct = p.total ? Math.round(p.current / p.total * 100) : 0;
    return `<div class="progress-card">
      <div class="ring" data-progress="${key}" style="--c:${color || "var(--teal)"};--p:${pct}%"><span class="ring-text">${p.current}/${p.total}</span></div>
      <div class="meta"><strong>${esc(title)}</strong><span>${esc(sub)}</span></div>
    </div>`;
  }
  function updateProgressUI() {
    const p = progressData();
    document.querySelectorAll("[data-progress]").forEach(function (el) {
      const key = el.dataset.progress;
      if (!p[key]) return;
      const item = p[key];
      const pct = item.total ? Math.round(item.current / item.total * 100) : 0;
      if (el.classList.contains("ring")) {
        el.style.setProperty("--p", pct + "%");
        const t = el.querySelector(".ring-text");
        if (t) t.textContent = item.current + "/" + item.total;
      }
      if (el.classList.contains("bar")) {
        const span = el.querySelector("span");
        if (span) span.style.width = pct + "%";
      }
    });
    document.querySelectorAll("[data-progress-text]").forEach(function (el) {
      const item = p[el.dataset.progressText];
      if (item) el.textContent = item.current + "/" + item.total;
    });
    document.querySelectorAll("[data-progress-pct]").forEach(function (el) {
      const item = p[el.dataset.progressPct];
      if (item) el.textContent = (item.total ? Math.round(item.current / item.total * 100) : 0) + "%";
    });
  }
  function joinUnique(a, b, sep) {
    if (!a) return b || "";
    if (!b || a === b) return a;
    return a + sep + b;
  }
  function roleLabel(role) {
    return ROLE_LABELS[role] || role || "Any";
  }
  function roleClass(role) {
    return ROLE_CLASS[role] || "amber";
  }
  function contentLabel(c) {
    return CONTENT_LABELS[c] || c || "Base Game";
  }
  function contentPill(c) {
    const cls = c === "expansion" ? "amber" : c === "switch2" ? "violet" : "teal";
    return `<span class="pill ${cls}">${esc(contentLabel(c))}</span>`;
  }
  function typeLabel(t) {
    return TYPE_LABELS[t] || t || "Side Quest";
  }
  function typePill(t) {
    const cls = t === "hero" ? "teal" : t === "ascension" ? "amber" : t === "side-story" ? "violet" : t === "nopon" ? "green" : t === "colony" ? "blue" : "";
    return `<span class="pill ${cls} quest-type">${esc(typeLabel(t))}</span>`;
  }
  function heroImage(h) {
    if (HERO_IMAGES[h.id]) return HERO_IMAGES[h.id];
    if (h.image) return h.image.startsWith("assets/") ? h.image : "assets/heroes/" + h.image;
    return "assets/heroes/" + h.id + ".jpg";
  }
  function heroName(id) {
    const h = D.heroes.find(function (x) {
      return x.id === id;
    });
    return h ? h.nameZh : "";
  }
  function classById(id) {
    return D.classes.find(function (c) {
      return c.id === id;
    });
  }
  function heroById(id) {
    return D.heroes.find(function (h) {
      return h.id === id;
    });
  }
  function chapterByNumber(n) {
    return D.chapters.find(function (c) {
      return c.number === Number(n);
    });
  }
  function classOwner(c) {
    if (c.heroId) return MAIN_NAMES[c.heroId] || heroName(c.heroId);
    const h = D.heroes.find(function (x) {
      return x.classId === c.id;
    });
    return h ? h.nameZh : "";
  }
  function classOwnerLine(c) {
    const owner = classOwner(c);
    const unlock = c.unlock || "";
    if (owner && unlock.indexOf(owner) !== -1) return unlock;
    return [owner, unlock].filter(Boolean).join(" · ");
  }
  function classContent(c) {
    if (c.content) return c.content;
    const h = heroById(c.heroId);
    return h ? h.content || "base" : "base";
  }
  function chapterOrder(label) {
    const s = String(label || "");
    let m = s.match(/第([一二三四五六七])章/);
    if (m) return "One, two, three, four, five, six, seven".indexOf(m[1]) + 1;
    m = s.match(/Chapter\s*([1-7])/i);
    return m ? Number(m[1]) : 99;
  }

  /* ================= Spoiler guard ================= */
  function guardOn() {
    return state.spoilerGuard !== false;
  }
  function currentRank() {
    if (state.profile.cleared) return 8;
    const n = Number(state.profile.chapter) || 1;
    return Math.min(7, Math.max(1, n));
  }
  function maxRankFromText(text) {
    if (!text) return 0;
    const s = String(text);
    let rank = /通关后|Post-game|After clearing/i.test(s) ? 8 : 0;
    const re = /第([一二三四五六七])章/g;
    let m;
    while (m = re.exec(s)) rank = Math.max(rank, "One, two, three, four, five, six, seven".indexOf(m[1]) + 1);
    const reEn = /Chapter\s*([1-7])/gi;
    while (m = reEn.exec(s)) rank = Math.max(rank, Number(m[1]));
    return rank;
  }
  function isSpoilerLocked(rank) {
    if (!guardOn()) return false;
    if (!rank) return false;
    return rank > currentRank();
  }
  function lockLabel(rank) {
    return rank >= 8 ? "the post-game" : "Chapter " + rank + "";
  }
  function unlockAfterLabel(rank) {
    return rank >= 8 ? "the post-game" : "Chapter " + rank + " or later";
  }
  function progressLabel() {
    if (state.profile.cleared) return "the post-game";
    const ch = chapterByNumber(state.profile.chapter);
    return ch ? "Chapter " + ch.number + "" : "Chapter 1";
  }
  function contentScopeLabel() {
    const p = state.profile.content || "all";
    if (p === "base") return "Base Game";
    if (p === "expansion") return "Base Game + Expansion Pass";
    if (p === "switch2") return "Base Game + Switch 2 Edition";
    return "Base Game + Expansion Pass + Switch 2 Edition";
  }
  function contentAllowed(content) {
    const p = state.profile.content || "all";
    const c = content || "base";
    if (p === "all") return true;
    if (p === "base") return c === "base";
    if (p === "expansion") return c === "base" || c === "expansion";
    if (p === "switch2") return c === "base" || c === "switch2";
    return true;
  }
  function heroRank(h) {
    return maxRankFromText(h && h.unlockChapter) || 1;
  }
  function classRank(c) {
    if (c && c.heroId && MAIN_NAMES[c.heroId]) return 1;
    const h = c && (heroById(c.heroId) || D.heroes.find(function (x) {
      return x.classId === c.id;
    }));
    if (h) return heroRank(h);
    return maxRankFromText(c && c.unlock) || 1;
  }
  function questRank(q) {
    return maxRankFromText(q && q.chapter) || 1;
  }
  function questContent(q) {
    if (q && q.heroId) {
      const h = heroById(q.heroId);
      if (h) return h.content || "base";
    }
    return q && q.content || "base";
  }
  function monsterRank(m) {
    const map = SPOILER.regionRanks || {};
    return map[m && m.regionZh] || 1;
  }
  function heroAscensionRank(h) {
    let rank = maxRankFromText(h && h.ascensionHow);
    const q = D.quests.find(function (x) {
      return x.type === "ascension" && x.heroId === h.id;
    });
    if (q) rank = Math.max(rank, questRank(q));
    return rank;
  }
  function classAscensionRank(c) {
    let rank = maxRankFromText(c && c.ascension);
    const h = c && (heroById(c.heroId) || D.heroes.find(function (x) {
      return x.classId === c.id;
    }));
    if (h) rank = Math.max(rank, heroAscensionRank(h));
    return rank;
  }
  function recipeRank(r) {
    const map = SPOILER.collect && SPOILER.collect.recipeRanks || {};
    return map[r && r.id] || maxRankFromText(r && r.unlock) || 1;
  }
  function regionRank(name) {
    const map = SPOILER.regionRanks || {};
    return map[name] || 1;
  }
  function traversalRank(t) {
    return maxRankFromText(t && t.unlock) || 1;
  }
  function allowedHeroes() {
    return D.heroes.filter(function (h) {
      return contentAllowed(h.content || "base");
    });
  }
  function allowedClasses() {
    return D.classes.filter(function (c) {
      return contentAllowed(classContent(c));
    });
  }
  function maskLockedNames(text) {
    if (!guardOn()) return text;
    let out = String(text == null ? "" : text);
    const aliases = {
      melia: ["Melia", "Melia", "Melia"],
      alexandria: ["Alexandria", "Alexandria"],
      "riku-manana": ["Riku&Manana", "Riku", "Manana"]
    };
    const classAliases = {
      "lumen-knight": ["Lumen Knight (tentative translation)", "Lumen Knight"]
    };
    D.classes.forEach(function (c) {
      if (!isSpoilerLocked(classRank(c))) return;
      const names = classAliases[c.id] || [c.nameZh];
      names.forEach(function (name) {
        if (name && out.indexOf(name) !== -1) out = out.split(name).join("？？？");
      });
    });
    D.heroes.forEach(function (h) {
      if (!isSpoilerLocked(heroRank(h))) return;
      const names = aliases[h.id] || [h.nameZh];
      names.forEach(function (name) {
        if (name && out.indexOf(name) !== -1) out = out.split(name).join("？？？");
      });
    });
    return out;
  }
  function guardText(text) {
    return guardOn() ? maskLockedNames(text) : text;
  }
  function guardLines(lines) {
    return safeArray(lines).map(function (line) {
      if (guardOn() && maxRankFromText(line) > currentRank()) return "Notes involving later chapters are hidden.";
      return guardText(line);
    });
  }
  function lockedPanel(message, compact) {
    return `<div class="spoiler-lock ${compact ? "compact" : ""}">${icon("shield", 18)}<div><strong>Spoiler Guard On</strong><p>${esc(message)}</p></div></div>`;
  }
  function guardBanner(text) {
    if (!guardOn()) return "";
    return `<div class="callout teal spoiler-banner">${icon("shield", 16)}<span><strong>Spoiler Guard On</strong> · Current progress: ${esc(progressLabel())} · Showing content only up to your current progress; ${esc(text || "Can be closed from the top-right corner.")}</span></div>`;
  }
  function imageLocked(src) {
    return guardOn() && !state.profile.cleared && !ui.imageReveal[src];
  }
  function guardedImagePanel(src, alt, caption, className) {
    if (imageLocked(src)) {
      return `<div class="image-panel spoiler-image ${className || ""}">${lockedPanel("This quick reference includes Classes, Cooking, or Accessories from the whole game and may spoil later content.", true)}<button type="button" class="btn small" data-reveal-image="${esc(src)}">Show Full Quick Reference (Spoilers)</button></div>`;
    }
    return imagePanel(src, alt, caption, className);
  }

  /* ================= Router & shell ================= */
  const NAV = [{
    title: "Start",
    items: [{
      id: "home",
      label: "Guide Overview",
      icon: "home"
    }, {
      id: "start",
      label: "Getting Started",
      icon: "compass"
    }, {
      id: "combat",
      label: "Combat System",
      icon: "swords"
    }, {
      id: "ouroboros",
      label: "Ouroboros",
      icon: "ouroboros"
    }]
  }, {
    title: "Walkthrough",
    items: [{
      id: "story",
      label: "Seven Main Story Chapters",
      icon: "book"
    }, {
      id: "quests",
      label: "Quest List",
      icon: "list"
    }, {
      id: "dlc",
      label: "DLC & Versions",
      icon: "sparkles"
    }]
  }, {
    title: "Reference",
    items: [{
      id: "heroes",
      label: "Heroes & Ascension",
      icon: "users"
    }, {
      id: "classes",
      label: "Class Guide",
      icon: "layers"
    }, {
      id: "builds",
      label: "Builds",
      icon: "star"
    }, {
      id: "monsters",
      label: "Unique Monsters",
      icon: "skull"
    }, {
      id: "collect",
      label: "Gems & Collectibles",
      icon: "gem"
    }]
  }, {
    title: "Tools",
    items: [{
      id: "plan",
      label: "My Plan",
      icon: "check"
    }, {
      id: "sources",
      label: "Sources",
      icon: "link"
    }]
  }];
  const PAGE_TITLES = {
    home: "Guide Overview",
    start: "Getting Started",
    combat: "Combat System",
    ouroboros: "Ouroboros",
    story: "Seven Main Story Chapters",
    quests: "Quest List",
    dlc: "DLC & Versions",
    heroes: "Heroes & Ascension",
    classes: "Class Guide",
    builds: "Builds",
    monsters: "Unique Monsters",
    collect: "Gems & Collectibles",
    plan: "My Plan",
    sources: "Sources"
  };
  function renderNav() {
    const nav = document.getElementById("nav");
    if (!nav) return;
    nav.innerHTML = NAV.map(function (group) {
      return `<div class="nav-group"><div class="nav-group-title">${esc(group.title)}</div>${group.items.map(function (item) {
        return `<a class="nav-link" href="#/${item.id}" data-nav="${item.id}" ${current.page === item.id ? 'aria-current="page"' : ""}>${icon(item.icon, 17)}<span>${esc(item.label)}</span></a>`;
      }).join("")}</div>`;
    }).join("");
  }
  function setCrumb() {
    const el = document.getElementById("crumb");
    if (el) el.textContent = PAGE_TITLES[current.page] || "Guide Overview";
    document.title = "Xenoblade Chronicles 3 Guide · " + (PAGE_TITLES[current.page] || "Guide Overview");
  }
  function updateProfileLabel() {
    const el = document.getElementById("profile-label");
    if (el) el.textContent = progressLabel() + " · " + (state.profile.content === "all" ? "All" : contentLabel(state.profile.content));
    const badge = document.getElementById("edition-badge-label");
    if (badge) {
      const p = state.profile.content || "all";
      badge.textContent = p === "base" ? "Base Game Only" : p === "expansion" ? "Base Game + Expansion Pass" : p === "switch2" ? "Base Game + Switch 2" : "Base Game + Expansion Pass + Switch 2";
    }
  }
  function updateSpoilerUI() {
    const btn = document.getElementById("spoiler-toggle");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(guardOn()));
    const label = document.getElementById("spoiler-label");
    if (label) label.textContent = !guardOn() ? "Spoiler Guard Off" : state.profile.cleared ? "Spoiler Guard: Cleared" : "Spoiler Guard On";
    btn.title = !guardOn() ? "Spoiler Guard is off: showing all content." : "Spoiler Guard is on: content beyond your current progress is hidden.";
  }
  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = state.theme;
    saveState();
    try {
      if (window.AndroidGuide && window.AndroidGuide.setTheme) window.AndroidGuide.setTheme(state.theme === "light", false);
    } catch (e) {}
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.setAttribute("aria-label", state.theme === "light" ? "Switch to Dark Mode" : "Switch to day mode");
  }
  function closeNav() {
    document.body.classList.remove("nav-open");
    const shade = document.getElementById("nav-shade");
    if (shade) shade.hidden = true;
    const btn = document.getElementById("menu-button");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
  function openNav() {
    document.body.classList.add("nav-open");
    const shade = document.getElementById("nav-shade");
    if (shade) shade.hidden = false;
    const btn = document.getElementById("menu-button");
    if (btn) btn.setAttribute("aria-expanded", "true");
  }
  function parseRoute() {
    let raw = location.hash.replace(/^#\/?/, "");
    if (!raw) return {
      page: "home",
      detail: ""
    };
    const parts = raw.split("/");
    let page = parts[0] || "home";
    if (!PAGE_TITLES[page]) page = "home";
    let detail = "";
    try {
      detail = decodeURIComponent(parts.slice(1).join("/") || "");
    } catch (e) {
      detail = "";
    }
    return {
      page: page,
      detail: detail
    };
  }
  function navigate(page, detail) {
    const hash = "#/" + page + (detail ? "/" + encodeURIComponent(detail) : "");
    if (location.hash === hash) {
      render();
      return;
    }
    location.hash = hash;
  }
  function updateHistory(hash, replace) {
    if (location.protocol === "file:") return;
    try {
      if (replace) history.replaceState(null, "", hash);else history.pushState(null, "", hash);
    } catch (e) {}
  }
  function render(keepScroll) {
    const previousScroll = window.scrollY;
    current = parseRoute();
    renderNav();
    setCrumb();
    updateProfileLabel();
    updateSpoilerUI();
    closeNav();
    const main = document.getElementById("main");
    if (!main) return;
    const fn = PAGES[current.page] || PAGES.home;
    main.innerHTML = fn();
    updateProgressUI();
    if (current.detail) {
      if (current.page === "heroes") openHeroDialog(current.detail, false);else if (current.page === "classes") openClassDialog(current.detail, false);else if (current.page === "monsters") openMonsterDialog(current.detail, false);
    }
    if (keepScroll) window.scrollTo({
      top: previousScroll,
      behavior: "auto"
    });else window.scrollTo({
      top: 0,
      behavior: "auto"
    });
  }

  /* ================= Reusable HTML ================= */
  function pageHead(eyebrow, title, lead, actions) {
    return `<div class="page-head"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p class="lead">${esc(lead)}</p></div>${actions ? `<div class="btn-row">${actions}</div>` : ""}</div>`;
  }
  function bullets(items) {
    return `<ul class="check-list">${safeArray(items).map(function (x) {
      return `<li><span class="dot"></span><span>${esc(x)}</span></li>`;
    }).join("")}</ul>`;
  }
  function tags(items) {
    return `<div class="tag-row">${safeArray(items).map(function (x) {
      return `<span class="pill">${esc(x)}</span>`;
    }).join("")}</div>`;
  }
  function checkButton(key, label, size) {
    return `<button type="button" class="check-btn ${size || ""}" data-check="${esc(key)}" aria-pressed="${isChecked(key) ? "true" : "false"}" aria-label="${esc(label || "Mark as Complete")}" title="${esc(label || "Mark as Complete")}"></button>`;
  }
  function starButton(key, label) {
    return `<button type="button" class="star-btn" data-star="${esc(key)}" aria-pressed="${state.favorites[key] ? "true" : "false"}" aria-label="${esc(label || "Favorite")}" title="${esc(label || "Favorite")}">★</button>`;
  }
  function rolePill(role) {
    return `<span class="pill ${roleClass(role)}">${esc(roleLabel(role))}</span>`;
  }
  function linkCard(title, text, page, iconName) {
    return `<a class="card link-card" href="#/${page}"><div class="icon">${icon(iconName || "arrow", 20)}</div><h3>${esc(title)}</h3><p>${esc(text)}</p><span class="go">Open →</span></a>`;
  }
  function imagePanel(src, alt, caption, className) {
    return `<div class="image-panel ${className || ""}"><img src="${esc(src)}" alt="${esc(alt || "")}" loading="lazy" data-zoom="${esc(src)}" data-caption="${esc(caption || "")}"><div class="image-cap">${esc(caption || "")}</div></div>`;
  }

  /* ================= Home ================= */
  function renderHome() {
    const m = D.overview.meta || {};
    const allowedH = allowedHeroes();
    const allowedC = allowedClasses();
    const stats = safeArray(D.overview.stats).map(function (s) {
      if (s.label === "Hero") return Object.assign({}, s, {
        value: String(allowedH.length),
        sub: state.profile.content === "all" ? s.sub : "Current content version"
      });
      if (s.label === "Class") return Object.assign({}, s, {
        value: String(allowedC.length),
        sub: state.profile.content === "all" ? s.sub : "Current content version"
      });
      return s;
    });
    const editions = safeArray(D.overview.editions).filter(function (e) {
      return e.id === "base" || contentAllowed(e.id);
    });
    const routes = safeArray(D.overview.routes);
    const routeRanks = SPOILER.overview && SPOILER.overview.routeRanks || [];
    const features = safeArray(D.overview.features).filter(function (f) {
      if (f.page === "dlc") return contentAllowed("expansion") || contentAllowed("switch2");
      return true;
    });
    const tips = safeArray(D.overview.tips);
    const tipRanks = SPOILER.overview && SPOILER.overview.tipRanks || [];
    const visibleTips = tips.filter(function (t, i) {
      if (!contentAllowed("switch2") && /Shimmer/i.test(t)) return false;
      return !isSpoilerLocked(tipRanks[i] || maxRankFromText(t) || 1);
    });
    const hiddenTips = tips.length - visibleTips.length;
    const tagline = guardOn() || state.profile.content !== "all" ? "Browse the Main Story, Heroes, Classes, and collectibles based on your current progress and content version." : m.tagline || "From Chapter 1 to Chapter 7, from 6 protagonists to 22 Heroes and 28 Classes.";
    const scopeText = state.profile.content === "all" ? "This guide covers the Base Game, Expansion Pass, and the 2026 Switch 2 Edition, with all content available offline." : "This guide only shows the content version you've selected; all data is available offline.";
    const chips = ["7 Main Story Chapters", allowedH.length + " Heroes", allowedC.length + " Classes", "99 Unique Monsters"];
    if (contentAllowed("expansion") && contentAllowed("switch2")) chips.push("Expansion Pass + Switch 2");else if (contentAllowed("expansion")) chips.push("Expansion Pass");else if (contentAllowed("switch2")) chips.push("Switch 2");
    return `<div class="page">
      <section class="hero">
        <div class="hero-content">
          <div class="eyebrow">XENOBLADE CHRONICLES 3 · AIONIOS GUIDE</div>
          <h1>Xenoblade 3 <span>Guide</span></h1>
          <p>${esc(tagline)} ${esc(scopeText)}</p>
          <div class="hero-actions">
            <a class="btn primary" href="#/story">Start Main Story</a>
            <a class="btn ghost" href="#/heroes">View Heroes</a>
            <a class="btn ghost" href="#/builds">Builds</a>
            <a class="btn ghost" href="#/plan">My Plan</a>
          </div>
          <div class="hero-chips">
            ${chips.map(function (c) {
      return `<span class="hero-chip">${esc(c)}</span>`;
    }).join("")}
          </div>
          <div class="hero-note">${esc(contentScopeLabel())} · Data updated ${esc(m.updated || "2026-12-22")}</div>
        </div>
      </section>

      ${guardBanner("Can be closed from the top-right corner.")}

      <div class="stat-grid">
        ${stats.map(function (s) {
      return `<div class="stat-card"><div class="num">${esc(s.value)}</div><div class="label">${esc(s.label)}</div><div class="sub">${esc(s.sub)}</div></div>`;
    }).join("")}
      </div>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">YOUR PLAYTHROUGH</div><h2>Playthrough Progress</h2><p>Progress is saved only in this browser. Click “My Plan” in the top right to switch chapters, versions, and difficulty.</p></div><a class="btn small" href="#/plan">Open Plan</a></div>
        <div class="progress-grid">
          ${progressCard("story", "Main Story Chapters", "Chapters Completed", "var(--teal)")}
          ${progressCard("heroes", "Hero Recruitment", "Unlocked Heroes", "var(--amber)")}
          ${progressCard("classes", "Class Unlocks", "Unlocked Classes", "var(--violet)")}
          ${progressCard("monsters", "Unique Monsters", "Defeated Unique Monsters", "var(--red)")}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">EDITIONS</div><h2>Three Editions, One Guide</h2><p>Filter Heroes and Classes by the content you own to avoid DLC spoilers.</p></div></div>
        <div class="grid cols-3">
          ${editions.map(function (e) {
      const rank = e.id === "expansion" ? 8 : e.id === "switch2" ? 6 : 1;
      const locked = isSpoilerLocked(rank);
      const pillClass = e.color === "amber" ? "amber" : e.color === "violet" ? "violet" : "teal";
      if (locked) {
        const generic = e.id === "expansion" ? "Additional Expansion Pass content." : "Additional Switch 2 Edition content.";
        return `<div class="card spoiler-card"><span class="pill ${pillClass}">${esc(e.name)}</span><h3 style="margin-top:10px">${esc(e.date || "")}</h3><p>${esc(generic)}</p>${lockedPanel("Details for this edition will be shown from " + unlockAfterLabel(rank) + ".", true)}</div>`;
      }
      return `<div class="card"><span class="pill ${pillClass}">${esc(e.name)}</span><h3 style="margin-top:10px">${esc(e.date || "")}</h3><p>${esc(e.summary || "")}</p>${tags(e.items || [])}</div>`;
    }).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">ROUTE</div><h2>Recommended Route</h2><p>You can finish the game without full completion; completionists can clear content as they go by chapter.</p></div></div>
        <div class="route-list">
          ${routes.map(function (r, i) {
      const rank = routeRanks[i] || maxRankFromText(r.title) || 1;
      if (isSpoilerLocked(rank)) {
        return `<div class="route-card locked-card"><div class="route-kicker">STEP ${String(i + 1).padStart(2, "0")}</div><h3>The rest of the route is hidden</h3><p>Will be shown in ${esc(unlockAfterLabel(rank))}.</p><span class="go">🔒 Spoiler Guard On</span></div>`;
      }
      let routeText = r.text;
      if (!contentAllowed("switch2")) routeText = String(routeText || "").replace(/[^。.]*Shimmer[^。.]*[。.]?/g, "").trim();
      return `<div class="route-card"><div class="route-kicker">STEP ${String(i + 1).padStart(2, "0")}</div><h3>${esc(r.title)}</h3><div class="sub">${esc(r.subtitle)}</div><p>${esc(routeText)}</p>${tags(r.tags || [])}</div>`;
    }).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">WHAT'S INSIDE</div><h2>Guide Content</h2><p>From the Main Story to the endgame, from Heroes to Unique Monsters—jump to whatever you need.</p></div></div>
        <div class="feature-grid">
          ${features.map(function (f) {
      let title = guardText(f.title);
      let text = guardText(f.text);
      if (f.page === "heroes") title = allowedH.length + " Heroes";
      if (f.page === "classes") title = allowedC.length + " Classes";
      if (f.page === "dlc") {
        if (state.profile.content === "expansion") text = "Unlock steps for the Expansion Pass's additional Heroes, Challenge Battle mode, and standalone scenario.";else if (state.profile.content === "switch2") text = "Unlock steps for the new content in the Switch 2 Edition.";else if (guardOn()) text = "Additional content from the Expansion Pass and editions, shown according to your progress.";
      }
      return linkCard(title, text, f.page, f.icon);
    }).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">TIPS</div><h2>Read These ${visibleTips.length} Tips Before You Start</h2></div></div>
        <div class="card">${bullets(visibleTips.map(guardText))}</div>
        ${hiddenTips ? `<p class="muted small" style="margin-top:10px">${hiddenTips} more tips about later content are hidden.</p>` : ""}
      </section>
    </div>`;
  }

  /* ================= Start ================= */
  function renderStart() {
    const q = safeArray(D.overview.quickStart);
    const quickRanks = SPOILER.overview && SPOILER.overview.quickStartRanks || [];
    const visibleQ = q.filter(function (x, i) {
      return !isSpoilerLocked(quickRanks[i] || maxRankFromText(x.text) || 1);
    });
    const hiddenQ = q.length - visibleQ.length;
    const timeline = [{
      title: "Complete the Prologue and Chapter 1",
      text: "Follow the tutorials to learn auto-attacks, Arts, canceling, and Ouroboros. Save and level up at every rest spot."
    }, {
      title: "Chapter 2: Unlocking Systems",
      text: "Class change, Chain Attacks, Cooking, and Gems become available gradually. Cook “Field Soup” first to level up more efficiently."
    }, {
      title: "Chapter 3: Recruiting Heroes and Field Skills",
      text: "Recruit Valdi (Wall Climb), Teach (Quicksand), Zeon, Gray, and Alexandria first. The more Heroes you have, the more Class options you unlock."
    }, {
      title: "Chapter 4: Rope Slide and Colonies",
      text: "After Juniper joins, get the Rope Slide and go back to open up areas you couldn't reach before. Start clearing Colony Quests and Collectopedia Cards."
    }, {
      title: "Chapter 5: The City and the Sea Chart",
      text: "Accessories, side Quests, and more Heroes unlock after the City opens. Before entering Chapter 6, clear any Ascensions and Side Story Quests you can."
    }];
    const timelineRanks = SPOILER.overview && SPOILER.overview.timelineRanks || [];
    const visibleTimeline = timeline.filter(function (x, i) {
      return !isSpoilerLocked(timelineRanks[i] || 1);
    });
    const faqs = [{
      q: "Can I change the difficulty at any time?",
      a: "You can change the difficulty in Settings. Different difficulties affect the combat experience, but the routes and collectibles in this guide are unaffected."
    }, {
      q: "Can I still get things I missed?",
      a: "Most Quests, Unique Monsters, and collectibles can still be completed after clearing the game. The few time-limited or story-related items are flagged in their respective chapters, so clear them before finishing each chapter."
    }, {
      q: "Do I need to level up every Class?",
      a: "Not necessary. First level 6–8 main Classes and make sure you have 2 Attackers, 2 Defenders, and 2 Healers; level the rest only for their Master Arts and passive skills. Fill in the rest to Level 20 in the endgame."
    }, {
      q: "Do I have to do Hero Ascension?",
      a: "You must complete it to reach Level 20. The Ascension Quest also raises that Class's level cap to 20 and is central to endgame Builds."
    }, {
      q: "When should I play the DLC and Switch 2 new content?",
      a: "",
      content: "dlc"
    }];
    const faqRanks = SPOILER.start && SPOILER.start.faqRanks || [];
    const visibleFaqs = faqs.map(function (x, i) {
      return {
        q: x.q,
        a: x.a,
        rank: faqRanks[i] || 1,
        content: x.content || "base"
      };
    }).filter(function (x) {
      if (x.content === "dlc" && !contentAllowed("expansion") && !contentAllowed("switch2")) return false;
      return !isSpoilerLocked(x.rank);
    }).map(function (x) {
      if (x.content !== "dlc") return x;
      const parts = [];
      if (contentAllowed("expansion")) parts.push("Ino/Masha can be started earlier in Expansion Pass content; Future Redeemed is a standalone scenario, so it is recommended to finish the Base Game first.");
      if (contentAllowed("switch2")) parts.push("Shimmer becomes available after Chapter 6, once you complete the Heroes' Vault tutorial.");
      return {
        q: x.q,
        a: parts.join("；") + "。"
      };
    });
    return `<div class="page">
      ${pageHead("START HERE", "Getting Started", "First time in Aionios? Spend 5 minutes learning these basics and save yourself a lot of trouble.")}
      ${guardBanner("Can be closed from the top-right corner.")}
      <div class="callout teal"><strong>The most important thing: </strong>Main Menu → System → Training lets you review combat tutorials at any time. If something doesn't click, head to the training ground rather than forcing your way through the Main Story.</div>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">FIRST STEPS</div><h2>Getting Started</h2></div></div>
        <div class="feature-grid">
          ${visibleQ.map(function (x, i) {
      let qtext = guardText(x.text);
      if (!contentAllowed("switch2")) qtext = qtext.replace(/[^。.]*Shimmer[^。.]*[。.]?/g, "").trim();
      return `<div class="card"><div class="eyebrow">${String(i + 1).padStart(2, "0")}</div><h3 style="margin-top:6px">${esc(x.title)}</h3><p>${esc(qtext)}</p><a class="go" style="display:inline-block;margin-top:12px;color:var(--teal);font-size:12px" href="#/${esc(x.page)}">View →</a></div>`;
    }).join("")}
        </div>
        ${hiddenQ ? `<p class="muted small" style="margin-top:10px">${hiddenQ} more later steps are hidden.</p>` : ""}
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">FIRST 10 HOURS</div><h2>First 10 Hours Route</h2></div></div>
        <div class="card">
          <div class="timeline">
            ${visibleTimeline.map(function (x, i) {
      const num = String(timeline.indexOf(x) + 1).padStart(2, "0");
      return `<div class="timeline-item"><div class="timeline-num">${num}</div><div class="timeline-body"><h3>${esc(x.title)}</h3><p>${esc(guardText(x.text))}</p></div></div>`;
    }).join("")}
          </div>
        </div>
        ${visibleTimeline.length < timeline.length ? `<p class="muted small" style="margin-top:10px">The route for later Chapters is hidden.</p>` : ""}
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">SYSTEMS</div><h2>Systems You'll Encounter</h2></div></div>
        <div class="grid cols-3">
          <div class="card"><h3>Rest Spots</h3><p>Save, level up, cook, craft Gems, discuss intel, and adjust the time. Whenever you find new intel, return to a Rest Spot to discuss it—many side Quests start this way.</p></div>
          <div class="card"><h3>Colonies</h3><p>Colonies have shops, canteens, Quest boards, and Collectopaedia cards. Raising Colony affinity unlocks more exchanges and Quests.</p></div>
          <div class="card"><h3>Class</h3><p>Each Hero brings a Class. First level its inheritor to Level 10, then complete the Ascension Quest to raise the cap to Level 20.</p></div>
          <div class="card"><h3>Gems</h3><p>Crafted at Rest Spots and shared by the whole party; each character can equip up to 3. Swap them to match your Class—don't stick with one set forever.</p></div>
          <div class="card"><h3>Cooking</h3><p>Grants timed EXP, drop-rate, and gold bonuses. Eat before a boss fight; if you're short on ingredients, use Nopon Coins as a fallback.</p></div>
          <div class="card"><h3>Nopon Coins</h3><p>Silver and Gold Coins are used for exchanges, Cooking, and Gems. Early on, don't spend them all on Cooking—save them for exchanges and Gems first.</p></div>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">FAQ</div><h2>Frequently Asked Questions</h2></div></div>
        ${visibleFaqs.map(function (x) {
      return `<details class="accordion"><summary>${esc(x.q)}</summary><div class="accordion-body">${esc(x.a)}</div></details>`;
    }).join("")}
      </section>
    </div>`;
  }

  /* ================= Story ================= */
  function renderStory() {
    if (!D.chapters.length) return `<div class="page">${pageHead("STORY", "Seven Main Story Chapters", "Chapter data is being compiled.")}<div class="empty">No chapter data available.</div></div>`;
    let n = Number(ui.storyChapter) || Number(state.profile.chapter) || 1;
    if (guardOn() && n > currentRank()) n = currentRank();
    let ch = chapterByNumber(n) || D.chapters[0];
    const tabs = D.chapters.map(function (c) {
      const locked = isSpoilerLocked(c.number);
      return `<button type="button" class="chapter-tab" data-chapter="${c.number}" aria-selected="${c.number === ch.number}" ${locked ? 'disabled aria-disabled="true"' : ""}>Chapter ${c.number}${locked ? "" : " " + esc(c.titleZh)}</button>`;
    }).join("");
    const revealKey = "chapter:" + ch.id;
    const revealed = !guardOn() || !!state.profile.cleared || !!ui.storyReveal[revealKey];
    const cards = D.chapters.map(function (c) {
      if (isSpoilerLocked(c.number)) {
        return `<div class="card link-card locked-card" aria-disabled="true"><div class="eyebrow">CHAPTER ${String(c.number).padStart(2, "0")}</div><h3 style="margin-top:6px">Chapter ${c.number}</h3><p>The title and summary will be shown once you reach this chapter.</p><span class="go">🔒 Spoiler Guard On</span></div>`;
      }
      const cRevealed = !guardOn() || !!state.profile.cleared || !!ui.storyReveal["chapter:" + c.id] || c.number < currentRank();
      const snippet = cRevealed ? `${esc(String(c.summary || "").slice(0, 92))}…` : "This Chapter's summary is collapsed. Select Show to view it.";
      return `<button type="button" class="card link-card" data-chapter="${c.number}" style="text-align:left;cursor:pointer;border:1px solid var(--line)"><div class="eyebrow">CHAPTER ${String(c.number).padStart(2, "0")}</div><h3 style="margin-top:6px">${esc(c.titleZh)}</h3><p>${snippet}</p><span class="go">${isChecked("chapter:" + c.id) ? "✓ Completed" : "View Chapter →"}</span></button>`;
    }).join("");
    const lead = guardOn() ? state.profile.cleared ? "Cleared: all chapters are viewable." : "Spoiler Guard is on: showing only up to " + progressLabel() + ". Later chapters are locked; the current chapter's story summary and guide are collapsed by default and appear only when clicked." : "Each chapter's objectives, BOSS, unlocks, and pitfalls. Select a chapter to view its content.";
    return `<div class="page">
      ${pageHead("MAIN STORY", "Seven Main Story Chapters", lead)}
      ${guardBanner("Later Chapters won't appear in the selection list.")}
      <div class="chapter-tabs" role="tablist">${tabs}</div>
      <section class="chapter-hero">
        <div class="eyebrow">CHAPTER ${String(ch.number).padStart(2, "0")} · ${esc(ch.titleEn || "")}</div>
        <h2>Chapter ${ch.number} · ${esc(ch.titleZh)}</h2>
        ${revealed ? `<p class="summary">${esc(ch.summary)}</p>` : `<div class="spoiler-lock">${icon("shield", 18)}<div><strong>Chapter Content Hidden</strong><p>The story summary, bosses, unlocks, and pitfall tips may contain spoilers for this chapter. Reveal them only after you confirm.</p><button type="button" class="btn small primary" data-reveal-story="${esc(ch.id)}">Show This Chapter's Story & Walkthrough (Spoilers)</button></div></div>`}
        <div class="chapter-meta">
          <span class="pill teal">${esc(ch.titleEn || "")}</span>
          ${ch.sourcePages ? `<span class="pill">Source Page ${esc(ch.sourcePages.join(" / "))}</span>` : ""}
          <span class="check-row">${checkButton("chapter:" + ch.id, "Mark Chapter Complete", "sm")}<label>Mark Chapter Complete</label></span>
          ${guardOn() && revealed && !state.profile.cleared ? `<button type="button" class="btn small" data-hide-story="${esc(ch.id)}">Hide Chapter Spoilers</button>` : ""}
        </div>
      </section>
      ${revealed ? `<div class="chapter-grid">
        <div class="panel"><h3>Chapter Goals</h3>${bullets(ch.objectives || [])}</div>
        <div>
          <div class="panel"><h3>Main Bosses</h3>${safeArray(ch.bosses).length ? safeArray(ch.bosses).map(function (b) {
      return `<div class="boss-item"><strong>${esc(b.nameZh || b.name || "")}</strong><p>${esc(b.note || "")}</p></div>`;
    }).join("") : `<p class="muted">No additional boss records for this Chapter.</p>`}</div>
          <div class="panel" style="margin-top:14px"><h3>Chapter Unlocks</h3>${safeArray(ch.unlocks).length ? bullets(ch.unlocks) : `<p class="muted">Subject to actual Main Story unlocks.</p>`}</div>
          <div class="panel" style="margin-top:14px"><h3>Pitfall Tips</h3>${bullets(ch.tips || [])}</div>
        </div>
      </div>` : ""}
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">ALL CHAPTERS</div><h2>All Chapters at a Glance</h2></div></div>
        <div class="route-list">${cards}</div>
      </section>
      <div class="callout teal" style="margin-top:22px"><strong>Tip:</strong> This chapter is a walkthrough summary. For specific treasure chests, side Quest branches, and collection routes, use it together with the Quest List, Gems & Collectibles, and Unique Monsters pages.</div>
    </div>`;
  }

  /* ================= Heroes ================= */
  function filteredHeroes() {
    const q = ui.heroSearch.trim().toLowerCase();
    return D.heroes.filter(function (h) {
      if (!contentAllowed(h.content || "base")) return false;
      if (ui.heroRole !== "all" && String(h.role).toLowerCase() !== ui.heroRole) return false;
      if (ui.heroContent !== "all" && (h.content || "base") !== ui.heroContent) return false;
      const locked = isSpoilerLocked(heroRank(h));
      if (q) {
        if (locked) return false;
        const hay = [h.nameZh, h.nameEn, h.classZh, h.classEn, h.unlockQuestZh, h.unlockQuestEn, h.notes].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }
  function renderHeroes() {
    const list = filteredHeroes();
    const total = allowedHeroes().length;
    const lead = guardOn() ? "Spoiler Guard is on: showing only up to " + progressLabel() + ". Heroes from chapters you haven't reached are shown as locked cards; their names and portraits won't appear early." : "Total: " + total + " Heroes (by current content version). Click a card to view recruitment, Ascension, and inheritors.";
    return `<div class="page">
      ${pageHead("HEROES", "Heroes & Ascension", lead, `<a class="btn small" href="#/builds">View Builds</a>`)}
      ${guardBanner("Later Heroes will not appear in search results.")}
      <div class="filter-bar">
        <span class="filter-label">Role</span>
        ${["all", "attacker", "defender", "healer", "any"].map(function (r) {
      return `<button type="button" class="filter-chip" data-hero-role="${r}" aria-pressed="${ui.heroRole === r}">${r === "all" ? "All" : roleLabel(r)}</button>`;
    }).join("")}
        <span class="filter-label" style="margin-left:8px">Version</span>
        ${["all", "base", "expansion", "switch2"].map(function (c) {
      return `<button type="button" class="filter-chip" data-hero-content="${c}" aria-pressed="${ui.heroContent === c}">${c === "all" ? "All" : contentLabel(c)}</button>`;
    }).join("")}
        <label class="filter-search">${icon("search", 16)}<input id="hero-search" type="search" placeholder="Search Heroes / Classes / Quests" value="${esc(ui.heroSearch)}"></label>
        <span class="result-count">${list.length} / ${total} Heroes</span>
      </div>
      <div class="hero-grid">
        ${list.length ? list.map(function (h) {
      const key = "hero:" + h.id;
      if (isSpoilerLocked(heroRank(h))) {
        return `<article class="hero-card locked-card">
              <div class="locked-icon">${icon("shield", 30)}</div>
              <div class="hero-body">
                <div class="hero-name"><strong>Locked Hero</strong></div>
                <div class="hero-class">Shown ${esc(unlockAfterLabel(heroRank(h)))}</div>
                <div class="card-tags"><div class="tag-row"><span class="pill">Spoiler Guard On</span></div></div>
              </div>
            </article>`;
      }
      return `<article class="hero-card">
            ${h.content && h.content !== "base" ? `<span class="content-flag">${contentPill(h.content)}</span>` : ""}
            <button type="button" class="star-btn" data-star="${esc(key)}" aria-pressed="${state.favorites[key] ? "true" : "false"}" aria-label="Favorite ${esc(h.nameZh)}" title="Favorite">★</button>
            <button type="button" class="check-btn check-overlay" data-check="${esc("hero:" + h.id + ":unlocked")}" aria-pressed="${isChecked("hero:" + h.id + ":unlocked") ? "true" : "false"}" aria-label="Mark ${esc(h.nameZh)} as recruited" title="Recruited"></button>
            <button type="button" class="portrait" data-open-hero="${esc(h.id)}" aria-label="View ${esc(h.nameZh)}" style="display:block;width:100%;border:0;padding:0;background:none;text-align:left">
              <img src="${esc(heroImage(h))}" alt="${esc(h.nameZh)}" loading="lazy">
            </button>
            <div class="hero-body">
              <div class="hero-name"><strong>${esc(h.nameZh)}</strong><small>${esc(h.nameEn && h.nameEn !== h.nameZh ? h.nameEn : "")}</small></div>
              <div class="hero-class">${esc(joinUnique(h.classZh || classById(h.classId)?.nameZh || "", h.classEn || classById(h.classId)?.nameEn || "", " · "))}</div>
              <div class="card-tags"><div class="tag-row">${rolePill(h.role)}<span class="pill">${esc(h.unlockChapter || "Any Chapter")}</span></div></div>
            </div>
          </article>`;
    }).join("") : `<div class="empty" style="grid-column:1/-1">No Heroes match your filters. Try clearing the search or switching the version filter.</div>`}
      </div>
      <div class="callout" style="margin-top:22px"><strong>About Ascension:</strong> To raise a Hero's Class level cap from Level 10 to Level 20, you must complete the corresponding Ascension Quest. Some Ascension Quests require the Inheritor to first raise that Class to Level 10 and meet Colony Quest prerequisites.</div>
    </div>`;
  }
  function openHeroDialog(id, push) {
    const h = heroById(id);
    if (!h) {
      toast("Hero not found.");
      return;
    }
    if (isSpoilerLocked(heroRank(h))) {
      const rank = heroRank(h);
      const lockedHtml = `<div class="detail-body" style="margin-top:0">
        <div class="eyebrow">HERO</div>
        <h2 id="detail-title">Locked Hero</h2>
        ${lockedPanel("This Hero will be shown from " + unlockAfterLabel(rank) + ". When Spoiler Guard is on, names, portraits, and recruitment info are hidden.")}
      </div>`;
      showDialog(lockedHtml, "detail");
      if (push !== false) {
        updateHistory("#/heroes", true);
        current.detail = "";
      }
      return;
    }
    const c = classById(h.classId);
    const key = "hero:" + h.id;
    const ascRank = heroAscensionRank(h);
    const ascLocked = isSpoilerLocked(ascRank);
    const html = `<div class="detail-hero">
      <img src="${esc(heroImage(h))}" alt="${esc(h.nameZh)}">
      <div>
        <div class="eyebrow">${esc(h.nameEn && h.nameEn !== h.nameZh ? h.nameEn : "")}</div>
        <h2 id="detail-title">${esc(h.nameZh)}</h2>
        <div class="tag-row" style="margin:8px 0">${rolePill(h.role)} ${contentPill(h.content || "base")} ${h.unlockChapter ? `<span class="pill">${esc(h.unlockChapter)}</span>` : ""}</div>
        <p class="muted">${esc(h.notes || "")}</p>
        <div class="detail-checks">
          <span class="check-row">${checkButton(key + ":unlocked", "Recruited")}<label>Recruited</label></span>
          <span class="check-row">${checkButton(key + ":ascended", "Ascended")}<label>Ascended</label></span>
          <span class="check-row">${checkButton(key + ":rank20", "Class 20")}<label>Class 20</label></span>
          ${starButton(key, "Favorite Hero")}
        </div>
      </div>
    </div>
    <div class="detail-body">
      <h3>Class</h3>
      <div class="detail-grid">
        <div class="kv"><div class="k">Class</div><div class="v">${esc(joinUnique(h.classZh || c?.nameZh || "", h.classEn || c?.nameEn || "", " / "))}</div></div>
        <div class="kv"><div class="k">Role</div><div class="v">${esc(roleLabel(h.role))}</div></div>
        <div class="kv"><div class="k">Inheritor</div><div class="v">${esc(h.inheritor || "Any")}</div></div>
        <div class="kv"><div class="k">Content Version</div><div class="v">${esc(contentLabel(h.content || "base"))}</div></div>
      </div>
      <h3>Recruitment</h3>
      <div class="kv"><div class="k">Quest</div><div class="v">${esc(h.unlockQuestZh || "Main Story / Side Quest unlock")}${h.unlockQuestEn ? ` · ${esc(h.unlockQuestEn)}` : ""}</div></div>
      <p style="margin-top:8px">${esc(h.unlockHow || "Just follow the Quest guidance to complete it.")}</p>
      <h3>Ascension</h3>
      ${ascLocked ? lockedPanel("Ascension quests and conditions will be shown in " + unlockAfterLabel(ascRank) + ".") : `<div class="kv"><div class="k">Ascension Quest</div><div class="v">${esc(h.ascensionQuestZh || "To verify")}${h.ascensionQuestEn ? ` · ${esc(h.ascensionQuestEn)}` : ""}</div></div>
           <p style="margin-top:8px">${esc(h.ascensionHow || "Completing the corresponding Ascension Quest raises the level cap for that Hero and Class to 20.")}</p>`}
      ${c ? `<h3>Class Tips</h3><p>${esc(c.notes || "")}</p>` : ""}
      <div class="btn-row" style="margin-top:18px">${c ? `<button type="button" class="btn small" data-open-class="${esc(c.id)}">View Class Details</button>` : ""}<a class="btn small" href="#/classes">Class Guide</a><a class="btn small" href="#/builds">Builds</a></div>
    </div>`;
    showDialog(html, "detail");
    if (push !== false) {
      updateHistory("#/heroes/" + encodeURIComponent(h.id), false);
      current.detail = h.id;
    }
  }

  /* ================= Classes ================= */
  function filteredClasses() {
    const q = ui.classSearch.trim().toLowerCase();
    return D.classes.filter(function (c) {
      if (!contentAllowed(classContent(c))) return false;
      if (ui.classRole !== "all" && String(c.role).toLowerCase() !== ui.classRole) return false;
      const locked = isSpoilerLocked(classRank(c));
      if (q) {
        if (locked) return false;
        const hay = [c.nameZh, c.nameEn, classOwner(c), c.unlock, c.ascension, c.notes].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }
  function renderClasses() {
    const list = filteredClasses();
    const total = allowedClasses().length;
    const lead = guardOn() ? "Spoiler Guard is on: showing only up to " + progressLabel() + ". Classes from chapters you haven't reached are shown as locked cards; their names and descriptions won't appear early." : "Total: " + total + " Classes (by current content version). View roles, unlocks, Ascension, and core Arts.";
    return `<div class="page">
      ${pageHead("CLASSES", "Class Guide", lead, `<a class="btn small" href="#/builds">Class Mastery Recommendations</a>`)}
      ${guardBanner("Later Classes won't appear in search results.")}
      <div class="filter-bar">
        <span class="filter-label">Role</span>
        ${["all", "attacker", "defender", "healer", "any"].map(function (r) {
      return `<button type="button" class="filter-chip" data-class-role="${r}" aria-pressed="${ui.classRole === r}">${r === "all" ? "All" : roleLabel(r)}</button>`;
    }).join("")}
        <label class="filter-search">${icon("search", 16)}<input id="class-search" type="search" placeholder="Search Classes / Heroes" value="${esc(ui.classSearch)}"></label>
        <span class="result-count">${list.length} / ${total} Classes</span>
      </div>
      <div class="class-grid">
        ${list.length ? list.map(function (c) {
      const key = "class:" + c.id;
      if (isSpoilerLocked(classRank(c))) {
        return `<article class="class-card locked-card">
              <div class="class-top"><div><h3>Locked Class</h3><div class="class-en">???</div></div></div>
              <div class="tag-row" style="margin-top:8px"><span class="pill">Spoiler Guard On</span></div>
              <p class="class-desc">Shown from ${esc(unlockAfterLabel(classRank(c)))}.</p>
            </article>`;
      }
      return `<article class="class-card">
            <div class="class-top"><div><h3>${esc(c.nameZh)}</h3><div class="class-en">${esc(c.nameEn && c.nameEn !== c.nameZh ? c.nameEn : "")}</div></div><button type="button" class="star-btn" data-star="${esc(key)}" aria-pressed="${state.favorites[key] ? "true" : "false"}" aria-label="Favorite ${esc(c.nameZh)}" title="Favorite">★</button></div>
            <div class="tag-row" style="margin-top:8px">${rolePill(c.role)}${classContent(c) !== "base" ? contentPill(classContent(c)) : ""}</div>
            <p class="class-desc">${esc(c.notes || "")}</p>
            <div class="class-owner">${esc(classOwnerLine(c) || "Starting Class")}</div>
            <div class="tag-row">${safeArray(c.keySkills).slice(0, 2).map(function (s) {
        return `<span class="pill">${esc(s)}</span>`;
      }).join("")}</div>
            <div style="margin-top:12px" class="check-row">${checkButton(key + ":unlocked", "Unlocked", "sm")}<label>Unlocked</label>${checkButton(key + ":rank20", "Level 20", "sm")}<label>Level 20</label></div>
          </article>`;
    }).join("") : `<div class="empty" style="grid-column:1/-1">No Classes match your filters.</div>`}
      </div>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">QUICK REFERENCE</div><h2>Class Quick Reference</h2><p>Quick reference for Arts, Master Arts, and Talent Arts names; click an image to enlarge it.</p></div></div>
        ${guardedImagePanel("assets/tables/class-arts.jpg", "Class Arts Quick Reference", "Class Arts / Master Arts / Talent Arts Quick Reference (Source: Gamersky)")}
        ${guardedImagePanel("assets/tables/class-passives.jpg", "Class Passive Skills Quick Reference", "Class Skills / Master Skills / Overview (Source: Gamersky)")}
      </section>
    </div>`;
  }
  function openClassDialog(id, push) {
    const c = classById(id);
    if (!c) {
      toast("Class not found.");
      return;
    }
    if (isSpoilerLocked(classRank(c))) {
      const rank = classRank(c);
      const lockedHtml = `<div class="detail-body" style="margin-top:0">
        <div class="eyebrow">CLASS</div>
        <h2 id="detail-title">Locked Class</h2>
        ${lockedPanel("This Class will be shown " + unlockAfterLabel(rank) + ". When Spoiler Guard is on, names, associated Heroes, and skills are hidden.")}
      </div>`;
      showDialog(lockedHtml, "detail");
      if (push !== false) {
        updateHistory("#/classes", true);
        current.detail = "";
      }
      return;
    }
    const key = "class:" + c.id;
    const owner = classOwner(c);
    const ascRank = classAscensionRank(c);
    const ascLocked = isSpoilerLocked(ascRank);
    const html = `<div class="detail-hero">
      <div style="width:220px;height:220px;border-radius:16px;border:1px solid var(--line);background:radial-gradient(circle at 35% 30%, rgba(82,224,203,.18), transparent 55%), var(--bg-elev-2);display:grid;place-items:center;color:var(--teal);font-family:var(--font-display);font-size:64px;font-weight:700">${esc((c.nameZh || "?").slice(0, 1))}</div>
      <div>
        <div class="eyebrow">${esc(c.nameEn && c.nameEn !== c.nameZh ? c.nameEn : "")}</div>
        <h2 id="detail-title">${esc(c.nameZh)}</h2>
        <div class="tag-row" style="margin:8px 0">${rolePill(c.role)} ${classContent(c) !== "base" ? contentPill(classContent(c)) : ""}</div>
        <p class="muted">${esc(c.notes || "")}</p>
        <div class="detail-checks">
          <span class="check-row">${checkButton(key + ":unlocked", "Unlocked")}<label>Unlocked</label></span>
          <span class="check-row">${checkButton(key + ":rank20", "Level 20")}<label>Level 20</label></span>
          ${starButton(key, "Favorite Class")}
        </div>
      </div>
    </div>
    <div class="detail-body">
      <h3>Basic Info</h3>
      <div class="detail-grid">
        <div class="kv"><div class="k">Hero</div><div class="v">${esc(owner || "Starting Class")}</div></div>
        <div class="kv"><div class="k">Role</div><div class="v">${esc(roleLabel(c.role))}</div></div>
        <div class="kv"><div class="k">Unlock</div><div class="v">${esc(c.unlock || "Starter")}</div></div>
        <div class="kv"><div class="k">Ascension / Level 20</div><div class="v">${ascLocked ? "Spoiler Guard on: available in " + esc(unlockAfterLabel(ascRank)) + "." : esc(c.ascension || "To verify")}</div></div>
      </div>
      <h3>Core Passives / Master Skills</h3>
      ${safeArray(c.keySkills).length ? bullets(c.keySkills) : `<p class="muted">No data compiled yet.</p>`}
      <h3>Signature Arts</h3>
      ${safeArray(c.keyArts).length ? bullets(c.keyArts) : `<p class="muted">No data compiled yet.</p>`}
      <div class="callout teal" style="margin-top:16px"><strong>Build Tips: </strong>First level the inheritor to Level 10, then complete the Ascension Quest. Swap Gems to match your current Class; when you need Arts from a secondary Class, prioritize Classes that cover your party's weaknesses.</div>
      <div class="btn-row" style="margin-top:12px"><a class="btn small" href="#/builds">View Builds</a></div>
    </div>`;
    showDialog(html, "detail");
    if (push !== false) {
      updateHistory("#/classes/" + encodeURIComponent(c.id), false);
      current.detail = c.id;
    }
  }

  /* ================= Builds ================= */
  function gemById(id) {
    return safeArray(D.collect.gems).find(function (g) {
      return g.id === id;
    });
  }
  function gemPill(id) {
    const g = gemById(id);
    return g ? `<span class="pill teal" title="${esc(g.effect)}">${esc(g.nameZh)}</span>` : `<span class="pill">${esc(id)}</span>`;
  }
  function gemPills(ids) {
    return safeArray(ids).map(gemPill).join("");
  }
  function buildAccessory(name) {
    return safeArray(D.builds.accessories).find(function (a) {
      return a.name === name;
    });
  }
  function accessoryPill(name) {
    const a = buildAccessory(name);
    return `<span class="pill" title="${esc(a ? a.effect : "")}">${esc(name)}</span>`;
  }
  function accessoryPills(names) {
    return safeArray(names).map(accessoryPill).join("");
  }
  function buildList(items) {
    return `<ul class="build-list">${safeArray(items).map(function (x) {
      return `<li>${esc(guardText(x))}</li>`;
    }).join("")}</ul>`;
  }
  function buildClassPill(id) {
    const c = classById(id);
    if (!c || !contentAllowed(classContent(c)) || isSpoilerLocked(classRank(c))) return "";
    return `<span class="pill teal">${esc(c.nameZh)}</span>`;
  }
  function buildGemBlock(ids) {
    return `<div><h4>Gems</h4><div class="tag-row">${gemPills(ids)}</div></div>`;
  }
  function buildAccessoryBlock(names) {
    return `<div><h4>Accessories</h4><div class="tag-row">${accessoryPills(names)}</div></div>`;
  }
  function buildListBlock(title, items) {
    return `<div><h4>${esc(title)}</h4>${buildList(items)}</div>`;
  }
  function buildTextBlock(text) {
    return `<p class="build-text">${esc(guardText(text || ""))}</p>`;
  }
  function renderMainBuildCard(entry) {
    const starter = classById(entry.starterClassId);
    const best = classById(entry.bestClassId);
    const starterLocked = !starter || !contentAllowed(classContent(starter)) || isSpoilerLocked(classRank(starter));
    const bestLocked = !best || !contentAllowed(classContent(best)) || isSpoilerLocked(classRank(best));
    const sb = entry.starterBuild || {};
    const bb = entry.bestBuild || {};
    const altClasses = safeArray(entry.altClassIds).map(classById).filter(function (c) {
      return c && contentAllowed(classContent(c)) && !isSpoilerLocked(classRank(c));
    });
    const altHtml = altClasses.length ? `<div class="tag-row" style="margin-top:8px"><span class="muted small">Alternatives:</span>${altClasses.map(function (c) {
      return `<span class="pill teal">${esc(c.nameZh)}</span>`;
    }).join("")}</div>` : "";
    const starterBlock = starter && !starterLocked ? `<div class="build-section">
        <h4>Early-Game Builds · ${esc(starter.nameZh)}</h4>
        <div class="build-grid">
          ${buildGemBlock(sb.gems)}
          ${buildAccessoryBlock(sb.accessories)}
          ${buildListBlock("Priority Arts", sb.arts)}
          ${buildListBlock("Priority Skills", sb.skills)}
        </div>
        ${buildTextBlock(sb.playstyle)}
        ${buildTextBlock(sb.team)}
      </div>` : `<div class="build-section">${lockedPanel("The starter Class is not yet unlocked or owned.", true)}</div>`;
    const bestBlock = !best ? `<div class="build-section"><div class="empty">Finalized Build data is being compiled.</div></div>` : bestLocked ? `<div class="build-section"><h4>Final Build Recommendations</h4>${lockedPanel("Finalized Classes and Builds will be shown " + unlockAfterLabel(classRank(best)) + ".", true)}</div>` : `<div class="build-section">
        <h4>Final Build · ${esc(best.nameZh)}</h4>
        <div class="tag-row">${rolePill(best.role)}</div>
        ${entry.bestReason ? `<p class="build-text">${esc(guardText(entry.bestReason))}</p>` : ""}
        <div class="build-grid" style="margin-top:10px">
          ${buildGemBlock(bb.gems)}
          ${buildAccessoryBlock(bb.accessories)}
          ${buildListBlock("Recommended Master Arts", bb.masterArts)}
          ${buildListBlock("Recommended Master Arts", bb.masterSkills)}
        </div>
        ${buildTextBlock(bb.playstyle)}
        ${buildTextBlock(bb.team)}
        ${altHtml}
      </div>`;
    return `<article class="build-card main-build">
      <div class="build-head">
        <div><div class="eyebrow">MAIN CHARACTER</div><h3>${esc(entry.nameZh)}</h3><div class="build-sub">${starter ? esc(starter.nameZh) + " · " : ""}${starter ? rolePill(starter.role) : ""}</div></div>
        <span class="pill">${guardOn() ? "Current Progress" : "All Content"}</span>
      </div>
      ${starterBlock}
      ${bestBlock}
      <div class="btn-row" style="margin-top:12px">
        ${starter && !starterLocked ? `<button type="button" class="btn small" data-open-class="${esc(starter.id)}">Early-Game Class Details</button>` : ""}
        ${best && !bestLocked ? `<button type="button" class="btn small" data-open-class="${esc(best.id)}">Finalized Class Details</button>` : ""}
      </div>
    </article>`;
  }
  function renderBuildsMain() {
    const list = safeArray(D.builds.mainCharacters);
    if (!list.length) return `<div class="empty">Build data is being compiled.</div>`;
    return `<div class="build-hero-grid">${list.map(renderMainBuildCard).join("")}</div>`;
  }
  function renderBuildHeroes() {
    const map = {};
    safeArray(D.builds.heroes).forEach(function (x) {
      map[x.id] = x;
    });
    const q = ui.buildHeroSearch.trim().toLowerCase();
    const list = D.heroes.filter(function (h) {
      if (!contentAllowed(h.content || "base")) return false;
      if (ui.buildHeroRole !== "all" && String(h.role).toLowerCase() !== ui.buildHeroRole) return false;
      const locked = isSpoilerLocked(heroRank(h));
      if (q) {
        if (locked) return false;
        const bd = map[h.id] || {};
        const hay = [h.nameZh, h.nameEn, h.classZh, h.classEn, bd.playstyle, bd.team, safeArray(bd.arts).join(" "), safeArray(bd.skills).join(" ")].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    const total = allowedHeroes().length;
    const hidden = D.heroes.filter(function (h) {
      return contentAllowed(h.content || "base") && isSpoilerLocked(heroRank(h));
    }).length;
    return `<div class="filter-bar">
        <span class="filter-label">Role</span>
        ${["all", "attacker", "defender", "healer", "any"].map(function (r) {
      return `<button type="button" class="filter-chip" data-build-hero-role="${r}" aria-pressed="${ui.buildHeroRole === r}">${r === "all" ? "All" : roleLabel(r)}</button>`;
    }).join("")}
        <label class="filter-search">${icon("search", 16)}<input id="build-hero-search" type="search" placeholder="Search characters / Classes / playstyles" value="${esc(ui.buildHeroSearch)}"></label>
        <span class="result-count">${list.length} / ${total} characters</span>
      </div>
      <p class="muted small" style="margin-top:10px">Accessories are listed by name only; see “Accessory Quick Reference” for their effects, and “Gems & Collectibles” for Gem effects. Click “Character Details” to view recruitment and Ascension.</p>
      <div class="build-hero-grid" style="margin-top:14px">
        ${list.length ? list.map(function (h) {
      if (isSpoilerLocked(heroRank(h))) {
        return `<article class="build-card hero-build locked-card"><div class="build-head"><div><h3>Locked Character</h3><div class="build-sub">Shown ${esc(unlockAfterLabel(heroRank(h)))}</div></div></div></article>`;
      }
      const bd = map[h.id] || {};
      const c = classById(h.classId);
      return `<article class="build-card hero-build">
            <div class="build-head">
              <div><div class="eyebrow">${esc(contentLabel(h.content || "base"))}</div><h3>${esc(h.nameZh)}</h3><div class="build-sub">${esc(h.classZh || c?.nameZh || "")} · ${rolePill(h.role)} · ${esc(h.unlockChapter || "")}</div></div>
              <button type="button" class="btn small" data-open-hero="${esc(h.id)}">Character Details</button>
            </div>
            <div class="build-grid" style="margin-top:12px">
              ${buildGemBlock(bd.gems)}
              ${buildAccessoryBlock(bd.accessories)}
              ${buildListBlock("Priority Arts", bd.arts)}
              ${buildListBlock("Priority Skills", bd.skills)}
            </div>
            ${buildTextBlock(bd.playstyle)}
            ${buildTextBlock(bd.team)}
            ${c ? `<div class="btn-row" style="margin-top:10px"><button type="button" class="btn small" data-open-class="${esc(c.id)}">Class Details</button></div>` : ""}
          </article>`;
    }).join("") : `<div class="empty" style="grid-column:1/-1">No Builds match your filters. Try clearing the search or switching roles.</div>`}
      </div>
      ${hidden ? `<p class="muted small" style="margin-top:10px">${hidden} more characters are hidden by Spoiler Guard.</p>` : ""}`;
  }
  function renderBuildClasses() {
    const map = {};
    safeArray(D.builds.classes).forEach(function (x) {
      map[x.id] = x;
    });
    const list = allowedClasses().filter(function (c) {
      if (isSpoilerLocked(classRank(c))) return false;
      if (ui.buildClassRole !== "all" && String(c.role).toLowerCase() !== ui.buildClassRole) return false;
      return true;
    });
    const hidden = D.classes.filter(function (c) {
      return contentAllowed(classContent(c)) && isSpoilerLocked(classRank(c));
    }).length;
    return `<div class="filter-bar">
        <span class="filter-label">Role</span>
        ${["all", "attacker", "defender", "healer", "any"].map(function (r) {
      return `<button type="button" class="filter-chip" data-build-class-role="${r}" aria-pressed="${ui.buildClassRole === r}">${r === "all" ? "All" : roleLabel(r)}</button>`;
    }).join("")}
        <span class="result-count">${list.length} results</span>
      </div>
      <div class="callout" style="margin-top:14px"><strong>How to read this:</strong> “Inheritable Arts” are Master Arts that can be used by other Classes once this Class reaches Rank 1/10; “Inheritable Skills” are Master Skills unlocked at Rank 5/10. Values are subject to the in-game version; recommendations for DLC Classes are pending verification.</div>
      <div class="table-wrap" style="margin-top:14px">
        <table>
          <thead><tr><th>Class</th><th style="width:76px">Role</th><th>Inheritable Arts</th><th>Inheritable Skills</th><th>How to Use</th><th style="width:64px">Actions</th></tr></thead>
          <tbody>
            ${list.length ? list.map(function (c) {
      const bd = map[c.id] || {};
      const arts = safeArray(bd.masterArts).length ? `<div class="tag-row">${bd.masterArts.map(function (x) {
        return `<span class="pill">${esc(x)}</span>`;
      }).join("")}</div>` : `<span class="muted small">To verify</span>`;
      const skills = safeArray(bd.masterSkills).length ? `<div class="tag-row">${bd.masterSkills.map(function (x) {
        return `<span class="pill">${esc(x)}</span>`;
      }).join("")}</div>` : `<span class="muted small">To verify</span>`;
      return `<tr>
              <td><strong>${esc(c.nameZh)}</strong><div class="muted small">${esc(c.nameEn && c.nameEn !== c.nameZh ? c.nameEn : "")}</div></td>
                <td>${rolePill(c.role)}</td>
                <td>${arts}</td>
                <td>${skills}</td>
                <td>${esc(guardText(bd.use || c.notes || ""))}</td>
                <td><button type="button" class="btn small" data-open-class="${esc(c.id)}">Details</button></td>
              </tr>`;
    }).join("") : `<tr><td colspan="6"><div class="empty" style="border:0">No Classes match your filters.</div></td></tr>`}
          </tbody>
        </table>
      </div>
      ${hidden ? `<p class="muted small" style="margin-top:10px">${hidden} more Classes are hidden by Spoiler Guard.</p>` : ""}`;
  }
  function renderBuildAccessories() {
    const all = safeArray(D.builds.accessories);
    const cats = ["all", "Attack", "Defense", "Healing", "Utility"];
    const list = all.filter(function (a) {
      return ui.buildAccessoryCat === "all" || a.category === ui.buildAccessoryCat;
    });
    const combos = [{
      title: "Attacker Three-Piece Set",
      names: ["Steam Belt", "Frost Pattern Headband", "Victor's Gloves"],
      text: "All-purpose physical attacker; if survival is a concern, swap Victor's Gloves for Spiked Shield / Spiral Memory."
    }, {
      title: "Defender Three-Piece Set",
      names: ["Heavy Weakness Protector", "Iron Headband", "Legendary Bite"],
      text: "Block T works universally; Dodge T swaps Heavy Weakness Protector for Gear Support Unit and Iron Headband for Woven Bracelet."
    }, {
      title: "Healer Three-Piece Set",
      names: ["Crown of Knowledge", "Bountiful Trinket", "Affection Ring"],
      text: "Pure healer works universally; for a buff healer, swap Affection Ring for Wind Bracelet / Gale Bracelet."
    }];
    return `<div class="grid cols-3" style="margin-bottom:16px">
        ${combos.map(function (x) {
      return `<div class="card"><h3>${esc(x.title)}</h3><div class="tag-row" style="margin:8px 0">${accessoryPills(x.names)}</div><p class="small muted">${esc(x.text)}</p></div>`;
    }).join("")}
      </div>
      <div class="filter-bar">
        <span class="filter-label">Type</span>
        ${cats.map(function (c) {
      return `<button type="button" class="filter-chip" data-build-accessory-cat="${c}" aria-pressed="${ui.buildAccessoryCat === c}">${c === "all" ? "All" : c}</button>`;
    }).join("")}
        <span class="result-count">${list.length} / ${all.length} items</span>
      </div>
      <p class="muted small" style="margin-top:10px">Some are late-game accessories; use alternatives with the same effect early on. Accessory effects come from in-game descriptions; exact values are subject to the game.</p>
      <div class="table-wrap" style="margin-top:14px">
        <table>
          <thead><tr><th>Accessory</th><th>Effect</th><th>Use</th><th style="width:64px">Type</th></tr></thead>
          <tbody>
            ${list.length ? list.map(function (a) {
      return `<tr><td><strong>${esc(a.name)}</strong></td><td>${esc(a.effect)}</td><td>${esc(a.use)}</td><td><span class="pill">${esc(a.category)}</span></td></tr>`;
    }).join("") : `<tr><td colspan="4"><div class="empty" style="border:0">No Accessories match your filters.</div></td></tr>`}
          </tbody>
        </table>
      </div>`;
  }
  function renderBuildRoute() {
    const b = D.builds;
    const party = b.party || {};
    const templateCards = safeArray(party.templates).map(function (t) {
      const picks = safeArray(t.picks).map(buildClassPill).filter(Boolean).join("");
      return `<div class="card"><div class="tag-row"><span class="pill teal">${esc(t.roles)}</span></div><h3 style="margin-top:8px">${esc(t.title)}</h3><div class="tag-row" style="margin-top:8px">${picks || `<span class="pill">Use a starting Class for now at your current progress.</span>`}</div><p>${esc(guardText(t.text))}</p></div>`;
    }).join("");
    const progression = safeArray(b.progression).map(function (step, i) {
      if (isSpoilerLocked(step.rank)) {
        return `<div class="card locked-card"><div class="eyebrow">STEP ${String(i + 1).padStart(2, "0")}</div><h3>The rest of the progression route is hidden</h3><p>Will be shown in ${esc(unlockAfterLabel(step.rank))}.</p></div>`;
      }
      return `<div class="card"><div class="eyebrow">STEP ${String(i + 1).padStart(2, "0")}</div><h3>${esc(step.title)}</h3>${bullets(step.points)}</div>`;
    }).join("");
    const gemRows = safeArray(b.gemRoles).map(function (r) {
      return `<tr><td><strong>${esc(r.role)}</strong></td><td><div class="tag-row">${gemPills(r.gems)}</div></td><td>${esc(guardText(r.note))}</td></tr>`;
    }).join("");
    const faqs = safeArray(b.faq).filter(function (f) {
      return !(f.content === "dlc" && !contentAllowed("expansion") && !contentAllowed("switch2"));
    }).map(function (f) {
      return `<details class="accordion"><summary>${esc(guardText(f.q))}</summary><div class="accordion-body">${esc(guardText(f.a))}</div></details>`;
    }).join("");
    return `<section class="section">
        <div class="section-head"><div><div class="eyebrow">PARTY</div><h2>Party Templates</h2><p>Get role balance right before worrying about individual damage. The Classes below show only those unlocked at your current progress.</p></div></div>
        <div class="grid cols-3">${templateCards}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">CHAIN</div><h2>Chain Attack Order</h2></div></div>
        <div class="card">${bullets(safeArray(party.chain).map(guardText))}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">PROGRESSION</div><h2>From Early Game to Final Builds</h2></div></div>
        <div class="route-list">${progression}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">GEMS</div><h2>Gems by Role</h2></div></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th style="width:150px">Role</th><th>Recommended Gems</th><th>Notes</th></tr></thead>
            <tbody>${gemRows}</tbody>
          </table>
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">TIPS</div><h2>Common Build Mistakes</h2></div></div>
        <div class="card">${bullets(safeArray(party.tips).map(guardText))}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">FAQ</div><h2>Frequently Asked Questions</h2></div></div>
        ${faqs}
      </section>`;
  }
  function renderBuilds() {
    const b = D.builds;
    if (!b || !safeArray(b.mainCharacters).length) return `<div class="page">${pageHead("BUILD GUIDE", "Builds", "Build data is being compiled.")}<div class="empty">No Build data available.</div></div>`;
    const tab = ui.buildTab || "main";
    const tabs = [["main", "Main Cast of Six"], ["heroes", "Hero"], ["classes", "Class Mastery"], ["accessories", "Accessory Quick Reference"], ["route", "Early-Game Route"]];
    let body = "";
    if (tab === "heroes") body = renderBuildHeroes();else if (tab === "classes") body = renderBuildClasses();else if (tab === "accessories") body = renderBuildAccessories();else if (tab === "route") body = renderBuildRoute();else body = renderBuildsMain();
    const lead = guardOn() ? "Build suggestions are shown for your current progress; characters and Classes you haven't unlocked remain locked." : "Classes, Gems, Accessories, Art/Skill priorities, and party roles for the main characters and Heroes.";
    return `<div class="page">
      ${pageHead("BUILD GUIDE", "Builds", lead)}
      ${guardBanner("Locked characters/Classes won't show detailed Builds.")}
      <div class="callout teal"><strong>Start here: </strong>Build a party with 2 attackers, 2 defenders, and 2 healers. Attackers stack crit rate and damage boosts, defenders stack block rate, HP, and aggro, and healers stack healing and aggro reduction. For Accessories, prioritize utility.</div>
      <div class="tabs" role="tablist">
        ${tabs.map(function (t) {
      return `<button type="button" class="tab" data-build-tab="${t[0]}" aria-selected="${tab === t[0]}">${t[1]}</button>`;
    }).join("")}
      </div>
      ${body}
    </div>`;
  }

  /* ================= Combat / Ouroboros ================= */
  function renderCombat() {
    const s = D.systems;
    const chain = s.chain || {};
    return `<div class="page">
      ${pageHead("BATTLE SYSTEM", "Combat System", "Start with Roles and cancels, then learn Fusion Arts and Chain Attacks. Here, the mechanics most likely to trip you up are broken down into simple, actionable steps.")}
      ${guardBanner("Mechanic descriptions involving later chapters and locked Class names will be hidden.")}
      <div class="grid cols-3">
        ${safeArray(s.roles).map(function (r) {
      return `<div class="card"><div class="tag-row">${rolePill(r.id)}</div><h3 style="margin-top:10px">${esc(r.name)} <span class="muted" style="font-size:12px">${esc(r.short)}</span></h3><p>${esc(guardText(r.summary))}</p>${bullets(guardLines(r.points))}</div>`;
    }).join("")}
      </div>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">CORE MECHANICS</div><h2>Core Mechanics</h2></div></div>
        <div class="grid cols-2">
          ${safeArray(s.combat).map(function (x) {
      return `<div class="card"><div class="icon">${icon(x.icon || "swords", 20)}</div><h3>${esc(x.title)}</h3>${bullets(guardLines(x.points))}</div>`;
    }).join("")}
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">CHAIN ATTACK</div><h2>Chain Attack</h2><p>${esc(guardText(chain.summary || ""))}</p></div></div>
        <div class="panel"><h3>Rules</h3>${bullets(guardLines(chain.rules || []))}</div>
        <div class="grid cols-2" style="margin-top:14px">
          <div class="panel"><h3>Chain Attack Effects by Role</h3><div class="table-wrap" style="border:0"><table><thead><tr><th>Perk</th><th>Character</th><th>Effect</th></tr></thead><tbody>${safeArray(chain.roleEffects).map(function (x) {
      return `<tr><td><strong>${esc(x.name)}</strong></td><td>${esc(x.role)}</td><td>${esc(guardText(x.text))}</td></tr>`;
    }).join("")}</tbody></table></div></div>
          <div class="panel"><h3>How to Reliably Get AMAZING</h3>${bullets(guardLines(chain.amazing || []))}</div>
        </div>
        <div class="callout teal" style="margin-top:14px"><strong>Chain Attack Cheat Sheet:</strong>${esc(guardText((chain.tips || []).join(" ")))}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">INTERLINK</div><h2>Interlink</h2><p>${esc(guardText((s.interlink || {}).summary || ""))}</p></div></div>
        <div class="grid cols-2">
          <div class="panel"><h3>Rules</h3>${bullets(guardLines((s.interlink || {}).rules || []))}</div>
          <div class="panel"><h3>The Three Pairs</h3>${safeArray((s.interlink || {}).pairs).map(function (p) {
      return `<div class="boss-item" style="background:rgba(82,224,203,.05);border-color:rgba(82,224,203,.12)"><strong>${esc(p.names)}</strong><p>${esc(guardText(p.role))} · ${esc(guardText(p.summary))}</p></div>`;
    }).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">TIPS</div><h2>Ten Combat Tips</h2></div></div>
        <div class="card">${bullets(guardLines(s.tips || []))}</div>
      </section>
    </div>`;
  }
  function renderOuroboros() {
    const s = D.systems;
    const o = s.ouroboros || {};
    const traversal = safeArray(s.traversal);
    const visibleTraversal = traversal.filter(function (t) {
      return !isSpoilerLocked(traversalRank(t));
    });
    return `<div class="page">
      ${pageHead("OUROBOROS", "Ouroboros", "Three pairs of partners, three Interlink roles. Raise your Interlink Level first, then decide when to Interlink.")}
      ${guardBanner("Field Skills are shown by unlock Chapter.")}
      <div class="callout teal"><strong>Core:</strong>${esc(guardText(o.summary || ""))}</div>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">THREE PAIRS</div><h2>Three Ouroboros Pairs</h2></div></div>
        <div class="grid cols-3">
          ${safeArray((s.interlink || {}).pairs).map(function (p) {
      return `<div class="card"><div class="eyebrow">${esc(p.id)}</div><h3 style="margin-top:6px">${esc(p.names)}</h3><div class="tag-row" style="margin:8px 0"><span class="pill teal">${esc(p.role)}</span></div><p>${esc(guardText(p.summary))}</p>${bullets(guardLines(p.tips || []))}</div>`;
    }).join("")}
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">RULES</div><h2>Interlink Rules</h2></div></div>
        <div class="grid cols-2">
          <div class="panel"><h3>Basics</h3>${bullets(guardLines((s.interlink || {}).rules || []))}</div>
          <div class="panel"><h3>Advanced Tips</h3>${bullets(guardLines(o.tips || []))}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">TRAVERSAL</div><h2>Field Skills</h2></div></div>
        ${visibleTraversal.length ? `<div class="grid cols-4">
          ${visibleTraversal.map(function (t) {
      return `<div class="card"><h3>${esc(t.name)}</h3><div class="muted small">${esc(t.nameEn || "")}</div><p style="margin-top:8px">${esc(guardText(t.use))}</p><div class="tag-row" style="margin-top:10px"><span class="pill teal">${esc(t.unlock)}</span></div></div>`;
    }).join("")}
        </div>` : `<div class="empty">No Field Skills can be shown at your current progress.</div>`}
        ${visibleTraversal.length < traversal.length ? `<p class="muted small" style="margin-top:10px">${traversal.length - visibleTraversal.length} more Field Skills are hidden.</p>` : ""}
      </section>
    </div>`;
  }

  /* ================= Quests ================= */
  function filteredQuests() {
    const q = ui.questSearch.trim().toLowerCase();
    return D.quests.filter(function (x) {
      if (!contentAllowed(questContent(x))) return false;
      if (isSpoilerLocked(questRank(x))) return false;
      if (ui.questType !== "all" && x.type !== ui.questType) return false;
      if (ui.questChapter !== "all" && String(x.chapter || "") !== ui.questChapter) return false;
      if (q) {
        const hay = [x.nameZh, x.locationZh, x.unlock, safeArray(x.steps).join(" "), safeArray(x.rewards).join(" ")].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      const ca = chapterOrder(a.chapter),
        cb = chapterOrder(b.chapter);
      if (ca !== cb) return ca - cb;
      const order = {
        hero: 0,
        ascension: 1,
        "side-story": 2,
        nopon: 3,
        colony: 4,
        standard: 5
      };
      return (order[a.type] || 9) - (order[b.type] || 9);
    });
  }
  function renderQuests() {
    if (ui.questChapter !== "all" && isSpoilerLocked(maxRankFromText(ui.questChapter))) ui.questChapter = "all";
    const list = filteredQuests();
    const allowedQuestTotal = D.quests.filter(function (q) {
      return contentAllowed(questContent(q));
    }).length;
    const hidden = D.quests.filter(function (q) {
      return !contentAllowed(questContent(q)) || isSpoilerLocked(questRank(q));
    }).length;
    const chapters = Array.from(new Set(D.quests.filter(function (q) {
      return contentAllowed(questContent(q)) && !isSpoilerLocked(questRank(q));
    }).map(function (q) {
      return q.chapter || "Any Chapter";
    }))).sort(function (a, b) {
      return chapterOrder(a) - chapterOrder(b);
    });
    const lead = guardOn() ? "Spoiler Guard is on: showing only up to " + progressLabel() + " Quests; Quests from later chapters won't appear in the list or search." : "Heroes, Ascensions, Protagonist Stories, and key side Quests. Filter by type and chapter; checking an item adds it to your progress automatically.";
    return `<div class="page">
      ${pageHead("QUESTS", "Quest List", lead)}
      ${guardBanner("Later Quests won't appear in search results.")}
      <div class="filter-bar">
        <span class="filter-label">Type</span>
        ${["all", "hero", "ascension", "side-story", "nopon", "colony", "standard"].map(function (t) {
      return `<button type="button" class="filter-chip" data-quest-type="${t}" aria-pressed="${ui.questType === t}">${t === "all" ? "All" : typeLabel(t)}</button>`;
    }).join("")}
        <span class="filter-label" style="margin-left:8px">Chapter</span>
        <select id="quest-chapter" style="height:34px;border-radius:9px;border:1px solid var(--line);background:var(--panel);padding:0 8px;font-size:12px">
          <option value="all" ${ui.questChapter === "all" ? "selected" : ""}>All Chapters</option>
          ${chapters.map(function (c) {
      return `<option value="${esc(c)}" ${ui.questChapter === c ? "selected" : ""}>${esc(c)}</option>`;
    }).join("")}
        </select>
        <label class="filter-search">${icon("search", 16)}<input id="quest-search" type="search" placeholder="Search Quests / locations / rewards" value="${esc(ui.questSearch)}"></label>
        <span class="result-count">${list.length} / ${allowedQuestTotal} entries</span>
      </div>
      <div class="quest-list">
        ${list.length ? list.map(function (x) {
      const key = "quest:" + x.id;
      return `<details class="quest-item" ${isChecked(key) ? "" : ""}>
            <summary>
              <button type="button" class="check-btn sm" data-check="${esc(key)}" aria-pressed="${isChecked(key) ? "true" : "false"}" aria-label="Mark ${esc(x.nameZh)} complete"></button>
              ${typePill(x.type)}
              <span class="quest-main"><strong>${esc(x.nameZh)}</strong><small>${esc(x.chapter || "Any Chapter")}${x.locationZh ? " · " + esc(x.locationZh) : ""}${x.heroId ? " · Hero: " + esc(guardText(heroName(x.heroId) || x.heroId)) : ""}</small></span>
            </summary>
            <div class="quest-body">
              ${x.unlock ? `<h4>How to Unlock</h4><p>${esc(guardText(x.unlock))}</p>` : ""}
              ${safeArray(x.steps).length ? `<h4>Steps</h4>${bullets(guardLines(x.steps))}` : ""}
              ${safeArray(x.rewards).length ? `<h4>Rewards</h4>${tags(safeArray(x.rewards).map(guardText))}` : ""}
            </div>
          </details>`;
    }).join("") : `<div class="empty">No Quests match the current filters.</div>`}
      </div>
      ${hidden ? `<p class="muted small" style="margin-top:10px">${hidden} more Quests are hidden by Spoiler Guard or the selected content version.</p>` : ""}
      <div class="callout" style="margin-top:22px"><strong>Note:</strong> This page prioritizes Heroes, Ascensions, Protagonist Stories, and key side Quests rather than reproducing all 191 standard Quests one by one. Standard Quests not listed here can be completed in-game by following their map markers.</div>
    </div>`;
  }

  /* ================= Monsters ================= */
  function filteredMonsters() {
    const q = ui.monsterSearch.trim().toLowerCase();
    let list = D.monsters.filter(function (m) {
      if (isSpoilerLocked(monsterRank(m))) return false;
      if (ui.monsterRegion !== "all" && m.regionZh !== ui.monsterRegion) return false;
      if (ui.monsterBoss && Number(m.level) < 100) return false;
      if (q) {
        const hay = [m.nameZh, m.locationZh, m.regionZh, m.level].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    list.sort(function (a, b) {
      if (ui.monsterSort === "level-desc") return Number(b.level) - Number(a.level);
      if (ui.monsterSort === "region") return String(a.regionZh).localeCompare(String(b.regionZh), "zh") || Number(a.level) - Number(b.level);
      return Number(a.level) - Number(b.level);
    });
    return list;
  }
  function renderMonsters() {
    if (ui.monsterRegion !== "all" && isSpoilerLocked(regionRank(ui.monsterRegion))) ui.monsterRegion = "all";
    const list = filteredMonsters();
    const hidden = D.monsters.filter(function (m) {
      return isSpoilerLocked(monsterRank(m));
    }).length;
    const regions = Array.from(new Set(D.monsters.filter(function (m) {
      return !isSpoilerLocked(monsterRank(m));
    }).map(function (m) {
      return m.regionZh;
    })));
    const lead = guardOn() ? "Spoiler Guard is on: showing only up to " + progressLabel() + " Unique Monsters in regions you can reach; regions you haven't reached and post-game content are hidden." : "99 Unique Monsters, sorted by level. After defeating one, inspect its tombstone to challenge it again; equipping Soulhacker also lets you learn Skills.";
    const topCallout = isSpoilerLocked(8) ? `<div class="callout" style="margin-top:22px"><strong>Endgame Content:</strong> The strongest Unique Monsters, hidden BOSS, and related unlock info will be shown after you clear the game.</div>` : `<div class="callout" style="margin-top:22px"><strong>Strongest Unique Monsters:</strong> Lv95 Gueran the Ancient Horn, Lv100 Dragon Roar, the Calamity Wing, Lv105 Tragic Dragon Nilzbint, Lv110 Levialord Empireo, and Lv120 Seraphic Ceratinia. After defeating the first four, you can get the “Strongest in Aionios” intel at the City's Module Warehouse to unlock the hidden Lv120 BOSS.</div>`;
    return `<div class="page">
      ${pageHead("UNIQUE MONSTERS", "Unique Monster Guide", lead)}
      ${guardBanner("Unique Monsters in regions you haven't reached won't appear in search results.")}
      <div class="filter-bar">
        <span class="filter-label">Region</span>
        <select id="monster-region" style="height:34px;border-radius:9px;border:1px solid var(--line);background:var(--panel);padding:0 8px;font-size:12px">
          <option value="all" ${ui.monsterRegion === "all" ? "selected" : ""}>All Regions</option>
          ${regions.map(function (r) {
      return `<option value="${esc(r)}" ${ui.monsterRegion === r ? "selected" : ""}>${esc(r)}</option>`;
    }).join("")}
        </select>
        <button type="button" class="filter-chip" data-monster-boss="1" aria-pressed="${ui.monsterBoss}">Lv100+ Only</button>
        <button type="button" class="filter-chip" data-monster-sort="level-asc" aria-pressed="${ui.monsterSort === "level-asc"}">Level ↑</button>
        <button type="button" class="filter-chip" data-monster-sort="level-desc" aria-pressed="${ui.monsterSort === "level-desc"}">Level ↓</button>
        <button type="button" class="filter-chip" data-monster-sort="region" aria-pressed="${ui.monsterSort === "region"}">By Region</button>
        <label class="filter-search">${icon("search", 16)}<input id="monster-search" type="search" placeholder="Search Unique Monsters / locations" value="${esc(ui.monsterSearch)}"></label>
        <span class="result-count">${list.length} / ${D.monsters.length} monsters</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th style="width:44px">Done</th><th>Unique Monster</th><th style="width:72px">Level</th><th style="width:150px">Region</th><th>Location</th></tr></thead>
          <tbody>
            ${list.length ? list.map(function (m) {
      const key = "monster:" + m.id;
      const lv = Number(m.level);
      const lvClass = lv >= 100 ? "danger" : lv >= 80 ? "high" : "";
      return `<tr>
                <td>${checkButton(key, "Mark " + m.nameZh + " as defeated", "sm")}</td>
                <td><div class="monster-name"><button type="button" class="btn small" data-open-monster="${esc(m.id)}" style="min-height:28px;padding:0 8px">${esc(m.nameZh)}</button>${lv >= 100 ? `<span class="pill red">Strongest</span>` : ""}</div></td>
                <td><span class="level-badge ${lvClass}">Lv${esc(m.level)}</span></td>
                <td>${esc(m.regionZh)}</td>
                <td>${esc(m.locationZh)}</td>
              </tr>`;
    }).join("") : `<tr><td colspan="5"><div class="empty" style="border:0">No Unique Monsters match the current filters.</div></td></tr>`}
          </tbody>
        </table>
      </div>
      ${hidden ? `<p class="muted small" style="margin-top:10px">${hidden} more Unique Monsters in later areas are hidden.</p>` : ""}
      ${topCallout}
    </div>`;
  }
  function openMonsterDialog(id, push) {
    const m = D.monsters.find(function (x) {
      return x.id === id;
    });
    if (!m) {
      toast("This Unique Monster wasn't found");
      return;
    }
    if (isSpoilerLocked(monsterRank(m))) {
      const rank = monsterRank(m);
      const lockedHtml = `<div class="detail-body" style="margin-top:0">
        <div class="eyebrow">UNIQUE MONSTER</div>
        <h2 id="detail-title">Locked Unique Monster</h2>
        ${lockedPanel("This Unique Monster is located in the areas reachable in " + lockLabel(rank) + ". With Spoiler Guard on, names, levels, and locations are hidden.")}
      </div>`;
      showDialog(lockedHtml, "detail");
      if (push !== false) {
        updateHistory("#/monsters", true);
        current.detail = "";
      }
      return;
    }
    const key = "monster:" + m.id;
    const html = `<div class="detail-body" style="margin-top:0">
      <div class="eyebrow">UNIQUE MONSTER</div>
      <h2 id="detail-title">${esc(m.nameZh)}</h2>
      <div class="tag-row" style="margin:10px 0"><span class="level-badge ${Number(m.level) >= 100 ? "danger" : ""}">Lv${esc(m.level)}</span><span class="pill">${esc(m.regionZh)}</span>${Number(m.level) >= 100 ? `<span class="pill red">Strongest Rare Species</span>` : ""}</div>
      <div class="kv"><div class="k">Location</div><div class="v">${esc(m.locationZh)}</div></div>
      <p style="margin-top:12px">Defeating it leaves a Unique Monster grave that lets you challenge it again. With the Soulhacker Class equipped, you learn the corresponding Soulhacker Skill on your first victory.</p>
      <div class="detail-checks"><span class="check-row">${checkButton(key, "Defeated")}<label>Defeated</label></span></div>
    </div>`;
    showDialog(html, "detail");
    if (push !== false) {
      updateHistory("#/monsters/" + encodeURIComponent(m.id), false);
      current.detail = m.id;
    }
  }

  /* ================= Collect ================= */
  function renderCollect() {
    const c = D.collect;
    const meta = SPOILER.collect || {};
    const tab = ui.collectTab;
    const filterTips = function (tips, ranks) {
      const all = safeArray(tips);
      const visible = all.filter(function (t, i) {
        return !isSpoilerLocked((ranks || [])[i] || maxRankFromText(t) || 1);
      });
      return {
        visible: visible.map(guardText),
        hidden: all.length - visible.length
      };
    };
    let body = "";
    if (tab === "gems") {
      const gemTips = filterTips(c.gemTips, meta.gemTipRanks);
      body = `<div class="callout teal"><strong>Gems: </strong>Craft once and share across the whole party. Each character can equip up to 3; higher tiers replace lower ones outright, so you don't have to craft your way up from Tier I.</div>
        <div class="gem-grid" style="margin-top:16px">
          ${safeArray(c.gems).map(function (g) {
        const key = "gem:" + g.id;
        return `<div class="gem-card" data-cat="${esc(g.category)}"><div class="gem-swatch"></div><div class="gem-body"><h3>${esc(g.nameZh)} ${g.nameEn && g.nameEn !== g.nameZh ? '<span class="pill">' + esc(g.nameEn) + '</span>' : ""}</h3><p>${esc(g.effect)}</p><div class="best">Best for: ${esc(guardText(g.bestFor))}</div><div class="check-row" style="margin-top:8px">${checkButton(key, "Crafted", "sm")}<label>Crafted</label></div></div></div>`;
      }).join("")}
        </div>
        <div class="card" style="margin-top:16px"><h3>Gem Tips</h3>${bullets(gemTips.visible)}${gemTips.hidden ? `<p class="muted small">${gemTips.hidden} more tips are hidden.</p>` : ""}</div>`;
    } else if (tab === "recipes") {
      const allRecipes = safeArray(c.recipes);
      const recipes = allRecipes.filter(function (r) {
        return !isSpoilerLocked(recipeRank(r));
      });
      const hiddenRecipes = allRecipes.length - recipes.length;
      const recipeTips = filterTips(c.recipeTips, meta.recipeTipRanks);
      body = `<div class="callout"><strong>Cooking:</strong> Effects are time-limited, so eat right before a BOSS fight. If you have no ingredients, you can use 1 Nopon Coin as a stopgap, but this isn't recommended for the long term.</div>
        <div class="recipe-list" style="margin-top:16px">
          ${recipes.length ? recipes.map(function (r) {
        const key = "recipe:" + r.id;
        return `<div class="recipe-item">${checkButton(key, "Unlocked", "sm")}<div class="recipe-body"><h3>${esc(r.nameZh)}</h3><p>${esc(r.effect)}</p><div class="ingredients">Ingredients: ${esc(r.ingredients)}</div><p>Unlocks: ${esc(guardText(r.unlock))}</p></div></div>`;
      }).join("") : `<div class="empty">No Cooking recipes to show at your current progress.</div>`}
        </div>
        ${hiddenRecipes ? `<p class="muted small" style="margin-top:10px">${hiddenRecipes} more Recipes are hidden.</p>` : ""}
        <div class="card" style="margin-top:16px"><h3>Cooking Tips</h3>${bullets(recipeTips.visible)}${recipeTips.hidden ? `<p class="muted small">${recipeTips.hidden} more tips are hidden.</p>` : ""}</div>
        ${guardedImagePanel("assets/tables/cooking.jpg", "Cooking Quick Reference", "Cooking Effects / Required Ingredients / Unlock Conditions (Source: Gamersky)", "")}`;
    } else if (tab === "accessories") {
      const allNotes = safeArray(c.accessories && c.accessories.notes);
      const noteRanks = meta.accessoryNoteRanks || [];
      const notes = allNotes.filter(function (n, i) {
        return !isSpoilerLocked(noteRanks[i] || 1);
      });
      body = `<div class="callout teal"><strong>Accessories:</strong> This page lists only the utility accessories worth noting during the walkthrough; see the quick-reference chart below for full values.</div>
        <div class="grid cols-2" style="margin-top:16px">${notes.length ? notes.map(function (n) {
        return `<div class="card"><p>${esc(guardText(n))}</p></div>`;
      }).join("") : `<div class="empty">No accessory tips are available at your current progress.</div>`}</div>
        ${notes.length < allNotes.length ? `<p class="muted small" style="margin-top:10px">${allNotes.length - notes.length} more Accessory tips are hidden.</p>` : ""}
        ${c.accessories && c.accessories.image ? guardedImagePanel(c.accessories.image, "Accessory Quick Reference", "Accessory Quick Reference (Source: Gamersky)") : ""}`;
    } else if (tab === "traversal") {
      const allTraversal = safeArray(c.traversal);
      const traversal = allTraversal.filter(function (t) {
        return !isSpoilerLocked(traversalRank(t));
      });
      body = `<div class="callout teal"><strong>Field Skill:</strong> ${guardOn() ? "Shown by unlock Chapter; collect them all to access every hidden area." : "The four Skills each correspond to one of four terrain obstacles; collect all four to access every hidden area."}</div>
        ${traversal.length ? `<div class="grid cols-2" style="margin-top:16px">${traversal.map(function (t) {
        return `<div class="card"><h3>${esc(t.name)}</h3><p>${esc(guardText(t.use))}</p><div class="tag-row" style="margin-top:10px"><span class="pill teal">${esc(t.unlock)}</span></div></div>`;
      }).join("")}</div>` : `<div class="empty" style="margin-top:16px">No Field Skills are available at your current progress.</div>`}
        ${traversal.length < allTraversal.length ? `<p class="muted small" style="margin-top:10px">${allTraversal.length - traversal.length} more Field Skills are hidden.</p>` : ""}`;
    } else if (tab === "collectopaedia") {
      const allRegions = safeArray(c.collectopaedia);
      const regions = allRegions.filter(function (r) {
        return !isSpoilerLocked(regionRank(r.region));
      });
      const collectTips = filterTips(c.collectTips, meta.collectTipRanks);
      const allNopon = safeArray(c.nopon);
      const noponRanks = meta.noponRanks || [];
      const nopon = allNopon.filter(function (n, i) {
        return !isSpoilerLocked(noponRanks[i] || 1);
      });
      body = `<div class="callout"><strong>Collectopedia & Collectibles:</strong> Collectibles are picked up at glowing spots; Colony Collectopedia Cards require you to submit specific items. Collect them as you go — it's much easier than backtracking later.</div>
        ${regions.length ? `<div class="grid cols-2" style="margin-top:16px">${regions.map(function (r) {
        return `<div class="card"><h3>${esc(r.region)}</h3><p>${esc(guardText(r.note))}</p></div>`;
      }).join("")}</div>` : `<div class="empty" style="margin-top:16px">No region encyclopedia entries can be shown at your current progress.</div>`}
        ${regions.length < allRegions.length ? `<p class="muted small" style="margin-top:10px">Collectopaedia entries for ${allRegions.length - regions.length} more regions are hidden.</p>` : ""}
        <div class="panel" style="margin-top:14px"><h3>Collection Tips</h3>${bullets(collectTips.visible)}${collectTips.hidden ? `<p class="muted small">${collectTips.hidden} more tips are hidden.</p>` : ""}</div>
        <div class="panel" style="margin-top:14px"><h3>Nopon & Coins</h3>${nopon.length ? nopon.map(function (n) {
        return `<div class="boss-item" style="background:rgba(82,224,203,.05);border-color:rgba(82,224,203,.12)"><strong>${esc(n.title)}</strong><p>${esc(guardText(n.text))}</p></div>`;
      }).join("") : `<p class="muted">No Nopon info is available at your current progress.</p>`}${nopon.length < allNopon.length ? `<p class="muted small">${allNopon.length - nopon.length} more Nopon entries are hidden.</p>` : ""}</div>`;
    }
    const lead = guardOn() ? "Spoiler Guard is on: showing only up to " + progressLabel() + " collectibles; quick-reference tables must be opened manually." : "Gems, Cooking, Accessories, Field Skills, and Collectopaedia. Check items off to count them toward your progress automatically.";
    return `<div class="page">
      ${pageHead("COLLECT", "Gems & Collectibles", lead)}
      ${guardBanner("Quick-reference images may contain all late-game content")}
      <div class="tabs" role="tablist">
        ${[["gems", "Gems"], ["recipes", "Cooking"], ["accessories", "Accessories"], ["traversal", "Field Skills"], ["collectopaedia", "Collectopaedia & Nopon"]].map(function (t) {
      return `<button type="button" class="tab" data-collect-tab="${t[0]}" aria-selected="${tab === t[0]}">${t[1]}</button>`;
    }).join("")}
      </div>
      ${body}
    </div>`;
  }

  /* ================= DLC ================= */
  function renderDlc() {
    const d = D.dlc || {};
    const waves = safeArray(d.expansionPass);
    const heroes = safeArray(d.heroes);
    const fr = d.futureRedeemed || {};
    const sw = d.switch2 || {};
    const shimmer = sw.shimmer || {};
    const waveTitles = {
      1: "Useful Items and Outfit Colors",
      2: "Ino and Challenge Battles",
      3: "Masha and the Archsage's Gauntlet",
      4: "Future Redeemed"
    };
    const dlcMeta = SPOILER.dlc || {};
    const showExpansion = contentAllowed("expansion");
    const showSwitch2 = contentAllowed("switch2");
    const lead = guardOn() || state.profile.content !== "all" ? "Expansion Pass and edition additions are shown according to your current progress and content version; content you haven't reached or don't own is hidden." : "Expansion Pass Wave 1-4, Ino, Masha, Future Redeemed, and Shimmer from the 2026 Switch 2 Edition.";
    const contentNotice = !showExpansion || !showSwitch2 ? `<div class="callout teal"><strong>Content version: </strong>Your current plan is “${esc(contentScopeLabel())}”. Content you don't own is hidden.</div>` : "";
    const waveRanks = dlcMeta.waveRanks || [];
    const wavesHtml = showExpansion ? `<section class="section">
        <div class="section-head"><div><div class="eyebrow">EXPANSION PASS</div><h2>Expansion Pass: Four Waves</h2></div></div>
        <div class="grid cols-2">
          ${waves.length ? waves.map(function (w) {
      const rank = waveRanks[w.wave - 1] || maxRankFromText([w.title, w.summary, safeArray(w.contents).join(" "), w.notes].join(" ")) || 1;
      if (isSpoilerLocked(rank)) {
        return `<div class="card spoiler-card"><span class="pill amber">Wave ${esc(w.wave)}</span> <span class="muted small">${esc(w.date || "")}</span>${lockedPanel("This wave's content will be shown in " + unlockAfterLabel(rank) + ".", true)}</div>`;
      }
      return `<div class="card"><span class="pill amber">Wave ${esc(w.wave)}</span> <span class="muted small">${esc(w.date || "")}</span><h3 style="margin-top:8px">${esc(w.title || w.name || waveTitles[w.wave] || "Additional Content")}</h3><p>${esc(w.summary || "")}</p>${safeArray(w.contents).length ? bullets(w.contents) : ""}${w.hero ? `<div class="tag-row" style="margin-top:8px"><span class="pill teal">${esc(heroName(w.hero) || (heroById(w.hero) || {}).nameZh || w.hero)}</span></div>` : ""}${w.notes ? `<p style="margin-top:8px">${esc(w.notes)}</p>` : ""}</div>`;
    }).join("") : `<div class="empty">Expansion Pass data is being compiled.</div>`}
        </div>
      </section>` : "";
    const allowedDlcHeroes = heroes.filter(function (h) {
      const hero = heroById(h.id) || h;
      return contentAllowed(hero.content || h.content || "base");
    });
    const heroNames = [];
    if (showExpansion) heroNames.push("Ino、Masha");
    if (showSwitch2) heroNames.push("Shimmer");
    const dlcHeroTitle = guardOn() ? "DLC Heroes" : heroNames.join(" and ");
    const heroesHtml = showExpansion || showSwitch2 ? `<section class="section">
        <div class="section-head"><div><div class="eyebrow">DLC HEROES</div><h2>${esc(dlcHeroTitle || "DLC Heroes")}</h2></div></div>
        <div class="grid cols-3">
          ${allowedDlcHeroes.length ? allowedDlcHeroes.map(function (h) {
      const hero = heroById(h.id) || h;
      if (isSpoilerLocked(heroRank(hero))) {
        return `<div class="card spoiler-card"><div class="tag-row"><span class="pill">DLC Hero</span></div>${lockedPanel("This Hero will be shown from " + unlockAfterLabel(heroRank(hero)) + ".", true)}</div>`;
      }
      return `<div class="card"><div class="tag-row">${rolePill(h.role || hero.role)}<span class="pill violet">${esc(h.nameEn || hero.nameEn || "")}</span></div><h3 style="margin-top:10px">${esc(h.nameZh || hero.nameZh)}</h3><p>${esc(h.classZh || hero.classZh)} / ${esc(h.classEn || hero.classEn)}</p><p style="margin-top:6px">${esc(h.notes || hero.notes || "")}</p><div class="tag-row" style="margin-top:10px">${h.unlockQuestZh || hero.unlockQuestZh ? `<span class="pill teal">${esc(h.unlockQuestZh || hero.unlockQuestZh)}</span>` : ""}</div></div>`;
    }).join("") : `<div class="empty">No DLC Heroes to show for your current content version.</div>`}
        </div>
      </section>` : "";
    const frRank = dlcMeta.futureRedeemedRank || 8;
    const frLocked = isSpoilerLocked(frRank);
    const frHtml = showExpansion ? `<section class="section">
        <div class="section-head"><div><div class="eyebrow">FUTURE REDEEMED</div><h2>Future Redeemed</h2>${frLocked ? "" : `<p>${esc(fr.summary || "Wave 4 of the Xenoblade Chronicles 3 Expansion Pass: a standalone scenario linking the worlds of three generations.")}</p>`}</div></div>
        ${frLocked ? lockedPanel("The story, characters, and systems of Future Redeemed are shown after you complete the Base Game.") : `<div class="grid cols-2">
          <div class="panel"><h3>Main Characters</h3>${bullets(fr.characters || [])}</div>
          <div class="panel"><h3>Core Systems</h3>${bullets(fr.systems || [])}</div>
          <div class="panel"><h3>Chapters</h3>${bullets(fr.chapters || [])}</div>
          <div class="panel"><h3>Completion Tips</h3>${bullets(fr.tips || [])}</div>
        </div>`}
      </section>` : "";
    const swRank = dlcMeta.switch2Rank || 6;
    const swLocked = isSpoilerLocked(swRank);
    const swHtml = showSwitch2 ? `<section class="section">
        <div class="section-head"><div><div class="eyebrow">SWITCH 2 EDITION</div><h2>2026 Switch 2 Edition${guardOn() ? "" : " and Shimmer"}</h2>${swLocked ? "" : `<p>${esc(sw.releaseDate ? "Releases 2026-12-03; supports the upgrade pack and save data transfer." : "")}</p>`}</div></div>
        ${swLocked ? lockedPanel("New Switch 2 Edition content will be shown from " + unlockAfterLabel(swRank) + ".") : `<div class="grid cols-2">
          <div class="panel"><h3>Version Upgrades</h3>${bullets(sw.features || [])}</div>
          <div class="panel"><h3>Heroes' Vault</h3>
            <div class="tag-row" style="margin-bottom:10px"><span class="pill violet">${esc((sw.heroesVault || {}).nameEn || "Heroes' Vault")}</span><span class="pill">${esc((sw.heroesVault || {}).nameZh || "Heroes' Vault (tentative translation)")}</span></div>
            <p>${esc((sw.heroesVault || {}).unlock || "")}</p>
            <p style="margin-top:8px">${esc((sw.heroesVault || {}).gameplay || "")}</p>
            ${bullets((sw.heroesVault || {}).tips || [])}
          </div>
        </div>
        <div class="panel" style="margin-top:14px">
          <h3>Shimmer Unlock</h3>
          <div class="tag-row" style="margin-bottom:10px">${rolePill(shimmer.role || "Attacker")}<span class="pill violet">${esc(shimmer.classZh || "Lumen Knight (tentative translation)")}</span><span class="pill">${esc(shimmer.classEn || "Lumen Knight")}</span><span class="pill teal">${esc(shimmer.questZh || "Light of Truth (tentative translation)")}</span></div>
          <p>${esc(shimmer.location || "Cadensia: Third Pillar Remnant")}</p>
          <div class="grid cols-2" style="margin-top:14px">
            <div>
              <h4 style="color:var(--teal);font-size:12px;margin:0 0 8px">Prerequisites</h4>
              ${bullets(shimmer.requirements || [])}
              <h4 style="color:var(--teal);font-size:12px;margin:14px 0 8px">Heroes' Vault: Three Spec Ops</h4>
              <div class="table-wrap" style="border:0"><table><thead><tr><th>Quest</th><th>Difficulty</th><th>Rewards</th></tr></thead><tbody>${safeArray(shimmer.specOps).map(function (s) {
      return `<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.difficulty)}</td><td>${esc(s.reward)}</td></tr>`;
    }).join("")}</tbody></table></div>
              <p class="small" style="margin-top:8px">Each Spec Op requires an A rank or higher. For 2-star and 3-star, we recommend using Build Crafter to upgrade your go-to Classes first.</p>
              <h4 style="color:var(--teal);font-size:12px;margin:14px 0 8px">Final Battle</h4>
              <p>${esc((shimmer.finalBattle || {}).location || "Erythia Sea Islet")} · ${esc((shimmer.finalBattle || {}).level || "Approx. Lv59")} · ${esc(safeArray((shimmer.finalBattle || {}).enemies).join(" / "))}</p>
            </div>
            <div>
              <h4 style="color:var(--teal);font-size:12px;margin:0 0 8px">Steps</h4>
              <div class="quest-list">
                ${safeArray(shimmer.steps).map(function (s, i) {
      return `<div class="quest-item" style="padding:10px 12px"><div class="check-row">${checkButton("dlc:shimmer:step-" + i, "Mark Step " + (i + 1), "sm")}<span class="small">${esc(s)}</span></div></div>`;
    }).join("")}
              </div>
              ${safeArray(shimmer.rewards).length ? `<div class="tag-row" style="margin-top:10px">${shimmer.rewards.map(function (r) {
      return `<span class="pill teal">${esc(r)}</span>`;
    }).join("")}</div>` : ""}
              <p class="small" style="margin-top:10px">${esc(shimmer.notes || "")}</p>
            </div>
          </div>
        </div>`}
      </section>` : "";
    return `<div class="page">
      ${pageHead("EXPANSION & VERSION", "DLC & Versions", lead)}
      ${guardBanner("DLC content is shown by Chapter and content version.")}
      <div class="callout teal"><strong>Version notice:</strong> This page includes content added by the Expansion Pass and Switch 2 Edition. If you're only playing the Base Game, switch the version to “Base Game” in “My Plan”; the Heroes page will filter by version.</div>
      ${contentNotice}
      ${wavesHtml}
      ${heroesHtml}
      ${frHtml}
      ${swHtml}
      ${!showExpansion && !showSwitch2 ? `<div class="empty">My Plan is currently set to Base Game only, so DLC and version-exclusive content are hidden. You can change the content version in My Plan.</div>` : ""}
    </div>`;
  }

  /* ================= Plan ================= */
  function renderPlan() {
    const p = progressData();
    const favs = Object.keys(state.favorites).filter(function (k) {
      return state.favorites[k];
    });
    let hiddenFavs = 0;
    const favHtml = favs.length ? favs.map(function (key) {
      const parts = key.split(":");
      const type = parts[0],
        id = parts[1];
      if (type === "hero") {
        const h = heroById(id);
        if (!h || !contentAllowed(h.content || "base") || isSpoilerLocked(heroRank(h))) {
          hiddenFavs++;
          return "";
        }
        return `<a class="fav-item" href="#/heroes/${esc(id)}"><span>${esc(h.nameZh)}</span><span class="fav-type">Hero</span></a>`;
      }
      if (type === "class") {
        const c = classById(id);
        if (!c || !contentAllowed(classContent(c)) || isSpoilerLocked(classRank(c))) {
          hiddenFavs++;
          return "";
        }
        return `<a class="fav-item" href="#/classes/${esc(id)}"><span>${esc(c.nameZh)}</span><span class="fav-type">Class</span></a>`;
      }
      return "";
    }).join("") : "";
    return `<div class="page">
      ${pageHead("MY PLAYTHROUGH", "My Plan", "Set your current playthrough, check collection progress, write notes, and export a JSON backup. All data is stored only in this browser.")}
      ${guardBanner("Adjust the current chapter and content version here.")}
      <div class="card">
        <div class="profile-form">
          <div class="field"><label>Current Chapter</label><select id="profile-chapter">${D.chapters.map(function (c) {
      const locked = isSpoilerLocked(c.number);
      return `<option value="${c.number}" ${Number(state.profile.chapter) === c.number ? "selected" : ""}>Chapter ${c.number}${locked ? "" : " · " + esc(c.titleZh)}</option>`;
    }).join("")}</select></div>
          <div class="field"><label>Content Version</label><select id="profile-content">
            <option value="all" ${state.profile.content === "all" ? "selected" : ""}>All Content (Base Game + Expansion Pass + Switch 2)</option>
            <option value="base" ${state.profile.content === "base" ? "selected" : ""}>Base Game Only</option>
            <option value="expansion" ${state.profile.content === "expansion" ? "selected" : ""}>Base Game + Expansion Pass</option>
            <option value="switch2" ${state.profile.content === "switch2" ? "selected" : ""}>Base Game + Switch 2</option>
          </select></div>
          <div class="field"><label>Difficulty</label><select id="profile-difficulty"><option value="normal" ${state.profile.difficulty === "normal" ? "selected" : ""}>Normal</option><option value="hard" ${state.profile.difficulty === "hard" ? "selected" : ""}>Hard</option></select></div>
        </div>
        <div class="check-row" style="margin-top:12px">
          <input type="checkbox" id="profile-cleared" ${state.profile.cleared ? "checked" : ""} style="accent-color:var(--teal)">
          <label for="profile-cleared">Cleared the Base Game (unlocks post-game content)</label>
        </div>
        <p class="muted small" style="margin-top:10px">Chapter and version only affect guide filters and tips; they do not modify your game save. Spoiler Guard hides later content based on the current chapter set here; update it manually when you reach a new chapter.</p>
      </div>

      <div class="card" style="margin-top:14px">
        <h3>Spoiler Guard</h3>
        <p>When enabled, content is shown only up to your current progress: later chapters, Heroes, Classes, Quests, Unique Monsters, collectibles, and DLC content are hidden; the current chapter's story summary is also collapsed. When disabled, all content is shown.</p>
        <div class="plan-actions" style="margin-top:10px">
          <button type="button" class="btn small ${guardOn() ? "primary" : ""}" id="plan-spoiler-toggle" aria-pressed="${guardOn()}">${guardOn() ? "Spoiler Guard: On" : "Spoiler Guard: Off"}</button>
          <span class="muted small" style="align-self:center">Current progress: ${esc(progressLabel())} · Content: ${esc(contentScopeLabel())}</span>
        </div>
      </div>

      <div class="plan-grid">
        <div class="card">
          <h3>Progress Overview</h3>
          <div class="plan-summary">
            ${[["story", "Main Story Chapters"], ["heroes", "Hero Recruitment"], ["heroesAsc", "Hero Ascension"], ["classes", "Class Unlocks"], ["classesRank", "Class 20"], ["quests", "Quests Completed"], ["monsters", "Unique Monsters Defeated"], ["gems", "Gem Crafting"], ["recipes", "Recipe Unlocks"], ["dlcHeroes", "DLC Heroes"]].map(function (x) {
      const item = p[x[0]];
      const pct = item.total ? Math.round(item.current / item.total * 100) : 0;
      return `<div class="plan-stat"><div class="top"><strong>${x[1]}</strong><span class="count" data-progress-text="${x[0]}">${item.current}/${item.total}</span></div><div class="bar" data-progress="${x[0]}"><span style="width:${pct}%"></span></div></div>`;
    }).join("")}
          </div>
        </div>
        <div class="card">
          <h3>My Favorites</h3>
          <div class="fav-list">${favHtml || `<div class="empty">${favs.length ? "Favorites from later chapters are hidden." : "No favorites yet. Tap ★ on a Hero or Class card to add one."}</div>`}${hiddenFavs ? `<p class="muted small" style="margin-top:8px">${hiddenFavs} more favorites are hidden.</p>` : ""}</div>
        </div>
      </div>

      <div class="card" style="margin-top:14px">
        <h3>Quick Notes</h3>
        <textarea class="notes" id="plan-notes" placeholder="Track your current party, Unique Monsters to hunt, and missing materials…">${esc(state.notes)}</textarea>
        <div class="plan-actions">
          <button type="button" class="btn small primary" id="save-notes">Save Notes</button>
          <span class="muted small" style="align-self:center">Notes save automatically as you type; you can also click the button to save manually.</span>
        </div>
      </div>

      <div class="card" style="margin-top:14px">
        <h3>Backup & Restore</h3>
        <p>Export a JSON file or copy the text to save it. Use import to move your data across browsers / devices.</p>
        <div class="plan-actions">
          <button type="button" class="btn small primary" id="export-json">${icon("download", 15)} Export JSON</button>
          <label class="btn small" style="cursor:pointer">${icon("upload", 15)} Import JSON<input type="file" id="import-json" accept="application/json,.json" style="display:none"></label>
          <button type="button" class="btn small" id="copy-json">Copy JSON</button>
          <button type="button" class="btn small danger" id="reset-plan">Clear All Progress</button>
        </div>
        <textarea class="notes" id="backup-text" style="margin-top:12px;min-height:90px" readonly placeholder="Exported JSON will appear here"></textarea>
      </div>
      <div class="callout" style="margin-top:14px"><strong>Privacy:</strong> This page does not connect to the internet or upload data. Progress, favorites, and notes are stored in this browser's localStorage; clearing browser data will erase them, so exporting regularly is recommended.</div>
    </div>`;
  }

  /* ================= Sources ================= */
  function renderSources() {
    const sourceVisible = function (s) {
      const text = [s.title, s.note].join(" ");
      if (!contentAllowed("expansion") && /伊诺|玛蒂亚|Masha|崭新的未来|扩展票|Expansion Pass|Future Redeemed|\bIno\b/i.test(text)) return false;
      if (!contentAllowed("switch2") && /Shimmer|Heroes' Vault|Switch 2/i.test(text)) return false;
      if (guardOn()) {
        if (currentRank() < 6 && /Shimmer|Heroes' Vault|Switch 2/i.test(text)) return false;
        if (currentRank() < 8 && /崭新的未来|Future Redeemed/i.test(text)) return false;
        if (currentRank() < 3 && /伊诺|\bIno\b/i.test(text)) return false;
        if (currentRank() < 5 && /玛蒂亚|Masha/i.test(text)) return false;
        for (let j = 0; j < safeArray(D.systems.traversal).length; j++) {
          const t = D.systems.traversal[j];
          if (isSpoilerLocked(traversalRank(t)) && t.name && text.indexOf(t.name) !== -1) return false;
        }
        for (let i = 0; i < D.heroes.length; i++) {
          const h = D.heroes[i];
          if (!isSpoilerLocked(heroRank(h))) continue;
          const zh = h.nameZh && text.indexOf(h.nameZh) !== -1;
          const en = h.nameEn && text.toLowerCase().indexOf(String(h.nameEn).toLowerCase()) !== -1;
          if (zh || en) return false;
        }
      }
      return true;
    };
    const sources = D.sources.filter(sourceVisible);
    const coverage = guardOn() || state.profile.content !== "all" ? `<div class="callout"><strong>Coverage:</strong> Shown according to your current progress and content version; content you haven't reached or don't own is hidden.</div>` : `<div class="callout"><strong>Coverage:</strong> Seven Base Game chapters, 22 Heroes, 28 Classes, 99 Unique Monsters, 20 Gems, 20 Recipes, Field Skills, and key Quests; Expansion Pass Waves 1-4; the 2026 Switch 2 Edition and Shimmer.</div>`;
    const allNotes = [{
      text: "This guide is based on the Simplified Chinese version of Xenoblade Chronicles 3. Some translated names differ from Japanese and English guide sites, so the English names are included on the page for reference.",
      rank: 1
    }, {
      text: "New content for the 2026 Switch 2 Edition (Shimmer / Heroes' Vault) is still being completed; Shimmer's Chinese name, Class name, and Ascension details have not yet been officially confirmed in Chinese, so the page marks them as “Provisional Translation / Pending Verification.”",
      rank: 6,
      content: "switch2"
    }, {
      text: "Sources differ on some of the Ascension and prerequisite conditions for Ino and Masha. This page uses “complete the corresponding Quest” as a general hint; check the in-game Quest board for the exact trigger.",
      rank: 5,
      content: "expansion"
    }, {
      text: "Unique Monster data comes from Gamersky's rare monster location list (99 entries); the Soul Hack skill list was not merged entry by entry to avoid mismatches.",
      rank: 1
    }, {
      text: "The Chinese names of Gems, Recipes, and accessories follow the guide site's translations; a few may differ from the in-game text.",
      rank: 1
    }, {
      text: "This guide does not reproduce full walkthrough articles; its walkthrough and advice are independently compiled. Images are used for this fan guide, and copyright belongs to their original authors/publishers.",
      rank: 1
    }];
    const notes = allNotes.filter(function (n) {
      return contentAllowed(n.content || "base") && !isSpoilerLocked(n.rank);
    }).map(function (n) {
      return guardText(n.text);
    });
    return `<div class="page">
      ${pageHead("SOURCES & NOTES", "Sources", "This is an unofficial fan-made guide, not an official publication. Sources are cited wherever possible for factual information; Chinese names follow the in-game text.")}
      ${guardBanner("Later content referenced in source titles is hidden.")}
      ${coverage}
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">REFERENCES</div><h2>Key References</h2></div></div>
        <div class="grid cols-2">
          ${sources.length ? sources.map(function (s) {
      return `<a class="card link-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><div class="tag-row"><span class="pill teal">${esc(s.type || "Reference")}</span></div><h3 style="margin-top:10px">${esc(s.title)}</h3><p>${esc(s.note || "")}</p><span class="go">${esc(s.url)} ↗</span></a>`;
    }).join("") : `<div class="empty">No Sources are available at your current progress and content version.</div>`}
        </div>
        ${sources.length < D.sources.length ? `<p class="muted small" style="margin-top:10px">${D.sources.length - sources.length} more Sources are hidden.</p>` : ""}
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">NOTES</div><h2>Notes & To Verify</h2></div></div>
        <div class="card">${bullets(notes)}${notes.length < allNotes.length ? `<p class="muted small">${allNotes.length - notes.length} more notes are hidden.</p>` : ""}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">VERSION</div><h2>Version Info</h2></div></div>
        <div class="card"><p>Guide version ${esc((D.overview.meta || {}).version || "1.0.0")} · Data updated ${esc((D.overview.meta || {}).updated || "2026-12-22")} · Offline web page + Android WebView APK.</p></div>
      </section>
    </div>`;
  }

  /* ================= Dialogs / search ================= */
  let dialogKind = "";
  function showDialog(html, kind) {
    const dialog = document.getElementById("detail-dialog");
    const content = document.getElementById("detail-content");
    if (!dialog || !content) return;
    dialogKind = kind || "";
    content.innerHTML = html;
    if (!dialog.open) dialog.showModal();
  }
  function closeDialog(dialog) {
    if (dialog && dialog.open) dialog.close();
  }
  function openImageDialog(src, caption) {
    showDialog(`<div style="text-align:center"><img src="${esc(src)}" alt="${esc(caption || "")}" style="max-width:100%;border-radius:12px;border:1px solid var(--line)"><p class="muted small" style="margin-top:12px">${esc(caption || "")}</p></div>`, "image");
  }
  function buildSearchIndex() {
    const idx = [];
    D.heroes.forEach(function (h) {
      idx.push({
        type: "Hero",
        title: h.nameZh,
        sub: [h.nameEn, h.classZh, h.unlockChapter].filter(Boolean).join(" · "),
        page: "heroes",
        id: h.id,
        icon: "users",
        rank: heroRank(h),
        content: h.content || "base"
      });
    });
    D.classes.forEach(function (c) {
      idx.push({
        type: "Class",
        title: c.nameZh,
        sub: c.nameEn + " · " + roleLabel(c.role),
        page: "classes",
        id: c.id,
        icon: "layers",
        rank: classRank(c),
        content: classContent(c)
      });
    });
    D.quests.forEach(function (q) {
      idx.push({
        type: typeLabel(q.type),
        title: q.nameZh,
        sub: (q.chapter || "") + (q.locationZh ? " · " + q.locationZh : ""),
        page: "quests",
        id: q.id,
        icon: "list",
        rank: questRank(q),
        content: questContent(q)
      });
    });
    D.monsters.forEach(function (m) {
      idx.push({
        type: "Unique Monsters",
        title: m.nameZh,
        sub: "Lv" + m.level + " · " + m.regionZh,
        page: "monsters",
        id: m.id,
        icon: "skull",
        rank: monsterRank(m),
        content: "base"
      });
    });
    D.chapters.forEach(function (c) {
      idx.push({
        type: "Chapter",
        title: "Chapter " + c.number + " " + c.titleZh,
        sub: c.titleEn || "",
        page: "story",
        id: String(c.number),
        icon: "book",
        rank: c.number,
        content: "base"
      });
    });
    idx.push({
      type: "Guide",
      title: "Builds",
      sub: "Class, Gem, accessory, and Art/Skill priorities for the main cast and heroes.",
      page: "builds",
      id: "",
      icon: "star",
      rank: 1,
      content: "base"
    });
    safeArray(D.collect.gems).forEach(function (g) {
      idx.push({
        type: "Gems",
        title: g.nameZh,
        sub: g.nameEn,
        page: "collect",
        id: "gems",
        icon: "gem",
        collectTab: "gems",
        rank: 1,
        content: "base"
      });
    });
    safeArray(D.collect.recipes).forEach(function (r) {
      idx.push({
        type: "Cooking",
        title: r.nameZh,
        sub: r.effect,
        page: "collect",
        id: "recipes",
        icon: "sparkles",
        collectTab: "recipes",
        rank: recipeRank(r),
        content: "base"
      });
    });
    return idx;
  }
  let searchIndex = null;
  function openSearch() {
    const dialog = document.getElementById("search-dialog");
    if (!dialog) return;
    if (!searchIndex) searchIndex = buildSearchIndex();
    dialog.showModal();
    const input = document.getElementById("search-input");
    setTimeout(function () {
      if (input) input.focus();
    }, 30);
    runSearch("");
  }
  function runSearch(query) {
    if (!searchIndex) searchIndex = buildSearchIndex();
    const q = String(query || "").trim().toLowerCase();
    const results = document.getElementById("search-results");
    const hint = document.getElementById("search-hint");
    if (!results) return;
    if (!q) {
      hint.textContent = "Type a keyword. Chinese and English names are supported.";
      results.innerHTML = "";
      return;
    }
    const hits = searchIndex.filter(function (x) {
      if (!contentAllowed(x.content || "base")) return false;
      if (isSpoilerLocked(x.rank)) return false;
      return (x.title + " " + x.sub + " " + x.type).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 40);
    hint.textContent = hits.length ? "Found " + hits.length + " results" : "No matching content found";
    results.innerHTML = hits.map(function (x, i) {
      return `<button type="button" class="search-result" data-search-result="${i}" style="text-align:left;border:1px solid transparent"><span class="sr-icon">${icon(x.icon, 15)}</span><span class="sr-body"><strong>${esc(x.title)}</strong><small>${esc(x.sub || "")}</small></span><span class="sr-type">${esc(x.type)}</span></button>`;
    }).join("");
    results._hits = hits;
  }
  function goSearchResult(hit) {
    closeDialog(document.getElementById("search-dialog"));
    if (!hit) return;
    if (hit.page === "collect" && hit.collectTab) ui.collectTab = hit.collectTab;
    if (hit.page === "story" && hit.id) {
      const n = Number(hit.id);
      ui.storyChapter = n;
      if (!state.profile.cleared && n > Number(state.profile.chapter)) {
        state.profile.chapter = n;
        saveState();
        updateProfileLabel();
      }
    }
    if (hit.page === "heroes" || hit.page === "classes" || hit.page === "monsters") navigate(hit.page, hit.id);else navigate(hit.page);
  }
  function toggleSpoilerGuard(force) {
    const next = force === undefined ? !guardOn() : !!force;
    state.spoilerGuard = next;
    ui.storyReveal = {};
    ui.imageReveal = {};
    saveState();
    updateSpoilerUI();
    render(true);
    toast(next ? "Spoiler Guard On" : "Spoiler Guard Off: all content will be shown");
  }

  /* ================= Events ================= */
  document.addEventListener("click", function (e) {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const closeBtn = target.closest("[data-close-dialog]");
    if (closeBtn) {
      const d = closeBtn.closest("dialog");
      closeDialog(d);
      if (d && d.id === "detail-dialog") updateHistory("#/" + current.page, true);
      return;
    }
    const check = target.closest("[data-check]");
    if (check) {
      e.preventDefault();
      e.stopPropagation();
      setChecked(check.dataset.check);
      return;
    }
    const star = target.closest("[data-star]");
    if (star) {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(star.dataset.star);
      return;
    }
    const heroOpen = target.closest("[data-open-hero]");
    if (heroOpen) {
      e.preventDefault();
      openHeroDialog(heroOpen.dataset.openHero);
      return;
    }
    const classOpen = target.closest("[data-open-class]");
    if (classOpen) {
      e.preventDefault();
      openClassDialog(classOpen.dataset.openClass);
      return;
    }
    const monsterOpen = target.closest("[data-open-monster]");
    if (monsterOpen) {
      e.preventDefault();
      openMonsterDialog(monsterOpen.dataset.openMonster);
      return;
    }
    const zoom = target.closest("[data-zoom]");
    if (zoom) {
      e.preventDefault();
      openImageDialog(zoom.dataset.zoom, zoom.dataset.caption);
      return;
    }
    const chapterTab = target.closest("[data-chapter]");
    if (chapterTab) {
      const n = Number(chapterTab.dataset.chapter);
      if (isSpoilerLocked(n)) {
        toast("Spoiler Guard: Unlocked after reaching this chapter");
        return;
      }
      ui.storyChapter = n;
      if (!state.profile.cleared && n > Number(state.profile.chapter)) {
        state.profile.chapter = n;
        saveState();
        updateProfileLabel();
      }
      if (current.page === "story") render();else navigate("story");
      return;
    }
    const revealStory = target.closest("[data-reveal-story]");
    if (revealStory) {
      ui.storyReveal["chapter:" + revealStory.dataset.revealStory] = true;
      render(true);
      return;
    }
    const hideStory = target.closest("[data-hide-story]");
    if (hideStory) {
      delete ui.storyReveal["chapter:" + hideStory.dataset.hideStory];
      render(true);
      return;
    }
    const revealImage = target.closest("[data-reveal-image]");
    if (revealImage) {
      ui.imageReveal[revealImage.dataset.revealImage] = true;
      render(true);
      return;
    }
    const heroRole = target.closest("[data-hero-role]");
    if (heroRole) {
      ui.heroRole = heroRole.dataset.heroRole;
      render(true);
      return;
    }
    const heroContent = target.closest("[data-hero-content]");
    if (heroContent) {
      ui.heroContent = heroContent.dataset.heroContent;
      render(true);
      return;
    }
    const classRole = target.closest("[data-class-role]");
    if (classRole) {
      ui.classRole = classRole.dataset.classRole;
      render(true);
      return;
    }
    const questType = target.closest("[data-quest-type]");
    if (questType) {
      ui.questType = questType.dataset.questType;
      render(true);
      return;
    }
    const monsterBoss = target.closest("[data-monster-boss]");
    if (monsterBoss) {
      ui.monsterBoss = !ui.monsterBoss;
      render(true);
      return;
    }
    const monsterSort = target.closest("[data-monster-sort]");
    if (monsterSort) {
      ui.monsterSort = monsterSort.dataset.monsterSort;
      render(true);
      return;
    }
    const collectTab = target.closest("[data-collect-tab]");
    if (collectTab) {
      ui.collectTab = collectTab.dataset.collectTab;
      render(true);
      return;
    }
    const buildTab = target.closest("[data-build-tab]");
    if (buildTab) {
      ui.buildTab = buildTab.dataset.buildTab;
      render(true);
      return;
    }
    const buildHeroRole = target.closest("[data-build-hero-role]");
    if (buildHeroRole) {
      ui.buildHeroRole = buildHeroRole.dataset.buildHeroRole;
      render(true);
      return;
    }
    const buildClassRole = target.closest("[data-build-class-role]");
    if (buildClassRole) {
      ui.buildClassRole = buildClassRole.dataset.buildClassRole;
      render(true);
      return;
    }
    const buildAccessoryCat = target.closest("[data-build-accessory-cat]");
    if (buildAccessoryCat) {
      ui.buildAccessoryCat = buildAccessoryCat.dataset.buildAccessoryCat;
      render(true);
      return;
    }
    const searchResult = target.closest("[data-search-result]");
    if (searchResult) {
      const results = document.getElementById("search-results");
      const hits = results && results._hits ? results._hits : [];
      goSearchResult(hits[Number(searchResult.dataset.searchResult)]);
      return;
    }
    if (target.closest("#spoiler-toggle") || target.closest("#plan-spoiler-toggle")) {
      toggleSpoilerGuard();
      return;
    }
    if (target.closest("#lang-toggle")) {
      try {
        localStorage.setItem("zenoblade3-lang", IS_EN ? "zh" : "en");
      } catch (e) {}
      location.href = (IS_EN ? "index.html" : "index-en.html") + location.hash;
      return;
    }
    if (target.closest("#theme-toggle")) {
      setTheme(state.theme === "dark" ? "light" : "dark");
      return;
    }
    if (target.closest("#menu-button")) {
      document.body.classList.contains("nav-open") ? closeNav() : openNav();
      return;
    }
    if (target.closest("#nav-shade")) {
      closeNav();
      return;
    }
    if (target.closest("#search-button")) {
      openSearch();
      return;
    }
    if (target.closest("#profile-button")) {
      navigate("plan");
      return;
    }
    if (target.closest("#export-json")) {
      exportJson();
      return;
    }
    if (target.closest("#copy-json")) {
      copyJson();
      return;
    }
    if (target.closest("#reset-plan")) {
      resetPlan();
      return;
    }
    if (target.closest("#save-notes")) {
      saveNotes();
      toast("Note saved");
      return;
    }
  });
  document.addEventListener("input", function (e) {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.id === "hero-search") {
      ui.heroSearch = t.value;
      render(true);
      const input = document.getElementById("hero-search");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      return;
    }
    if (t.id === "class-search") {
      ui.classSearch = t.value;
      render(true);
      const input = document.getElementById("class-search");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      return;
    }
    if (t.id === "quest-search") {
      ui.questSearch = t.value;
      render(true);
      const input = document.getElementById("quest-search");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      return;
    }
    if (t.id === "monster-search") {
      ui.monsterSearch = t.value;
      render(true);
      const input = document.getElementById("monster-search");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      return;
    }
    if (t.id === "build-hero-search") {
      ui.buildHeroSearch = t.value;
      render(true);
      const input = document.getElementById("build-hero-search");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      return;
    }
    if (t.id === "search-input") {
      runSearch(t.value);
      return;
    }
    if (t.id === "plan-notes") {
      state.notes = t.value;
      saveState();
      return;
    }
  });
  document.addEventListener("change", function (e) {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.id === "quest-chapter") {
      ui.questChapter = t.value;
      render(true);
      return;
    }
    if (t.id === "monster-region") {
      ui.monsterRegion = t.value;
      render(true);
      return;
    }
    if (t.id === "profile-chapter") {
      state.profile.chapter = Number(t.value);
      ui.storyChapter = null;
      ui.storyReveal = {};
      saveState();
      updateProfileLabel();
      render(true);
      return;
    }
    if (t.id === "profile-content") {
      state.profile.content = t.value;
      saveState();
      updateProfileLabel();
      render(true);
      return;
    }
    if (t.id === "profile-cleared") {
      state.profile.cleared = !!t.checked;
      ui.storyChapter = null;
      saveState();
      updateProfileLabel();
      render(true);
      return;
    }
    if (t.id === "profile-difficulty") {
      state.profile.difficulty = t.value;
      saveState();
      return;
    }
    if (t.id === "import-json") {
      const file = t.files && t.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        importJson(String(reader.result || ""));
      };
      reader.readAsText(file, "utf-8");
      return;
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (document.body.classList.contains("nav-open")) closeNav();
    }
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = document.activeElement && document.activeElement.tagName || "";
      if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        openSearch();
      }
    }
  });
  document.addEventListener("click", function (e) {
    const dialog = e.target;
    if (dialog instanceof HTMLDialogElement && dialog.open) closeDialog(dialog);
  });
  function saveNotes() {
    const el = document.getElementById("plan-notes");
    if (el) {
      state.notes = el.value;
      saveState();
    }
  }
  function exportJson() {
    saveNotes();
    const text = JSON.stringify(state, null, 2);
    const backup = document.getElementById("backup-text");
    if (backup) backup.value = text;
    try {
      if (window.AndroidGuide && window.AndroidGuide.exportJson) {
        window.AndroidGuide.exportJson("Xenoblade_Chronicles_3_Guide_Plan.json", text);
        toast("JSON exported");
        return;
      }
    } catch (e) {}
    try {
      const blob = new Blob([text], {
        type: "application/json;charset=utf-8"
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Xenoblade_Chronicles_3_Guide_Plan.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1500);
      toast("JSON exported");
    } catch (err) {
      toast("Export failed. Please copy the text below.");
    }
  }
  function copyJson() {
    saveNotes();
    const text = JSON.stringify(state, null, 2);
    const backup = document.getElementById("backup-text");
    if (backup) backup.value = text;
    try {
      if (window.AndroidGuide && window.AndroidGuide.copyText) {
        window.AndroidGuide.copyText(text);
        toast("JSON copied");
        return;
      }
    } catch (e) {}
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast("JSON copied");
      }).catch(function () {
        toast("Copy failed. Please select the text manually.");
      });
    } else {
      if (backup) {
        backup.select();
        document.execCommand("copy");
        toast("JSON copied");
      }
    }
  }
  function importJson(text) {
    try {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object") throw new Error("invalid");
      state.theme = parsed.theme === "light" ? "light" : "dark";
      state.profile = Object.assign({}, DEFAULT_STATE.profile, parsed.profile || {});
      state.spoilerGuard = parsed.spoilerGuard !== false;
      state.checks = parsed.checks && typeof parsed.checks === "object" ? parsed.checks : {};
      state.favorites = parsed.favorites && typeof parsed.favorites === "object" ? parsed.favorites : {};
      state.notes = typeof parsed.notes === "string" ? parsed.notes : "";
      saveState();
      setTheme(state.theme);
      updateProfileLabel();
      render();
      toast("Plan imported");
    } catch (e) {
      toast("Import failed: not a valid JSON backup");
    }
  }
  function resetPlan() {
    if (!confirm("Are you sure you want to clear all progress, favorites, and notes? This cannot be undone.")) return;
    state.checks = {};
    state.favorites = {};
    state.notes = "";
    saveState();
    render();
    toast("All progress cleared");
  }

  /* ================= Boot ================= */
  const PAGES = {
    home: renderHome,
    start: renderStart,
    combat: renderCombat,
    ouroboros: renderOuroboros,
    story: renderStory,
    quests: renderQuests,
    dlc: renderDlc,
    heroes: renderHeroes,
    classes: renderClasses,
    builds: renderBuilds,
    monsters: renderMonsters,
    collect: renderCollect,
    plan: renderPlan,
    sources: renderSources
  };
  let suppressRouteCleanup = false;
  const detailDialogEl = document.getElementById("detail-dialog");
  if (detailDialogEl) {
    detailDialogEl.addEventListener("close", function () {
      if (!suppressRouteCleanup && dialogKind === "detail" && current.detail) {
        updateHistory("#/" + current.page, true);
        current.detail = "";
      }
    });
  }
  window.addEventListener("hashchange", function () {
    suppressRouteCleanup = true;
    closeDialog(document.getElementById("detail-dialog"));
    closeDialog(document.getElementById("search-dialog"));
    render();
    suppressRouteCleanup = false;
  });
  setTheme(state.theme);
  render();
})();
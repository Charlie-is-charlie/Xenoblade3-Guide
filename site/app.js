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
    profile: { chapter: 1, content: "all", difficulty: "normal", cleared: false },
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
    swordfighter: "剑斗士", zephyr: "疾风士", "medic-gunner": "医护铳兵", tactician: "战术士",
    "heavy-guard": "重装卫士", ogre: "破碎士", "flash-fencer": "闪光击剑士", "war-medic": "战地医护员",
    "guardian-commander": "守卫指挥官", thaumaturge: "炼世士", yumsmith: "雅姆匠人",
    "full-metal-jaguar": "全金属猎豹", strategos: "战略士", stalker: "幻弓士", "lone-exile": "孤独流浪者",
    incursor: "攻骑士", "lost-vanguard": "失落尖兵", signifer: "星辉士", soulhacker: "灵魂骇客",
    "martial-artist": "武术家", troubadour: "雅乐士", seraph: "武翔士", "machine-assassin": "机械刺客",
    lifesage: "命巫女", "royal-summoner": "皇家召唤师", "noponic-champion": "诺彭勇者",
    lapidarist: "宝石匠", "lumen-knight": "光辉骑士（暂译）"
  };
  const ROLE_LABELS = { Attacker: "攻击者", Defender: "防御者", Healer: "治疗者", Any: "任意", attacker: "攻击者", defender: "防御者", healer: "治疗者", any: "任意" };
  const ROLE_CLASS = { Attacker: "red", Defender: "blue", Healer: "green", Any: "amber", attacker: "red", defender: "blue", healer: "green", any: "amber" };
  const CONTENT_LABELS = { base: "本体", expansion: "季票", switch2: "Switch 2", all: "全部内容" };
  const TYPE_LABELS = { hero: "英雄", ascension: "觉醒", "side-story": "主角故事", standard: "支线", nopon: "诺彭", colony: "殖民地" };
  const MAIN_NAMES = { noah: "诺亚", mio: "弥央", eunie: "优妮", taion: "泰恩", lanz: "兰兹", sena: "圣奈" };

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
  let current = { page: "home", detail: "" };
  let ui = {
    heroRole: "all", heroContent: "all", heroSearch: "",
    classRole: "all", classSearch: "",
    questType: "all", questChapter: "all", questSearch: "",
    monsterRegion: "all", monsterSearch: "", monsterSort: "level-asc", monsterBoss: false,
    collectTab: "gems", storyChapter: null, storyReveal: {}, imageReveal: {},
    buildTab: "main", buildHeroRole: "all", buildHeroSearch: "",
    buildClassRole: "all", buildAccessoryCat: "all"
  };

  function icon(name, size) {
    const s = size || 18;
    return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function safeArray(v) { return Array.isArray(v) ? v : []; }
  function safeText(v, fallback) { return v == null || v === "" ? (fallback || "") : String(v); }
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
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { toast("无法保存：浏览器存储被禁用"); }
  }
  function toast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 1900);
  }
  function isChecked(key) { return !!state.checks[key]; }
  function setChecked(key, value) {
    if (value === undefined) value = !isChecked(key);
    if (value) state.checks[key] = true; else delete state.checks[key];
    saveState();
    updateCheckUI(key, value);
    updateProgressUI();
  }
  function toggleFavorite(key) {
    if (state.favorites[key]) delete state.favorites[key]; else state.favorites[key] = true;
    saveState();
    document.querySelectorAll('[data-star]').forEach(function (el) {
      if (el.dataset.star === key) el.setAttribute("aria-pressed", String(!!state.favorites[key]));
    });
    toast(state.favorites[key] ? "已加入收藏" : "已取消收藏");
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
    const quests = D.quests.filter(function (q) { return contentAllowed(questContent(q)); });
    function count(list, fn) { return list.filter(fn).length; }
    p.story = { current: count(D.chapters, function (c) { return !!state.checks["chapter:" + c.id]; }), total: D.chapters.length };
    p.heroes = { current: count(heroes, function (h) { return !!state.checks["hero:" + h.id + ":unlocked"]; }), total: heroes.length };
    p.heroesAsc = { current: count(heroes, function (h) { return !!state.checks["hero:" + h.id + ":ascended"]; }), total: heroes.length };
    p.classes = { current: count(classes, function (c) { return !!state.checks["class:" + c.id + ":unlocked"]; }), total: classes.length };
    p.classesRank = { current: count(classes, function (c) { return !!state.checks["class:" + c.id + ":rank20"]; }), total: classes.length };
    p.quests = { current: count(quests, function (q) { return !!state.checks["quest:" + q.id]; }), total: quests.length };
    p.monsters = { current: count(D.monsters, function (m) { return !!state.checks["monster:" + m.id]; }), total: D.monsters.length };
    p.gems = { current: count(safeArray(D.collect.gems), function (g) { return !!state.checks["gem:" + g.id]; }), total: safeArray(D.collect.gems).length };
    p.recipes = { current: count(safeArray(D.collect.recipes), function (r) { return !!state.checks["recipe:" + r.id]; }), total: safeArray(D.collect.recipes).length };
    p.dlcHeroes = { current: count(heroes, function (h) { return h.content && h.content !== "base" && !!state.checks["hero:" + h.id + ":unlocked"]; }), total: count(heroes, function (h) { return h.content && h.content !== "base"; }) };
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
  function roleLabel(role) { return ROLE_LABELS[role] || role || "任意"; }
  function roleClass(role) { return ROLE_CLASS[role] || "amber"; }
  function contentLabel(c) { return CONTENT_LABELS[c] || c || "本体"; }
  function contentPill(c) {
    const cls = c === "expansion" ? "amber" : c === "switch2" ? "violet" : "teal";
    return `<span class="pill ${cls}">${esc(contentLabel(c))}</span>`;
  }
  function typeLabel(t) { return TYPE_LABELS[t] || t || "支线"; }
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
    const h = D.heroes.find(function (x) { return x.id === id; });
    return h ? h.nameZh : "";
  }
  function classById(id) { return D.classes.find(function (c) { return c.id === id; }); }
  function heroById(id) { return D.heroes.find(function (h) { return h.id === id; }); }
  function chapterByNumber(n) { return D.chapters.find(function (c) { return c.number === Number(n); }); }
  function classOwner(c) {
    if (c.heroId) return MAIN_NAMES[c.heroId] || heroName(c.heroId);
    const h = D.heroes.find(function (x) { return x.classId === c.id; });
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
    return h ? (h.content || "base") : "base";
  }
  function chapterOrder(label) {
    const s = String(label || "");
    let m = s.match(/第([一二三四五六七])章/);
    if (m) return "一二三四五六七".indexOf(m[1]) + 1;
    m = s.match(/Chapter\s*([1-7])/i);
    return m ? Number(m[1]) : 99;
  }

  /* ================= Spoiler guard ================= */
  function guardOn() { return state.spoilerGuard !== false; }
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
    while ((m = re.exec(s))) rank = Math.max(rank, "一二三四五六七".indexOf(m[1]) + 1);
    const reEn = /Chapter\s*([1-7])/gi;
    while ((m = reEn.exec(s))) rank = Math.max(rank, Number(m[1]));
    return rank;
  }
  function isSpoilerLocked(rank) {
    if (!guardOn()) return false;
    if (!rank) return false;
    return rank > currentRank();
  }
  function lockLabel(rank) {
    return rank >= 8 ? "通关后" : "第" + rank + "章";
  }
  function unlockAfterLabel(rank) {
    return rank >= 8 ? "通关后" : "第" + rank + "章后";
  }
  function progressLabel() {
    if (state.profile.cleared) return "通关后";
    const ch = chapterByNumber(state.profile.chapter);
    return ch ? "第" + ch.number + "章" : "第1章";
  }
  function contentScopeLabel() {
    const p = state.profile.content || "all";
    if (p === "base") return "本体";
    if (p === "expansion") return "本体 + 扩展票";
    if (p === "switch2") return "本体 + Switch 2 Edition";
    return "本体 + 扩展票 + Switch 2 Edition";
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
  function heroRank(h) { return maxRankFromText(h && h.unlockChapter) || 1; }
  function classRank(c) {
    if (c && c.heroId && MAIN_NAMES[c.heroId]) return 1;
    const h = c && (heroById(c.heroId) || D.heroes.find(function (x) { return x.classId === c.id; }));
    if (h) return heroRank(h);
    return maxRankFromText(c && c.unlock) || 1;
  }
  function questRank(q) { return maxRankFromText(q && q.chapter) || 1; }
  function questContent(q) {
    if (q && q.heroId) {
      const h = heroById(q.heroId);
      if (h) return h.content || "base";
    }
    return (q && q.content) || "base";
  }
  function monsterRank(m) {
    const map = SPOILER.regionRanks || {};
    return map[m && m.regionZh] || 1;
  }
  function heroAscensionRank(h) {
    let rank = maxRankFromText(h && h.ascensionHow);
    const q = D.quests.find(function (x) { return x.type === "ascension" && x.heroId === h.id; });
    if (q) rank = Math.max(rank, questRank(q));
    return rank;
  }
  function classAscensionRank(c) {
    let rank = maxRankFromText(c && c.ascension);
    const h = c && (heroById(c.heroId) || D.heroes.find(function (x) { return x.classId === c.id; }));
    if (h) rank = Math.max(rank, heroAscensionRank(h));
    return rank;
  }
  function recipeRank(r) {
    const map = (SPOILER.collect && SPOILER.collect.recipeRanks) || {};
    return map[r && r.id] || maxRankFromText(r && r.unlock) || 1;
  }
  function regionRank(name) {
    const map = SPOILER.regionRanks || {};
    return map[name] || 1;
  }
  function traversalRank(t) { return maxRankFromText(t && t.unlock) || 1; }
  function allowedHeroes() { return D.heroes.filter(function (h) { return contentAllowed(h.content || "base"); }); }
  function allowedClasses() { return D.classes.filter(function (c) { return contentAllowed(classContent(c)); }); }
  function maskLockedNames(text) {
    if (!guardOn()) return text;
    let out = String(text == null ? "" : text);
    const aliases = {
      melia: ["梅利娅", "梅莉娅", "梅莉亚"],
      alexandria: ["新名", "新明"],
      "riku-manana": ["里克&玛娜娜", "里克", "玛娜娜"]
    };
    const classAliases = {
      "lumen-knight": ["光辉骑士（暂译）", "光辉骑士"]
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
  function guardText(text) { return guardOn() ? maskLockedNames(text) : text; }
  function guardLines(lines) {
    return safeArray(lines).map(function (line) {
      if (guardOn() && maxRankFromText(line) > currentRank()) return "涉及后续章节的说明已隐藏。";
      return guardText(line);
    });
  }
  function lockedPanel(message, compact) {
    return `<div class="spoiler-lock ${compact ? "compact" : ""}">${icon("shield", 18)}<div><strong>剧透防护已开启</strong><p>${esc(message)}</p></div></div>`;
  }
  function guardBanner(text) {
    if (!guardOn()) return "";
    return `<div class="callout teal spoiler-banner">${icon("shield", 16)}<span><strong>剧透防护已开启</strong> · 当前进度：${esc(progressLabel())} · 只显示到当前进度；${esc(text || "可在右上角关闭")}</span></div>`;
  }
  function imageLocked(src) {
    return guardOn() && !state.profile.cleared && !ui.imageReveal[src];
  }
  function guardedImagePanel(src, alt, caption, className) {
    if (imageLocked(src)) {
      return `<div class="image-panel spoiler-image ${className || ""}">${lockedPanel("这张速查表包含全流程职阶、料理或饰品信息，可能剧透后续内容。", true)}<button type="button" class="btn small" data-reveal-image="${esc(src)}">显示完整速查表（含剧透）</button></div>`;
    }
    return imagePanel(src, alt, caption, className);
  }

  /* ================= Router & shell ================= */
  const NAV = [
    { title: "开始", items: [
      { id: "home", label: "攻略总览", icon: "home" },
      { id: "start", label: "新手入门", icon: "compass" },
      { id: "combat", label: "战斗系统", icon: "swords" },
      { id: "ouroboros", label: "衔尾蛇", icon: "ouroboros" }
    ] },
    { title: "流程", items: [
      { id: "story", label: "主线七章", icon: "book" },
      { id: "quests", label: "任务清单", icon: "list" },
      { id: "dlc", label: "DLC 与版本", icon: "sparkles" }
    ] },
    { title: "资料", items: [
      { id: "heroes", label: "英雄与觉醒", icon: "users" },
      { id: "classes", label: "职阶图鉴", icon: "layers" },
      { id: "builds", label: "配装推荐", icon: "star" },
      { id: "monsters", label: "冠名怪", icon: "skull" },
      { id: "collect", label: "宝珠与收集", icon: "gem" }
    ] },
    { title: "工具", items: [
      { id: "plan", label: "我的计划", icon: "check" },
      { id: "sources", label: "资料来源", icon: "link" }
    ] }
  ];
  const PAGE_TITLES = {
    home: "攻略总览", start: "新手入门", combat: "战斗系统", ouroboros: "衔尾蛇",
    story: "主线七章", quests: "任务清单", dlc: "DLC 与版本", heroes: "英雄与觉醒",
    classes: "职阶图鉴", builds: "配装推荐", monsters: "冠名怪", collect: "宝珠与收集", plan: "我的计划", sources: "资料来源"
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
    if (el) el.textContent = PAGE_TITLES[current.page] || "攻略总览";
    document.title = "异度神剑3 攻略 · " + (PAGE_TITLES[current.page] || "攻略总览");
  }
  function updateProfileLabel() {
    const el = document.getElementById("profile-label");
    if (el) el.textContent = progressLabel() + " · " + (state.profile.content === "all" ? "全部" : contentLabel(state.profile.content));
    const badge = document.getElementById("edition-badge-label");
    if (badge) {
      const p = state.profile.content || "all";
      badge.textContent = p === "base" ? "仅本体" : p === "expansion" ? "本体 + 季票" : p === "switch2" ? "本体 + Switch 2" : "本体 + 季票 + Switch 2";
    }
  }
  function updateSpoilerUI() {
    const btn = document.getElementById("spoiler-toggle");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(guardOn()));
    const label = document.getElementById("spoiler-label");
    if (label) label.textContent = !guardOn() ? "剧透防护 关" : (state.profile.cleared ? "剧透防护 通关" : "剧透防护 开");
    btn.title = !guardOn() ? "剧透防护已关闭：显示全部内容" : "剧透防护已开启：隐藏当前进度之后的内容";
  }
  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = state.theme;
    saveState();
    try { if (window.AndroidGuide && window.AndroidGuide.setTheme) window.AndroidGuide.setTheme(state.theme === "light", false); } catch (e) {}
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.setAttribute("aria-label", state.theme === "light" ? "切换至夜间模式" : "切换至日间模式");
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
    if (!raw) return { page: "home", detail: "" };
    const parts = raw.split("/");
    let page = parts[0] || "home";
    if (!PAGE_TITLES[page]) page = "home";
    let detail = "";
    try { detail = decodeURIComponent(parts.slice(1).join("/") || ""); } catch (e) { detail = ""; }
    return { page: page, detail: detail };
  }
  function navigate(page, detail) {
    const hash = "#/" + page + (detail ? "/" + encodeURIComponent(detail) : "");
    if (location.hash === hash) { render(); return; }
    location.hash = hash;
  }
  function updateHistory(hash, replace) {
    if (location.protocol === "file:") return;
    try {
      if (replace) history.replaceState(null, "", hash);
      else history.pushState(null, "", hash);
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
      if (current.page === "heroes") openHeroDialog(current.detail, false);
      else if (current.page === "classes") openClassDialog(current.detail, false);
      else if (current.page === "monsters") openMonsterDialog(current.detail, false);
    }
    if (keepScroll) window.scrollTo({ top: previousScroll, behavior: "auto" });
    else window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ================= Reusable HTML ================= */
  function pageHead(eyebrow, title, lead, actions) {
    return `<div class="page-head"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p class="lead">${esc(lead)}</p></div>${actions ? `<div class="btn-row">${actions}</div>` : ""}</div>`;
  }
  function bullets(items) {
    return `<ul class="check-list">${safeArray(items).map(function (x) { return `<li><span class="dot"></span><span>${esc(x)}</span></li>`; }).join("")}</ul>`;
  }
  function tags(items) {
    return `<div class="tag-row">${safeArray(items).map(function (x) { return `<span class="pill">${esc(x)}</span>`; }).join("")}</div>`;
  }
  function checkButton(key, label, size) {
    return `<button type="button" class="check-btn ${size || ""}" data-check="${esc(key)}" aria-pressed="${isChecked(key) ? "true" : "false"}" aria-label="${esc(label || "标记完成")}" title="${esc(label || "标记完成")}"></button>`;
  }
  function starButton(key, label) {
    return `<button type="button" class="star-btn" data-star="${esc(key)}" aria-pressed="${state.favorites[key] ? "true" : "false"}" aria-label="${esc(label || "收藏")}" title="${esc(label || "收藏")}">★</button>`;
  }
  function rolePill(role) {
    return `<span class="pill ${roleClass(role)}">${esc(roleLabel(role))}</span>`;
  }
  function linkCard(title, text, page, iconName) {
    return `<a class="card link-card" href="#/${page}"><div class="icon">${icon(iconName || "arrow", 20)}</div><h3>${esc(title)}</h3><p>${esc(text)}</p><span class="go">打开 →</span></a>`;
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
      if (s.label === "英雄") return Object.assign({}, s, { value: String(allowedH.length), sub: state.profile.content === "all" ? s.sub : "当前内容版本" });
      if (s.label === "职阶") return Object.assign({}, s, { value: String(allowedC.length), sub: state.profile.content === "all" ? s.sub : "当前内容版本" });
      return s;
    });
    const editions = safeArray(D.overview.editions).filter(function (e) { return e.id === "base" || contentAllowed(e.id); });
    const routes = safeArray(D.overview.routes);
    const routeRanks = (SPOILER.overview && SPOILER.overview.routeRanks) || [];
    const features = safeArray(D.overview.features).filter(function (f) {
      if (f.page === "dlc") return contentAllowed("expansion") || contentAllowed("switch2");
      return true;
    });
    const tips = safeArray(D.overview.tips);
    const tipRanks = (SPOILER.overview && SPOILER.overview.tipRanks) || [];
    const visibleTips = tips.filter(function (t, i) {
      if (!contentAllowed("switch2") && /Shimmer/i.test(t)) return false;
      return !isSpoilerLocked(tipRanks[i] || maxRankFromText(t) || 1);
    });
    const hiddenTips = tips.length - visibleTips.length;
    const tagline = guardOn() || state.profile.content !== "all"
      ? "按你的当前进度与内容版本，查看主线、英雄、职阶与收集要素。"
      : (m.tagline || "从第一章到第七章，从 6 名主角到 22 位英雄、28 个职阶。");
    const scopeText = state.profile.content === "all"
      ? "本攻略覆盖本体、扩展票与 2026 Switch 2 Edition，所有资料本地离线可用。"
      : "本攻略只显示你当前选择的内容版本，所有资料本地离线可用。";
    const chips = ["7 章主线", allowedH.length + " 位英雄", allowedC.length + " 个职阶", "99 只冠名怪"];
    if (contentAllowed("expansion") && contentAllowed("switch2")) chips.push("季票 + Switch 2");
    else if (contentAllowed("expansion")) chips.push("季票");
    else if (contentAllowed("switch2")) chips.push("Switch 2");
    return `<div class="page">
      <section class="hero">
        <div class="hero-content">
          <div class="eyebrow">XENOBLADE CHRONICLES 3 · AIONIOS GUIDE</div>
          <h1>异度神剑3 <span>攻略</span></h1>
          <p>${esc(tagline)} ${esc(scopeText)}</p>
          <div class="hero-actions">
            <a class="btn primary" href="#/story">开始主线</a>
            <a class="btn ghost" href="#/heroes">查看英雄</a>
            <a class="btn ghost" href="#/builds">配装推荐</a>
            <a class="btn ghost" href="#/plan">我的计划</a>
          </div>
          <div class="hero-chips">
            ${chips.map(function (c) { return `<span class="hero-chip">${esc(c)}</span>`; }).join("")}
          </div>
          <div class="hero-note">${esc(contentScopeLabel())} · 资料更新 ${esc(m.updated || "2026-12-22")}</div>
        </div>
      </section>

      ${guardBanner("可在右上角关闭")}

      <div class="stat-grid">
        ${stats.map(function (s) { return `<div class="stat-card"><div class="num">${esc(s.value)}</div><div class="label">${esc(s.label)}</div><div class="sub">${esc(s.sub)}</div></div>`; }).join("")}
      </div>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">YOUR PLAYTHROUGH</div><h2>本周目进度</h2><p>进度只保存在当前浏览器。点右上角「我的计划」可切换章节、版本与难度。</p></div><a class="btn small" href="#/plan">打开计划</a></div>
        <div class="progress-grid">
          ${progressCard("story", "主线章节", "已完成章节", "var(--teal)")}
          ${progressCard("heroes", "英雄招募", "已解锁英雄", "var(--amber)")}
          ${progressCard("classes", "职阶解锁", "已解锁职阶", "var(--violet)")}
          ${progressCard("monsters", "冠名怪", "已击败冠名怪", "var(--red)")}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">EDITIONS</div><h2>三个版本，一份攻略</h2><p>按你拥有的内容筛选英雄与职阶，避免被 DLC 内容剧透。</p></div></div>
        <div class="grid cols-3">
          ${editions.map(function (e) {
            const rank = e.id === "expansion" ? 8 : e.id === "switch2" ? 6 : 1;
            const locked = isSpoilerLocked(rank);
            const pillClass = e.color === "amber" ? "amber" : e.color === "violet" ? "violet" : "teal";
            if (locked) {
              const generic = e.id === "expansion" ? "扩展票追加内容。" : "Switch 2 Edition 追加内容。";
              return `<div class="card spoiler-card"><span class="pill ${pillClass}">${esc(e.name)}</span><h3 style="margin-top:10px">${esc(e.date || "")}</h3><p>${esc(generic)}</p>${lockedPanel("该版本详情将在" + unlockAfterLabel(rank) + "显示。", true)}</div>`;
            }
            return `<div class="card"><span class="pill ${pillClass}">${esc(e.name)}</span><h3 style="margin-top:10px">${esc(e.date || "")}</h3><p>${esc(e.summary || "")}</p>${tags(e.items || [])}</div>`;
          }).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">ROUTE</div><h2>推荐推进路线</h2><p>不追求全收集也能顺畅通关；想全收集则按章节顺路清理。</p></div></div>
        <div class="route-list">
          ${routes.map(function (r, i) {
            const rank = routeRanks[i] || maxRankFromText(r.title) || 1;
            if (isSpoilerLocked(rank)) {
              return `<div class="route-card locked-card"><div class="route-kicker">STEP ${String(i + 1).padStart(2, "0")}</div><h3>后续路线已隐藏</h3><p>将在${esc(unlockAfterLabel(rank))}显示。</p><span class="go">🔒 剧透防护中</span></div>`;
            }
            let routeText = r.text;
            if (!contentAllowed("switch2")) routeText = String(routeText || "").replace(/[^。.]*Shimmer[^。.]*[。.]?/g, "").trim();
            return `<div class="route-card"><div class="route-kicker">STEP ${String(i + 1).padStart(2, "0")}</div><h3>${esc(r.title)}</h3><div class="sub">${esc(r.subtitle)}</div><p>${esc(routeText)}</p>${tags(r.tags || [])}</div>`;
          }).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">WHAT'S INSIDE</div><h2>攻略内容</h2><p>从主线到终盘，从英雄到冠名怪，按需跳转。</p></div></div>
        <div class="feature-grid">
          ${features.map(function (f) {
            let title = guardText(f.title);
            let text = guardText(f.text);
            if (f.page === "heroes") title = allowedH.length + " 位英雄";
            if (f.page === "classes") title = allowedC.length + " 个职阶";
            if (f.page === "dlc") {
              if (state.profile.content === "expansion") text = "扩展票追加英雄、挑战模式与独立剧本的解锁步骤。";
              else if (state.profile.content === "switch2") text = "Switch 2 Edition 新增内容的解锁步骤。";
              else if (guardOn()) text = "扩展票与版本新增内容，按你的进度显示。";
            }
            return linkCard(title, text, f.page, f.icon);
          }).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">TIPS</div><h2>开始前先看这 ${visibleTips.length} 条</h2></div></div>
        <div class="card">${bullets(visibleTips.map(guardText))}</div>
        ${hiddenTips ? `<p class="muted small" style="margin-top:10px">还有 ${hiddenTips} 条提示涉及后续内容，已隐藏。</p>` : ""}
      </section>
    </div>`;
  }

  /* ================= Start ================= */
  function renderStart() {
    const q = safeArray(D.overview.quickStart);
    const quickRanks = (SPOILER.overview && SPOILER.overview.quickStartRanks) || [];
    const visibleQ = q.filter(function (x, i) { return !isSpoilerLocked(quickRanks[i] || maxRankFromText(x.text) || 1); });
    const hiddenQ = q.length - visibleQ.length;
    const timeline = [
      { title: "完成序章与第一章", text: "跟着教学走，熟悉自动攻击、战技、取消与衔尾蛇。每到休息点就保存并升级。" },
      { title: "第二章：解锁系统", text: "职阶转换、连锁攻击、料理、宝珠会陆续开放。先把「野战汤」做出来，练级效率更高。" },
      { title: "第三章：拿英雄与场景技能", text: "优先拿鲁迪（攀墙）、师道（流沙）、泽恩、格雷、新名。英雄越多，职阶选择越多。" },
      { title: "第四章：滑索与殖民地", text: "让叶加入后拿滑索，回头打开之前上不去的区域。开始清理殖民地任务与收藏手册。" },
      { title: "第五章：城市与海图", text: "城市开放后解锁饰品、支线与更多英雄。进入第六章前，把能做的觉醒与 Side Story 清一清。" }
    ];
    const timelineRanks = (SPOILER.overview && SPOILER.overview.timelineRanks) || [];
    const visibleTimeline = timeline.filter(function (x, i) { return !isSpoilerLocked(timelineRanks[i] || 1); });
    const faqs = [
      { q: "我可以随时改难度吗？", a: "可以在设置中调整难度。不同难度会影响战斗体验，但攻略中的路线与收集内容不受影响。" },
      { q: "错过的东西还能补吗？", a: "大部分任务、冠名怪与收集品在通关后仍可补。少数限时/剧情相关的内容会在对应章节提示，建议每章结束前清一清。" },
      { q: "需要练所有职阶吗？", a: "不需要。先练 6～8 个主力职阶，保证 2 攻 2 防 2 疗；其余职阶只为拿精通战技与被动。终盘再补全 20 级。" },
      { q: "英雄觉醒一定要做吗？", a: "想打到 20 级就必须做。觉醒任务还会开放该职阶的 20 级上限，是终盘配装的核心。" },
      { q: "DLC 和 Switch 2 新增内容什么时候打？", a: "", content: "dlc" }
    ];
    const faqRanks = (SPOILER.start && SPOILER.start.faqRanks) || [];
    const visibleFaqs = faqs.map(function (x, i) {
      return { q: x.q, a: x.a, rank: faqRanks[i] || 1, content: x.content || "base" };
    }).filter(function (x) {
      if (x.content === "dlc" && !contentAllowed("expansion") && !contentAllowed("switch2")) return false;
      return !isSpoilerLocked(x.rank);
    }).map(function (x) {
      if (x.content !== "dlc") return x;
      const parts = [];
      if (contentAllowed("expansion")) parts.push("伊诺/玛蒂亚在扩展票内容中可较早开始；《崭新的未来》是独立剧本，建议通关本体后再玩");
      if (contentAllowed("switch2")) parts.push("Shimmer 在第六章后、完成 Heroes' Vault 教学即可开始");
      return { q: x.q, a: parts.join("；") + "。" };
    });
    return `<div class="page">
      ${pageHead("START HERE", "新手入门", "第一次进入艾欧尼翁？先花 5 分钟了解这几件事，能少走很多弯路。")}
      ${guardBanner("可在右上角关闭")}
      <div class="callout teal"><strong>最重要的一条：</strong>主菜单 → 系统 → 训练，可以随时复习战斗教学。看不懂就直接去训练场，不要硬推主线。</div>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">FIRST STEPS</div><h2>开始步骤</h2></div></div>
        <div class="feature-grid">
          ${visibleQ.map(function (x, i) {
            let qtext = guardText(x.text);
            if (!contentAllowed("switch2")) qtext = qtext.replace(/[^。.]*Shimmer[^。.]*[。.]?/g, "").trim();
            return `<div class="card"><div class="eyebrow">${String(i + 1).padStart(2, "0")}</div><h3 style="margin-top:6px">${esc(x.title)}</h3><p>${esc(qtext)}</p><a class="go" style="display:inline-block;margin-top:12px;color:var(--teal);font-size:12px" href="#/${esc(x.page)}">前往 →</a></div>`;
          }).join("")}
        </div>
        ${hiddenQ ? `<p class="muted small" style="margin-top:10px">还有 ${hiddenQ} 个后续步骤已隐藏。</p>` : ""}
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">FIRST 10 HOURS</div><h2>前 10 小时路线</h2></div></div>
        <div class="card">
          <div class="timeline">
            ${visibleTimeline.map(function (x, i) {
              const num = String(timeline.indexOf(x) + 1).padStart(2, "0");
              return `<div class="timeline-item"><div class="timeline-num">${num}</div><div class="timeline-body"><h3>${esc(x.title)}</h3><p>${esc(guardText(x.text))}</p></div></div>`;
            }).join("")}
          </div>
        </div>
        ${visibleTimeline.length < timeline.length ? `<p class="muted small" style="margin-top:10px">后续章节路线已隐藏。</p>` : ""}
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">SYSTEMS</div><h2>你会遇到的系统</h2></div></div>
        <div class="grid cols-3">
          <div class="card"><h3>休息点</h3><p>保存、升级、料理、宝珠熔炼、讨论情报、调整时间。看到新情报就回休息点讨论，很多支线由此触发。</p></div>
          <div class="card"><h3>殖民地</h3><p>殖民地有商店、食堂、任务板与收藏手册。提升殖民地羁绊会解锁更多交换与任务。</p></div>
          <div class="card"><h3>职阶</h3><p>每个英雄带来一个职阶。先用继承者练到 10 级，再完成觉醒任务把上限提到 20 级。</p></div>
          <div class="card"><h3>宝珠</h3><p>休息点制作，全队共用，每个角色最多装备 3 个。按职阶切换，不要一套用到死。</p></div>
          <div class="card"><h3>料理</h3><p>提供限时经验/掉落/金币加成。进 BOSS 战前再吃；没食材可用诺彭硬币应急。</p></div>
          <div class="card"><h3>诺彭硬币</h3><p>银/金硬币用于交换、料理、宝珠。前期不要全部花在料理上，优先留给交换与宝珠。</p></div>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><div><div class="eyebrow">FAQ</div><h2>常见问题</h2></div></div>
        ${visibleFaqs.map(function (x) { return `<details class="accordion"><summary>${esc(x.q)}</summary><div class="accordion-body">${esc(x.a)}</div></details>`; }).join("")}
      </section>
    </div>`;
  }

  /* ================= Story ================= */
  function renderStory() {
    if (!D.chapters.length) return `<div class="page">${pageHead("STORY", "主线七章", "章节数据正在整理。")}<div class="empty">暂无章节数据。</div></div>`;
    let n = Number(ui.storyChapter) || Number(state.profile.chapter) || 1;
    if (guardOn() && n > currentRank()) n = currentRank();
    let ch = chapterByNumber(n) || D.chapters[0];
    const tabs = D.chapters.map(function (c) {
      const locked = isSpoilerLocked(c.number);
      return `<button type="button" class="chapter-tab" data-chapter="${c.number}" aria-selected="${c.number === ch.number}" ${locked ? 'disabled aria-disabled="true"' : ""}>第${c.number}章${locked ? "" : " " + esc(c.titleZh)}</button>`;
    }).join("");
    const revealKey = "chapter:" + ch.id;
    const revealed = !guardOn() || !!state.profile.cleared || !!ui.storyReveal[revealKey];
    const cards = D.chapters.map(function (c) {
      if (isSpoilerLocked(c.number)) {
        return `<div class="card link-card locked-card" aria-disabled="true"><div class="eyebrow">CHAPTER ${String(c.number).padStart(2, "0")}</div><h3 style="margin-top:6px">第${c.number}章</h3><p>到达该章后显示标题与概要。</p><span class="go">🔒 剧透防护中</span></div>`;
      }
      const cRevealed = !guardOn() || !!state.profile.cleared || !!ui.storyReveal["chapter:" + c.id] || c.number < currentRank();
      const snippet = cRevealed ? `${esc(String(c.summary || "").slice(0, 92))}…` : "本章概要已折叠，选择显示后查看。";
      return `<button type="button" class="card link-card" data-chapter="${c.number}" style="text-align:left;cursor:pointer;border:1px solid var(--line)"><div class="eyebrow">CHAPTER ${String(c.number).padStart(2, "0")}</div><h3 style="margin-top:6px">${esc(c.titleZh)}</h3><p>${snippet}</p><span class="go">${isChecked("chapter:" + c.id) ? "✓ 已完成" : "查看章节 →"}</span></button>`;
    }).join("");
    const lead = guardOn()
      ? (state.profile.cleared ? "已通关：全部章节可查看。" : "剧透防护已开启：只显示到" + progressLabel() + "。后续章节已锁定；当前章节的剧情概要与攻略默认折叠，点击后才会显示。")
      : "每章的目标、BOSS、解锁与避坑提示。选择章节可查看对应内容。";
    return `<div class="page">
      ${pageHead("MAIN STORY", "主线七章", lead)}
      ${guardBanner("后续章节不会出现在可选列表中")}
      <div class="chapter-tabs" role="tablist">${tabs}</div>
      <section class="chapter-hero">
        <div class="eyebrow">CHAPTER ${String(ch.number).padStart(2, "0")} · ${esc(ch.titleEn || "")}</div>
        <h2>第${ch.number}章 · ${esc(ch.titleZh)}</h2>
        ${revealed
          ? `<p class="summary">${esc(ch.summary)}</p>`
          : `<div class="spoiler-lock">${icon("shield", 18)}<div><strong>本章内容已折叠</strong><p>剧情概要、BOSS、解锁与避坑提示可能包含本章剧透，确认后再显示。</p><button type="button" class="btn small primary" data-reveal-story="${esc(ch.id)}">显示本章剧情与攻略（含剧透）</button></div></div>`}
        <div class="chapter-meta">
          <span class="pill teal">${esc(ch.titleEn || "")}</span>
          ${ch.sourcePages ? `<span class="pill">来源页 ${esc(ch.sourcePages.join(" / "))}</span>` : ""}
          <span class="check-row">${checkButton("chapter:" + ch.id, "标记本章完成", "sm")}<label>标记本章完成</label></span>
          ${guardOn() && revealed && !state.profile.cleared ? `<button type="button" class="btn small" data-hide-story="${esc(ch.id)}">隐藏本章剧透</button>` : ""}
        </div>
      </section>
      ${revealed ? `<div class="chapter-grid">
        <div class="panel"><h3>本章目标</h3>${bullets(ch.objectives || [])}</div>
        <div>
          <div class="panel"><h3>主要 BOSS</h3>${safeArray(ch.bosses).length ? safeArray(ch.bosses).map(function (b) { return `<div class="boss-item"><strong>${esc(b.nameZh || b.name || "")}</strong><p>${esc(b.note || "")}</p></div>`; }).join("") : `<p class="muted">本章没有额外 BOSS 记录。</p>`}</div>
          <div class="panel" style="margin-top:14px"><h3>本章解锁</h3>${safeArray(ch.unlocks).length ? bullets(ch.unlocks) : `<p class="muted">以主线实际解锁为准。</p>`}</div>
          <div class="panel" style="margin-top:14px"><h3>避坑提示</h3>${bullets(ch.tips || [])}</div>
        </div>
      </div>` : ""}
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">ALL CHAPTERS</div><h2>全章节一览</h2></div></div>
        <div class="route-list">${cards}</div>
      </section>
      <div class="callout teal" style="margin-top:22px"><strong>提示：</strong>本章节为流程摘要，具体宝箱、支线分支与收集路线请结合「任务清单」「宝珠与收集」「冠名怪」页面一起使用。</div>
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
    const lead = guardOn()
      ? "剧透防护已开启：只显示到" + progressLabel() + "。未到达章节的英雄会显示为锁定卡片，名称与立绘不会提前出现。"
      : "共 " + total + " 位英雄（按当前内容版本）。点击卡片查看招募、觉醒与继承者。";
    return `<div class="page">
      ${pageHead("HEROES", "英雄与觉醒", lead, `<a class="btn small" href="#/builds">看配装推荐</a>`)}
      ${guardBanner("后续英雄不会出现在搜索结果里")}
      <div class="filter-bar">
        <span class="filter-label">定位</span>
        ${["all", "attacker", "defender", "healer", "any"].map(function (r) { return `<button type="button" class="filter-chip" data-hero-role="${r}" aria-pressed="${ui.heroRole === r}">${r === "all" ? "全部" : roleLabel(r)}</button>`; }).join("")}
        <span class="filter-label" style="margin-left:8px">版本</span>
        ${["all", "base", "expansion", "switch2"].map(function (c) { return `<button type="button" class="filter-chip" data-hero-content="${c}" aria-pressed="${ui.heroContent === c}">${c === "all" ? "全部" : contentLabel(c)}</button>`; }).join("")}
        <label class="filter-search">${icon("search", 16)}<input id="hero-search" type="search" placeholder="搜索英雄 / 职阶 / 任务" value="${esc(ui.heroSearch)}"></label>
        <span class="result-count">${list.length} / ${total} 位</span>
      </div>
      <div class="hero-grid">
        ${list.length ? list.map(function (h) {
          const key = "hero:" + h.id;
          if (isSpoilerLocked(heroRank(h))) {
            return `<article class="hero-card locked-card">
              <div class="locked-icon">${icon("shield", 30)}</div>
              <div class="hero-body">
                <div class="hero-name"><strong>未解锁英雄</strong></div>
                <div class="hero-class">将在${esc(unlockAfterLabel(heroRank(h)))}显示</div>
                <div class="card-tags"><div class="tag-row"><span class="pill">剧透防护中</span></div></div>
              </div>
            </article>`;
          }
          return `<article class="hero-card">
            ${h.content && h.content !== "base" ? `<span class="content-flag">${contentPill(h.content)}</span>` : ""}
            <button type="button" class="star-btn" data-star="${esc(key)}" aria-pressed="${state.favorites[key] ? "true" : "false"}" aria-label="收藏 ${esc(h.nameZh)}" title="收藏">★</button>
            <button type="button" class="check-btn check-overlay" data-check="${esc("hero:" + h.id + ":unlocked")}" aria-pressed="${isChecked("hero:" + h.id + ":unlocked") ? "true" : "false"}" aria-label="标记 ${esc(h.nameZh)} 已招募" title="已招募"></button>
            <button type="button" class="portrait" data-open-hero="${esc(h.id)}" aria-label="查看 ${esc(h.nameZh)}" style="display:block;width:100%;border:0;padding:0;background:none;text-align:left">
              <img src="${esc(heroImage(h))}" alt="${esc(h.nameZh)}" loading="lazy">
            </button>
            <div class="hero-body">
              <div class="hero-name"><strong>${esc(h.nameZh)}</strong><small>${esc(h.nameEn && h.nameEn !== h.nameZh ? h.nameEn : "")}</small></div>
              <div class="hero-class">${esc(joinUnique(h.classZh || classById(h.classId)?.nameZh || "", h.classEn || classById(h.classId)?.nameEn || "", " · "))}</div>
              <div class="card-tags"><div class="tag-row">${rolePill(h.role)}<span class="pill">${esc(h.unlockChapter || "任意章节")}</span></div></div>
            </div>
          </article>`;
        }).join("") : `<div class="empty" style="grid-column:1/-1">没有符合条件的英雄。试试清空搜索或切换版本筛选。</div>`}
      </div>
      <div class="callout" style="margin-top:22px"><strong>关于觉醒：</strong>英雄职阶上限从 10 级提升到 20 级需要完成对应的觉醒任务。部分觉醒任务要求继承者先把该职阶练到 10 级，并满足殖民地任务前置。</div>
    </div>`;
  }

  function openHeroDialog(id, push) {
    const h = heroById(id);
    if (!h) { toast("没有找到这位英雄"); return; }
    if (isSpoilerLocked(heroRank(h))) {
      const rank = heroRank(h);
      const lockedHtml = `<div class="detail-body" style="margin-top:0">
        <div class="eyebrow">HERO</div>
        <h2 id="detail-title">未解锁英雄</h2>
        ${lockedPanel("该英雄将在" + unlockAfterLabel(rank) + "显示。剧透防护开启时不会展示名称、立绘与招募信息。")}
      </div>`;
      showDialog(lockedHtml, "detail");
      if (push !== false) { updateHistory("#/heroes", true); current.detail = ""; }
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
          <span class="check-row">${checkButton(key + ":unlocked", "已招募")}<label>已招募</label></span>
          <span class="check-row">${checkButton(key + ":ascended", "已觉醒")}<label>已觉醒</label></span>
          <span class="check-row">${checkButton(key + ":rank20", "职阶 20 级")}<label>职阶 20 级</label></span>
          ${starButton(key, "收藏英雄")}
        </div>
      </div>
    </div>
    <div class="detail-body">
      <h3>职阶</h3>
      <div class="detail-grid">
        <div class="kv"><div class="k">职阶</div><div class="v">${esc(joinUnique(h.classZh || c?.nameZh || "", h.classEn || c?.nameEn || "", " / "))}</div></div>
        <div class="kv"><div class="k">定位</div><div class="v">${esc(roleLabel(h.role))}</div></div>
        <div class="kv"><div class="k">继承者</div><div class="v">${esc(h.inheritor || "任选")}</div></div>
        <div class="kv"><div class="k">内容版本</div><div class="v">${esc(contentLabel(h.content || "base"))}</div></div>
      </div>
      <h3>招募</h3>
      <div class="kv"><div class="k">任务</div><div class="v">${esc(h.unlockQuestZh || "主线 / 支线解锁")}${h.unlockQuestEn ? ` · ${esc(h.unlockQuestEn)}` : ""}</div></div>
      <p style="margin-top:8px">${esc(h.unlockHow || "跟随任务指引完成即可。")}</p>
      <h3>觉醒</h3>
      ${ascLocked
        ? lockedPanel("觉醒任务与条件将在" + unlockAfterLabel(ascRank) + "显示。")
        : `<div class="kv"><div class="k">觉醒任务</div><div class="v">${esc(h.ascensionQuestZh || "待核实")}${h.ascensionQuestEn ? ` · ${esc(h.ascensionQuestEn)}` : ""}</div></div>
           <p style="margin-top:8px">${esc(h.ascensionHow || "完成对应觉醒任务后，该英雄与职阶上限提升至 20 级。")}</p>`}
      ${c ? `<h3>职阶提示</h3><p>${esc(c.notes || "")}</p>` : ""}
      <div class="btn-row" style="margin-top:18px">${c ? `<button type="button" class="btn small" data-open-class="${esc(c.id)}">查看职阶详情</button>` : ""}<a class="btn small" href="#/classes">职阶图鉴</a><a class="btn small" href="#/builds">配装推荐</a></div>
    </div>`;
    showDialog(html, "detail");
    if (push !== false) { updateHistory("#/heroes/" + encodeURIComponent(h.id), false); current.detail = h.id; }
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
    const lead = guardOn()
      ? "剧透防护已开启：只显示到" + progressLabel() + "。未到达章节的职阶会显示为锁定卡片，名称与说明不会提前出现。"
      : "共 " + total + " 个职阶（按当前内容版本）。查看定位、解锁、觉醒与核心战技。";
    return `<div class="page">
      ${pageHead("CLASSES", "职阶图鉴", lead, `<a class="btn small" href="#/builds">职阶精通推荐</a>`)}
      ${guardBanner("后续职阶不会出现在搜索结果里")}
      <div class="filter-bar">
        <span class="filter-label">定位</span>
        ${["all", "attacker", "defender", "healer", "any"].map(function (r) { return `<button type="button" class="filter-chip" data-class-role="${r}" aria-pressed="${ui.classRole === r}">${r === "all" ? "全部" : roleLabel(r)}</button>`; }).join("")}
        <label class="filter-search">${icon("search", 16)}<input id="class-search" type="search" placeholder="搜索职阶 / 英雄" value="${esc(ui.classSearch)}"></label>
        <span class="result-count">${list.length} / ${total} 个</span>
      </div>
      <div class="class-grid">
        ${list.length ? list.map(function (c) {
          const key = "class:" + c.id;
          if (isSpoilerLocked(classRank(c))) {
            return `<article class="class-card locked-card">
              <div class="class-top"><div><h3>未解锁职阶</h3><div class="class-en">???</div></div></div>
              <div class="tag-row" style="margin-top:8px"><span class="pill">剧透防护中</span></div>
              <p class="class-desc">将在${esc(unlockAfterLabel(classRank(c)))}显示。</p>
            </article>`;
          }
          return `<article class="class-card">
            <div class="class-top"><div><h3>${esc(c.nameZh)}</h3><div class="class-en">${esc(c.nameEn && c.nameEn !== c.nameZh ? c.nameEn : "")}</div></div><button type="button" class="star-btn" data-star="${esc(key)}" aria-pressed="${state.favorites[key] ? "true" : "false"}" aria-label="收藏 ${esc(c.nameZh)}" title="收藏">★</button></div>
            <div class="tag-row" style="margin-top:8px">${rolePill(c.role)}${classContent(c) !== "base" ? contentPill(classContent(c)) : ""}</div>
            <p class="class-desc">${esc(c.notes || "")}</p>
            <div class="class-owner">${esc(classOwnerLine(c) || "初始职阶")}</div>
            <div class="tag-row">${safeArray(c.keySkills).slice(0, 2).map(function (s) { return `<span class="pill">${esc(s)}</span>`; }).join("")}</div>
            <div style="margin-top:12px" class="check-row">${checkButton(key + ":unlocked", "已解锁", "sm")}<label>已解锁</label>${checkButton(key + ":rank20", "已 20 级", "sm")}<label>已 20 级</label></div>
          </article>`;
        }).join("") : `<div class="empty" style="grid-column:1/-1">没有符合条件的职阶。</div>`}
      </div>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">QUICK REFERENCE</div><h2>职阶速查表</h2><p>战技、精通战技与天赋战技中文名速查；点击图片可放大。</p></div></div>
        ${guardedImagePanel("assets/tables/class-arts.jpg", "职阶战技速查表", "职阶战技 / 精通战技 / 天赋战技速查（来源：游民星空）")}
        ${guardedImagePanel("assets/tables/class-passives.jpg", "职阶被动技能速查表", "职阶固有技能 / 精通技能 / 简介（来源：游民星空）")}
      </section>
    </div>`;
  }
  function openClassDialog(id, push) {
    const c = classById(id);
    if (!c) { toast("没有找到这个职阶"); return; }
    if (isSpoilerLocked(classRank(c))) {
      const rank = classRank(c);
      const lockedHtml = `<div class="detail-body" style="margin-top:0">
        <div class="eyebrow">CLASS</div>
        <h2 id="detail-title">未解锁职阶</h2>
        ${lockedPanel("该职阶将在" + unlockAfterLabel(rank) + "显示。剧透防护开启时不会展示名称、所属英雄与技能。")}
      </div>`;
      showDialog(lockedHtml, "detail");
      if (push !== false) { updateHistory("#/classes", true); current.detail = ""; }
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
          <span class="check-row">${checkButton(key + ":unlocked", "已解锁")}<label>已解锁</label></span>
          <span class="check-row">${checkButton(key + ":rank20", "已 20 级")}<label>已 20 级</label></span>
          ${starButton(key, "收藏职阶")}
        </div>
      </div>
    </div>
    <div class="detail-body">
      <h3>基础信息</h3>
      <div class="detail-grid">
        <div class="kv"><div class="k">英雄</div><div class="v">${esc(owner || "初始职阶")}</div></div>
        <div class="kv"><div class="k">定位</div><div class="v">${esc(roleLabel(c.role))}</div></div>
        <div class="kv"><div class="k">解锁</div><div class="v">${esc(c.unlock || "初始")}</div></div>
        <div class="kv"><div class="k">觉醒 / 20 级</div><div class="v">${ascLocked ? "剧透防护中：将在" + esc(unlockAfterLabel(ascRank)) + "显示" : esc(c.ascension || "待核实")}</div></div>
      </div>
      <h3>核心被动 / 精通技能</h3>
      ${safeArray(c.keySkills).length ? bullets(c.keySkills) : `<p class="muted">暂无整理。</p>`}
      <h3>代表战技</h3>
      ${safeArray(c.keyArts).length ? bullets(c.keyArts) : `<p class="muted">暂无整理。</p>`}
      <div class="callout teal" style="margin-top:16px"><strong>配装提示：</strong>先用继承者练到 10 级，再完成觉醒任务。宝珠按当前职阶切换；需要副职阶战技时，优先练能补足队伍短板的职阶。</div>
      <div class="btn-row" style="margin-top:12px"><a class="btn small" href="#/builds">看配装推荐</a></div>
    </div>`;
    showDialog(html, "detail");
    if (push !== false) { updateHistory("#/classes/" + encodeURIComponent(c.id), false); current.detail = c.id; }
  }

  /* ================= Builds ================= */
  function gemById(id) {
    return safeArray(D.collect.gems).find(function (g) { return g.id === id; });
  }
  function gemPill(id) {
    const g = gemById(id);
    return g ? `<span class="pill teal" title="${esc(g.effect)}">${esc(g.nameZh)}</span>` : `<span class="pill">${esc(id)}</span>`;
  }
  function gemPills(ids) { return safeArray(ids).map(gemPill).join(""); }
  function buildAccessory(name) {
    return safeArray(D.builds.accessories).find(function (a) { return a.name === name; });
  }
  function accessoryPill(name) {
    const a = buildAccessory(name);
    return `<span class="pill" title="${esc(a ? a.effect : "")}">${esc(name)}</span>`;
  }
  function accessoryPills(names) { return safeArray(names).map(accessoryPill).join(""); }
  function buildList(items) {
    return `<ul class="build-list">${safeArray(items).map(function (x) { return `<li>${esc(guardText(x))}</li>`; }).join("")}</ul>`;
  }
  function buildClassPill(id) {
    const c = classById(id);
    if (!c || !contentAllowed(classContent(c)) || isSpoilerLocked(classRank(c))) return "";
    return `<span class="pill teal">${esc(c.nameZh)}</span>`;
  }
  function buildGemBlock(ids) { return `<div><h4>宝珠</h4><div class="tag-row">${gemPills(ids)}</div></div>`; }
  function buildAccessoryBlock(names) { return `<div><h4>饰品</h4><div class="tag-row">${accessoryPills(names)}</div></div>`; }
  function buildListBlock(title, items) { return `<div><h4>${esc(title)}</h4>${buildList(items)}</div>`; }
  function buildTextBlock(text) { return `<p class="build-text">${esc(guardText(text || ""))}</p>`; }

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
    const altHtml = altClasses.length ? `<div class="tag-row" style="margin-top:8px"><span class="muted small">备选：</span>${altClasses.map(function (c) { return `<span class="pill teal">${esc(c.nameZh)}</span>`; }).join("")}</div>` : "";
    const starterBlock = starter && !starterLocked ? `<div class="build-section">
        <h4>开荒配装 · ${esc(starter.nameZh)}</h4>
        <div class="build-grid">
          ${buildGemBlock(sb.gems)}
          ${buildAccessoryBlock(sb.accessories)}
          ${buildListBlock("优先战技", sb.arts)}
          ${buildListBlock("优先技能", sb.skills)}
        </div>
        ${buildTextBlock(sb.playstyle)}
        ${buildTextBlock(sb.team)}
      </div>` : `<div class="build-section">${lockedPanel("开荒职阶尚未解锁或未拥有。", true)}</div>`;
    const bestBlock = !best ? `<div class="build-section"><div class="empty">成型配装资料整理中。</div></div>` : bestLocked ? `<div class="build-section"><h4>成型推荐</h4>${lockedPanel("成型职阶与配装将在" + unlockAfterLabel(classRank(best)) + "显示。", true)}</div>` : `<div class="build-section">
        <h4>成型推荐 · ${esc(best.nameZh)}</h4>
        <div class="tag-row">${rolePill(best.role)}</div>
        ${entry.bestReason ? `<p class="build-text">${esc(guardText(entry.bestReason))}</p>` : ""}
        <div class="build-grid" style="margin-top:10px">
          ${buildGemBlock(bb.gems)}
          ${buildAccessoryBlock(bb.accessories)}
          ${buildListBlock("推荐精通战技", bb.masterArts)}
          ${buildListBlock("推荐精通技能", bb.masterSkills)}
        </div>
        ${buildTextBlock(bb.playstyle)}
        ${buildTextBlock(bb.team)}
        ${altHtml}
      </div>`;
    return `<article class="build-card main-build">
      <div class="build-head">
        <div><div class="eyebrow">MAIN CHARACTER</div><h3>${esc(entry.nameZh)}</h3><div class="build-sub">${starter ? esc(starter.nameZh) + " · " : ""}${starter ? rolePill(starter.role) : ""}</div></div>
        <span class="pill">${guardOn() ? "当前进度" : "全量"}</span>
      </div>
      ${starterBlock}
      ${bestBlock}
      <div class="btn-row" style="margin-top:12px">
        ${starter && !starterLocked ? `<button type="button" class="btn small" data-open-class="${esc(starter.id)}">开荒职阶详情</button>` : ""}
        ${best && !bestLocked ? `<button type="button" class="btn small" data-open-class="${esc(best.id)}">成型职阶详情</button>` : ""}
      </div>
    </article>`;
  }
  function renderBuildsMain() {
    const list = safeArray(D.builds.mainCharacters);
    if (!list.length) return `<div class="empty">配装数据整理中。</div>`;
    return `<div class="build-hero-grid">${list.map(renderMainBuildCard).join("")}</div>`;
  }

  function renderBuildHeroes() {
    const map = {};
    safeArray(D.builds.heroes).forEach(function (x) { map[x.id] = x; });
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
    const hidden = D.heroes.filter(function (h) { return contentAllowed(h.content || "base") && isSpoilerLocked(heroRank(h)); }).length;
    return `<div class="filter-bar">
        <span class="filter-label">定位</span>
        ${["all", "attacker", "defender", "healer", "any"].map(function (r) { return `<button type="button" class="filter-chip" data-build-hero-role="${r}" aria-pressed="${ui.buildHeroRole === r}">${r === "all" ? "全部" : roleLabel(r)}</button>`; }).join("")}
        <label class="filter-search">${icon("search", 16)}<input id="build-hero-search" type="search" placeholder="搜索角色 / 职阶 / 打法" value="${esc(ui.buildHeroSearch)}"></label>
        <span class="result-count">${list.length} / ${total} 位</span>
      </div>
      <p class="muted small" style="margin-top:10px">饰品只显示名称，效果见「饰品速查」；宝珠效果见「宝珠与收集」。点击「角色详情」可看招募与觉醒。</p>
      <div class="build-hero-grid" style="margin-top:14px">
        ${list.length ? list.map(function (h) {
          if (isSpoilerLocked(heroRank(h))) {
            return `<article class="build-card hero-build locked-card"><div class="build-head"><div><h3>未解锁角色</h3><div class="build-sub">将在${esc(unlockAfterLabel(heroRank(h)))}显示</div></div></div></article>`;
          }
          const bd = map[h.id] || {};
          const c = classById(h.classId);
          return `<article class="build-card hero-build">
            <div class="build-head">
              <div><div class="eyebrow">${esc(contentLabel(h.content || "base"))}</div><h3>${esc(h.nameZh)}</h3><div class="build-sub">${esc(h.classZh || c?.nameZh || "")} · ${rolePill(h.role)} · ${esc(h.unlockChapter || "")}</div></div>
              <button type="button" class="btn small" data-open-hero="${esc(h.id)}">角色详情</button>
            </div>
            <div class="build-grid" style="margin-top:12px">
              ${buildGemBlock(bd.gems)}
              ${buildAccessoryBlock(bd.accessories)}
              ${buildListBlock("优先战技", bd.arts)}
              ${buildListBlock("优先技能", bd.skills)}
            </div>
            ${buildTextBlock(bd.playstyle)}
            ${buildTextBlock(bd.team)}
            ${c ? `<div class="btn-row" style="margin-top:10px"><button type="button" class="btn small" data-open-class="${esc(c.id)}">职阶详情</button></div>` : ""}
          </article>`;
        }).join("") : `<div class="empty" style="grid-column:1/-1">没有符合条件的配装。试试清空搜索或切换定位。</div>`}
      </div>
      ${hidden ? `<p class="muted small" style="margin-top:10px">还有 ${hidden} 位角色因剧透防护已隐藏。</p>` : ""}`;
  }

  function renderBuildClasses() {
    const map = {};
    safeArray(D.builds.classes).forEach(function (x) { map[x.id] = x; });
    const list = allowedClasses().filter(function (c) {
      if (isSpoilerLocked(classRank(c))) return false;
      if (ui.buildClassRole !== "all" && String(c.role).toLowerCase() !== ui.buildClassRole) return false;
      return true;
    });
    const hidden = D.classes.filter(function (c) { return contentAllowed(classContent(c)) && isSpoilerLocked(classRank(c)); }).length;
    return `<div class="filter-bar">
        <span class="filter-label">定位</span>
        ${["all", "attacker", "defender", "healer", "any"].map(function (r) { return `<button type="button" class="filter-chip" data-build-class-role="${r}" aria-pressed="${ui.buildClassRole === r}">${r === "all" ? "全部" : roleLabel(r)}</button>`; }).join("")}
        <span class="result-count">${list.length} 个</span>
      </div>
      <div class="callout" style="margin-top:14px"><strong>怎么读：</strong>「可继承战技」是该职阶练到 1/10 级后可给其他职阶用的精通战技；「可继承技能」是 5/10 级的精通技能。具体数值以游戏内为准；DLC 职阶的推荐待核实。</div>
      <div class="table-wrap" style="margin-top:14px">
        <table>
          <thead><tr><th>职阶</th><th style="width:76px">定位</th><th>可继承战技</th><th>可继承技能</th><th>用法</th><th style="width:64px">操作</th></tr></thead>
          <tbody>
            ${list.length ? list.map(function (c) {
              const bd = map[c.id] || {};
              const arts = safeArray(bd.masterArts).length ? `<div class="tag-row">${bd.masterArts.map(function (x) { return `<span class="pill">${esc(x)}</span>`; }).join("")}</div>` : `<span class="muted small">待核实</span>`;
              const skills = safeArray(bd.masterSkills).length ? `<div class="tag-row">${bd.masterSkills.map(function (x) { return `<span class="pill">${esc(x)}</span>`; }).join("")}</div>` : `<span class="muted small">待核实</span>`;
              return `<tr>
              <td><strong>${esc(c.nameZh)}</strong><div class="muted small">${esc(c.nameEn && c.nameEn !== c.nameZh ? c.nameEn : "")}</div></td>
                <td>${rolePill(c.role)}</td>
                <td>${arts}</td>
                <td>${skills}</td>
                <td>${esc(guardText(bd.use || c.notes || ""))}</td>
                <td><button type="button" class="btn small" data-open-class="${esc(c.id)}">详情</button></td>
              </tr>`;
            }).join("") : `<tr><td colspan="6"><div class="empty" style="border:0">没有符合条件的职阶。</div></td></tr>`}
          </tbody>
        </table>
      </div>
      ${hidden ? `<p class="muted small" style="margin-top:10px">还有 ${hidden} 个职阶因剧透防护已隐藏。</p>` : ""}`;
  }

  function renderBuildAccessories() {
    const all = safeArray(D.builds.accessories);
    const cats = ["all", "攻击", "防御", "治疗", "功能"];
    const list = all.filter(function (a) { return ui.buildAccessoryCat === "all" || a.category === ui.buildAccessoryCat; });
    const combos = [
      { title: "攻击者三件套", names: ["蒸汽腰带", "冰纹头带", "胜利者手套"], text: "通用物理输出；生存压力大就把胜利者手套换成钉刺护盾/螺旋存储器。" },
      { title: "防御者三件套", names: ["重型弱点护具", "铁质护额", "传说咬咬"], text: "格挡 T 通用；闪避 T 把重型弱点护具换成齿轮支援器、铁质护额换成编织手镯。" },
      { title: "治疗者三件套", names: ["知识头冠", "丰饶首饰", "亲爱戒指"], text: "纯奶通用；增益奶把亲爱戒指换成风之手环/疾风手环。" }
    ];
    return `<div class="grid cols-3" style="margin-bottom:16px">
        ${combos.map(function (x) { return `<div class="card"><h3>${esc(x.title)}</h3><div class="tag-row" style="margin:8px 0">${accessoryPills(x.names)}</div><p class="small muted">${esc(x.text)}</p></div>`; }).join("")}
      </div>
      <div class="filter-bar">
        <span class="filter-label">类型</span>
        ${cats.map(function (c) { return `<button type="button" class="filter-chip" data-build-accessory-cat="${c}" aria-pressed="${ui.buildAccessoryCat === c}">${c === "all" ? "全部" : c}</button>`; }).join("")}
        <span class="result-count">${list.length} / ${all.length} 件</span>
      </div>
      <p class="muted small" style="margin-top:10px">部分为后期饰品；前期先用同功能替代。饰品效果来自游戏内说明，具体数值以游戏内为准。</p>
      <div class="table-wrap" style="margin-top:14px">
        <table>
          <thead><tr><th>饰品</th><th>效果</th><th>用途</th><th style="width:64px">类型</th></tr></thead>
          <tbody>
            ${list.length ? list.map(function (a) { return `<tr><td><strong>${esc(a.name)}</strong></td><td>${esc(a.effect)}</td><td>${esc(a.use)}</td><td><span class="pill">${esc(a.category)}</span></td></tr>`; }).join("") : `<tr><td colspan="4"><div class="empty" style="border:0">没有符合条件的饰品。</div></td></tr>`}
          </tbody>
        </table>
      </div>`;
  }

  function renderBuildRoute() {
    const b = D.builds;
    const party = b.party || {};
    const templateCards = safeArray(party.templates).map(function (t) {
      const picks = safeArray(t.picks).map(buildClassPill).filter(Boolean).join("");
      return `<div class="card"><div class="tag-row"><span class="pill teal">${esc(t.roles)}</span></div><h3 style="margin-top:8px">${esc(t.title)}</h3><div class="tag-row" style="margin-top:8px">${picks || `<span class="pill">当前进度先用初始职阶</span>`}</div><p>${esc(guardText(t.text))}</p></div>`;
    }).join("");
    const progression = safeArray(b.progression).map(function (step, i) {
      if (isSpoilerLocked(step.rank)) {
        return `<div class="card locked-card"><div class="eyebrow">STEP ${String(i + 1).padStart(2, "0")}</div><h3>后续培养路线已隐藏</h3><p>将在${esc(unlockAfterLabel(step.rank))}显示。</p></div>`;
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
        <div class="section-head"><div><div class="eyebrow">PARTY</div><h2>队伍模板</h2><p>先保证职责平衡，再谈个人输出。下面的职阶只显示当前进度已解锁的。</p></div></div>
        <div class="grid cols-3">${templateCards}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">CHAIN</div><h2>连锁攻击顺序</h2></div></div>
        <div class="card">${bullets(safeArray(party.chain).map(guardText))}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">PROGRESSION</div><h2>开荒到成型</h2></div></div>
        <div class="route-list">${progression}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">GEMS</div><h2>宝珠按职责</h2></div></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th style="width:150px">定位</th><th>推荐宝珠</th><th>说明</th></tr></thead>
            <tbody>${gemRows}</tbody>
          </table>
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">TIPS</div><h2>配装误区</h2></div></div>
        <div class="card">${bullets(safeArray(party.tips).map(guardText))}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">FAQ</div><h2>常见问题</h2></div></div>
        ${faqs}
      </section>`;
  }

  function renderBuilds() {
    const b = D.builds;
    if (!b || !safeArray(b.mainCharacters).length) return `<div class="page">${pageHead("BUILD GUIDE", "配装推荐", "配装数据整理中。")}<div class="empty">暂无配装数据。</div></div>`;
    const tab = ui.buildTab || "main";
    const tabs = [["main", "主角六人"], ["heroes", "英雄"], ["classes", "职阶精通"], ["accessories", "饰品速查"], ["route", "开荒路线"]];
    let body = "";
    if (tab === "heroes") body = renderBuildHeroes();
    else if (tab === "classes") body = renderBuildClasses();
    else if (tab === "accessories") body = renderBuildAccessories();
    else if (tab === "route") body = renderBuildRoute();
    else body = renderBuildsMain();
    const lead = guardOn()
      ? "按当前进度显示可用的配装建议；未解锁角色/职阶会锁定。"
      : "主角与英雄的职阶、宝珠、饰品、战技/技能优先级与队伍分工。";
    return `<div class="page">
      ${pageHead("BUILD GUIDE", "配装推荐", lead)}
      ${guardBanner("未解锁角色/职阶不会显示具体配装")}
      <div class="callout teal"><strong>先记住：</strong>队伍 2 攻 2 防 2 疗；攻击者堆暴击/增伤，防御者堆格挡/HP/仇恨，治疗者堆回复/减仇恨；饰品优先功能件。</div>
      <div class="tabs" role="tablist">
        ${tabs.map(function (t) { return `<button type="button" class="tab" data-build-tab="${t[0]}" aria-selected="${tab === t[0]}">${t[1]}</button>`; }).join("")}
      </div>
      ${body}
    </div>`;
  }

  /* ================= Combat / Ouroboros ================= */
  function renderCombat() {
    const s = D.systems;
    const chain = s.chain || {};
    return `<div class="page">
      ${pageHead("BATTLE SYSTEM", "战斗系统", "先理解职责与取消，再学融合与连锁。这里把最容易卡住的机制拆成可执行的小步骤。")}
      ${guardBanner("涉及后续章节的机制说明与未解锁职阶名会隐藏")}
      <div class="grid cols-3">
        ${safeArray(s.roles).map(function (r) { return `<div class="card"><div class="tag-row">${rolePill(r.id)}</div><h3 style="margin-top:10px">${esc(r.name)} <span class="muted" style="font-size:12px">${esc(r.short)}</span></h3><p>${esc(guardText(r.summary))}</p>${bullets(guardLines(r.points))}</div>`; }).join("")}
      </div>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">CORE MECHANICS</div><h2>核心机制</h2></div></div>
        <div class="grid cols-2">
          ${safeArray(s.combat).map(function (x) { return `<div class="card"><div class="icon">${icon(x.icon || "swords", 20)}</div><h3>${esc(x.title)}</h3>${bullets(guardLines(x.points))}</div>`; }).join("")}
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">CHAIN ATTACK</div><h2>连锁攻击</h2><p>${esc(guardText(chain.summary || ""))}</p></div></div>
        <div class="panel"><h3>规则</h3>${bullets(guardLines(chain.rules || []))}</div>
        <div class="grid cols-2" style="margin-top:14px">
          <div class="panel"><h3>战斗类别连锁特效</h3><div class="table-wrap" style="border:0"><table><thead><tr><th>特效</th><th>角色</th><th>效果</th></tr></thead><tbody>${safeArray(chain.roleEffects).map(function (x) { return `<tr><td><strong>${esc(x.name)}</strong></td><td>${esc(x.role)}</td><td>${esc(guardText(x.text))}</td></tr>`; }).join("")}</tbody></table></div></div>
          <div class="panel"><h3>稳定 Amazing 的思路</h3>${bullets(guardLines(chain.amazing || []))}</div>
        </div>
        <div class="callout teal" style="margin-top:14px"><strong>连锁小抄：</strong>${esc(guardText((chain.tips || []).join(" ")))}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">INTERLINK</div><h2>灵衔连结</h2><p>${esc(guardText((s.interlink || {}).summary || ""))}</p></div></div>
        <div class="grid cols-2">
          <div class="panel"><h3>规则</h3>${bullets(guardLines((s.interlink || {}).rules || []))}</div>
          <div class="panel"><h3>三组搭档</h3>${safeArray((s.interlink || {}).pairs).map(function (p) { return `<div class="boss-item" style="background:rgba(82,224,203,.05);border-color:rgba(82,224,203,.12)"><strong>${esc(p.names)}</strong><p>${esc(guardText(p.role))} · ${esc(guardText(p.summary))}</p></div>`; }).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">TIPS</div><h2>战斗十条</h2></div></div>
        <div class="card">${bullets(guardLines(s.tips || []))}</div>
      </section>
    </div>`;
  }
  function renderOuroboros() {
    const s = D.systems;
    const o = s.ouroboros || {};
    const traversal = safeArray(s.traversal);
    const visibleTraversal = traversal.filter(function (t) { return !isSpoilerLocked(traversalRank(t)); });
    return `<div class="page">
      ${pageHead("OUROBOROS", "衔尾蛇", "三组搭档、三种合体定位。先推灵衔连结等级，再决定什么时候合体。")}
      ${guardBanner("场景技能按解锁章节显示")}
      <div class="callout teal"><strong>核心：</strong>${esc(guardText(o.summary || ""))}</div>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">THREE PAIRS</div><h2>三组衔尾蛇</h2></div></div>
        <div class="grid cols-3">
          ${safeArray((s.interlink || {}).pairs).map(function (p) { return `<div class="card"><div class="eyebrow">${esc(p.id)}</div><h3 style="margin-top:6px">${esc(p.names)}</h3><div class="tag-row" style="margin:8px 0"><span class="pill teal">${esc(p.role)}</span></div><p>${esc(guardText(p.summary))}</p>${bullets(guardLines(p.tips || []))}</div>`; }).join("")}
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">RULES</div><h2>灵衔连结规则</h2></div></div>
        <div class="grid cols-2">
          <div class="panel"><h3>基础</h3>${bullets(guardLines((s.interlink || {}).rules || []))}</div>
          <div class="panel"><h3>进阶提示</h3>${bullets(guardLines(o.tips || []))}</div>
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">TRAVERSAL</div><h2>场景技能</h2></div></div>
        ${visibleTraversal.length ? `<div class="grid cols-4">
          ${visibleTraversal.map(function (t) { return `<div class="card"><h3>${esc(t.name)}</h3><div class="muted small">${esc(t.nameEn || "")}</div><p style="margin-top:8px">${esc(guardText(t.use))}</p><div class="tag-row" style="margin-top:10px"><span class="pill teal">${esc(t.unlock)}</span></div></div>`; }).join("")}
        </div>` : `<div class="empty">当前进度下没有可显示的场景技能。</div>`}
        ${visibleTraversal.length < traversal.length ? `<p class="muted small" style="margin-top:10px">还有 ${traversal.length - visibleTraversal.length} 个场景技能已隐藏。</p>` : ""}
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
      const ca = chapterOrder(a.chapter), cb = chapterOrder(b.chapter);
      if (ca !== cb) return ca - cb;
      const order = { hero: 0, ascension: 1, "side-story": 2, nopon: 3, colony: 4, standard: 5 };
      return (order[a.type] || 9) - (order[b.type] || 9);
    });
  }
  function renderQuests() {
    if (ui.questChapter !== "all" && isSpoilerLocked(maxRankFromText(ui.questChapter))) ui.questChapter = "all";
    const list = filteredQuests();
    const allowedQuestTotal = D.quests.filter(function (q) { return contentAllowed(questContent(q)); }).length;
    const hidden = D.quests.filter(function (q) { return !contentAllowed(questContent(q)) || isSpoilerLocked(questRank(q)); }).length;
    const chapters = Array.from(new Set(D.quests.filter(function (q) { return contentAllowed(questContent(q)) && !isSpoilerLocked(questRank(q)); }).map(function (q) { return q.chapter || "任意章节"; }))).sort(function (a, b) { return chapterOrder(a) - chapterOrder(b); });
    const lead = guardOn()
      ? "剧透防护已开启：只显示到" + progressLabel() + " 的任务；后续章节任务不会出现在列表和搜索里。"
      : "英雄、觉醒、主角故事与关键支线。可按类型与章节筛选，勾选后自动计入进度。";
    return `<div class="page">
      ${pageHead("QUESTS", "任务清单", lead)}
      ${guardBanner("后续任务不会出现在搜索结果里")}
      <div class="filter-bar">
        <span class="filter-label">类型</span>
        ${["all", "hero", "ascension", "side-story", "nopon", "colony", "standard"].map(function (t) { return `<button type="button" class="filter-chip" data-quest-type="${t}" aria-pressed="${ui.questType === t}">${t === "all" ? "全部" : typeLabel(t)}</button>`; }).join("")}
        <span class="filter-label" style="margin-left:8px">章节</span>
        <select id="quest-chapter" style="height:34px;border-radius:9px;border:1px solid var(--line);background:var(--panel);padding:0 8px;font-size:12px">
          <option value="all" ${ui.questChapter === "all" ? "selected" : ""}>全部章节</option>
          ${chapters.map(function (c) { return `<option value="${esc(c)}" ${ui.questChapter === c ? "selected" : ""}>${esc(c)}</option>`; }).join("")}
        </select>
        <label class="filter-search">${icon("search", 16)}<input id="quest-search" type="search" placeholder="搜索任务 / 地点 / 奖励" value="${esc(ui.questSearch)}"></label>
        <span class="result-count">${list.length} / ${allowedQuestTotal} 条</span>
      </div>
      <div class="quest-list">
        ${list.length ? list.map(function (x) {
          const key = "quest:" + x.id;
          return `<details class="quest-item" ${isChecked(key) ? "" : ""}>
            <summary>
              <button type="button" class="check-btn sm" data-check="${esc(key)}" aria-pressed="${isChecked(key) ? "true" : "false"}" aria-label="标记 ${esc(x.nameZh)} 完成"></button>
              ${typePill(x.type)}
              <span class="quest-main"><strong>${esc(x.nameZh)}</strong><small>${esc(x.chapter || "任意章节")}${x.locationZh ? " · " + esc(x.locationZh) : ""}${x.heroId ? " · 英雄：" + esc(guardText(heroName(x.heroId) || x.heroId)) : ""}</small></span>
            </summary>
            <div class="quest-body">
              ${x.unlock ? `<h4>解锁方式</h4><p>${esc(guardText(x.unlock))}</p>` : ""}
              ${safeArray(x.steps).length ? `<h4>步骤</h4>${bullets(guardLines(x.steps))}` : ""}
              ${safeArray(x.rewards).length ? `<h4>奖励</h4>${tags(safeArray(x.rewards).map(guardText))}` : ""}
            </div>
          </details>`;
        }).join("") : `<div class="empty">没有符合条件的任务。</div>`}
      </div>
      ${hidden ? `<p class="muted small" style="margin-top:10px">还有 ${hidden} 条任务因剧透防护或内容版本已隐藏。</p>` : ""}
      <div class="callout" style="margin-top:22px"><strong>说明：</strong>本页优先收录英雄、觉醒、主角故事与关键支线，不是 191 个普通任务的逐条复刻。未收录的普通任务可在游戏中按地图标记完成。</div>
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
    const hidden = D.monsters.filter(function (m) { return isSpoilerLocked(monsterRank(m)); }).length;
    const regions = Array.from(new Set(D.monsters.filter(function (m) { return !isSpoilerLocked(monsterRank(m)); }).map(function (m) { return m.regionZh; })));
    const lead = guardOn()
      ? "剧透防护已开启：只显示到" + progressLabel() + " 可到达地区的冠名怪；未到达地区与通关后内容会隐藏。"
      : "99 只冠名怪，按等级排序。击败后可调查墓碑重复挑战；装备灵魂骇客时还能学习技能。";
    const topCallout = isSpoilerLocked(8)
      ? `<div class="callout" style="margin-top:22px"><strong>终盘内容：</strong>最强珍稀种、隐藏 BOSS 与相关解锁信息将在通关后显示。</div>`
      : `<div class="callout" style="margin-top:22px"><strong>最强珍稀种：</strong>Lv95 千古角的古岚戴普斯、Lv100 祸翼的龙轰、Lv105 惨烈龙尼尔兹宾忒、Lv110 霸海龙安比雷欧，以及 Lv120 炽天神兽赛菈提尼亚。前四只击败后可在都市模组仓库获得「艾欧尼翁最强」情报，再解锁 Lv120 隐藏 BOSS。</div>`;
    return `<div class="page">
      ${pageHead("UNIQUE MONSTERS", "冠名怪图鉴", lead)}
      ${guardBanner("未到达地区的冠名怪不会出现在搜索结果里")}
      <div class="filter-bar">
        <span class="filter-label">地区</span>
        <select id="monster-region" style="height:34px;border-radius:9px;border:1px solid var(--line);background:var(--panel);padding:0 8px;font-size:12px">
          <option value="all" ${ui.monsterRegion === "all" ? "selected" : ""}>全部地区</option>
          ${regions.map(function (r) { return `<option value="${esc(r)}" ${ui.monsterRegion === r ? "selected" : ""}>${esc(r)}</option>`; }).join("")}
        </select>
        <button type="button" class="filter-chip" data-monster-boss="1" aria-pressed="${ui.monsterBoss}">只看 Lv100+</button>
        <button type="button" class="filter-chip" data-monster-sort="level-asc" aria-pressed="${ui.monsterSort === "level-asc"}">等级↑</button>
        <button type="button" class="filter-chip" data-monster-sort="level-desc" aria-pressed="${ui.monsterSort === "level-desc"}">等级↓</button>
        <button type="button" class="filter-chip" data-monster-sort="region" aria-pressed="${ui.monsterSort === "region"}">按地区</button>
        <label class="filter-search">${icon("search", 16)}<input id="monster-search" type="search" placeholder="搜索冠名怪 / 地点" value="${esc(ui.monsterSearch)}"></label>
        <span class="result-count">${list.length} / ${D.monsters.length} 只</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th style="width:44px">完成</th><th>冠名怪</th><th style="width:72px">等级</th><th style="width:150px">地区</th><th>位置</th></tr></thead>
          <tbody>
            ${list.length ? list.map(function (m) {
              const key = "monster:" + m.id;
              const lv = Number(m.level);
              const lvClass = lv >= 100 ? "danger" : lv >= 80 ? "high" : "";
              return `<tr>
                <td>${checkButton(key, "标记 " + m.nameZh + " 已击败", "sm")}</td>
                <td><div class="monster-name"><button type="button" class="btn small" data-open-monster="${esc(m.id)}" style="min-height:28px;padding:0 8px">${esc(m.nameZh)}</button>${lv >= 100 ? `<span class="pill red">最强</span>` : ""}</div></td>
                <td><span class="level-badge ${lvClass}">Lv${esc(m.level)}</span></td>
                <td>${esc(m.regionZh)}</td>
                <td>${esc(m.locationZh)}</td>
              </tr>`;
            }).join("") : `<tr><td colspan="5"><div class="empty" style="border:0">没有符合条件的冠名怪。</div></td></tr>`}
          </tbody>
        </table>
      </div>
      ${hidden ? `<p class="muted small" style="margin-top:10px">还有 ${hidden} 只冠名怪位于后续地区，已隐藏。</p>` : ""}
      ${topCallout}
    </div>`;
  }
  function openMonsterDialog(id, push) {
    const m = D.monsters.find(function (x) { return x.id === id; });
    if (!m) { toast("没有找到这只冠名怪"); return; }
    if (isSpoilerLocked(monsterRank(m))) {
      const rank = monsterRank(m);
      const lockedHtml = `<div class="detail-body" style="margin-top:0">
        <div class="eyebrow">UNIQUE MONSTER</div>
        <h2 id="detail-title">未解锁冠名怪</h2>
        ${lockedPanel("该冠名怪位于" + lockLabel(rank) + "可到达的地区。剧透防护开启时不会展示名称、等级与位置。")}
      </div>`;
      showDialog(lockedHtml, "detail");
      if (push !== false) { updateHistory("#/monsters", true); current.detail = ""; }
      return;
    }
    const key = "monster:" + m.id;
    const html = `<div class="detail-body" style="margin-top:0">
      <div class="eyebrow">UNIQUE MONSTER</div>
      <h2 id="detail-title">${esc(m.nameZh)}</h2>
      <div class="tag-row" style="margin:10px 0"><span class="level-badge ${Number(m.level) >= 100 ? "danger" : ""}">Lv${esc(m.level)}</span><span class="pill">${esc(m.regionZh)}</span>${Number(m.level) >= 100 ? `<span class="pill red">最强珍稀种</span>` : ""}</div>
      <div class="kv"><div class="k">位置</div><div class="v">${esc(m.locationZh)}</div></div>
      <p style="margin-top:12px">击败后会留下冠名者之墓，可重复挑战。装备灵魂骇客职阶时，首次击败可习得对应灵魂骇客技能。</p>
      <div class="detail-checks"><span class="check-row">${checkButton(key, "已击败")}<label>已击败</label></span></div>
    </div>`;
    showDialog(html, "detail");
    if (push !== false) { updateHistory("#/monsters/" + encodeURIComponent(m.id), false); current.detail = m.id; }
  }

  /* ================= Collect ================= */
  function renderCollect() {
    const c = D.collect;
    const meta = SPOILER.collect || {};
    const tab = ui.collectTab;
    const filterTips = function (tips, ranks) {
      const all = safeArray(tips);
      const visible = all.filter(function (t, i) { return !isSpoilerLocked((ranks || [])[i] || maxRankFromText(t) || 1); });
      return { visible: visible.map(guardText), hidden: all.length - visible.length };
    };
    let body = "";
    if (tab === "gems") {
      const gemTips = filterTips(c.gemTips, meta.gemTipRanks);
      body = `<div class="callout teal"><strong>宝珠：</strong>制作一次，全队共用。每个角色最多装备 3 个；高等级直接覆盖低等级，不必从 I 级一路做。</div>
        <div class="gem-grid" style="margin-top:16px">
          ${safeArray(c.gems).map(function (g) {
            const key = "gem:" + g.id;
            return `<div class="gem-card" data-cat="${esc(g.category)}"><div class="gem-swatch"></div><div class="gem-body"><h3>${esc(g.nameZh)} ${g.nameEn && g.nameEn !== g.nameZh ? '<span class="pill">' + esc(g.nameEn) + '</span>' : ""}</h3><p>${esc(g.effect)}</p><div class="best">适合：${esc(guardText(g.bestFor))}</div><div class="check-row" style="margin-top:8px">${checkButton(key, "已制作", "sm")}<label>已制作</label></div></div></div>`;
          }).join("")}
        </div>
        <div class="card" style="margin-top:16px"><h3>宝珠建议</h3>${bullets(gemTips.visible)}${gemTips.hidden ? `<p class="muted small">还有 ${gemTips.hidden} 条建议已隐藏。</p>` : ""}</div>`;
    } else if (tab === "recipes") {
      const allRecipes = safeArray(c.recipes);
      const recipes = allRecipes.filter(function (r) { return !isSpoilerLocked(recipeRank(r)); });
      const hiddenRecipes = allRecipes.length - recipes.length;
      const recipeTips = filterTips(c.recipeTips, meta.recipeTipRanks);
      body = `<div class="callout"><strong>料理：</strong>效果有时限，进 BOSS 战前再吃。没有食材可用 1 枚诺彭硬币应急，但不建议长期这样用。</div>
        <div class="recipe-list" style="margin-top:16px">
          ${recipes.length ? recipes.map(function (r) {
            const key = "recipe:" + r.id;
            return `<div class="recipe-item">${checkButton(key, "已解锁", "sm")}<div class="recipe-body"><h3>${esc(r.nameZh)}</h3><p>${esc(r.effect)}</p><div class="ingredients">食材：${esc(r.ingredients)}</div><p>解锁：${esc(guardText(r.unlock))}</p></div></div>`;
          }).join("") : `<div class="empty">当前进度下没有可显示的料理。</div>`}
        </div>
        ${hiddenRecipes ? `<p class="muted small" style="margin-top:10px">还有 ${hiddenRecipes} 道料理已隐藏。</p>` : ""}
        <div class="card" style="margin-top:16px"><h3>料理建议</h3>${bullets(recipeTips.visible)}${recipeTips.hidden ? `<p class="muted small">还有 ${recipeTips.hidden} 条建议已隐藏。</p>` : ""}</div>
        ${guardedImagePanel("assets/tables/cooking.jpg", "料理速查表", "料理效果 / 必需素材 / 解锁条件（来源：游民星空）", "")}`;
    } else if (tab === "accessories") {
      const allNotes = safeArray(c.accessories && c.accessories.notes);
      const noteRanks = meta.accessoryNoteRanks || [];
      const notes = allNotes.filter(function (n, i) { return !isSpoilerLocked(noteRanks[i] || 1); });
      body = `<div class="callout teal"><strong>饰品：</strong>本页只列流程中值得留意的功能件；完整数值见下方速查图。</div>
        <div class="grid cols-2" style="margin-top:16px">${notes.length ? notes.map(function (n) { return `<div class="card"><p>${esc(guardText(n))}</p></div>`; }).join("") : `<div class="empty">当前进度下没有可显示的饰品提示。</div>`}</div>
        ${notes.length < allNotes.length ? `<p class="muted small" style="margin-top:10px">还有 ${allNotes.length - notes.length} 条饰品提示已隐藏。</p>` : ""}
        ${c.accessories && c.accessories.image ? guardedImagePanel(c.accessories.image, "饰品速查表", "饰品速查表（来源：游民星空）") : ""}`;
    } else if (tab === "traversal") {
      const allTraversal = safeArray(c.traversal);
      const traversal = allTraversal.filter(function (t) { return !isSpoilerLocked(traversalRank(t)); });
      body = `<div class="callout teal"><strong>场景技能：</strong>${guardOn() ? "按解锁章节显示；拿齐后才能进入全部隐藏区域。" : "四个技能分别对应四类地形障碍，拿齐后才能进入全部隐藏区域。"}</div>
        ${traversal.length ? `<div class="grid cols-2" style="margin-top:16px">${traversal.map(function (t) { return `<div class="card"><h3>${esc(t.name)}</h3><p>${esc(guardText(t.use))}</p><div class="tag-row" style="margin-top:10px"><span class="pill teal">${esc(t.unlock)}</span></div></div>`; }).join("")}</div>` : `<div class="empty" style="margin-top:16px">当前进度下没有可显示的场景技能。</div>`}
        ${traversal.length < allTraversal.length ? `<p class="muted small" style="margin-top:10px">还有 ${allTraversal.length - traversal.length} 个场景技能已隐藏。</p>` : ""}`;
    } else if (tab === "collectopaedia") {
      const allRegions = safeArray(c.collectopaedia);
      const regions = allRegions.filter(function (r) { return !isSpoilerLocked(regionRank(r.region)); });
      const collectTips = filterTips(c.collectTips, meta.collectTipRanks);
      const allNopon = safeArray(c.nopon);
      const noponRanks = meta.noponRanks || [];
      const nopon = allNopon.filter(function (n, i) { return !isSpoilerLocked(noponRanks[i] || 1); });
      body = `<div class="callout"><strong>图鉴与收藏手册：</strong>收藏品在发光点拾取；殖民地收藏手册卡片需要提交指定道具。顺路收集，后期再补会轻松很多。</div>
        ${regions.length ? `<div class="grid cols-2" style="margin-top:16px">${regions.map(function (r) { return `<div class="card"><h3>${esc(r.region)}</h3><p>${esc(guardText(r.note))}</p></div>`; }).join("")}</div>` : `<div class="empty" style="margin-top:16px">当前进度下没有可显示的地区图鉴。</div>`}
        ${regions.length < allRegions.length ? `<p class="muted small" style="margin-top:10px">还有 ${allRegions.length - regions.length} 个地区的图鉴已隐藏。</p>` : ""}
        <div class="panel" style="margin-top:14px"><h3>收集建议</h3>${bullets(collectTips.visible)}${collectTips.hidden ? `<p class="muted small">还有 ${collectTips.hidden} 条建议已隐藏。</p>` : ""}</div>
        <div class="panel" style="margin-top:14px"><h3>诺彭与硬币</h3>${nopon.length ? nopon.map(function (n) { return `<div class="boss-item" style="background:rgba(82,224,203,.05);border-color:rgba(82,224,203,.12)"><strong>${esc(n.title)}</strong><p>${esc(guardText(n.text))}</p></div>`; }).join("") : `<p class="muted">当前进度下没有可显示的诺彭信息。</p>`}${nopon.length < allNopon.length ? `<p class="muted small">还有 ${allNopon.length - nopon.length} 条诺彭信息已隐藏。</p>` : ""}</div>`;
    }
    const lead = guardOn()
      ? "剧透防护已开启：只显示到" + progressLabel() + " 的收集内容；速查表需要手动展开。"
      : "宝珠、料理、饰品、场景技能与收藏图鉴。勾选后自动计入进度。";
    return `<div class="page">
      ${pageHead("COLLECT", "宝珠与收集", lead)}
      ${guardBanner("速查表图片可能包含全部后期内容")}
      <div class="tabs" role="tablist">
        ${[["gems", "宝珠"], ["recipes", "料理"], ["accessories", "饰品"], ["traversal", "场景技能"], ["collectopaedia", "图鉴与诺彭"]].map(function (t) { return `<button type="button" class="tab" data-collect-tab="${t[0]}" aria-selected="${tab === t[0]}">${t[1]}</button>`; }).join("")}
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
    const waveTitles = { 1: "便利道具与服装配色", 2: "伊诺与挑战战斗", 3: "玛蒂亚与大贤者斗技场", 4: "崭新的未来" };
    const dlcMeta = SPOILER.dlc || {};
    const showExpansion = contentAllowed("expansion");
    const showSwitch2 = contentAllowed("switch2");
    const lead = (guardOn() || state.profile.content !== "all")
      ? "扩展票与版本新增内容，按你的当前进度与内容版本显示；未到进度或未拥有的部分会被隐藏。"
      : "扩展票 Wave 1-4、伊诺、玛蒂亚、《崭新的未来》，以及 2026 Switch 2 Edition 的 Shimmer。";
    const contentNotice = (!showExpansion || !showSwitch2)
      ? `<div class="callout teal"><strong>内容版本：</strong>当前计划为「${esc(contentScopeLabel())}」，未拥有的内容已隐藏。</div>`
      : "";
    const waveRanks = dlcMeta.waveRanks || [];
    const wavesHtml = showExpansion ? `<section class="section">
        <div class="section-head"><div><div class="eyebrow">EXPANSION PASS</div><h2>扩展票四弹</h2></div></div>
        <div class="grid cols-2">
          ${waves.length ? waves.map(function (w) {
            const rank = waveRanks[w.wave - 1] || maxRankFromText([w.title, w.summary, safeArray(w.contents).join(" "), w.notes].join(" ")) || 1;
            if (isSpoilerLocked(rank)) {
              return `<div class="card spoiler-card"><span class="pill amber">Wave ${esc(w.wave)}</span> <span class="muted small">${esc(w.date || "")}</span>${lockedPanel("该弹内容将在" + unlockAfterLabel(rank) + "显示。", true)}</div>`;
            }
            return `<div class="card"><span class="pill amber">Wave ${esc(w.wave)}</span> <span class="muted small">${esc(w.date || "")}</span><h3 style="margin-top:8px">${esc(w.title || w.name || waveTitles[w.wave] || "追加内容")}</h3><p>${esc(w.summary || "")}</p>${safeArray(w.contents).length ? bullets(w.contents) : ""}${w.hero ? `<div class="tag-row" style="margin-top:8px"><span class="pill teal">${esc(heroName(w.hero) || (heroById(w.hero) || {}).nameZh || w.hero)}</span></div>` : ""}${w.notes ? `<p style="margin-top:8px">${esc(w.notes)}</p>` : ""}</div>`;
          }).join("") : `<div class="empty">扩展票数据整理中。</div>`}
        </div>
      </section>` : "";
    const allowedDlcHeroes = heroes.filter(function (h) {
      const hero = heroById(h.id) || h;
      return contentAllowed(hero.content || h.content || "base");
    });
    const heroNames = [];
    if (showExpansion) heroNames.push("伊诺、玛蒂亚");
    if (showSwitch2) heroNames.push("Shimmer");
    const dlcHeroTitle = guardOn() ? "DLC 英雄" : heroNames.join(" 与 ");
    const heroesHtml = (showExpansion || showSwitch2) ? `<section class="section">
        <div class="section-head"><div><div class="eyebrow">DLC HEROES</div><h2>${esc(dlcHeroTitle || "DLC 英雄")}</h2></div></div>
        <div class="grid cols-3">
          ${allowedDlcHeroes.length ? allowedDlcHeroes.map(function (h) {
            const hero = heroById(h.id) || h;
            if (isSpoilerLocked(heroRank(hero))) {
              return `<div class="card spoiler-card"><div class="tag-row"><span class="pill">DLC 英雄</span></div>${lockedPanel("该英雄将在" + unlockAfterLabel(heroRank(hero)) + "显示。", true)}</div>`;
            }
            return `<div class="card"><div class="tag-row">${rolePill(h.role || hero.role)}<span class="pill violet">${esc(h.nameEn || hero.nameEn || "")}</span></div><h3 style="margin-top:10px">${esc(h.nameZh || hero.nameZh)}</h3><p>${esc(h.classZh || hero.classZh)} / ${esc(h.classEn || hero.classEn)}</p><p style="margin-top:6px">${esc(h.notes || hero.notes || "")}</p><div class="tag-row" style="margin-top:10px">${h.unlockQuestZh || hero.unlockQuestZh ? `<span class="pill teal">${esc(h.unlockQuestZh || hero.unlockQuestZh)}</span>` : ""}</div></div>`;
          }).join("") : `<div class="empty">当前内容版本下没有可显示的 DLC 英雄。</div>`}
        </div>
      </section>` : "";
    const frRank = dlcMeta.futureRedeemedRank || 8;
    const frLocked = isSpoilerLocked(frRank);
    const frHtml = showExpansion ? `<section class="section">
        <div class="section-head"><div><div class="eyebrow">FUTURE REDEEMED</div><h2>崭新的未来</h2>${frLocked ? "" : `<p>${esc(fr.summary || "《异度神剑3》扩展票第四弹，独立剧本，连接三代世界。")}</p>`}</div></div>
        ${frLocked ? lockedPanel("《崭新的未来》的剧情、角色与系统将在通关本体后显示。") : `<div class="grid cols-2">
          <div class="panel"><h3>主要角色</h3>${bullets(fr.characters || [])}</div>
          <div class="panel"><h3>核心系统</h3>${bullets(fr.systems || [])}</div>
          <div class="panel"><h3>章节</h3>${bullets(fr.chapters || [])}</div>
          <div class="panel"><h3>通关提示</h3>${bullets(fr.tips || [])}</div>
        </div>`}
      </section>` : "";
    const swRank = dlcMeta.switch2Rank || 6;
    const swLocked = isSpoilerLocked(swRank);
    const swHtml = showSwitch2 ? `<section class="section">
        <div class="section-head"><div><div class="eyebrow">SWITCH 2 EDITION</div><h2>2026 Switch 2 Edition${guardOn() ? "" : " 与 Shimmer"}</h2>${swLocked ? "" : `<p>${esc(sw.releaseDate ? "2026-12-03 发售；支持升级包与存档继承。" : "")}</p>`}</div></div>
        ${swLocked ? lockedPanel("Switch 2 Edition 新增内容将在" + unlockAfterLabel(swRank) + "显示。") : `<div class="grid cols-2">
          <div class="panel"><h3>版本升级</h3>${bullets(sw.features || [])}</div>
          <div class="panel"><h3>Heroes' Vault</h3>
            <div class="tag-row" style="margin-bottom:10px"><span class="pill violet">${esc((sw.heroesVault || {}).nameEn || "Heroes' Vault")}</span><span class="pill">${esc((sw.heroesVault || {}).nameZh || "英雄宝库（暂译）")}</span></div>
            <p>${esc((sw.heroesVault || {}).unlock || "")}</p>
            <p style="margin-top:8px">${esc((sw.heroesVault || {}).gameplay || "")}</p>
            ${bullets((sw.heroesVault || {}).tips || [])}
          </div>
        </div>
        <div class="panel" style="margin-top:14px">
          <h3>Shimmer 解锁</h3>
          <div class="tag-row" style="margin-bottom:10px">${rolePill(shimmer.role || "Attacker")}<span class="pill violet">${esc(shimmer.classZh || "光辉骑士（暂译）")}</span><span class="pill">${esc(shimmer.classEn || "Lumen Knight")}</span><span class="pill teal">${esc(shimmer.questZh || "真理之光（暂译）")}</span></div>
          <p>${esc(shimmer.location || "Cadensia 第三柱遗迹")}</p>
          <div class="grid cols-2" style="margin-top:14px">
            <div>
              <h4 style="color:var(--teal);font-size:12px;margin:0 0 8px">前置条件</h4>
              ${bullets(shimmer.requirements || [])}
              <h4 style="color:var(--teal);font-size:12px;margin:14px 0 8px">Heroes' Vault 三个 Spec Op</h4>
              <div class="table-wrap" style="border:0"><table><thead><tr><th>任务</th><th>难度</th><th>奖励</th></tr></thead><tbody>${safeArray(shimmer.specOps).map(function (s) { return `<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.difficulty)}</td><td>${esc(s.reward)}</td></tr>`; }).join("")}</tbody></table></div>
              <p class="small" style="margin-top:8px">每个 Spec Op 需要 A 级或以上评价；2 星、3 星建议先用 Build Crafter 强化常用职业。</p>
              <h4 style="color:var(--teal);font-size:12px;margin:14px 0 8px">最终战斗</h4>
              <p>${esc((shimmer.finalBattle || {}).location || "Erythia Sea 小岛")} · ${esc((shimmer.finalBattle || {}).level || "约 Lv59")} · ${esc(safeArray((shimmer.finalBattle || {}).enemies).join(" / "))}</p>
            </div>
            <div>
              <h4 style="color:var(--teal);font-size:12px;margin:0 0 8px">步骤</h4>
              <div class="quest-list">
                ${safeArray(shimmer.steps).map(function (s, i) { return `<div class="quest-item" style="padding:10px 12px"><div class="check-row">${checkButton("dlc:shimmer:step-" + i, "标记步骤 " + (i + 1), "sm")}<span class="small">${esc(s)}</span></div></div>`; }).join("")}
              </div>
              ${safeArray(shimmer.rewards).length ? `<div class="tag-row" style="margin-top:10px">${shimmer.rewards.map(function (r) { return `<span class="pill teal">${esc(r)}</span>`; }).join("")}</div>` : ""}
              <p class="small" style="margin-top:10px">${esc(shimmer.notes || "")}</p>
            </div>
          </div>
        </div>`}
      </section>` : "";
    return `<div class="page">
      ${pageHead("EXPANSION & VERSION", "DLC 与版本", lead)}
      ${guardBanner("DLC 内容按章节与内容版本显示")}
      <div class="callout teal"><strong>版本提醒：</strong>本页包含扩展票与 Switch 2 版新增内容。若你只玩本体，可在「我的计划」里把版本切到「本体」，英雄页会按版本筛选。</div>
      ${contentNotice}
      ${wavesHtml}
      ${heroesHtml}
      ${frHtml}
      ${swHtml}
      ${!showExpansion && !showSwitch2 ? `<div class="empty">当前计划仅本体，DLC 与版本新增内容已隐藏。可在「我的计划」里切换内容版本。</div>` : ""}
    </div>`;
  }

  /* ================= Plan ================= */
  function renderPlan() {
    const p = progressData();
    const favs = Object.keys(state.favorites).filter(function (k) { return state.favorites[k]; });
    let hiddenFavs = 0;
    const favHtml = favs.length ? favs.map(function (key) {
      const parts = key.split(":");
      const type = parts[0], id = parts[1];
      if (type === "hero") {
        const h = heroById(id);
        if (!h || !contentAllowed(h.content || "base") || isSpoilerLocked(heroRank(h))) { hiddenFavs++; return ""; }
        return `<a class="fav-item" href="#/heroes/${esc(id)}"><span>${esc(h.nameZh)}</span><span class="fav-type">英雄</span></a>`;
      }
      if (type === "class") {
        const c = classById(id);
        if (!c || !contentAllowed(classContent(c)) || isSpoilerLocked(classRank(c))) { hiddenFavs++; return ""; }
        return `<a class="fav-item" href="#/classes/${esc(id)}"><span>${esc(c.nameZh)}</span><span class="fav-type">职阶</span></a>`;
      }
      return "";
    }).join("") : "";
    return `<div class="page">
      ${pageHead("MY PLAYTHROUGH", "我的计划", "设置当前周目，查看收集进度，写笔记，并导出 JSON 备份。所有数据只保存在本机浏览器。")}
      ${guardBanner("可在这里调整当前章节与内容版本")}
      <div class="card">
        <div class="profile-form">
          <div class="field"><label>当前章节</label><select id="profile-chapter">${D.chapters.map(function (c) {
            const locked = isSpoilerLocked(c.number);
            return `<option value="${c.number}" ${Number(state.profile.chapter) === c.number ? "selected" : ""}>第${c.number}章${locked ? "" : " · " + esc(c.titleZh)}</option>`;
          }).join("")}</select></div>
          <div class="field"><label>内容版本</label><select id="profile-content">
            <option value="all" ${state.profile.content === "all" ? "selected" : ""}>全部内容（本体 + 季票 + Switch 2）</option>
            <option value="base" ${state.profile.content === "base" ? "selected" : ""}>仅本体</option>
            <option value="expansion" ${state.profile.content === "expansion" ? "selected" : ""}>本体 + 季票</option>
            <option value="switch2" ${state.profile.content === "switch2" ? "selected" : ""}>本体 + Switch 2</option>
          </select></div>
          <div class="field"><label>难度</label><select id="profile-difficulty"><option value="normal" ${state.profile.difficulty === "normal" ? "selected" : ""}>普通</option><option value="hard" ${state.profile.difficulty === "hard" ? "selected" : ""}>困难</option></select></div>
        </div>
        <div class="check-row" style="margin-top:12px">
          <input type="checkbox" id="profile-cleared" ${state.profile.cleared ? "checked" : ""} style="accent-color:var(--teal)">
          <label for="profile-cleared">已通关本体（解锁通关后内容）</label>
        </div>
        <p class="muted small" style="margin-top:10px">章节与版本只影响攻略筛选和提示，不会修改游戏存档。剧透防护按这里的当前章节隐藏后续内容；到达新章节后请手动更新。</p>
      </div>

      <div class="card" style="margin-top:14px">
        <h3>剧透防护</h3>
        <p>开启后，只显示到当前进度：后续章节、英雄、职阶、任务、冠名怪、收集与 DLC 内容会被隐藏；当前章节的剧情概要也会先折叠。关闭后会显示全部内容。</p>
        <div class="plan-actions" style="margin-top:10px">
          <button type="button" class="btn small ${guardOn() ? "primary" : ""}" id="plan-spoiler-toggle" aria-pressed="${guardOn()}">${guardOn() ? "剧透防护：开" : "剧透防护：关"}</button>
          <span class="muted small" style="align-self:center">当前进度：${esc(progressLabel())} · 内容：${esc(contentScopeLabel())}</span>
        </div>
      </div>

      <div class="plan-grid">
        <div class="card">
          <h3>进度总览</h3>
          <div class="plan-summary">
            ${[["story", "主线章节"], ["heroes", "英雄招募"], ["heroesAsc", "英雄觉醒"], ["classes", "职阶解锁"], ["classesRank", "职阶 20 级"], ["quests", "任务完成"], ["monsters", "冠名怪击败"], ["gems", "宝珠制作"], ["recipes", "料理解锁"], ["dlcHeroes", "DLC 英雄"]].map(function (x) {
              const item = p[x[0]]; const pct = item.total ? Math.round(item.current / item.total * 100) : 0;
              return `<div class="plan-stat"><div class="top"><strong>${x[1]}</strong><span class="count" data-progress-text="${x[0]}">${item.current}/${item.total}</span></div><div class="bar" data-progress="${x[0]}"><span style="width:${pct}%"></span></div></div>`;
            }).join("")}
          </div>
        </div>
        <div class="card">
          <h3>我的收藏</h3>
          <div class="fav-list">${favHtml || `<div class="empty">${favs.length ? "收藏中的后续内容已隐藏。" : "还没有收藏。在英雄或职阶卡片上点 ★ 即可加入。"}</div>`}${hiddenFavs ? `<p class="muted small" style="margin-top:8px">还有 ${hiddenFavs} 条收藏已隐藏。</p>` : ""}</div>
        </div>
      </div>

      <div class="card" style="margin-top:14px">
        <h3>随手记</h3>
        <textarea class="notes" id="plan-notes" placeholder="记录当前配队、想打的冠名怪、材料缺口…">${esc(state.notes)}</textarea>
        <div class="plan-actions">
          <button type="button" class="btn small primary" id="save-notes">保存笔记</button>
          <span class="muted small" style="align-self:center">输入后会自动保存，也可以手动点一次。</span>
        </div>
      </div>

      <div class="card" style="margin-top:14px">
        <h3>备份与恢复</h3>
        <p>导出 JSON 文件，或复制文本保存。跨浏览器 / 跨设备时使用导入。</p>
        <div class="plan-actions">
          <button type="button" class="btn small primary" id="export-json">${icon("download", 15)} 导出 JSON</button>
          <label class="btn small" style="cursor:pointer">${icon("upload", 15)} 导入 JSON<input type="file" id="import-json" accept="application/json,.json" style="display:none"></label>
          <button type="button" class="btn small" id="copy-json">复制 JSON</button>
          <button type="button" class="btn small danger" id="reset-plan">清空全部进度</button>
        </div>
        <textarea class="notes" id="backup-text" style="margin-top:12px;min-height:90px" readonly placeholder="导出后这里会显示 JSON 文本"></textarea>
      </div>
      <div class="callout" style="margin-top:14px"><strong>隐私：</strong>本页面不联网、不上传数据。进度、收藏和笔记都保存在当前浏览器的 localStorage；清除浏览器数据会丢失，建议定期导出。</div>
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
    const coverage = (guardOn() || state.profile.content !== "all")
      ? `<div class="callout"><strong>覆盖范围：</strong>按当前进度与内容版本显示；未到进度或未拥有的内容会隐藏。</div>`
      : `<div class="callout"><strong>覆盖范围：</strong>本体七章、22 位英雄、28 个职阶、99 只冠名怪、20 种宝珠、20 道料理、场景技能与关键任务；扩展票 Wave 1-4；2026 Switch 2 Edition 与 Shimmer。</div>`;
    const allNotes = [
      { text: "本攻略以简体中文版《异度神剑3》为基础，部分译名与日文/英文攻略站不同，已在页面中保留英文名便于核对。", rank: 1 },
      { text: "2026 Switch 2 Edition 的新增内容（Shimmer / Heroes' Vault）仍在补全中；Shimmer 的中文名、职阶名与觉醒信息暂无官方中文确认，页面以「暂译 / 待核实」标注。", rank: 6, content: "switch2" },
      { text: "伊诺、玛蒂亚的部分觉醒/前置条件在不同资料中说法不完全一致，页面以「完成对应任务」为通用提示；具体触发请以游戏内任务板为准。", rank: 5, content: "expansion" },
      { text: "冠名怪数据来自游民星空珍稀怪物位置一览（99 条）；Soul Hack 技能表未逐条合并，避免错配。", rank: 1 },
      { text: "宝珠、料理、饰品的中文名采用攻略站译名；个别名称与游戏内文本可能存在差异。", rank: 1 },
      { text: "本攻略不复制完整攻略文章，流程与建议为独立整理；图片素材用于同人攻略展示，版权归原作者/发行商所有。", rank: 1 }
    ];
    const notes = allNotes.filter(function (n) { return contentAllowed(n.content || "base") && !isSpoilerLocked(n.rank); }).map(function (n) { return guardText(n.text); });
    return `<div class="page">
      ${pageHead("SOURCES & NOTES", "资料来源", "本攻略为同人整理，非官方出版物。所有事实性资料均尽量给出处；中文译名以游戏内为准。")}
      ${guardBanner("来源标题中涉及的后续内容会隐藏")}
      ${coverage}
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">REFERENCES</div><h2>主要参考</h2></div></div>
        <div class="grid cols-2">
          ${sources.length ? sources.map(function (s) { return `<a class="card link-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><div class="tag-row"><span class="pill teal">${esc(s.type || "资料")}</span></div><h3 style="margin-top:10px">${esc(s.title)}</h3><p>${esc(s.note || "")}</p><span class="go">${esc(s.url)} ↗</span></a>`; }).join("") : `<div class="empty">当前进度与内容版本下没有可显示的来源。</div>`}
        </div>
        ${sources.length < D.sources.length ? `<p class="muted small" style="margin-top:10px">还有 ${D.sources.length - sources.length} 条来源已隐藏。</p>` : ""}
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">NOTES</div><h2>说明与待核实</h2></div></div>
        <div class="card">${bullets(notes)}${notes.length < allNotes.length ? `<p class="muted small">还有 ${allNotes.length - notes.length} 条说明已隐藏。</p>` : ""}</div>
      </section>
      <section class="section">
        <div class="section-head"><div><div class="eyebrow">VERSION</div><h2>版本信息</h2></div></div>
        <div class="card"><p>攻略版本 ${esc((D.overview.meta || {}).version || "1.0.0")} · 资料更新 ${esc((D.overview.meta || {}).updated || "2026-12-22")} · 离线网页 + Android WebView APK。</p></div>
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
    D.heroes.forEach(function (h) { idx.push({ type: "英雄", title: h.nameZh, sub: [h.nameEn, h.classZh, h.unlockChapter].filter(Boolean).join(" · "), page: "heroes", id: h.id, icon: "users", rank: heroRank(h), content: h.content || "base" }); });
    D.classes.forEach(function (c) { idx.push({ type: "职阶", title: c.nameZh, sub: c.nameEn + " · " + roleLabel(c.role), page: "classes", id: c.id, icon: "layers", rank: classRank(c), content: classContent(c) }); });
    D.quests.forEach(function (q) { idx.push({ type: typeLabel(q.type), title: q.nameZh, sub: (q.chapter || "") + (q.locationZh ? " · " + q.locationZh : ""), page: "quests", id: q.id, icon: "list", rank: questRank(q), content: questContent(q) }); });
    D.monsters.forEach(function (m) { idx.push({ type: "冠名怪", title: m.nameZh, sub: "Lv" + m.level + " · " + m.regionZh, page: "monsters", id: m.id, icon: "skull", rank: monsterRank(m), content: "base" }); });
    D.chapters.forEach(function (c) { idx.push({ type: "章节", title: "第" + c.number + "章 " + c.titleZh, sub: c.titleEn || "", page: "story", id: String(c.number), icon: "book", rank: c.number, content: "base" }); });
    idx.push({ type: "攻略", title: "配装推荐", sub: "主角与英雄的职阶、宝珠、饰品、战技/技能优先级", page: "builds", id: "", icon: "star", rank: 1, content: "base" });
    safeArray(D.collect.gems).forEach(function (g) { idx.push({ type: "宝珠", title: g.nameZh, sub: g.nameEn, page: "collect", id: "gems", icon: "gem", collectTab: "gems", rank: 1, content: "base" }); });
    safeArray(D.collect.recipes).forEach(function (r) { idx.push({ type: "料理", title: r.nameZh, sub: r.effect, page: "collect", id: "recipes", icon: "sparkles", collectTab: "recipes", rank: recipeRank(r), content: "base" }); });
    return idx;
  }
  let searchIndex = null;
  function openSearch() {
    const dialog = document.getElementById("search-dialog");
    if (!dialog) return;
    if (!searchIndex) searchIndex = buildSearchIndex();
    dialog.showModal();
    const input = document.getElementById("search-input");
    setTimeout(function () { if (input) input.focus(); }, 30);
    runSearch("");
  }
  function runSearch(query) {
    if (!searchIndex) searchIndex = buildSearchIndex();
    const q = String(query || "").trim().toLowerCase();
    const results = document.getElementById("search-results");
    const hint = document.getElementById("search-hint");
    if (!results) return;
    if (!q) {
      hint.textContent = "输入关键词，支持中文名与英文名。";
      results.innerHTML = "";
      return;
    }
    const hits = searchIndex.filter(function (x) {
      if (!contentAllowed(x.content || "base")) return false;
      if (isSpoilerLocked(x.rank)) return false;
      return (x.title + " " + x.sub + " " + x.type).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 40);
    hint.textContent = hits.length ? "找到 " + hits.length + " 条结果" : "没有找到匹配内容";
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
      if (!state.profile.cleared && n > Number(state.profile.chapter)) { state.profile.chapter = n; saveState(); updateProfileLabel(); }
    }
    if (hit.page === "heroes" || hit.page === "classes" || hit.page === "monsters") navigate(hit.page, hit.id);
    else navigate(hit.page);
  }
  function toggleSpoilerGuard(force) {
    const next = force === undefined ? !guardOn() : !!force;
    state.spoilerGuard = next;
    ui.storyReveal = {};
    ui.imageReveal = {};
    saveState();
    updateSpoilerUI();
    render(true);
    toast(next ? "剧透防护已开启" : "剧透防护已关闭：将显示全部内容");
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
    if (check) { e.preventDefault(); e.stopPropagation(); setChecked(check.dataset.check); return; }
    const star = target.closest("[data-star]");
    if (star) { e.preventDefault(); e.stopPropagation(); toggleFavorite(star.dataset.star); return; }
    const heroOpen = target.closest("[data-open-hero]");
    if (heroOpen) { e.preventDefault(); openHeroDialog(heroOpen.dataset.openHero); return; }
    const classOpen = target.closest("[data-open-class]");
    if (classOpen) { e.preventDefault(); openClassDialog(classOpen.dataset.openClass); return; }
    const monsterOpen = target.closest("[data-open-monster]");
    if (monsterOpen) { e.preventDefault(); openMonsterDialog(monsterOpen.dataset.openMonster); return; }
    const zoom = target.closest("[data-zoom]");
    if (zoom) { e.preventDefault(); openImageDialog(zoom.dataset.zoom, zoom.dataset.caption); return; }

    const chapterTab = target.closest("[data-chapter]");
    if (chapterTab) {
      const n = Number(chapterTab.dataset.chapter);
      if (isSpoilerLocked(n)) { toast("剧透防护：到达该章后才会解锁"); return; }
      ui.storyChapter = n;
      if (!state.profile.cleared && n > Number(state.profile.chapter)) { state.profile.chapter = n; saveState(); updateProfileLabel(); }
      if (current.page === "story") render(); else navigate("story");
      return;
    }
    const revealStory = target.closest("[data-reveal-story]");
    if (revealStory) { ui.storyReveal["chapter:" + revealStory.dataset.revealStory] = true; render(true); return; }
    const hideStory = target.closest("[data-hide-story]");
    if (hideStory) { delete ui.storyReveal["chapter:" + hideStory.dataset.hideStory]; render(true); return; }
    const revealImage = target.closest("[data-reveal-image]");
    if (revealImage) { ui.imageReveal[revealImage.dataset.revealImage] = true; render(true); return; }
    const heroRole = target.closest("[data-hero-role]");
    if (heroRole) { ui.heroRole = heroRole.dataset.heroRole; render(true); return; }
    const heroContent = target.closest("[data-hero-content]");
    if (heroContent) { ui.heroContent = heroContent.dataset.heroContent; render(true); return; }
    const classRole = target.closest("[data-class-role]");
    if (classRole) { ui.classRole = classRole.dataset.classRole; render(true); return; }
    const questType = target.closest("[data-quest-type]");
    if (questType) { ui.questType = questType.dataset.questType; render(true); return; }
    const monsterBoss = target.closest("[data-monster-boss]");
    if (monsterBoss) { ui.monsterBoss = !ui.monsterBoss; render(true); return; }
    const monsterSort = target.closest("[data-monster-sort]");
    if (monsterSort) { ui.monsterSort = monsterSort.dataset.monsterSort; render(true); return; }
    const collectTab = target.closest("[data-collect-tab]");
    if (collectTab) { ui.collectTab = collectTab.dataset.collectTab; render(true); return; }
    const buildTab = target.closest("[data-build-tab]");
    if (buildTab) { ui.buildTab = buildTab.dataset.buildTab; render(true); return; }
    const buildHeroRole = target.closest("[data-build-hero-role]");
    if (buildHeroRole) { ui.buildHeroRole = buildHeroRole.dataset.buildHeroRole; render(true); return; }
    const buildClassRole = target.closest("[data-build-class-role]");
    if (buildClassRole) { ui.buildClassRole = buildClassRole.dataset.buildClassRole; render(true); return; }
    const buildAccessoryCat = target.closest("[data-build-accessory-cat]");
    if (buildAccessoryCat) { ui.buildAccessoryCat = buildAccessoryCat.dataset.buildAccessoryCat; render(true); return; }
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
      try { localStorage.setItem("zenoblade3-lang", IS_EN ? "zh" : "en"); } catch (e) {}
      location.href = (IS_EN ? "index.html" : "index-en.html") + location.hash;
      return;
    }
    if (target.closest("#theme-toggle")) {
      setTheme(state.theme === "dark" ? "light" : "dark");
      return;
    }
    if (target.closest("#menu-button")) { document.body.classList.contains("nav-open") ? closeNav() : openNav(); return; }
    if (target.closest("#nav-shade")) { closeNav(); return; }
    if (target.closest("#search-button")) { openSearch(); return; }
    if (target.closest("#profile-button")) { navigate("plan"); return; }
    if (target.closest("#export-json")) { exportJson(); return; }
    if (target.closest("#copy-json")) { copyJson(); return; }
    if (target.closest("#reset-plan")) { resetPlan(); return; }
    if (target.closest("#save-notes")) { saveNotes(); toast("笔记已保存"); return; }
  });

  document.addEventListener("input", function (e) {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.id === "hero-search") { ui.heroSearch = t.value; render(true); const input = document.getElementById("hero-search"); if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); } return; }
    if (t.id === "class-search") { ui.classSearch = t.value; render(true); const input = document.getElementById("class-search"); if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); } return; }
    if (t.id === "quest-search") { ui.questSearch = t.value; render(true); const input = document.getElementById("quest-search"); if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); } return; }
    if (t.id === "monster-search") { ui.monsterSearch = t.value; render(true); const input = document.getElementById("monster-search"); if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); } return; }
    if (t.id === "build-hero-search") { ui.buildHeroSearch = t.value; render(true); const input = document.getElementById("build-hero-search"); if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); } return; }
    if (t.id === "search-input") { runSearch(t.value); return; }
    if (t.id === "plan-notes") { state.notes = t.value; saveState(); return; }
  });
  document.addEventListener("change", function (e) {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.id === "quest-chapter") { ui.questChapter = t.value; render(true); return; }
    if (t.id === "monster-region") { ui.monsterRegion = t.value; render(true); return; }
    if (t.id === "profile-chapter") { state.profile.chapter = Number(t.value); ui.storyChapter = null; ui.storyReveal = {}; saveState(); updateProfileLabel(); render(true); return; }
    if (t.id === "profile-content") { state.profile.content = t.value; saveState(); updateProfileLabel(); render(true); return; }
    if (t.id === "profile-cleared") { state.profile.cleared = !!t.checked; ui.storyChapter = null; saveState(); updateProfileLabel(); render(true); return; }
    if (t.id === "profile-difficulty") { state.profile.difficulty = t.value; saveState(); return; }
    if (t.id === "import-json") {
      const file = t.files && t.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () { importJson(String(reader.result || "")); };
      reader.readAsText(file, "utf-8");
      return;
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (document.body.classList.contains("nav-open")) closeNav();
    }
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") { e.preventDefault(); openSearch(); }
    }
  });

  document.addEventListener("click", function (e) {
    const dialog = e.target;
    if (dialog instanceof HTMLDialogElement && dialog.open) closeDialog(dialog);
  });

  function saveNotes() {
    const el = document.getElementById("plan-notes");
    if (el) { state.notes = el.value; saveState(); }
  }
  function exportJson() {
    saveNotes();
    const text = JSON.stringify(state, null, 2);
    const backup = document.getElementById("backup-text");
    if (backup) backup.value = text;
    try {
      if (window.AndroidGuide && window.AndroidGuide.exportJson) {
        window.AndroidGuide.exportJson("异度神剑3_攻略计划.json", text);
        toast("已导出 JSON");
        return;
      }
    } catch (e) {}
    try {
      const blob = new Blob([text], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "异度神剑3_攻略计划.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      toast("已导出 JSON");
    } catch (err) {
      toast("导出失败，请复制下方文本");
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
        toast("已复制 JSON");
        return;
      }
    } catch (e) {}
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast("已复制 JSON"); }).catch(function () { toast("复制失败，请手动选择文本"); });
    } else {
      if (backup) { backup.select(); document.execCommand("copy"); toast("已复制 JSON"); }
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
      toast("已导入计划");
    } catch (e) {
      toast("导入失败：不是有效的 JSON 备份");
    }
  }
  function resetPlan() {
    if (!confirm("确定要清空所有进度、收藏和笔记吗？此操作不可撤销。")) return;
    state.checks = {};
    state.favorites = {};
    state.notes = "";
    saveState();
    render();
    toast("已清空全部进度");
  }

  /* ================= Boot ================= */
  const PAGES = {
    home: renderHome, start: renderStart, combat: renderCombat, ouroboros: renderOuroboros,
    story: renderStory, quests: renderQuests, dlc: renderDlc, heroes: renderHeroes,
    classes: renderClasses, builds: renderBuilds, monsters: renderMonsters, collect: renderCollect, plan: renderPlan, sources: renderSources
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

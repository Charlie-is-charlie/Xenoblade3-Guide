<div align="center">

# 异度神剑3 攻略 · Aionios Guide

[在线攻略 / Online Guide](https://charlie-is-charlie.github.io/Xenoblade3-Guide/) · [下载 APK / Releases](https://github.com/Charlie-is-charlie/Xenoblade3-Guide/releases) · [中文](#中文说明) | [English](#english)

<br>

<img src="docs/screenshots/home-dark.png" alt="异度神剑3 攻略首页（深色模式）" width="100%">

</div>

### 界面预览 / Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/home-light.png" alt="浅色模式首页 / Light Mode" width="100%"><br>
      <sub>浅色模式首页 / Light Mode</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/heroes.png" alt="英雄与觉醒 / Heroes" width="100%"><br>
      <sub>英雄与觉醒图鉴 / Heroes</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/builds.png" alt="配装推荐与剧透防护 / Builds & Spoiler Shield" width="100%"><br>
      <sub>配装推荐（开启剧透防护）/ Builds & Spoiler Shield</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-home.png" alt="手机端布局 / Mobile View" width="55%"><br>
      <sub>手机端响应式布局 / Mobile View</sub>
    </td>
  </tr>
</table>

---

## 中文说明

一个自制的《异度神剑3》（异度之刃3）离线中文攻略，既可以直接打开网页使用，也打包了Android离线APK，方便随时翻查。

目前整理了本体七章主线、22位英雄、28个职阶、120条任务、99只冠名怪、20种宝珠、20道料理、场景技能与收集内容，另外还包括主角与英雄配装建议、职阶精通、饰品选择、扩展票Wave 1—4，以及2026 Switch 2 Edition与新增英雄Shimmer（希玛，暂译）。

> 后续计划加入英文界面与内容支持。

### 怎么使用

- **在线打开（最省事）**：直接访问 [https://charlie-is-charlie.github.io/Xenoblade3-Guide/](https://charlie-is-charlie.github.io/Xenoblade3-Guide/)，电脑和手机浏览器都能看。
- **Android 离线版**：前往 [Releases 页面](https://github.com/Charlie-is-charlie/Xenoblade3-Guide/releases) 下载 `异度神剑3攻略-1.1.0.apk`（`15.7 MB`）安装。应用内置全部页面与图片，离线也能正常浏览，进度、收藏和笔记都存在本机。
  - *说明*：APK包名沿用了参考WebView外壳的`cn.fireemblem.guide`，桌面名称、图标和内容都已替换为本攻略。
- **下载网页离线包**：同样在Releases页面下载`site.zip`解压后打开`index.html`即可；如果你想用本地服务访问（深链接与浏览器历史记录更稳），也可以在项目目录运行`node server.mjs`，打开`http://127.0.0.1:5193/`。

### 里面有哪些东西

- **剧透防护（默认开启）**：第一次打开默认停在第一章，在「我的计划」里更新当前章节或勾选已通关后，后续的章节、英雄、职阶、任务、冠名怪、料理和DLC内容才会逐步解锁显示。当前章节的剧情和攻略也默认折叠，想看时手动展开；右上角可以随时关闭剧透防护。只玩本体的话，把「内容版本」切到「仅本体」就能隐藏追加内容。
- **配装与开荒参考**：六位主角的开荒/成型配装、22位英雄的宝珠/饰品/战技/技能优先级、28个职阶的精通推荐、46件常用饰品速查，还有队伍模板和连锁顺序。未解锁的角色和职阶会自动锁定。
- **完整资料速查**：主线七章目标与BOSS提醒、英雄招募与觉醒条件、职阶被动与战技、战斗与衔尾蛇系统、120条重点任务、99只冠名怪（支持按地区和等级筛选）、20种宝珠与20道料理、场景技能、DLC与Switch 2新增内容。
- **全站搜索与个人记录**：支持中英文关键词搜索（剧透防护开启时只返回已解锁内容），浅色/深色主题可切换。所有勾选进度、收藏和随手记都保存在浏览器本地`localStorage`，支持JSON导出/导入备份，不联网也不上传任何数据。

### 目录结构

本仓库仅保留用于发布网页版与APK的文件：

```text
Xenoblade3-Guide/
├─ .github/workflows/pages.yml   GitHub Pages 自动部署与 Release 发布配置
├─ docs/screenshots/             README 界面预览截图
├─ site/                         网页静态文件（HTML、JS、CSS、数据与图片）
├─ site.zip                      网页离线压缩包（与 Pages 部署内容一致）
├─ 异度神剑3攻略-1.1.0.apk        Android 离线安装包
├─ SHA256SUMS.txt                发布文件 SHA-256 校验值
└─ README.md
```

### 验证情况

本地开发版本已通过`node tests/core.test.cjs`（jsdom数据与交互测试）全部**93/93**项检查，涵盖引用完整性、14个页面渲染、配装与剧透锁定、版本筛选、进度计算、导入导出、主题切换和搜索过滤；同时用Chrome检查了`390px`、`768px`、`1440px`三种宽度下的排版与移动端抽屉菜单，未发现横向溢出或运行时报错。

### 资料来源与待完善处

中文流程、英雄、觉醒、任务、冠名怪、料理、宝珠与速查表主要整理自游民星空；英文名、技能及部分前置条件参考了RPG Site、Siliconera、Xeno Series Wiki与Nintendo官方页面，完整来源见网页内的「资料来源」页。

以下内容目前仍有待进一步核实或补充，页面中已做标注：
- Shimmer的中文名、职阶名与任务名暂无官方中文确认，暂时使用暂译，觉醒任务待核实。
- 玛蒂亚的觉醒任务、部分英文任务名（`Lapidarist Extraordinaire` / `What Remains`）及步骤资料有限，仍待核实。
- 伊诺的Inoswap消耗、节点内容及玛蒂亚饰品制作随机范围未逐项核对。
- 99只冠名怪目前只整理了中文名、等级与位置，暂未合并Soul Hack技能以免错配。
- 普通支线精选了120条关键任务，并非191条全量搬运。
- 配装与精通推荐属于经验性建议，具体数值以游戏内为准。

### 免责声明

本项目为非商业同人攻略，与任天堂、Monolith Soft无关。人物名称、形象与游戏素材版权归相关权利人所有，攻略流程与配装建议为个人整理。

---

## English

An unofficial, offline-first guide for *Xenoblade Chronicles 3*, available both as a web app and as a standalone Android APK.

It covers the 7 main story chapters, 22 Heroes, 28 Classes, 120 key quests, 99 Unique Monsters, 20 Gems, 20 cooking recipes, Field Skills, collectibles, party/Hero build recommendations, class mastery priorities, accessories, Expansion Pass Waves 1–4, plus the 2026 Switch 2 Edition and new Hero Shimmer.

> **Language status**: The guide content is currently in Simplified Chinese. An English interface and translation are planned for future updates.

### Quick Start

- **Web (Recommended)**: Open [https://charlie-is-charlie.github.io/Xenoblade3-Guide/](https://charlie-is-charlie.github.io/Xenoblade3-Guide/) directly in any desktop or mobile browser.
- **Android APK**: Download `异度神剑3攻略-1.1.0.apk` (`15.7 MB`) from the [Releases page](https://github.com/Charlie-is-charlie/Xenoblade3-Guide/releases). All pages, data, and images are bundled for offline use, and progress is stored locally on your device.
  - *Note*: The APK reuses the package ID `cn.fireemblem.guide` from its reference WebView wrapper, while the app name, icon, assets, and content belong to this guide.
- **Offline Zip**: Download `site.zip` from Releases, extract it, and open `index.html`. If you prefer a local server for cleaner history/deep links, run `node server.mjs` and open `http://127.0.0.1:5193/`.

### Highlights

- **Spoiler Protection (On by default)**: Starts at Chapter 1 and hides later chapters, Heroes, Classes, quests, Unique Monsters, recipes, and DLC until you advance your progress under *My Plan* (`我的计划`). Current-chapter story summaries stay collapsed until expanded, and the toggle in the top-right corner turns protection on or off anytime. You can also switch between *Base Game Only* and *Full Edition* to hide DLC content.
- **Builds & Progression**: Early- and late-game builds for the 6 main characters, Gem/Accessory/Art/Skill priorities for all 22 Heroes, mastery advice for 28 Classes, a quick reference for 46 useful accessories, team templates, and Chain Attack order.
- **Searchable Reference**: Fast client-side search supporting both Chinese and English names (automatically respecting spoiler filters and edition settings), dark/light themes, local `localStorage` tracking, and JSON backup import/export with zero tracking or network requests.

### Repository Layout

This repository contains the published web app and release artifacts:

```text
Xenoblade3-Guide/
├─ .github/workflows/pages.yml   GitHub Pages deployment & Release workflow
├─ docs/screenshots/             README preview screenshots
├─ site/                         Static site source (HTML, JS, CSS, data, assets)
├─ site.zip                      Packaged offline site archive
├─ 异度神剑3攻略-1.1.0.apk        Standalone offline Android APK
├─ SHA256SUMS.txt                SHA-256 checksums for release files
└─ README.md
```

### Verification

The full local workspace passes **93/93** automated `jsdom` checks (`node tests/core.test.cjs`), covering data integrity, all 14 views, build cards, spoiler gating, DLC filtering, progress tracking, JSON backup/reset, theme switching, and search. Responsive layouts were also checked in Chrome at `390px`, `768px`, and `1440px` widths with no horizontal overflow or runtime errors.

### Sources & Known Gaps

Chinese walkthroughs, Hero/Ascension details, quests, Unique Monsters, Gems, and cooking data are compiled primarily from Gamersky (游民星空). English names, skills, and select prerequisites cross-reference RPG Site, Siliconera, Xeno Series Wiki, and official Nintendo pages. Full attributions are listed on the in-app Sources page.

A few items are explicitly flagged in the app as pending verification:
- Shimmer's official Chinese name, Class name, quest names, and Ascension quest details.
- Masha's Ascension quest steps and select English quest titles (`Lapidarist Extraordinaire` / `What Remains`).
- Exact Inoswap upgrade costs/nodes for Ino and accessory-crafting roll ranges for Masha.
- Soul Hack arts for the 99 Unique Monsters (intentionally omitted to avoid mismatches).
- Quest list covers 120 key quests rather than all 191 in-game quests.
- Build and mastery recommendations are practical suggestions; refer to in-game values where exact math matters.

### Disclaimer

This is a non-commercial fan project unaffiliated with Nintendo or Monolith Soft. All character names, artwork, and game assets belong to their respective copyright holders.

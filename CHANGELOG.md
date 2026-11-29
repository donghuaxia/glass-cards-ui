# Changelog

All notable changes to Glass Cards UI (`Glass-Cards-UI`) are documented here.
Every release is announced in **both Chinese and English** — the release page
shows exactly the section below, so a version without both languages does not
publish.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.2] — 2026-11-29

### 中文

这一版每一条都是对运行中的界面取样定位的，而非凭肉眼判断；每条都写明产生该现象的具体机制。

#### 修复

- **侧边栏的毛玻璃模糊从未真正生效。** 基础样式给 `sidebar-root` 加了 `isolation: isolate`，好让岛屿的 `::after` 能沉到 `z-index:-1`；但在 Chromium 里，隔离组同时是 backdrop root——模糊采样的是那个空组，而不是画布。于是侧边栏看起来像平涂的纸，而中间列（没有隔离祖先）看起来是真玻璃。改用 `isolation: auto` 加 `z-index: 0`：保留层叠上下文，但不制造 backdrop root。
- **右工作台和中间列是一整块不透明平板。** dockkit 的 `[class*='tabHost']` 与 `[data-dockkit-empty]` 用 `--dsw-alias-bg-base` 填充自身，而本皮肤把它映射到 `--isl-surface`。当它铺满整个面板时，下面的玻璃就永远看不见——右面板整条高度实测只有一个纯色。现在这两个元素在右面板和中间列内是透明的。
- **右工作台里多出一条 1px 竖线。** dockkit 给首个标签列画 `.5px` 左边框用于分隔窗格；单窗格时它落在岛屿圆角内侧，被吸附成整 1 个物理像素。现在首列去掉该边框，面板内部的分隔线保持不变。
- **斜杠命令面板透到能读出后面的对话。** 宿主用 `--dsw-menu-surface-fill` 以 70% 填充菜单面，靠大模糊遮住背后内容；玻璃材质降低了模糊强度，于是文字透了上来。现在该填充在玻璃材质下解析为不透明表面。
- **岛屿边框和细阴影一样亮。** 两者都用 `--isl-glass-rim`，于是两个岛之间的缝带着一条硬灰线。边框改用独立的 `--isl-glass-edge`（亮色 0.22 / 暗色 0.04），卡片和浮层继续用更亮的 rim。

#### 调整

- **环境光 wash 不再与位置相关。** 它原本是四颗角落径向渐变，导致左侧岛屿坐在强调色辉光上，而中间和右侧岛屿坐在暖色画布上——三块材质完全相同的面板看起来像三种不同材质。改成两条全宽竖向渐变后，每一列在同一高度被同等染色，岛与岛之间唯一的差异来自底下的画布渐变，而这正是玻璃本该透出来的差异。
- **深色玻璃等于看不见。** `rgba(30, 34, 41, 0.62)` 叠在 `#181D22` 画布上，算出来和画布本身只差三个色阶。提高到 `rgba(52, 58, 67, 0.55)`，深色面板才像浅色主题的 58% 白那样浮在画布之上。
- **模型弹窗重做成卡片。** 两行带标签（模型、推理等级），配一条跟随当前强调色的渐变星空轨道滑块；空状态也画出完整的轨道加滑块，让没有推理等级的模型看起来仍是一个完整控件。宽度收窄到 248px，行改用 `border-box`，不再从卡片右侧圆角处戳出去。

### English

A rendering pass driven by pixel measurements rather than by eye: every item below was located by sampling the running interface, and each fix names the mechanism that produced the artifact.

#### Fixed

- **Sidebar had no working backdrop blur.** The base sheet gives `sidebar-root` `isolation: isolate` so the island's `::after` can sit at `z-index:-1`, but in Chromium an isolated group is a backdrop root — the blur was sampling that empty group instead of the canvas. The sidebar therefore read as flat painted paper while the centre column, which has no isolated ancestor, read as real glass. Replaced with `isolation: auto` plus `z-index: 0`, which keeps the stacking context without creating a backdrop root.
- **The right workbench and the centre column were opaque slabs.** dockkit's `[class*='tabHost']` and `[data-dockkit-empty]` fill themselves with `--dsw-alias-bg-base`, which this skin maps to `--isl-surface`. Inside an island that covers the whole panel, so the glass underneath was never visible — the right panel measured a single flat colour across its entire height. Those two elements are now transparent inside the right panel and the centre column.
- **A stray 1px vertical line inside the right workbench.** dockkit draws a `.5px` left border on the first tab column to separate panes; with a single pane it lands inside the island's rounded corner and snaps to one full pixel. Removed for the first column while leaving the intra-panel dividers intact.
- **The slash-command menu was translucent enough to read the conversation through it.** The host fills menu surfaces with `--dsw-menu-surface-fill` at 70% and relies on a large blur to hide what is behind; the glass material lowers the blur, so text showed through. The fill now resolves to the opaque surface inside the glass material.
- **Island borders were as bright as the hairline shadows.** Both used `--isl-glass-rim`, so the seam between two islands carried a hard grey line. Borders moved to a dedicated `--isl-glass-edge` (0.22 light / 0.04 dark) while cards and popovers keep the brighter rim.

#### Changed

- **The ambient wash is no longer positional.** It was four corner radial gradients, which meant the left island sat on the accent glow while the centre and right islands sat on warm canvas — three panels of identical material reading as three different materials. Replaced with two full-width vertical gradients, so every column is tinted equally at the same height and the only variation between islands is the canvas gradient underneath, which is the variation glass is supposed to reveal.
- **Dark glass was invisible.** `rgba(30, 34, 41, 0.62)` over the `#181D22` canvas resolves to within three levels of the canvas itself. Raised to `rgba(52, 58, 67, 0.55)` so a dark panel floats above the canvas the way the light theme's 58% white does.
- **Model picker rebuilt as a card.** Two labelled rows (model, reasoning effort) with a gradient star-track slider that follows the active accent, and a full track-plus-knob rendered in the empty state so a model without reasoning levels still reads as a finished control. Narrower than before (248px), and its rows are `border-box` so they no longer punch out through the card's rounded right edge.

## [1.0.1] — 2026-11-28

### 中文

#### 新增

- 四张真实界面截图（`assets/screenshot-light.png`、`screenshot-panel.png`、`screenshot-dark.png`、`screenshot-settings.png`），已接入中英文 README 与 `screenshots.json`，让插件市场列表和仓库首页展示皮肤的真实外观。
- 同时删除了改名前的宣传图和旧 Islands 品牌截图，仓库里只保留本皮肤的截图。

### English

#### Added

- Four real interface screenshots (`assets/screenshot-light.png`, `screenshot-panel.png`, `screenshot-dark.png`, `screenshot-settings.png`) wired into both READMEs and into `screenshots.json`, so the market list and the repository front page show what the skin actually looks like.
- Removed the pre-rename promo art and the old Islands-branded screenshots, so the repository only ships screenshots of this skin.

## [1.0.0] — 2026-11-28

### 中文

首个公开版本。

#### 新增

- **浅色 / 深色 / 跟随系统** —— 三档开关，与宿主的外观设置双向同步：改任意一边，另一边立即跟随。跟随系统档读取 `prefers-color-scheme`。
- **13 套配色** —— 7 套纯色（Classic、Violet、Emerald、Amber、Rose、Crimson、Mist）与 6 套渐变（Aurora、Sunset、Lavender、Ocean、Peach、Slate）。每套整体替换 `--isl-*` 令牌，并各有明暗两版。
- **渐变画布** —— 6 套渐变配色把布局框画成对角渐变。
- **玻璃材质** —— 面板变成磨砂半透明玻璃，带背景模糊与强调色环境光；一个开关可切回实色卡片。
- **自定义强调色** —— 配色卡与强调色卡上都有取色器；强调色与配色相互独立。
- **玻璃模型弹窗** —— 渐变表面、背景模糊与柔和入场动画，作用于宿主的模型 / 推理等级菜单，并在空推理面板里画了一条装饰性滑轨。
- **浮动控制面板** —— 侧边栏垂直居中处的一个按钮，打开后是包含主题、材质、配色、强调色的紧凑面板。
- **护眼配色** —— 浅色下为暖白，深色下为柔炭灰，用于长时间使用降低眩光。
- **统一圆角** —— 所有岛屿圆角统一，设置页改为两列卡片网格。

#### 调整

- 侧栏图标跟随当前强调色（房子图标始终着色，其余在悬停与激活时着色）。
- 房子启动器垂直居中，上下各有一条细线分隔，两侧间距相等。
- 左下角账号头像隐藏（仅视觉隐藏，账号 DOM 仍挂载）。
- 设置文案改为「全局配色」/「强调配色」，以体现两者各自独立的作用。

#### 兼容性

- 存储键统一使用 `dsh-islands-ui-plus:` 前缀，DOM 属性统一使用 `data-islands-*`，可与其他皮肤共存而不冲突。
- 所有自定义都是追加的一张覆盖样式表，由 `html[data-islands-theme]`、`body[data-islands-glass]`、`body[data-islands-palette]` 驱动（后者优先）。
- `package.json` 的 `name`、`cordis.patch.yml` 的行名与 `client.js` 里 `__ModuleLoader__.load({ id })` 三处必须是同一个字符串——不一致则客户端模块不会注册。

### English

First public release.

#### Added

- **Light / dark / auto** — a three-way switch kept in two-way sync with the host appearance setting: change either one and the other follows immediately. Auto tracks `prefers-color-scheme`.
- **13 palettes** — 7 solid (Classic, Violet, Emerald, Amber, Rose, Crimson, Mist) and 6 gradient (Aurora, Sunset, Lavender, Ocean, Peach, Slate). Each swaps the full `--isl-*` token set, with separate light and dark variants.
- **Gradient canvas** — the 6 gradient palettes paint the layout frame as a diagonal gradient.
- **Glass material** — panels become frosted translucent glass with backdrop blur and an accent-tinted ambient wash; a toggle returns to solid cards.
- **Custom accent picker** on both the palette card and the accent card; accent stays independent of the palette.
- **Glass model popover** — gradient surface, backdrop blur and a soft entrance animation for the host's model / reasoning-effort menu, plus a decorative slider track in the empty effort pane.
- **Floating control popover** — a rail button near the vertical centre that opens a compact panel with theme, material, palette and accent.
- **Eye-comfort palette** — warm off-white in light mode, soft charcoal in dark mode, to cut glare over long sessions.
- **Unified corner radius** across all island corners, and a two-column grid-of-cards settings page.

#### Changed

- Rail icons follow the active accent (the house glyph is always accent-tinted; others on hover and when active).
- The house launcher is centred vertically with hairline separators above and below, with equal spacing on both sides.
- The bottom-left account avatar is hidden (visual only; the account DOM stays mounted).
- Settings copy renamed to 「全局配色」/「强调配色」 to reflect their independent roles.

#### Compatibility

- Everything is namespaced under `dsh-islands-ui-plus:` for storage keys and `data-islands-*` for DOM attributes, so the skin installs cleanly next to other skins without collisions.
- All customisation is an appended override sheet driven by `html[data-islands-theme]`, `body[data-islands-glass]` and `body[data-islands-palette]` (last-wins).
- `package.json` `name`, the `cordis.patch.yml` row name and the `__ModuleLoader__.load({ id })` call in `client.js` are the same string — the client module will not register if they diverge.

[1.0.2]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.2
[1.0.1]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.1
[1.0.0]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.0

# Changelog

All notable changes to Glass Cards UI (`Glass-Cards-UI`) are documented here.
Every release is announced in **both Chinese and English** — the release page
shows exactly the section below, so a version without both languages does not
publish.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.4] — 2026-11-30

### 中文

这一版把输入栏从一排裸文字做成一组玻璃胶囊，并把模型与推理等级拆成两个各自独立的按钮。

#### 新增

- **推理等级成为独立按钮。** 注册在 `conversation.input.right` 槽位上，落点就在模型按钮左侧，与宿主原生选择器同级。按钮文字随当前档位变化（`推理：低` / `推理：中` / `推理：高` / `推理：Max`），点开是一张「推理强度」卡片：标题右侧标注当前模型名与「已解锁隐藏档位」，主体是一条分段胶囊（低 / 中 / 高 / Max · 无限算力），选中段用强调色填充并加内描边，末档存在时底部补一行提示。数据仍走 `modelDirectories`，与原生滑块共用一份目录，切档后立即提交。
- **原生模型菜单直接落在搜索列表。** 宿主的模型弹窗原本是两级：先给「模型 / 推理等级」两行，点进去才是列表。现在点开就落到带搜索框的一屏分组列表。做法是捕获 `mousedown`，在 `MutationObserver` 的微任务里把那一行点掉，赶在浏览器绘制之前完成，因此看不到中间态；展开期整层 `visibility: hidden`，等 `:has(button[role='menuitemradio'])` 成立（也就是真选项出现）才放行，滑轨与团队协作开关一帧都不会露出来。
- **输入栏每个控件都是玻璃胶囊。** 加号、权限、积分、模型、推理、发送六个按钮统一成胶囊轮廓：上浅下深的渐变底 + `backdrop-filter: blur(18px) saturate(165%)` + 顶部一道 1px 内高光 + 极淡内描边 + 底部收光。强调色分层染色，模型最重、加号与权限最轻、推理胶囊保持中性冷灰，发送键仍是实心强调色、只叠一层白色高光。

#### 调整

- **输入框本身是浮在画布上的卡片。** 填充取 `--isl-surface` 与白色按 22% 混合，18px 圆角，三层极短阴影，不挂 `backdrop-filter`——那会让它和背后的对话在边缘接缝。因为宿主 `composerSeat` 上铺了一层不透明渐变，阴影必须在卡片外的很小余量里画，所以短而淡。
- **模型按钮与推理按钮彻底分开。** 宿主把模型名和推理等级装同一个按钮里，CSS 拆不出两个可点元素。现在宿主按钮里的等级文字隐藏，推理等级由独立按钮承担，两个按钮各自弹各的菜单。
- **模型菜单不再实时模糊。** 材质层的模糊强度来自 CSS 变量 `--dsw-menu-backdrop-filter`，任何 `backdrop-filter: none` 声明都覆盖不掉它。改成把这个变量置为 `none`、`--dsw-menu-surface-fill` 指向表面色，菜单改为不透明表面；顺带把展开时的重绘开销降下来。
- **暗色下的胶囊重新取色。** 旧规则把蓝色强调色直接混进文字，压在同样偏蓝的暗底上，对比度几乎为零。现在暗色用强调色 22%～34% 混表面作底、近白作字，并加一圈内描边，六个按钮都能看清。

#### 修复

- **点模型选择会卡顿。** 自动展开那段原本用 16ms 间隔无条件连点最多 40 次「模型」行，每次点击都让 34 个选项重渲染，于是明显假死。现在最多点两次、间隔放宽到 40ms，并在拿到目标状态后立刻停手。
- **点开菜单会闪一下旧的根面板。** 见上面的菜单改造：展开期整层不绘制，只有真选项出现才可见。

### English

The composer turns from a row of bare text buttons into a set of glass capsules, and the model and the reasoning level become two separate buttons.

#### Added

- **The reasoning level is its own button.** Registered on the `conversation.input.right` slot, it lands to the left of the model button, level with the shipped selector. Its label tracks the current tier (`Reasoning: Low` / `Mid` / `High` / `Max`), and it opens a "Reasoning strength" card: the model name and "hidden tiers unlocked" sit at the right of the title, the body is a segmented capsule (Low / Mid / High / Max · Unlimited) with the selected segment filled in the accent colour and given an inner rim, and a hint line appears at the bottom when a top tier exists. It reads the same `modelDirectories` entry as the native slider and commits immediately.
- **The model menu lands on the searchable list.** The shipped popup used to be two levels deep: a pair of rows for "model / reasoning level", then the list behind them. Opening it now lands straight on the searchable, grouped list. The `mousedown` is captured and the row is clicked from a `MutationObserver` microtask, before the browser paints, so no intermediate state is ever drawn; the whole surface stays `visibility: hidden` until `:has(button[role='menuitemradio'])` matches — that is, until real options exist — so neither the rail nor the teamwork switch is ever visible.
- **Every composer control is a glass capsule.** The add, permission, credits, model, reasoning and send buttons share one capsule silhouette: a light-to-deep vertical gradient, `backdrop-filter: blur(18px) saturate(165%)`, a 1px highlight along the top, a faint inner rim, and a bottom lip. The accent tints them in layers — heaviest on the model, lightest on add and permission, neutral cool grey for reasoning — while the send button stays solid accent with a white highlight layered on top.

#### Changed

- **The composer itself is a card floating on the canvas.** Its fill mixes `--isl-surface` with white at 22%, 18px radius, three very short shadows, and no `backdrop-filter` — that would seam against the conversation behind it. The host paints an opaque gradient on `composerSeat`, so the shadow has only a few pixels of room outside the card and has to stay short and faint.
- **The model button and the reasoning button are truly separate.** The host packs the model name and the reasoning level into one button, and CSS cannot split one element into two clickable ones. The level text inside the shipped button is now hidden and the reasoning level has its own button, each opening its own menu.
- **The model menu no longer blurs live.** The material layer's blur strength comes from the `--dsw-menu-backdrop-filter` custom property, which no `backdrop-filter: none` declaration can override. That property is now set to `none` and `--dsw-menu-surface-fill` points at the surface colour, so the menu is an opaque surface; this also removes the repaint cost while it is open.
- **Dark-mode capsules were re-coloured.** The old rules mixed the blue accent straight into the text, on top of an equally blue-tinted dark fill, leaving almost no contrast. Dark mode now uses the accent at 22–34% over the surface for the fill, near-white for the text and an inner rim, so all six buttons read clearly.

#### Fixed

- **Opening the model selector stuttered.** The auto-expand ran an unconditional 16ms loop that clicked the "model" row up to 40 times, and each click re-rendered 34 options, so the interface froze visibly. It now clicks at most twice, at 40ms, and stops as soon as the target state is reached.
- **Opening the menu flashed the old root pane.** See the menu rework above: the surface is not painted at all during the transition and only becomes visible once real options exist.

## [1.0.3] — 2026-11-30

### 中文

这一版把原生模型弹窗收进同一套视觉，并把推理等级做成真正可拖的控件。

#### 新增

- **原生模型弹窗自带推理滑块。** 宿主把「模型 / 推理等级 / 启用智能体团队协作」三行画在同一个 `MenuSurface` 里，过去要拖推理等级只能点进二级菜单。现在通过 `conversation.input.model.options` 槽位注入一个滑块组件，注册在「推理等级」行下方，默认生效、不受任何开关控制。拖动时只移动预览，松手（或按方向键 / Home / End）才真正提交，避免拖动过程中反复请求。模型只有一档推理等级时不渲染整块；提交失败会在滑块下方显示一行错误文字。滑块读取 `modelDirectories` 的目录对象，与插件自己的选择器共用同一份数据。
- **平滑光标颜色直接读强调色。** 新增一组规则覆盖 `input` / `textarea` / `contenteditable`，`caret-color` 解析为 `--isl-accent`，浮层绘制的光标竖条同源。设置页搜索框这类非 composer 的可编辑元素以前一直是浏览器默认色，现在也跟着变。

#### 调整

- **原生模型弹窗改成卡片。** 宽度收到 264px（宿主原本是 `fit-content`，实测约 316px），内边距 5px、圆角 13px，三行改成胶囊行（`border-radius: 999px`、最小高度 30px、左右 11px）。作用域用内联样式里的 `--dsh-model-anchor` 限定，普通右键菜单的形状不受影响。
- **滑块轨道加宽，并改成一条连续渐变。** 卡片轨道 14 → 18px、原生弹窗 10 → 15px；填充段不再分成「纯色填充 + 深灰槽」两截，而是整条轨道铺一层 `linear-gradient(90deg, accent 42% 混白 → accent 100%)`，左浅右深，未滑到的部分也在同一条渐变上，因此看不到接缝。滑块回到白色圆点（卡片 20px / 原生 18px），外圈两层光晕（强调色 3px + 白 1px）；步进圆点缩到 4px 半透明白。全部走 token，玻璃亮 / 玻璃暗 / 经典亮 / 经典暗四套组合与强调色切换都自动跟随。
- **设置页去掉两张卡。** 「覆写模型选择器」与「平滑输入光标」不再占卡片——原生弹窗已经自带滑块，光标常开。底层的 localStorage 键与开关逻辑保留，只是设置页不再引用，因此老用户的偏好不会被清掉。设置页现在只留：启用开关、明暗、卡片材质、全局配色、强调配色。

### English

The native model popup joins the same visual language, and the reasoning level becomes a control you can actually drag.

#### Added

- **The shipped model popup carries its own reasoning slider.** The host draws "model / reasoning level / enable agent teamwork" as three rows inside one `MenuSurface`, so changing the reasoning level used to mean opening a second pane. A slider component is now injected through the `conversation.input.model.options` slot and registers directly under the reasoning row — on by default, behind no switch. Dragging only moves a preview; the selection commits on pointer-up (or Arrow keys / Home / End), so a drag does not fire a request per pixel. Models with a single reasoning level render nothing at all, and a failed commit prints one line of error text below the rail. The slider reads the same `modelDirectories` entry as the plugin's own picker, so both see one source of truth.
- **The smooth caret now reads the accent directly.** A new rule covers `input` / `textarea` / `contenteditable` and resolves `caret-color` to `--isl-accent`, with the overlay-drawn caret bar using the same source. Editable fields outside the composer — the settings search box, for instance — used to keep the browser default and now follow along.

#### Changed

- **The shipped model popup is a card.** Width pinned to 264px (the host uses `fit-content`, measured around 316px), 5px padding, 13px radius, and the three rows become pills (`border-radius: 999px`, 30px minimum height, 11px side padding). Scoped by the `--dsh-model-anchor` custom property the popup carries inline, so ordinary context menus keep their own compact shape.
- **The rail got wider and became one continuous ramp.** Card rail 14 → 18px, shipped popup 10 → 15px. The fill is no longer split into "solid colour plus dark trough": the whole track carries `linear-gradient(90deg, accent 42% mixed with white → accent 100%)`, light at the left and deep at the right, with the untouched half sitting on the same gradient so no seam appears. The knob returns to a white dot (20px card / 18px popup) with a two-layer halo (3px accent plus 1px white), and the step dots shrink to 4px translucent white. Everything reads tokens, so glass-light, glass-dark, classic-light, classic-dark and every accent switch all follow automatically.
- **Two settings cards are gone.** "Model-selector override" and "Smooth caret" no longer take a card — the native popup carries its own slider, and the caret stays on. The underlying localStorage keys and switch logic remain; the settings page simply stops referencing them, so existing preferences are not wiped. What is left: master switch, theme, card material, global palette, accent.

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

[1.0.3]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.3
[1.0.2]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.2
[1.0.1]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.1
[1.0.0]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.0

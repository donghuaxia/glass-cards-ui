# Changelog

All notable changes to Glass Cards UI (`glass-cards-ui`) are documented here.
Every release is announced in **both Chinese and English** — the release page
shows exactly the section below, so a version without both languages does not
publish.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.3] — 2027-01-02

### 中文

1.1.3 带来主题启动动画与可保存的开关：每套配色都有对应的手绘场景，开启时在启动阶段播放一次，关闭时直接进入界面；同时精简配色入口并加固开关状态。

**新增**

- **启动主题动画。** 为 13 套配色分别绘制独立的 SVG + CSS 场景和中文题签，沿用当前配色的色彩语言。动画使用合成层变换与透明度，不依赖位图、滤镜或背景模糊；支持系统的「减少动态效果」设置，也可按 `Esc` 或点击提前跳过。
- **主题动画开关。** Glass Cards UI 设置面板新增独立开关，开启后立即预览一次并持久化，关闭后直接进入界面；状态保存在本地，重新启动应用时仍然有效。

**调整**

- **配色与强调色统一。** 移除自定义强调色入口，强调色由当前主题配色统一决定，保留 13 套完整配色，避免自由调色破坏场景、文字和控件的对比度。
- **启动动画界面收敛。** 题签只保留主题名称和中文副标题，移除英文品牌标识及多余的装饰样式。

**修复**

- **关闭后仍播放动画。** 启动读取失败时改为默认不播放，切换时直接读取已保存的值，避免冷启动存储尚未就绪或界面状态陈旧时误播。
- **重载或热更新重复播放。** 每次应用会话只自动播放一次；重载界面或加载更新后的插件不会重播，也不会先后出现新旧两种题签。重新开启开关仍可主动预览，真正重启应用且开关开启时只播放一次。
- **启动阶段原生标题栏按钮。** 在动画开始退场时立即恢复原生窗口按钮的显示条件，避免工作区已出现但标题栏按钮短暂空白的闪烁。

### English

Version 1.1.3 introduces illustrated theme startup animations and a persistent switch. Each palette now has its own scene that plays once at launch when enabled, while disabling the switch opens the interface directly. Palette controls are simplified and stored preferences are hardened.

**Added**

- **Theme startup animation.** Each of the 13 palettes has an original SVG + CSS scene with a Chinese caption that follows the active colour scheme. Motion uses compositor transforms and opacity only — no bitmaps, filters or backdrop blur. It respects the system reduced-motion preference and can be skipped with `Esc` or a click.
- **Theme animation switch.** A dedicated toggle in the Glass Cards UI panel previews the animation immediately when switched on and saves the choice. Turn it off to enter the interface directly; the setting survives application restarts.

**Changed**

- **Palette-owned accents.** The free-form custom accent control is retired so each palette owns its accent colour consistently. All 13 palettes remain available, protecting scene, text and control contrast.
- **Cleaner startup caption.** The caption now shows only the theme title and Chinese subtitle; the English brand label and its extra decorative styling were removed.

**Fixed**

- **Animation playing while switched off.** Startup now fails closed when storage cannot be read, and toggling reads the durable value directly. A cold-boot storage delay or stale interface snapshot can no longer enable playback unexpectedly.
- **Duplicate playback on reload or hot update.** The story is automatically shown once per application session. Reloading the interface or loading an updated plugin no longer replays it or alternates between old and new captions. Switching the animation back on still previews it on demand, and a real app restart with the switch on plays it exactly once.
- **Native caption buttons during startup.** Native window buttons are released as soon as the exit fade begins, preventing a brief blank titlebar after the workspace becomes visible.

## [1.1.2] — 2026-12-31

### 中文

1.1.2 统一深色模式的细边线，让卡片、输入区、菜单与侧栏控件的轮廓更清楚，同时保持原有布局和配色。

**调整**

- **统一的深色模式轮廓线。** 深色模式下，较弱的柔和边线、常规边线、玻璃边缘和输入区描边统一使用与标题栏分隔线相同的、随配色变化的轮廓色。侧栏卡片、会话行、输入区、弹出菜单、胶囊按钮与设置控件不再各自使用强弱不一的低透明度白线。
- **只改线条，不改变层次。** 保留顶部高光、渐变填充、强调色描边、圆角、模糊和投影；浅色模式继续使用原有边线色值。

### English

Version 1.1.2 unifies the fine outlines in dark mode, making the contours of cards, the composer, menus and sidebar controls easier to read while keeping the existing layout and colours.

**Changed**

- **One dark-mode outline colour.** In dark mode, the softer borders, regular borders, glass edges and composer edge now all use the same palette-aware outline colour as the titlebar separator. Sidebar cards, session rows, the composer, popup menus, pill buttons and settings controls no longer each use a different low-opacity white line.
- **Lines only, with the layering preserved.** Top highlights, gradient fills, accent borders, radii, blur and elevation stay as they were. Light mode keeps its original border colours.

## [1.1.1] — 2026-12-30

### 中文

1.1.1 是界面交互与细节修整版本：集中完善侧栏图标的整理方式，让右键菜单和拖拽都能在上下栏之间移动图标，并统一收细深色模式的高光、修正配色与标题栏过渡。

**调整**

- **统一的侧栏图标菜单。** 右键任意侧栏图标（包括设置与 Glass Cards）即可看到完整图标总览；点选图标后可将其放到上栏、下栏或隐藏，已隐藏的图标可随时恢复。
- **跨上下栏拖拽排序。** 图标可以在上栏、下栏之间移动并自由排序，设置与 Glass Cards 也纳入同一套位置记忆；拖动过程中即时保存，页面重载后不再回到旧顺序。
- **右键响应更直接。** 右键在按下时即打开菜单，不再等待松开触发系统菜单事件；同时保留键盘菜单键、触摸长按与纯鼠标事件的兼容回退。
- **配色与标题栏过渡。** 自定义强调色改为动态派生，使配色预览与圆角、按钮、焦点等位置实时联动；深色玻璃标题栏继续与主画布颜色衔接。

**修复**

- **深色模式顶部描边。** 去除左侧工作区、中间对话区、右侧工作台和输入框顶部的额外内高光，只保留单层 `1px` 边框与柔和投影，不再出现双层亮边。
- **侧栏菜单定位。** 图标菜单与二级菜单统一贴在侧栏右侧并按窗口边界收拢，不再遮挡图标列；图标较多时自动压缩排布，避免末尾入口滚出可视区域。

### English

Version 1.1.1 is a focused interaction and polish release: sidebar icons can now be arranged consistently through both menus and drag-and-drop, dark-mode highlights are reduced to hairlines, and palette and caption transitions are corrected.

**Changed**

- **Unified sidebar icon menu.** Right-click any rail icon, including Settings and Glass Cards, to see the complete icon overview. Open an icon to place it above, place it below, or hide it, and restore hidden icons at any time.
- **Drag across the upper and lower rails.** Icons can move between rails and be reordered freely; Settings and Glass Cards now share the same remembered placement. Changes are persisted during the drag, so reloading no longer restores an older order.
- **Faster right-click response.** The menu opens on pointer down instead of waiting for the context-menu event on release, while keyboard menu keys, touch long-press and mouse-only event fallbacks remain supported.
- **Palette and caption transitions.** Custom accent colours now derive dynamically for live previews and for corners, buttons, focus rings and related states. The dark glass caption continues to blend with the canvas below it.

**Fixed**

- **Dark-mode top outlines.** Removed the extra inset highlight from the top of the left workspace, centre conversation, right workbench and composer. Each now keeps a single `1px` border with a soft ambient shadow instead of a doubled bright edge.
- **Sidebar menu positioning.** Primary and secondary icon menus stay beside the rail and clamp to the viewport instead of covering the icon column. Dense rails share the available height evenly so the final entry does not scroll out of view.

## [1.1.0] — 2026-12-29

### 中文

1.1.0 以底部状态栏的整体重做为重点：把分散的原生读数与插件统计收进一条安静、可读、随窗口自适应的状态栏，并让所有弹框围绕各自的触发按钮居中。

**新增**

- **桌面端原生重启入口。** 宿主侧新增受同源令牌保护的本地控制接口，Windows 桌面端可以从原生标题栏直接重启应用；同源校验、请求体大小限制与恒定时间令牌比较阻止跨站或伪造调用。
- **底栏节省与缓存合并摘要。** 将 Billion Context 压缩节省量与会话缓存命中率合并为一条紧凑读数，完整的压缩次数、调用次数、缓存读取／计费输入与会话 Token 总计保留在悬浮提示及仪表盘中。

**调整**

- **底栏重构为安静的单行布局。** 当前活动、上下文占用、账户余额、提示音与仪表盘统一成一行，精确贴合输入框宽度；窄屏按优先级逐项收起次要读数，不再出现重复统计、无意义的在线／版本占位或“去充值”按钮。
- **活动读数只在运行时展开。** 空闲时只显示轮次；运行中才显示平均输出速度与本轮耗时，速度按量级格式化，低于 10 tok/s 时也保留一位小数。
- **底栏弹框统一以触发按钮为中心对齐。** 账户概览、上下文、提示音与会话仪表盘都以对应按钮的水平中心为基准；靠近视口边缘时自动收敛，保证面板完整可见。
- **对比度与可读性。** 底栏主文字改用主题次级标签色，浅色底上的对比度由约 3.01:1 提升到 6.32:1；次要标签保持弱化层级。

**修复**

- **DOM 降级模式不再丢失原生统计。** 只在真实插槽模式下隐藏重复的宿主统计，降级时继续保留宿主读数；极端窄屏下也不会隐藏整条状态栏。
- **键盘焦点与语义。** 上下文按钮、图标按钮补齐 `focus-visible` 焦点轮廓，活动区、节省摘要与离线徽章补充无障碍角色。
- **清理旧样式与文档。** 移除已废弃的分隔点与旧在线／充值样式，同步更新中英文 README 的底栏说明。

### English

Version 1.1.0 centres on a ground-up redesign of the bottom status dock: scattered native readouts and skin counters now live in one quiet, legible, width-adaptive strip, and every dock popover is centred on its own trigger button.

**Added**

- **Native desktop restart control.** A loopback, same-origin token-protected control route lets the Windows desktop host restart directly from the native title bar; same-origin checks, a request-size cap and constant-time token comparison reject cross-site or forged calls.
- **Combined savings and cache summary.** Billion Context compression savings and the session cache-hit rate now share one compact readout, while full fold/call counts, cached/billed input and session token totals remain in the tooltip and dashboard.

**Changed**

- **Quieter single-row dock.** Session activity, context occupancy, account balance, chimes and the dashboard share one strip aligned to the composer width. Secondary readings drop away in priority order on narrow windows, with no duplicate stats, no always-on online/version filler and no redundant top-up button.
- **Activity expands only while running.** Idle shows just the turn count; running adds average output speed and this turn's elapsed time. Speed is formatted by magnitude so rates below 10 tok/s keep one decimal instead of rounding to zero.
- **Dock popovers centred on their buttons.** Account overview, context, chime settings and the session dashboard all align horizontally to their trigger's centre, clamping gently near viewport edges so the panel stays fully visible.
- **Contrast and legibility.** Primary dock text now uses the theme's secondary label colour, lifting contrast on the light surface from ~3.01:1 to 6.32:1 while keeping secondary labels quiet.

**Fixed**

- **DOM fallback keeps native statistics.** Duplicate host pills are hidden only in the real slot mode; the DOM fallback keeps the host's own readouts, and the whole strip is never hidden at extreme widths.
- **Keyboard focus and semantics.** Context and icon buttons gain `focus-visible` outlines; the activity group, savings summary and offline badge carry appropriate ARIA roles.
- **Cleanup and docs.** Removed obsolete separator, online and top-up styles, and refreshed the dock description in both READMEs.

## [1.0.18] — 2026-12-27

### 中文

这个版本集中修复了输入区工具条、底部状态栏和桌面标题栏的对齐与配色：六项输入控件在默认窗口宽度下保持一行，余额胶囊只保留紧凑读数，窗口按钮区与页面标题带使用同一底色。

**修复**

- **输入区六项控件保持一行。** 收紧输入卡片底部工具条的间距与图标按钮内边距，并收起没有内容的活动占位；加号、权限、模型、修为、余额与发送控件在默认宽度下不再换行。余额胶囊隐藏重复的“跟随全局”模式后缀并收紧留白，完整模式仍可在用量弹层中查看。
- **底部状态栏精确贴合输入框。** 同时追踪插件挂载的与宿主原生渲染的状态栏，按真实输入卡片的宽度更新并监听尺寸变化；窗口缩放、侧栏或布局改变后不再沿用旧宽度。
- **桌面标题栏跟随界面取色。** 切换明暗、配色或玻璃／经典材质后，Windows 原生标题栏与窗口按钮区会重新读取颜色；浅色和深色玻璃都使用与可见标题带一致的不透明合成色，消除右侧窗口按钮区与左侧标题带的色差，经典材质使用与页面相同的实色表面。

### English

This release focuses on the colour and alignment of the composer toolbar, bottom status dock and desktop title bar. Six composer controls stay on one row at the default window width, the balance pill keeps only its compact readout, and the native window buttons share the page caption strip's colour.

**Fixed**

- **Keep the six composer controls on one row.** Footer spacing and icon-button padding are tightened, and the empty activity placeholder is collapsed so the plus, permission, model, reasoning, balance and send controls no longer wrap at the default width. The balance capsule hides its redundant `Follow global` mode suffix and trims its padding; the full mode remains available in the usage popover.
- **Make the bottom status dock match the composer.** Docks mounted by the skin and docks rendered natively by the host are both tracked against the real composer card's width, with resize observation. Stale widths no longer remain after the window, sidebars or layout change.
- **Match the desktop title bar to the interface.** After a light/dark, palette or glass/classic change, the Windows native caption and window-button area rereads its colours. Light and dark glass now use the same opaque composite colour as the visible caption strip, removing the brightness mismatch between the window buttons and the strip; classic uses the same solid surface colour as the page.

## [1.0.17] — 2026-12-27

### 中文

这个版本让 Glass Cards UI 跟上了 DeepSeek Harness `0.4.0-r1`，并刷新了插件市场里排序第五、第六的两张预览截图，把近期完成的界面改进一并带到最新版本。

**兼容**

- **支持 DeepSeek Harness 0.4.x（含 `0.4.0-r1`）。** 将 `engines.dsh` 与 `dsh.compatibility.dsh` 的版本范围更新为 `>=0.2.2-rc.1 <0.5.0-0 || >=0.3.0-0 <0.5.0-0 || >=0.4.0-0 <0.5.0-0`，使 `0.2.2-rc.1` 至 `0.4.x` 的稳定版以及 `0.3.0-rc.3`、`0.4.0-r1`、`0.4.0-rc.1` 等预览版均可安装和启用；`0.5.0-0` 及之后的版本仍不在兼容范围内。中英文说明同步更新。

**新增**

- **模型与修为浮轮。** 底部模型选择与修为选择改用紧凑的浮轮：精选卡片居中，拖拽、滚轮与键盘均可切换，适应窗口宽度并贴靠输入区。修为浮轮保留练气、筑基、金丹、元婴与化神的识别色，当前境界、刻度与选中态清楚可见。

- **主题响应与新的应用图标。** 浮轮的表面、卡片与文字会随当前配色和明暗主题换肤，不再固定成一套颜色；插件图标换新，并同步更新 180 px 市场图标。

**调整**

- **界面细节整理。** 修为选择标题、轮盘排版与文字对齐统一；模型选择按钮采用与输入区一致的玻璃材质；权限菜单、账户面板与底部会话统计 / Token 用量弹框贴齐触发按钮中心；输入框里的待发送图片预览放大为与模型选择面板一致的 `176 × 187 px`，移除按钮同步适配。

**修复**

- **弹层遮挡与对齐。** 修复模型菜单文字重叠、右下角状态弹框偏离触发按钮，以及较窄宽度下浮层被裁切或遮挡底部控件的问题；多个浮层打开时保持清晰的边界和留白。

### English

This release brings Glass Cards UI in line with DeepSeek Harness `0.4.0-r1` and refreshes positions five and six in the marketplace preview set, shipping the recent interface improvements in the latest version.

**Compatibility**

- **DeepSeek Harness 0.4.x support, including `0.4.0-r1`.** The `engines.dsh` and `dsh.compatibility.dsh` declarations now use `>=0.2.2-rc.1 <0.5.0-0 || >=0.3.0-0 <0.5.0-0 || >=0.4.0-0 <0.5.0-0`, so stable releases from `0.2.2-rc.1` through `0.4.x` as well as prereleases including `0.3.0-rc.3`, `0.4.0-r1` and `0.4.0-rc.1` can install and enable the skin. `0.5.0-0` and later remain outside the supported range. Both READMEs are updated to match.

**Added**

- **Compact model and reasoning wheels.** The bottom model and cultivation-level controls now use pocket carousels: a focused hero card, shoulders peeking from either side, drag, wheel and keyboard switching, and layout that adapts to the window and anchors to the composer. The reasoning wheel keeps distinct realm accents for Qi Refining, Foundation, Golden Core, Nascent Soul and Spirit Transformation, with a legible scale, current level and selection.

- **Theme-reactive surfaces and a new app icon.** Wheel surfaces, cards and text now follow the active palette and light / dark appearance instead of staying on one fixed colour set. The plugin icon is redrawn and the 180 px marketplace icon is updated with it.

**Changed**

- **Interface finish.** Reasoning titles, wheel typography and text alignment are unified; the model trigger adopts the same glass material as the composer; permission, account, session-statistics and token-usage popovers centre under their triggers; pending composer image previews are enlarged to `176 × 187 px`, matching the model panel, with controls scaled to fit.

**Fixed**

- **Popup overlap and alignment.** Model-menu text overlap, right-hand status popovers drifting away from their triggers, and clipping or bottom-control overlap at narrower widths are fixed, keeping popup edges and surrounding spacing clean when several layers are open.

## [1.0.16] — 2026-12-25

### 中文

这个版本把欢迎页变成一块真正会读数据的活动面板，并重新梳理了活动卡片与底部状态栏的材质、宽度和留白；切换会话、缩放窗口或展开右侧栏时的残影、跳动和透明遮挡也一并修复。

> **更新预告｜下一大版本将带来主题字体更换。** 字体的选择会跟随主题走，不再是这一版的小修小补，而是下一个大版本的重点更新，敬请期待。

**新增**

- **欢迎页活动面板。** 新建会话的欢迎页会在输入框上方显示真实的活动概览，直接读取宿主的会话与工作区记录。**概览**用近 26 周日历热图展示每天的活跃会话；**趋势**用柱状图展示每周的活跃会话，切到近 30 天或近 7 天时改为逐日统计。顶部同时显示会话数、活跃天数和活跃工作区，图表标出峰值与合计，并支持按工作区、全部时间 / 近 30 天 / 近 7 天筛选。统计按本地时区的自然日汇总，跨夏令时不会把会话算到相邻一天；空白草稿和未列入用户会话列表的子代理记录不计入。界面文案跟随宿主语言切换。活动面板只属于欢迎页，进入已有对话后不会出现。

**调整**

- **活动卡片与输入框同宽，并随布局自动让出空间。** 卡片不再使用独立的最大宽度，而是直接贴合输入框对话框的左右边界；窗口缩放、侧栏收合或右栏展开时即时重新对齐。平常欢迎页按整个可见窗口的光学中心摆放，上下留白均衡；底部工作台展开后改为在输入区上方的可用区域内居中，不再下沉贴住底部面板，状态栏与面板之间保留清楚的间隔，上下留白也随之对称。
- **概览与趋势始终保持同一尺寸。** 两个页签共用同一份实测高度，切换时卡片不会缩小、长高或带动下方输入框跳动；卡片的外部投影已经去掉，只保留轻薄的边界。热图格子与趋势图随宽度连续缩放，窄到最苛刻的卡片宽度时也为较长的趋势脚注预留位置，中英文都不会因页签切换改变外框。
- **经典与玻璃两种材质彻底分开。** 活动卡片在经典模式使用不透明的主题底色，统计格、按钮与图标全部为实色，没有背景模糊、玻璃反光或顶部高光；玻璃模式保留半透明渐变、磨砂与内高光。底部状态栏采用同一原则：经典模式深浅两色均为实色、无模糊和反光；玻璃浅色保留原来的通透效果，深色则降低模糊与饱和度、收敛描边和顶光，不再糊成厚重的一片。
- **底部状态栏精确跟随输入框宽度。** 直接用真实对话框的边框盒宽度驱动两侧边缘，并在窗口、侧栏、右栏或材质切换后重新量取；窄屏下仍只保留必要读数，不挤压或裁字。

**修复**

- **切换会话时活动卡片闪现在错误页面。** 从欢迎页进入已有对话时，旧卡片可能在新页面上停留片刻才消失；现在先由样式立即封住旧画面，再等新宿主提交完成后才显示，每个宿主实例也带有独立标记，旧卡片不会串入新页面。
- **缩放窗口时出现一帧错位。** 宽度刚变化的瞬间，卡片可能仍按上一次宽度算出的高度定位，造成一帧上下留白不均；现在在绘制前完成实测修正，新尺寸的第一帧即保持对齐。
- **工作区名称变长后卡片压住输入框。** 较长的名称会让筛选器撑宽、标题折成两行，卡片随之长高，但旧的定位仍按原高度计算；现在持续观察卡片自身尺寸并立即重算，标题折行、数据刷新或字体载入都不会让卡片盖住输入区。
- **右侧边栏全屏时透明叠字。** 右侧面板处于全屏模式时，主题不再把它当作普通玻璃区去透明化，而是保留宿主的不透明表面，避免浮层内容与背后的会话文字重成一片。

### English

This release turns the welcome page into a real, data-driven activity dashboard, and reworks the material, width and breathing room of both that card and the bottom status dock. Ghost overlays, one-frame jumps and transparent overlap around session switches and side panels are fixed along with it.

> **Coming next｜Theme font switching is on the way for the next major release.** Choosing a font will follow the active theme. Rather than a small patch, it is the headline change planned for the next major version — stay tuned.

**Added**

- **Welcome activity dashboard.** A new-conversation welcome page now shows a real activity overview above the composer, read directly from the host's session and workspace records. **Overview** maps active sessions onto a 26-week calendar heatmap; **Trend** plots weekly active sessions as bars, switching to daily buckets for the last 30 or 7 days. The top row shows sessions, active days and active workspaces, while the charts report peak and total; filter by workspace and by all time / last 30 days / last 7 days. Counts follow local calendar days and stay stable across daylight-saving changes; blank drafts and retained subagent rows outside the user's session list are excluded. Labels follow the host language. The dashboard belongs only to the welcome page and never appears inside an existing conversation.

**Changed**

- **The activity card now shares the composer's width and yields space automatically.** Its independent max-width is gone: both edges follow the real composer border box, so resizing the window, collapsing the rail or opening the right panel realigns it immediately. On the normal welcome page it sits at the optical centre of the visible window with equal air above and below. When the bottom workbench opens it centres inside the available hero area instead of sinking against the panel, keeping a clear gap above the workbench and balanced margins around the card.
- **Overview and Trend keep one size.** Both tabs share the same measured height, so switching never shrinks or grows the card or makes the composer jump. The outer drop shadow is removed, leaving a light, crisp boundary. Heatmap cells and trends scale continuously with width, and even at the narrowest usable card the longer trend footnote is reserved for both views and both languages so the outer box cannot change on a tab click.
- **Classic and glass are now genuinely separate materials.** In Classic the activity card uses an opaque theme surface, with solid stat tiles, buttons and icons: no backdrop blur, glass sheen or top highlight. Glass keeps the translucent gradient, frost and inner highlight. The bottom status dock follows the same rule: solid surfaces with no blur or sheen in both Classic light and dark; Glass keeps its airy light look, while dark glass now uses lighter blur, gentler saturation, a quieter rim and a softer top gleam instead of a heavy frosted slab.
- **The bottom status dock tracks the composer's width precisely.** Its edges are driven by the real dialog's border box and remeasured after window, rail, right-panel or material changes. Narrow layouts still keep only the readings that matter, without crowding or clipping text.

**Fixed**

- **The activity card flashing on the wrong page during a session switch.** Leaving the welcome page could leave the old card painted for a moment over the destination; CSS now hides the old surface immediately and it becomes visible again only after React commits the matching host instance, with a per-host token preventing an old card from appearing under a new host.
- **One-frame misalignment while resizing.** For a frame after a width change the card could still use the height computed at the previous width, leaving uneven air; the measurement correction now commits before paint, so even the first frame at a new size is aligned.
- **A longer workspace name could make the card cover the composer.** The project selector grew and the header wrapped onto a second row, making the card taller while old positioning used the previous height. The card now observes its own rendered size and recalculates at once, so header wrapping, data refreshes and late font loads keep the gap intact.
- **Transparent text overlap in a full-screen right sidebar.** When a right-hand panel is in full-screen mode the theme no longer strips its background as though it were ordinary glass; the host's opaque surface is preserved so floating controls never blend into the conversation text underneath.

## [1.0.15] — 2026-12-24

### 中文

这个版本补齐了 WorkBuddy 模式下的底部状态栏，把会话统计、Token 用量与上下文占用做成一块可展开的仪表盘；侧栏图标的右键管理拆成上、下两份菜单，并顺手修掉了审查中发现的一批隐患。

**新增**

- **底部状态栏常驻。** 状态栏此前只在经典编排器下渲染，WorkBuddy 模式完全不出现；现在直接挂载在宿主始终渲染的底部停靠容器上，两种模式都能看到上下文占用环、账户余额、版本 / 在线状态、提示音与 TOKEN SAVER 统计。提示音面板可调音量、开关各事件提示、试听音色。
- **会话仪表盘。** 点击底部仪表盘按钮弹出面板：双环形仪表给出上下文占用率与缓存命中率，分段条显示系统 / 工具 / 消息的占比，Token 用量列出未缓存输入、缓存读取、缓存写入、输出与合计，会话统计列出轮次、步数、首字平均延迟与解码速度。数据直接读取宿主的 `contextPressure`、`contextBreakdown`、`tokenUsage`、`sessionStats` 四个会话投影，与原生统计同源。

**调整**

- **底部状态栏与输入框统一为同款圆角，并改为宽屏自适应。** 底部读数收进与输入框对齐的 10px 圆角毛玻璃长条，字号缩小到 10px；各项目之间随可用宽度等距排布，不再把原生统计与插件读数硬挤到两端。屏幕变窄时按宽度依次收起次要项目，宽屏不出现大块空洞，窄屏也不会重叠或裁掉文字。
- **侧栏右键菜单拆成两份。** 右键上侧栏图标区或空白处打开「上侧栏图标」，勾选切换各功能面板的显隐，按住图标可拖动排序；右键下侧栏的 Glass Cards UI、设置及其下方空白处打开「下侧栏图标」。两份菜单底部可以互相切换，防止一侧全部隐藏后找不回来。
- **下侧栏也能显隐、自动补位、拖动排序。** Glass Cards UI 与设置两个图标可分别取消或选中；隐藏上面的图标后，下面的图标自动上移到空出的槽位；按住任一图标拖动即可调整上下顺序，顺序与显隐都会保留。
- **移除添加自定义图标。** 上侧栏菜单底部原来那个「＋ 添加图标」入口和它背后的图标库一并删除。

**修复**

- **权限等菜单的选中高亮恢复。** 选中项强调色依赖宿主的哈希类名；新版宿主把选中类名从 `xxx_selected_` 改成 `xxx_selected`，原来的选择器匹配不到，导致权限四宫格（仅查看 / 工作区内修改 / 完全权限 等）四项全是灰色。现在同时兼容新旧两种命名。
- **Glass Cards UI 面板残留打开状态。** 把玻璃卡按钮从下侧栏隐藏后，再显示时面板会自己弹出来；现在隐藏即收起，打开期间窗口尺寸变化也会重新对齐位置。
- **提示音音量滑块误响。** 在滑块上松开 Tab 或修饰键也会触发试听；现在只有方向、Home/End、PageUp/PageDown 这些真正改变音量的按键才试听。
- **保存侧栏排序在没有 localStorage 时会回弹。** 个别禁用本地存储的壳里写入会失败，此前拖动或隐藏的结果立刻被默认顺序覆盖；现在写在内存里兜底，当前页面内照常生效。
- **TOKEN SAVER 统计轮询的两处竞态。** 上一会话尚未返回的请求可能把旧计数写进当前会话，现在每次刷新带序号，过期的结果直接丢弃；上游接受连接却迟迟不响应时，每个探测请求 3.5 秒后自动中止，不再永久挂起刷新循环。
- **Token 数量格式化进位。** 999,999 此前显示成 1000K、999,995,000 显示成 1000.00M，现在按四舍五入进位显示为 1.00M 与 1.00B；数值较小的档位也统一保留一位小数，不再突然丢掉精度。
- **宿主统计转发加固。** 转发路由不再跟随重定向，上限按实际读到的字节计算并在超限时立即截断（超过 4 MB 返回 413），HEAD 请求不再携带响应体；非数字、空串或布尔值冒充的计数会被丢弃，不再悄悄变成 0 或 1。
- **代码清理。** 合并了三处重复定义、且被后者遮蔽的勾选图标（更新按钮此前因此忽略了传入的尺寸）；删掉未使用的函数与状态。

### English

This release brings the bottom status strip to WorkBuddy mode, turns session stats, token usage and context occupancy into an expandable dashboard, splits the rail's right-click management into upper and lower menus, and fixes a batch of latent problems found in review.

**Added**

- **The bottom status strip now always shows.** It used to render only under the classic composer variant and was absent in WorkBuddy mode; it now mounts inside the dock container the host always renders, so both modes get the context occupancy ring, account balance, version / online state, chime controls and TOKEN SAVER counters. The chime panel adjusts volume, toggles individual events and previews each tone.
- **Session dashboard.** The dashboard button in the bottom strip opens a panel with two rings (context occupancy and cache hit rate), a segmented bar for system / tools / messages, token usage (uncached input, cache read, cache write, output, total) and session stats (turns, steps, mean time to first token, decode speed). The numbers come straight from the host's `contextPressure`, `contextBreakdown`, `tokenUsage` and `sessionStats` session projections — the same source as the native stats.

**Changed**

- **Dock matches the composer's corner radius and adapts to wide windows.** The readings sit inside an aligned 10px-radius glass strip with 10px type. Items share the available width evenly instead of pinning native and plugin stats to opposite ends; as the window narrows, secondary items collapse in stages so the strip neither gaps out on wide screens nor overlaps or clips text when space runs short.
- **Two right-click menus on the rail.** Right-clicking the upper icon area or its blank space opens "Upper rail icons" to toggle feature panels and drag icons into a new order; right-clicking Glass Cards UI, Settings or the blank area below them opens "Lower rail icons". Each menu has a switch to the other, so hiding everything on one side cannot leave it unreachable.
- **The lower pair now hides, reflows and reorders.** Glass Cards UI and Settings can each be unchecked; when the top one is hidden the other moves up into its slot; drag one onto the other to swap them. Order and visibility are kept in effect.
- **Add-custom-icon removed.** The "＋ Add icon" entry at the bottom of the upper menu and the icon library behind it are gone.

**Fixed**

- **Selection highlight in permission and other menus restored.** The highlight keyed on the host's hashed selected class; the new host spells it `xxx_selected` rather than `xxx_selected_`, so the selectors matched nothing and all four access-mode cards looked equally grey. Both spellings now match.
- **Stale open state on the Glass Cards UI popup.** Hiding the glass button and showing it again re-opened the panel by itself; hiding now closes it, and while open it re-anchors itself on resize.
- **Chime volume slider preview.** Releasing Tab or a modifier on the slider played a tone; now only keys that actually move the slider (arrows, Home/End, PageUp/PageDown) preview.
- **Rail arrangement sticking without localStorage.** In shells that refuse local storage every hide or drag fell back to the default order; a page-local copy now keeps the arrangement in effect for the session.
- **Two races in the TOKEN SAVER polling.** A late reply for the previous session could write its counters into the current one; every refresh now carries a ticket and stale replies are dropped. A proxy that accepts the connection but never answers is aborted after 3.5 s per probe instead of hanging the loop forever.
- **Token formatting carry.** 999,999 used to print as 1000K and 999,995,000 as 1000.00M; values now promote to 1.00M and 1.00B, and smaller tiers keep one decimal consistently.
- **Host stats relay hardening.** The relay refuses redirects, caps by actual bytes read while streaming (413 above 4 MB), sends no body for HEAD, and rejects non-numeric, blank or boolean counters instead of silently coercing them to 0 or 1.
- **Clean-up.** Three duplicate check-mark declarations (later ones shadowing earlier ones, so the update disc ignored its size prop) are merged into one; unused functions and state are removed.

---

## [1.0.14] — 2026-12-15

### 中文

这个版本让插件能在 DSH 0.3.x 上安装，界面与交互没有任何变化。

**修复**

- **兼容 DSH 0.3.x。** 插件声明的引擎范围原本卡在 `<0.3.0-0`，把整个 0.3 系列挡在门外；现在放宽到 `<0.4.0-0`，覆盖 0.3 全系（含预览版），新引擎上不必再用「允许版本」豁免就能直接安装。

### English

This release lets the plugin install on DSH 0.3.x. Nothing in the interface or interaction changed.

**Fixed**

- **Compatibility with DSH 0.3.x.** The declared engine range was capped at `<0.3.0-0`, which shut out the whole 0.3 line; it is now widened to `<0.4.0-0`, covering all of 0.3 (including prereleases), so the new engine installs it directly without an exact-version exemption.

---

## [1.0.13] — 2026-12-10

### 中文

这个版本只换预览图：把 README 与仓库里的六张截图全部替换成当前版本的实拍，配色、材质和细节都与现在一致。

**调整**

- **六张截图全部换新。** 浅色三张分别展示星云紫、翡翠绿、琥珀橙，深色三张展示星云紫、翡翠绿与雾霭青；旧的截图全部删除，README 的中英文图注也按新画面重写。
- **应用逻辑没有变化。** 这次不动样式和交互，只是让商店页、README 与实际界面重新对上。

### English

This release only refreshes the preview images: all six screenshots in the README and the repository are replaced with current in-app captures, so colours, materials and details match the shipping build.

**Changed**

- **All six screenshots replaced.** The three light captures show Violet, Emerald and Amber; the three dark captures show Violet, Emerald and Slate. The old images are removed and the Chinese and English README captions are rewritten to match the new shots.
- **No behaviour change.** No styles or interactions were touched this time — the store page and README simply match the interface again.

---

## [1.0.12] — 2026-12-07

### 中文

这个版本把三块主面板统一成真正看得出来的液态玻璃，顺手收拾了选中态、新会话按钮和经典模式的几处不顺眼。

**调整**

- **三块主面板统一成同一套玻璃。** 左会话栏、中间对话区、右引导栏现在用同一种配方：半透明填充、30px 背景模糊、一道 135° 的白色斜向反光、一条细顶高光和发丝级描边。填充透明度压到浅色 56% / 深色 48%，底图和壁纸能真的透过来，玻璃质感一眼可见，不再是看着像实色的平板。顶边只保留一条细线，之前双层高光叠出的粗边没有了。
- **会话选中行更利落。** 选中态从发灰的蓝底改成干净的浅色底板，左侧加一条强调色引导轨，去掉了叠在圆角外面的一圈描边，深色同步调整。焦点框也不再跑到卡片外面，深色下那一圈悬空的空框消失了。
- **新会话按钮做成玻璃卡片。** 之前它是个没有底、没有边框的裸按钮，跟旁边的工具按钮格格不入；现在和主操作相称：半透明底板、发光细边、强调色文字，经典模式下自动变回实色。
- **经典蓝的中性色改成冷色系。** 默认配色去掉 palette 属性后落在暖米黄底上，蓝色按钮配米黄底很别扭；现在画布、表面、描边整套中性色换成同亮度的冷灰蓝，和蓝色强调色真正配套。

**修复**

- **经典模式不再残留玻璃。** 切到经典时原先只是删掉了一个属性，模糊和玻璃高光其实还在，看着仍是玻璃；现在所有模糊和高光一并去掉，真正变成实色卡片。
- **三块面板顶部边框太粗。** 原来是 1px 描边叠 1px 内高光，两条线并成一条粗边；现在只留一条发丝线，深浅主题都细了下来。

### English

This release brings the three main panels onto one genuinely visible liquid-glass recipe, and tidies up the selection state, the new-session button and a few rough edges in Classic mode.

**Changed**

- **The three main panels share one glass.** The left session rail, the centre transcript and the right guide panel now use a single recipe: a translucent fill, a 30px backdrop blur, a 135° diagonal white reflection, one fine top gleam and a hairline rim. The fill drops to 56% opacity in light mode and 48% in dark, so the wallpaper actually samples through and the glass reads as glass instead of flat paint. Only one hairline remains on the top edge; the thick double highlight is gone.
- **The selected session row is cleaner.** Selection moves from a muddy blue wash to a clean pale plate with an accent rail on the leading edge, dropping the ring that sat outside the rounded row; dark mode follows. The focus ring no longer escapes the card, so the stray empty box in dark mode is gone.
- **The new-session button becomes a glass card.** It was a bare button with no fill or border next to fully styled controls; it now matches the primary action: a translucent plate, a lit rim and an accent-weighted label, reverting to a solid plate in Classic.
- **Classic blue gets cool neutrals.** The default palette used to fall through to a warm beige canvas once the palette attribute was removed, so blue buttons sat on beige paper. The canvas, surface and border neutrals are now a cool ramp at the same luminance, matching the blue accent.

**Fixed**

- **Classic mode no longer keeps glass.** Switching to Classic only removed an attribute; the blur and highlights stayed, so panels still looked like glass. All blur and highlights are now stripped, leaving truly solid cards.
- **The three panels' top border was too thick.** A 1px border stacked with a 1px inset highlight read as one thick edge; only a hairline remains, thinner in both themes.

---

## [1.0.11] — 2026-12-03

### 中文

这个版本让正文列和输入卡片并到同一条边线上。

**修复**

- 对话正文比输入框窄一截的问题没有了。宿主给正文列设的上限是 `--dsh-chat-content-width`，又把输入卡片设成这个值加 32px（左右各留 16px），所以卡片永远比上面的文字宽两指，两条边怎么也差一点点，窗口一缩放就更明显。现在正文列的上限改用卡片自己的量度 `--dsh-composer-card-max-width`：列本来就靠 `margin: 0 auto` 居中、宽度写的是 `100%`，只抬高上限就够了，不用钉死任何像素值，两边会一起跟着窗口宽度和拖拽句柄变。

**调整**

- 第 48 段的裁剪表达式补上了漏掉的一对括号。上一版把花括号多写了一个，样式解析器把这个多余的括号吞掉之后，紧跟其后的新规则失去了选择器，输入区底板的裁剪其实一直没有真正生效。这次一并修好。

### English

This release brings the transcript column onto the composer's edge.

**Fixed**

- The transcript is no longer narrower than the input card. The host caps the column at `--dsh-chat-content-width` and then sizes the composer card at that value plus 32 px (16 px of clearance a side), so the card was always a clearance wider than the text above it — two edges that almost line up, which reads as a misalignment at every window size. The column now takes its cap from the card's own measure, `--dsh-composer-card-max-width`; since the column is centred by `margin: 0 auto` and sized by `width: 100%`, raising the cap alone is enough, with no pixel value pinned, and both edges keep tracking the window and the width handle together.

**Changed**

- Section 48's clip expression gained the closing brace it had lost. The previous release wrote one too many, the parser swallowed the extra brace, and the rule that followed was left without a selector — so the composer slab's clipping had never actually applied. Fixed here.

---

## [1.0.10] — 2026-12-03

### 中文

这个版本抹掉了输入卡片背后那条横着的色带。

**修复**

- 输入区底部不再有一条横向硬边。宿主用一层从透明渐到纯色的底板盖在滚动内容上，颜色取自 `--dsw-alias-bg-base`；皮肤把它映射成了面板色，于是这块底板与它坐着的玻璃浮岛不是同一个色，分界线就显成了一条带子，圆角处还会漏出底色。现在底板改成纯模糊：颜色全部交还给下方的玻璃，只在顶部 14px 用遮罩渐入，用来遮住向上滚动的文字。深色与浅色两种主题都已验证过渡连续、无台阶。

### English

This release erases the hard band that sat behind the composer card.

**Fixed**

- The bottom of the composer no longer shows a horizontal seam. The host paints a slab over the scrolling transcript, fading from transparent to the solid value of `--dsw-alias-bg-base`; the skin had mapped that token to a panel colour, so the slab and the glass island it sits on were not the same colour. The boundary read as a band, and the corners leaked the layer below. The slab is now pure frost: all colour is handed back to the glass underneath, with a 14 px mask fade at the top to cover text scrolling up. Verified continuous in both dark and light themes.

---

## [1.0.9] — 2026-12-03

### 中文

这个版本修的是列表被当成选择器排成宫格的毛病。

**修复**

- 侧栏会话菜单恢复成从上到下的一条列表。此前的 2x2 宫格规则是按排除写的——「只要不是模型菜单，就当权限菜单排成两列」，于是收藏、置顶、重命名、分叉、复制 Session ID、在应用中打开、移动到工作区、归档、删除这九项被折成两列，读起来先左后右，顺序被打乱，奇数行还会在左边留下一个空洞。现在宫格只对**恰好四行**的菜单生效，那正是权限选择器；其余菜单保持宿主本来的纵向列表。

### English

This release fixes a list that was being laid out as a chooser.

**Fixed**

- The sidebar session menu is a single column again, top to bottom. The 2x2 grid rule was written by exclusion — any menu that is not the model menu was treated as the permission menu and folded into two columns — so favourite, pin, rename, branch, copy session id, open in app, move to workspace, archive and delete were wrapped into pairs. Reading order became left-then-right, and the odd row left a hole in the left column. The grid now applies only to a menu of **exactly four rows**, which is the permission chooser; every other menu keeps the host's native vertical list.

---

## [1.0.8] — 2026-12-03

### 中文

这个版本修的是同一件事的三种表现：浮层把背后的东西透出来。

**修复**

- 模式弹窗不再透字。「探索不全之境」这类弹窗里，卡片文字曾经和背后页面的正文叠在一起。原因是皮肤把宿主动态调色板里的卡片填充重映射成了 42–58% 的半透明，弹窗壳本身又没有自己的底色，于是文字直接穿过去。现在弹窗壳、弹窗里的卡片、选中态都画在不透明底板上。
- 菜单不再透字。命令面板、模型菜单、权限菜单的底板曾经只有模糊没有底色，背后的对话正文会透上来。现在无论宿主把材质画在哪一层，菜单都是不透明白板。
- 模式选择菜单不再叠字。此前一条按位置排序的宫格规则把所有非模型菜单都当成了权限菜单，强行排成两列、每行压到 58px 高；模式菜单的描述文字本来就有一百多像素高，于是溢出卡片、压到旁边那一列上。现在按宿主的条目类名把模式菜单排除在外，恢复成它本来的纵向列表。
- 命令面板现在与输入卡片同宽。它挂在输入卡片的浮层锚点上，那个盒子本来就等于卡片宽度，所以只声明 `width: 100%` 就跟着窗口一起缩放，不需要观察器也不需要测量像素。列数按剩余宽度自动决定：窄的时候保持可读，宽的时候不会把卡片拉成板砖。

**调整**

- 命令面板的列宽下限从 120px 提到 148px。1317 宽的窗口下从五列回到四列，每张卡片宽 157px，标题不再被截断。

### English

This release fixes three faces of one problem: an overlay letting what is behind it show through.

**Fixed**

- Agent-preset dialogs no longer ghost. Inside popups such as the mode picker, card text used to overlap the page copy behind it. The skin remapped the host's dynamic palette so card fills landed at 42–58% alpha, and the dialog shell had no fill of its own, so the text simply showed through. The dialog shell, the cards inside it and their selected state now paint on an opaque plate.
- Menus no longer ghost. The command palette, the model menu and the permission menu used to carry blur but no base colour, so the conversation behind them bled upward. A menu is now an opaque plate regardless of which layer the host paints its material on.
- The mode menu stopped stacking its own text. A grid rule written for the permission menu, scoped by exclusion, caught every menu that was not the model menu and forced two columns of 58px rows. The mode menu's descriptions run past a hundred pixels, so they overflowed their cards and landed on the next column. The mode menu is now excluded by the host's own row classes and is back to its native vertical list.
- The command palette now matches the composer's width. It is mounted on the composer's overlay anchor, a box that already equals the card above it, so declaring `width: 100%` makes it follow the window without an observer or a pixel measurement. Column count follows the space available: readable when narrow, never stretched into bricks when wide.

**Changed**

- The palette's minimum column width moved from 120px to 148px. At a 1317px window that is four columns of 157px instead of five narrow ones, so titles are no longer clipped.

---

## [1.0.7] — 2026-12-02

### 中文

这个版本把插件推进 npm registry，并为此把包名改成小写。

**新增**

- 发布到 npm：`dsh plugin --profile desktop add glass-cards-ui` 一条命令装完，不用再下载 Release 压缩包。包内容与 Release 里的 `glass-cards-ui.tgz` 完全一致（同一个 `git archive` 树）。
- 新增 `.github/workflows/publish-npm.yml`：推送 `v*` 标签时自动 `npm publish --provenance`，npm 包页面会显示构建来源证明。仓库没有配置 `NPM_TOKEN` 时这一步自动跳过，标签构建依旧是绿的。

**调整**

- 包名 `Glass-Cards-UI` → `glass-cards-ui`。registry 拒绝新包里的大写字母（`name can no longer contain capital letters`），所以这是发布的前提。同时改了 `cordis.patch.yml` 的 row 名、`client.js` 的模块注册 id、`skin.json` 的 `package` 字段——三处必须与包名一致，否则 npm 版会和本地 link 版同时加载。
- 界面里显示的名字仍是 **Glass Cards UI**，目录、设置页标题、README 标题都没动。
- README 中英文都加了「从 npm」安装段，排在「从 GitHub」之前。

**修复**

- 无。

---

### English

This release puts the skin on the npm registry, which is also why the package name is lowercase now.

**Added**

- Published to npm: `dsh plugin --profile desktop add glass-cards-ui` installs it in one command, no release archive to download. The package ships the same tree as `glass-cards-ui.tgz` on the release page.
- Added `.github/workflows/publish-npm.yml`: pushing a `v*` tag runs `npm publish --provenance`, so the package page carries a build attestation. The step skips itself when the repository has no `NPM_TOKEN`, and the tag build stays green.

**Changed**

- Package name `Glass-Cards-UI` → `glass-cards-ui`. The registry refuses capital letters in new package names (`name can no longer contain capital letters`), so this is a precondition for publishing at all. The row name in `cordis.patch.yml`, the module id in `client.js` and the `package` field in `skin.json` moved with it — all three have to match the package name, or the npm copy and the local link copy load side by side.
- The name shown in the interface is still **Glass Cards UI**; the repository, the settings page heading and the README title are unchanged.
- Both READMEs gained an npm install route, placed above the GitHub one.

**Fixed**

- Nothing.

---

## [1.0.6] — 2026-12-02

### 中文

这一版统一了三块弹层的表面，修好了模型菜单展开时的闪帧，把斜杠命令面板改成跟随输入框宽度、四卡一行的自适应宫格，并清掉了大约十分之一的死代码。

#### 新增

- **三块弹层共用一套表面。** 模型列表、权限宫格与斜杠命令面板原本各写各的底色，现在与推理强度卡片对齐：面板本体只留圆角、1px 描边和三层投影，真正的表面画在面板内部的材质层上（`inset 0 1px 0` 顶部高光 + 表面色实底），三块的计算样式逐字段相同。
- **命令面板改成跟随输入框的自适应宫格。** 面板宽度直接继承输入卡片（`left: 0; right: 0`），不再写死 424px；命令排成四卡一行，每张卡 54px 高：图标 + 中文名 + 英文别名排第一行，说明占满第二行并单行省略。高度上限按网格实际结构算（三排卡片 + 两个分组标题行 + 四道间隙），超出滚动。

#### 调整

- **命令卡片的三种状态重新配色。** 静息是顶部强调色 5% 混白到底部 11% 混 `#eaeef6`，悬浮提到 10%/20%，选中 12%/24% 并加一圈强调色描边；暗色从 20%/9% 起，逐档提到 34%/18%。经典材质下退回实色底。
- **模型菜单不再一闪而过。** 点开时宿主的第一帧永远是根面板（模型、推理等级两行加一个插槽，插槽里正是推理滑轨与团队协作开关），现在用 `MutationObserver` 在菜单插入后的微任务里直接点进模型列表，并在钻取期间把整层设为 `visibility: hidden`，第一帧画出来就已经是搜索列表；900ms 硬兜底防止钻取失败时菜单卡死。
- **权限宫格去掉了对勾。** 四项的右上角绿勾只命中权限菜单，模型列表的勾选保留。
- **输入卡片不再自带虚化。** 它是命令面板的 backdrop root，自身挂 `backdrop-filter` 会让面板的材质层没有可采样内容；去掉之后面板才可能虚化背后内容（并且必须先命中带 `data-islands-glass` 的完整前缀，否则会被宿主更高的权重压回去）。

#### 修复

- **命令面板的高度少算了一整类行。** 上限原本按「三排卡片 + 35px 标题余量」设成 212px，但宿主把每个分组标题作为网格里自己的一行（实测 `29px 54px 29px 54px …`），第三排卡片被切成 22px。改为按实际结构计算后三排完整显示。
- **权限宫格的文字被压成图标、暗色只改颜色不改布局、命令面板右列被挤出面板** 等问题在上一版已修，本版补上了三块表面统一之后的回归。

#### 移除

- **删掉约 5 万字节死代码。** 逐条比对后删除：被后续规则完全覆盖的 33 个 CSS 块、67 条冗余声明、废弃的模型选择弹窗（组件 11KB + 41 条 CSS 规则 + 6 个读写函数）、9 个零引用函数、35 条零引用自定义属性，以及一份从未被读取的宿主属性白名单。文件从 572KB / 6956 行降到 522KB / 6484 行，计算样式逐项复测未变。

### English

This release unifies the surface of three popups, fixes the flash when the model menu opens, turns the slash-command panel into an adaptive grid that follows the composer's width with four cards to a row, and drops roughly a tenth of the file as dead code.

#### Added

- **Three popups share one surface.** The model list, the permission grid and the slash-command panel each used to paint their own fill; they now match the reasoning-strength card: the panel itself keeps only its radius, a 1px rim and three shadow layers, while the real surface is painted on the material layer inside it (`inset 0 1px 0` top highlight over a solid surface fill). All three measure identically, field for field.
- **The command panel becomes an adaptive grid that follows the composer.** Its width is inherited from the composer card (`left: 0; right: 0`) instead of a hard-coded 424px; commands lay out four to a row at 54px each — icon, Chinese name and English alias on the first line, the description filling the second and ellipsised to one line. The height cap is derived from the grid's real structure (three card rows, two heading rows, four gutters) and the list scrolls beyond it.

#### Changed

- **The command cards are re-tinted in all three states.** Rest is accent at 5% over white down to accent at 11% over `#eaeef6`; hover lifts to 10%/20%; selection to 12%/24% with an accent rim. Dark mode starts at 20%/9% and climbs to 34%/18%. The classic material falls back to a flat fill.
- **The model menu no longer flashes.** The host's first frame is always the root pane (model and reasoning-level rows plus a slot that holds exactly our reasoning slider and the team-mode switch). A `MutationObserver` now clicks through to the model list in the microtask right after the menu is inserted, and the whole surface is `visibility: hidden` while drilling, so the first painted frame is already the searchable list; a 900ms fallback keeps the menu usable if the drill ever fails.
- **The permission grid loses its checkmark.** The green tick in the corner of each tile is scoped to the permission menu only; the model list keeps its own.
- **The composer card no longer carries a blur of its own.** It was the command panel's backdrop root, and a `backdrop-filter` there left the panel's material layer with nothing to sample; removing it lets the panel blur what is behind it. The override has to spell out the full `data-islands-glass` prefix, or a higher-specificity host rule wins.

#### Fixed

- **The command panel's height cap was short by a whole class of rows.** It had been set to 212px for "three card rows plus 35px of heading", but the host lays each group heading as its own grid row (measured `29px 54px 29px 54px …`), so the third row of cards was sliced to 22px. Deriving the cap from the real structure shows three complete rows.
- **Squeezed permission labels, a dark grid that only changed colour, and a command column pushed outside the panel** were fixed in the previous release; this one adds the regression pass that followed the surface unification.

#### Removed

- **About 50 KB of dead code is gone.** Removed after a line-by-line comparison: 33 CSS blocks fully overridden by later rules, 67 redundant declarations, the retired model-picker popup (an 11 KB component, 41 CSS rules and six read/write functions), nine unreferenced functions, 35 unreferenced custom properties, and a host-attribute allowlist nothing ever read. The file drops from 572 KB / 6,956 lines to 522 KB / 6,484 lines, with every computed style re-measured and unchanged.

## [1.0.5] — 2026-12-01

### 中文

这一版把玻璃材质推到了每一个弹层：输入栏六颗胶囊统一成一套配方，推理强度卡片、模型菜单、权限弹窗与斜杠命令面板全部改成玻璃卡片；权限与命令面板同时从列表改成宫格。展示图也换成了这一版的六张。

#### 新增

- **推理强度卡片也是玻璃的。** 卡片本体 86% 表面色 + `backdrop-filter: blur(20px) saturate(150%)`，分段轨道改成一条凹槽（强调色 9% 混白 24% 再压一层内阴影）。每个分段都带上下渐变、顶部 1px 内高光、极淡内描边和底部收光，选中段把强调色提到 18%～40% 并加深内描边；暗色下从白 15% 降到 3%。旧的竖向分隔线已删除。
- **模型选择弹窗自带玻璃。** 只命中带 `--dsh-model-anchor` 的面板，材质层做成 74%→62% 的渐变白膜 + `blur(18px) saturate(155%)`；面板自身不挂滤镜，描边与投影直接画在面上，所以只有一层模糊。搜索框、行悬浮、选中行都重新取了色。
- **权限弹窗改成玻璃四宫格。** 面板 268px 宽、内边距 8px、圆角 18px，四个选项排成两列（`repeat(2, minmax(0, 1fr))`、间距 6px），每格 122×58：图标在上、文字在下，选中的对勾改成右上角小徽标。材质层同样是玻璃白膜，面板底色改成全透明——否则实心底色会盖住材质层，虚化完全看不见。
- **斜杠命令面板改成玻璃宫格卡片。** 424px 宽、两列，每个命令是一张 72px 高的小卡：图标 + 中文名 + 英文别名一行，下面两行止的灰说明；分组标题（添加 / 指令）跨两列。同一套玻璃渐变、顶部高光、内描边与底部收光，悬浮与选中各提一档。
- **新增两张展示图。** 浅色下打开推理强度卡片的状态（`light-reasoning`）、左侧栏配色浮层（`palette`），设置页（`settings`）重新上线；原来那张浅色纯净画布已删除。

#### 调整

- **六颗胶囊共用一套玻璃配方。** 加号、权限、积分、模型、推理五颗胶囊不再各自手写渐变，统一为“顶部强调色 7% 混白 → 底部 13% 混 #e9edf5”的上浅下深渐变 + `blur(16px) saturate(150%)` + 四层阴影；暗色同步成 13%→24% 底 + 18px 模糊。发送键仍然是实心强调色，只叠一层白高光。强调色分层也重排了：模型最重，加号与权限最轻，推理胶囊保持中性冷灰。
- **经典材质不再带玻璃。** 切到经典时，六颗胶囊一并去掉渐变、去掉虚化、去掉底部收光，只留一层实色底和一圈极淡内描边；积分胶囊因为只有 22px 高，单独降一档。同样的反向覆盖也给了权限弹窗和命令面板。
- **暗色下 WorkBuddy 的促销标重新取色。** 固定绿压在暗玻璃上只有约 1.6:1，现在底色、字色、内描边全走同一个绿的三档透明度。
- **展示区重写。** 中英文 README 都换成六段小标题 + 六张图：浅色浮岛布局、浅色推理强度、深色玻璃材质、深色纯净画布、配色切换、设置页。

#### 修复

- **推理胶囊没有玻璃。** 上一版它的 `background-image` 被写成了 `ar-gradient(...)`（`linear-gradient` 的前半截丢了），整条声明作废，所以只剩一层平面底色。
- **权限四宫格里的文字被压成了图标。** “Enhanced”一项本身没有图标，按位置选择器会把文字当图标缩到 16px；现在按内容判断，只有含 `svg` 的那个 `span` 才当图标。
- **命令面板的右列被挤出面板外。** `1fr` 的最小值是 `min-content`，长说明把两列撑成 570px / 476px；改成 `minmax(0, 1fr)` 并给说明行 `min-width: 0` 后两列才都是 196px。同时把宿主右对齐的说明改回左对齐。
- **暗色下权限四宫格只变了颜色。** 暗色规则只写了着色没写布局，宿主的 34px 行高还在，四格会被压回一行；现在把 `display` / `flex-direction` / `height` 一并补齐。

### English

The glass material reaches every popup in this release: the six composer capsules share one recipe, and the reasoning-strength card, the model menu, the permission popup and the slash-command panel all become glass cards. The permission popup and the command panel also turn from lists into grids, and the showcase screenshots are replaced with six new ones.

#### Added

- **The reasoning-strength card is glass too.** The card body is 86% surface colour with `backdrop-filter: blur(20px) saturate(150%)`; the segmented rail becomes a groove (accent at 9% mixed with white at 24%, plus an inner shadow). Each segment carries a vertical gradient, a 1px top highlight, a faint inner rim and a bottom lip; the selected one lifts the accent to 18–40% and deepens the rim, and dark mode drops from white 15% to 3%. The old vertical dividers are gone.
- **The model menu has its own glass.** Only panels carrying `--dsh-model-anchor` are matched: the material layer is a 74%→62% white film with `blur(18px) saturate(155%)`, while the panel itself carries no filter — its rim and shadow are painted on the surface, so there is only one blur layer. The search field, row hover and the selected row were all re-tinted.
- **The permission popup becomes a glass four-tile grid.** The panel is 268px wide with 8px padding and an 18px radius; the four options lay out in two columns (`repeat(2, minmax(0, 1fr))`, 6px gap) at 122×58 each — icon on top, label below, and the checkmark moves to a small badge in the top-right corner. The material layer is the same white glass film, and the panel background becomes fully transparent — an opaque fill would cover the material layer and hide the blur entirely.
- **The slash-command panel becomes glass grid cards.** 424px wide, two columns, each command a 72px-tall card: icon and Chinese name on the first line, the English alias beside it, and the grey description capped at two lines below; the group headings (add / command) span both columns. Same glass gradient, top highlight, inner rim and bottom lip, with hover and selection one step apart.
- **Two new showcase screenshots.** The reasoning-strength card open in light mode (`light-reasoning`) and the palette popover in the rail (`palette`), plus the settings page (`settings`) back in the set; the previous light plain-canvas shot is removed.

#### Changed

- **The six capsules share one glass recipe.** The add, permission, credits, model and reasoning capsules no longer hand-roll their own gradients: one light-to-deep ramp from accent at 7% mixed with white down to accent at 13% mixed with `#e9edf5`, plus `blur(16px) saturate(150%)` and four shadow layers; dark mode mirrors it at 13%→24% with an 18px blur. The send button stays solid accent with a single white highlight on top. Accent weighting was also re-ordered: heaviest on the model, lightest on add and permission, neutral cool grey for reasoning.
- **Classic material no longer carries glass.** Switching to classic strips the gradient, the blur and the bottom lip from all six capsules, leaving a flat fill and a very faint inner rim; the credits capsule, being only 22px tall, drops one step further. The same reverse override was applied to the permission popup and the command panel.
- **WorkBuddy promo badges re-tinted in dark mode.** A fixed green sat on the dark glass at roughly 1.6:1; the fill, the text and the inner rim now all use three opacities of the same green.
- **Showcase rewritten.** Both READMEs now carry six headings and six images: light island layout, light reasoning strength, dark glass material, dark plain canvas, palette switching, settings page.

#### Fixed

- **The reasoning capsule had no glass.** Its `background-image` had been written as `ar-gradient(...)` — the first half of `linear-gradient` was cut off — so the whole declaration was dropped and only a flat fill remained.
- **Text in the permission grid was squeezed into an icon slot.** The "Enhanced" entry has no icon of its own, and a positional selector treated its label as one, shrinking the text to 16px; the icon slot is now chosen by content, so only the `span` that actually holds an `svg` is treated as an icon.
- **The command panel's right column was pushed outside the panel.** The minimum of `1fr` is `min-content`, so long descriptions blew the columns out to 570px / 476px; with `minmax(0, 1fr)` and `min-width: 0` on the description both columns settle at 196px. The description, which the host right-aligns, is back to left alignment.
- **The dark permission grid only changed colour.** The dark rules set colours without layout, so the host's 34px row height survived and squeezed the four tiles back into one row; `display`, `flex-direction` and `height` are now set as well.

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

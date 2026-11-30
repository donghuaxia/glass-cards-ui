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

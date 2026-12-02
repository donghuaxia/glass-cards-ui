# Glass Cards UI

> 一个给 [DeepSeek Harness](https://github.com/deepseek-ai) 用的浮岛式界面皮肤，带**独立明暗切换**、**一整套渐变配色**和**玻璃材质**。

---

## 长什么样

**浅色 · 浮岛布局**　三栏浮在画布上，左侧常驻栏、底部工作台、右侧启动页都是独立岛屿；输入栏的每个控件都是一颗玻璃胶囊。

![浅色模式](assets/screenshot-light.png)

**浅色 · 推理强度**　模型与推理等级是两个独立胶囊，点开推理是低 / 高 / Max 分段控件，一条淡蓝滑块标出当前档位。

![浅色 · 推理强度](assets/screenshot-light-reasoning.png)

**深色 · 玻璃材质**　磨砂半透明面板，带背景虚化和强调色环境光；右侧启动页的六张入口卡也是同一套材质。

![深色模式](assets/screenshot-dark.png)

**深色 · 纯净画布**　关掉背景装饰后只剩一层深炭灰底，内描边和顶部高光把胶囊从背景里提出来。

![深色 · 纯净画布](assets/screenshot-dark-plain.png)

**配色切换**　左侧栏那颗按钮弹出浮层，明暗 / 材质 / 全局配色 / 强调色一屏搞定，13 套配色点一下就整屏换掉。

![配色切换](assets/screenshot-palette.png)

**设置页**　高频项提到最上面：启用开关、明暗、卡片材质、全局配色、强调配色，每项都带一句说明。

![设置页](assets/screenshot-settings.png)

---

## 功能

| | 能力 | 说明 |
| :---: | --- | --- |
| 🌗 | **明暗切换** | 浅色 / 深色 / 跟随系统，三选一。与宿主「外观」设置双向同步：任一处改动另一处即时跟随 |
| 🎨 | **13 套配色方案** | 7 套纯色（经典蓝 / 星云紫 / 翡翠绿 / 琥珀橙 / 玫瑰红 / 深绯红 / 雾霭青）+ 6 套渐变（极光青 / 晚霞橙 / 薰衣草 / 深海蓝 / 蜜桃粉 / 雾霭灰）。每套一键换掉画布、面板、边框、悬浮、文本的整套 token，亮暗各自适配 |
| ✨ | **渐变画布** | 6 套渐变配色会把整个背景板刷成对角渐变，而不是只改一个色块 |
| 🪟 | **玻璃材质** | 面板可切成磨砂半透明玻璃，带背景虚化和强调色环境光；也能一键切回实色卡片 |
| 💧 | **自定义配色** | 配色卡和强调色卡都带自定义取色器，随便挑 |
| 🚪 | **悬浮控制面板** | 左侧栏靠中间的按钮弹出一层浮层，明暗 / 材质 / 配色 / 强调色一屏搞定 |
| 👁 | **护眼配色** | 浅色用暖白替代纯白、深色把近黑抬成柔炭灰，长时间盯屏不那么刺 |

浮岛布局、常驻左侧栏、置顶会话架、右键管理图标、平滑输入光标、桌面更新入口全部保留。平滑光标现在常开：不再占用设置页开关，光标颜色直接读强调色。

---

## 安装

### 从本地目录

DSH 桌面端 → **Plugins → Add plugin**，选择本仓库目录。

### 从 npm

```bash
dsh plugin --profile desktop add glass-cards-ui
```

npm 上的包名是小写的 `glass-cards-ui`，和仓库名一致；DSH 里显示的名字仍是 **Glass Cards UI**。

### 从 GitHub

```bash
dsh plugin --profile desktop add github:donghuaxia/glass-cards-ui
```

### 从预构建包

下载 [最新 Release](https://github.com/donghuaxia/glass-cards-ui/releases/latest/download/glass-cards-ui.tgz) 里的 `glass-cards-ui.tgz`，解压后按「从本地目录」装。

装完刷新（`Ctrl+R` / `⌘R`）。皮肤默认启用，在 **设置 → Glass Cards UI** 里可以随时关掉恢复原生外观。

### 从源码装

```bash
git clone https://github.com/donghuaxia/glass-cards-ui.git
cd glass-cards-ui
dsh plugin --profile desktop add .
```

---

## 使用

打开 **设置 → Glass Cards UI**，或者点左侧栏靠中间的**悬浮控制按钮**，会弹出一个精简浮层，里面是最常用的几行：

1. **明暗主题** — 浅色 / 深色 / 跟随系统
2. **卡片材质** — 玻璃 / 经典
3. **全局配色** — 13 套配色 + 自定义颜色
4. **强调配色** — 13 套强调色 + 自定义取色

设置页把高频项提到最上面：启用开关、明暗、卡片材质、全局配色、强调配色。覆写模型选择器与平滑光标不再占卡片——原生模型弹窗已自带推理滑块，光标常开。

---

## 兼容性

- DeepSeek Harness `0.2.2-rc.1` ~ `0.2.x`
- Node.js ≥ 20
- macOS / Windows / Linux（Windows 走原生标题栏布局）

宿主改版导致界面锚点变化时，皮肤会自行停用并提示，而不是半启用把界面搞乱。

---

## 实现方式

样式主体与主题层都在 `client.js` 里，主题层以 **override CSS**（last-wins）追加在主体之后，由几个属性驱动：

```css
html[data-islands-theme="light|dark|auto"]      /* 明暗 */
body[data-islands-glass]                        /* 玻璃材质 */
body[data-islands-palette="aurora|sunset|…"]    /* 配色 */
```

明暗以宿主的 `theme` 服务为唯一真源：读 `getTheme().preference` 映射成三个选项，改的时候写回 `setTheme()`，宿主再自己往 `body[data-ds-dark-theme]` 上落。这样宿主管的那套完整 token（含文字色）整体跟着切换，深色模式下不会出现黑底黑字，也不会和皮肤互相覆盖。配色只叠加 `--isl-*` 变量，强调色独立于配色，两者自由组合。材质开关靠属性存在与否切换整段玻璃规则，属性不在就回落到实色卡片。

`index.js` 保持空实现（纯客户端皮肤）。

---

## 目录结构

```
client.js          ← 全部逻辑与样式（含皮肤本体 + 主题层）
index.js           ← host 侧入口（空实现）
skin.json          ← 皮肤元数据
cordis.patch.yml   ← bundle 挂载描述
locale/            ← 中英文界面文案
assets/            ← 图标与预览图
docs/              ← 宿主契约文档
```

---

## 致谢

- [DeepSeek Harness](https://github.com/deepseek-ai) — 宿主平台

## 许可

[MIT](LICENSE) © donghuaxia

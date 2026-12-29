# Glass Cards UI

> A floating-island interface skin for DeepSeek Harness with a **welcome-page activity dashboard**, **adaptive bottom status dock**, **independent theme switch**, **palettes** and **Glass / Classic materials**.

> **Coming next｜Theme font switching is on the way for the next major release.** Stay tuned.

---

## What it looks like

**Light · Activity overview** — a new-conversation welcome page shows the activity dashboard above the composer: a 26-week activity heatmap, session count, active days and active workspaces at a glance. The card and dialog share the same width and centre line, with the status dock on the same edges; the activity card uses a light hairline with no outer drop shadow.

![Light · Activity overview](assets/preview-overview.png)

**Light · Docked guide rail** — opening the right-hand Start panel narrows the welcome column without unbalancing it: the activity card and composer keep matching widths and equal breathing room, while the guide entries settle into one tidy column.

![Light · Docked guide rail](assets/preview-guide-sidebar.png)

**Light · Chime settings** — the chime panel floats above the composer with volume, per-event notification switches and nine previewable tones. The guide rail and activity card keep their places rather than being pushed aside by the popup.

![Light · Chime settings](assets/preview-chime-settings.png)

**Light · Session dashboard** — the bottom dock opens the session dashboard with context occupancy, cache hit rate, token usage and session statistics in one view. A blank new draft honestly reports that no data is available yet.

![Light · Session dashboard](assets/preview-session-dashboard.png)

**Mint · Model selector** — under the cool mint glass theme, the welcome activity dashboard, composer and bottom status dock stay airy and translucent. Opening the model carousel dresses its cards, scale and confirmation control in the same green accent, with the current model visible at a glance.

![Mint · Model selector](assets/preview-mint-model-selector.png)

**Mint · Reasoning selector** — opening the cultivation-level wheel in the same mint interface: cards such as Foundation and Golden Core keep their own realm accents, while the scale, current level and selected outline remain clearly legible. The activity dashboard and status dock keep their original alignment and breathing room.

![Mint · Reasoning selector](assets/preview-mint-reasoning-selector.png)

---

## Features

| | Feature | Details |
| :---: | --- | --- |
| 📊 | **Welcome activity dashboard** | On a new conversation, real host records drive a 26-week activity heatmap and a trend chart with sessions, active days and active workspaces, plus workspace and all-time / last 30 days / last 7 days filters. Counts use local calendar days, and the panel appears only on the welcome page |
| 🌗 | **Light / dark / auto** | Stays in two-way sync with the host's appearance setting: change either one and the other follows immediately |
| 🎨 | **13 palettes** | 7 solid (Classic, Violet, Emerald, Amber, Rose, Crimson, Mist) + 6 gradient (Aurora, Sunset, Lavender, Ocean, Peach, Slate). One click swaps canvas, surfaces, borders, hover and text tokens — light and dark adapted separately |
| ✨ | **Gradient canvas** | The 6 gradient palettes paint the whole backdrop as a diagonal gradient, not just one swatch |
| 🪟 | **Glass / Classic materials** | Glass keeps frosted translucency, backdrop blur and inner highlights. Classic turns panels, the welcome activity card and the bottom status dock into opaque solid surfaces with no blur or sheen. Dark glass also tones down blur and highlights so it no longer reads as a heavy slab |
| 🎛 | **Adaptive bottom status dock** | Activity, context usage, account balance and one combined savings/cache summary share a single strip. Speed and elapsed time appear only while running; offline warnings, chimes and the dashboard stay on demand, and secondary readings drop away as space narrows |
| 💧 | **Custom colours** | Both the palette card and the accent card carry a colour picker |
| 🚪 | **Floating control popover** | A rail button near the middle opens a compact popover for theme, material, palette and accent |
| 👁 | **Eye-comfort palette** | Warm off-white instead of pure white, soft charcoal instead of near-black |

The island layout, persistent rail, pinned-session shelf, right-click icon management, smooth caret and desktop update entry are all intact. The activity card and status dock now follow the composer's width and the surrounding panels, and the welcome composition keeps its breathing room as the visible area changes; entering an existing conversation dismisses the activity card immediately. The smooth caret is now always on: it no longer takes a settings switch, and its color reads the accent directly.

---

## Install

From a local folder:

DSH desktop → **Plugins → Add plugin** → pick this directory.

From npm:

```bash
dsh plugin --profile desktop add glass-cards-ui
```

The registry name is the lowercase `glass-cards-ui`, matching the repository; DSH still lists it as **Glass Cards UI**.

From GitHub:

```bash
dsh plugin --profile desktop add github:donghuaxia/glass-cards-ui
```

From the prebuilt archive:

Download `glass-cards-ui.tgz` from the [latest release](https://github.com/donghuaxia/glass-cards-ui/releases/latest/download/glass-cards-ui.tgz), unpack it, then install it as a local folder.

Refresh afterwards (`Ctrl+R` / `⌘R`). The skin is enabled by default; turn it off at **Settings → Glass Cards UI**.

From source:

```bash
git clone https://github.com/donghuaxia/glass-cards-ui.git
cd glass-cards-ui
dsh plugin --profile desktop add .
```

---

## Usage

Open **Settings → Glass Cards UI**, or click the **floating control button** near the middle of the left rail. A compact popover opens with the rows you need most:

1. **Theme** — Light / Dark / Auto
2. **Card material** — Glass / Classic
3. **Global palette** — 13 palettes + custom colour
4. **Accent** — 13 accent swatches + custom picker

The settings page leads with the switches you actually touch: master switch, theme, card material, global palette, accent. The model-selector override and the smooth caret no longer need a card — the native model popup carries its own reasoning slider, and the smooth caret stays on.

---

## Compatibility

- DeepSeek Harness `0.2.2-rc.1` – `0.4.x` (including prereleases such as `0.4.0-r1` and `0.4.0-rc.1`)
- Node.js ≥ 20
- macOS / Windows / Linux (Windows uses the native title bar layout)

If a host upgrade changes the interface anchors, the skin disables itself with a notice instead of half-applying and breaking the layout.

---

## How it works

The stylesheet body and the theme layer both live in `client.js`; the theme layer is an **override sheet** (last-wins) appended after the body, driven by a few attributes:

```css
html[data-islands-theme="light|dark|auto"]      /* theme */
body[data-islands-glass]                        /* glass material */
body[data-islands-palette="aurora|sunset|…"]    /* palette */
```

Theme takes the host's `theme` service as the single source of truth: it reads `getTheme().preference` and maps it onto the three options, and writes back through `setTheme()` — the host then lands `body[data-ds-dark-theme]` itself. That way the host's own token set (including foreground colours) switches as a whole, dark mode stays readable instead of black-on-black, and the skin never fights the host over the attribute. Palettes only overlay `--isl-*` variables, and the accent stays independent of the palette so the two combine freely. The material switch works by the mere presence of an attribute: without it the whole glass block is inert and the solid cards render as before.

`index.js` registers only optional host capabilities: the local font catalog, the dock statistics relay, and desktop restart control on Windows. The client degrades gracefully when a capability is unavailable.

---

## Layout

```
client.js          ← all logic and styles (skin body + theme layer)
index.js           ← host entry (empty implementation)
skin.json          ← skin metadata
cordis.patch.yml   ← bundle mount description
locale/            ← zh / en copy
assets/            ← icon and previews
```

---

## Credits

- [DeepSeek Harness](https://github.com/deepseek-ai) — host platform

## License

[MIT](LICENSE) © donghuaxia

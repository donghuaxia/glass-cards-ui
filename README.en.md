# Glass Cards UI

> A floating-island interface skin for DeepSeek Harness with an **independent theme switch**, **gradient palettes** and a **glass material**.

---

## What it looks like

**Light · island layout** — three columns floating on the canvas. The persistent rail, the bottom workbench and the right starter page are separate islands, and every control in the composer is a glass capsule.

![Light mode](assets/screenshot-light.png)

**Light · reasoning** — the model and the reasoning level are two independent capsules; opening the level shows a low / high / Max segmented control with a pale blue slider marking the current tier.

![Light · reasoning](assets/screenshot-light-reasoning.png)

**Dark · glass material** — frosted translucent panels with backdrop blur and an accent-tinted ambient glow; the six starter cards on the right use the same material.

![Dark mode](assets/screenshot-dark.png)

**Dark · plain canvas** — with the background artwork off, a deep charcoal wash is all that is left; the inner rim and top highlight lift the capsules off it.

![Dark · plain canvas](assets/screenshot-dark-plain.png)

**Palette switching** — the button in the rail opens a popover with theme, material, palette and accent on one screen; one click repaints the whole window.

![Palette switching](assets/screenshot-palette.png)

**Settings** — the frequently used rows come first: the enable switch, theme, card material, palette and accent, each with a one-line explanation.

![Settings page](assets/screenshot-settings.png)

---

## Features

| | Feature | Details |
| :---: | --- | --- |
| 🌗 | **Light / dark / auto** | Stays in two-way sync with the host's appearance setting: change either one and the other follows immediately |
| 🎨 | **13 palettes** | 7 solid (Classic, Violet, Emerald, Amber, Rose, Crimson, Mist) + 6 gradient (Aurora, Sunset, Lavender, Ocean, Peach, Slate). One click swaps canvas, surfaces, borders, hover and text tokens — light and dark adapted separately |
| ✨ | **Gradient canvas** | The 6 gradient palettes paint the whole backdrop as a diagonal gradient, not just one swatch |
| 🪟 | **Glass material** | Panels can switch to frosted translucent glass with backdrop blur and an accent-tinted ambient glow — or back to solid cards |
| 💧 | **Custom colours** | Both the palette card and the accent card carry a colour picker |
| 🚪 | **Floating control popover** | A rail button near the middle opens a compact popover for theme, material, palette and accent |
| 👁 | **Eye-comfort palette** | Warm off-white instead of pure white, soft charcoal instead of near-black |

The island layout, persistent rail, pinned-session shelf, right-click icon management, smooth caret and desktop update entry are all intact. The smooth caret is now always on: it no longer takes a settings switch, and its color reads the accent directly.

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

- DeepSeek Harness `0.2.2-rc.1` – `0.2.x`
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

`index.js` stays an empty implementation (client-only skin).

---

## Layout

```
client.js          ← all logic and styles (skin body + theme layer)
index.js           ← host entry (empty implementation)
skin.json          ← skin metadata
cordis.patch.yml   ← bundle mount description
locale/            ← zh / en copy
assets/            ← icon and previews
docs/              ← host contract notes
```

---

## Credits

- [DeepSeek Harness](https://github.com/deepseek-ai) — host platform

## License

[MIT](LICENSE) © donghuaxia

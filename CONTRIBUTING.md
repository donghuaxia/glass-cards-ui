# Contributing

Thanks for wanting to help. This is a small, single-file skin, so the process is light.

## Before you start

- **Bugs / behaviour** — open an issue first, especially for anything about DSH version compatibility. A screenshot plus your OS, DSH version and window size saves a round trip.
- **New palettes** — very welcome. See "Adding a palette" below; they are cheap to add and easy to review.
- **Large refactors** — please open an issue to discuss before writing code. The skin deliberately keeps all logic in one `client.js` and layers every customisation as an appended override sheet instead of rewriting the base stylesheet.

## Local development

```bash
git clone https://github.com/donghuaxia/glass-cards-ui.git
cd glass-cards-ui
```

Install into a DSH profile so you can see changes:

```bash
# desktop profile
dsh plugin --profile desktop add .
```

Then refresh the DSH window (`Ctrl+R` / `⌘R`) after every edit to `client.js`.

> `client.js` is a single `window.__ModuleLoader__.load({...})` call. After editing, always check syntax:
> `node --check client.js`

## Adding a palette

Two places must stay in sync:

1. **`PALETTES`** in `client.js` — add one entry:
   ```js
   { id: 'mint', label: '薄荷绿', labelEn: 'Mint', accent: '#3f9a78', swatch: '#7fc4a9' },
   ```
2. **`THEME_OVERRIDE_CSS`** in `client.js` — add a token block for light and dark, following the shape of an existing palette:
   ```css
   body[data-islands-ui][data-islands-palette='mint'] {
     --isl-canvas: …; --isl-surface: …; --isl-surface-muted: …;
     --isl-surface-sunken: …; --isl-border-soft: …; --isl-border: …;
     --isl-border-strong: …; --isl-hover: …; --isl-active: …;
   }
   body[data-islands-ui][data-islands-palette='mint'][data-ds-dark-theme] { … }
   ```

Guidelines for palette values:

- Light palettes stay warm and low-glare — avoid pure `#ffffff` surfaces.
- Dark palettes stay above `#101014` for the canvas; near-black reads as harsh.
- Keep the accent distinct from the palette's own canvas tint, or the selected state disappears.
- Gradient palettes additionally set `background: linear-gradient(...)` on `[data-islands-part~="layout-frame"]`.

## Style

- No new dependencies. The skin ships as a single file with no build step.
- Prefer stable host contracts (`data-islands-part`, `data-slot`, `data-phase`, ARIA) over hashed CSS-module class names — hashes change on every DSH build.
- Anything user-visible needs both `locale/zh.json` and `locale/en.json` copy, and the `COPY.zh` / `COPY.en` objects in `client.js`.
- Keep every custom attribute and localStorage key namespaced with `glass-cards-ui:` / `data-islands-…` so the skin never collides with another one.

## Submitting

1. Fork, branch from `main`.
2. Run `node --check client.js`.
3. Describe *what changed visually* in the PR — screenshots of before/after are ideal.
4. Note the DSH version you tested on.

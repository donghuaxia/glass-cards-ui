# Changelog

All notable changes to Glass Cards UI (`Glass-Cards-UI`) are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.2] — 2026-11-29

A rendering pass driven by pixel measurements rather than by eye: every item
below was located by sampling the running interface, and each fix names the
mechanism that produced the artifact.

### Fixed

- **Sidebar had no working backdrop blur.** The base sheet gives `sidebar-root`
  `isolation: isolate` so the island's `::after` can sit at `z-index:-1`, but in
  Chromium an isolated group is a backdrop root — the blur was sampling that
  empty group instead of the canvas. The sidebar therefore read as flat painted
  paper while the centre column, which has no isolated ancestor, read as real
  glass. Replaced with `isolation: auto` plus `z-index: 0`, which keeps the
  stacking context without creating a backdrop root.
- **The right workbench and the centre column were opaque slabs.** dockkit's
  `[class*='tabHost']` and `[data-dockkit-empty]` fill themselves with
  `--dsw-alias-bg-base`, which this skin maps to `--isl-surface`. Inside an
  island that covers the whole panel, so the glass underneath was never visible —
  the right panel measured a single flat colour across its entire height. Those
  two elements are now transparent inside the right panel and the centre column.
- **A stray 1px vertical line inside the right workbench.** dockkit draws a
  `.5px` left border on the first tab column to separate panes; with a single
  pane it lands inside the island's rounded corner and snaps to one full pixel.
  Removed for the first column while leaving the intra-panel dividers intact.
- **The slash-command menu was translucent enough to read the conversation
  through it.** The host fills menu surfaces with `--dsw-menu-surface-fill` at
  70% and relies on a large blur to hide what is behind; the glass material
  lowers the blur, so text showed through. The fill now resolves to the opaque
  surface inside the glass material.
- **Island borders were as bright as the hairline shadows.** Both used
  `--isl-glass-rim`, so the seam between two islands carried a hard grey line.
  Borders moved to a dedicated `--isl-glass-edge` (0.22 light / 0.04 dark) while
  cards and popovers keep the brighter rim.

### Changed

- **The ambient wash is no longer positional.** It was four corner radial
  gradients, which meant the left island sat on the accent glow while the centre
  and right islands sat on warm canvas — three panels of identical material
  reading as three different materials. Replaced with two full-width vertical
  gradients, so every column is tinted equally at the same height and the only
  variation between islands is the canvas gradient underneath, which is the
  variation glass is supposed to reveal.
- **Dark glass was invisible.** `rgba(30, 34, 41, 0.62)` over the `#181D22`
  canvas resolves to within three levels of the canvas itself. Raised to
  `rgba(52, 58, 67, 0.55)` so a dark panel floats above the canvas the way the
  light theme's 58% white does.
- **Model picker rebuilt as a card.** Two labelled rows (model, reasoning
  effort) with a gradient star-track slider that follows the active accent, and
  a full track-plus-knob rendered in the empty state so a model without
  reasoning levels still reads as a finished control. Narrower than before
  (248px), and its rows are `border-box` so they no longer punch out through the
  card's rounded right edge.

## [1.0.1] — 2026-11-28

### Added

- Four real interface screenshots (`assets/screenshot-light.png`, `screenshot-panel.png`, `screenshot-dark.png`, `screenshot-settings.png`) wired into both READMEs and into `screenshots.json`, so the market list and the repository front page show what the skin actually looks like.

## [1.0.0] — 2026-11-28

First public release.

### Added

- **Light / dark / auto** — a three-way switch kept in two-way sync with the host appearance setting: change either one and the other follows immediately. Auto tracks `prefers-color-scheme`.
- **13 palettes** — 7 solid (Classic, Violet, Emerald, Amber, Rose, Crimson, Mist) and 6 gradient (Aurora, Sunset, Lavender, Ocean, Peach, Slate). Each swaps the full `--isl-*` token set, with separate light and dark variants.
- **Gradient canvas** — the 6 gradient palettes paint the layout frame as a diagonal gradient.
- **Glass material** — panels become frosted translucent glass with backdrop blur and an accent-tinted ambient wash; a toggle returns to solid cards.
- **Custom accent picker** on both the palette card and the accent card; accent stays independent of the palette.
- **Glass model popover** — gradient surface, backdrop blur and a soft entrance animation for the host's model / reasoning-effort menu, plus a decorative slider track in the empty effort pane.
- **Floating control popover** — a rail button near the vertical centre that opens a compact panel with theme, material, palette and accent.
- **Eye-comfort palette** — warm off-white in light mode, soft charcoal in dark mode, to cut glare over long sessions.
- **Unified corner radius** across all island corners, and a two-column grid-of-cards settings page.

### Changed

- Rail icons follow the active accent (the house glyph is always accent-tinted; others on hover and when active).
- The house launcher is centred vertically with hairline separators above and below, with equal spacing on both sides.
- The bottom-left account avatar is hidden (visual only; the account DOM stays mounted).
- Settings copy renamed to 「全局配色」/「强调配色」 to reflect their independent roles.

### Compatibility

- Everything is namespaced under `dsh-islands-ui-plus:` for storage keys and `data-islands-*` for DOM attributes, so the skin installs cleanly next to other skins without collisions.
- All customisation is an appended override sheet driven by `html[data-islands-theme]`, `body[data-islands-glass]` and `body[data-islands-palette]` (last-wins).
- `package.json` `name`, the `cordis.patch.yml` row name and the `__ModuleLoader__.load({ id })` call in `client.js` are the same string — the client module will not register if they diverge.

[1.0.2]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.2
[1.0.1]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.1
[1.0.0]: https://github.com/donghuaxia/glass-cards-ui/releases/tag/v1.0.0

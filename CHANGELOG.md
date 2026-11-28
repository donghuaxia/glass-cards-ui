# Changelog

All notable changes to Glass Cards UI (`glass-cards-ui`) are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] — 2026-11-28

First public release.

### Added

- **Independent theme switch** — light / dark / auto, no longer bound to the host's `data-ds-dark-theme`. Auto mode listens to `prefers-color-scheme` and switches live.
- **13 palettes** — 7 solid (Classic, Violet, Emerald, Amber, Rose, Crimson, Mist) and 6 gradient (Aurora, Sunset, Lavender, Ocean, Peach, Slate). Each swaps the full `--isl-*` token set, with separate light and dark variants.
- **Gradient canvas** — the 6 gradient palettes paint the layout frame as a diagonal gradient.
- **Glass material** — panels become frosted translucent glass with backdrop blur and an accent-tinted ambient wash; a toggle returns to solid cards.
- **Custom accent picker** on both the palette card and the accent card; accent stays independent of the palette.
- **Glass model popover** — gradient surface, backdrop blur and a soft entrance animation for the host's model / reasoning-effort menu, plus a decorative slider track in the empty effort pane.
- **Glass Cards UI launcher** — a rail button near the vertical centre that opens a compact popover with theme, material, palette and accent.
- **Eye-comfort palette** — warm off-white in light mode, soft charcoal in dark mode, to cut glare over long sessions.
- **Unified corner radius** across all island corners, and a two-column grid-of-cards settings page.

### Changed

- Rail icons follow the active accent (the house glyph is always accent-tinted; others on hover and when active).
- The house launcher is centred vertically with hairline separators above and below, with equal spacing on both sides.
- The bottom-left account avatar is hidden (visual only; the account DOM stays mounted).
- Settings copy renamed to 「全局配色」/「强调配色」 to reflect their independent roles.

### Compatibility

- Everything is namespaced under `-plus` (module id, localStorage keys, style tag, settings section id), so the skin installs cleanly next to other skins without config collisions.
- All customisation is an appended override sheet driven by `html[data-islands-theme]`, `body[data-islands-glass]` and `body[data-islands-palette]` (last-wins).

[1.0.0]: https://github.com/YG/glass-cards-ui/releases/tag/v1.0.0

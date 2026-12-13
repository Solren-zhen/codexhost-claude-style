# Claude Style for CodexHost Web

A `manifestVersion: 2` appearance and companion extension for **CodexHost Web**. It adds Claude-inspired editorial themes and careful composer polish while leaving CodexHost's model selection, reasoning controls, and conversation behavior native.

[简体中文](README.zh-CN.md) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

## Highlights

- **Claude-style model and thinking menu** — the host's model/thinking views stay in one native popover, retaining model search, favorites, refresh, and keyboard behavior.
- **Magnetic effort slider** — a tier-snapping range control maps directly to the host's selected effort options; tier colors, fast-mode menus, theme-aware surfaces, keyboard support, and reduced-motion preferences are included.
- **Moveable quick dock** — drag the `⌘K` / active-sessions dock clear of chat-header actions; its position is saved and double-click restores the default.
- **Editorial themes and customization** — preset palettes, custom schemes, typography, sidebar glass, backgrounds, and Claude branding.
- **Pixel-art companions** — Clawd Crab, Deepy Whale, and Whale Girl with animation and interaction options.
- **Chat and workspace tools** — quick search, active-session drawer, streaming reveal, Markdown/Math preview, reasoning display options, and usage/context widgets.

## Install

Install **Claude Style** from the CodexHost Web extension catalog. Open the extension's Studio page to configure the theme and available features. This package targets CodexHost Web; it is not a Codex Desktop extension.

## Development

Requires Node.js; there are no runtime dependencies to install.

```bash
node scripts/build-desktop.mjs
node scripts/verify.mjs
```

`shared/` contains the extension logic used by the Web entry and generated Desktop bundle. Keep generated `desktop/index.js` in sync when changing shared modules. The verification script checks the manifest, settings normalization, UI selectors, safe Markdown rendering, and module loading.

## Contributing

Bug reports are most actionable with the CodexHost Web version, browser and viewport size, extension version, reproducible steps, and a screenshot with private conversation content hidden. For UI regressions, note whether the issue occurs with the extension disabled. Please avoid including session tokens, private prompts, or account data.

For code changes, keep host behavior native, scope DOM selectors narrowly, add or update a regression check, and run both development commands above before opening a pull request.

## License

See [`assets/licenses/`](assets/licenses/) for project notices and third-party licenses.

## Credits

Palette, mascot sprite, and font packaging work builds on `Nwflower/dsh-claude-style` (`0.22.1`, MIT). Bundled fonts are licensed under the SIL Open Font License 1.1; see `assets/fonts/OFL.txt` and the notices under `assets/licenses/`.

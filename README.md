# Claude Style for CodexHost Web

A `manifestVersion: 2` appearance and companion extension for **CodexHost Web**. It adds Claude-inspired editorial themes and careful composer polish while leaving CodexHost's model selection, reasoning controls, and conversation behavior native.

[简体中文](README.zh-CN.md) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

## Highlights

- **Claude-style model and thinking menu** — the host's model/thinking views stay in one native popover, retaining model search, favorites, refresh, and keyboard behavior.
- **Magnetic effort slider** — a tier-snapping range control maps directly to the host's selected effort options; tier colors, fast-mode menus, theme-aware surfaces, keyboard support, and reduced-motion preferences are included.
- **Moveable quick dock** — drag the `⌘K` / active-sessions dock clear of chat-header actions; its position is saved and double-click restores the default.
- **dsh-claude-style visual parity** — pure white Claude canvas, blue prose links, neutral markdown/code/table surfaces, 18px composer, neutral focus rings and 28px sidebar rows, aligned with upstream `0.23.5` tokens.
- **Editorial themes and customization** — preset palettes, custom schemes, typography, sidebar glass, backgrounds, and Claude branding.
- **Pixel-art companions** — Clawd Crab, Deepy Whale, and Whale Girl with animation and interaction options.
- **Chat and workspace tools** — quick search, active-session drawer, streaming reveal, Markdown/Math preview, reasoning display options, and usage/context widgets.

## Install

Install **Claude Style** from the CodexHost Web extension catalog. Open the extension's Studio page to configure the theme and available features. This package targets CodexHost Web; it is not a Codex Desktop extension.

## Development

Requires Node.js; there are no runtime dependencies to install.

```bash
node scripts/verify.mjs            # static contracts + pure logic (113 checks)
node scripts/verify-browser.mjs    # headless Chrome DOM integration tests (11 checks)
node scripts/verify-market-fixes.mjs # market baseline + CodexHost 0.61 compatibility
node scripts/verify-all.mjs        # static + browser suites
```

This package is Web-only: `web/index.mjs` mounts the theme and `page/index.mjs` renders the Studio, both importing from `shared/`. There is no Desktop bundle to regenerate.

`shared/host-engine.mjs` owns the event-driven runtime: classified `MutationObserver` records mark dirty flags, and a `requestAnimationFrame`-coalesced flush updates only the affected subsystem (palette, layout/overlay, composer, navigator, chat, effects, workspace, effort picker, pet). Host probes are cached and DOM writes are idempotent so idle sessions perform zero queries, layouts, or style writes.

The browser suite requires Google Chrome or Chromium (set `CHROME_PATH` to override). It loads `scripts/browser-tests.html` through a temporary local HTTP server and maps `requestAnimationFrame` onto the virtual timer queue so the rAF-scheduled flush pipeline is exercised deterministically. Set `VERIFY_BROWSER_DEBUG=1` to keep the failed-page DOM and stderr in `/tmp`.

## Contributing

Bug reports are most actionable with the CodexHost Web version, browser and viewport size, extension version, reproducible steps, and a screenshot with private conversation content hidden. For UI regressions, note whether the issue occurs with the extension disabled. Please avoid including session tokens, private prompts, or account data.

For code changes, keep host behavior native, scope DOM selectors narrowly, add or update a regression check, and run `node scripts/verify-all.mjs` plus `node scripts/verify-market-fixes.mjs` before opening a pull request.

## License

See [`assets/licenses/`](assets/licenses/) for project notices and third-party licenses.

## Credits

Palette, mascot sprite, and font packaging work builds on `Nwflower/dsh-claude-style` (`0.23.5`, MIT). Bundled Inter, Noto Serif and JetBrains Mono cuts are licensed under the SIL Open Font License 1.1; see `assets/fonts/OFL.txt` and the notices under `assets/licenses/`. Anthropic Sans, Anthropic Serif and Anthropic Mono are proprietary typefaces of Anthropic, bundled for personal use only and not covered by the MIT license.

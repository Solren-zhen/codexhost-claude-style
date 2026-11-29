# Claude Style for CodexHost (`v1.4.2`)

Unified `manifestVersion: 2` appearance & companion extension for **Codex Desktop** and **CodexHost Web** — zero host patching required, zero runtime dependencies.

## Highlights

- **6 Editorial Palettes + Host Native**: Aligned with `dsh-claude-style 0.22.1` (**Claude**, **DeepSeek Cobalt**, **Parchment**, **Forest**, **Dusk**, **Rose**, **Host Native**) + custom Accent, Light/Dark Canvas, and Code Tint overrides. Sidebars stay transparent on desktop to follow custom wallpapers and switch to frosted translucent glass on mobile drawers.
- **Original Pixel-Art Animated Mascots**: Ships the original **Clawd Crab**, **Deepy Whale**, and **Whale Girl** sprite sheets from `dsh-claude-style 0.22.1`, driven by hardware-accelerated WAAPI `steps(1)` animation with left/right poke, rapid-click tickle, waking, idle extras, and automatic background-tab pause — plus **Claude Spark** and automatic vector SVG fallback.
- **Bundled Editorial Webfonts & Calibrated Motion**: Includes `InterVariable`, `NotoSerifVariable`, `JetBrainsMonoVariable` (regular & italic), and `ClaudeStylePixel` (SIL OFL 1.1), paired with exponential deceleration curves, GPU-composited mascot positioning, themed browser surfaces (`::selection`, `caret-color`, scrollbars), and full `prefers-reduced-motion` support.
- **Floating Turn Navigator Rail (`Alt+↑` / `Alt+↓`) & Mobile Polish**: Right-edge user-turn ticks with frosted-glass prompt outline drawer (auto-hidden on narrow phones), 4-step desktop reading widths (`100% / 85% / 70% / 60%`), iOS WebKit composer compositing protection, status bar theme sync, and Web Audio chimes.
- On wide CH Web layouts, the mascot shifts left when it would overlap queued-message actions.

## Build & Verify

If you edit `shared/*.mjs`, regenerate `desktop/index.js` and run the verification suite:

```bash
node scripts/build-desktop.mjs
node scripts/verify.mjs
```

## Licenses & Attribution

- Original palettes, mascot sprite sheets, and font packaging adapted from `Nwflower/dsh-claude-style` (`0.22.1`, MIT).
- Fonts licensed under SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).
- Upstream license notices preserved in `assets/licenses/`.

# Claude Style for CodexHost (`v1.3.0`)

Unified `manifestVersion: 2` appearance & companion extension for **Codex Desktop** and **CodexHost Web** — zero host patching required.

## Highlights

- **6 Editorial Palettes + Host Native**: Aligned with `dsh-claude-style 0.22.1` (**Claude**, **DeepSeek Cobalt**, **Parchment**, **Forest**, **Dusk**, **Rose**, **Host Native**) + custom Accent, Light/Dark Canvas, and Code Tint overrides.
- **Original Pixel-Art Animated Mascots**: Ships the original **Clawd Crab**, **Deepy Whale**, and **Whale Girl** sprite sheets from `dsh-claude-style 0.22.1`, driven by hardware-accelerated WAAPI `steps(1)` animation with left/right poke, rapid-click tickle, waking, and idle extras — plus **Claude Spark** and automatic vector SVG fallback.
- **Bundled Editorial Webfonts**: Includes `InterVariable`, `NotoSerifVariable`, `JetBrainsMonoVariable` (regular & italic), and `ClaudeStylePixel` (SIL OFL 1.1).
- **Floating Turn Navigator Rail (`Alt+↑` / `Alt+↓`)**: Right-edge user-turn ticks with an expandable prompt outline drawer, 4-step reading widths (`100% / 85% / 70% / 60%`), live turn timer/counter, and Web Audio chimes.
- **Cross-Platform Studio (`page`) & Corner Dock (`widget`)**: Single ESM entry per surface with full `api.storage` sync.

## Rebuild Desktop Bundle

If you edit `shared/*.mjs`, regenerate `desktop/index.js`:

```bash
node scripts/build-desktop.mjs
```

## Licenses & Attribution

- Original palettes, mascot sprite sheets, and font packaging adapted from `Nwflower/dsh-claude-style` (`0.22.1`, MIT).
- Fonts licensed under SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).
- Upstream license notices preserved in `assets/licenses/`.

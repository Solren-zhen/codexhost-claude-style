# Claude Style for CodexHost (`v1.7.4`)

Unified `manifestVersion: 2` appearance & companion extension for **Codex Desktop** and **CodexHost Web** — zero host patching required, zero runtime dependencies.

## Highlights

- **Multi-Scheme Editorial Palettes & WCAG Contrast**: Aligned with `dsh-claude-style 0.22.5` (**Claude**, **DeepSeek Cobalt**, **Parchment**, **Forest**, **Dusk**, **Rose**, **Host Native**) + custom scheme manager (create/duplicate/rename/delete, highlight/flat dark borders, live WCAG contrast readout), independent UI font size (`80%–160%`), background opacity (`0%–100%`), and 3-role custom font stacks (Prose / Interface / Code).
- **In-Place Claude Brand Replacement**: Seamlessly replaces the top-left `CodexHost` mark with the original inline-SVG **Claude** sunburst & serif wordmark (dark/light adaptive, React-safe, optional custom logo upload).
- **Original Pixel-Art Animated Mascots**: Ships **Clawd Crab**, **Deepy Whale**, and **Whale Girl** sprite sheets with WAAPI `steps(1)` playback, left/right poke, 4× tickle, drag & double-click reset, home/all display scope, and vector SVG fallback.
- **Chat UX, Workspace Tools & Performance**: Streaming character fade-in (Highlight API), reasoning stepped/collapsed modes, bordered process cards, consecutive file-op merging, safe pure-DOM composer Markdown & Math preview, `Cmd/Ctrl+K` quick search, active sessions bell drawer, active-first pinning, `IntersectionObserver` row-skip, Sodium containment, home glyph ripple, background desktop notifications, and account-hold easter egg (`Ctrl/Cmd+Alt+B`).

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

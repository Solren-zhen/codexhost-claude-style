# Changelog

## v2.0.0 — 2026-12-26

- Bundle Anthropic's own typefaces — Anthropic Sans, Anthropic Serif and Anthropic Mono (WOFF2 transcodes of the upstream TTFs) — and register them as `@font-face` `"Anthropic Sans"` / `"Anthropic Serif"` / `"Anthropic Mono"` so Claude prose, headings, UI text and code use Claude's real typography instead of the look-alike cuts.
- Publish those stacks through CodexHost's own font tokens in editorial mode: `--dsw-font-family`, `--dsh-claude-font-{prose,serif,code,brand}` and the `--dsw-font-markdown-h2/h3` shorthands, so elements that read the tokens directly (sidebar session titles, section labels, toolbars, timestamps) also use Anthropic Sans.
- Lead the Studio page and the remaining brand, ban, Markdown-preview and math stacks with the Anthropic faces.
- Notices: the three Anthropic files remain proprietary to Anthropic, are bundled for personal use only, and are not covered by the MIT license.

## v1.9.18 — 2026-12-26

- Publish the Claude font stacks through CodexHost's own font tokens in the default editorial mode: `--dsw-font-family`, `--dsh-claude-font-{prose,serif,code,brand}` and the `--dsw-font-markdown-h2/h3` shorthands. Elements that read those tokens directly (sidebar session titles, section labels, toolbars, timestamps) now use Anthropic Sans instead of the host system font.
- Keep the heading shorthand in sync: h2/h3 now carry the 700 / 18px / 26px and 700 / 16px / 24px Claude values with the Anthropic Serif family, as upstream does.

## v1.9.17 — 2026-12-26

- Bundle Anthropic's own typefaces: `AnthropicSansWebText.woff2`, `AnthropicSerifWebText.woff2` and `AnthropicMonoWeb.woff2` (WOFF2 transcodes of the upstream TTFs, the only font format CodexHost's package whitelist accepts) are now shipped and registered via `@font-face` as `"Anthropic Sans"`, `"Anthropic Serif"` and `"Anthropic Mono"`, so the Claude stacks use Claude's typography instead of the look-alike Inter / Noto Serif / JetBrains Mono cuts.
- Lead the Studio page and the remaining brand, ban, Markdown-preview and math stacks with the Anthropic faces too.
- Update the notices: the three Anthropic files remain proprietary to Anthropic, are bundled for personal use only, and are not covered by the MIT license.

## v1.9.16 — 2026-12-25

- Align the Claude preset with `dsh-claude-style` `0.23.5` visual tokens: pure white canvas, `#FAFAFA` sidebar, `#F4F2F3` user bubble, neutral borders, dark `#141414` composer surface, and per-preset on-accent text.
- Restore Claude prose details: blue `#184F95` / `#8AB4F8` links with underlines, file-link treatment without link icons, neutral blockquotes, 12px code-block frames on `.md-code-block`, 14px table cells with a 12px rounded scroll frame, and 4px inline-code chips.
- Match Claude typography more closely: `h2` 700 / 18px / 26px, `h3` 700 / 16px / 24px, `h4` 600 / 14px / 21px, 23px code-block line height, and CJK letter-spacing resets.
- Refine the composer and sidebar: 18px composer with neutral focus border, 7px send button, 28px relaxed sidebar rows (24px compact), 13px row text, neutral selected/hover plates, and transparent project-row hover.
- Bundle the Cyrillic Inter and Noto Serif cuts so mixed Latin / Cyrillic prose keeps the same Claude faces.
- Refresh the light and dark marketplace previews from the current pure-white / dark Claude tokens, replacing the stale warm-ivory mockups.
- Correct manifest copy so it describes implemented features only; the full upstream Home Studio / dashboard and Session Panel remain separate follow-up work.

## v1.9.15 — 2026-12-25

- Make the Studio **Theme Background** entry always visible. It previously disappeared while “Use CodexHost wallpaper” was on (the default), which made it look missing.
- When CodexHost's own wallpaper is active, the card shows a clear hint and keeps the background opacity, ambient background, and blur controls visible but disabled; turning the host-wallpaper toggle off enables them and reveals custom local wallpaper upload.
- Clarify the host-wallpaper toggle label so the relationship to Theme Background is obvious.
- No change to wallpaper behavior: CodexHost's native wallpaper remains the default and is never replaced.

## v1.9.14 — 2026-12-25

- Restore the Claude-style native model/thinking picker polish (`shared/effort-picker.mjs`): tier-colored magnetic effort slider, speed shortcuts, keyboard and reduced-motion support, plus Studio toggles.
- Replace the 1s full-refresh loop with an event-driven dirty-flag pipeline in `shared/host-engine.mjs`: classified `MutationObserver` records, cached host probes, `requestAnimationFrame`-coalesced flushes, and per-subsystem throttling.
- Make the conversation navigator incremental: reuse CodexHost 0.61 `[data-turn-navigation]` marks, follow host `aria-current` without rebuilding the rail, and avoid per-tick turn scans.
- Keep virtualized history correct without scroll-time scan storms: chat fixups (CJK bold fallback, reasoning/process tags, row-skip observers) run once scrolling settles after older turns remount.
- Cache Workspace, Effects, Chat and Pet DOM work; make effort-picker updates idempotent so plugin-owned decorations never re-trigger the host observer loop.
- Coalesce Studio saves (120ms, revision-guarded), batch renders with `requestAnimationFrame`, and reuse mascot instances across renders.
- Add browser integration tests (`scripts/browser-tests.html`, `scripts/verify-browser.mjs`) and static contracts (`scripts/verify.mjs`, `scripts/verify-market-fixes.mjs`).
- Unchanged guarantees: CodexHost native wallpaper is untouched, internal page zoom stays removed, and the extension remains Web-only with no Desktop bundle or local silhouette overrides.

## v1.9.11 — 2026-12-13

- Fix the CodexHost work-process overlay/fade remaining visible after clearing wallpaper.
- Restyle the native model and thinking menu and add a tier-snapping effort slider plus speed shortcuts.
- Keep the quick dock below the chat header by default; allow dragging, persist its position, clamp it to the viewport, and double-click to reset.
- Let clicks pass through unused dock space so underlying host controls remain reachable.
- Add keyboard focus and reduced-motion support for native controls.
- Refresh English and Simplified Chinese project documentation and contribution guidance.

## Unreleased

# Notices

This is an unofficial CodexHost Web adaptation of DSH Claude Style 0.23.5:
https://github.com/Nwflower/dsh-claude-style

Theme/composer/sidebar stylesheets, token and palette generators, preference vocabulary, original home views and chart/heat-tooltip helpers, settings rows and previews, selected chat animation algorithms and price/peak-rate contracts are reused or adapted from the upstream MIT-licensed portions. Copyright (c) 2026 Nwflower. The MIT terms are retained in `LICENSE` and relevant source headers.

CodexHost-specific integration, host API adapters, history/usage views and workspace checkpoint integration are supplied by the adaptation contributors under MIT. The composer model picker, effort slider, context ring, mascot player/state machine and their CSS are unchanged upstream copies in `src/original/`; `original-source-lock.json` records their hashes. Build-time aliases replace host-service bindings, not view code.

The focused Tooltip, ShortcutKeys, Modal, Button, Toast and outside-pointer hook are from CodexHost's MIT `ui-primitives` package. React, React DOM, clsx, culori and Bowser are bundled without network imports; their licenses are included under `assets/licenses/`.

Inter, Noto Serif, JetBrains Mono and the PoxiaoPixel subset are bundled under SIL Open Font License 1.1. Copyright and font notices travel with the files in `assets/fonts/OFL.txt`; the pixel font credits DWNfonts (diaowinner).

Anthropic Sans, Anthropic Serif and Anthropic Mono (`assets/fonts/AnthropicSansWebText.woff2`, `assets/fonts/AnthropicSerifWebText.woff2`, `assets/fonts/AnthropicMonoWeb.woff2`, WOFF2 transcodes of the upstream `Anthropic*Web*.ttf` files) are proprietary typefaces of Anthropic, extracted from Anthropic's web products. They are bundled for personal use only and are **not** covered by the MIT license above; all rights remain with Anthropic. See the font notice in `assets/licenses/UPSTREAM-LICENSE.txt`.

The unchanged upstream Sodium rendering engine and sheet-rewrite helper are included under PolyForm Shield 1.0.0. Required Notice: Copyright (c) 2026 Nwflower (https://github.com/Nwflower). Its full license is retained at `src/original/features/sodium/LICENSE` in the source and `assets/licenses/sodium.txt` in every installable package. This license applies to Sodium and sheet-rewrite, separately from the MIT portions. Original Clawd, Deepy and whale-girl frame artwork is retained from upstream. Clawd artwork is not MIT: all rights in the character remain with Anthropic; see the full original notice in `assets/licenses/UPSTREAM-LICENSE.txt`. Original sheets remain in `assets/original/`; derived `assets/compat/` sheets add the same transparent frame gutters as the upstream build and do not redraw the artwork. Uploaded fonts remain local in the Host extension data directory.

Brand names belong to their respective owners. No affiliation with Anthropic, DeepSeek or the upstream plugin author is claimed.

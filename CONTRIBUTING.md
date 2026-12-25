# Contributing

Thanks for helping improve Claude Style for CodexHost Web.

## Report a bug

Include:

- CodexHost Web and Claude Style versions
- Browser and viewport size
- Minimal reproduction steps and expected/actual behavior
- A screenshot with private conversation content hidden, when relevant
- Whether the issue reproduces with Claude Style disabled

Do not include session tokens, private prompts, account information, or other secrets.

## Submit a change

- Keep changes scoped and preserve CodexHost's native behavior.
- Prefer narrow, semantic selectors; avoid broad styling of unrelated controls.
- Add a regression assertion for the behavior being changed.
- Run `node scripts/verify-all.mjs` (static checks + headless Chrome DOM tests) and `node scripts/verify-market-fixes.mjs` before submitting.
- Keep DOM writes idempotent: the runtime observes `MutationObserver` records, so rewriting unchanged text nodes can create feedback loops.
- Include the CodexHost Web version/browser used for any UI verification.

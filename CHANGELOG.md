# Changelog

All notable changes to PowerLLM are documented here.

## v2.6.4 — 2026-12-22 (usage meters + wide mode repair)

- **Claude quota bar fixed** (was stuck at 0%/100%): claude.ai's `utilization`
  is already a 0-100 percentage — the old code multiplied it by 100 and clamped,
  so any real usage read "100%" and idle read "0%", never anything in between.
  Now parsed directly, with support for both payload shapes (legacy
  `five_hour`/`seven_day` and the newer `rate_limits[]` array), a 5-hour reset
  countdown, a readable chip at the top-center of the page, and a refresh when
  you focus the tab.
- **DeepSeek token HUD fixed** (was stuck at 0 tok / wrong %): the call now
  sends the current `chat_session_id` and the `Authorization: Bearer` token from
  `localStorage.userToken`, reads the real response path
  (`data.biz_data.chat_messages`), and uses DeepSeek's own server-side token
  count (`accumulated_token_usage`, a running chat total — the old code expected
  a `{prompt_tokens, completion_tokens}` object that never existed, so the sum
  was always 0). The percentage is measured against the model's actual context
  limit from the model configs (`min(token_limit, token_limit_with_thinking)`,
  64k fallback) instead of a made-up 10k tier.
- **Wide mode rebuilt** (was doing barely anything on most sites): the static
  per-platform selectors are kept, plus a universal runtime scanner that finds
  every layout container inside `main` whose computed `max-width` is a hard
  pixel cap and removes the cap — so it works on any site, including ones whose
  DOM changed after the selectors were written. A debounced MutationObserver
  and a resize listener keep it applied across SPA navigation and re-renders,
  and it only ever widens (never shrinks), skipping nav/aside/header/footer,
  dialogs, fixed/sticky bars, media, and sub-320px or near-full-width caps, so
  the old "made z.ai narrower" class of bug cannot recur.
- 43 logic tests added for the new parsers (Claude usage shapes, DeepSeek wire
  format, context-limit resolution) via the `__POWERLLM_TEST__` Node harness.

## v2.6.3 — 2026-12-22 (Greasy Fork launch)

- Greasy Fork listing is live and linked as the recommended install source.
- Friendlier `@description`; version bump so the listing can sync this release.
- README rebuilt: plain headings, Greasy Fork + GitHub install paths, badges,
  both update channels documented.

## v2.6.2 — 2026-12-20 (GitHub launch)

- **GitHub repo deployed** at `AmenTheRock/PowerLLM`; `@updateURL` / `@downloadURL`
  wired for Tampermonkey auto-update (GitHub raw is now the canonical update source).
- Greasyfork listing kit added (`GREASYFORK.md`) + release workflow
  (`.github/workflows/release.yml`).
- Menus standardized: one emoji label source drives both the Tampermonkey menu and
  the right-click context menu (icons + on/off indicators).
- Draft saver hardened: restore-time sent-check (a draft already present in the
  transcript is purged, never restored), clear-on-confirmed-send via transcript
  observation, once-per-load guard, restore only into an empty composer.
- Wide mode: per-platform selectors, Z.AI inversion fixed.
- Export metadata: `{title}_{date}.{ext}` filenames, platform username as author,
  cleaned YAML front-matter.
- Stable message-ID dedup (first-turn duplication fixed); Turbo exports rebuild
  from the intercept cache, never from the pruned DOM.

## v2.2.0

- Turbo mode (DOM pruning + Shadow Store) opt-in on **all** platforms with a
  turn-based UI; exports stay complete even while Turbo prunes the DOM.

## v2.1.0

- Venice AI native engine — decrypts the local encrypted IndexedDB via
  tweetnacl secretbox (verified live).
- Provider-output artifacts: Claude Artifacts + Project docs, ChatGPT Canvas,
  Gamma decks (gamma.app + `*.gamma.site`), NotebookLM Studio outputs
  (slides / notes / audio overviews), generic output-page capture.

## v2.0.0

- Native API/payload engines (XHR + fetch interception): ChatGPT, Claude, Gemini,
  Grok, DeepSeek, Qwen, Z.ai, ChatGLM, Kimi, Duck.ai, Copilot, Poe, Mistral,
  Perplexity.
- Universal NetSniffer engine: notrack.ai, Meta AI, Manus, Genspark, LMArena,
  orbio.so, STORM, Kagi, Character.AI, StepFun, Sakana, Pi, HuggingFace.
- Branch Explorer (Claude tree + jump; ChatGPT mapping graph).
- QOL toggles: AutoPin, copy-code, Wide, Zen, Keep-alive, Auto-continue, Token HUD.
- Formats: MD, JSON, JSONL, ShareGPT, Alpaca, TXT, CSV, HTML, PDF, ZIP.
- Message ranges + picker, base64 image embedding, YAML + TOC, Watch Mode,
  Vault, hotkeys.

## v1.0.0

- Initial release — fusion of nine AI-chat exporters (see Credits in README):
  24 platforms, MD/HTML/PDF/JSON export, images, one-click backup, floating
  button, QOL panel, Turbo mode.

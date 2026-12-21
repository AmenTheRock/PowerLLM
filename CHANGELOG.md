# Changelog

All notable changes to PowerLLM are documented here.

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

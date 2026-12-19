# Greasyfork Listing Kit

Everything you need to publish PowerLLM on [Greasyfork](https://greasyfork.org),
copy-paste ready. The GitHub repo remains the source of truth; Greasyfork is the
discoverability channel.

---

## Listing fields

| Field | Value |
| --- | --- |
| **Name** | PowerLLM — Ultimate AI Chat Exporter |
| **Summary** | One script. Every AI. Export anything — 40+ platforms, 12 formats, images, branches, Turbo, Vault, Watch Mode. |
| **License** | AGPL-3.0 |
| **Category** | Sites / AI & LLM |
| **Source** | Self-contained (no `@require`, no remote code) |

## Description (copy-paste)

> **One script. Every AI. Export anything.**

PowerLLM adds a floating ⬇ button (plus a Tampermonkey menu and a right-click menu)
to **40+ AI chat platforms** and lets you export any conversation in **12 formats** —
locally, with zero telemetry.

**Export formats:** Markdown (YAML front-matter + TOC) · JSON · JSONL · ShareGPT ·
Alpaca · TXT · CSV · HTML · PDF · ZIP (with images)

**Highlights:**
- 🖼️ **Images embedded** as base64 inside MD/HTML/JSON/ZIP exports
- 🌿 **Branch Explorer** — walk Claude/ChatGPT edit & regen trees, jump between versions
- ⚡ **Turbo mode** — DOM pruning with Shadow Store: fast long threads, complete exports
- 👁 **Watch Mode** — record chats in real time, including branch switches
- 🗄 **Vault** — local snapshot archive with re-export and ZIP-of-all
- 🧰 **QOL panel** — AutoPin, copy-code, Wide layout, Zen mode, keep-alive,
  auto-continue, Token HUD, hotkeys (Alt+M export / Alt+C copy)
- 🔒 **100% local** — everything is processed in your browser; no data is ever sent anywhere

**Supported platforms:** ChatGPT · Claude · Gemini · Google AI Studio · Grok ·
DeepSeek · Qwen · Z.ai · ChatGLM · Kimi · Duck.ai · Copilot · Poe · Mistral ·
Perplexity · Venice AI · HuggingFace · notrack.ai · Meta AI · Manus · Genspark ·
LMArena · orbio.so · STORM · Kagi · Character.AI · StepFun · Sakana · Pi ·
NotebookLM · Gamma (+ `*.gamma.site` decks) · and more.

**Credits:** fusion of nine ancestor exporters (full credit table in the repository
README). **GLM 5.3 MAX was used to assist with the creation of this userscript.**

**Support & source:** [github.com/AmenTheRock/PowerLLM](https://github.com/AmenTheRock/PowerLLM)

## Publishing steps

1. Log in on Greasyfork → **Publish a script** → paste the full contents of
   `PowerLLM.user.js` **with the `@updateURL` / `@downloadURL` lines removed**
   (Greasyfork's listing must be the canonical install source — alternate
   download URLs are not allowed) → set license **AGPL-3.0** → publish.
2. Keep versions in sync: whenever you tag a release on GitHub, bump the same
   `@version` in the Greasyfork editor (use its *Update* / sync options).
   The changelog table below can be reused as release notes.
3. Add screenshots: the floating button + export dialog + settings panel
   (Greasyfork allows 1–16 images; 3 is plenty).

## Moderation compliance notes

- **No external code:** the script is fully self-contained (zero `@require`,
  no eval/obfuscation), so it complies with Greasyfork's external-code rules.
- **`@connect` entries** only target the chat platforms themselves (used to embed
  images during export) — all declared in the header.
- **AGPL-3.0** with full attribution to the ancestor scripts (see repository README).
- **Auto-update:** the GitHub install uses `@updateURL`/`@downloadURL` → GitHub raw.
  For the Greasyfork copy, follow Greasyfork's version-sync guidance (their
  install URL is the canonical source for that listing).

## Version sync table

| Greasyfork version | GitHub tag | Notes |
| --- | --- | --- |
| 2.6.2 | `v2.6.2` | GitHub launch release |

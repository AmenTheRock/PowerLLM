<div align="center">

<img src="assets/icon.png" width="110" alt="PowerLLM icon"> <img src="assets/mascot.svg" width="110" alt="PowerLLM Agetha mascot">

# PowerLLM — Ultimate AI Chat Exporter

**One script. Every AI. Export anything.**

A single userscript that adds export and optimization tools to **40+ AI chat
platforms**: Markdown, JSON, training formats, HTML, PDF and ZIP, with embedded
images, branch exploration, Turbo mode and a QOL toolkit.

[![Greasy Fork](https://img.shields.io/greasyfork/v/612032)](https://greasyfork.org/en/scripts/612032-powerllm-ultimate-ai-chat-exporter)
[![Installs](https://img.shields.io/greasyfork/dt/612032)](https://greasyfork.org/en/scripts/612032-powerllm-ultimate-ai-chat-exporter)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)

*GLM 5.3 MAX was used to assist with the creation of this userscript.*

</div>

---

## Install (2 minutes)

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey / Greasemonkey ≥ 4.x)
   for [Chrome](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo),
   [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/), or Edge.
2. Install the script from one of these sources:
   - [Greasy Fork](https://greasyfork.org/en/scripts/612032-powerllm-ultimate-ai-chat-exporter) (recommended): open the script page and click Install.
   - [GitHub](https://raw.githubusercontent.com/AmenTheRock/PowerLLM/main/PowerLLM.user.js): open the raw file and Tampermonkey picks it up.
3. Reload your AI chat tab. A blue ⬇ button appears; you're done.

**Updates:** GitHub installs check for new versions automatically and offer them
inside Tampermonkey. Manual check: Tampermonkey, Utilities tab, *Check for userscript
updates*. Greasy Fork installs update through Greasy Fork itself, and the listing is
kept in sync with this repository.

## Your first export

Open any supported AI chat and click the **⬇ button** (drag it anywhere, it snaps to
a corner):

- **Pick a format**: Markdown, JSON, JSONL, ShareGPT, Alpaca, TXT, CSV, HTML, PDF, ZIP
- **Pick the messages**: the whole chat, a range (`3-12`), or tick messages in the picker
- **Images included**: screenshots and artifacts are embedded as base64 inside MD/HTML/JSON, or bundled in ZIP
- **Export**: the file downloads as `{chat title}_{date}.{ext}` with author metadata

Three more ways in: right-click the ⬇ button for the quick menu, use the
Tampermonkey menu, or press `Alt+M`. Export never leaves your machine.

## Export formats

| Format | Best for |
| --- | --- |
| **Markdown** | Reading, Obsidian/Notion: YAML front-matter, table of contents, optional embedded images |
| **JSON / JSONL** | Backups and pipelines: full message data (JSONL = one message per line) |
| **ShareGPT / Alpaca** | Fine-tuning datasets: standard training formats |
| **TXT** | Plain text, no formatting |
| **CSV** | Spreadsheets: one row per message |
| **HTML** | Styled standalone page, opens anywhere |
| **PDF** | Print-ready document via a print window |
| **ZIP** | Chat + images bundled in one archive |

## Power tools

- **Branch Explorer**: edited or regenerated a message? Walk the whole version tree
  and jump between branches (Claude, ChatGPT).
- **Watch Mode**: records the chat in real time as you talk, including branch
  switches, so nothing is lost even if the page crashes.
- **Vault**: a local snapshot archive. Re-export any past snapshot, or export them
  all as one ZIP.
- **Turbo mode**: prunes the DOM on long threads to keep scrolling fast, while a
  Shadow Store guarantees exports stay complete.
- **Draft guard**: a half-written prompt is saved per chat and restored when you
  come back; once you send it, it's cleared.
- **Artifact capture**: Claude Artifacts & Project docs, ChatGPT Canvas, Gamma
  decks, NotebookLM Studio outputs (slides/notes/audio overviews), plus a generic
  capture for other not-easily-exportable outputs.
- **One-click backup**: export all conversations at once, where the platform API
  allows it.

## QOL toolkit

Open **Settings** (Tampermonkey menu / right-click menu / ⬇ button) and toggle
anything; every option works independently:

AutoPin (stick to bottom) · Copy buttons on code blocks · Auto-collapse long code ·
Wide mode · Zen mode (hide sidebars) · Keep-alive heartbeat · Auto-continue
generation · Token HUD (stats strip) · Input auto-grow · Draft guard · Scroll guard
(no hijack while reading) · Jump-to-bottom pill + End key · De-hijack scroll-snap ·
Refocus input after response · Prompt history (↑ in empty input) · Enter sends
(off = Ctrl+Enter) · Sound when response completes · Warn before exporting
mid-stream · Claude quota bar (5h/week) · DeepSeek real token usage · Mascot mode
(Agetha replaces the ⬇ face — Tampermonkey menu) · Per-site button position
(drag it on each site, or link them via the Tampermonkey menu)

## Hotkeys

| Key | Action |
| --- | --- |
| `Alt+M` | Export chat as Markdown |
| `Alt+J` | Export chat as JSON |
| `Alt+B` | Open Branch Explorer |
| `Alt+P` | Open the export panel |
| `Alt+C` | Copy last reply (collapse code blocks on AI Studio) |
| `Ctrl+Shift+E` | Quick Markdown export |

## Supported platforms (40+)

<details>
<summary><b>Click to expand the full list</b></summary>

**Native engines (deep API/payload interception):**
ChatGPT / chat.openai.com · Claude · Gemini · Google AI Studio · Grok · DeepSeek ·
Qwen · Z.ai · ChatGLM · Kimi · Duck.ai (DuckDuckGo) · Copilot · Poe · Mistral ·
Perplexity · Venice AI (incl. local encrypted IndexedDB decryption) · HuggingFace Chat

**NetSniffer engine (any site that speaks JSON over the network):**
notrack.ai · Meta AI · Manus · Genspark · LMArena / arena.ai · orbio.so ·
STORM (Stanford) · Kagi Assistant · Character.AI · StepFun · Sakana ·
Pi.ai · NotebookLM · notebook.google.com

**Provider-output artifact capture:**
Gamma decks (gamma.app + `*.gamma.site`) · Claude Artifacts & Project docs ·
ChatGPT Canvas · NotebookLM Studio outputs · generic output-page capture for
other hard-to-export content

</details>

## FAQ

**Does anything get uploaded?** No. PowerLLM is fully local: exports are built in
your browser and saved straight to your disk. No accounts, no telemetry, no servers.

**Will Turbo mode corrupt my exports?** No. Turbo prunes the visible DOM for speed,
but every export is rebuilt from the intercepted message cache, so downloads stay
complete even mid-prune.

**Does it work while a response is still streaming?** Yes, and it warns you first
(toggleable), so you don't accidentally export a half-finished reply.

**Mobile?** Needs a browser that runs userscript extensions, e.g. Firefox for
Android with Tampermonkey.

**A site isn't listed, will it work?** Maybe. The NetSniffer engine often picks
up any chat that speaks JSON over the network; if it doesn't, open an issue with
the site name.

## Credits & lineage

PowerLLM is a fusion of nine great exporters, unified into one script:

| Ancestor | Author | What it contributed |
| --- | --- | --- |
| Google AI Studio Markdown-Export (XHR/DOM) | Piknockyou | XHR interceptor + DOM scroll engine, ranges, picker, image embedding (the core) |
| Google AI Studio — Ultimate Optimizer UI | Kfayyy | Turbo virtualization, htmlToMarkdown, system-prompt capture |
| AfterChat LLM Chat Exporter | plasma-green | Multi-platform scope, floating button |
| Ophel Atlas | urzeye | MD/JSON/TXT + ZIP with images, segmented export |
| Google AI Studio Lanforia AI | L A N F O R I A | Hotkeys, token estimate |
| Loominary One-Click AI Chat Backup | Elaine Leo | Watch Mode realtime recording + archive |
| AI Chat Image-embed Exporter | zion kael | Base64 images in MD/HTML/JSON, CSV |
| AI Chat Markdown Exporter | MUSTAFA HAKAN | Draggable button, corner snapping |
| AI Chat Exporter | RevivalStack (Mic Mejia) | YAML front matter, TOC, filename templates |

...plus the Venice AI Exporter (D4vRAM369) PDF print pipeline. Thank you all.

## License

[AGPL-3.0](LICENSE), inherited from the AGPL-licensed base scripts above.

**GLM 5.3 MAX was used to assist with the creation of this userscript.**

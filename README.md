# PowerLLM — Ultimate AI Chat Exporter

**One script. Every AI. Export anything.** A single Tampermonkey userscript that adds
unified export + optimization powers to **40+ AI chat platforms** — Markdown, JSON,
ShareGPT, CSV, HTML, PDF, ZIP and more, with embedded images, branch exploration,
Turbo DOM pruning, Watch Mode recording, a snapshot Vault, and a full QOL panel.

> **GLM 5.3 MAX was used to assist with the creation of this userscript.**

---

## Install

**Requirements:** [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey / Greasemonkey ≥ 4.x) on Chrome, Edge, Firefox, or Opera.

| Method | Link / steps |
| --- | --- |
| **From GitHub (recommended — auto-updates)** | Open [`PowerLLM.user.js`](https://raw.githubusercontent.com/AmenTheRock/PowerLLM/main/PowerLLM.user.js) (raw) → Tampermonkey offers the install tab → **Install** |
| **From this repo page** | Open `PowerLLM.user.js` in this repo → **Raw** button |
| **From Greasyfork** | Search “PowerLLM” on [greasyfork.org](https://greasyfork.org) (see [Greasyfork listing](#-greasyfork-listing-plan)) |

Because the script carries `@updateURL` / `@downloadURL` pointing at this repo,
Tampermonkey checks for new versions automatically — every push to `main` ships to users.

**Updating manually:** Utilities → *Check for userscript updates*, or re-open the raw link.

## Platforms

<details>
<summary><b>Click to expand — all 40+ supported platforms</b></summary>

**Native API / payload engines (XHR + fetch interception):**
ChatGPT / chat.openai.com · Claude · Gemini · Google AI Studio · Grok · DeepSeek ·
Qwen · Z.ai · ChatGLM · Kimi · Duck.ai (DuckDuckGo) · Copilot · Poe · Mistral ·
Perplexity · Perplexity Labs · Venice AI (incl. encrypted local IndexedDB decryption) ·
HuggingFace Chat

**Universal NetSniffer engine (any site that speaks JSON over the network):**
notrack.ai · Meta AI · Manus · Genspark · LMArena / arena.ai · orbio.so ·
STORM (Stanford) · Kagi Assistant · Character.AI · StepFun · Sakana ·
Pi.ai · NotebookLM · notebook.google.com

**Provider-output artifact capture:**
Gamma decks (gamma.app + `*.gamma.site`) · Claude Artifacts & Project docs ·
ChatGPT Canvas · NotebookLM Studio outputs (slides / notes / audio overviews) ·
generic output-page capture for “not easily exportable” content

</details>

## Features

### Export
- **9 formats:** Markdown (YAML front-matter + TOC), JSON, JSONL, ShareGPT,
  Alpaca, TXT, CSV, HTML, PDF — and **ZIP** bundles with images.
- **Base64 image embedding** inside MD / HTML / JSON / ZIP exports.
- **Message ranges + picker** — export the whole chat or a selected slice.
- **Filename templates** — `{title}_{date}.{ext}`, platform username as author.
- **One-click full backup** of all conversations where the platform API allows it.

### Power tools
- **Branch Explorer** — walk Claude / ChatGPT edit & regen trees, jump between versions.
- **Watch Mode** — record chats in real time, including branch switches.
- **Vault** — local snapshot archive with re-export and ZIP-of-all.
- **Turbo mode** — DOM pruning with a Shadow Store: keeps chats lightning-fast on
  long threads, while exports stay complete (rebuilt from the intercept cache).
- **Draft Saver** — never lose a half-written prompt again; sent drafts are purged automatically.

### QOL panel (right-click the ⬇ button or open Settings)
AutoPin · copy-code buttons · Wide layout · Zen mode · keep-alive · auto-continue ·
Token HUD · hotkeys (Alt+M export, Alt+C copy) · and more — all toggleable from the
Tampermonkey menu, the right-click menu, or the in-page Settings panel.

## Deploying & updating from this repo

1. **Install once** from the raw link above. Auto-update is already wired:
   `@updateURL`/`@downloadURL` → `raw.githubusercontent.com/AmenTheRock/PowerLLM/main/PowerLLM.user.js`.
2. **To publish a new version:**
   - bump `@version` in `PowerLLM.user.js`,
   - add a line to [CHANGELOG.md](CHANGELOG.md),
   - commit to `main` (or tag it, e.g. `git tag v2.6.3 && git push --tags`) —
     Tampermonkey picks it up on the next update check.
3. Releases: see [Releases](https://github.com/AmenTheRock/PowerLLM/releases) —
   each tagged version attaches `PowerLLM.user.js` as a release asset (see the
   release workflow below).

<details>
<summary><b>One-time repo bootstrap (clone or create this repo on GitHub)</b></summary>

If you are recreating this repo from the published package (files identical to
this repository), from inside the folder run:

```bash
git init -b main
git add .
git commit -m "PowerLLM v2.6.2 — initial public release"
git remote add origin https://github.com/AmenTheRock/PowerLLM.git
git push -u origin main            # repo must exist (create it empty on GitHub first)
git tag v2.6.2 && git push origin v2.6.2
```

GitHub → *Releases* → *Draft new release* → tag `v2.6.2` → attach `PowerLLM.user.js`
as an asset → publish. (A GitHub Actions workflow is also included at
`.github/workflows/release.yml` that attaches the script automatically on tag push,
if you enable Actions.)

</details>

## 📣 Greasyfork listing plan

Publishing to Greasyfork is recommended for discoverability; this repo remains the
source of truth. Full copy-paste listing text (name, tagline, description, FAQ)
is prepared in [`GREASYFORK.md`](GREASYFORK.md). In short:

1. Post the script on Greasyfork under the **AGPL-3.0** license, author `AmenTheRock`.
2. Greasyfork restricts **external code** (allowed only via `@require` from
   recognized CDNs or SRI-hashed resources) — PowerLLM is fully self-contained
   (zero `@require`), so it complies as-is. In the Greasyfork copy, remove the
   `@updateURL`/`@downloadURL` lines — a listing must not steer installs to
   alternate download URLs.
3. Keep versions in sync: the changelog table in `GREASYFORK.md` matches tags here.

## Credits & lineage

PowerLLM is a fusion of nine great exporters, unified into one script:

| Ancestor | Author | What it contributed |
| --- | --- | --- |
| Google AI Studio Markdown-Export (XHR/DOM) | Piknockyou | AI Studio XHR interceptor + DOM scroll engine, ranges, picker, image embedding (the core) |
| Google AI Studio — Ultimate Optimizer UI | Kfayyy | Turbo virtualization, htmlToMarkdown, system-prompt capture, collapse-all-code |
| AfterChat LLM Chat Exporter | plasma-green | Multi-platform scope, floating circular button |
| Ophel Atlas | urzeye | MD/JSON/TXT + ZIP with images, segmented export, local settings |
| Google AI Studio Lanforia AI | L A N F O R I A | Hotkeys (Alt+M / Alt+C), token estimate, virtualization |
| Loominary One-Click AI Chat Backup | Elaine Leo | Watch Mode realtime branch recording + local archive |
| AI Chat Image-embed Exporter | zion kael | Base64 images inside MD/HTML/JSON + ZIP, CSV |
| AI Chat Markdown Exporter | MUSTAFA HAKAN | Draggable button, corner snapping, MD/TXT, timestamps |
| AI Chat Exporter | RevivalStack (Mic Mejia) | YAML front matter, TOC, back-to-top, filename templates |

…plus the Venice AI Exporter (D4vRAM369) PDF print pipeline.

**GLM 5.3 MAX was used to assist with the creation of this userscript.**

## Privacy

Everything runs and is processed **locally in your browser**. No data is ever sent
anywhere by PowerLLM. Exports never leave your machine unless you save them.

## License

[AGPL-3.0](LICENSE) — inherited from the AGPL-licensed base scripts (see Credits).

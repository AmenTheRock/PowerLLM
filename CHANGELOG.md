# Changelog

All notable changes to PowerLLM are documented here.

## v2.9.0 — 2026-12-28 (Z.ai engine: long-chat batch recovery + account-wide bulk backup)

- **Z.ai bulk / incremental backup.** 💾 Bulk Backup now lists every Z.ai
  conversation through the account API (paginated `GET /api/v1/chats/`),
  exports new or changed chats as Markdown into the backup ZIP, and skips
  unchanged ones through the manifest — the same flow ChatGPT, Claude and
  DeepSeek already had. (`type=default` chats only; agent-mode chats are not
  part of that listing and still export from an open tab.)
- **Z.ai long-chat content recovery.** When `chat.history` persists
  content-less message stubs (long conversations), the engine now fetches
  the full bodies through `POST /api/v1/chats/{id}/messages/batch` — 50 IDs
  per request, retried with exponential backoff, with a completeness report
  so missing messages are surfaced instead of silently dropped. History
  values stay the fast path and the per-ID fallback.
- API-sourced messages now keep their timestamp (unix seconds → ISO 8601)
  and the batch-shape `model` field.
- **New single-file test suite** (`tests/run.js`, dependency-free, 43 tests)
  covering the batch fetcher (chunking, retry/backoff, dedup, missing/duplicate/
  unexpected IDs), the chain walk + stub recovery, and the bulk-backup
  listing and incremental flow. It loads the real `PowerLLM.user.js`
  through its `__POWERLLM_TEST__` hook in a vm sandbox — no extraction, no
  copies. Run with `node tests/run.js`.
- Z.ai endpoint know-how ported from **zai-chat-exporter** by Carlos Javier
  Cuervo Baracaldo (MIT; batched-fetch recovery upstreamed by @a23bc) —
  https://github.com/carlonox/zai-chat-exporter — credited in the README.

## v2.8.1 — 2026-12-26 (sync nudge)

- Version bump only, no code changes: Greasy Fork pulls a listing forward
  only when the version number rises, so the repo ships a fresh number.
  Everything from v2.8.0 is unchanged.

## v2.8.0 — 2026-12-26 (site-specific parity pack: 16 new modules, command palette, per-site settings)

- **Command palette (`Ctrl+K`) and rebindable hotkeys.** Every PowerLLM
  action — exports, tools, toggles — is now searchable from one overlay.
  The keybinding registry behind it stores custom bindings, and a per-site
  config layer lets a setting differ on one platform without changing the
  rest (a global default still applies everywhere else).
- **Prompt Studio.** Template library with `{{variables}}`, `/slash`
  commands in the composer, and a queue for chained prompts.
- **Word and rich-text output.** New DOCX (Word) exporter, plus a Copy
  Rich HTML + Markdown action for pasting into Notion or Google Docs with
  formatting intact.
- **Chunking and handoff.** Long chats export as a chunked Markdown ZIP
  (8k tokens per file), and the continuation handoff prompt carries the
  tail turns of a conversation into a fresh chat.
- **Official importer.** `conversations.json` exports from ChatGPT or
  Claude import back into any PowerLLM format (Markdown ZIP included).
- **Bulk and incremental account backup.** Lists every chat through the
  platform APIs (ChatGPT, Claude, DeepSeek), backs up new ones
  incrementally, and falls back to the IndexedDB Vault plus the legacy
  archive where no API is available.
- **Save straight to a folder.** Optional File System Access hook writes
  exports to a directory you pick, on an interval (Chromium/Edge).
- **Live outline (`Alt+O`).** A drawer listing the conversation with
  bookmarks, jump-to-message, and copy-as-Markdown.
- **Interactive copy.** Copy bars on rendered tables, selection to
  Markdown via `Ctrl+Shift+C`, and Ctrl+C over a rendered KaTeX formula
  copies its `$…$` source instead of glyph soup.
- **PII redactor.** Scans exports for API keys, JWTs and email addresses
  before they land in a file, with a vault to reverse redactions.
- **Stream resilience and live telemetry.** An SSE anti-recall buffer
  keeps error-truncated replies recoverable, and an opt-in badge reports
  time-to-first-token while a response streams.
- **Temporary chat (`DoubleShift`).** On ChatGPT it flips the
  `temporary-chat` URL param; elsewhere it clicks the site's own toggle.
- **Draft Guard v28.** Per-site composer selectors with a global smart
  fallback, restore pills that never overwrite what you are typing, a
  14-day retention window, and attachment pills / file chips stripped
  from the saved text.
- **Zero-dependency Markdown to HTML renderer.** HTML and PDF exports are
  rebuilt in-house (headings, tables, lists, images, code) instead of
  relying on a bundled library.
- **Smaller repairs.** Web Audio chime replaces the silent WAV, Claude
  artifact update-patches are replayed to reconstruct the final artifact
  state, and ChatGPT temporary-chat can be made the default
  (`TEMP_CHAT_DEFAULT`).

## v2.7.2 — 2026-12-25 (per-site button positions, math-aware exports, expand-code repairs, Mascot Mode)

- **Button position is saved per site (with a link-all option).** The same
  {x, y} means a different thing on every site — layout, zoom and viewport
  differ — so one global spot landed somewhere new on each platform (live
  report). A drag now saves under the current hostname; the old global
  position stays as each site's fallback until that site gets its own drag.
  New userscript menu entries: **📍 FAB position: per-site ⇄ linked (all
  sites)** toggles back to one shared position (seeding it from the current
  spot so the button never jumps), and **📍 Reset button position** now
  resets this site's slot (or the shared one while linked). All restored
  positions stay clamped to the viewport.
- **LaTeX / math is no longer recognized as code.** Math-flavored blocks —
  KaTeX spans, MathJax containers, `language-math`/`latex`/`tex` fences,
  `$$…$$` blocks — are skipped by the copy-code decorator (no code bar, no
  auto-collapse) and exported as math: rendered KaTeX/MathJax now emits
  `$…$` / `$$…$$` from its hidden source copy instead of glyph soup, and a
  math-y `<pre>` becomes a `$$` block instead of a code fence. Real code
  gained the reverse fix: generic-platform exports now fence `<pre>` blocks
  (with their language label) instead of flattening them into paragraphs,
  and inline `<code>` keeps its backticks.
- **"Expand long code" actually expands — everywhere.** Some platforms wrap
  code in containers with their own `max-height`; removing our collapse
  class still left the block cut off at the bottom (live report). Expanding
  now lifts our cap AND any capped ancestor (up to 3 levels up), and
  collapse restores exactly what was lifted.
- **Every long code block gets its expand button, not just the last one.**
  Blocks are decorated once, but code keeps growing while it streams — a
  block decorated as short never got re-checked, so only the last block of
  a chat (decorated after it finished) had one. The threshold is now
  re-evaluated on every scan; a manual expand/collapse always wins.
- **Branch Explorer preview is no longer wrapped by our own copy-code
  decorator** (its message preview is a bare `<pre>` and was getting
  auto-collapsed to a 220px sliver — the "cut off in the branch explorer"
  half of the report). All PowerLLM UI is now excluded, and the preview
  `<pre>` wraps long lines instead of scrolling sideways.
- **Mascot Mode.** New userscript menu entry **🎭 Mascot mode: toggle**
  swaps the download button's face for the Agetha mascot badge (inline
  copy of `assets/mascot.svg`, persisted setting — same button, same
  drag/click behavior).

## v2.7.1 — 2026-12-23 (follow-ups to the v2.7.0 tree + drag fixes)

- **Branch Explorer: "every message is treated as a branch" fixed.** Two
  structural causes: (a) some payloads reference a parent by the NESTED
  message id instead of the node id — those references resolved to nothing
  and every message became a root; nodes are now indexed under BOTH ids and
  parent references are canonicalized to whichever space they use. (b) flat
  data with no parent links at all (DOM-derived / shape-drifted payloads)
  also rendered one root per message; when NO parent link resolves, the
  index now synthesizes a single chronological chain instead.
- **Branch Explorer: "empty elements right after a file upload" removed.**
  Empty-text nodes (upload stubs, tool placeholders) are dropped from the
  tree and their children are spliced up to the nearest kept ancestor, so
  the conversation chain stays connected. The active chain walks through
  dropped nodes, the count line reflects the pruned tree and reports
  "N empty skipped", and an all-empty payload is kept rather than rendering
  an empty pane.
- **FAB drag no longer exports the chat.** `fab.dragged` was checked by the
  click handler but nothing ever set it — releasing a drag fell straight
  through to the export action (live report: "dragging the button to a new
  place also... exports the chat"). The flag is now set the moment the
  pointer moves past the 4px threshold and consumed by the click handler.
- **FAB dragging works on touch.** The mouse-only drag listeners are replaced
  with pointer events (mouse + touch in one path), the button gets
  `touch-action: none` so a finger drag moves the button instead of
  scrolling the page, `pointerdown` is only default-prevented for mouse
  pointers (canceling it for touch would kill tap-to-export), and an
  aborted drag (`pointercancel`) snaps the button back to its saved spot.
- 150 checks total: 33 parser/estimator, 46 v2.6.6 jsdom, 41 v2.7.0, 25 new
  v2.7.1 assertions (id-space canonicalization, flat-chain synthesis, empty
  stub splicing, drag-flag click suppression) and 5 TT-helper tests.

## v2.7.0 — 2026-12-23 (six live reports fixed: chat-switch purge, export scroll, drafts, GPT tree, free-drag button)

- **AI Studio: Turbo no longer leaks every old chat's turns** (live report:
  "never cleans the shadowstore at all, even between different chats — grew
  from 53 hidden to 453 between 4 chats — keeping them all hooked to the same
  page, causing insane lag"). Both Turbo engines now detect a conversation
  switch (URL pathname moved AND the old first turn element left the DOM;
  first-send URL transitions keep the same live DOM and never purge) and
  purge: AI Studio's detached `ms-chat-turn` buffer is discarded —
  `restoreFullDOM()` used to re-inject ALL old chats' nodes into the current
  chat's container — and GenericTurbo's ShadowStore is cleared, so chat A's
  pruned turns can no longer be merged into chat B's export.
- **Gemini web: exports no longer stall at the lazy-loading bar** (live
  report: "tries to scroll up and gets stopped by google's loading bar and
  exports a half broken export — had to manually scroll up, wait, continue").
  The preload loop now keeps pinning to the top until the height is stable
  for two consecutive rounds AND we are visually at top AND no progress bar
  is showing (previously a single "stable" reading during an in-flight batch
  broke it off after 5 attempts max). The downward walk no longer declares
  "end of conversation" on the first stalled scroll: a visible loader or a
  growing height means "wait it out" (bounded by a 20 s lazy-wait budget so
  a permanently visible spinner cannot stall an export forever).
- **Turbo performance: the pruning passes themselves stopped lagging long
  chats** (live report: "turbo mode didn't help, page started heavily
  lagging"). Each observer-driven pass used to re-run the cluster filter,
  shell scans and text signature reads over EVERY turn every ~300 ms. Now a
  transcript fingerprint (count + first/last elements) skips no-op passes
  entirely, background tabs skip DOM work, and explicit actions (restore,
  settings change, export resume) force a full pass.
- **Draft Guard: sent drafts stay sent** (live report: Gemini "draft restored
  from YESTERDAY despite being sent"). A draft now dies the moment its
  composer is seen empty after being non-empty: an empty input event clears
  immediately, and an 800 ms poll catches programmatic clears on send (which
  fire no input event, and Gemini's DOM never matched the turn-watcher).
  A detached composer (SPA chat switch) is NOT proof of sending, so drafts
  survive real chat switches; pending debounce saves are cancelled so a
  save scheduled before a send cannot resurrect the draft.
- **Enlarged composer shrinks after send on every site** (Gemini report):
  sites clear the composer programmatically after send — no input event —
  so the grown box stayed large until reload. The sweeper now re-measures
  every composer PowerLLM has ever sized (marked `data-powerllm-grow`), both
  textareas and contenteditable hosts, roughly every 0.9 s; untouched site
  fields are never touched.
- **Branch Explorer fixed on ChatGPT** (live report: "shows message count
  but no messages at all or forks"). Roots are now derived structurally (a
  root is any message whose parent id is null or not a known message)
  instead of expecting the root node to carry the old fixed sentinel UUID —
  OpenAI root ids are no longer only that sentinel, so `rootsOf()` returned
  an empty list while the header still counted N messages. Parent links are
  also derived from `children[]` arrays when the payload omits parent
  fields, fork counting only counts message-level forks, and the tree walk
  carries a cycle guard against corrupt payloads.
- **Floating button: drag it anywhere, it stays there** (feature request).
  The old drag snapped to one of six dock points (and its toast crashed on
  an undefined variable after every drag). Now the button stays exactly
  where dropped, the position is saved and survives reloads, is clamped
  back into the viewport on window resizes, and "Reset button position" in
  the userscript (Tampermonkey) menu restores the docked default.
- 125 checks total: 33 parser/estimator tests, 46 v2.6.6 jsdom assertions,
  41 new v2.7.0 assertions (structural tree roots, draft death on
  send/erase, both Turbo purges, composer shrink after programmatic clear,
  free button positioning) and 5 TT-helper tests.

## v2.6.8 — 2026-12-22 (enlarged composer shrinks back)

- **Enlarge composer: the box shrinks again after erasing text** (live
  report: "grows dynamically, but does not shorten itself — keeping it
  large until page reload"). Root cause: on re-measure the code reset
  `height` to auto but NOT the inline `min-height` it had set on the
  previous grow — and a browser computes `scrollHeight` as
  max(content, current box), so the stale min-height floored the
  measurement and the box could never get smaller; the 1.5 s catch-up
  sweeper repeated the same floored measure. Fix: clear BOTH inline locks
  before every measurement (shared by the input handler and the sweeper),
  then re-apply. Hidden/detached fields are skipped (scrollHeight 0)
  instead of being collapsed to 0px.
- 84 checks total: 33 pure parser/estimator/cache tests, 46 jsdom DOM
  assertions — the enlarge-composer suite now simulates a real layout
  engine (scrollHeight = max(content, current box)) so the shrink bug is
  covered by a test that actually fails against the old code — and 5
  TT-helper DOM tests.

## v2.6.7 — 2026-12-22 (quota cache, full-history HUD, enlarge composer)

- **Claude quota bar keeps its reading on old chats**: opening an old
  conversation without sending a new message can leave the bar without a
  fresh usage fetch (org resolution hiccup, 429, unknown payload shape) —
  it went blank to "n/a". The last known-good reading is now cached in
  script storage for 6 h — longer than the 5-hour window it describes —
  and shown with a "cached 5m ago" suffix until a fresh fetch succeeds.
- **Token HUD no longer "slashed" by Turbo**: the HUD used to count only
  what was visible — on AI Studio, turns Turbo detaches beyond its cache
  vanished from the count; everywhere else, hidden turns were dropped by
  body.innerText. The HUD now reads the filtered turn list directly
  (querySelectorAll still returns display:none nodes) and adds AI Studio's
  detached buffer back in, so the number reflects the whole chat, pruned
  or not.
- **Enlarge composer ("chatbox") — actually works now**: the old auto-grow
  injected `textarea { height: auto !important; }` — a stylesheet
  !important that beats the inline height the same feature then tried to
  set, so the box never grew; and it only ever looked at `<textarea>`, so
  contenteditable composers (z.ai, Claude, ChatGPT, Poe, Grok…) never
  grew at all. Rewritten: growth via inline `height`+`min-height`
  (min-height beats a site-locked fixed height), contenteditable editing
  hosts included, cap raised to 70vh, and the composer's three nearest
  ancestors get their max-height locks removed so a clamped *wrapper*
  can't hold the box down either. Small fields stay small — the box only
  ever grows to fit what you're typing. Settings label: "Enlarge composer
  (auto-grow, tall)".
- **One init log line**: the console showed two stacked announcements
  ("v2.6 QOL initialized…" + "v2.5 QOL initialized…") that read like two
  scripts booting. Now a single versioned line. (The `[O11Y] [DatadogRUM]`
  line some users saw next to ours is claude.ai's own telemetry, not
  PowerLLM.) Also: the `exporter_version` stamped into exports was stuck
  at "2.6.4" — the constant now tracks the real version.
- 81 checks total: 33 pure parser/estimator/cache tests, 43 jsdom DOM
  assertions (Turbo cluster/shell/no-detach; Draft Guard save/restore/
  once/re-arm/sent-discard/contenteditable/age-cap; Token HUD counting
  Turbo-hidden turns; enlarge-composer grow/cap/shrink/unclamp), 5
  TT-helper DOM tests.

## v2.6.6 — 2026-12-22 (token meter, quota n/a, draft guard, global Turbo)

- **Token HUD estimation rewritten (was ~2x low for non-English)**: the old
  `words * 1.3` heuristic silently assumed English — a 4.2 KB Arabic chat
  read "~880 tokens" against a real ~1900. The estimator now counts
  characters per script class (CJK ~0.9 tok/char, Arabic ~0.45, Cyrillic /
  Devanagari / Thai ~0.45, Latin/digits/code ~0.28, whitespace free), so
  English stays accurate and everything else lands in the right ballpark.
  The HUD's char/word/token source also rides the same filtered turn list
  Turbo uses — the raw selector string matched sidebar nodes and nested
  fragments, inflating counts on most platforms.
- **Claude quota bar n/a fixed**: claude.ai's usage page now renders from a
  self-describing `limits[]` array (`kind: 'session'` = the 5-hour bar,
  `kind: 'weekly_all'` = the weekly bar, plus per-model weekly rows with
  `scope.model.display_name`). Plans on the new payload ship ONLY
  `limits[]`, which the v2.6.4 parser didn't know — hence "n/a". The parser
  now handles all three shapes: flat `five_hour`/`seven_day` (preferred,
  float-precise), `limits[]`, and legacy `rate_limits[]`.
- **"Refocus input after response" no longer ships enabled**: too
  opinionated for a default — one-time migration flips it OFF for existing
  users; re-enable once and the choice persists.
- **Draft Guard rewritten** (was "too finicky"): (a) composers are now
  textarea OR contenteditable — Claude/ChatGPT/Poe-style editors never
  saved at all before; (b) the restore-once flag lives inside the draft
  record and re-arms whenever a different draft is typed — previously a
  second draft on the same URL could never be restored; (c) the already-sent
  check now compares whitespace-normalized text against `textContent`
  (innerText misses Turbo-hidden turns), so sent drafts stop resurrecting.
  contenteditable restore inserts through `execCommand('insertText')` so
  ProseMirror/React editors actually commit the text.
- **Platform-scoped toggles**: "Claude quota bar" and "DeepSeek real token
  usage" now appear in the settings panel and the userscript-manager menu
  only on claude.ai / chat.deepseek.com respectively.
- **Turbo is now genuinely global**: instead of a parallel, drifting
  per-platform selector table, Turbo rides the exporter's own adapter
  selectors (userTurn + modelTurn) — the most battle-tested set in the
  codebase. A cluster filter keeps only matches inside the transcript
  subtree (sidebar usernames and placeholders no longer count as "turns"),
  and hiding targets the per-turn shell (smallest ancestor containing
  exactly one turn), so a whole bubble collapses instead of loose
  fragments. Critically, GenericTurbo no longer detaches nodes at all —
  `el.remove()` on React-managed DOMs breaks reconciliation, which is what
  made Turbo feel broken outside AI Studio. `display:none` plus the shadow
  store gives the same win with zero breakage; AI Studio keeps its own
  proven Turbo. Restore actions now also bypass the 150 ms rate limit so
  explicit clicks always apply immediately.
- Fix: duplicate `venice` adapter key (the live-verified selectors were
  being overwritten by a generic later entry in the same object literal).
- 59 checks total: 29 pure parser/estimator tests, 25 jsdom DOM assertions
  (Turbo cluster/shell/no-detach; Draft Guard save/restore/once/re-arm/
  sent-discard/contenteditable/age-cap), 5 TT-helper DOM tests.

## v2.6.5 — 2026-12-22 (mobile black screen + Trusted Types repair)

- **Mobile black screen fixed (Google AI Studio)**: the mobile-only banner
  hider matched any element whose class merely *contained* "banner",
  "upsell", "install-app" or "sticky-bar" — on AI Studio's mobile DOM that
  hid real layout containers and the page rendered as a black screen (on
  chat sites a sticky composer can match "sticky-bar" too). The wildcard
  rule and with it the whole `hideMobileBanners()` feature is removed:
  wildcard class hiding on foreign DOMs is unfixable by design; if nag
  banners ever return, they must be per-site, opt-in, exact selectors.
- **SVG Trusted Types helper added**: sites like aistudio.google.com enforce
  `require-trusted-types-for 'script'`, so every `innerHTML = '<svg…>'`
  threw "This document requires 'TrustedHTML' assignment" — the floating
  button icon rendered blank and logged the blocked error. The new TT
  helper first tries a permissive policy (when the site allows creating
  one); otherwise it parses the markup with DOMParser — which is exempt
  from Trusted Types — and moves the parsed nodes over, so pure icon SVGs
  (floating button glyph, working spinner) render directly with no
  console error.
- **PDF export fixed on Trusted Types sites**: the print window
  (`about:blank`) inherits the opener's CSP, so the raw `document.write()`
  behind PDF export failed the same way. The window is now filled through
  the TT helper: policy-backed write when possible, otherwise adopting a
  DOMParser-built document (doctype first, then the `<html>` element).
- 23 logic/DOM tests via the `__POWERLLM_TEST__` Node harness (18 pure
  parser + TT guard tests, 5 jsdom tests covering the DOMParser branch).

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

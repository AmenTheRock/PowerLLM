// ==UserScript==
// @name         PowerLLM — Ultimate AI Chat Exporter
// @namespace    https://github.com/AmenTheRock
// @version      2.9.0
// @author       AmenTheRock
// @license      AGPL-3.0
// @homepageURL  https://github.com/AmenTheRock/PowerLLM
// @supportURL   https://github.com/AmenTheRock/PowerLLM/issues
// @description  One script for every AI chat: export ChatGPT, Claude, Gemini, AI Studio, Grok, Copilot, Perplexity, DeepSeek, Qwen, Z.ai, Kimi, Poe, Venice AI, Meta AI, Manus, NotebookLM, LMArena, Genspark and 25+ more platforms to Markdown, HTML, PDF, JSON, JSONL, ShareGPT, Alpaca, TXT, CSV or ZIP. Branch Explorer, draft saver, wide/zen modes, one-click backup, embedded images, watch mode and Turbo included. 100% local — nothing leaves your browser.
// @match        https://aistudio.google.com/*
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @match        https://claude.ai/*
// @match        https://gemini.google.com/*
// @match        https://grok.com/*
// @match        https://chat.deepseek.com/*
// @match        https://chat.qwen.ai/*
// @match        https://chat.z.ai/*
// @match        https://chatglm.cn/*
// @match        https://www.kimi.com/*
// @match        https://kimi.com/*
// @match        https://poe.com/*
// @match        https://chat.mistral.ai/*
// @match        https://copilot.com/*
// @match        https://www.copilot.com/*
// @match        https://www.perplexity.ai/*
// @match        https://perplexity.ai/*
// @match        https://duck.ai/*
// @match        https://duckduckgo.com/*
// @match        https://venice.ai/*
// @match        https://www.venice.ai/*
// @match        https://notrack.ai/*
// @match        https://www.notrack.ai/*
// @match        https://meta.ai/*
// @match        https://www.meta.ai/*
// @match        https://manus.im/*
// @match        https://manus.monster/*
// @match        https://notebooklm.google.com/*
// @match        https://lmarena.ai/*
// @match        https://www.lmarena.ai/*
// @match        https://arena.ai/*
// @match        https://www.arena.ai/*
// @match        https://orbio.so/*
// @match        https://www.orbio.so/*
// @match        https://genspark.ai/*
// @match        https://www.genspark.ai/*
// @match        https://storm.genature.stanford.edu/*
// @match        https://storm.stanford.edu/*
// @match        https://gamma.app/*
// @match        https://www.gamma.app/*
// @match        https://huggingface.co/*
// @match        https://kagi.com/*
// @match        https://character.ai/*
// @match        https://www.character.ai/*
// @match        https://studio.stepfun.ai/*
// @match        https://chat.stepfun.com/*
// @match        https://chat.sakana.ai/*
// @match        https://www.sakana.ai/*
// @match        https://notebook.google.com/*
// @match        https://pi.ai/*
// @match        https://www.pi.ai/*
// @match        https://*.gamma.site/*
// @icon         data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%232f86f6'/%3E%3Cstop offset='1' stop-color='%231249a8'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='15' fill='url(%23g)'/%3E%3Cpath d='M32 12v22m0 0l-9-9m9 9l9-9' stroke='%23ffffff' stroke-width='5' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3Cpath d='M16 44h32' stroke='%23a9c9ff' stroke-width='5' stroke-linecap='round'/%3E%3Cpath d='M23 52h18' stroke='%23a9c9ff' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @connect      lh3.googleusercontent.com
// @connect      *.googleusercontent.com
// @connect      storage.googleapis.com
// @connect      aistudio.google.com
// @connect      gemini.google.com
// @connect      oaiusercontent.com
// @connect      *.oaiusercontent.com
// @connect      claude.ai
// @connect      *.claude.ai
// @connect      grok.com
// @connect      venice.ai
// @connect      poe.com
// @connect      chat.mistral.ai
// @connect      chat.deepseek.com
// @connect      chat.qwen.ai
// @connect      chat.z.ai
// @connect      chatglm.cn
// @connect      kimi.com
// @connect      perplexity.ai
// @connect      copilot.com
// @connect      duck.ai
// @connect      meta.ai
// @connect      manus.im
// @connect      notebooklm.google.com
// @connect      lmarena.ai
// @connect      orbio.so
// @connect      genspark.ai
// @connect      storm.genature.stanford.edu
// @connect      notrack.ai
// @connect      *.googleapis.com
// @connect      *.googleusercontent.com
// @connect      *.google.com
// @noframes
// @run-at       document-start
// @downloadURL https://update.greasyfork.org/scripts/612032/PowerLLM%20%E2%80%94%20Ultimate%20AI%20Chat%20Exporter.user.js
// @updateURL https://update.greasyfork.org/scripts/612032/PowerLLM%20%E2%80%94%20Ultimate%20AI%20Chat%20Exporter.meta.js
// ==/UserScript==

/*
 * PowerLLM — Ultimate AI Chat Exporter
 * Author: AmenTheRock
 *
 * A fusion of the best AI chat exporters, unified into one script:
 *   - "Google AI Studio | Conversation/Chat Markdown-Export/Download (XHR/DOM)" by Piknockyou (AGPL-3.0)
 *       -> AI Studio XHR interceptor + DOM scroll engine, message ranges, picker, image embedding (the core).
 *   - "Google AI Studio - Ultimate Optimizer UI" by Kfayyy (MIT)
 *       -> Turbo virtualization, htmlToMarkdown converter, system-prompt capture, collapse-all-code.
 *   - AfterChat LLM Chat Exporter (plasma-green, AGPL-3.0) -> multi-platform scope, floating circular button.
 *   - Ophel Atlas (urzeye, GPL-3.0) -> MD/JSON/TXT + ZIP with images, segmented export, local settings.
 *   - Google AI Studio Lanforia AI (L A N F O R I A, MIT) -> hotkeys (Alt+M/Alt+C), token estimate, virtualization.
 *   - Loominary One-Click AI Chat Backup (Elaine Leo, MIT) -> Watch Mode realtime branch recording + local archive.
 *   - "AI 对话导出" image-embed exporter (zion kael, MIT) -> base64 images inside MD/HTML/JSON + ZIP, CSV.
 *   - AI Chat Markdown Exporter (MUSTAFA HAKAN, GPL-3.0) -> draggable button, corner snapping, MD/TXT, timestamps.
 *   - AI Chat Exporter by RevivalStack (Mic Mejia, MIT) -> YAML front matter, TOC, back-to-top, filename templates.
 *   - Venice AI Exporter (D4vRAM369, MIT) -> PDF export via print window.
 *
 * Licensed AGPL-3.0 (required by the AGPL-licensed base scripts).
 * Everything is processed locally in your browser; no data is ever sent anywhere.
 */

(function() {
    'use strict';

    //================================================================================
    // ENVIRONMENT & PLATFORM DETECTION
    //================================================================================

    const HAS_DOM = (typeof document !== 'undefined' && !!document.body) ||
                    (typeof document !== 'undefined');

    const HOSTNAME = (typeof location !== 'undefined' && location.hostname) ? location.hostname : '';
    // v2.5.2: PAGE_URL must be LIVE — ChatGPT/Claude/etc are SPAs; a const
    // captured at load stays the homepage URL forever after sidebar navigation,
    // so every conversationId() regex fails. Getter re-reads location.href.
    // `const` at module scope would re-trigger TDZ rules; use an IIFE object.
    const __plLiveURL = {
        get url() {
            return (typeof location !== 'undefined' && location.href) ? location.href : 'about:blank';
        }
    };
    const PAGE_URL = new Proxy({}, {
        get(_, prop) {
            if (prop === 'match') return __plLiveURL.url.match.bind(__plLiveURL.url);
            if (prop === Symbol.toPrimitive) return () => __plLiveURL.url;
            const u = __plLiveURL.url;
            return typeof u[prop] === 'function' ? u[prop].bind(u) : u[prop];
        }
    });

    // Platform registry: id, label, match test, adapter key (see DOM engine)
    const PLATFORM_TABLE = [
        { id: 'aistudio',  label: 'Google AI Studio', test: (h) => h.includes('aistudio.google.com') },
        { id: 'notebooklm', label: 'NotebookLM',       test: (h) => h.includes('notebooklm.google') || h.includes('notebook.google') },
        { id: 'chatgpt',   label: 'ChatGPT',          test: (h) => /(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/.test(h) },
        { id: 'claude',    label: 'Claude',           test: (h) => /(^|\.)claude\.ai$/.test(h) },
        { id: 'gemini',    label: 'Gemini',           test: (h) => /(^|\.)gemini\.google\.com$/.test(h) },
        { id: 'grok',      label: 'Grok',             test: (h) => /(^|\.)grok\.com$/.test(h) },
        { id: 'deepseek',  label: 'DeepSeek',         test: (h) => /(^|\.)chat\.deepseek\.com$/.test(h) },
        { id: 'qwen',      label: 'Qwen',             test: (h) => /(^|\.)chat\.qwen\.ai$/.test(h) },
        { id: 'zai',       label: 'GLM / Z.ai',       test: (h) => /(^|\.)chat\.z\.ai$/.test(h) },
        { id: 'chatglm',   label: 'ChatGLM',          test: (h) => /(^|\.)chatglm\.cn$/.test(h) },
        { id: 'kimi',      label: 'Kimi',             test: (h) => /(^|\.)kimi\.com$|(^|\.)kimi\.ai$|(^|\.)kimi\.moonshot\.cn$/.test(h) },
        { id: 'poe',       label: 'Poe',              test: (h) => /(^|\.)poe\.com$/.test(h) },
        { id: 'mistral',   label: 'Mistral Le Chat',  test: (h) => /(^|\.)chat\.mistral\.ai$/.test(h) },
        { id: 'copilot',   label: 'Microsoft Copilot', test: (h) => /(^|\.)copilot\.com$|(^|\.)copilot\.microsoft\.com$/.test(h) },
        { id: 'pplx',      label: 'Perplexity',       test: (h) => /(^|\.)perplexity\.ai$/.test(h) },
        { id: 'duck',      label: 'Duck.ai',          test: (h) => /(^|\.)duck\.ai$|(^|\.)duckduckgo\.com$/.test(h) },
        { id: 'venice',    label: 'Venice AI',        test: (h) => /(^|\.)venice\.ai$/.test(h) },
        { id: 'notrack',   label: 'NoTrack.ai',       test: (h) => /(^|\.)notrack\.ai$/.test(h) },
        { id: 'metaai',    label: 'Meta AI',          test: (h) => /(^|\.)meta\.ai$/.test(h) },
        { id: 'manus',     label: 'Manus',            test: (h) => /(^|\.)manus\.im$|(^|\.)manus\.monster$/.test(h) },
        { id: 'lmarena',   label: 'LMArena',           test: (h) => /(^|\.)lmarena\.ai$|(^|\.)arena\.ai$/.test(h) },
        { id: 'orbio',     label: 'orbio.so',         test: (h) => /(^|\.)orbio\.so$/.test(h) },
        { id: 'genspark',  label: 'Genspark',         test: (h) => /(^|\.)genspark\.ai$/.test(h) },
        { id: 'storm',     label: 'STORM (Stanford)', test: (h) => /(^|\.)storm\.(genature\.)?stanford\.edu$|(^|\.)storm\.stanford\.edu$/.test(h) },
        { id: 'gamma',     label: 'Gamma',           test: (h) => /(^|\.)gamma\.app$|\.gamma\.site$/i.test(h) },
        // v2.6 platforms (deep-research 4: AfterChat / Ophel / Navigator / cai-dumper sources)
        { id: 'huggingchat', label: 'HuggingChat',    test: (h) => /(^|\.)huggingface\.co$/.test(h) },
        { id: 'kagi',      label: 'Kagi Assistant',  test: (h) => /(^|\.)kagi\.com$/.test(h) },
        { id: 'characterai', label: 'Character.AI',  test: (h) => /(^|\.)character\.ai$/.test(h) },
        { id: 'stepfun',   label: 'StepFun',          test: (h) => /(^|\.)studio\.stepfun\.ai$|(^|\.)chat\.stepfun\.com$|(^|\.)stepfun\.ai$/.test(h) },
        { id: 'sakana',    label: 'Sakana AI',        test: (h) => /(^|\.)sakana\.ai$/.test(h) },
        { id: 'gaim',      label: 'Google AI Mode',   test: (h) => /(^|\.)google\.com$/.test(h) },
        { id: 'pi',        label: 'Pi',               test: (h) => /(^|\.)pi\.ai$/.test(h) },
        { id: 'generic',   label: 'AI Chat',          test: () => true }
    ];

    const PLATFORM = PLATFORM_TABLE.find(p => p.test(HOSTNAME)) || PLATFORM_TABLE[PLATFORM_TABLE.length - 1];
    const IS_AISTUDIO = PLATFORM.id === 'aistudio';

    //================================================================================
    // CONFIGURATION (per-platform persisted settings)
    //================================================================================

    // v2.3: single source of truth for the version reported in exported front
    // matter (was a hardcoded "1.0.0" that drifted from the real script version).
    const SCRIPT_VERSION = '2.9.0';

    const DEFAULT_CONFIG = {
        // Format & content
        FORMAT: 'md',                 // 'md' | 'json' | 'jsonl' | 'sharegpt' | 'alpaca' | 'txt' | 'csv' | 'html' | 'pdf' | 'zip'
        INCLUDE_USER: true,
        INCLUDE_MODEL: true,
        INCLUDE_THINKING: true,
        COLLAPSIBLE_THINKING: true,
        INCLUDE_CODE_EXECUTION: true,
        COLLAPSIBLE_CODE_EXECUTION: true,
        COLLAPSIBLE_CODE_RESULT: true,
        INCLUDE_SYSTEM_PROMPT: true,  // from Optimizer UI script
        // Message range
        RANGE_MODE: 'all',            // 'all' | 'custom' | 'specific'
        RANGE_START: 1,
        RANGE_END: 0,
        RANGE_IDS: [],
        // Images
        INCLUDE_IMAGES: true,
        IMAGE_EMBED: true,            // base64 data URLs inline (image-embed exporter style)
        IMAGE_APPEND_AT_END: false,   // image-embed exporter: references at end
        // Extras (from referenced exporters)
        YAML_FRONTMATTER: true,       // RevivalStack
        TOC: true,                    // RevivalStack
        BACK_TO_TOP: true,            // RevivalStack
        TURN_NUMBERS: false,          // base script
        TIMESTAMP: true,             // AI Chat Markdown Exporter
        ROLE_EMOJI: true,             // Optimizer UI
        STRIP_EMOJI: false,           // Optimizer UI (strict mode)
        FILENAME_TEMPLATE: '{title}_{date}', // v2.3: chat name + date by default
        // Extraction
        EXTRACTION_MODE: 'xhr',       // AI Studio: 'xhr' | 'dom'; v2: 'api' | 'dom' on supported platforms
        GENERIC_PASSES: 2,           // stitched multi-pass DOM capture
        // UI
        BUTTON_CORNER: 'middle-right',// docked edge/position (default + reset state)
        FAB_POS: null,               // v2.7.0: {x, y} free position saved after a drag; null = use BUTTON_CORNER
        FAB_POS_SITES: {},           // v2.7.2: per-site positions {hostname: {x, y}} — the same {x, y}
                                      // lands differently on every site (layout + zoom + viewport), so a
                                      // drag now saves under the current hostname; the old global FAB_POS
                                      // stays as each site's fallback until that site gets its own drag
        FAB_POS_LINKED: false,       // v2.7.2: true = one shared position for all sites ("link all")
        MASCOT_MODE: false,          // v2.7.2: Agetha mascot face replaces the download arrow (menu toggle)
        BUTTON_CORNER_MIGRATED: false,// one-time upgrade of the old 'bottom-right' default
        QOL_DEFAULTS_MIGRATED_V266: false, // one-time v2.6.6 default reset (INPUT_FOCUS off)
        NOTIFY_TOASTS: true,
        HINT_DISMISSED: false,
        // Turbo virtualization (Optimizer UI — v2.2: opt-in on ALL platforms with a turn
        // container; pruning is suspended during exports and pruned turns are shadow-stored)
        TURBO_ENABLED: false,
        TURBO_MAX_VISIBLE: 35,
        TURBO_MAX_CACHE: 50,
        TURBO_RESTORE_COUNT: 10,
        // Watch Mode (Loominary-style realtime recorder)
        WATCH_MODE: false,
        WATCH_DIALOG_PANES: true,
        // ---- v2 QOL features (toggleable) ----
        AUTOPIN: false,               // keep chat pinned to bottom while streaming
        COPY_CODE: true,              // copy buttons on every <pre>
        COPY_CODE_LABEL: true,        // language label on code blocks
        WIDE_MODE: false,             // wide-layout CSS injection
        KEEP_ALIVE: false,            // anti-idle heartbeat (platform-specific ping)
        AUTO_CONTINUE: false,         // click "Continue generating" when it appears
        TOKEN_HUD: false,             // floating stats: chars/words/tokens/messages
        AUTO_COLLAPSE_CODE: true,     // auto-collapse long code blocks
        ZEN_MODE: false,              // hide sidebars/distractions (CSS only)
        SHOW_STATS: true,             // telemetry strip in exports
        // NotebookLM artifacts
        NBLM_ARTIFACTS: true,         // include notes/slides/audio/studio outputs in exports
        NBLM_SOURCE_LIST: true,        // include source citations
        // ---- v2.5 QOL features (deep-research round 3: gripes catalog + 51 scripts) ----
        INPUT_AUTOGROW: true,          // composer auto-grow instead of 2-line scrollbox
        DRAFT_GUARD: true,             // autosave unsent input per-URL, restore on focus
        SCROLL_GUARD: true,            // suppress auto-scroll hijack while scrolled up
        JUMP_BOTTOM: true,             // floating "jump to bottom" pill when scrolled up
        ENTER_SEND: true,              // Enter sends (false => Ctrl+Enter sends, Enter = newline)
        INPUT_FOCUS: false,            // v2.6.6: OFF by default — stealing focus after every
                                       // response proved too opinionated for a shipped default
        PROMPT_HISTORY: true,          // recall previous prompts in chat (up-arrow in empty composer)
        NICE_SCROLL: true,            // scroll-snap/overlay de-hijack + End key jump
        // ---- v2.6 QOL (deep-research round 4) ----
        SOUND_ON_COMPLETE: false,      // beep when a response finishes
        STREAMING_GUARD: true,        // warn (not export) while a reply is still streaming
        CLAUDE_QUOTA_BAR: false,      // 5h/weekly usage bar under composer (claude.ai)
        DEEPSEEK_TOKEN_USAGE: false,  // real accumulated token usage (DeepSeek)
        // ---- Export & backup ----
        ZIP_DEFLATE: true,
        EXTRACT_CODE_FILES: false,
        CHUNK_MAX_TOKENS: 0,          // 0 = disabled (single file)
        CITATION_STYLE: 'inline',     // 'inline' | 'footnotes' | 'endnotes' | 'named' | 'none'
        FS_AUTO_BACKUP: false,
        FS_AUTO_BACKUP_MINS: 10,
        // ---- Resilience & safety ----
        AUTO_RETRY: false,
        AUTO_RETRY_COOLDOWN_MS: 15000,
        AUTO_RETRY_MAX: 5,
        SSE_ANTI_RECALL: true,
        GLOBAL_STREAM_BUFFER: true,
        PII_REDACT_WARN: false,
        // ---- Reading, rendering & UX ----
        COPY_AS_LATEX: true,
        TABLE_COPY_BAR: true,
        RTL_AUTO_FIX: true,
        LIVE_OUTLINE: false,
        LIVE_TELEMETRY: true,
        DESKTOP_NOTIFY: false,
        TAB_BADGE: true,
        OLED_THEME: false,
        TEMP_CHAT_DEFAULT: false,
        CHATGPT_COST_ESTIMATE: false,
        PPLX_QUOTA_BAR: false,
        GLOBAL_CTX_LIMIT: 128000,
        GLOBAL_CTX_BAR: false,
        INLINE_PREVIEW: true,
        // ---- Organization & prompts ----
        SLASH_PROMPTS: true,
        CAPTURE_TTS_AUDIO: true
    };

    const STORAGE_KEY = 'powerllm_config_v2';

    let CONFIG = JSON.parse(JSON.stringify(DEFAULT_CONFIG));

    // Values injected by userscript managers come from trusted script storage only.
    function loadSettings() {
        try {
            const saved = typeof GM_getValue === 'function' ? GM_getValue(STORAGE_KEY, null) : null;
            if (saved) {
                const parsed = JSON.parse(saved);
                CONFIG = Object.assign({}, DEFAULT_CONFIG, parsed);
                if (!Array.isArray(CONFIG.RANGE_IDS)) CONFIG.RANGE_IDS = [];
                CONFIG.RANGE_IDS = [...new Set(CONFIG.RANGE_IDS.map(Number).filter(n => Number.isFinite(n) && n >= 1))].sort((a, b) => a - b);
                if (CONFIG.RANGE_MODE === 'specific' && CONFIG.RANGE_IDS.length === 0) CONFIG.RANGE_MODE = 'all';
                // v2.7.2: per-site FAB positions — tolerate old saves without the map
                if (!CONFIG.FAB_POS_SITES || typeof CONFIG.FAB_POS_SITES !== 'object' || Array.isArray(CONFIG.FAB_POS_SITES)) {
                    CONFIG.FAB_POS_SITES = {};
                }
                // v2.2: migrate the old default corner (bottom-right) to the right-edge dock once.
                if (!CONFIG.BUTTON_CORNER_MIGRATED) {
                    if (CONFIG.BUTTON_CORNER === 'bottom-right') CONFIG.BUTTON_CORNER = 'middle-right';
                    CONFIG.BUTTON_CORNER_MIGRATED = true;
                    saveSettings();
                }
                // v2.6.6: "refocus input after response" shipped ON and proved too
                // aggressive — one-time reset to the new (off) default so it stops
                // surprising existing users. Re-enabling it once makes the choice
                // persist like any other setting.
                if (!CONFIG.QOL_DEFAULTS_MIGRATED_V266) {
                    CONFIG.INPUT_FOCUS = false;
                    CONFIG.QOL_DEFAULTS_MIGRATED_V266 = true;
                    saveSettings();
                }
                log('Settings loaded from storage.', 'success');
            }
        } catch (e) {
            log(`Failed to load settings: ${e.message}`, 'error');
        }
    }

    function saveSettings() {
        try {
            if (typeof GM_setValue === 'function') {
                GM_setValue(STORAGE_KEY, JSON.stringify(CONFIG));
            }
        } catch (e) {
            log(`Failed to save settings: ${e.message}`, 'error');
        }
    }

    function log(msg, type = 'info') {
        const color = type === 'success' ? '#34a853' : type === 'error' ? '#ea4335' : type === 'warn' ? '#fbbc04' : '#e8eaed';
        const out = typeof console !== 'undefined' ? console : null;
        if (out && out.log) out.log(`%c[PowerLLM] ${msg}`, `color: ${color}; font-weight: bold;`);
    }

    //================================================================================
    // TRUSTED TYPES HELPER (v2.6.5) — TT-safe SVG/markup injection
    //================================================================================
    // Sites like aistudio.google.com enforce `require-trusted-types-for 'script'`
    // with a strict `trusted-types` allowlist. Every `el.innerHTML = '<svg…>'`
    // then throws "This document requires 'TrustedHTML' assignment" (the floating
    // button icon went blank), and `document.write()` in the PDF print window
    // fails the same way (an about:blank window inherits the opener's CSP).
    // Strategy, in order:
    //   1. Create a permissive policy when the site allows creating one — the
    //      legacy innerHTML/document.write paths then work as before.
    //   2. Otherwise parse the markup with DOMParser — NOT covered by Trusted
    //      Types — and move the parsed nodes over. Pure icon SVGs (like the
    //      floating button glyph) render directly, no console error.
    //   3. Plain innerHTML only as a last resort for engines without the API.
    const TT = {
        policy: null,
        init() {
            try {
                if (typeof trustedTypes !== 'undefined' && trustedTypes.createPolicy) {
                    this.policy = trustedTypes.createPolicy('powerllm-html', { createHTML: (s) => s });
                }
            } catch (e) { this.policy = null; } // strict allowlist — DOMParser path handles it
        },
        // TT-safe `el.innerHTML = markup`. Returns el.
        setHTML(el, markup) {
            if (!el || typeof markup !== 'string') return el;
            if (this.policy) {
                try { el.innerHTML = this.policy.createHTML(markup); return el; } catch (e) { /* fall through */ }
            }
            try {
                const doc = new DOMParser().parseFromString(markup, 'text/html');
                el.replaceChildren(...doc.body.childNodes);
                return el;
            } catch (e) {
                try { el.innerHTML = markup; } catch (e2) {}
                return el;
            }
        },
        // TT-safe `w.document.write(html)` for the PDF print window. Returns
        // true when the document was successfully filled.
        writeDocument(w, html) {
            if (this.policy) {
                try {
                    w.document.open();
                    w.document.write(this.policy.createHTML(html));
                    w.document.close();
                    return true;
                } catch (e) { /* fall through */ }
            }
            try {
                // DOMParser is exempt from Trusted Types: build the whole export
                // document there, then adopt it into the print window. appendChild
                // auto-adopts nodes across documents; the doctype must come first.
                const doc = new DOMParser().parseFromString(html, 'text/html');
                while (w.document.firstChild) w.document.removeChild(w.document.firstChild);
                if (doc.doctype) {
                    w.document.appendChild(w.document.implementation.createDocumentType(doc.doctype.name, doc.doctype.publicId, doc.doctype.systemId));
                }
                w.document.appendChild(doc.documentElement);
                return true;
            } catch (e) { return false; }
        }
    };
    TT.init();

    //================================================================================
    // GENERIC UTILITIES
    //================================================================================

    function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

    function debounce(func, wait) {
        let timeout;
        return function(...args) {
            if (typeof clearTimeout === 'function' && timeout) clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    function formatSize(numChars) {
        if (numChars < 1024) return `${numChars} chars`;
        if (numChars < 1024 * 1024) return `${(numChars / 1024).toFixed(1)} KB`;
        return `${(numChars / (1024 * 1024)).toFixed(2)} MB`;
    }

    function safeFilename(title, extension) {
        const cleaned = String(title || '')
            .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_')
            .replace(/\s+/g, '_')
            .replace(/_+/g, '_')
            .replace(/^_+|_+$/g, '')
            .substring(0, 100);
        return `${cleaned || 'PowerLLM_Export'}.${extension}`;
    }

    // RevivalStack-style filename template with placeholders.
    function buildFilenameFromTemplate(conv) {
        let tpl = CONFIG.FILENAME_TEMPLATE || '{title}_{date}';
        const tags = extractTitleTags(conv.title)
            .map(t => t.replace(/^#/, ''))
            .filter(t => !/^\d{6,}$/.test(t));
        const map = {
            '{platform}': PLATFORM.label.replace(/[^A-Za-z0-9]/g, ''),
            '{title}': (conv.title || 'chat').trim(),
            '{date}': new Date().toISOString().slice(0, 10),
            '{timestamp}': new Date().toISOString().replace(/[:T]/g, '-').substring(0, 16),
            '{timestamplocal}': new Date().toLocaleString().replace(/[\/:,\s]+/g, '-'),
            '{timestampLocal}': new Date().toLocaleString().replace(/[\/:,\s]+/g, '-'),
            '{tag}': tags[0] || '',
            '{tags}': tags.join('_')
        };
        // {tag1}..{tag9}
        for (let i = 1; i <= 9; i++) map[`{tag${i}}`] = tags[i - 1] || '';
        let name = tpl;
        for (const [k, v] of Object.entries(map)) name = name.split(k).join(v);
        return name;
    }

    // Auto-extract hashtags from chat titles, ignoring date-style numeric tags (RevivalStack).
    function extractTitleTags(title) {
        const t = String(title || '');
        const out = [];
        const re = /#[^\s#]+/g;
        let m;
        while ((m = re.exec(t)) !== null) out.push(m[0]);
        return out;
    }

    function triggerDownload(content, filename, mimeType = 'text/markdown;charset=utf-8') {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 30000);
    }

    function copyTextToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise((resolve, reject) => {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy') ? resolve() : reject(new Error('execCommand copy failed'));
            } catch (e) {
                reject(e);
            } finally {
                document.body.removeChild(textarea);
            }
        });
    }

    // Optimizer UI script: strip emojis while never touching code spans/blocks.
    function stripEmojisSafe(text) {
        if (!text) return text;
        const regex = /(```[\s\S]*?```|`[\s\S]*?`)|([\p{Emoji_Presentation}\p{Extended_Pictographic}])/gu;
        return text.replace(regex, (match, codeBlock, emoji) => {
            if (codeBlock) return codeBlock;
            if (emoji) return '';
            return match;
        });
    }

    // Token estimate for the HUD / telemetry strip (Lanforia-style heuristic,
    // v2.6.6 script-aware). The old `words * 1.3` silently assumed English:
    // it undercounted everything else by ~2x (e.g. ~880 tokens for a 4.2 KB
    // Arabic chat that really is ~1900). BPE tokenizers cost roughly the same
    // per CHARACTER within a script, so count characters by script class:
    //   CJK (Han/kana/hangul)      ~0.9 tokens/char (many 1-char tokens)
    //   Arabic                     ~0.45 tokens/char (~2.5 tokens/word)
    //   Cyrillic and other complex scripts ~0.45 tokens/char
    //   Latin text, digits, code   ~0.28 tokens/non-whitespace-char (~4/word)
    // Whitespace is free. Result: English stays accurate, Arabic/CJK/code
    // land in the right ballpark instead of half or double the truth.
    function estimateTokens(text) {
        if (!text) return 0;
        const s = String(text);
        let cjk = 0, arabic = 0, otherComplex = 0, rest = 0;
        for (let i = 0; i < s.length; i++) {
            const c = s.charCodeAt(i);
            if (c === 0x20 || (c >= 0x09 && c <= 0x0d)) continue;      // whitespace: free
            if ((c >= 0x3400 && c <= 0x9fff) || (c >= 0x3040 && c <= 0x30ff) || (c >= 0xac00 && c <= 0xd7af)) cjk++;
            else if ((c >= 0x600 && c <= 0x6ff) || (c >= 0x750 && c <= 0x77f)) arabic++;   // Arabic + supplements
            else if ((c >= 0x400 && c <= 0x4ff) || (c >= 0x900 && c <= 0x97f) || (c >= 0xe00 && c <= 0xe7f) || (c >= 0x3000 && c <= 0x303f)) otherComplex++; // Cyrillic, Devanagari, Thai, CJK punct
            else rest++;
        }
        return Math.round(cjk * 0.9 + arabic * 0.45 + otherComplex * 0.45 + rest * 0.28);
    }

    //================================================================================
    // NORMALIZED CONVERSATION MODEL
    //================================================================================
    // Every engine (AI Studio XHR / DOM, generic site adapters, Watch Mode, v2 API
    // engines, NotebookLM artifacts) produces this shape, and every format builder
    // consumes it:
    //
    // conv = {
    //   title, platform, url, date, systemPrompt,
    //   source: 'xhr' | 'dom' | 'watch' | 'api' | 'idb',
    //   messages: [{
    //     index,            // 1-based original conversation index
    //     role: 'user' | 'model',
    //     kind: 'user' | 'response' | 'thinking' | 'code' | 'code_result',
    //     text,             // main content (markdown)
    //     thinking,         // reasoning content
    //     code, codeResult, // code execution blocks
    //     images: [{ kind: 'data'|'url', src }],
    //     timestamp, model
    //   }],
    //   artifacts: [          // v2: NotebookLM Studio outputs & similar side products
    //     { kind: 'notes'|'slides'|'audio_overview'|'mindmap'|'report'|'source_list',
    //       title, text, data, mime, url }
    //   ]
    // }
    //================================================================================

    function emptyConversation() {
        return {
            title: '',
            platform: PLATFORM.label,
            url: PAGE_URL,
            date: new Date().toISOString(),
            systemPrompt: '',
            source: 'dom',
            messages: [],
            artifacts: []
        };
    }

    //================================================================================
    // MESSAGE RANGE SELECTION (from the AI Studio base script v4.0/v4.1)
    //================================================================================

    function prepareMessageList(allMessages) {
        const total = allMessages.length;

        if (total === 0) {
            return { list: [], from: 1, to: 0, total: 0, outOfBounds: false, indexMap: [], ids: [] };
        }

        if (CONFIG.RANGE_MODE === 'specific') {
            const ids = [...new Set(CONFIG.RANGE_IDS.map(Number).filter(n => Number.isFinite(n) && n >= 1 && n <= total))].sort((a, b) => a - b);
            const list = ids.map(n => allMessages[n - 1]);
            return {
                list,
                from: ids.length ? ids[0] : 1,
                to: ids.length ? ids[ids.length - 1] : 0,
                total,
                outOfBounds: false,
                indexMap: ids,
                ids
            };
        }

        if (CONFIG.RANGE_MODE !== 'custom') {
            const indexMap = Array.from({ length: total }, (_, i) => i + 1);
            return { list: allMessages, from: 1, to: total, total, outOfBounds: false, indexMap, ids: [] };
        }

        let start = parseInt(CONFIG.RANGE_START, 10);
        if (!Number.isFinite(start) || start < 1) start = 1;

        let end = parseInt(CONFIG.RANGE_END, 10);
        if (!Number.isFinite(end) || end < 1) end = total;
        end = Math.min(end, total);

        if (start > total) {
            return { list: [], from: start, to: end, total, outOfBounds: true, indexMap: [], ids: [] };
        }
        if (end < start) end = start;

        const indexMap = Array.from({ length: end - start + 1 }, (_, i) => start + i);
        return { list: allMessages.slice(start - 1, end), from: start, to: end, total, outOfBounds: false, indexMap, ids: [] };
    }

    function compressIndices(ids) {
        if (!ids || ids.length === 0) return 'none';
        const sorted = [...ids].sort((a, b) => a - b);
        const parts = [];
        let start = sorted[0];
        let prev = sorted[0];
        for (let i = 1; i <= sorted.length; i++) {
            if (sorted[i] === prev + 1) { prev = sorted[i]; continue; }
            parts.push(start === prev ? `${start}` : `${start}-${prev}`);
            start = prev = sorted[i];
        }
        return parts.join(', ');
    }

    function formatRangeNote(meta) {
        if (CONFIG.RANGE_MODE === 'custom') {
            return `> Exported range: messages ${meta.from}-${meta.to} of ${meta.total}\n\n`;
        }
        if (CONFIG.RANGE_MODE === 'specific') {
            return `> Exported messages: ${compressIndices(meta.ids)} of ${meta.total}\n\n`;
        }
        return '';
    }

    function firstSentencePreview(text, limit = 84) {
        const t = String(text || '').replace(/\s+/g, ' ').trim();
        if (!t) return '';
        const m = t.slice(0, limit).match(/^[^.!?。！？]*[.!?。！？]/);
        let s = m ? m[0].trim() : t;
        if (s.length > limit) {
            s = t.slice(0, limit - 1).replace(/\s+\S*$/, '').trim();
        }
        return s.length < t.length ? `${s}…` : s;
    }

    //================================================================================
    // IMAGE EMBEDDING ENGINE (v4.0 base script + image-embed exporter)
    //================================================================================

    const MAX_EMBED_IMAGE_BYTES = 15 * 1024 * 1024;
    const MAX_IMAGES_PER_TURN = 20;

    function blobToDataUrl(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(new Error('FileReader error'));
            reader.readAsDataURL(blob);
        });
    }

    // Cross-origin image fetch via GM_xmlhttpRequest (bypasses CORS).
    function fetchViaGM(url) {
        return new Promise((resolve, reject) => {
            if (typeof GM_xmlhttpRequest !== 'function') {
                reject(new Error('GM_xmlhttpRequest unavailable'));
                return;
            }
            GM_xmlhttpRequest({
                method: 'GET',
                url,
                responseType: 'blob',
                timeout: 20000,
                onload: (res) => (res.status === 200 && res.response)
                    ? resolve(res.response)
                    : reject(new Error(`HTTP ${res.status}`)),
                onerror: () => reject(new Error('network error')),
                ontimeout: () => reject(new Error('timeout'))
            });
        });
    }

    async function imageToDataUrl(url) {
        if (!url || /^(data:)/i.test(url)) return null;

        const convert = async (fetcher) => {
            const blob = await fetcher();
            if (!blob || !(blob.type || '').startsWith('image/')) {
                throw new Error('response is not an image');
            }
            if (blob.size > MAX_EMBED_IMAGE_BYTES) {
                throw new Error(`image too large (${(blob.size / (1024 * 1024)).toFixed(1)} MB)`);
            }
            return await blobToDataUrl(blob);
        };

        try {
            return await convert(async () => {
                const res = await fetch(url, { mode: 'cors', credentials: 'omit' });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return await res.blob();
            });
        } catch (e) {
            try {
                return await convert(() => fetchViaGM(url));
            } catch (e2) {
                log(`Image embed failed for "${url.substring(0, 80)}": ${e2.message}. Keeping link.`, 'warn');
                return null;
            }
        }
    }

    // image-embed exporter style: collect data URLs and append them at the end of
    // the markdown, with a note for code-capable AIs at the top.
    function appendImageAppendix(md, appendixImages) {
        if (!CONFIG.IMAGE_EMBED || !appendixImages || appendixImages.length === 0) return md;
        let out = md;
        out += `\n\n---\n\n## Embedded Images\n\n`;
        out += `> Note for AI tools: the images below are base64 data URLs referenced in the conversation.\n`;
        for (const entry of appendixImages) {
            out += `\n**${entry.label}** (${entry.hint || 'inline'})\n\n`;
            out += `![${entry.label}](${entry.src})\n\n`;
        }
        return out;
    }

    //================================================================================
    // FORMAT BUILDERS — consume the normalized conversation model
    //================================================================================

    // Collates thinking-only / code-only messages into the following response turn
    // (same buffering the MD builder does inline) so TXT/HTML/CSV see complete turns.
    function collateTurns(messages) {
        const turns = [];
        let pendingThinking = [];
        let pendingCode = [];

        for (const msg of messages) {
            if (msg.kind === 'thinking') {
                if (CONFIG.INCLUDE_THINKING && msg.thinking) pendingThinking.push(msg.thinking);
                continue;
            }
            if (msg.kind === 'code' || msg.kind === 'code_result') {
                if (CONFIG.INCLUDE_CODE_EXECUTION) {
                    if (msg.code) pendingCode.push({ type: 'code', content: msg.code });
                    if (msg.codeResult) pendingCode.push({ type: 'result', content: msg.codeResult });
                }
                continue;
            }

            if (msg.role === 'user') {
                pendingThinking = [];
                pendingCode = [];
                turns.push({ ...msg, thinking: msg.thinking || '' });
                continue;
            }

            // model response turn: attach buffered thinking/code
            const merged = { ...msg };
            if (pendingThinking.length > 0 && CONFIG.INCLUDE_THINKING) {
                merged.thinking = [pendingThinking.join('\n\n'), merged.thinking || ''].filter(Boolean).join('\n\n');
            }
            if (pendingCode.length > 0 && CONFIG.INCLUDE_CODE_EXECUTION) {
                const code = pendingCode.filter(b => b.type === 'code').map(b => b.content).join('\n\n');
                const result = pendingCode.filter(b => b.type === 'result').map(b => b.content).join('\n\n');
                merged.code = [code, merged.code || ''].filter(Boolean).join('\n\n');
                merged.codeResult = [result, merged.codeResult || ''].filter(Boolean).join('\n\n');
            }
            pendingThinking = [];
            pendingCode = [];
            turns.push(merged);
        }

        // trailing code-only tail gets its own synthetic turn
        if (pendingCode.length > 0 && CONFIG.INCLUDE_CODE_EXECUTION && CONFIG.INCLUDE_MODEL) {
            turns.push({
                index: turns.length ? turns[turns.length - 1].index : 1,
                role: 'model',
                kind: 'response',
                text: '',
                thinking: '',
                code: pendingCode.filter(b => b.type === 'code').map(b => b.content).join('\n\n'),
                codeResult: pendingCode.filter(b => b.type === 'result').map(b => b.content).join('\n\n'),
                images: []
            });
        }

        return turns;
    }

    const ROLE_ICON_USER = () => (CONFIG.ROLE_EMOJI && !CONFIG.STRIP_EMOJI ? '👤 ' : '');
    const ROLE_ICON_MODEL = () => (CONFIG.ROLE_EMOJI && !CONFIG.STRIP_EMOJI ? '🤖 ' : '');

    function roleLabel(role) {
        return role === 'user' ? 'User' : PLATFORM.id === 'aistudio' ? 'Model' : 'Assistant';
    }

    function formatMessageHeader(role, originalIndex) {
        const icon = role === 'user' ? ROLE_ICON_USER() : ROLE_ICON_MODEL();
        const num = CONFIG.TURN_NUMBERS ? ` \`[#${originalIndex}]\`` : '';
        return `### ${icon}**${roleLabel(role)}**${num}`;
    }

    function formatThinkingBlock(thinkingContent) {
        const cleanedContent = String(thinkingContent || '')
            .replace(/(\n\s*)+$/g, '')
            .replace(/\n{3,}/g, '\n\n');
        const quoted = cleanedContent.replace(/\n/g, '\n> ');

        if (CONFIG.COLLAPSIBLE_THINKING) {
            return `<details>\n<summary><strong>Thinking</strong></summary>\n\n> ${quoted}\n\n</details>\n\n`;
        }
        return `> **Thinking:**\n>\n> ${quoted}\n\n`;
    }

    function formatCodeExecutionBlocks(codeBlocks) {
        let output = '';

        for (const block of codeBlocks) {
            if (block.type === 'code') {
                const codeContent = `\`\`\`python\n${block.content}\n\`\`\``;
                if (CONFIG.COLLAPSIBLE_CODE_EXECUTION) {
                    output += `<details>\n<summary><strong>Executable Code</strong></summary>\n\n${codeContent}\n\n</details>\n\n`;
                } else {
                    output += `**Executable Code:**\n\n${codeContent}\n\n`;
                }
            } else if (block.type === 'result') {
                const resultContent = `\`\`\`\n${block.content}\n\`\`\``;
                if (CONFIG.COLLAPSIBLE_CODE_RESULT) {
                    output += `<details>\n<summary><strong>Code Execution Result</strong></summary>\n\n${resultContent}\n\n</details>\n\n`;
                } else {
                    output += `**Code Execution Result:**\n\n${resultContent}\n\n`;
                }
            }
        }

        return output;
    }

    async function renderImagesMarkdown(refs, startIndex) {
        const lines = await Promise.all(refs.map(async (ref, i) => {
            let src = ref.src;
            if (ref.kind === 'url' && CONFIG.IMAGE_EMBED) {
                const dataUrl = await imageToDataUrl(ref.src);
                if (dataUrl) src = dataUrl;
            }
            return `![Image ${startIndex + i}](${src})`;
        }));
        return lines.join('\n\n') + '\n\n';
    }

    // ---- YAML front matter + TOC (RevivalStack style) -------------------------------

    function buildFrontMatter(conv, meta) {
        if (!CONFIG.YAML_FRONTMATTER) return '';
        const lines = ['---'];
        lines.push(`title: "${String(conv.title || '').replace(/"/g, "'").replace(/\n/g, ' ')}"`);
        lines.push(`platform: ${PLATFORM.label}`);
        // v2.3: real tags — hashtags from the chat title, plus platform id and
        // message-count context so the list is never uselessly empty.
        const hashTags = extractTitleTags(conv.title).map(t => t.replace(/^#/, '')).filter(t => !/^\d{6,}$/.test(t));
        const autoTags = [PLATFORM.id, `${meta.list.length}-messages`];
        const allTags = [...hashTags, ...autoTags.filter(t => !hashTags.includes(t))];
        lines.push(`tags: [${allTags.join(', ')}]`);
        // v2.3: the account owner (from the platform's auth/user API), not the tool
        const author = (conv.author && String(conv.author).trim()) || 'unknown';
        lines.push(`author: "${String(author).replace(/"/g, "'")}"`);
        lines.push(`message_count: ${meta.list.length}`);
        lines.push(`exporter_version: "${SCRIPT_VERSION}"`);
        lines.push(`date: ${new Date().toISOString().slice(0, 10)}`);
        if (CONFIG.TIMESTAMP) lines.push(`exported_at: ${new Date().toISOString()}`);
        if (conv.url) lines.push(`source_url: ${conv.url}`);
        lines.push('---\n\n');
        return lines.join('\n');
    }

    function buildTOC(conv, meta) {
        if (!CONFIG.TOC) return '';
        const items = [];
        let q = 0;
        for (const msg of meta.list) {
            if (msg.role === 'user' && CONFIG.INCLUDE_USER) {
                q++;
                const anchor = `user-${msg.index}`;
                items.push(`${'  '.repeat(0)}- [Q${q}: ${firstSentencePreview(msg.text || '[image]', 40)}](#${anchor})`);
            }
        }
        if (items.length === 0) return '';
        return `## Table of Contents\n\n${items.join('\n')}\n\n---\n\n`;
    }

    function backToTopLink() {
        return CONFIG.BACK_TO_TOP ? `\n\n[⬆ Back to top](#powerllm-top)` : '';
    }

    //================================================================================
    // MARKDOWN BUILDER
    //================================================================================

    // v2: render NotebookLM-style artifacts into the markdown export.
    function renderArtifactsMarkdown(conv) {
        if (!CONFIG.NBLM_ARTIFACTS || !conv.artifacts || conv.artifacts.length === 0) return '';
        let out = `\n\n---\n\n## Artifacts & Studio Outputs\n\n`;
        for (const a of conv.artifacts) {
            const label = ARTIFACT_LABELS[a.kind] || 'Artifact';
            out += `### ${label}: ${a.title || 'untitled'}\n\n`;
            if (a.kind === 'audio_overview' && a.url) {
                out += `Audio overview (${a.duration || 'unknown duration'}): [listen / download](${a.url})\n\n`;
            }
            if (a.text) {
                if (a.kind === 'slides') {
                    out += a.text.split(/\n(?=##?\s|\*\*Slide\b)/).map(s => s.trim()).filter(Boolean).map(s => `**Slide:**\n\n${s}`).join('\n\n') + '\n\n';
                } else {
                    out += `${a.text}\n\n`;
                }
            }
            if (a.url && a.kind !== 'audio_overview') out += `Source: [${a.title || 'link'}](${a.url})\n\n`;
        }
        return out;
    }

    const ARTIFACT_LABELS = {
        notes: '📝 Notes',
        slides: '📊 Slides',
        audio_overview: '🔊 Audio Overview',
        mindmap: '🗺 Mind Map',
        report: '📄 Report',
        source_list: '📚 Sources'
    };

    async function generateMarkdown(conv, meta) {
        let md = '';
        md += buildFrontMatter(conv, meta);   // YAML front matter MUST be the very first block
        md += `<a id="powerllm-top"></a>\n\n`;
        md += `# ${conv.title || 'AI Conversation'}\n\n`;

        if (CONFIG.INCLUDE_SYSTEM_PROMPT && conv.systemPrompt) {
            md += `<details>\n<summary><strong>System Instructions</strong></summary>\n\n${conv.systemPrompt}\n\n</details>\n\n`;
        }

        md += formatRangeNote(meta);
        md += buildTOC(conv, meta);

        // image-embed exporter note when images get appended at the end
        let appendixImages = [];
        const usesAppendix = CONFIG.IMAGE_EMBED && CONFIG.INCLUDE_IMAGES;
        if (usesAppendix) {
            md += `> **Images:** ${countImages(conv, meta)} image(s) in this conversation; references appear inline.\n\n`;
        }

        let imageCounter = 0;
        let pendingThinking = [];
        let pendingCode = [];

        for (const msg of meta.list) {
            if (msg.kind === 'thinking') {
                if (CONFIG.INCLUDE_THINKING && msg.thinking) pendingThinking.push(msg.thinking);
                continue;
            }
            if (msg.kind === 'code' || msg.kind === 'code_result') {
                if (CONFIG.INCLUDE_CODE_EXECUTION) {
                    if (msg.code) pendingCode.push({ type: 'code', content: msg.code });
                    if (msg.codeResult) pendingCode.push({ type: 'result', content: msg.codeResult });
                }
                continue;
            }

            if (msg.role === 'user') {
                if (!CONFIG.INCLUDE_USER) { pendingThinking = []; pendingCode = []; continue; }
                const images = (CONFIG.INCLUDE_IMAGES && msg.images) ? msg.images : [];
                if (!msg.text && images.length === 0) continue;
                md += `<a id="user-${msg.index}"></a>\n\n${formatMessageHeader('user', msg.index)}\n\n`;
                if (CONFIG.TIMESTAMP && msg.timestamp) md += `*${msg.timestamp}*\n\n`;
                if (msg.text) md += `${msg.text}\n\n`;
                if (images.length > 0) {
                    const rendered = await renderImagesForMessage(images, imageCounter + 1, appendixImages, `Image in message #${msg.index}`);
                    md += rendered.md;
                    imageCounter += images.length;
                }
                md += `---\n\n`;
                pendingThinking = [];
                pendingCode = [];
            } else {
                if (!CONFIG.INCLUDE_MODEL) { pendingThinking = []; pendingCode = []; continue; }
                const images = (CONFIG.INCLUDE_IMAGES && msg.images) ? msg.images : [];
                if (!msg.text && !msg.thinking && !msg.code && !msg.codeResult && images.length === 0 && pendingThinking.length === 0 && pendingCode.length === 0) continue;

                md += `${formatMessageHeader('model', msg.index)}\n\n`;
                if (CONFIG.TIMESTAMP && msg.timestamp) md += `*${msg.timestamp}*\n\n`;

                if (CONFIG.INCLUDE_THINKING && pendingThinking.length > 0) {
                    md += formatThinkingBlock(pendingThinking.join('\n\n'));
                    pendingThinking = [];
                }
                if (CONFIG.INCLUDE_THINKING && msg.thinking) {
                    md += formatThinkingBlock(msg.thinking);
                }
                if (CONFIG.INCLUDE_CODE_EXECUTION && pendingCode.length > 0) {
                    md += formatCodeExecutionBlocks(pendingCode);
                    pendingCode = [];
                }
                if (msg.code && CONFIG.INCLUDE_CODE_EXECUTION) md += formatCodeExecutionBlocks([{ type: 'code', content: msg.code }]);
                if (msg.codeResult && CONFIG.INCLUDE_CODE_EXECUTION) md += formatCodeExecutionBlocks([{ type: 'result', content: msg.codeResult }]);

                if (msg.text) md += `${msg.text}\n\n`;
                if (images.length > 0) {
                    const rendered = await renderImagesForMessage(images, imageCounter + 1, appendixImages, `Image in message #${msg.index}`);
                    md += rendered.md;
                    imageCounter += images.length;
                }
                md += `${backToTopLink()}\n\n`;
                md += `---\n\n`;
            }
        }

        if (CONFIG.INCLUDE_CODE_EXECUTION && pendingCode.length > 0 && CONFIG.INCLUDE_MODEL) {
            md += `${formatMessageHeader('model', meta.to)}\n\n`;
            md += formatCodeExecutionBlocks(pendingCode);
            md += `---\n\n`;
        }

        if (CONFIG.STRIP_EMOJI) md = stripEmojisSafe(md);

        md += renderArtifactsMarkdown(conv);

        if (appendixImages.length > 0) {
            md += `\n\n---\n\n## Embedded Images (base64)\n\n`;
            for (let i = 0; i < appendixImages.length; i++) {
                md += `**${appendixImages[i].label}:**\n\n`;
                md += `![${appendixImages[i].label}](${appendixImages[i].src})\n\n`;
            }
            md += `\n> AI hint: ${appendixImages.length} images embedded above as base64; use code to decode if your viewer does not render data URLs.\n`;
        }

        if (typeof CitationFormatter !== 'undefined' && CONFIG.CITATION_STYLE && CONFIG.CITATION_STYLE !== 'inline') {
            md = CitationFormatter.format(md, CONFIG.CITATION_STYLE);
        }
        return md;
    }

    function countImages(conv, meta) {
        let n = 0;
        for (const msg of meta.list) n += (msg.images ? msg.images.length : 0);
        return n;
    }

    // Renders images either inline (default) or appended at the end
    // (image-embed exporter style when IMAGE_APPEND_AT_END is set).
    async function renderImagesForMessage(refs, startIndex, appendixImages, labelPrefix) {
        let out = '';
        for (let i = 0; i < refs.length; i++) {
            const ref = refs[i];
            let src = ref.src;
            if (ref.kind === 'url' && CONFIG.IMAGE_EMBED) {
                const dataUrl = await imageToDataUrl(ref.src);
                if (dataUrl) src = dataUrl;
            }
            if (CONFIG.IMAGE_APPEND_AT_END && ref.kind === 'url') {
                appendixImages.push({ label: `${labelPrefix} #${startIndex + i}`, src });
                out += `![${labelPrefix} #${startIndex + i}](#image-${startIndex + i})\n\n`;
            } else {
                out += `![Image ${startIndex + i}](${src})\n\n`;
            }
        }
        return { md: out };
    }

    //================================================================================
    // JSON BUILDER (base script + Optimizer UI style)
    //================================================================================

    function generateJSON(conv, meta) {
        const out = {
            title: conv.title,
            platform: conv.platform || PLATFORM.label,
            url: conv.url,
            date: new Date().toISOString(),
            source: conv.source,
            systemPrompt: conv.systemPrompt || undefined,
            range: { mode: CONFIG.RANGE_MODE, from: meta.from, to: meta.to, total: meta.total, ids: meta.ids },
            messageCount: meta.list.length,
            exporter: `PowerLLM v${SCRIPT_VERSION}`,
            messages: meta.list.map(msg => {
                const record = {
                    index: msg.index,
                    role: msg.role,
                    kind: msg.kind
                };
                if (msg.text) record.text = msg.text;
                if (msg.thinking) record.thinking = msg.thinking;
                if (msg.code) record.code = msg.code;
                if (msg.codeResult) record.codeResult = msg.codeResult;
                if (CONFIG.INCLUDE_IMAGES && msg.images && msg.images.length > 0) {
                    record.images = msg.images.map(ref => ref.src);
                }
                if (msg.timestamp) record.timestamp = msg.timestamp;
                if (msg.model) record.model = msg.model;
                return record;
            })
        };
        if (CONFIG.NBLM_ARTIFACTS && conv.artifacts && conv.artifacts.length > 0) {
            out.artifacts = conv.artifacts.map(a => ({
                kind: a.kind,
                title: a.title,
                text: a.text || undefined,
                url: a.url || undefined,
                mime: a.mime || undefined,
                data: (a.kind === 'audio_overview' || a.mime) ? a.data : undefined
            }));
        }
        return JSON.stringify(out, null, 2);
    }

    //================================================================================
    // JSONL BUILDER (Finetune Exporter style — one JSON object per line)
    //================================================================================

    function generateJSONL(conv, meta) {
        const lines = meta.list
            .filter(m => (m.role === 'user' && CONFIG.INCLUDE_USER) || (m.role === 'model' && CONFIG.INCLUDE_MODEL))
            .map(m => JSON.stringify({
                index: m.index,
                role: m.role,
                kind: m.kind,
                text: m.text || '',
                thinking: (m.thinking && CONFIG.INCLUDE_THINKING) || undefined,
                code: m.code || undefined,
                codeResult: m.codeResult || undefined,
                images: (CONFIG.INCLUDE_IMAGES && m.images && m.images.length) ? m.images.map(i => i.src) : undefined,
                timestamp: m.timestamp || undefined
            }));
        if (lines.length === 0) return '';
        return lines.join('\n') + '\n';
    }

    //================================================================================
    // SHAREGPT BUILDER (Finetune Exporter style — {conversations:[{v:[{v,t}]}]})
    //================================================================================

    function generateShareGPT(conv, meta) {
        const turns = collateTurns(meta.list)
            .filter(m => (m.role === 'user' && CONFIG.INCLUDE_USER) || (m.role === 'model' && CONFIG.INCLUDE_MODEL));
        const doc = {
            conversations: [{
                title: conv.title || 'AI Conversation',
                url: conv.url,
                platform: conv.platform || PLATFORM.label,
                exported_at: new Date().toISOString(),
                messages: turns.map(m => ({
                    from: m.role === 'user' ? 'human' : 'gpt',
                    value: [m.thinking && CONFIG.INCLUDE_THINKING ? `# Thinking\n${m.thinking}` : '',
                            m.text || ''].filter(Boolean).join('\n\n')
                }))
            }]
        };
        return JSON.stringify(doc, null, 2);
    }

    //================================================================================
    // ALPACA BUILDER (Finetune Exporter style — instruction pairs)
    //================================================================================

    function generateAlpaca(conv, meta) {
        const turns = collateTurns(meta.list);
        const rows = [];
        for (let i = 0; i < turns.length; i++) {
            if (turns[i].role !== 'user') continue;
            const answer = [];
            for (let j = i + 1; j < turns.length; j++) {
                if (turns[j].role === 'user') break;
                if (!CONFIG.INCLUDE_MODEL) break;
                if (turns[j].thinking && CONFIG.INCLUDE_THINKING) answer.push(turns[j].thinking);
                if (turns[j].text) answer.push(turns[j].text);
                if (turns[j].code && CONFIG.INCLUDE_CODE_EXECUTION) answer.push('```\n' + turns[j].code + '\n```');
            }
            if (answer.length > 0) {
                rows.push({
                    instruction: turns[i].text || '',
                    input: '',
                    output: answer.join('\n\n')
                });
            }
        }
        return JSON.stringify(rows, null, 2);
    }

    //================================================================================
    // TXT BUILDER (AI Chat Markdown Exporter style)
    //================================================================================

    function generateTXT(conv, meta) {
        let out = '';
        if (CONFIG.YAML_FRONTMATTER && CONFIG.YAML_FRONTMATTER !== 'never') {
            out += `Title: ${conv.title}\n`;
            out += `Platform: ${PLATFORM.label}\n`;
            if (CONFIG.TIMESTAMP) out += `Exported: ${new Date().toISOString()}\n`;
            out += `Messages: ${meta.list.length} of ${meta.total}\n\n`;
            out += `${'='.repeat(60)}\n\n`;
        }
        for (const msg of collateTurns(meta.list)) {
            if (msg.role === 'user' && !CONFIG.INCLUDE_USER) continue;
            if (msg.role === 'model' && !CONFIG.INCLUDE_MODEL) continue;
            const label = `${msg.role === 'user' ? 'USER' : 'ASSISTANT'}${CONFIG.TURN_NUMBERS ? ` [#${msg.index}]` : ''}`;
            out += `${'─'.repeat(60)}\n${label}\n${'─'.repeat(60)}\n`;
            if (CONFIG.INCLUDE_THINKING && msg.thinking) {
                out += `[THINKING]\n${msg.thinking}\n\n`;
            }
            if (msg.text) out += `${msg.text}\n\n`;
        }
        out += `${'─'.repeat(60)}\n`;
        return out;
    }

    //================================================================================
    // CSV BUILDER (image-embed exporter set)
    //================================================================================

    function csvEscape(value) {
        const s = String(value == null ? '' : value);
        if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
        return s;
    }

    function generateCSV(conv, meta) {
        const header = ['index', 'role', 'kind', 'text', 'thinking', 'code', 'code_result', 'image_count', 'timestamp'];
        const rows = [header.join(',')];
        for (const msg of collateTurns(meta.list)) {
            rows.push([
                msg.index,
                msg.role,
                msg.kind,
                msg.text || '',
                (CONFIG.INCLUDE_THINKING && msg.thinking) || '',
                (CONFIG.INCLUDE_CODE_EXECUTION && msg.code) || '',
                (CONFIG.INCLUDE_CODE_EXECUTION && msg.codeResult) || '',
                (CONFIG.INCLUDE_IMAGES && msg.images) ? msg.images.length : 0,
                msg.timestamp || ''
            ].map(csvEscape).join(','));
        }
        return rows.join('\n');
    }

    //================================================================================
    // HTML BUILDER (image-embed exporter: images back in original positions)
    //================================================================================

    function htmlEscape(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Full zero-dependency Markdown -> HTML renderer for HTML & PDF exports
    function markdownToHtml(raw) {
        const src = String(raw || '').replace(/\r\n?/g, '\n');
        // 1) Extract fenced code blocks into placeholders so inner syntax is never altered
        const codeBlocks = [];
        const withPlaceholders = src.replace(/```([A-Za-z0-9_+#.-]*)[ \t]*\n([\s\S]*?)```/g, (_, lang, code) => {
            const idx = codeBlocks.length;
            const cls = lang ? ` class="language-${htmlEscape(lang)}"` : '';
            const label = lang ? `<div class="code-lang">${htmlEscape(lang)}</div>` : '';
            codeBlocks.push(`<div class="code-wrap">${label}<pre><code${cls}>${htmlEscape(code.replace(/\n$/, ''))}</code></pre></div>`);
            return `\n\n\u0000CODEBLOCK_${idx}\u0000\n\n`;
        });

        // 2) Safe inline formatter (protects inline code spans first)
        const inlineMd = (line) => {
            const inlineCodes = [];
            let s = String(line || '').replace(/`([^`\n]+)`/g, (_, c) => {
                const i = inlineCodes.length;
                inlineCodes.push(`<code>${htmlEscape(c)}</code>`);
                return `\u0000INLINECODE_${i}\u0000`;
            });
            s = htmlEscape(s);
            // Images ![alt](url) before links [text](url)
            s = s.replace(/!\[([^\]]*)\]\((https?:\/\/[^)\s]+|data:image\/[^)\s]+)\)/g, (_, alt, url) =>
                `<img src="${url}" alt="${alt}" loading="lazy">`
            );
            // Links [text](url)
            s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|#[^)\s]+)\)/g, (_, label, url) => {
                const isHash = url.startsWith('#');
                return `<a href="${url}"${isHash ? '' : ' target="_blank" rel="noopener noreferrer"'}>${label}</a>`;
            });
            // Bold, italic, strikethrough
            s = s.replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>');
            s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
            s = s.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
            s = s.replace(/(^|[\s(>])\*([^*\n]+)\*(?=[\s).,!?:;<]|$)/g, '$1<em>$2</em>');
            s = s.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
            // Restore inline code
            s = s.replace(/\u0000INLINECODE_(\d+)\u0000/g, (_, i) => inlineCodes[Number(i)] || '');
            return s;
        };

        const splitTableRow = (row) => {
            const trimmed = row.trim().replace(/^\|/, '').replace(/\|$/, '');
            return trimmed.split('|').map(c => c.trim());
        };
        const isTableSep = (line) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);

        // 3) Block-level parser
        const lines = withPlaceholders.split('\n');
        const out = [];
        let i = 0;
        while (i < lines.length) {
            const line = lines[i];
            const trimmed = line.trim();
            if (!trimmed) { i++; continue; }

            // Code block placeholder
            const cbMatch = trimmed.match(/^\u0000CODEBLOCK_(\d+)\u0000$/);
            if (cbMatch) {
                out.push(codeBlocks[Number(cbMatch[1])] || '');
                i++;
                continue;
            }

            // Horizontal rule
            if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
                out.push('<hr>');
                i++;
                continue;
            }

            // ATX Heading (# .. ######)
            const hMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
            if (hMatch) {
                const lvl = hMatch[1].length;
                out.push(`<h${lvl}>${inlineMd(hMatch[2])}</h${lvl}>`);
                i++;
                continue;
            }

            // Table (header line + separator line)
            if (line.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
                const headers = splitTableRow(line);
                i += 2;
                const rows = [];
                while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
                    rows.push(splitTableRow(lines[i]));
                    i++;
                }
                const thead = `<thead><tr>${headers.map(h => `<th>${inlineMd(h)}</th>`).join('')}</tr></thead>`;
                const tbody = rows.length
                    ? `<tbody>${rows.map(r => `<tr>${headers.map((_, ci) => `<td>${inlineMd(r[ci] || '')}</td>`).join('')}</tr>`).join('')}</tbody>`
                    : '';
                out.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
                continue;
            }

            // Blockquote
            if (/^>\s?/.test(trimmed)) {
                const bq = [];
                while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
                    bq.push(lines[i].trim().replace(/^>\s?/, ''));
                    i++;
                }
                out.push(`<blockquote>${markdownToHtml(bq.join('\n'))}</blockquote>`);
                continue;
            }

            // Unordered list
            if (/^[-*+]\s+/.test(trimmed)) {
                const items = [];
                while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
                    items.push(`<li>${inlineMd(lines[i].replace(/^\s*[-*+]\s+/, ''))}</li>`);
                    i++;
                }
                out.push(`<ul>${items.join('')}</ul>`);
                continue;
            }

            // Ordered list
            if (/^\d+\.\s+/.test(trimmed)) {
                const items = [];
                while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
                    items.push(`<li>${inlineMd(lines[i].replace(/^\s*\d+\.\s+/, ''))}</li>`);
                    i++;
                }
                out.push(`<ol>${items.join('')}</ol>`);
                continue;
            }

            // Paragraph (collect consecutive non-block lines)
            const para = [];
            while (
                i < lines.length &&
                lines[i].trim() &&
                !/^\u0000CODEBLOCK_\d+\u0000$/.test(lines[i].trim()) &&
                !/^#{1,6}\s+/.test(lines[i].trim()) &&
                !/^(?:-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim()) &&
                !/^>\s?/.test(lines[i].trim()) &&
                !/^\s*[-*+]\s+/.test(lines[i]) &&
                !/^\s*\d+\.\s+/.test(lines[i]) &&
                !(lines[i].includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1]))
            ) {
                para.push(inlineMd(lines[i]));
                i++;
            }
            if (para.length) out.push(`<p>${para.join('<br>')}</p>`);
        }

        // Restore any code blocks that were embedded inside nested text
        return out.join('\n').replace(/\u0000CODEBLOCK_(\d+)\u0000/g, (_, idx) => codeBlocks[Number(idx)] || '');
    }

    function generateHTML(conv, meta) {
        const turns = collateTurns(meta.list);
        const tocItems = [];
        let body = '';
        for (const msg of turns) {
            if (msg.role === 'user' && !CONFIG.INCLUDE_USER) continue;
            if (msg.role === 'model' && !CONFIG.INCLUDE_MODEL) continue;

            const isUser = msg.role === 'user';
            const cls = isUser ? 'user' : 'model';
            const anchorId = `user-${msg.index}`;
            if (isUser && CONFIG.TOC) {
                const preview = firstSentencePreview(msg.text || '', 72) || `Turn ${msg.index}`;
                tocItems.push(`<li><a href="#${anchorId}">Q${tocItems.length + 1}: ${htmlEscape(preview)}</a></li>`);
            }

            const parts = [];
            if (CONFIG.INCLUDE_THINKING && msg.thinking) {
                parts.push(`<details class="thinking"><summary>Thinking</summary><pre>${htmlEscape(msg.thinking)}</pre></details>`);
            }
            if (CONFIG.INCLUDE_CODE_EXECUTION && msg.code) {
                parts.push(`<details class="code"><summary>Executable Code</summary><pre><code>${htmlEscape(msg.code)}</code></pre></details>`);
            }
            if (CONFIG.INCLUDE_CODE_EXECUTION && msg.codeResult) {
                parts.push(`<details class="result"><summary>Code Execution Result</summary><pre>${htmlEscape(msg.codeResult)}</pre></details>`);
            }
            if (msg.text) {
                parts.push(`<div class="text">${markdownToHtml(msg.text)}</div>`);
            }
            if (CONFIG.INCLUDE_IMAGES && msg.images) {
                for (const ref of msg.images) {
                    parts.push(`<img src="${htmlEscape(ref.src)}" alt="image" loading="lazy">`);
                }
            }
            const ts = (CONFIG.TIMESTAMP && msg.timestamp) ? `<span class="ts">${htmlEscape(msg.timestamp)}</span>` : '';
            body += `<section class="turn ${cls}"${isUser ? ` id="${anchorId}"` : ''}>
                <header><span>${htmlEscape(roleLabel(msg.role))}${CONFIG.TURN_NUMBERS ? ` [#${msg.index}]` : ''}</span>${ts}</header>
                ${parts.join('\n')}
            </section>\n`;
        }

        const tocBlock = (CONFIG.TOC && tocItems.length > 0)
            ? `<nav class="toc"><h2>Table of Contents</h2><ul>${tocItems.join('')}</ul></nav>`
            : '';

        const systemBlock = (CONFIG.INCLUDE_SYSTEM_PROMPT && conv.systemPrompt)
            ? `<details class="system"><summary>System Instructions</summary><pre>${htmlEscape(conv.systemPrompt)}</pre></details>`
            : '';

        const title = htmlEscape(conv.title || 'AI Conversation');
        const rangeNote = `<p class="range">Exported messages ${meta.from}–${meta.to} of ${meta.total}</p>`;

        let artifactsHtml = '';
        if (CONFIG.NBLM_ARTIFACTS && conv.artifacts && conv.artifacts.length > 0) {
            const blocks = conv.artifacts.map(a => {
                const label = ARTIFACT_LABELS[a.kind] || 'Artifact';
                let inner = '';
                if (a.text) inner += `<pre class="artifact">${htmlEscape(a.text)}</pre>`;
                if (a.url && a.kind === 'audio_overview') {
                    inner += `<audio controls preload="none"><source src="${htmlEscape(a.url)}">${htmlEscape(a.mime || 'audio/mpeg')}</source></audio>`;
                } else if (a.url) {
                    inner += `<p><a href="${htmlEscape(a.url)}" rel="noopener">source</a></p>`;
                }
                return `<details class="artifact"><summary>${label} — ${htmlEscape(a.title || 'untitled')}</summary>${inner}</details>`;
            }).join('\n');
            artifactsHtml = `<section class="artifacts"><h2>Artifacts &amp; Studio Outputs</h2>\n${blocks}</section>`;
        }

        return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — PowerLLM Export</title>
<style>
:root {
  color-scheme: light dark;
  --bg: #f8f9fb;
  --card: #ffffff;
  --user-bg: #eef4ff;
  --user-accent: #1a73e8;
  --model-bg: #ffffff;
  --model-accent: #188038;
  --text: #1f2328;
  --muted: #59636e;
  --border: #d0d7de;
  --code-bg: #f2f4f7;
  --inline-code-bg: rgba(127, 138, 152, 0.16);
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #111318;
    --card: #191c22;
    --user-bg: #182334;
    --user-accent: #6ea8fe;
    --model-bg: #191c22;
    --model-accent: #52c47d;
    --text: #e6edf3;
    --muted: #8b949e;
    --border: #30363d;
    --code-bg: #0d1117;
    --inline-code-bg: rgba(110, 118, 129, 0.28);
  }
}
* { box-sizing: border-box; }
body {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  max-width: 900px;
  margin: 0 auto;
  padding: 28px 20px 48px;
  line-height: 1.65;
  font-size: 15px;
}
h1.doc-title { font-size: 1.75rem; line-height: 1.25; margin: 0 0 6px; }
.range { color: var(--muted); font-size: 0.88rem; margin: 0 0 18px; }
.toc {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 14px 18px;
  margin: 16px 0 24px;
}
.toc h2 { font-size: 0.9rem; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); margin: 0 0 8px; }
.toc ul { margin: 0; padding-left: 18px; }
.toc li { margin: 3px 0; font-size: 0.92rem; }
.turn {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px 20px;
  margin: 16px 0;
  background: var(--card);
  border-left: 4px solid var(--border);
}
.turn.user { background: var(--user-bg); border-left-color: var(--user-accent); }
.turn.model { background: var(--model-bg); border-left-color: var(--model-accent); }
.turn header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  color: var(--muted);
  margin-bottom: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--border);
}
.turn header .ts { font-weight: 400; text-transform: none; letter-spacing: 0; }
.turn .text h1, .turn .text h2, .turn .text h3, .turn .text h4 { line-height: 1.3; margin: 1.1em 0 0.45em; }
.turn .text h1 { font-size: 1.35rem; }
.turn .text h2 { font-size: 1.18rem; border-bottom: 1px solid var(--border); padding-bottom: 4px; }
.turn .text h3 { font-size: 1.05rem; }
.turn .text p { margin: 0.65em 0; }
.turn .text ul, .turn .text ol { margin: 0.6em 0; padding-left: 22px; }
.turn .text li { margin: 0.25em 0; }
.turn .text blockquote {
  margin: 0.8em 0;
  padding: 6px 14px;
  border-left: 3px solid var(--muted);
  color: var(--muted);
  background: rgba(127, 138, 152, 0.08);
  border-radius: 0 6px 6px 0;
}
.turn .text hr { border: 0; border-top: 1px solid var(--border); margin: 14px 0; }
.turn .text a { color: var(--user-accent); text-decoration: none; }
.turn .text a:hover { text-decoration: underline; }
.turn .text code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.88em;
  background: var(--inline-code-bg);
  padding: 1px 5px;
  border-radius: 4px;
}
.code-wrap {
  margin: 12px 0;
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  background: var(--code-bg);
}
.code-lang {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.72rem;
  color: var(--muted);
  padding: 4px 10px;
  border-bottom: 1px solid var(--border);
  text-transform: lowercase;
}
.code-wrap pre { margin: 0; padding: 12px 14px; overflow-x: auto; font-size: 0.86rem; line-height: 1.5; }
.code-wrap pre code { background: none; padding: 0; font-size: inherit; }
.table-wrap { overflow-x: auto; margin: 12px 0; border: 1px solid var(--border); border-radius: 8px; }
table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
th, td { padding: 8px 11px; text-align: left; border-bottom: 1px solid var(--border); vertical-align: top; }
th { background: var(--code-bg); font-weight: 600; }
tr:last-child td { border-bottom: 0; }
details { margin: 8px 0; border: 1px solid var(--border); border-radius: 8px; padding: 6px 10px; background: var(--code-bg); }
details summary { cursor: pointer; font-weight: 600; font-size: 0.88rem; }
details pre { margin: 8px 0 2px; overflow-x: auto; white-space: pre-wrap; font-size: 0.84rem; }
img { max-width: 100%; height: auto; border-radius: 8px; margin: 8px 0; }
footer { margin-top: 36px; padding-top: 14px; border-top: 1px solid var(--border); font-size: 0.78rem; color: var(--muted); }
@media print {
  body { background: #fff; color: #000; padding: 0; max-width: none; }
  .turn { break-inside: avoid; box-shadow: none; }
  a { color: #000; text-decoration: none; }
}
</style>
</head>
<body>
<h1 class="doc-title">${title}</h1>
${rangeNote}
${tocBlock}
${systemBlock}
${body}
${artifactsHtml}
<footer>Exported by PowerLLM v${htmlEscape(SCRIPT_VERSION)} — ${htmlEscape(PLATFORM.label)} — ${htmlEscape(new Date().toUTCString())}</footer>
</body>
</html>`;
    }

    //================================================================================
    // PDF BUILDER (Venice AI Exporter style: open print window with styled HTML)
    //================================================================================

    function generatePDF(conv, meta) {
        const html = generateHTML(conv, meta);
        const w = window.open('', '_blank');
        if (!w) {
            showToast('Popup blocked — allow popups to use PDF export.', 'error');
            return false;
        }
        // Trusted Types: on enforcing sites (e.g. aistudio.google.com) the
        // about:blank window inherits the opener's CSP, so a raw
        // document.write(html) throws "This document requires 'TrustedHTML'
        // assignment". TT.writeDocument uses a policy when the site allows one,
        // else adopts a DOMParser-built document (exempt from TT).
        const wrote = TT.writeDocument(w, html);
        if (!wrote) {
            try {
                w.document.open();
                w.document.write(html);
                w.document.close();
            } catch (e) {
                showToast(`PDF print window failed: ${e.message}`, 'error');
                return false;
            }
        }
        setTimeout(() => { try { w.print(); } catch (e) { log(`Print failed: ${e.message}`, 'warn'); } }, 400);
        return true;
    }

    //================================================================================
    // EXPORT ORCHESTRATION — build every format from one conversation
    //================================================================================

    function extForFormat(fmt) {
        switch (fmt) {
            case 'json': return 'json';
            case 'jsonl': return 'jsonl';
            case 'sharegpt': return 'json';
            case 'alpaca': return 'json';
            case 'txt': return 'txt';
            case 'csv': return 'csv';
            case 'html': return 'html';
            case 'docx': return 'docx';
            case 'pdf': return 'pdf';
            default: return 'md';
        }
    }

    async function buildExport(conv, fmt) {
        const meta = prepareMessageList(conv.messages);
        if (meta.outOfBounds) {
            return { error: `Range starts at message #${CONFIG.RANGE_START}, but only ${meta.total} messages exist.` };
        }
        if (meta.list.length === 0) {
            return { error: 'The selected range contains no messages.' };
        }

        let content = null;
        let mime = 'text/markdown;charset=utf-8';
        let filenameBase = buildFilenameFromTemplate(conv);

        switch (fmt) {
            case 'json':
                content = generateJSON(conv, meta);
                mime = 'application/json;charset=utf-8';
                break;
            case 'jsonl':
                content = generateJSONL(conv, meta);
                mime = 'application/jsonl;charset=utf-8';
                break;
            case 'sharegpt':
                content = generateShareGPT(conv, meta);
                mime = 'application/json;charset=utf-8';
                break;
            case 'alpaca':
                content = generateAlpaca(conv, meta);
                mime = 'application/json;charset=utf-8';
                break;
            case 'txt':
                content = generateTXT(conv, meta);
                mime = 'text/plain;charset=utf-8';
                break;
            case 'csv':
                content = generateCSV(conv, meta);
                mime = 'text/csv;charset=utf-8';
                break;
            case 'html':
                content = generateHTML(conv, meta);
                mime = 'text/html;charset=utf-8';
                break;
            case 'docx': {
                if (typeof DocxExporter === 'undefined') return { error: 'DOCX exporter unavailable.' };
                const blob = await DocxExporter.buildBlob(conv, meta);
                const dlName = safeFilename(filenameBase, 'docx');
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = dlName;
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 30000);
                return { ok: true, printed: true, customMsg: `Exported ${meta.list.length} of ${meta.total} messages as DOCX (${formatSize(blob.size)}).`, meta };
            }
            case 'pdf': {
                const ok = generatePDF(conv, meta);
                if (!ok) return { error: 'PDF export failed (popup blocked?)' };
                return { ok: true, printed: true, meta };
            }
            default:
                content = await generateMarkdown(conv, meta);
                mime = 'text/markdown;charset=utf-8';
        }

        if (content == null) return { error: 'Empty export produced.' };
        return {
            ok: true,
            content,
            mime,
            filename: safeFilename(filenameBase, extForFormat(fmt)),
            meta,
            conv
        };
    }

    //================================================================================
    // ZIP WRITER (no dependencies; STORE method — enough for text + base64 images)
    // Ophel Atlas style: bundle the export + images into one ZIP archive.
    //================================================================================

    const CRC_TABLE = (() => {
        const table = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) {
                c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            }
            table[n] = c >>> 0;
        }
        return table;
    })();

    function crc32(bytes) {
        let c = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) {
            c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        }
        return (c ^ 0xFFFFFFFF) >>> 0;
    }

    // Minimal ZIP builder (STORE = no compression; valid archives everywhere)
    function createZip(files) {
        // files: [{ name, data }] where data is a string (UTF-8 encoded here)
        const encoder = new TextEncoder();
        const chunks = [];
        const central = [];
        let offset = 0;

        const u16 = (v) => [v & 0xFF, (v >> 8) & 0xFF];
        const u32 = (v) => [v & 0xFF, (v >> 8) & 0xFF, (v >> 16) & 0xFF, (v >> 24) & 0xFF];

        for (const file of files) {
            const nameBytes = encoder.encode(file.name);
            const dataBytes = typeof file.data === 'string' ? encoder.encode(file.data) : file.data;
            const crc = crc32(dataBytes);

            const local = [
                ...u32(0x04034b50), ...u16(20), ...u16(0), ...u16(0), ...u16(0), ...u16(0),
                ...u32(crc), ...u32(dataBytes.length), ...u32(dataBytes.length),
                ...u16(nameBytes.length), ...u16(0)
            ];
            chunks.push(new Uint8Array(local), nameBytes, dataBytes);

            central.push({
                nameBytes, crc, size: dataBytes.length, offset
            });
            offset += local.length + nameBytes.length + dataBytes.length;
        }

        const centralChunks = [];
        let centralSize = 0;
        for (const c of central) {
            const rec = [
                ...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0), ...u16(0), ...u16(0), ...u16(0),
                ...u32(c.crc), ...u32(c.size), ...u32(c.size),
                ...u16(c.nameBytes.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0),
                ...u32(c.offset)
            ];
            centralChunks.push(new Uint8Array(rec), c.nameBytes);
            centralSize += rec.length + c.nameBytes.length;
        }

        const end = [
            ...u32(0x06054b50), ...u16(0), ...u16(0),
            ...u16(central.length), ...u16(central.length),
            ...u32(centralSize), ...u32(offset), ...u16(0)
        ];

        const total = [...chunks, ...centralChunks, new Uint8Array(end)];
        return new Blob(total, { type: 'application/zip' });
    }

    //================================================================================
    // TOASTS (base script Material Design style)
    //================================================================================

    const Z_INDEX = 2147483647;

    function showToast(message, type = 'info') {
        if (!CONFIG.NOTIFY_TOASTS) {
            log(message.replace(/\n/g, ' '), type === 'error' ? 'error' : 'info');
            return;
        }
        try {
            const toast = document.createElement('div');
            toast.className = `powerllm-toast ${type}`;
            toast.textContent = message;
            document.body.appendChild(toast);
            requestAnimationFrame(() => toast.classList.add('visible'));
            setTimeout(() => {
                toast.classList.remove('visible');
                setTimeout(() => toast.remove(), 300);
            }, 3800);
        } catch (e) {
            log(`Toast error: ${e.message}`, 'error');
        }
    }

    //================================================================================
    // HTML -> MARKDOWN CONVERTER (Optimizer UI script, verbatim engine)
    //================================================================================

    // v2.6: pre-pass — tag <a><sup>N</sup></a> nodes with a footnote id so the
    // 'sup' case emits [^N], and collect their hrefs as footnote definitions.
    function collectFootnotes(root) {
        const defs = [];
        if (!root || !root.querySelectorAll) return defs;
        let n = 0;
        for (const a of root.querySelectorAll('a')) {
            const sup = a.querySelector('sup');
            if (!sup) continue;
            n++;
            const label = sup.textContent.trim() || String(n);
            a.__plFootnote = `[^${label}]`;
            sup.__plFootnote = `[^${label}]`;
            defs.push(`[^${label}]: ${a.getAttribute('href') || ''}`);
        }
        return defs;
    }

    // v2.7.2: math must survive as math — not become a code fence and not
    // turn into KaTeX/MathJax markup soup. Math blocks are recognized by
    // renderer artifacts (KaTeX spans, MathJax containers, MathML) or by
    // math-y code fences (language-math / -latex / -tex, $$…$$, \(…\)).
    function mathTextOf(node) {
        if (!node.querySelector) return (node.textContent || '');
        // KaTeX ships a screen-reader MathML copy; MathJax an assistive one —
        // both are the clean source, unlike the visual glyph soup.
        const ann = node.querySelector('.katex-mathml annotation, mjx-assistive-mml, script[type="math/tex"], script[type="math/tex; mode=display"]');
        return (ann ? ann.textContent : node.textContent) || '';
    }
    function looksLikeMathNode(node) {
        if (!node.querySelector) return false;
        if (node.querySelector('.katex, mjx-container, .MathJax, math')) return true;
        const cls = ((node.querySelector('code') && node.querySelector('code').className) || node.className || '');
        if (/(?:^|\s)(?:language-)?(?:math|latex|tex|katex)(?:\s|$)/i.test(cls)) return true;
        const t = (node.textContent || '').trim();
        return /^\$\$[\s\S]*\$\$$/.test(t) || /^\\[[(]/.test(t);
    }

    function htmlToMarkdown(node) {
        if (!node) return '';
        if (node.nodeType === 3) return node.nodeValue;
        if (node.nodeType !== 1) return '';

        const tagName = node.tagName.toLowerCase();
        if (tagName === 'ms-thought-chunk') return '';
        if (tagName === 'ms-code-block') {
            const lang = node.getAttribute('data-test-language') || '';
            const code = node.querySelector('pre code')?.textContent || '';
            return '\n\n```' + lang + '\n' + code + '\n```\n\n';
        }
        // v2.7.2: rendered math → LaTeX text, before the generic child walk
        // would concatenate every internal glyph span.
        if (node.classList && (node.classList.contains('katex') || node.classList.contains('katex-display'))) {
            const t = mathTextOf(node).trim();
            if (!t) return '';
            return node.classList.contains('katex-display') ? '\n\n$$' + t + '$$\n\n' : '$' + t + '$';
        }
        if (tagName === 'mjx-container' || tagName === 'math') {
            const t = mathTextOf(node).trim();
            if (!t) return '';
            // mjx-container uses display="true", MathML <math display="block">
            const display = node.hasAttribute && node.hasAttribute('display');
            return display ? '\n\n$$' + t + '$$\n\n' : '$' + t + '$';
        }

        let childrenMarkdown = '';
        node.childNodes.forEach(child => childrenMarkdown += htmlToMarkdown(child));

        switch (tagName) {
            case 'p': return '\n\n' + childrenMarkdown.trim() + '\n\n';
            case 'strong': case 'b': return '**' + childrenMarkdown + '**';
            case 'em': case 'i': return '*' + childrenMarkdown + '*';
            case 'a':
                let cleanHref = node.getAttribute('href') || '';
                if (cleanHref.startsWith('https://www.google.com/url?sa=')) {
                    try { cleanHref = new URL(cleanHref).searchParams.get('q') || cleanHref; } catch (e) {}
                }
                return '[' + childrenMarkdown + '](' + cleanHref + ')';
            case 'ul': case 'ol': return '\n' + childrenMarkdown + '\n';
            case 'li':
                const listAncestor = node.closest('ul, ol');
                if (listAncestor && listAncestor.tagName.toLowerCase() === 'ol') {
                    const index = Array.from(listAncestor.querySelectorAll('li')).indexOf(node) + 1;
                    return index + '. ' + childrenMarkdown.trim() + '\n';
                }
                return '* ' + childrenMarkdown.trim() + '\n';
            case 'h1': return '\n\n# ' + childrenMarkdown.trim() + '\n\n';
            case 'h2': return '\n\n## ' + childrenMarkdown.trim() + '\n\n';
            case 'h3': return '\n\n### ' + childrenMarkdown.trim() + '\n\n';
            case 'h4': case 'h5': case 'h6': return '\n\n#### ' + childrenMarkdown.trim() + '\n\n';
            case 'br': return '\n';
            // v2.7.2: real code gets fenced (generic exports previously
            // flattened code blocks into plain paragraphs); math-y pre stays
            // math ($$…$$) — live report: LaTeX was being recognized as code.
            case 'pre': {
                if (looksLikeMathNode(node)) {
                    let t = (node.textContent || '').trim();
                    t = t.replace(/^\$\$?/, '').replace(/\$\$$/, '').trim();
                    return '\n\n$$\n' + t + '\n$$\n\n';
                }
                const codeEl = node.querySelector('code');
                const langMatch = codeEl && codeEl.className ? codeEl.className.match(/language-([\w-]+)/) : null;
                const lang = langMatch ? langMatch[1] : '';
                return '\n\n```' + lang + '\n' + (node.textContent || '').replace(/\n+$/, '') + '\n```\n\n';
            }
            case 'code': return '`' + childrenMarkdown + '`';
            // v2.6 fidelity upgrades (inkpour exporter techniques):
            case 'kbd': return '`' + childrenMarkdown + '`';
            case 'abbr': {
                const t = node.getAttribute('title') || '';
                return t ? childrenMarkdown + ' (' + t + ')' : childrenMarkdown;
            }
            case 'sup': {
                // <a><sup>1</sup></a> citations -> [^1] footnote refs (Perplexity style)
                const inner = childrenMarkdown.trim();
                if (node.querySelector('a') || /^[0-9]+$/.test(inner)) {
                    return node.__plFootnote || `[^${inner}]`;
                }
                return '^' + childrenMarkdown;
            }
            case 'details': {
                // Claude thinking accordions -> blockquote summary
                const summary = node.querySelector('summary');
                const body = Array.from(node.childNodes)
                    .filter(n => n !== summary)
                    .map(n => htmlToMarkdown(n)).join('').trim();
                const label = summary ? summary.textContent.trim() : 'Details';
                return '\n> **' + label + ':** ' + body.replace(/\n/g, '\n> ') + '\n';
            }
            case 'img': {
                const src = node.getAttribute('src') || '';
                const alt = node.getAttribute('alt') || 'image';
                if (src.startsWith('data:')) return '[embedded image]';
                if (src.startsWith('blob:')) return '[blob image — not persistent]';
                return '![' + alt + '](' + src + ')';
            }
            default: return childrenMarkdown;
        }
    }

    //================================================================================
    // AI STUDIO ENGINE — XHR INTERCEPTOR (base script, verbatim logic)
    //================================================================================

    // XHR State
    let capturedChatData = null;
    let capturedTimestamp = 0;

    // DOM State
    let isScrolling = false;
    let collectedDOMData = new Map();
    let collectedDOMImages = new Map(); // turnNode -> [{src}]
    let scrollCount = 0;
    let abortController = null;

    const SCROLL_DELAY_MS = 50;
    const RAW_MODE_RENDER_DELAY_MS = 300;
    const THOUGHT_EXPAND_DELAY_MS = 500;
    const THOUGHT_MIN_LENGTH = 10;
    const MAX_SCROLL_ATTEMPTS = 10000;
    const BOTTOM_DETECTION_TOLERANCE = 10;
    const MIN_SCROLL_DISTANCE_THRESHOLD = 5;
    const SCROLL_PARENT_SEARCH_DEPTH = 5;
    const FINAL_COLLECTION_DELAY_MS = 300;
    const UPWARD_SCROLL_DELAY_MS = 1000;
    const SCROLL_INCREMENT_INITIAL = 150;
    const MAX_IMAGE_SCAN_DEPTH = 14;

    //================================================================================
    // CORE XHR INTERCEPTOR
    //================================================================================

    let xhrPatched = false;
    function installXHRInterceptor() {
        if (xhrPatched || typeof XMLHttpRequest === 'undefined') return;
        xhrPatched = true;

        const originalOpen = XMLHttpRequest.prototype.open;
        const originalSend = XMLHttpRequest.prototype.send;

        XMLHttpRequest.prototype.open = function(method, url) {
            this._url = url;
            return originalOpen.apply(this, arguments);
        };

        XMLHttpRequest.prototype.send = function(body) {
            this.addEventListener('load', function() {
                if (this._url && (
                    this._url.includes('ResolveDriveResource') ||
                    this._url.includes('CreatePrompt') ||
                    this._url.includes('UpdatePrompt')
                )) {
                    try {
                        const rawText = this.responseText.replace(/^\)\]\}'/, '').trim();
                        let json = JSON.parse(rawText);

                        if (Array.isArray(json) && json.length > 0) {
                            let endpoint = 'ResolveDriveResource';
                            if (this._url.includes('CreatePrompt')) endpoint = 'CreatePrompt';
                            else if (this._url.includes('UpdatePrompt')) endpoint = 'UpdatePrompt';

                            // Normalize structure: ResolveDriveResource returns [[...]], others [...]
                            if (typeof json[0] === 'string' && json[0].startsWith('prompts/')) {
                                json = [json];
                            }

                            log(`${endpoint} intercepted. Size: ${rawText.length} chars.`, 'success');
                            capturedChatData = json;
                            capturedTimestamp = Date.now();
                        }
                    } catch (err) {
                        log(`XHR interceptor error: ${err.message}`, 'error');
                    }
                }
            });
            return originalSend.apply(this, arguments);
        };
    }

    //================================================================================
    // XHR PARSING LOGIC (base script)
    //================================================================================

    function isTurn(arr) {
        if (!Array.isArray(arr)) return false;
        return arr.includes('user') || arr.includes('model');
    }

    function findHistoryRecursive(node, depth = 0, quiet = false) {
        if (depth > 4) return null;
        if (!Array.isArray(node)) return null;

        const firstFew = node.slice(0, 5);
        const childrenAreTurns = firstFew.some(child => isTurn(child));

        if (childrenAreTurns) {
            if (!quiet) log(`Found history at depth ${depth}. Contains ${node.length} items.`, 'info');
            return node;
        }

        for (const child of node) {
            if (Array.isArray(child)) {
                const result = findHistoryRecursive(child, depth + 1, quiet);
                if (result) return result;
            }
        }
        return null;
    }

    function isImageUrl(url) {
        if (/\.(png|jpe?g|gif|webp|bmp|svg)(\?|#|$)/i.test(url)) return true;
        if (/googleusercontent\.com|storage\.googleapis\.com/.test(url) &&
            !/\.(js|css|json|xml|woff2?|ttf|otf|mp4|mp3|pdf|zip|csv)(\?|#|$)/i.test(url)) {
            return true;
        }
        return false;
    }

    function guessBase64ImageMime(s) {
        if (s.startsWith('iVBOR')) return 'image/png';
        if (s.startsWith('/9j/')) return 'image/jpeg';
        if (s.startsWith('R0lGOD')) return 'image/gif';
        if (s.startsWith('UklGR')) return 'image/webp';
        if (s.startsWith('PHN2Z')) return 'image/svg+xml';
        if (s.startsWith('Qk')) return 'image/bmp';
        return null;
    }

    function looksLikeImageData(s) {
        if (typeof s !== 'string' || s.length < 12) return false;
        if (/^data:image\//i.test(s)) return true;
        if (/^https?:\/\//i.test(s) && isImageUrl(s)) return true;
        if (s.length >= 500) {
            const compact = s.replace(/\s+/g, '');
            if (/^[A-Za-z0-9+/=]+$/.test(compact) && guessBase64ImageMime(compact)) return true;
        }
        return false;
    }

    function normalizeImageRef(raw) {
        const trimmed = raw.trim();
        if (/^data:image\//i.test(trimmed)) {
            return { kind: 'data', src: trimmed };
        }
        const compact = trimmed.replace(/\s+/g, '');
        if (compact.length >= 500 && /^[A-Za-z0-9+/=]+$/.test(compact)) {
            const mime = guessBase64ImageMime(compact);
            if (mime) return { kind: 'data', src: `data:${mime};base64,${compact}` };
        }
        if (/^https?:\/\//i.test(trimmed) && isImageUrl(trimmed)) {
            return { kind: 'url', src: trimmed };
        }
        return null;
    }

    function extractImagesFromTurnXHR(turn) {
        const out = [];
        const seen = new Set();

        (function scan(node, depth) {
            if (depth > MAX_IMAGE_SCAN_DEPTH || out.length >= MAX_IMAGES_PER_TURN) return;
            if (typeof node === 'string') {
                const ref = normalizeImageRef(node);
                if (ref && !seen.has(ref.src)) {
                    seen.add(ref.src);
                    out.push(ref);
                }
                return;
            }
            if (Array.isArray(node)) {
                for (const child of node) scan(child, depth + 1);
            } else if (node && typeof node === 'object') {
                for (const key of Object.keys(node)) scan(node[key], depth + 1);
            }
        })(turn, 0);

        return out;
    }

    function extractTextFromTurn(turn) {
        let candidates = [];

        function scan(item, d = 0) {
            if (d > 3) return;
            if (typeof item === 'string' && item.length > 1) {
                if (!['user', 'model', 'function'].includes(item) && !looksLikeImageData(item)) candidates.push(item);
            } else if (Array.isArray(item)) {
                item.forEach(sub => scan(sub, d + 1));
            }
        }

        scan(turn.slice(0, 3));
        return candidates.sort((a, b) => b.length - a.length)[0] || "";
    }

    function isThinkingTurn(turn) {
        return Array.isArray(turn) && turn.length > 19 && turn[19] === 1;
    }

    function isResponseTurn(turn) {
        return Array.isArray(turn) && turn.length > 16 && turn[16] === 1;
    }

    function isCodeExecutionTurn(turn) {
        return Array.isArray(turn) && turn.length > 10 &&
            Array.isArray(turn[10]) && turn[10][0] === 1 && typeof turn[10][1] === 'string';
    }

    function isCodeResultTurn(turn) {
        return Array.isArray(turn) && turn.length > 11 &&
            Array.isArray(turn[11]) && turn[11][0] === 1 && typeof turn[11][1] === 'string';
    }

    function extractCodeFromTurn(turn) {
        if (isCodeExecutionTurn(turn)) return turn[10][1];
        return null;
    }

    function extractCodeResultFromTurn(turn) {
        if (isCodeResultTurn(turn)) return turn[11][1];
        return null;
    }

    //================================================================================
    // AI STUDIO: XHR DATA -> NORMALIZED CONVERSATION
    //================================================================================

    function buildConversationFromXHR() {
        if (!capturedChatData) return { error: 'No chat data captured yet.\nOpen or continue a conversation first, then try again (XHR mode).' };

        try {
            const root = capturedChatData[0];

            let title = `AI_Studio_Export_${new Date().toISOString().slice(0, 10)}`;
            if (Array.isArray(root[4]) && typeof root[4][0] === 'string') title = root[4][0];

            const historyArray = findHistoryRecursive(root, 0, true);
            if (!historyArray) {
                return { error: 'Could not locate chat history in the XHR response.' };
            }

            const messages = [];
            historyArray.filter(isTurn).forEach((turn, i) => {
                const isUser = turn.includes('user');
                const record = {
                    index: i + 1,
                    role: isUser ? 'user' : 'model',
                    kind: isUser ? 'user' : 'response',
                    text: '',
                    thinking: '',
                    code: '',
                    codeResult: '',
                    images: []
                };
                if (isUser) {
                    record.text = extractTextFromTurn(turn);
                    if (CONFIG.INCLUDE_IMAGES) record.images = extractImagesFromTurnXHR(turn);
                } else {
                    const thinking = isThinkingTurn(turn);
                    const response = isResponseTurn(turn);
                    const codeExec = isCodeExecutionTurn(turn);
                    const codeResult = isCodeResultTurn(turn);
                    record.text = extractTextFromTurn(turn);
                    record.thinking = (thinking && !response) ? extractTextFromTurn(turn) : '';
                    record.code = extractCodeFromTurn(turn) || '';
                    record.codeResult = extractCodeResultFromTurn(turn) || '';
                    record.kind = (thinking && !response) ? 'thinking'
                        : (codeExec || codeResult) && !response ? 'code'
                        : 'response';
                    if (CONFIG.INCLUDE_IMAGES) record.images = extractImagesFromTurnXHR(turn);
                }
                messages.push(record);
            });

            const conv = emptyConversation();
            conv.title = title;
            conv.source = 'xhr';
            conv.messages = messages;
            conv.systemPrompt = getSystemInstructions();
            return { conv };
        } catch (e) {
            return { error: `Parsing failed: ${e.message}` };
        }
    }

    //================================================================================
    // SYSTEM INSTRUCTIONS CAPTURE (Optimizer UI script — verbatim logic)
    //================================================================================

    function getSystemInstructions() {
        if (!CONFIG.INCLUDE_SYSTEM_PROMPT) return '';
        try {
            if (!IS_AISTUDIO) {
                // Generic fallback: most platforms don't expose system prompts in the DOM.
                return '';
            }
            const panel = document.querySelector('ms-system-instructions-panel');
            if (!panel) return '';

            const textarea = panel.querySelector('textarea');
            if (textarea) return textarea.value.trim();

            const subtitleEl = panel.querySelector('.subtitle');
            if (subtitleEl) {
                const text = subtitleEl.textContent.trim();
                const defaultPlaceholder = "Optional tone and style instructions for the model";
                if (text && text.toLowerCase() !== defaultPlaceholder.toLowerCase()) {
                    return text;
                }
            }
            return '';
        } catch (e) {
            return '';
        }
    }

    //================================================================================
    // AI STUDIO: RAW-MODE TOGGLE + DOM EXTRACTION (base script, verbatim logic)
    //================================================================================

    function detectCurrentMode() {
        const firstUserTurn = document.querySelector('ms-chat-turn .chat-turn-container.user');
        if (firstUserTurn) {
            const hasRawContainer = firstUserTurn.querySelector('ms-text-chunk .very-large-text-container');
            const hasCmarkNode = firstUserTurn.querySelector('ms-text-chunk ms-cmark-node');

            if (hasRawContainer && !hasCmarkNode) {
                return 'raw';
            }
            if (hasCmarkNode && !hasRawContainer) {
                return 'rendered';
            }
        }
        return 'rendered';
    }

    async function toggleRawMode() {
        log("Attempting to toggle Raw Mode silently...");

        try {
            const moreButton = document.querySelector('button[aria-label="View more actions"]');
            if (!moreButton) {
                log("Error: 'More actions' button not found.", 'error');
                return false;
            }

            moreButton.click();

            const menuItems = document.querySelectorAll('.cdk-overlay-container .mat-mdc-menu-content button[role="menuitem"]');
            let rawModeClicked = false;

            for (const item of menuItems) {
                if (item.textContent.includes('Raw Mode')) {
                    item.click();
                    rawModeClicked = true;
                    log("Raw Mode toggled silently.", 'success');
                    break;
                }
            }

            if (!rawModeClicked) {
                document.body.click();
                log("Error: 'Raw Mode' button not found in menu.", 'error');
                return false;
            }

            await delay(RAW_MODE_RENDER_DELAY_MS);
            return true;

        } catch (error) {
            log(`Error toggling Raw Mode: ${error.message}`, 'error');
            return false;
        }
    }

    function getScrollContainer() {
        let scroller = document.querySelector('ms-autoscroll-container');
        if (scroller) return scroller;

        const chatTurnsContainer = document.querySelector('ms-chat-turn')?.parentElement;
        if (chatTurnsContainer) {
            let parent = chatTurnsContainer;
            for (let i = 0; i < SCROLL_PARENT_SEARCH_DEPTH && parent; i++) {
                if (parent.scrollHeight > parent.clientHeight + BOTTOM_DETECTION_TOLERANCE &&
                    (window.getComputedStyle(parent).overflowY === 'auto' ||
                     window.getComputedStyle(parent).overflowY === 'scroll')) {
                    return parent;
                }
                parent = parent.parentElement;
            }
        }

        return document.documentElement;
    }

    async function expandThinkingSections(modelDiv, turnIndex = 0) {
        let expanded = false;

        try {
            const collapsedPanels = modelDiv.querySelectorAll('mat-expansion-panel[aria-expanded="false"]');
            for (const panel of collapsedPanels) {
                const headerText = panel.querySelector('.mat-expansion-panel-header-title')?.textContent?.toLowerCase() || '';
                const buttonText = panel.querySelector('button[aria-expanded="false"]')?.textContent?.toLowerCase() || '';

                if (headerText.includes('thought') || headerText.includes('thinking') ||
                    buttonText.includes('thought') || buttonText.includes('thinking')) {
                    const expandButton = panel.querySelector('button[aria-expanded="false"]');
                    if (expandButton) {
                        expandButton.click();
                        expanded = true;
                    }
                }
            }

            const thoughtChunks = modelDiv.querySelectorAll('ms-thought-chunk');
            for (const chunk of thoughtChunks) {
                const showMoreButton = chunk.querySelector('button[aria-expanded="false"], button:not([aria-expanded])');
                if (showMoreButton && showMoreButton.textContent?.toLowerCase().includes('more')) {
                    showMoreButton.click();
                    expanded = true;
                }
            }

            if (expanded) {
                await delay(THOUGHT_EXPAND_DELAY_MS);
            }

            return expanded;
        } catch (error) {
            log(`Error expanding thinking sections for turn ${turnIndex}: ${error.message}`, 'warn');
            return false;
        }
    }

    async function extractDOMDataIncremental() {
        let newlyFoundCount = 0;
        let dataUpdatedInExistingTurn = false;
        const currentTurns = document.querySelectorAll('ms-chat-turn');

        for (const [index, turn] of currentTurns.entries()) {
            const turnKey = turn;
            const turnContainer = turn.querySelector('.chat-turn-container.user, .chat-turn-container.model');
            if (!turnContainer) continue;

            let isNewTurn = !collectedDOMData.has(turnKey);
            let extractedInfo = collectedDOMData.get(turnKey) || {
                type: 'unknown',
                userText: null,
                thoughtText: null,
                responseText: null,
                codeText: null,
                codeResultText: null
            };

            if (isNewTurn) {
                collectedDOMData.set(turnKey, extractedInfo);
                newlyFoundCount++;
            }

            let dataWasUpdatedThisTime = false;

            if (turnContainer.classList.contains('user')) {
                if (extractedInfo.type === 'unknown') extractedInfo.type = 'user';
                if (!extractedInfo.userText) {
                    const rawContainer = turn.querySelector('ms-text-chunk .very-large-text-container');
                    if (rawContainer) {
                        extractedInfo.userText = rawContainer.textContent.trim();
                        dataWasUpdatedThisTime = true;
                    }
                }
            } else if (turnContainer.classList.contains('model')) {
                if (extractedInfo.type === 'unknown') extractedInfo.type = 'model';

                await expandThinkingSections(turn, index);

                if (!extractedInfo.thoughtText) {
                    const rawThought = turn.querySelector('ms-thought-chunk .very-large-text-container');
                    if (rawThought) {
                        const thoughtText = rawThought.textContent.trim();
                        if (thoughtText && thoughtText.length >= THOUGHT_MIN_LENGTH) {
                            extractedInfo.thoughtText = thoughtText;
                            dataWasUpdatedThisTime = true;
                        }
                    }
                }

                if (!extractedInfo.codeText) {
                    const codeChunk = turn.querySelector('ms-code-execution-chunk pre, .code-execution pre, .executable-code pre');
                    if (codeChunk) {
                        extractedInfo.codeText = codeChunk.textContent.trim();
                        dataWasUpdatedThisTime = true;
                    }
                }

                if (!extractedInfo.codeResultText) {
                    const resultChunk = turn.querySelector('ms-code-execution-result pre, .code-execution-result pre, .execution-result pre');
                    if (resultChunk) {
                        extractedInfo.codeResultText = resultChunk.textContent.trim();
                        dataWasUpdatedThisTime = true;
                    }
                }

                if (!extractedInfo.responseText) {
                    const responseChunks = Array.from(turn.querySelectorAll('.turn-content > ms-prompt-chunk'));
                    const responseTexts = responseChunks
                        .filter(chunk => !chunk.querySelector('ms-thought-chunk'))
                        .map(chunk => {
                            const rawContainer = chunk.querySelector('ms-text-chunk .very-large-text-container');
                            if (rawContainer) {
                                return rawContainer.textContent.trim();
                            }
                            // Rendered mode: convert HTML to Markdown (Optimizer UI engine)
                            return htmlToMarkdown(chunk).replace(/\n{3,}/g, '\n\n').trim() || chunk.innerText.trim();
                        })
                        .filter(text => text);

                    if (responseTexts.length > 0) {
                        extractedInfo.responseText = responseTexts.join('\n\n');
                        dataWasUpdatedThisTime = true;
                    } else if (!extractedInfo.thoughtText) {
                        const turnContent = turn.querySelector('.turn-content');
                        if (turnContent) {
                            extractedInfo.responseText = turnContent.innerText.trim();
                            dataWasUpdatedThisTime = true;
                        }
                    }
                }

                if (dataWasUpdatedThisTime) {
                    if (extractedInfo.codeText && !extractedInfo.responseText && !extractedInfo.thoughtText) {
                        extractedInfo.type = 'model_code';
                    } else if (extractedInfo.codeResultText && !extractedInfo.responseText && !extractedInfo.thoughtText && !extractedInfo.codeText) {
                        extractedInfo.type = 'model_code_result';
                    } else if (extractedInfo.thoughtText && extractedInfo.responseText) {
                        extractedInfo.type = 'model_thought_reply';
                    } else if (extractedInfo.responseText) {
                        extractedInfo.type = 'model_reply';
                    } else if (extractedInfo.thoughtText) {
                        extractedInfo.type = 'model_thought';
                    }
                }
            }

            if (dataWasUpdatedThisTime) {
                collectedDOMData.set(turnKey, extractedInfo);
                dataUpdatedInExistingTurn = true;
            }
        }

        return newlyFoundCount > 0 || dataUpdatedInExistingTurn;
    }

    //================================================================================
    // AI STUDIO DOM ENGINE (continued) — image collection, auto-scroll, payload
    //================================================================================

    function collectImagesFromTurnNode(turnNode) {
        const found = [];
        const seen = new Set();

        turnNode.querySelectorAll('img').forEach((img) => {
            const src = img.getAttribute('src') || img.src || '';
            if (!src || seen.has(src)) return;
            if (/favicon|avatar|profile[_-]?photo|\bicon\b|logo|spinner|loading/i.test(src)) return;

            const w = img.naturalWidth || img.clientWidth || 0;
            const h = img.naturalHeight || img.clientHeight || 0;
            if (w > 0 && h > 0 && (w < 24 || h < 24)) return; // skip tiny UI glyphs

            const isInline = /^(data:image\/|blob:)/i.test(src);
            if (!isInline && !looksLikeImageData(src)) return;

            seen.add(src);
            found.push({ src });
        });

        return found;
    }

    function collectDOMImagesFor(turnNode) {
        if (!turnNode) return;
        const found = collectImagesFromTurnNode(turnNode);
        if (!found.length) return;
        const existing = collectedDOMImages.get(turnNode) || [];
        const seen = new Set(existing.map(i => i.src));
        const merged = existing.slice();
        for (const img of found) {
            if (!seen.has(img.src)) {
                merged.push(img);
                seen.add(img.src);
            }
        }
        collectedDOMImages.set(turnNode, merged);
    }

    function collectAllVisibleDOMImages() {
        try {
            let count = 0;
            document.querySelectorAll('ms-chat-turn').forEach(collectDOMImagesFor);
            collectedDOMImages.forEach(list => { count += list.length; });
            log(`Image collection pass: ${count} image(s) recorded.`, 'info');
        } catch (error) {
            log(`Image collection failed: ${error.message}`, 'warn');
        }
    }

    // v2.7.0: virtualized feeds (Gemini web) show a loading bar while older
    // turns are fetched. "Height stable for one round" cannot tell "done"
    // from "batch in flight", so the old preload broke off early and the
    // export walked a half-loaded transcript (live report: "tries to scroll
    // up, gets stopped by google's loading bar, exports a half broken
    // export" — fixed manually by scrolling to top and WAITING).
    function visibleLazyLoader() {
        try {
            for (const el of document.querySelectorAll('[role="progressbar"], [aria-busy="true"], [class*="loading"], [class*="spinner"]')) {
                const r = el.getBoundingClientRect();
                if (r.width > 8 && r.height > 8) return true;
            }
        } catch (e) {}
        return false;
    }

    async function preloadHistory(scroller) {
        log("Preloading history by scrolling to top...");
        const isWindowScroller = (scroller === document.documentElement || scroller === document.body);
        const getScrollHeight = () => isWindowScroller ? document.documentElement.scrollHeight : scroller.scrollHeight;
        const getTop = () => isWindowScroller ? window.scrollY : scroller.scrollTop;
        const pinTop = () => {
            if (isWindowScroller) { window.scrollTo({ top: 0, behavior: 'instant' }); }
            else { scroller.scrollTo({ top: 0, behavior: 'instant' }); }
        };

        // Keep pinning to the top until the height is stable for TWO
        // consecutive rounds AND we are visually at the top AND no lazy-load
        // indicator is showing. Prepending content pushes us off the top, so
        // each round re-pins; that is exactly the manual fix users did.
        let lastHeight = -1;
        let stableRounds = 0;
        const ROUNDS = 45; // 45 x 1s worst case for very long lazy histories
        for (let i = 0; i < ROUNDS; i++) {
            pinTop();
            await delay(UPWARD_SCROLL_DELAY_MS);
            const h = getScrollHeight();
            if (h <= lastHeight + MIN_SCROLL_DISTANCE_THRESHOLD) stableRounds++;
            else stableRounds = 0;
            lastHeight = h;
            const loader = visibleLazyLoader();
            if (loader) stableRounds = 0;
            if (stableRounds >= 2 && getTop() <= 4 && !loader) {
                log(`History preloading stable at height: ${h}px`);
                return;
            }
        }
        log(`History preloading still busy after ${ROUNDS} rounds (${lastHeight}px) — continuing with what loaded.`, 'warn');
    }

    async function autoScrollAndCapture() {
        log("Starting auto-scroll...");
        isScrolling = true;
        collectedDOMData.clear();
        scrollCount = 0;

        const scroller = getScrollContainer();
        const isWindowScroller = (scroller === document.documentElement || scroller === document.body);

        if (isWindowScroller) { window.scrollBy(0, -10); }
        else { scroller.scrollTop -= 10; }
        await delay(100);

        await preloadHistory(scroller);

        let reachedEnd = false;
        const scrollIncrement = SCROLL_INCREMENT_INITIAL;
        // v2.7.0: total budget for lazy-load wait-outs in the walk, so a page
        // with a permanently visible spinner cannot stall the export forever.
        let lazyWaitBudget = 20000;

        await extractDOMDataIncremental();
        log(`Initial collection: ${collectedDOMData.size} messages`);

        while (scrollCount < MAX_SCROLL_ATTEMPTS && !reachedEnd && isScrolling) {
            if (abortController && abortController.signal.aborted) {
                log('Scroll aborted by user.', 'warn');
                isScrolling = false;
                break;
            }

            const currentTop = scroller.scrollTop;
            const clientHeight = scroller.clientHeight;
            const scrollHeight = scroller.scrollHeight;

            if (scrollCount > 0 && currentTop + clientHeight >= scrollHeight - BOTTOM_DETECTION_TOLERANCE) {
                log("Reached bottom of conversation", 'success');
                reachedEnd = true;
                break;
            }

            let intendedScrollTarget = currentTop + scrollIncrement;
            const maxPossibleScrollTop = scrollHeight - clientHeight;
            if (intendedScrollTarget > maxPossibleScrollTop) {
                intendedScrollTarget = maxPossibleScrollTop;
            }

            scroller.scrollTop = intendedScrollTarget;
            scrollCount++;

            await delay(SCROLL_DELAY_MS);

            const effectiveScrollTop = scroller.scrollTop;
            const actualScrolledDistance = effectiveScrollTop - currentTop;

            if (actualScrolledDistance < MIN_SCROLL_DISTANCE_THRESHOLD && scrollCount > 1) {
                // v2.7.0: virtualized feeds pause mid-walk while the next lazy
                // batch loads (Gemini's loading bar). A visible loader or a
                // growing height means "wait", not "end of conversation" —
                // the old code declared the end on the first stall and
                // produced half-broken exports. Wait it out (bounded), then
                // retry the same target; only a truly quiet feed ends here.
                let stalled = true;
                for (let w = 0; w < 25 && stalled && lazyWaitBudget > 0; w++) {
                    await delay(200);
                    lazyWaitBudget -= 200;
                    if (visibleLazyLoader()) { stalled = false; break; }
                    const after = isWindowScroller ? document.documentElement.scrollHeight : scroller.scrollHeight;
                    if (after > scrollHeight + MIN_SCROLL_DISTANCE_THRESHOLD) { stalled = false; break; }
                }
                if (stalled) {
                    log("Scroll effectively stopped, assuming end of conversation", 'success');
                    reachedEnd = true;
                    break;
                }
                scroller.scrollTop = intendedScrollTarget;
                await delay(SCROLL_DELAY_MS);
            }

            await extractDOMDataIncremental();

            if (scrollCount % 20 === 0) {
                updateDOMProgressTooltip();
            }
        }

        if (scrollCount >= MAX_SCROLL_ATTEMPTS) {
            log(`Reached maximum scroll attempts limit (${MAX_SCROLL_ATTEMPTS}).`, 'warn');
        }

        log("Performing final collection passes...");

        scroller.scrollTop = 0;
        await delay(FINAL_COLLECTION_DELAY_MS);
        await extractDOMDataIncremental();

        scroller.scrollTop = scroller.scrollHeight / 2;
        await delay(FINAL_COLLECTION_DELAY_MS);
        await extractDOMDataIncremental();

        scroller.scrollTop = scroller.scrollHeight;
        await delay(FINAL_COLLECTION_DELAY_MS);
        await extractDOMDataIncremental();

        log(`Final data collection complete. Total records: ${collectedDOMData.size}`, 'success');
        isScrolling = false;
        return !abortController?.signal.aborted;
    }

    function updateDOMProgressTooltip() {
        if (tooltipElement && downloadButton) {
            tooltipElement.textContent = `Extracting conversation...\nFound: ${collectedDOMData.size} messages\nClick to abort`;
        }
        // v2.2: show the live count on the button badge while extracting
        const badge = downloadButton && downloadButton.querySelector('.powerllm-fab-badge');
        if (badge && collectedDOMData.size > 0) {
            badge.textContent = String(collectedDOMData.size);
        }
    }

    //================================================================================
    // AI STUDIO: DOM DATA -> NORMALIZED CONVERSATION
    //================================================================================

    function buildConversationFromDOM() {
        if (collectedDOMData.size === 0) {
            return { error: 'No DOM data collected yet.\nRun a DOM export first (left-click the download button).' };
        }

        const sortedData = [];
        document.querySelectorAll('ms-chat-turn').forEach(turnNode => {
            if (collectedDOMData.has(turnNode)) {
                sortedData.push({ node: turnNode, data: collectedDOMData.get(turnNode) });
            }
        });

        if (sortedData.length === 0) {
            return { error: 'Collected DOM data no longer matches the page.\nRe-run a DOM extraction.' };
        }

        const conv = emptyConversation();
        conv.source = 'dom';
        conv.title = getAistudioPageTitle();
        conv.systemPrompt = getSystemInstructions();

        conv.messages = sortedData.map((item, i) => {
            const d = item.data;
            const images = (CONFIG.INCLUDE_IMAGES && item.node) ? (collectedDOMImages.get(item.node) || []).map(img => ({ kind: 'url', src: img.src })) : [];
            const record = {
                index: i + 1,
                role: d.type === 'user' ? 'user' : 'model',
                kind: 'user',
                text: d.userText || d.responseText || '',
                thinking: d.thoughtText || '',
                code: d.codeText || '',
                codeResult: d.codeResultText || '',
                images
            };
            if (d.type === 'user') {
                record.kind = 'user';
            } else if (d.type === 'model_thought') {
                record.kind = 'thinking';
            } else if (d.type === 'model_code' || d.type === 'model_code_result') {
                record.kind = 'code';
            } else {
                record.kind = 'response';
            }
            return record;
        });

        return { conv };
    }

    function getAistudioPageTitle() {
        const titleElement = document.querySelector('ms-playground-toolbar .page-title h1.mode-title, ms-toolbar .page-title h1.mode-title, .page-title h1, h1.mode-title');
        if (titleElement && titleElement.textContent.trim()) {
            return titleElement.textContent.trim();
        }
        return `AI_Studio_Export_${new Date().toISOString().slice(0, 10)}`;
    }

    //================================================================================
    // AI STUDIO: DOM EXTRACTION ORCHESTRATION (raw mode toggle + images)
    //================================================================================

    async function extractAistudioDOM() {
        abortController = new AbortController();

        const originalMode = detectCurrentMode();
        let modeWasToggled = false;

        try {
            // Disable turbo virtualization while extracting so all turns exist in DOM.
            // v2.2: also set `suspended` so the MutationObserver cannot re-prune
            // turns in the middle of the scroll — that race was dropping old chats
            // from exports when Turbo was on.
            const turboWasEnabled = Turbo.enabled;
            Turbo.suspended = true;
            if (turboWasEnabled) Turbo.restoreFullDOM();

            collectAllVisibleDOMImages();

            if (originalMode !== 'raw') {
                modeWasToggled = await toggleRawMode();
                if (!modeWasToggled) {
                    log("Failed to switch to Raw Mode, continuing anyway...", 'warn');
                }
            }

            if (abortController.signal.aborted) throw new Error("Aborted");

            const scrollSuccess = await autoScrollAndCapture();

            if (abortController.signal.aborted) {
                log('Extraction aborted by user. Discarding data.', 'warn');
                throw new Error("Aborted");
            }
            if (!scrollSuccess) {
                throw new Error("Scroll extraction failed.");
            }

            if (modeWasToggled) {
                await toggleRawMode();
                modeWasToggled = false;
            }

            collectAllVisibleDOMImages();

            const built = buildConversationFromDOM();
            if (built.error) throw new Error(built.error);

            if (turboWasEnabled) {
                Turbo.suspended = false;
                Turbo.optimizeDOM();
            }
            return built;
        } catch (error) {
            if (modeWasToggled) {
                await toggleRawMode();
            }
            Turbo.suspended = false;
            Turbo.optimizeDOM();
            throw error;
        }
    }

    //================================================================================
    // TURBO VIRTUALIZATION (Optimizer UI script — lag reducer for long chats)
    //================================================================================

    const Turbo = {
        enabled: CONFIG.TURBO_ENABLED && IS_AISTUDIO,
        suspended: false,   // v2.2: true while an export walks the DOM (no pruning races)
        BASE_MAX_VISIBLE: CONFIG.TURBO_MAX_VISIBLE || 35,
        MAX_VISIBLE: CONFIG.TURBO_MAX_VISIBLE || 35,
        MAX_CACHE: 50,
        hiddenMessages: [],
        detachedMessages: [],
        chatContainerRef: null,
        _convPath: null,
        _anchorEl: null,

        getMessages() {
            return Array.from(document.querySelectorAll('ms-chat-turn'));
        },

        // v2.7.0: conversation-switch purge. Turbo NEVER dropped state between
        // chats: detachedMessages from every old chat accumulated forever
        // (live report: "53 hidden → 453 between 4 chats"), and
        // restoreFullDOM() re-INJECTED all of them into the current chat's
        // container — hundreds of off-screen nodes "hooked to the same page",
        // i.e. the unbearable AI Studio lag. A switch is: URL pathname moved
        // AND the old first turn element is gone from the DOM (the SPA
        // re-rendered the transcript). First-send URL transitions keep the
        // same live DOM, so they never purge.
        maybePurge() {
            try {
                const path = location.pathname;
                if (this._convPath === null) {
                    this._convPath = path;
                    this._anchorEl = document.querySelector('ms-chat-turn');
                    return;
                }
                if (path === this._convPath) return;
                const first = document.querySelector('ms-chat-turn');
                const anchorGone = !this._anchorEl || !this._anchorEl.isConnected;
                if (anchorGone || !first) {
                    // unhide anything still connected; detached old-chat nodes
                    // are discarded, NOT re-inserted (they belong to another
                    // conversation and would corrupt this chat's DOM/export).
                    this.hiddenMessages.forEach(el => {
                        if (el.isConnected && el.style.display === 'none') el.style.display = '';
                    });
                    this.hiddenMessages = [];
                    this.detachedMessages = [];
                    this.MAX_VISIBLE = this.BASE_MAX_VISIBLE;
                    this.chatContainerRef = null;
                    log('Turbo: conversation switched — pruned-turn buffers cleared.', 'info');
                }
                this._convPath = path;
                this._anchorEl = first || this._anchorEl;
            } catch (e) {}
        },

        optimizeDOM() {
            if (!this.enabled || this.suspended || !IS_AISTUDIO) return;

            this.maybePurge();
            const messages = this.getMessages();

            if (messages.length <= this.MAX_VISIBLE) {
                messages.forEach(el => { if (el.style.display === 'none') el.style.display = ''; });
                this.hiddenMessages = [];
                return;
            }

            const toHide = messages.length - this.MAX_VISIBLE;
            this.hiddenMessages = [];

            messages.forEach((el, index) => {
                if (index < toHide) {
                    if (el.style.display !== 'none') el.style.display = 'none';
                    this.hiddenMessages.push(el);
                } else {
                    if (el.style.display === 'none') el.style.display = '';
                }
            });

            if (this.hiddenMessages.length > this.MAX_CACHE) {
                const excess = this.hiddenMessages.length - this.MAX_CACHE;
                const toPurge = this.hiddenMessages.slice(0, excess);
                toPurge.forEach(el => {
                    if (!this.chatContainerRef && el.parentNode) this.chatContainerRef = el.parentNode;
                    el.remove();
                    this.detachedMessages.push(el);
                });
                this.hiddenMessages = this.hiddenMessages.slice(excess);
            }
            updateTurboRestoreChip();
        },

        restoreFullDOM() {
            const currentMessages = this.getMessages();
            const referenceNode = currentMessages.length > 0 ? currentMessages[0] : null;
            const container = referenceNode ? referenceNode.parentNode : this.chatContainerRef;

            if (this.detachedMessages.length > 0 && container) {
                this.detachedMessages.forEach(el => {
                    if (referenceNode) container.insertBefore(el, referenceNode);
                    else container.appendChild(el);
                });
                this.detachedMessages = [];
            }
            this.getMessages().forEach(el => el.style.display = '');
            this.hiddenMessages = [];
            updateTurboRestoreChip();
        },

        updateRestoreBtnLabel() {
            const total = this.hiddenMessages.length + this.detachedMessages.length;
            updateTurboRestoreChip();
            if (typeof TurboUI !== 'undefined' && TurboUI.restoreBtn) {
                TurboUI.restoreBtn.textContent = `⬆ Restore (${total} buffered)`;
            }
        },

        attachObserver() {
            if (!IS_AISTUDIO) return;
            const observer = new MutationObserver(debounce(() => this.optimizeDOM(), 250));
            observer.observe(document.body, { childList: true, subtree: true });
            setTimeout(() => this.optimizeDOM(), 2000);
        }
    };

    // Optimizer UI script: collapse all open code blocks (keeps DOM light)
    let turboAutoCollapse = true;
    function collapseAllCode() {
        const openBtns = document.querySelectorAll('ms-code-block button[data-test-id="expand-icon-button"] span');
        let c = 0;
        openBtns.forEach(span => {
            if (span.textContent.trim() === 'expand_less') {
                const b = span.closest('button');
                if (b) { b.click(); c++; }
            }
        });
        return c;
    }

    //================================================================================
    // GENERIC DOM ENGINE — platform adapters (AfterChat / piknockyou exporter style:
    // per-site selectors + fallback chain). Produces the same normalized model.
    //================================================================================

    const SITE_ADAPTERS = {
        chatgpt: {
            turnSelector: '[data-testid*="conversation-turn"], article[data-testid]',
            userTurn: '[data-message-author-role="user"]',
            modelTurn: '[data-message-author-role="assistant"]',
            textSelector: '.markdown, .message-content, .markdown-container',
            titleFrom: 'title'
        },
        claude: {
            turnSelector: '[data-testid="user-message"], .font-claude-message, .font-claude',
            userTurn: '[data-testid="user-message"]',
            modelTurn: '.font-claude-message, .font-claude',
            textSelector: '[data-message-content="true"], .font-claude-message',
            titleFrom: 'title'
        },
        gemini: {
            turnSelector: '.query-content, .model-response-text, [data-message-content="true"]',
            userTurn: '.query-content',
            modelTurn: '.model-response-text',
            textSelector: '.query-text, .markdown, .response-container-content',
            titleFrom: 'title'
        },
        grok: {
            turnSelector: '[data-message-id], .message-bubble',
            userTurn: '.message-bubble.message-user, [class*="user"]',
            modelTurn: '.message-bubble.message-assistant, [class*="assistant"]',
            textSelector: '.message-content, .markdown-body',
            titleFrom: 'title'
        },
        deepseek: {
            turnSelector: '._7 _.message-row, .chat-message-item, [class*="message"]',
            userTurn: '.chat-message-item.user, [class*="user"]',
            modelTurn: '.chat-message-item.assistant, [class*="assistant"]',
            textSelector: '.markdown-body, .message-content',
            titleFrom: 'title'
        },
        qwen: {
            turnSelector: '[class*="message-item"], [class*="chat-message"]',
            userTurn: '[class*="message-item"][class*="user"]',
            modelTurn: '[class*="message-item"][class*="assistant"], [class*="message-item"][class*="ai"]',
            textSelector: '[class*="message-content"], .markdown-body',
            titleFrom: 'title'
        },
        zai: { // GLM / Z.ai — verified live 2026-12: turns are div#message-<uuid> ("-start"
              // anchor divs excluded); user turns carry .user-message; content roots are
              // .chat-user / .chat-assistant (.markdown-prose); scroller .chat-messages-dock-fade
            turnSelector: '[id^="message-"]:not([id$="-start"])',
            userTurn: '[id^="message-"].user-message',
            modelTurn: '[id^="message-"]:not([id$="-start"]):not(.user-message)',
            textSelector: '.chat-user, .chat-assistant',
            titleFrom: 'title'
        },
        chatglm: { // chatglm.cn shares the Zhipu codebase family — try the Z.ai pattern first
            turnSelector: '[id^="message-"]:not([id$="-start"]), [class*="message-item"], .chat-message-item',
            userTurn: '[id^="message-"].user-message, [class*="message-item"][class*="user"], .user-message',
            modelTurn: '[id^="message-"]:not(.user-message):not([id$="-start"]), [class*="message-item"][class*="assistant"], .ai-message',
            textSelector: '.chat-user, .chat-assistant, [class*="message-content"], .markdown-body, .answer',
            titleFrom: 'title'
        },
        kimi: {
            turnSelector: '[class*="chat-item"], [class*="message-item"]',
            userTurn: '[class*="chat-item"][class*="user"], [class*="message-item"][class*="user"]',
            modelTurn: '[class*="chat-item"][class*="assistant"], [class*="message-item"][class*="assistant"]',
            textSelector: '.markdown-body, [class*="message-content"]',
            titleFrom: 'title'
        },
        poe: {
            turnSelector: '[class*="message"], .chat-message',
            userTurn: '.message-pybot-human, [class*="human"]',
            modelTurn: '[class*="message"][class*="bot"], [class*="PoeMessage"]',
            textSelector: '[class*="message-content"], .markdown-body',
            titleFrom: 'title'
        },
        mistral: {
            turnSelector: '[class*="message"], [class*="chat-message"]',
            userTurn: '[class*="message"][class*="user"], [class*="message"][class*="from-user"]',
            modelTurn: '[class*="message"][class*="assistant"], [class*="message"][class*="bot"]',
            textSelector: '[class*="message-content"], .markdown-body',
            titleFrom: 'title'
        },
        copilot: {
            turnSelector: '[class*="message"], [data-content="ai-message"], [data-content="user-message"]',
            userTurn: '[data-content="user-message"], [class*="user"]',
            modelTurn: '[data-content="ai-message"], [class*="ai"], [class*="assistant"]',
            textSelector: '[class*="message-content"], .markdown, [class*="base"]',
            titleFrom: 'title'
        },
        pplx: {
            turnSelector: '[class*="message"], [data-testid="query"]',
            userTurn: '[data-testid="query"], [class*="user"]',
            modelTurn: '[class*="answer"], [class*="assistant"], [class*="response"]',
            textSelector: '[class*="message-content"], .prose, .markdown',
            titleFrom: 'title'
        },
        venice: {
            // v2.4.1 live-verified 2026-12-18 on venice.ai classic chat (chakra UI):
            // turns live under .chat-messages-content with data-message-id attrs;
            // user turns keep data-testid="user-message"; assistant turns render
            // markdown in .chat-assistant (agentic chat uses .chakra-card shells).
            turnSelector: '.chat-messages-content [data-message-id], [data-testid="user-message"], .chakra-card, [data-testid="assistant-message"]',
            userTurn: '[data-testid="user-message"]',
            modelTurn: '.chat-assistant, [data-testid="assistant-message"], [class*="assistant"]',
            textSelector: '[data-message-content="true"], .chat-user, .chat-assistant, .markdown-body',
            titleFrom: 'title'
        },
        duck: {
            turnSelector: '[class*="message"], .chat__msg',
            userTurn: '[class*="user"], .chat__msg--user',
            modelTurn: '[class*="bot"], [class*="assistant"], .chat__msg--bot',
            textSelector: '.chat__msg-text, [class*="message-content"], .markdown',
            titleFrom: 'title'
        },
        notrack: {
            turnSelector: '[class*="message"], [class*="chat-item"], [class*="bubble"]',
            userTurn: '[class*="user"], [class*="human"], [class*="self"]',
            modelTurn: '[class*="assistant"], [class*="bot"], [class*="ai"]',
            textSelector: '[class*="message-content"], .markdown-body, [class*="bubble"]',
            titleFrom: 'title'
        },
        metaai: {
            turnSelector: '[role="article"], [class*="msg"], [class*="message"]',
            userTurn: '[role="article"][class*="user"], [class*="msg"][class*="user"], [class*="outgoing"]',
            modelTurn: '[role="article"][class*="ai"], [class*="msg"][class*="ai"], [class*="incoming"]',
            textSelector: '[class*="msg"] [class*="text"], .markdown-body, [class*="message-content"]',
            titleFrom: 'title'
        },
        manus: {
            turnSelector: '[class*="message"], [class*="bubble"], [class*="chat-item"]',
            userTurn: '[class*="user"], [class*="human"], [class*="client"]',
            modelTurn: '[class*="assistant"], [class*="bot"], [class*="agent"]',
            textSelector: '[class*="message-content"], .markdown-body, [class*="bubble"]',
            titleFrom: 'title'
        },
        lmarena: {
            turnSelector: '[class*="message"], [class*="turn"], [class*="chat"]',
            userTurn: '[class*="user"], [class*="human"]',
            modelTurn: '[class*="assistant"], [class*="model"], [class*="bot"]',
            textSelector: '[class*="message-content"], .markdown-body, .prose',
            titleFrom: 'title'
        },
        orbio: {
            turnSelector: '[class*="message"], [class*="bubble"]',
            userTurn: '[class*="user"], [class*="human"]',
            modelTurn: '[class*="assistant"], [class*="bot"]',
            textSelector: '[class*="message-content"], .markdown-body, [class*="bubble"]',
            titleFrom: 'title'
        },
        genspark: {
            turnSelector: '[class*="message"], [class*="chat-item"], [class*="conversation-item"]',
            userTurn: '[class*="user"], [class*="human"]',
            modelTurn: '[class*="assistant"], [class*="agent"], [class*="bot"]',
            textSelector: '[class*="message-content"], .markdown-body',
            titleFrom: 'title'
        },
        storm: {
            turnSelector: '[class*="message"], [class*="chat-item"], article',
            userTurn: '[class*="user"], [class*="human"]',
            modelTurn: '[class*="assistant"], [class*="bot"], article',
            textSelector: '[class*="message-content"], .markdown-body, .prose, article',
            titleFrom: 'title'
        },
        notebooklm: {
            turnSelector: '.chat-query-text, .model-response-text, user-query, model-response',
            userTurn: '.chat-query-text, user-query, .query-text',
            modelTurn: '.model-response-text, model-response, .response-text',
            textSelector: '.query-text, .markdown, .response-container-content',
            titleFrom: 'title'
        },
        gamma: {
            // Gamma published/view pages: cards are slides (deck extractor in 18
            // handles these; adapter exists as DOM fallback)
            turnSelector: '[class*="card"], [data-testid*="card"], main [class*="page"]',
            userTurn: '[class*="prompt"]',
            modelTurn: '[class*="card"], main',
            textSelector: 'h1, h2, h3, p, li',
            titleFrom: 'title'
        },
        // v2.6 DOM adapters (sources: AI Conversation Navigator selector table,
        // inkpour fixtures, AfterChat adapter notes)
        huggingchat: {
            turnSelector: '[data-message-id]',
            userTurn: '[data-message-type="user"], [data-message-role="user"]',
            modelTurn: '[data-message-role="assistant"], [data-message-type="assistant"]',
            textSelector: 'div.prose, .markdown-body, p',
            titleFrom: 'title'
        },
        kagi: {
            turnSelector: '.msg, .message, .thread',
            userTurn: '.msg.user, [class*="user"]',
            modelTurn: '.msg.assistant, [class*="assistant"]',
            textSelector: '.markdown, .message-body',
            titleFrom: 'title'
        },
        characterai: {
            turnSelector: '[class*="msg"], [class*="message"]',
            userTurn: '[class*="user-msg"], .user-msg, [class*="user"]',
            modelTurn: '[class*="bot-msg"], .bot-msg, [class*="char"]',
            textSelector: '[class*="msg-content"], .markdown, p',
            titleFrom: 'title'
        },
        stepfun: {
            turnSelector: '[class*="chat-response-message"], [class*="message"]',
            userTurn: '[class*="chat-request-message"], [class*="user"]',
            modelTurn: '[class*="chat-response-message"], [class*="assistant"]',
            textSelector: '.markdown-body, [class*="message-content"]',
            titleFrom: 'title'
        },
        sakana: {
            turnSelector: '[class*="message"], [class*="msg"]',
            userTurn: '[class*="user"], [class*="human"]',
            modelTurn: '[class*="assistant"], [class*="model"]',
            textSelector: '.markdown, [class*="message-content"]',
            titleFrom: 'title'
        },
        gaim: {
            turnSelector: '[data-message-id], [class*="message"]',
            userTurn: '[data-message-role="user"], [class*="user"]',
            modelTurn: '[data-message-role="assistant"], [class*="assistant"]',
            textSelector: '[class*="message-content"], .markdown-body',
            titleFrom: 'title'
        },
        pi: {
            turnSelector: '.conversation > div, [data-role]',
            userTurn: '[data-role="human"]',
            modelTurn: '[data-role="pi"]',
            textSelector: 'p, [class*="message"]',
            titleFrom: 'title'
        },
        generic: {
            turnSelector: '[class*="message"], [class*="chat-item"], [class*="conversation-item"]',
            userTurn: '[class*="user"], [class*="human"]',
            modelTurn: '[class*="assistant"], [class*="bot"], [class*="model"]',
            textSelector: '[class*="message-content"], .markdown-body, [class*="bubble"]',
            titleFrom: 'title'
        }
    };

    function getAdapter() {
        return SITE_ADAPTERS[PLATFORM.id] || SITE_ADAPTERS.generic;
    }

    //================================================================================
    // GENERIC EXTRACTION PIPELINE
    //================================================================================

    const GENERIC_SCROLL_STEP = Math.max(500, 600);
    const GENERIC_SCROLL_WAIT_MS = 150;

    function findGenericScroller() {
        const chatTurn = document.querySelector('ms-chat-turn, [data-message-author-role], .query-content, .message-bubble, [class*="message-item"], [id^="message-"]:not([id$="-start"])');
        if (chatTurn) {
            let parent = chatTurn.parentElement;
            while (parent && parent !== document.body) {
                const style = window.getComputedStyle(parent);
                if (style.overflowY === 'auto' || style.overflowY === 'scroll') return parent;
                parent = parent.parentElement;
            }
        }
        return document.documentElement;
    }

    // Find the scroll container and scroll to top to load older messages
    // (RevivalStack Gemini auto-scroll + image-embed exporter stitched passes).
    async function genericScrollToTop(scroller) {
        let lastUp = -1;
        while (scroller.scrollTop > 0 && scroller.scrollTop !== lastUp) {
            lastUp = scroller.scrollTop;
            scroller.scrollTop -= 2000;
            await delay(50);
        }
        scroller.scrollTop = 0;
        await delay(500);
    }

    async function genericAutoScrollToBottom(scroller) {
        let lastScroll = -1;
        let maxScroll = scroller.scrollHeight - scroller.clientHeight;
        const scrollStep = Math.max(500, scroller.clientHeight * 0.85);
        let i = 0;
        while (scroller.scrollTop <= maxScroll && i < 1000) {
            i++;
            maxScroll = scroller.scrollHeight - scroller.clientHeight;
            if (scroller.scrollTop === lastScroll && scroller.scrollTop > 0) {
                await delay(300);
                maxScroll = scroller.scrollHeight - scroller.clientHeight;
                if (scroller.scrollTop >= maxScroll) break;
            }
            lastScroll = scroller.scrollTop;
            scroller.scrollTop += scrollStep;
            await delay(GENERIC_SCROLL_WAIT_MS);
        }
    }

    function detectGenericTurns(adapter) {
        let turns = [];
        try { turns = Array.from(document.querySelectorAll(adapter.turnSelector)); } catch (e) { /* ignore */ }

        // v2.2.1: strip container matches (an element that contains other matched
        // turns is a wrapper, not a turn — e.g. a chat dock with "message" in its
        // class). Otherwise the export gains phantom duplicate turns.
        if (turns.length > 1) {
            turns = turns.filter(el => !turns.some(o => o !== el && el.contains(o)));
        }

        if (turns.length === 0) {
            // fallback: any element containing a user/assistant marker
            const userEls = document.querySelectorAll(adapter.userTurn);
            const modelEls = document.querySelectorAll(adapter.modelTurn);
            const all = [...userEls, ...modelEls];
            turns = all.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1);
        }
        return turns;
    }

    function roleForGenericTurn(el, adapter) {
        try {
            if (el.matches(adapter.userTurn)) return 'user';
            if (el.matches(adapter.modelTurn)) return 'model';
            if (el.querySelector(adapter.userTurn)) return 'user';
            if (el.querySelector(adapter.modelTurn)) return 'model';
            if (el.matches('[data-message-author-role="user"], [data-turn-role="User"], [class*="user"]')) return 'user';
            if (el.matches('[data-message-author-role="assistant"], [data-turn-role="Model"], [class*="assistant"]')) return 'model';
        } catch (e) { /* ignore */ }
        return null;
    }

    function extractTextFromGenericTurn(el, adapter) {
        try {
            const container = el.querySelector(adapter.textSelector);
            if (container) {
                const __fnDefs = collectFootnotes(container);
                const md = (htmlToMarkdown(container).replace(/\n{3,}/g, '\n\n').trim() + (__fnDefs.length ? '\n\n' + __fnDefs.join('\n') : ''));
                if (md) return md;
            }
            const direct = htmlToMarkdown(el).replace(/\n{3,}/g, '\n\n').trim();
            if (direct) return direct;
        } catch (e) { /* ignore */ }
        return (el.innerText || el.textContent || '').trim();
    }

    function extractImagesFromGenericTurn(el) {
        const out = [];
        const seen = new Set();
        if (!CONFIG.INCLUDE_IMAGES) return out;
        try {
            el.querySelectorAll('img').forEach((img) => {
                const src = img.getAttribute('src') || img.src || '';
                if (!src || seen.has(src)) return;
                if (/favicon|avatar|profile[_-]?photo|\bicon\b|logo|spinner|loading/i.test(src)) return;
                const w = img.naturalWidth || img.clientWidth || 0;
                const h = img.naturalHeight || img.clientHeight || 0;
                if (w > 0 && h > 0 && (w < 24 || h < 24)) return;
                const isInline = /^(data:image\/|blob:)/i.test(src);
                if (!isInline && !looksLikeImageData(src)) return;
                seen.add(src);
                out.push({ kind: /^(data:image\/)/i.test(src) ? 'data' : 'url', src });
            });
        } catch (e) { /* ignore */ }
        return out;
    }

    function extractThinkingFromGenericTurn(el) {
        try {
            // Common thinking/reasoning containers across platforms
            const t = el.querySelector('ms-thought-chunk, [class*="thinking"], [class*="reasoning"], [data-testid*="thinking"], .hidden-thinking, details[class*="thought"]');
            if (t) {
                const txt = (t.innerText || t.textContent || '').trim();
                if (txt.length >= THOUGHT_MIN_LENGTH) return txt;
            }
        } catch (e) { /* ignore */ }
        return '';
    }

    //================================================================================
    // GENERIC: FULL EXTRACTION -> NORMALIZED CONVERSATION
    //================================================================================

    async function buildConversationFromGenericDOM() {
        const adapter = getAdapter();
        const scroller = findGenericScroller();
        const originalScrollPos = scroller.scrollTop;

        updateButtonState('WORKING');

        try {
            // Load full history: scroll to top (loads older turns), then to bottom.
            await genericScrollToTop(scroller);

            const seenNodes = new Set();
            const messages = [];
            const passes = CONFIG.GENERIC_PASSES || 2; // stitched multi-pass (image-embed exporter)

            for (let pass = 0; pass < passes; pass++) {
                if (pass > 0) {
                    await genericScrollToTop(scroller);
                    await genericAutoScrollToBottom(scroller);
                }
                const turns = detectGenericTurns(adapter);

                for (const el of turns) {
                    const role = roleForGenericTurn(el, adapter);
                    if (!role) continue;

                    const text = extractTextFromGenericTurn(el, adapter);
                    const thinking = role === 'model' ? extractThinkingFromGenericTurn(el) : '';
                    const images = extractImagesFromGenericTurn(el);

                    // Dedup by content+role (multi-pass may see the same node twice)
                    const sig = role + ':' + (text || '') + ':' + images.length;
                    const nodeKey = el;
                    if (seenNodes.has(nodeKey)) {
                        // merge images found in later passes
                        const existing = messages.find(m => m.node === el);
                        if (existing) {
                            const seenSrc = new Set(existing.images.map(i => i.src));
                            for (const img of images) if (!seenSrc.has(img.src)) existing.images.push(img);
                        }
                        continue;
                    }
                    seenNodes.add(nodeKey);

                    const record = {
                        node: el,
                        index: messages.length + 1,
                        role,
                        kind: role === 'user' ? 'user' : 'response',
                        text,
                        thinking,
                        code: '',
                        codeResult: '',
                        images
                    };
                    messages.push(record);
                }
            }

            // Final ordering: DOM document order
            // Final ordering: DOM document order (v2.2 fix: was passing the record
            // object instead of its node, which threw on every generic-DOM export)
            messages.sort((a, b) => {
                if (!a.node || !b.node) return 0;
                return (a.node.compareDocumentPosition(b.node) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
            });
            messages.forEach((m, i) => { m.index = i + 1; delete m.node; });

            const conv = emptyConversation();
            conv.source = 'dom';
            conv.title = getPageTitleGeneric();
            conv.messages = messages;
            conv.systemPrompt = getSystemInstructions();

            scroller.scrollTop = originalScrollPos;
            return { conv };
        } catch (e) {
            scroller.scrollTop = originalScrollPos;
            return { error: `Generic DOM extraction failed: ${e.message}` };
        } finally {
            updateButtonState('IDLE');
        }
    }

    function getPageTitleGeneric() {
        try {
            const t = document.title || '';
            // Strip platform suffixes like " | Claude", " - ChatGPT", " | Z.ai - ..." (RevivalStack idea)
            const cleaned = t
                .replace(/\s*[|·-]\s*(Z\.?ai|Zhipu|GLM|ChatGPT|Claude|Gemini|Grok|DeepSeek|Kimi|Mistral Le Chat?|Copilot|Perplexity|Poe|Venice|AI Studio|Duck\.ai)[^|]*$/i, '')
                .trim();
            if (cleaned && cleaned.length > 2) return cleaned;
        } catch (e) { /* ignore */ }
        return `Chat_Export_${new Date().toISOString().slice(0, 10)}`;
    }

    //================================================================================
    // MESSAGE PICKER DIALOG (base script v4.1) — visual selection with previews
    //================================================================================

    const PICKER_BADGE_LABELS = { user: 'USER', model: 'MODEL', thinking: 'THINK', code: 'CODE', response: 'MODEL' };

    function buildMessagePreviewList(conv) {
        if (!conv || !conv.messages || conv.messages.length === 0) return { ok: false, error: 'No messages detected yet — open a conversation first.' };
        const items = conv.messages.map((m, i) => ({
            index: m.index || i + 1,
            role: m.role,
            kind: m.kind || (m.role === 'user' ? 'user' : 'response'),
            text: m.text || m.thinking || m.code || m.codeResult || '',
            hasImages: (m.images || []).length > 0
        }));
        return { ok: true, source: `extraction source: ${conv.source}`, items };
    }

    function openMessagePickerDialog(conv, onApply) {
        const preview = buildMessagePreviewList(conv);
        if (!preview.ok) {
            showToast(preview.error.replace(/\n/g, ' '), 'error');
            return;
        }
        const items = preview.items;
        if (items.length === 0) {
            showToast('No messages detected yet — open a conversation first.', 'warn');
            return;
        }

        const picked = new Set();
        let startIdx = null;
        let endIdx = null;
        if (CONFIG.RANGE_MODE === 'specific') {
            CONFIG.RANGE_IDS.forEach(n => { if (n >= 1 && n <= items.length) picked.add(n); });
        } else if (CONFIG.RANGE_MODE === 'custom') {
            startIdx = Math.min(Math.max(parseInt(CONFIG.RANGE_START, 10) || 1, 1), items.length);
            const end = parseInt(CONFIG.RANGE_END, 10);
            endIdx = Number.isFinite(end) && end >= 1 ? Math.min(end, items.length) : items.length;
            if (endIdx < startIdx) endIdx = startIdx;
            for (let n = startIdx; n <= endIdx; n++) picked.add(n);
        }

        const overlay = document.createElement('div');
        overlay.className = 'msg-picker-overlay';
        const dialog = document.createElement('div');
        dialog.className = 'msg-picker';
        overlay.appendChild(dialog);

        const header = document.createElement('div');
        header.className = 'msg-picker-header';
        const title = document.createElement('span');
        title.className = 'msg-picker-title';
        title.textContent = 'Select messages';
        const source = document.createElement('span');
        source.className = 'msg-picker-source';
        source.textContent = `${items.length} detected (${preview.source})`;
        const tools = document.createElement('div');
        tools.className = 'msg-picker-tools';
        const countLabel = document.createElement('span');
        countLabel.className = 'msg-picker-count';
        const mkTool = (label, fn) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.textContent = label;
            b.addEventListener('click', (e) => { e.stopPropagation(); fn(); });
            tools.appendChild(b);
        };
        mkTool('All', () => { items.forEach(it => picked.add(it.index)); refresh(); });
        mkTool('None', () => { picked.clear(); startIdx = endIdx = null; refresh(); });
        mkTool('Invert', () => { items.forEach(it => picked.has(it.index) ? picked.delete(it.index) : picked.add(it.index)); refresh(); });
        header.appendChild(title);
        header.appendChild(countLabel);
        header.appendChild(source);
        header.appendChild(tools);
        dialog.appendChild(header);

        const list = document.createElement('div');
        list.className = 'msg-picker-list';
        const rowRefs = new Map();
        items.forEach(item => {
            const row = document.createElement('label');
            row.className = 'msg-picker-row';

            const box = document.createElement('input');
            box.type = 'checkbox';
            box.addEventListener('click', (e) => e.stopPropagation());
            box.addEventListener('change', () => {
                if (box.checked) picked.add(item.index); else picked.delete(item.index);
                refresh();
            });

            const num = document.createElement('span');
            num.className = 'msg-picker-num';
            num.textContent = `#${item.index}`;

            const badge = document.createElement('span');
            badge.className = `msg-picker-badge ${item.kind}`;
            badge.textContent = PICKER_BADGE_LABELS[item.kind] || 'MSG';

            const text = document.createElement('span');
            text.className = 'msg-picker-text';
            const shown = item.text ? firstSentencePreview(item.text) : '';
            text.textContent = shown || '[no text — images/code only]';
            text.title = item.text ? item.text.slice(0, 300) : '';

            const imgs = document.createElement('span');
            imgs.className = 'msg-picker-imgs';
            if (item.hasImages) imgs.textContent = '🖼';

            const mkSeBtn = (label, title2, fn) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'msg-picker-se';
                b.textContent = label;
                b.title = title2;
                b.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); fn(); });
                return b;
            };
            const sBtn = mkSeBtn('S', 'Export starts at this message', () => {
                startIdx = item.index;
                if (endIdx !== null && endIdx < startIdx) endIdx = startIdx;
                for (let n = startIdx; n <= (endIdx !== null ? endIdx : item.index); n++) picked.add(n);
                refresh();
            });
            const eBtn = mkSeBtn('E', 'Export ends at this message', () => {
                endIdx = item.index;
                if (startIdx !== null && startIdx > endIdx) startIdx = endIdx;
                for (let n = (startIdx !== null ? startIdx : 1); n <= endIdx; n++) picked.add(n);
                refresh();
            });

            row.appendChild(box);
            row.appendChild(num);
            row.appendChild(badge);
            row.appendChild(text);
            row.appendChild(imgs);
            row.appendChild(sBtn);
            row.appendChild(eBtn);
            list.appendChild(row);
            rowRefs.set(item.index, { row, box, sBtn, eBtn });
        });
        dialog.appendChild(list);

        const footer = document.createElement('div');
        footer.className = 'msg-picker-footer';
        const hint = document.createElement('span');
        hint.className = 'msg-picker-hint';
        hint.textContent = 'Tick boxes for specific messages, or press S then E on two rows to take the span between them.';
        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'msg-picker-btn';
        cancelBtn.textContent = 'Cancel';
        cancelBtn.addEventListener('click', () => close());
        const applyBtn = document.createElement('button');
        applyBtn.type = 'button';
        applyBtn.className = 'msg-picker-btn primary';
        applyBtn.textContent = 'Apply';
        applyBtn.addEventListener('click', () => {
            const ids = [...picked].sort((a, b) => a - b);
            if (ids.length === 0) {
                showToast('Nothing selected — tick at least one message.', 'warn');
                return;
            }
            const contiguous = ids.every((n, i) => i === 0 || n === ids[i - 1] + 1);
            const result = contiguous
                ? { mode: 'custom', start: ids[0], end: ids[ids.length - 1], ids }
                : { mode: 'specific', ids };
            close();
            onApply(result);
            const summary = result.mode === 'custom'
                ? `messages ${result.start}-${result.end}`
                : `${ids.length} message(s): ${compressIndices(ids)}`;
            showToast(`Range set: ${summary}`, 'success');
        });
        footer.appendChild(hint);
        footer.appendChild(cancelBtn);
        footer.appendChild(applyBtn);
        dialog.appendChild(footer);

        function refresh() {
            countLabel.textContent = `${picked.size} selected`;
            rowRefs.forEach((refs, index) => {
                refs.box.checked = picked.has(index);
                refs.row.classList.toggle('in-range', startIdx !== null && endIdx !== null && index >= startIdx && index <= endIdx);
                refs.row.classList.toggle('is-start', index === startIdx);
                refs.row.classList.toggle('is-end', index === endIdx);
                refs.sBtn.classList.toggle('active-s', index === startIdx);
                refs.eBtn.classList.toggle('active-e', index === endIdx);
            });
        }

        function close() {
            document.removeEventListener('keydown', onKey, true);
            overlay.remove();
        }

        function onKey(e) {
            if (e.key === 'Escape') { e.stopPropagation(); close(); }
        }

        overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(); });
        document.addEventListener('keydown', onKey, true);

        refresh();
        document.body.appendChild(overlay);
    }

    //================================================================================
    // WATCH MODE (Loominary-style): passively record every version of the
    // conversation — edits and regenerations included — into a local archive.
    //================================================================================

    const WATCH_KEY = 'powerllm_watch_archive_v1';

    const Watch = {
        enabled: false,
        observer: null,
        lastSignature: null,
        lastSnapshotAt: 0,
        snapshotTimer: null,

        start() {
            if (this.enabled) return;
            this.enabled = true;
            this.attach();
            showToast('Watch Mode enabled — recording versions in background.', 'success');
            log('Watch Mode started.', 'success');
        },

        stop() {
            this.enabled = false;
            if (this.observer) { this.observer.disconnect(); this.observer = null; }
            if (this.snapshotTimer) { clearTimeout(this.snapshotTimer); this.snapshotTimer = null; }
            showToast('Watch Mode disabled.', 'info');
            log('Watch Mode stopped.', 'info');
        },

        toggle() {
            if (this.enabled) this.stop(); else this.start();
        },

        attach() {
            // Debounced passive snapshot: any DOM change re-arms the timer.
            const arm = debounce(() => { this.takeSnapshot('auto'); }, 1500);
            this.observer = new MutationObserver((mutations) => {
                if (!this.enabled) return;
                arm();
            });
            this.observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        },

        // Signature = cheap change detector; skip snapshots when nothing changed.
        snapshotSignature(conv) {
            const parts = conv.messages.map(m => `${m.role}:${(m.text || '').length}:${(m.thinking || '').length}`).join('|');
            return `${conv.title}::${parts}`;
        },

        async takeSnapshot(reason) {
            try {
                const built = await captureCurrentConversation(false);
                if (built.error) return;
                const conv = built.conv;
                const sig = this.snapshotSignature(conv);
                if (sig === this.lastSignature) return;
                this.lastSignature = sig;
                this.lastSnapshotAt = Date.now();
                this.archive(conv, reason);
            } catch (e) {
                log(`Watch snapshot failed: ${e.message}`, 'warn');
            }
        },

        archive(conv, reason) {
            const archive = loadArchive();
            const entry = {
                id: `${PLATFORM.id}-${Date.now()}`,
                platform: PLATFORM.id,
                platformLabel: PLATFORM.label,
                title: conv.title,
                url: conv.url,
                capturedAt: new Date().toISOString(),
                reason: reason || 'manual',
                messageCount: conv.messages.length,
                version: (archive.filter(e => e.title === conv.title).length + 1),
                conversation: conv
            };
            archive.push(entry);
            saveArchive(archive);
            log(`Watch Mode archived v${entry.version} of "${conv.title}" (${entry.messageCount} messages, ${reason}).`, 'success');
        }
    };

    function loadArchive() {
        try {
            const raw = typeof GM_getValue === 'function' ? GM_getValue(WATCH_KEY, '[]') : '[]';
            const arr = JSON.parse(raw);
            return Array.isArray(arr) ? arr : [];
        } catch (e) {
            return [];
        }
    }

    function saveArchive(archive) {
        try {
            if (typeof GM_setValue === 'function') {
                GM_setValue(WATCH_KEY, JSON.stringify(archive.slice(-500))); // cap at 500 snapshots
            }
        } catch (e) {
            log(`Failed to save archive: ${e.message}`, 'error');
        }
    }

    //================================================================================
    // VAULT — search across the local archive (Loominary/Ophel Atlas style)
    //================================================================================

    function vaultSearch(query) {
        const archive = loadArchive();
        if (!query) return archive.slice().reverse();
        const q = query.toLowerCase();
        return archive.filter(e => {
            if ((e.title || '').toLowerCase().includes(q)) return true;
            if (String(e.platformLabel || '').toLowerCase().includes(q)) return true;
            return (e.conversation && e.conversation.messages || []).some(m =>
                ((m.text || '') + ' ' + (m.thinking || '')).toLowerCase().includes(q));
        }).reverse();
    }

    function vaultExportEntry(entryId, fmt) {
        const archive = loadArchive();
        const entry = archive.find(e => e.id === entryId);
        if (!entry) { showToast('Archive entry not found.', 'error'); return; }
        const conv = entry.conversation;
        const savedRangeMode = CONFIG.RANGE_MODE;
        const savedStart = CONFIG.RANGE_START;
        const savedEnd = CONFIG.RANGE_END;
        const savedIds = CONFIG.RANGE_IDS.slice();
        CONFIG.RANGE_MODE = 'all'; // export the archived snapshot in full
        buildExport(conv, fmt).then(payload => {
            if (payload.error) {
                showToast(payload.error, 'error');
            } else if (!payload.printed) {
                triggerDownload(payload.content, payload.filename, payload.mime);
                showToast(`Exported "${entry.title}" v${entry.version} from Vault (${formatSize(payload.content.length)}).`, 'success');
            }
        });
        CONFIG.RANGE_MODE = savedRangeMode;
        CONFIG.RANGE_START = savedStart;
        CONFIG.RANGE_END = savedEnd;
        CONFIG.RANGE_IDS = savedIds;
    }

    function vaultDeleteEntry(entryId) {
        const archive = loadArchive();
        const idx = archive.findIndex(e => e.id === entryId);
        if (idx === -1) return;
        archive.splice(idx, 1);
        saveArchive(archive);
        log('Vault entry deleted.', 'info');
    }

    function vaultClear() {
        saveArchive([]);
        showToast('Vault cleared.', 'info');
    }

    function vaultExportAllZIP() {
        const archive = loadArchive();
        if (archive.length === 0) { showToast('Vault is empty — nothing to export.', 'warn'); return; }
        const files = archive.map((e, i) => ({
            name: `${String(i + 1).padStart(3, '0')}-${safeFilename(e.title || 'chat', 'md').replace(/\.md$/, '')}/snapshot_v${e.version}_${e.capturedAt.replace(/[:]/g, '-')}.json`,
            data: JSON.stringify(e.conversation, null, 2)
        }));
        const blob = createZip(files);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = safeFilename(`PowerLLM_Vault_${archive.length}_snapshots`, 'zip');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 30000);
        showToast(`Vault exported: ${archive.length} snapshots as ZIP.`, 'success');
    }

    function openVaultDialog() {
        const archive = loadArchive();
        const overlay = document.createElement('div');
        overlay.className = 'msg-picker-overlay';
        const dialog = document.createElement('div');
        dialog.className = 'msg-picker vault-dialog';
        overlay.appendChild(dialog);

        // header with search box
        const header = document.createElement('div');
        header.className = 'msg-picker-header';
        const title = document.createElement('span');
        title.className = 'msg-picker-title';
        title.textContent = `Vault — ${archive.length} snapshot(s)`;
        const search = document.createElement('input');
        search.type = 'search';
        search.placeholder = 'Search all snapshots…';
        search.className = 'vault-search';
        header.appendChild(title);
        header.appendChild(search);
        dialog.appendChild(header);

        const list = document.createElement('div');
        list.className = 'msg-picker-list';
        dialog.appendChild(list);

        const footer = document.createElement('div');
        footer.className = 'msg-picker-footer';
        const hint = document.createElement('span');
        hint.className = 'msg-picker-hint';
        hint.textContent = 'Snapshots recorded by Watch Mode. Export any as MD/JSON, or download all as ZIP.';
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'msg-picker-btn';
        clearBtn.textContent = 'Clear Vault';
        clearBtn.addEventListener('click', () => {
            if (confirm('Delete ALL archived snapshots? This cannot be undone.')) {
                vaultClear();
                close();
            }
        });
        const zipBtn = document.createElement('button');
        zipBtn.type = 'button';
        zipBtn.className = 'msg-picker-btn primary';
        zipBtn.textContent = 'Export All (ZIP)';
        zipBtn.addEventListener('click', () => vaultExportAllZIP());
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'msg-picker-btn';
        closeBtn.textContent = 'Close';
        closeBtn.addEventListener('click', () => close());
        footer.appendChild(hint);
        footer.appendChild(clearBtn);
        footer.appendChild(zipBtn);
        footer.appendChild(closeBtn);
        dialog.appendChild(footer);

        function render(query) {
            list.textContent = '';
            const entries = vaultSearch(query);
            if (entries.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'vault-empty';
                empty.textContent = 'No snapshots found. Enable Watch Mode to record conversation versions automatically.';
                list.appendChild(empty);
                return;
            }
            for (const e of entries) {
                const row = document.createElement('div');
                row.className = 'vault-row';

                const num = document.createElement('span');
                num.className = 'msg-picker-num';
                num.textContent = `v${e.version}`;
                const badge = document.createElement('span');
                badge.className = 'msg-picker-badge response';
                badge.textContent = (e.platformLabel || '').toUpperCase();
                const text = document.createElement('span');
                text.className = 'msg-picker-text';
                text.textContent = `${e.title} — ${e.messageCount} msgs — ${new Date(e.capturedAt).toLocaleString()}`;
                text.title = `captured: ${e.reason}`;

                const mdBtn = document.createElement('button');
                mdBtn.type = 'button';
                mdBtn.className = 'msg-picker-se';
                mdBtn.textContent = 'MD';
                mdBtn.addEventListener('click', (ev) => { ev.stopPropagation(); vaultExportEntry(e.id, 'md'); });

                const jsonBtn = document.createElement('button');
                jsonBtn.type = 'button';
                jsonBtn.className = 'msg-picker-se';
                jsonBtn.textContent = 'JSON';
                jsonBtn.addEventListener('click', (ev) => { ev.stopPropagation(); vaultExportEntry(e.id, 'json'); });

                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'msg-picker-se';
                delBtn.textContent = '✕';
                delBtn.addEventListener('click', (ev) => { ev.stopPropagation(); vaultDeleteEntry(e.id); render(search.value); });

                row.appendChild(num);
                row.appendChild(badge);
                row.appendChild(text);
                row.appendChild(mdBtn);
                row.appendChild(jsonBtn);
                row.appendChild(delBtn);
                list.appendChild(row);
            }
        }

        search.addEventListener('input', debounce(() => render(search.value), 200));

        function close() {
            document.removeEventListener('keydown', onKey, true);
            overlay.remove();
        }
        function onKey(ev) { if (ev.key === 'Escape') { ev.stopPropagation(); close(); } }

        overlay.addEventListener('mousedown', (ev) => { if (ev.target === overlay) close(); });
        document.addEventListener('keydown', onKey, true);

        render('');
        document.body.appendChild(overlay);
        setTimeout(() => { try { search.focus(); } catch (e) {} }, 100);
    }

    //================================================================================
    // EXPORT ORCHESTRATOR — one entry point for every export action
    //================================================================================

    // Capture the current conversation. v2 chain: native API engine first (when
    // available and enabled), then NetSniffer capture (unknown platforms), then
    // the platform's DOM engine. ShadowStore turns are merged into DOM results so
    // exports stay complete even while Turbo prunes the DOM.
    async function captureCurrentConversation(interactive = true) {
        if (IS_AISTUDIO && CONFIG.EXTRACTION_MODE === 'xhr') {
            return buildConversationFromXHR();
        }
        if (IS_AISTUDIO) {
            try {
                return await extractAistudioDOM();
            } catch (e) {
                if (e.message === 'Aborted') return { error: 'Aborted' };
                return { error: e.message };
            }
        }

        // v2: Venice native engine (encrypted IndexedDB + nacl secretbox)
        if (PLATFORM.id === 'venice') {
            try {
                const v = await VeniceApi.build();
                if (v && v.conv && v.conv.messages.length > 0) return v;
                if (v && v.error) log(`Venice engine: ${v.error}`, 'warn');
            } catch (e) { log(`Venice engine failed: ${e.message}`, 'warn'); }
        }

        // v2: Gamma decks (published/view pages) — dedicated deck extractor
        if (typeof GammaDeck !== 'undefined' && GammaDeck.isGammaPage && GammaDeck.isGammaPage()) {
            try {
                const g = await GammaDeck.extractDeck();
                if (g && g.conv) return g;
                if (g && g.error) showToast(g.error, 'warn');
            } catch (e) { log(`Gamma engine failed: ${e.message}`, 'warn'); }
        }

        // v2: NotebookLM gets its dedicated chat+artifacts engine.
        if (PLATFORM.id === 'notebooklm') {
            try {
                const nb = await NotebookLM.build();
                if (nb && nb.conv && nb.conv.messages.length > 0) return nb;
                if (nb && nb.error) log(`NotebookLM engine: ${nb.error}`, 'warn');
            } catch (e) { log(`NotebookLM engine failed: ${e.message}`, 'warn'); }
        }

        // v2: API-first for platforms with native engines (unless user forced DOM).
        if (CONFIG.EXTRACTION_MODE !== 'dom' && hasNativeApiEngine()) {
            const built = await buildConversationFromAPI();
            if (built && built.conv) {
                // v2.3 z.ai fix: `general_agent` chats persist only the ROOT user
                // message in chat.history — the assistant turns live in the DOM.
                // A 1-message API result must be merged with the DOM walk, not
                // shipped as-is (this was the "only exported the first message" bug).
                if (PLATFORM.id === 'zai' && built.conv.messages.length < 2) {
                    log(`Z.ai API chain has ${built.conv.messages.length} message(s) — merging with DOM turns.`, 'info');
                    const merged = await mergeApiWithDomConversation(built.conv);
                    if (merged) return { conv: merged };
                }
                return built;
            }
        }

        // v2: NetSniffer capture for unknown platforms (notrack, meta.ai, manus,
        // lmarena, orbio, genspark, storm, venice, poe, copilot, pplx…)
        if (CONFIG.EXTRACTION_MODE !== 'dom' && isSnifferPlatform() && NetSniffer.buffer.size > 0) {
            try {
                const sniffed = await NetSniffer.build();
                if (sniffed && sniffed.conv && sniffed.conv.messages.length > 0) {
                    log(`NetSniffer export: ${sniffed.conv.messages.length} messages from ${sniffed.conv.url}`, 'success');
                    return sniffed;
                }
                if (sniffed && sniffed.error) log(`NetSniffer: ${sniffed.error}`, 'warn');
            } catch (e) { log(`NetSniffer export failed: ${e.message}`, 'warn'); }
        }

        // DOM engine with ShadowStore merge. v2.2: suspend turbo pruning and restore
        // the full DOM first so the export walk sees every turn (the ShadowStore
        // merge below still re-adds anything that was pruned mid-session).
        const turboWasOn = GenericTurbo.enabled;
        if (turboWasOn) {
            GenericTurbo.suspended = true;
            GenericTurbo.restoreFullDOM();
        }
        let result;
        try {
            const domBuilt = await buildConversationFromGenericDOM();
            if (domBuilt && domBuilt.conv) {
                domBuilt.conv = GenericTurbo.mergeIntoConv(domBuilt.conv);
            }
            result = domBuilt;
        } finally {
            GenericTurbo.suspended = false;
            if (turboWasOn) GenericTurbo.optimizeDOM(true); // v2.7.0 force: re-prune after the export restore
        }
        return result;
    }

    // Detect the message count for labels (XHR capture or DOM turns).
    function detectMessageCount() {
        if (IS_AISTUDIO && CONFIG.EXTRACTION_MODE === 'xhr') {
            if (capturedChatData) {
                try {
                    const root = capturedChatData[0];
                    const history = findHistoryRecursive(root, 0, true);
                    if (history) {
                        return { count: history.filter(isTurn).length, source: 'XHR capture' };
                    }
                } catch (e) { /* fall through */ }
            }
            return { count: 0, source: 'no XHR data yet' };
        }
        if (IS_AISTUDIO) {
            return { count: document.querySelectorAll('ms-chat-turn').length, source: 'DOM visible turns' };
        }
        const adapter = getAdapter();
        let turns = 0;
        try { turns = document.querySelectorAll(adapter.turnSelector).length; } catch (e) {}
        return { count: turns, source: 'DOM turns' };
    }

    // v2.3: z.ai API+DOM merge — API gives authoritative title/author/model, the
    // DOM walk gives the full turn list (general_agent chats keep only the root
    // user message server-side). Dedup by normalized text so the root user
    // message (both sources) is not exported twice.
    async function mergeApiWithDomConversation(apiConv, domBuilder = buildConversationFromGenericDOM) {
        let domConv = null;
        try {
            const domBuilt = await domBuilder();
            domConv = domBuilt && domBuilt.conv;
        } catch (e) {
            log(`z.ai merge: DOM walk failed (${e.message}) — using API messages only.`, 'warn');
            domConv = null;
        }
        try {
            if (!domConv || !domConv.messages || domConv.messages.length === 0) {
                // No DOM turns available: keep the API messages as-is.
                const out = emptyConversation();
                out.source = 'api';
                out.title = (apiConv.title || '').trim();
                out.author = apiConv.author || '';
                out.url = apiConv.url;
                out.messages = apiConv.messages.map(m => Object.assign({}, m));
                out.messages.forEach((m, i) => { m.index = i + 1; });
                return apiConv.messages.length > 0 ? out : null;
            }

            // v2.3.1: the DOM renders the same message with attachment chips
            // ("file.user.js JS 137.8 KB") prefixed to the text, and truncated
            // long messages with a "Show full message" affordance — so exact-key
            // dedup missed the ROOT user message and appended it again at the
            // END of the export. Match by role with prefix/containment tolerance,
            // keep the DOM rendering (chips + inline images), and slot genuinely
            // API-only turns (early history the DOM no longer shows) at the FRONT,
            // not the end, since the API chain is chronological from the root.
            const normFull = (s) => String(s || '').replace(/\s+/g, ' ').trim();
            const MIN_CONTAIN = 24; // avoid false hits on very short texts

            const domMsgs = domConv.messages.map(m => Object.assign({}, m));

            const apiOnly = [];
            const domSeen = new Set(); // indexes of domMsgs claimed by an API match
            for (const am of apiConv.messages) {
                const aFull = normFull(am.text);
                let matchedIdx = -1;
                for (let i = 0; i < domMsgs.length; i++) {
                    if (domMsgs[i].role !== am.role || domSeen.has(i)) continue;
                    const dFull = normFull(domMsgs[i].text);
                    if (aFull === dFull) { matchedIdx = i; break; }
                    // prefix/containment tolerance (attachment chips or truncation)
                    if (aFull.length >= MIN_CONTAIN && dFull.length >= MIN_CONTAIN &&
                        (dFull.includes(aFull) || aFull.includes(dFull))) { matchedIdx = i; break; }
                }
                if (matchedIdx >= 0) {
                    domSeen.add(matchedIdx);
                    // enrich the DOM record with API-only metadata
                    const dm = domMsgs[matchedIdx];
                    if (!dm.model && am.model) dm.model = am.model;
                    if (!dm.timestamp && am.timestamp) dm.timestamp = am.timestamp;
                } else {
                    apiOnly.push(Object.assign({}, am));
                }
            }

            const out = emptyConversation();
            out.source = 'api+dom';
            out.title = (apiConv.title || domConv.title || '').trim() || domConv.title;
            out.author = apiConv.author || '';
            out.url = apiConv.url || domConv.url;
            // chronological: API-only early turns first, then the DOM walk
            out.messages = [...apiOnly, ...domMsgs];
            out.messages.forEach((m, i) => { m.index = i + 1; });
            return out;
        } catch (e) {
            log(`z.ai API+DOM merge failed: ${e.message}`, 'warn');
            return null;
        }
    }

    // Build ZIP package: export file + images as separate entries (Ophel Atlas style)
    async function buildZipExport(conv) {
        const meta = prepareMessageList(conv.messages);
        const files = [];
        const fmt = CONFIG.FORMAT === 'pdf' ? 'md' : CONFIG.FORMAT;

        const payload = await buildExport(conv, fmt === 'pdf' ? 'md' : fmt);
        if (payload.error) return payload;
        if (payload.printed) return { error: 'PDF opens a print dialog; use ZIP with a file format instead.' };

        const baseName = (payload.filename || 'export.md').replace(/\.[^.]+$/, '');
        files.push({ name: `${baseName}.${extForFormat(fmt)}`, data: payload.content });

        // Collect and dedup all images; embed or link them as files in the zip
        const imgDir = 'images';
        const seen = new Set();
        let n = 0;
        for (const msg of meta.list) {
            if (!CONFIG.INCLUDE_IMAGES || !msg.images) continue;
            for (const ref of msg.images) {
                if (seen.has(ref.src)) continue;
                seen.add(ref.src);
                n++;
                let ext = 'png';
                let dataPromise = null;
                if (ref.kind === 'data') {
                    const m = ref.src.match(/^data:image\/([a-z0-9+.-]+);base64,(.*)$/is);
                    if (m) { ext = m[1].replace('svg+xml', 'svg'); dataPromise = Promise.resolve(m[2]); }
                } else if (ref.kind === 'url' && CONFIG.IMAGE_EMBED) {
                    dataPromise = imageToDataUrl(ref.src).then(d => d ? d.split(',')[1] : null);
                }
                if (!dataPromise) continue;
                const b64 = await dataPromise;
                if (!b64) continue;
                const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
                files.push({ name: `${imgDir}/image_${String(n).padStart(3, '0')}.${ext}`, data: bytes });
            }
        }

        // Also include the JSON sidecar for portability
        files.push({ name: `${baseName}.json`, data: generateJSON(conv, meta) });

        return { ok: true, zip: createZip(files), imageCount: n, baseName };
    }

    async function exportCurrentConversation() {
        if (await streamingGuardBlocksExport()) {
            showToast('Export cancelled — response still streaming.', 'warn');
            updateButtonState('IDLE');
            return;
        }
        updateButtonState('WORKING');
        try {
            const built = await enrichWithArtifacts(await captureCurrentConversation(true));
            if (built.error) {
                showToast(built.error, 'error');
                updateButtonState('ERROR');
                return;
            }
            const conv = built.conv;
            if (CONFIG.FORMAT === 'zip') {
                const zr = await buildZipExport(conv);
                if (zr.error) { showToast(zr.error, 'error'); updateButtonState('ERROR'); return; }
                const url = URL.createObjectURL(zr.zip);
                const a = document.createElement('a');
                a.href = url;
                a.download = safeFilename(zr.baseName || 'PowerLLM_Export', 'zip');
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(() => URL.revokeObjectURL(url), 30000);
                showToast(`ZIP exported (${zr.imageCount} image(s) included).`, 'success');
                updateButtonState('SUCCESS');
                return;
            }
            const payload = await buildExport(conv, CONFIG.FORMAT);
            if (payload.error) {
                showToast(payload.error, 'error');
                updateButtonState('ERROR');
                return;
            }
            if (payload.printed) {
                showToast(payload.customMsg || 'Print dialog opened — choose "Save as PDF".', 'success');
                updateButtonState('SUCCESS');
                return;
            }
            triggerDownload(payload.content, payload.filename, payload.mime);
            showToast(`Exported ${payload.meta.list.length} of ${payload.meta.total} messages (${formatSize(payload.content.length)}).`, 'success');
            updateButtonState('SUCCESS');
        } catch (e) {
            showToast(`Export failed: ${e.message}`, 'error');
            updateButtonState('ERROR');
        }
    }

    async function copyExportMarkdown() {
        const built = await enrichWithArtifacts(await captureCurrentConversation(true));
        if (built.error) { showToast(built.error, 'error'); return; }
        const payload = await buildExport(built.conv, 'md');
        if (payload.error) { showToast(payload.error, 'error'); return; }
        try {
            await copyTextToClipboard(payload.content);
            showToast(`Copied ${payload.meta.list.length} of ${payload.meta.total} messages (${formatSize(payload.content.length)}) to clipboard.`, 'success');
        } catch (e) {
            showToast(`Clipboard copy failed: ${e.message}`, 'error');
        }
    }

    async function exportConversationJSON() {
        const built = await enrichWithArtifacts(await captureCurrentConversation(true));
        if (built.error) { showToast(built.error, 'error'); return; }
        const payload = await buildExport(built.conv, 'json');
        if (payload.error) { showToast(payload.error, 'error'); return; }
        triggerDownload(payload.content, payload.filename, 'application/json;charset=utf-8');
        showToast(`JSON exported (${payload.meta.list.length} of ${payload.meta.total} messages, ${formatSize(payload.content.length)}).`, 'success');
    }

    //================================================================================
    // HOTKEYS (Lanforia-style: Alt+M markdown, Alt+J JSON, Alt+C collapse, Alt+E export)
    //================================================================================

    window.addEventListener('keydown', (e) => {
        if (!e.altKey || e.ctrlKey || e.metaKey) return;

        const active = document.activeElement;
        if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) return;

        if (e.key === 'm' || e.key === 'M') {
            e.preventDefault(); e.stopPropagation();
            exportCurrentConversation();
        } else if (e.key === 'j' || e.key === 'J') {
            e.preventDefault(); e.stopPropagation();
            exportConversationJSON();
        } else if (e.key === 'b' || e.key === 'B') {
            e.preventDefault(); e.stopPropagation();
            openBranchExplorer();
        } else if (e.key === 'c' || e.key === 'C') {
            e.preventDefault(); e.stopPropagation();
            if (IS_AISTUDIO) {
                const c = collapseAllCode();
                showToast(`Collapsed ${c} code block(s).`, 'info');
            }
        }
    });

    // Base-script quick export: Ctrl+Shift+E = quick markdown export
    window.addEventListener('keydown', (e) => {
        if (!(e.ctrlKey || e.metaKey) || !e.shiftKey) return;
        if (e.key !== 'E' && e.key !== 'e') return;

        const active = document.activeElement;
        if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) return;

        e.preventDefault();
        e.stopPropagation();
        hideTooltip();
        if (isScrolling) {
            abortDOMExtraction();
        } else {
            processAndDownload();
        }
    });

    function abortDOMExtraction() {
        if (abortController) {
            abortController.abort();
        }
        isScrolling = false;
        log('Extraction aborted by user.', 'warn');
        updateButtonState('IDLE');
    }

    async function processAndDownload() {
        if (await streamingGuardBlocksExport()) { showToast('Export cancelled — response still streaming.', 'warn'); return; }
        await exportCurrentConversation();
    }

    //================================================================================
    // TOOLTIP (base script)
    //================================================================================

    let downloadButton = null;
    let downloadIcon = null;
    let tooltipElement = null;
    let currentTooltipTarget = null;

    function getTooltipElement() {
        if (tooltipElement && document.body.contains(tooltipElement)) {
            return tooltipElement;
        }
        tooltipElement = document.createElement('div');
        tooltipElement.id = 'powerllm-tooltip';
        document.body.appendChild(tooltipElement);
        return tooltipElement;
    }

    function positionAndShowTooltip(targetElement, message) {
        const tooltip = getTooltipElement();
        tooltip.textContent = message;
        currentTooltipTarget = targetElement;

        tooltip.classList.remove('pos-top', 'pos-bottom', 'visible');

        const btnRect = targetElement.getBoundingClientRect();
        const btnCenterX = btnRect.left + btnRect.width / 2;

        tooltip.style.display = 'block';
        tooltip.style.visibility = 'hidden';

        const tooltipWidth = tooltip.offsetWidth;
        const tooltipHeight = tooltip.offsetHeight;

        const MARGIN = 8;
        const GAP = 12;

        let left = btnCenterX - (tooltipWidth / 2);
        left = Math.max(MARGIN, Math.min(window.innerWidth - tooltipWidth - MARGIN, left));

        const topCandidate = btnRect.top - tooltipHeight - GAP;
        const bottomCandidate = btnRect.bottom + GAP;

        let top;
        let placement;

        if (topCandidate >= MARGIN) {
            top = topCandidate;
            placement = 'pos-top';
        } else {
            top = bottomCandidate;
            placement = 'pos-bottom';
            // bottom placement must not overflow the viewport either (v2.2)
            if (top + tooltipHeight > window.innerHeight - MARGIN) {
                top = Math.max(MARGIN, window.innerHeight - tooltipHeight - MARGIN);
            }
        }

        tooltip.classList.add(placement);

        const arrowX = btnCenterX - left;
        const arrowClamped = Math.max(10, Math.min(tooltipWidth - 10, arrowX));
        tooltip.style.setProperty('--tooltip-arrow-left', `${arrowClamped}px`);

        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;

        tooltip.style.visibility = '';
        tooltip.offsetHeight; // Force reflow
        tooltip.classList.add('visible');
    }

    function showTooltip(targetElement, customText = null) {
        if (currentTooltipTarget && currentTooltipTarget !== targetElement) {
            hideTooltip();
        }
        const message = customText || 'Left-click: export this chat (MD · JSON · TXT · CSV · HTML · PDF · ZIP)\nRight-click: settings (ranges, picker, images, Vault)\nAlt+M: MD · Alt+J: JSON · Ctrl+Shift+E: quick MD';
        positionAndShowTooltip(targetElement, message);
    }

    function hideTooltip(owner = null) {
        if (owner && currentTooltipTarget && owner !== currentTooltipTarget) return;
        if (tooltipElement) {
            tooltipElement.classList.remove('visible');
        }
        currentTooltipTarget = null;
    }

    //================================================================================
    // TURBO RESTORE CHIP (v2.2) — appears above the download button while Turbo is
    // pruning, showing how many older turns are hidden/buffered; click restores the
    // newest batch (GenericTurbo.restoreBatch) or everything (AI Studio Turbo).
    //================================================================================

    function getActiveTurbo() {
        if (IS_AISTUDIO) return Turbo.enabled ? Turbo : null;
        return GenericTurbo.enabled ? GenericTurbo : null;
    }

    function updateTurboRestoreChip() {
        const chip = document.getElementById('powerllm-turbo-chip');
        if (!chip) return;
        const engine = getActiveTurbo();
        const hidden = engine ? (engine.hiddenMessages.length + engine.detachedMessages.length) : 0;
        if (!engine || engine.suspended || hidden === 0) {
            chip.style.display = 'none';
            return;
        }
        chip.textContent = `⬆ ${hidden} pruned — restore`;
        chip.style.display = 'block';
        if (downloadButton) {
            const rect = downloadButton.getBoundingClientRect();
            const cw = chip.offsetWidth;
            let left = rect.left + rect.width / 2 - cw / 2;   // centered above the button
            left = Math.max(8, Math.min(window.innerWidth - cw - 8, left));
            chip.style.left = `${left}px`;
            chip.style.top = `${Math.max(8, rect.top - 34)}px`;
        }
    }

    function handleTurboRestoreClick() {
        const engine = getActiveTurbo();
        if (!engine) return;
        if (typeof engine.restoreBatch === 'function') engine.restoreBatch();
        else engine.restoreFullDOM();
        updateTurboRestoreChip();
    }

    //================================================================================
    // FLOATING BUTTON (branded rounded-square dock tile + draggable + 6-point snap)
    //================================================================================

    // Dock positions (v2.2: 6 snap points — 4 corners + the two vertical edges'
    // midpoints; the default docks the button to the right edge, out of the way
    // of chat input boxes at the bottom and toolbars at the top).
    const CORNERS = {
        'top-left':      { left: '20px', top: '80px', right: '', bottom: '' },
        'top-right':     { right: '20px', top: '80px', left: '', bottom: '' },
        'middle-left':   { left: '14px', top: 'calc(50% - 25px)', right: '', bottom: '' },
        'middle-right':  { right: '14px', top: 'calc(50% - 25px)', left: '', bottom: '' },
        'bottom-left':   { left: '20px', bottom: '80px', right: '', top: '' },
        'bottom-right':  { right: '20px', bottom: '80px', left: '', top: '' }
    };

    // v2.7.2: per-site positions. The same {x, y} lands differently on every
    // site (layout, zoom, viewport size), so a drag saves under the current
    // hostname; the pre-v2.7.2 global FAB_POS stays as each site's fallback
    // until that site gets its own drag. "Link all" (userscript menu) reverts
    // to one shared position for every site.
    function fabSiteKey() {
        return location.hostname.replace(/^www\./, '');
    }
    function getFabPos() {
        if (CONFIG.FAB_POS_LINKED) return CONFIG.FAB_POS;
        return CONFIG.FAB_POS_SITES[fabSiteKey()] || CONFIG.FAB_POS;
    }
    function saveFabPos(x, y) {
        if (CONFIG.FAB_POS_LINKED) CONFIG.FAB_POS = { x, y };
        else CONFIG.FAB_POS_SITES[fabSiteKey()] = { x, y };
        saveSettings();
    }
    function toggleFabPosLink() {
        const fab = document.getElementById('powerllm-fab');
        // seed the destination slot with the on-screen spot so the button never jumps
        let cur = fab && fab.style.left !== '' && fab.style.top !== ''
            ? { x: parseFloat(fab.style.left), y: parseFloat(fab.style.top) }
            : getFabPos();
        CONFIG.FAB_POS_LINKED = !CONFIG.FAB_POS_LINKED;
        if (cur && Number.isFinite(cur.x) && Number.isFinite(cur.y)) {
            if (CONFIG.FAB_POS_LINKED) CONFIG.FAB_POS = { x: cur.x, y: cur.y };
            else CONFIG.FAB_POS_SITES[fabSiteKey()] = { x: cur.x, y: cur.y };
        }
        saveSettings();
        if (fab) applyButtonPosition(fab);
        showToast(CONFIG.FAB_POS_LINKED
            ? 'FAB position: linked — one spot for every site.'
            : `FAB position: per-site — other sites keep their own.`, 'info');
    }

    function applyButtonPosition(btn) {
        // v2.7.0: a free position saved after a drag wins; the corner config
        // is the default and the reset state. Both are clamped to the viewport
        // so a position saved on a big window stays reachable on a small one.
        const pos = getFabPos();
        if (pos && typeof pos.x === 'number') {
            const x = Math.max(8, Math.min(window.innerWidth - 58, pos.x));
            const y = Math.max(8, Math.min(window.innerHeight - 58, pos.y));
            Object.assign(btn.style, { left: `${x}px`, top: `${y}px`, right: '', bottom: '' });
            return;
        }
        const corner = CORNERS[CONFIG.BUTTON_CORNER] || CORNERS['bottom-right'];
        Object.assign(btn.style, corner);
    }

    // Brand glyph (v2.2): download arrow into a tray, drawn inline so the button
    // reads as PowerLLM rather than a plain emoji.
    const FAB_ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4.5v10.5m0 0-4.2-4.2M12 15l4.2-4.2" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 19.5h13" stroke="#a9c9ff" stroke-width="2.2" stroke-linecap="round"/></svg>';
    const FAB_ICON_SPINNER = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8.5" stroke="rgba(255,255,255,0.25)" stroke-width="2.4"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" stroke="#fbbc04" stroke-width="2.4" stroke-linecap="round"/></svg>';

    // v2.7.2: Mascot Mode (userscript menu) — Agetha's own badge replaces the
    // dock tile's face. Inline copy of assets/mascot.svg (ids namespaced
    // powerllm-mascot-* so nothing on the host page can collide).
    const FAB_ICON_MASCOT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="PowerLLM Agetha Mascot Logo"><defs><linearGradient id="powerllm-mascot-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1b3d"/><stop offset="1" stop-color="#1249a8"/></linearGradient><clipPath id="powerllm-mascot-clip"><rect x="1" y="1" width="62" height="62" rx="14.5"/></clipPath></defs><rect x="1" y="1" width="62" height="62" rx="14.5" fill="url(#powerllm-mascot-bg)"/><g clip-path="url(#powerllm-mascot-clip)"><path d="M0 16 L64 16 L64 64 L0 64 Z" fill="#09295c"/><path d="M8 64 L7 43 Q6 23 12 14 L52 14 Q58 23 57 43 L56 64 Z" fill="#dcf0ff"/><path d="M0 21 L9 19 L7 34 L2 42 L0 40 Z" fill="#009be6"/><path d="M55 19 L64 17 L64 42 L58 38 L57 30 Z" fill="#009be6"/><path d="M0 0 L22 0 L18 22 L9 25 L0 24 Z" fill="#2f86f6"/><path d="M0 13 L14 20 M8 18 L4 24" stroke="#092e6e" stroke-width="0.9" stroke-linecap="round"/><path d="M19 0 L64 0 L64 21 L57 28 L53 21 L46 30 L40 22 L33 33 L26 22 L18 28 L14 21 Z" fill="#00ccff"/><path d="M19 9 L57 14 M39 0 L35 23" stroke="#06528f" stroke-width="0.9" stroke-linecap="round"/><path d="M55 5 L64 0 L64 16 L57 14 Z" fill="#8efbff"/><g transform="translate(38.5, 10.5) rotate(10)"><path d="M-2.2 4 h14.9" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round"/><rect x="0" y="0" width="10.5" height="8" rx="2" fill="#081633" stroke="#ffffff" stroke-width="0.95"/><path d="M5.25 1.5 v3.1 M3.6 3.2 L5.25 4.8 L6.9 3.2" stroke="#00f5e0" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M2.6 6.2 h5.3" stroke="#a9c9ff" stroke-width="0.95" stroke-linecap="round"/></g><g transform="translate(15.5, 34.5) rotate(20)"><path d="M-6.4 0 L6.4 0 C6.4 8.2, -6.4 8.2, -6.4 0 Z" fill="#00f5e0" stroke="#08204a" stroke-width="1.45" stroke-linejoin="round"/></g><g transform="translate(48.5, 34.5) rotate(-20)"><path d="M-6.4 0 L6.4 0 C6.4 8.2, -6.4 8.2, -6.4 0 Z" fill="#00f5e0" stroke="#08204a" stroke-width="1.45" stroke-linejoin="round"/></g><path d="M21 46 Q32 45.4 43 46 C43 63, 21 63, 21 46 Z" fill="#00f5e0" stroke="#08204a" stroke-width="1.45" stroke-linejoin="round"/></g><rect x="1" y="1" width="62" height="62" rx="14.5" fill="none" stroke="#2f86f6" stroke-width="1.2" opacity="0.7"/></svg>';
    function currentFabIcon() { return CONFIG.MASCOT_MODE ? FAB_ICON_MASCOT : FAB_ICON_SVG; }

    function createFloatingButton() {
        if (document.getElementById('powerllm-fab')) return;
        if (!document.body) return;

        const fab = document.createElement('div');
        fab.id = 'powerllm-fab';
        fab.title = 'PowerLLM — Ultimate AI Chat Exporter';

        const icon = document.createElement('span');
        icon.className = 'powerllm-fab-icon';
        TT.setHTML(icon, currentFabIcon()); // TT-safe: AI Studio blocks raw innerHTML SVG
        if (CONFIG.MASCOT_MODE) fab.classList.add('powerllm-mascot');
        fab.appendChild(icon);

        const badge = document.createElement('span');
        badge.className = 'powerllm-fab-badge';
        badge.dataset.initials = PLATFORM.id === 'aistudio' ? 'AIS' : PLATFORM.label.slice(0, 3).toUpperCase();
        badge.textContent = badge.dataset.initials;
        fab.appendChild(badge);

        applyButtonPosition(fab);

        // v2.7.0: keep a dragged position inside the viewport on window resizes
        window.addEventListener('resize', debounce(() => {
            if (getFabPos()) applyButtonPosition(fab);
        }, 300));

        fab.addEventListener('click', (e) => {
            if (e.button !== 0) return;
            // v2.7.1: a finished DRAG is not a tap. The old handler only
            // CHECKED the flag but nothing ever set it, so releasing a drag
            // fell through to here and EXPORTED the chat (live report:
            // "dragging the button to a new place also... exports the chat").
            if (fab.dragged) { fab.dragged = false; return; }
            hideTooltip();
            if (isScrolling) abortDOMExtraction();
            else processAndDownload();
        });

        fab.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            e.stopPropagation();
            hideTooltip();
            SettingsPanel.toggle(fab);
        });

        fab.addEventListener('mouseenter', () => {
            if (isScrolling) {
                showTooltip(fab, `Extracting conversation...\nFound: ${collectedDOMData.size} messages\nClick to abort`);
            } else {
                showTooltip(fab);
            }
        });
        fab.addEventListener('mouseleave', () => hideTooltip(fab));

        // v2.7.1: POINTER-based dragging (mouse + touch in one path — the old
        // mouse-only handlers made mobile dragging impossible: touchmove
        // scrolled the page, and a touch drag synthesized a click on release).
        // touch-action:none in the CSS keeps the finger gesture on the button.
        let isDragging = false;
        let startX = 0, startY = 0;
        let moved = false;

        fab.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            isDragging = true;
            moved = false;
            startX = e.clientX;
            startY = e.clientY;
            fab.dragged = false;
            try { if (fab.setPointerCapture) fab.setPointerCapture(e.pointerId); } catch (err) {}
            // mouse only: block text-selection drags. NOT touch — canceling
            // pointerdown there would kill the synthesized tap-to-export.
            if (e.pointerType === 'mouse') e.preventDefault();
        });

        const onPointerMove = (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
            if (moved) {
                fab.dragged = true; // set DURING the drag: the click after release must not export
                fab.style.transition = 'none';
                fab.style.right = 'auto';
                fab.style.bottom = 'auto';
                fab.style.left = `${Math.max(8, Math.min(window.innerWidth - 48, e.clientX - 18))}px`;
                fab.style.top = `${Math.max(8, Math.min(window.innerHeight - 48, e.clientY - 18))}px`;
            }
        };
        const onPointerUp = () => {
            if (!isDragging) return;
            isDragging = false;
            if (moved) {
                // v2.7.0: FREE positioning (live request: "drag it wherever we
                // want, save that pos"). The button stays exactly where
                // dropped (viewport-clamped) and the position persists; reset
                // via the userscript menu.
                const rect = fab.getBoundingClientRect();
                const x = Math.max(8, Math.min(window.innerWidth - rect.width - 8, rect.left));
                const y = Math.max(8, Math.min(window.innerHeight - rect.height - 8, rect.top));
                saveFabPos(x, y);
                fab.style.left = `${x}px`;
                fab.style.top = `${y}px`;
                showToast(CONFIG.FAB_POS_LINKED
                    ? 'Position saved for all sites (linked) — reset via the userscript menu.'
                    : `Position saved for ${fabSiteKey()} — other sites keep theirs.`, 'info');
            }
        };
        // capture retargets moves outside the button to the fab; the document
        // listeners cover browsers where capture is unavailable (double
        // delivery is idempotent)
        fab.addEventListener('pointermove', onPointerMove);
        fab.addEventListener('pointerup', onPointerUp);
        fab.addEventListener('pointercancel', () => {
            if (!isDragging) return;
            isDragging = false;
            applyButtonPosition(fab); // aborted drag: snap back to the saved spot
        });
        document.addEventListener('pointermove', onPointerMove);
        document.addEventListener('pointerup', onPointerUp);

        document.body.appendChild(fab);
        downloadButton = fab;
        downloadIcon = icon;

        // Turbo restore chip (v2.2): sits just above the button while pruning
        const turboChip = document.createElement('div');
        turboChip.id = 'powerllm-turbo-chip';
        turboChip.addEventListener('click', (e) => {
            e.stopPropagation();
            handleTurboRestoreClick();
        });
        document.body.appendChild(turboChip);

        if (!CONFIG.HINT_DISMISSED) {
            setTimeout(() => showExportHint(fab), 900);
        }
    }

    function getFabStatusBadge() {
        if (!downloadButton) return null;
        let badge = downloadButton.querySelector('#powerllm-fab-status-badge');
        if (!badge) {
            badge = document.createElement('span');
            badge.id = 'powerllm-fab-status-badge';
            badge.style.cssText = 'position:absolute;top:-4px;left:-4px;width:15px;height:15px;border-radius:50%;background:#1e1f22;border:1px solid rgba(255,255,255,0.22);display:none;align-items:center;justify-content:center;font-size:10px;line-height:1;font-weight:700;pointer-events:none;z-index:2;box-shadow:0 1px 4px rgba(0,0,0,0.45);';
            downloadButton.appendChild(badge);
        }
        return badge;
    }

    function updateButtonState(state) {
        if (!downloadButton || !downloadIcon) return;
        downloadButton.style.opacity = '1';
        downloadButton.style.cursor = 'pointer';
        // Always keep the main FAB icon intact (never replace or spin it)
        downloadIcon.classList.remove('spinning');
        downloadIcon.style.color = '';
        TT.setHTML(downloadIcon, currentFabIcon());

        const badge = getFabStatusBadge();
        switch (state) {
            case 'WORKING':
                if (badge) {
                    TT.setHTML(badge, FAB_ICON_SPINNER);
                    badge.style.color = '';
                    badge.style.display = 'flex';
                    badge.classList.add('spinning');
                }
                break;
            case 'SUCCESS':
                if (badge) {
                    badge.classList.remove('spinning');
                    badge.textContent = '✓';
                    badge.style.color = '#6fe39b';
                    badge.style.display = 'flex';
                }
                setTimeout(() => updateButtonState('IDLE'), 3000);
                break;
            case 'ERROR':
                if (badge) {
                    badge.classList.remove('spinning');
                    badge.textContent = '✕';
                    badge.style.color = '#ff9c93';
                    badge.style.display = 'flex';
                }
                setTimeout(() => updateButtonState('IDLE'), 3000);
                break;
            default:
                if (badge) {
                    badge.classList.remove('spinning');
                    badge.style.display = 'none';
                    badge.textContent = '';
                }
                // restore the platform badge if a live extraction count replaced it
                const idleBadge = downloadButton.querySelector('.powerllm-fab-badge');
                if (idleBadge && idleBadge.dataset.initials) idleBadge.textContent = idleBadge.dataset.initials;
        }
    }

    //================================================================================
    // HINT BANNER (base script, first-run)
    //================================================================================

    function showExportHint(fab) {
        if (CONFIG.HINT_DISMISSED) return;
        if (document.getElementById('powerllm-hint')) return;
        if (!fab) return;

        const hint = document.createElement('div');
        hint.id = 'powerllm-hint';

        const title = document.createElement('div');
        title.className = 'hint-title';
        title.textContent = '💡 PowerLLM installed';
        hint.appendChild(title);

        const text = document.createElement('div');
        text.className = 'hint-text';
        text.textContent = `Left-click to export this chat (MD, JSON, TXT, CSV, HTML, PDF, ZIP). Right-click the button for settings: ranges, picker, thinking, images, Watch Mode, Vault.`;
        hint.appendChild(text);

        const footer = document.createElement('div');
        footer.className = 'hint-footer';

        const label = document.createElement('label');
        label.className = 'hint-checkbox-label';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = 'powerllm-hint-dismiss';
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode("Don't show again"));
        footer.appendChild(label);

        const closeBtn = document.createElement('button');
        closeBtn.className = 'hint-close';
        closeBtn.textContent = 'Got it';
        footer.appendChild(closeBtn);
        hint.appendChild(footer);

        document.body.appendChild(hint);

        // Place relative to the button using the banner's real measured size and
        // clamp it inside the viewport so it is never cut off (v2.2 fix).
        const rect = fab.getBoundingClientRect();
        const hw = hint.offsetWidth;
        const hh = hint.offsetHeight;
        const M = 12, GAP = 10;
        let left = rect.left - hw - GAP;               // prefer beside the button
        if (left < M) left = Math.min(rect.left, window.innerWidth - hw - M);
        left = Math.max(M, left);
        let top = rect.top + rect.height / 2 - hh / 2; // vertically centered on the button
        top = Math.max(M, Math.min(window.innerHeight - hh - M, top));
        hint.style.top = `${top}px`;
        hint.style.left = `${left}px`;

        const closeHint = () => {
            if (checkbox.checked) {
                CONFIG.HINT_DISMISSED = true;
                saveSettings();
            }
            hint.style.animation = 'none';
            hint.style.opacity = '0';
            hint.style.transform = 'translateY(-10px)';
            hint.style.transition = 'opacity 0.2s, transform 0.2s';
            setTimeout(() => hint.remove(), 200);
        };

        closeBtn.addEventListener('click', closeHint);

        const outsideClickHandler = (e) => {
            if (!hint.contains(e.target) && e.target !== fab && !fab.contains(e.target)) {
                closeHint();
                document.removeEventListener('mousedown', outsideClickHandler);
            }
        };
        setTimeout(() => {
            document.addEventListener('mousedown', outsideClickHandler);
        }, 300);

        setTimeout(() => {
            if (document.getElementById('powerllm-hint')) closeHint();
        }, 20000);
    }

    //================================================================================
    // GLOBAL STYLES (GM_addStyle when granted; scoped class names to avoid site conflicts)
    //================================================================================

    function installStyles() {
        const css = `
                /* Floating action button (v2.2: branded rounded-square dock tile) */
                #powerllm-fab {
                    position: fixed;
                    width: 46px;
                    height: 46px;
                    border-radius: 14px;
                    background: linear-gradient(145deg, #2f86f6 0%, #1a5bc0 55%, #12469e 100%);
                    border: 1px solid rgba(255, 255, 255, 0.28);
                    color: #fff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    z-index: ${Z_INDEX};
                    box-shadow: 0 6px 18px rgba(18, 73, 168, 0.45), 0 2px 6px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25);
                    user-select: none;
                    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
                    font-family: system-ui, sans-serif;
                    touch-action: none; /* v2.7.1: touch drags move the button, not the page */
                }
                #powerllm-fab:hover {
                    background: linear-gradient(145deg, #4a97f8 0%, #2467d2 55%, #1a55b4 100%);
                    transform: scale(1.06);
                    box-shadow: 0 8px 22px rgba(18, 73, 168, 0.55), 0 2px 8px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.3);
                }
                #powerllm-fab:active { transform: scale(0.94); }
                #powerllm-fab .powerllm-fab-icon { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 16px; line-height: 1; }
                #powerllm-fab .powerllm-fab-icon svg { width: 24px; height: 24px; display: block; }
                #powerllm-fab .powerllm-fab-icon.spinning { animation: powerllm-spin 1s linear infinite; display: inline-block; }
                #powerllm-fab #powerllm-fab-status-badge svg { width: 11px; height: 11px; display: block; }
                #powerllm-fab #powerllm-fab-status-badge.spinning svg { animation: powerllm-spin 1s linear infinite; transform-origin: center; }
                @keyframes powerllm-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                #powerllm-fab .powerllm-fab-badge {
                    position: absolute;
                    bottom: -6px;
                    right: -8px;
                    font-size: 8px;
                    font-weight: 700;
                    background: #0b1e3c;
                    color: #8ab4f8;
                    border: 1px solid #3c6ac0;
                    border-radius: 7px;
                    padding: 1px 5px;
                    letter-spacing: 0.5px;
                    font-variant-numeric: tabular-nums;
                    pointer-events: none;
                }
                /* v2.7.2: Mascot Mode — Agetha's own badge (rounded, gradient,
                   border ring) replaces the tile; the site-agnostic drop
                   shadow stays so she still reads as a floating button. */
                #powerllm-fab.powerllm-mascot { background: transparent; border-color: transparent; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35); }
                #powerllm-fab.powerllm-mascot:hover { background: transparent; }
                #powerllm-fab.powerllm-mascot .powerllm-fab-icon { width: 46px; height: 46px; }
                #powerllm-fab.powerllm-mascot .powerllm-fab-icon svg { width: 46px; height: 46px; border-radius: 14px; display: block; }

                /* Turbo restore chip (v2.2) */
                #powerllm-turbo-chip {
                    position: fixed;
                    display: none;
                    background: #202124;
                    border: 1px solid #5f6368;
                    color: #8ab4f8;
                    font-size: 11px;
                    font-weight: 600;
                    font-family: system-ui, Roboto, sans-serif;
                    padding: 4px 10px;
                    border-radius: 12px;
                    cursor: pointer;
                    z-index: ${Z_INDEX};
                    box-shadow: 0 2px 8px rgba(0,0,0,0.35);
                    user-select: none;
                    white-space: nowrap;
                }
                #powerllm-turbo-chip:hover { background: #2d2e31; border-color: #8ab4f8; }

                /* Tooltip */
                #powerllm-tooltip {
                    position: fixed;
                    background: #303134;
                    border: 1px solid #5f6368;
                    border-radius: 4px;
                    padding: 6px 10px;
                    font-family: system-ui, Roboto, sans-serif;
                    font-size: 11px;
                    font-weight: 500;
                    color: #e8eaed;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                    z-index: ${Z_INDEX};
                    pointer-events: none;
                    opacity: 0;
                    visibility: hidden;
                    transition: opacity 0.1s ease, visibility 0.1s ease;
                    white-space: pre-line;
                    text-align: center;
                    line-height: 1.45;
                    max-width: 320px;
                }
                #powerllm-tooltip.visible { opacity: 1; visibility: visible; }
                #powerllm-tooltip::before, #powerllm-tooltip::after {
                    content: '';
                    position: absolute;
                    left: var(--tooltip-arrow-left, 50%);
                    transform: translateX(-50%);
                    width: 0; height: 0;
                }
                #powerllm-tooltip.pos-top::before {
                    bottom: -6px;
                    border-left: 6px solid transparent;
                    border-right: 6px solid transparent;
                    border-top: 6px solid #5f6368;
                }
                #powerllm-tooltip.pos-top::after {
                    bottom: -5px;
                    border-left: 5px solid transparent;
                    border-right: 5px solid transparent;
                    border-top: 5px solid #303134;
                }
                #powerllm-tooltip.pos-bottom::before {
                    top: -6px;
                    border-left: 6px solid transparent;
                    border-right: 6px solid transparent;
                    border-bottom: 6px solid #5f6368;
                }
                #powerllm-tooltip.pos-bottom::after {
                    top: -5px;
                    border-left: 5px solid transparent;
                    border-right: 5px solid transparent;
                    border-bottom: 5px solid #303134;
                }

                /* Toasts */
                .powerllm-toast {
                    position: fixed;
                    left: 50%;
                    bottom: 28px;
                    transform: translateX(-50%) translateY(12px);
                    background: #303134;
                    border: 1px solid #5f6368;
                    color: #e8eaed;
                    padding: 10px 16px;
                    border-radius: 8px;
                    font-family: system-ui, Roboto, sans-serif;
                    font-size: 12px;
                    font-weight: 500;
                    z-index: ${Z_INDEX};
                    box-shadow: 0 4px 16px rgba(0,0,0,0.4);
                    opacity: 0;
                    transition: opacity 0.25s ease, transform 0.25s ease;
                    max-width: min(80vw, 480px);
                    text-align: center;
                    white-space: pre-line;
                    pointer-events: none;
                }
                .powerllm-toast.visible { opacity: 1; transform: translateX(-50%) translateY(0); }
                .powerllm-toast.success { border-color: #34a853; }
                .powerllm-toast.error { border-color: #ea4335; }

                /* First-run hint */
                #powerllm-hint {
                    position: fixed;
                    background: #1a73e8;
                    color: #fff;
                    padding: 12px 16px;
                    border-radius: 10px;
                    font-family: system-ui, Roboto, sans-serif;
                    font-size: 13px;
                    z-index: ${Z_INDEX - 1};
                    box-shadow: 0 4px 16px rgba(0,0,0,0.3);
                    line-height: 1.5;
                    max-width: 340px;
                    max-height: calc(100vh - 24px);
                    overflow-y: auto;
                    overflow-wrap: break-word;
                    animation: powerllmHintIn 0.3s ease-out;
                }
                @keyframes powerllmHintIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
                #powerllm-hint .hint-title { font-weight: 600; margin-bottom: 6px; }
                #powerllm-hint .hint-text { margin-bottom: 12px; opacity: 0.95; }
                #powerllm-hint .hint-footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
                #powerllm-hint .hint-checkbox-label { display: flex; align-items: center; gap: 6px; font-size: 11px; opacity: 0.85; cursor: pointer; user-select: none; }
                #powerllm-hint .hint-checkbox-label input { cursor: pointer; accent-color: #fff; width: 14px; height: 14px; }
                #powerllm-hint .hint-close {
                    background: rgba(255,255,255,0.2);
                    border: none;
                    color: #fff;
                    padding: 6px 14px;
                    border-radius: 4px;
                    font-size: 12px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background 0.2s;
                }
                #powerllm-hint .hint-close:hover { background: rgba(255,255,255,0.3); }

                /* Message picker + vault dialog (page level, not shadow) */
                .msg-picker-overlay {
                    position: fixed;
                    inset: 0;
                    z-index: ${Z_INDEX};
                    background: rgba(0, 0, 0, 0.55);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                @keyframes msgPickerIn { from { opacity: 0; transform: scale(0.96) translateY(6px); } to { opacity: 1; transform: none; } }
                .msg-picker {
                    width: min(620px, 94vw);
                    max-height: 82vh;
                    background: #202124;
                    border: 1px solid #5f6368;
                    border-radius: 10px;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    font-size: 12px;
                    color: #e8eaed;
                    font-family: system-ui, Roboto, Arial, sans-serif;
                    animation: msgPickerIn 0.14s ease-out;
                }
                .msg-picker-header { padding: 10px 14px; border-bottom: 1px solid #5f6368; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
                .msg-picker-title { font-weight: 600; font-size: 13px; }
                .msg-picker-source { color: #9aa0a6; font-style: italic; margin-left: auto; font-size: 10px; }
                .msg-picker-tools { display: flex; gap: 6px; }
                .msg-picker-tools button { background: transparent; border: 1px solid #5f6368; color: #8ab4f8; border-radius: 4px; padding: 2px 10px; cursor: pointer; font-size: 11px; }
                .msg-picker-tools button:hover { border-color: #8ab4f8; }
                .msg-picker-count { color: #9aa0a6; min-width: 90px; text-align: right; }
                .msg-picker-list { overflow-y: auto; flex: 1; min-height: 0; padding: 4px 0; }
                .msg-picker-list::-webkit-scrollbar { width: 10px; }
                .msg-picker-list::-webkit-scrollbar-thumb { background: #5f6368; border-radius: 5px; }
                .msg-picker-list::-webkit-scrollbar-thumb:hover { background: #80868b; }
                .msg-picker-row { display: flex; align-items: center; gap: 8px; padding: 5px 14px; cursor: pointer; border-left: 3px solid transparent; user-select: none; }
                .msg-picker-row:hover { background: #2d2e31; }
                .msg-picker-row.in-range { background: rgba(138, 180, 248, 0.08); border-left-color: #8ab4f8; }
                .msg-picker-row.is-start { background: rgba(52, 168, 83, 0.12); border-left-color: #34a853; }
                .msg-picker-row.is-end { background: rgba(251, 188, 4, 0.12); border-left-color: #fbbc04; }
                .msg-picker-row input[type="checkbox"] { accent-color: #8ab4f8; flex-shrink: 0; }
                .msg-picker-num { color: #9aa0a6; min-width: 36px; text-align: right; font-variant-numeric: tabular-nums; flex-shrink: 0; }
                .msg-picker-badge { font-size: 9px; font-weight: 700; letter-spacing: 0.5px; padding: 2px 6px; border-radius: 3px; flex-shrink: 0; background: #3c4043; color: #e8eaed; }
                .msg-picker-badge.user { background: #1a73e8; color: #fff; }
                .msg-picker-badge.response, .msg-picker-badge.model { background: #1e8e3e; color: #fff; }
                .msg-picker-badge.thinking { background: #3c4043; color: #bdc1c6; }
                .msg-picker-badge.code { background: #f9ab00; color: #202124; }
                .msg-picker-text { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #e8eaed; }
                .msg-picker-imgs { color: #9aa0a6; flex-shrink: 0; }
                .msg-picker-se { background: transparent; border: 1px solid #5f6368; color: #9aa0a6; border-radius: 4px; font-size: 10px; padding: 1px 7px; cursor: pointer; flex-shrink: 0; }
                .msg-picker-se:hover { border-color: #8ab4f8; color: #8ab4f8; }
                .msg-picker-se.active-s { color: #34a853; border-color: #34a853; font-weight: 700; }
                .msg-picker-se.active-e { color: #fbbc04; border-color: #fbbc04; font-weight: 700; }
                .msg-picker-footer { padding: 10px 14px; border-top: 1px solid #5f6368; display: flex; align-items: center; gap: 8px; }
                .msg-picker-hint { flex: 1; color: #9aa0a6; font-size: 11px; line-height: 1.4; }
                .msg-picker-btn { padding: 6px 16px; border-radius: 6px; border: 1px solid #5f6368; background: transparent; color: #e8eaed; cursor: pointer; font-size: 12px; }
                .msg-picker-btn.primary { background: #8ab4f8; border-color: #8ab4f8; color: #202124; font-weight: 600; }
                .vault-search {
                    flex: 1;
                    min-width: 140px;
                    padding: 5px 9px;
                    background: #202124;
                    border: 1px solid #5f6368;
                    border-radius: 6px;
                    color: #e8eaed;
                    font-size: 12px;
                    outline: none;
                }
                .vault-search:focus { border-color: #8ab4f8; }
                .vault-empty { padding: 24px 16px; color: #9aa0a6; text-align: center; font-style: italic; }
                .vault-row { display: flex; align-items: center; gap: 8px; padding: 6px 14px; border-left: 3px solid transparent; }
                .vault-row:hover { background: #2d2e31; border-left-color: #8ab4f8; }

                /* ---- v2: copy-code bars, Token HUD, branch explorer ---- */
                .powerllm-code-wrap { position: relative; margin: 8px 0; }
                .powerllm-code-bar { display: flex; justify-content: flex-end; align-items: center; gap: 6px; margin-bottom: -6px; }
                .powerllm-code-label { font-size: 10px; color: #9aa0a6; margin-right: auto; font-family: ui-monospace, monospace; text-transform: lowercase; }
                .powerllm-copy-btn { position: relative; top: -8px; background: rgba(32,33,36,0.85); border: 1px solid #5f6368; color: #e8eaed; border-radius: 4px; padding: 2px 8px; cursor: pointer; font-size: 11px; opacity: 0; transition: opacity .15s; }
                .powerllm-code-wrap:hover .powerllm-copy-btn { opacity: 1; }
                .powerllm-copy-btn:hover { border-color: #8ab4f8; color: #8ab4f8; }
                .powerllm-collapsed pre { max-height: 220px; overflow: hidden; position: relative; }
                .powerllm-expand-btn { display: block; width: 100%; background: transparent; border: 1px dashed #5f6368; color: #9aa0a6; padding: 4px; cursor: pointer; font-size: 11px; margin-top: 4px; }
                .powerllm-expand-btn:hover { color: #8ab4f8; border-color: #8ab4f8; }
                #powerllm-stats-hud { position: fixed; bottom: 8px; left: 8px; z-index: 2147483646; background: rgba(32,33,36,0.9); color: #e8eaed; border: 1px solid #5f6368; border-radius: 6px; padding: 4px 10px; font: 11px/1.4 ui-monospace, monospace; pointer-events: none; }
                #powerllm-branch-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 2147483647; display: flex; align-items: center; justify-content: center; }
                #powerllm-branch-modal { width: min(92vw, 980px); height: min(88vh, 700px); background: #202124; border: 1px solid #5f6368; border-radius: 10px; display: flex; flex-direction: column; overflow: hidden; font-family: system-ui, sans-serif; color: #e8eaed; }
                .branch-header { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-bottom: 1px solid #5f6368; }
                .branch-header strong { font-size: 14px; }
                .branch-sub { color: #9aa0a6; font-size: 11px; margin-left: auto; }
                .branch-close { background: transparent; border: none; color: #9aa0a6; font-size: 16px; cursor: pointer; }
                .branch-close:hover { color: #e8eaed; }
                .branch-toolbar { display: flex; gap: 8px; padding: 8px 14px; border-bottom: 1px solid #5f6368; }
                .branch-search { flex: 1; background: #101012; border: 1px solid #5f6368; border-radius: 6px; color: #e8eaed; padding: 5px 10px; font-size: 12px; outline: none; }
                .branch-toolbar button { background: transparent; border: 1px solid #5f6368; color: #8ab4f8; border-radius: 6px; padding: 5px 12px; cursor: pointer; font-size: 12px; }
                .branch-toolbar button:hover { border-color: #8ab4f8; }
                .branch-panes { display: flex; flex: 1; min-height: 0; }
                .branch-tree-pane { flex: 1; overflow-y: auto; border-right: 1px solid #5f6368; padding: 6px 0; }
                .branch-preview-pane { flex: 1; overflow-y: auto; padding: 12px 14px; }
                #powerllm-branch-modal .branch-preview-pane pre { white-space: pre-wrap; word-break: break-word; margin: 8px 0 4px; font: 12px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; color: #e8eaed; }
                .branch-list { font-size: 12px; }
                .branch-row { display: flex; align-items: center; gap: 6px; padding: 3px 10px 3px 8px; cursor: pointer; color: #bdc1c6; border-left: 2px solid transparent; }
                .branch-row:hover { background: #2d2e31; }
                .branch-row.selected { background: rgba(138,180,248,0.12); border-left-color: #8ab4f8; }
                .branch-row.on-path { color: #e8eaed; }
                .branch-row.muted { opacity: 0.35; }
                .branch-row.tip { font-weight: 600; }
                .branch-marker { color: #5f6368; width: 12px; flex-shrink: 0; }
                .branch-row.role-user .branch-role { background: #1a73e8; }
                .branch-row.role-model .branch-role { background: #1e8e3e; }
                .branch-role { font-size: 9px; font-weight: 700; padding: 1px 6px; border-radius: 3px; color: #fff; flex-shrink: 0; }
                .branch-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
                .branch-preview-hint { color: #9aa0a6; font-style: italic; padding-top: 30%; text-align: center; }
                .branch-preview-pane pre { white-space: pre-wrap; word-break: break-word; background: #101012; border: 1px solid #3c4043; border-radius: 6px; padding: 10px; font-size: 12px; line-height: 1.5; }
                .branch-meta { color: #9aa0a6; font-size: 11px; margin-top: 8px; }
            `;
        if (typeof GM_addStyle === 'function') {
            GM_addStyle(css);
        } else {
            // Fallback for managers without the GM_addStyle grant (v2.2 hardening)
            const style = document.createElement('style');
            style.textContent = css;
            (document.head || document.documentElement).appendChild(style);
        }
    }

    //================================================================================
    // SETTINGS PANEL (Shadow DOM isolated — base script design, extended)
    //================================================================================

    const PANEL_STYLES = `
        * { box-sizing: border-box; }
        .settings-panel {
            position: fixed;
            background: #2d2e30;
            border: 1px solid #5f6368;
            border-radius: 8px;
            padding: 12px 16px;
            padding-top: 28px;
            font-family: system-ui, Roboto, sans-serif;
            font-size: 13px;
            color: #e8eaed;
            box-shadow: 0 8px 16px rgba(0,0,0,0.3);
            min-width: 250px;
            max-width: 320px;
            max-height: calc(100vh - 16px);
            overflow-y: auto;
            scrollbar-width: thin;
            scrollbar-color: #5f6368 transparent;
            overscroll-behavior: contain;
            user-select: none;
            pointer-events: auto;
        }
        .settings-panel::-webkit-scrollbar { width: 10px; }
        .settings-panel::-webkit-scrollbar-track { background: transparent; }
        .settings-panel::-webkit-scrollbar-thumb { background: #5f6368; border-radius: 5px; }
        .settings-panel::-webkit-scrollbar-thumb:hover { background: #80868b; }
        .settings-panel .close-button {
            position: absolute; top: 6px; right: 6px;
            width: 20px; height: 20px; border: none; background: transparent;
            color: #9aa0a6; font-size: 16px; cursor: pointer;
            display: flex; align-items: center; justify-content: center;
            border-radius: 4px; padding: 0; line-height: 1;
        }
        .settings-panel .close-button:hover { background: #5f6368; color: #e8eaed; }
        .settings-panel label { display: flex; align-items: center; gap: 10px; padding: 6px 0; cursor: pointer; user-select: none; }
        .settings-panel label:hover { color: #8ab4f8; }
        .settings-panel input[type="checkbox"] { width: 16px; height: 16px; cursor: pointer; accent-color: #8ab4f8; }
        .settings-panel input[type="radio"] { width: 14px; height: 14px; cursor: pointer; accent-color: #8ab4f8; margin: 0; }
        .settings-panel input[type="number"], .settings-panel input[type="text"], .settings-panel select {
            width: 100%;
            padding: 4px 6px;
            background: #202124;
            border: 1px solid #5f6368;
            border-radius: 4px;
            color: #e8eaed;
            font-size: 12px;
            font-family: inherit;
        }
        .settings-panel input[type="number"]:disabled { opacity: 0.4; }
        .settings-panel input:focus, .settings-panel select:focus { outline: none; border-color: #8ab4f8; }
        .settings-panel .section-title {
            font-size: 11px; color: #9aa0a6; text-transform: uppercase; letter-spacing: 0.5px;
            margin-bottom: 8px; padding-bottom: 4px; border-bottom: 1px solid #5f6368;
            margin-top: 4px;
        }
        .settings-panel .sub-option { padding-left: 26px; font-size: 12px; color: #bdc1c6; }
        .settings-panel .separator { height: 1px; background: #5f6368; margin: 12px 0; }
        .settings-panel .radio-row { display: flex; align-items: center; gap: 10px; padding: 5px 0; cursor: pointer; user-select: none; }
        .settings-panel .range-row { display: flex; align-items: center; gap: 8px; padding: 6px 0 2px 0; color: #bdc1c6; font-size: 12px; transition: opacity 0.2s ease; }
        .settings-panel .range-row span { white-space: nowrap; }
        .settings-panel .range-row input { width: 54px; }
        .settings-panel .info-label { font-size: 11px; color: #9aa0a6; padding: 4px 0 2px 0; font-style: italic; line-height: 1.4; }
        .settings-panel .pick-btn {
            width: 100%; margin-top: 6px; padding: 6px 10px; background: transparent;
            border: 1px dashed #5f6368; border-radius: 6px; color: #8ab4f8;
            font-size: 12px; cursor: pointer; text-align: center;
        }
        .settings-panel .pick-btn:hover { border-color: #8ab4f8; }
        .settings-panel .action-btn {
            width: 100%; margin-top: 8px; padding: 8px 12px; background: transparent;
            border: 1px solid #5f6368; border-radius: 6px; color: #8ab4f8;
            font-size: 12px; font-weight: 500; text-align: center; cursor: pointer;
            transition: all 0.2s ease; font-family: inherit;
        }
        .settings-panel .action-btn:hover { background: #3c4043; border-color: #8ab4f8; }
        .settings-panel .action-btn.danger { color: #ea4335; }
        .settings-panel .action-btn.danger:hover { border-color: #ea4335; }
        .settings-panel .toggle-container { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 8px 0 4px 0; }
        .settings-panel .toggle-label { font-size: 12px; color: #9aa0a6; font-weight: 500; transition: color 0.2s ease; cursor: pointer; }
        .settings-panel .toggle-label.active { color: #8ab4f8; font-weight: 600; }
        .settings-panel .toggle-switch { position: relative; width: 44px; height: 22px; background: #5f6368; border-radius: 11px; cursor: pointer; transition: background 0.2s ease; }
        .settings-panel .toggle-switch::after {
            content: ''; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px;
            background: #e8eaed; border-radius: 50%; transition: transform 0.2s ease;
        }
        .settings-panel .toggle-switch.dom::after { transform: translateX(22px); }
        .settings-panel .toggle-switch:hover { background: #6f7378; }
        .settings-panel .fmt-row { display: flex; gap: 6px; flex-wrap: wrap; padding: 4px 0; }
        .settings-panel .fmt-chip {
            padding: 4px 10px; border: 1px solid #5f6368; border-radius: 14px;
            background: transparent; color: #bdc1c6; font-size: 11px; cursor: pointer; font-family: inherit;
        }
        .settings-panel .fmt-chip.active { background: #8ab4f8; border-color: #8ab4f8; color: #202124; font-weight: 600; }
        .settings-panel .fmt-chip:hover:not(.active) { border-color: #8ab4f8; color: #8ab4f8; }
    `;

    const SettingsPanel = {
        shadowHost: null,
        shadowRoot: null,
        panel: null,
        isOpen: false,
        checkboxRefs: {},
        radioRefs: {},
        rangeFromInput: null,
        rangeToInput: null,
        rangeInfoLabel: null,
        rangeSelectedLabel: null,
        rangeRowElement: null,
        pickButtonElement: null,
        toggleSwitch: null,
        toggleLabelXHR: null,
        toggleLabelDOM: null,
        closeHandler: null,
        escapeHandler: null,
        filenameInput: null,
        fmtChipRefs: {},

        init() {
            if (this.shadowHost) return;

            this.shadowHost = document.createElement('div');
            this.shadowHost.id = 'powerllm-settings-host';
            Object.assign(this.shadowHost.style, {
                position: 'fixed',
                top: '0',
                left: '0',
                width: '0',
                height: '0',
                overflow: 'visible',
                zIndex: Z_INDEX.toString(),
                pointerEvents: 'none'
            });

            this.shadowRoot = this.shadowHost.attachShadow({ mode: 'closed' });

            const style = document.createElement('style');
            style.textContent = PANEL_STYLES;
            this.shadowRoot.appendChild(style);

            this.panel = document.createElement('div');
            this.panel.className = 'settings-panel';
            this.panel.style.display = 'none';

            const closeButton = document.createElement('button');
            closeButton.className = 'close-button';
            closeButton.textContent = '✕';
            closeButton.addEventListener('click', (e) => {
                e.stopPropagation();
                this.hide();
            });
            this.panel.appendChild(closeButton);

            //===============================================================
            // FORMAT (chips)
            //===============================================================
            const fmtTitle = document.createElement('div');
            fmtTitle.className = 'section-title';
            fmtTitle.textContent = '📤 Export Format';
            this.panel.appendChild(fmtTitle);

            const fmtRow = document.createElement('div');
            fmtRow.className = 'fmt-row';
            const mkFormatChip = (value, label) => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = 'fmt-chip' + (CONFIG.FORMAT === value ? ' active' : '');
                chip.textContent = label;
                chip.dataset.fmt = value;
                chip.addEventListener('click', (e) => {
                    e.stopPropagation();
                    CONFIG.FORMAT = value;
                    saveSettings();
                    this.updateFormatChips();
                });
                this.fmtChipRefs[value] = chip;
                return chip;
            };
            const mkActionChip = (label, titleText, onClick) => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = 'fmt-chip';
                chip.textContent = label;
                if (titleText) chip.title = titleText;
                chip.addEventListener('click', (e) => {
                    e.stopPropagation();
                    try { onClick(); } catch (err) { v28Toast('Action failed: ' + (err.message || err), 'error'); }
                });
                return chip;
            };

            const FORMATS = [
                ['md', 'Markdown'], ['json', 'JSON'], ['jsonl', 'JSONL'], ['sharegpt', 'ShareGPT'], ['alpaca', 'Alpaca'],
                ['txt', 'TXT'], ['csv', 'CSV'], ['html', 'HTML']
            ];
            FORMATS.forEach(([value, label]) => fmtRow.appendChild(mkFormatChip(value, label)));
            fmtRow.appendChild(mkFormatChip('pdf', 'PDF'));
            fmtRow.appendChild(mkFormatChip('docx', 'DOCX'));
            this.panel.appendChild(fmtRow);

            const specialExpRow = document.createElement('div');
            specialExpRow.className = 'fmt-row';
            specialExpRow.style.marginTop = '6px';
            specialExpRow.appendChild(mkActionChip('🔁 Handoff', 'Copy a continuation prompt for a new chat', async () => {
                this.hide();
                if (typeof ChunkAndHandoff === 'undefined') return;
                const built = await enrichWithArtifacts(await captureCurrentConversation(true));
                if (built.error) { showToast(built.error, 'error'); return; }
                const text = ChunkAndHandoff.buildHandoffPrompt(built.conv);
                await copyTextToClipboard(text);
                v28Toast('Handoff prompt copied!', 'success');
            }));
            specialExpRow.appendChild(mkActionChip('💾 Bulk Backup', 'Back up multiple chats in one run', () => {
                this.hide();
                if (typeof BulkBackup !== 'undefined') BulkBackup.runIncremental();
            }));
            specialExpRow.appendChild(mkActionChip('📦 Chunked ZIP', 'Split long chats by token count into a ZIP', async () => {
                this.hide();
                if (typeof ChunkAndHandoff === 'undefined') return;
                const built = await enrichWithArtifacts(await captureCurrentConversation(true));
                if (built.error) { showToast(built.error, 'error'); return; }
                const limit = CONFIG.CHUNK_MAX_TOKENS > 0 ? CONFIG.CHUNK_MAX_TOKENS : 8000;
                const chunks = ChunkAndHandoff.splitByTokens(built.conv, limit);
                const files = chunks.map((c, i) => ({ name: `part_${String(i + 1).padStart(2, '0')}_of_${chunks.length}.md`, data: c.messages.map(m => `## ${m.role}\n\n${m.text || ''}`).join('\n\n') }));
                const blob = (CONFIG.ZIP_DEFLATE && typeof DeflateZip !== 'undefined') ? await DeflateZip.build(files) : createZip(files);
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = safeFilename(`${built.conv.title || 'chat'}_chunks_${chunks.length}`, 'zip');
                document.body.appendChild(a);
                a.click();
                a.remove();
                v28Toast(`Exported ${chunks.length} chunk(s) ZIP`, 'success');
            }));
            specialExpRow.appendChild(mkActionChip('🖼️ Media ZIP', 'Bundle images/media from this page into a ZIP', () => {
                this.hide();
                if (typeof ArtifactBundle !== 'undefined') ArtifactBundle.downloadAllPageMedia();
            }));
            specialExpRow.appendChild(mkFormatChip('zip', '🗂️ ZIP'));
            this.panel.appendChild(specialExpRow);

            //===============================================================
            // CONVERT (official ChatGPT / Claude conversations.json -> MD ZIP)
            //===============================================================
            const impTitle = document.createElement('div');
            impTitle.className = 'section-title';
            impTitle.textContent = '🔄 Convert';
            this.panel.appendChild(impTitle);

            const impBtn = document.createElement('button');
            impBtn.type = 'button';
            impBtn.className = 'action-btn';
            impBtn.textContent = '🔄 Convert conversations.json → MD ZIP';
            impBtn.title = 'Converts an official ChatGPT or Claude conversations.json export into a ZIP of Markdown files (does not upload to any site)';
            impBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.hide();
                if (typeof OfficialImporter !== 'undefined') OfficialImporter.openPicker();
            });
            this.panel.appendChild(impBtn);

            //===============================================================
            // EXPORT OPTIONS
            //===============================================================
            const optionsTitle = document.createElement('div');
            optionsTitle.className = 'section-title';
            optionsTitle.textContent = '🧩 Export Options';
            this.panel.appendChild(optionsTitle);

            const createCheckbox = (id, label, configKey, isSubOption = false) => {
                const wrapper = document.createElement('label');
                if (isSubOption) wrapper.classList.add('sub-option');

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.id = id;
                checkbox.checked = !!CONFIG[configKey];

                checkbox.addEventListener('change', (e) => {
                    e.stopPropagation();
                    CONFIG[configKey] = checkbox.checked;
                    saveSettings();
                    this.updateCheckboxStates();
                });

                wrapper.appendChild(checkbox);
                wrapper.appendChild(document.createTextNode(label));

                return { wrapper, checkbox };
            };

            this.checkboxRefs = {
                userCheck: createCheckbox('exp-user', 'Include User Messages', 'INCLUDE_USER'),
                modelCheck: createCheckbox('exp-model', 'Include Model Responses', 'INCLUDE_MODEL'),
                thinkingCheck: createCheckbox('exp-thinking', 'Include Thinking', 'INCLUDE_THINKING', true),
                collapsibleCheck: createCheckbox('exp-collapsible-thinking', 'Collapsible Thinking', 'COLLAPSIBLE_THINKING', true),
                codeExecCheck: createCheckbox('exp-code-exec', 'Include Code Execution', 'INCLUDE_CODE_EXECUTION'),
                collapsibleCodeCheck: createCheckbox('exp-collapsible-code', 'Collapsible Code', 'COLLAPSIBLE_CODE_EXECUTION', true),
                collapsibleResultCheck: createCheckbox('exp-collapsible-result', 'Collapsible Result', 'COLLAPSIBLE_CODE_RESULT', true),
                imagesCheck: createCheckbox('exp-images', 'Include Images', 'INCLUDE_IMAGES'),
                embedCheck: createCheckbox('exp-images-embed', 'Embed as Data URLs', 'IMAGE_EMBED', true),
                systemCheck: createCheckbox('exp-system', 'Include System Prompt', 'INCLUDE_SYSTEM_PROMPT'),
                yamlCheck: createCheckbox('exp-yaml', 'YAML Front Matter', 'YAML_FRONTMATTER'),
                tocCheck: createCheckbox('exp-toc', 'Table of Contents', 'TOC'),
                bttCheck: createCheckbox('exp-btt', 'Back-to-Top Links', 'BACK_TO_TOP'),
                turnNumbersCheck: createCheckbox('exp-turnnumbers', 'Turn Numbers [#n]', 'TURN_NUMBERS'),
                timestampCheck: createCheckbox('exp-timestamp', 'Timestamps', 'TIMESTAMP'),
                emojiCheck: createCheckbox('exp-emoji', 'Role Emojis (👤/🤖)', 'ROLE_EMOJI'),
                stripEmojiCheck: createCheckbox('exp-striji', 'Strip Emojis (strict)', 'STRIP_EMOJI')
            };

            Object.values(this.checkboxRefs).forEach(ref => this.panel.appendChild(ref.wrapper));

            //===============================================================
            // FILENAME TEMPLATE (RevivalStack)
            //===============================================================
            const fileSeparator = document.createElement('div');
            fileSeparator.className = 'separator';
            this.panel.appendChild(fileSeparator);

            const fileTitle = document.createElement('div');
            fileTitle.className = 'section-title';
            fileTitle.textContent = '🏷️ Filename Template';
            this.panel.appendChild(fileTitle);

            this.filenameInput = document.createElement('input');
            this.filenameInput.type = 'text';
            this.filenameInput.value = CONFIG.FILENAME_TEMPLATE;
            this.filenameInput.placeholder = '{title}_{date}';
            this.filenameInput.addEventListener('change', () => {
                CONFIG.FILENAME_TEMPLATE = this.filenameInput.value || '{title}_{date}';
                saveSettings();
            });
            this.panel.appendChild(this.filenameInput);

            const fileHint = document.createElement('div');
            fileHint.className = 'info-label';
            fileHint.textContent = 'Placeholders: {platform} {title} {timestamp} {timestampLocal} {tags} {tag1}..{tag9}';
            this.panel.appendChild(fileHint);

            //===============================================================
            // MESSAGE RANGE (v4.0/v4.1)
            //===============================================================
            const rangeSeparator = document.createElement('div');
            rangeSeparator.className = 'separator';
            this.panel.appendChild(rangeSeparator);

            const rangeTitle = document.createElement('div');
            rangeTitle.className = 'section-title';
            rangeTitle.textContent = '✂️ Message Range';
            this.panel.appendChild(rangeTitle);

            const createRadio = (id, label, value) => {
                const wrapper = document.createElement('label');
                wrapper.className = 'radio-row';

                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = 'powerllm-range-mode';
                radio.id = id;
                radio.checked = CONFIG.RANGE_MODE === value;

                radio.addEventListener('change', (e) => {
                    e.stopPropagation();
                    CONFIG.RANGE_MODE = value;
                    saveSettings();
                    this.updateRangeStates();
                });

                wrapper.appendChild(radio);
                wrapper.appendChild(document.createTextNode(label));

                return { wrapper, radio };
            };

            this.radioRefs = {
                full: createRadio('range-full', 'Full conversation', 'all'),
                custom: createRadio('range-custom', 'Custom range (From–To)', 'custom'),
                specific: createRadio('range-specific', 'Specific messages (pick list)', 'specific')
            };
            this.panel.appendChild(this.radioRefs.full.wrapper);
            this.panel.appendChild(this.radioRefs.custom.wrapper);
            this.panel.appendChild(this.radioRefs.specific.wrapper);

            const rangeRow = document.createElement('div');
            rangeRow.className = 'range-row';

            const fromLabel = document.createElement('span');
            fromLabel.textContent = 'From';
            this.rangeFromInput = document.createElement('input');
            this.rangeFromInput.type = 'number';
            this.rangeFromInput.min = '1';
            this.rangeFromInput.placeholder = '1';

            const toLabel = document.createElement('span');
            toLabel.textContent = 'To';
            this.rangeToInput = document.createElement('input');
            this.rangeToInput.type = 'number';
            this.rangeToInput.min = '1';
            this.rangeToInput.placeholder = 'last';

            rangeRow.appendChild(fromLabel);
            rangeRow.appendChild(this.rangeFromInput);
            rangeRow.appendChild(toLabel);
            rangeRow.appendChild(this.rangeToInput);
            this.panel.appendChild(rangeRow);
            this.rangeRowElement = rangeRow;

            const pickBtn = document.createElement('button');
            pickBtn.type = 'button';
            pickBtn.className = 'pick-btn';
            pickBtn.textContent = 'Pick messages…';
            pickBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.openMessagePicker();
            });
            this.panel.appendChild(pickBtn);
            this.pickButtonElement = pickBtn;

            this.rangeFromInput.addEventListener('change', () => {
                const v = parseInt(this.rangeFromInput.value, 10);
                CONFIG.RANGE_START = Number.isFinite(v) && v >= 1 ? v : 1;
                this.rangeFromInput.value = CONFIG.RANGE_START;
                const endVal = parseInt(CONFIG.RANGE_END, 10);
                if (Number.isFinite(endVal) && endVal < CONFIG.RANGE_START) {
                    CONFIG.RANGE_END = CONFIG.RANGE_START;
                    this.rangeToInput.value = CONFIG.RANGE_END;
                }
                saveSettings();
            });

            this.rangeToInput.addEventListener('change', () => {
                const v = parseInt(this.rangeToInput.value, 10);
                CONFIG.RANGE_END = Number.isFinite(v) && v >= 1 ? v : 0;
                this.rangeToInput.value = CONFIG.RANGE_END > 0 ? CONFIG.RANGE_END : '';
                saveSettings();
            });

            this.rangeInfoLabel = document.createElement('div');
            this.rangeInfoLabel.className = 'info-label';
            this.panel.appendChild(this.rangeInfoLabel);

            this.rangeSelectedLabel = document.createElement('div');
            this.rangeSelectedLabel.className = 'info-label';
            this.panel.appendChild(this.rangeSelectedLabel);

            //===============================================================
            // EXTRACTION METHOD (AI Studio only)
            //===============================================================
            if (IS_AISTUDIO) {
                const methodSeparator = document.createElement('div');
                methodSeparator.className = 'separator';
                this.panel.appendChild(methodSeparator);

                const methodTitle = document.createElement('div');
                methodTitle.className = 'section-title';
                methodTitle.textContent = '⛏️ Extraction Method';
                this.panel.appendChild(methodTitle);

                const toggleContainer = document.createElement('div');
                toggleContainer.className = 'toggle-container';

                this.toggleLabelXHR = document.createElement('span');
                this.toggleLabelXHR.className = 'toggle-label';
                this.toggleLabelXHR.textContent = 'XHR';
                this.toggleLabelXHR.addEventListener('click', () => this.setExtractionMode('xhr'));

                this.toggleSwitch = document.createElement('div');
                this.toggleSwitch.className = 'toggle-switch';
                this.toggleSwitch.addEventListener('click', () => {
                    const newMode = CONFIG.EXTRACTION_MODE === 'xhr' ? 'dom' : 'xhr';
                    this.setExtractionMode(newMode);
                });

                this.toggleLabelDOM = document.createElement('span');
                this.toggleLabelDOM.className = 'toggle-label';
                this.toggleLabelDOM.textContent = 'DOM';
                this.toggleLabelDOM.addEventListener('click', () => this.setExtractionMode('dom'));

                toggleContainer.appendChild(this.toggleLabelXHR);
                toggleContainer.appendChild(this.toggleSwitch);
                toggleContainer.appendChild(this.toggleLabelDOM);
                this.panel.appendChild(toggleContainer);

                const methodHint = document.createElement('div');
                methodHint.className = 'info-label';
                methodHint.textContent = 'XHR: instant capture via network (recommended) · DOM: scrolls through UI to extract (fallback)';
                this.panel.appendChild(methodHint);
            }

            //===============================================================
            // TURBO (AI Studio legacy fast path — full controls live in QOL section)
            //===============================================================
            if (IS_AISTUDIO) {
                const collapseBtn = document.createElement('button');
                collapseBtn.type = 'button';
                collapseBtn.className = 'action-btn';
                collapseBtn.textContent = '▼ Collapse All Code';
                collapseBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const c = collapseAllCode();
                    showToast(`Collapsed ${c} code block(s).`, 'info');
                });
                this.panel.appendChild(collapseBtn);
            }

            //===============================================================
            // QOL FEATURES (v2)
            //===============================================================
            const qolSeparator = document.createElement('div');
            qolSeparator.className = 'separator';
            this.panel.appendChild(qolSeparator);

            const qolTitle = document.createElement('div');
            qolTitle.className = 'section-title';
            qolTitle.textContent = '🎛️ QOL & Performance';
            this.panel.appendChild(qolTitle);

            const mkQol = (id, label, cfgKey, onChange) => {
                const ref = createCheckbox(id, label, cfgKey);
                if (onChange) ref.checkbox.addEventListener('change', () => onChange(ref.checkbox.checked));
                this.panel.appendChild(ref.wrapper);
                return ref;
            };

            this.checkboxRefs.autoPinCheck = mkQol('exp-autopin', 'AutoPin (stick to bottom)', 'AUTOPIN', (v) => { if (v) AutoPin.start(); else AutoPin.stop(); });
            this.checkboxRefs.copyCodeCheck = mkQol('exp-copycode', 'Copy buttons on code blocks', 'COPY_CODE', (v) => { if (v) CopyCode.start(); else CopyCode.stop(); });
            this.checkboxRefs.autoCollapseCheck = mkQol('exp-autocollapse', 'Auto-collapse long code', 'AUTO_COLLAPSE_CODE');
            this.checkboxRefs.wideCheck = mkQol('exp-wide', 'Wide mode (CSS + scanner)', 'WIDE_MODE', (v) => { if (v) WideMode.enable(); else WideMode.disable(); });
            this.checkboxRefs.zenCheck = mkQol('exp-zen', 'Zen mode (hide sidebars)', 'ZEN_MODE', (v) => { if (v) ZenMode.enable(); else ZenMode.disable(); });
            this.checkboxRefs.keepAliveCheck = mkQol('exp-keepalive', 'Keep-alive heartbeat', 'KEEP_ALIVE', (v) => { if (v) KeepAlive.start(); else KeepAlive.stop(); });
            this.checkboxRefs.autoContinueCheck = mkQol('exp-autocontinue', 'Auto-continue generation', 'AUTO_CONTINUE', (v) => { if (v) AutoContinue.start(); else AutoContinue.stop(); });
            this.checkboxRefs.tokenHudCheck = mkQol('exp-tokenhud', 'Token HUD (stats strip)', 'TOKEN_HUD', (v) => { if (v) StatsHUD.start(); else StatsHUD.stop(); });
            // v2.5 QOL pack (deep-research round 3) — reload page to fully apply
            this.checkboxRefs.inputAutogrowCheck = mkQol('exp-autogrow', 'Enlarge composer (auto-grow, tall)', 'INPUT_AUTOGROW');
            this.checkboxRefs.draftGuardCheck = mkQol('exp-draftguard', 'Draft guard (save unsent input)', 'DRAFT_GUARD');
            this.checkboxRefs.scrollGuardCheck = mkQol('exp-scrollguard', 'Scroll guard (no hijack while reading)', 'SCROLL_GUARD');
            this.checkboxRefs.jumpBottomCheck = mkQol('exp-jumpbottom', 'Jump-to-bottom pill + End key', 'JUMP_BOTTOM');
            this.checkboxRefs.niceScrollCheck = mkQol('exp-nicescroll', 'De-hijack scroll-snap', 'NICE_SCROLL');
            this.checkboxRefs.inputFocusCheck = mkQol('exp-inputfocus', 'Refocus input after response', 'INPUT_FOCUS');
            this.checkboxRefs.promptHistoryCheck = mkQol('exp-prompthistory', 'Prompt history (Up in empty input)', 'PROMPT_HISTORY');
            this.checkboxRefs.enterSendCheck = mkQol('exp-entersend', 'Enter sends (off = Ctrl+Enter)', 'ENTER_SEND');
            // v2.6 QOL (deep-research 4)
            this.checkboxRefs.soundCompleteCheck = mkQol('exp-soundcomplete', 'Sound when response completes', 'SOUND_ON_COMPLETE', (v) => { CONFIG.SOUND_ON_COMPLETE = v; saveSettings(); });
            this.checkboxRefs.streamingGuardCheck = mkQol('exp-streamguard', 'Warn before exporting mid-stream', 'STREAMING_GUARD');
            // v2.6.6: platform-scoped meters only show where they apply
            if (PLATFORM.id === 'claude') {
                this.checkboxRefs.claudeQuotaCheck = mkQol('exp-claudequota', 'Claude quota bar (5h/week)', 'CLAUDE_QUOTA_BAR', (v) => { if (v) ClaudeQuotaBar.start(); else ClaudeQuotaBar.stop(); });
            }
            if (PLATFORM.id === 'deepseek') {
                this.checkboxRefs.dsUsageCheck = mkQol('exp-dsusage', 'DeepSeek real token usage', 'DEEPSEEK_TOKEN_USAGE', (v) => { if (v) DeepSeekUsage.start(); else DeepSeekUsage.stop(); });
            }
            // Reading, rendering, resilience & UX toggles
            this.checkboxRefs.autoRetryCheck = mkQol('exp-autoretry', 'Auto-retry failed replies', 'AUTO_RETRY', (v) => { if (typeof AutoRetry !== 'undefined') { if (v) AutoRetry.start(); else AutoRetry.stop(); } });
            this.checkboxRefs.sseAntiCheck = mkQol('exp-sseanti', 'SSE anti-recall buffer', 'SSE_ANTI_RECALL');
            this.checkboxRefs.streamBufCheck = mkQol('exp-streambuf', 'Global stream buffer', 'GLOBAL_STREAM_BUFFER');
            this.checkboxRefs.piiWarnCheck = mkQol('exp-piiwarn', 'PII redaction warning on send', 'PII_REDACT_WARN');
            this.checkboxRefs.copyLatexCheck = mkQol('exp-copylatex', 'Copy math as LaTeX', 'COPY_AS_LATEX');
            this.checkboxRefs.tableBarCheck = mkQol('exp-tablebar', 'Table copy toolbar', 'TABLE_COPY_BAR');
            this.checkboxRefs.rtlFixCheck = mkQol('exp-rtlfix', 'RTL auto-fix (AR/HE/FA)', 'RTL_AUTO_FIX', (v) => { if (v && typeof RTLTypography !== 'undefined') RTLTypography.scan(); });
            this.checkboxRefs.telemetryCheck = mkQol('exp-telemetry', 'Live telemetry HUD', 'LIVE_TELEMETRY');
            this.checkboxRefs.deskNotifyCheck = mkQol('exp-desknotify', 'Desktop notification on done', 'DESKTOP_NOTIFY');
            this.checkboxRefs.tabBadgeCheck = mkQol('exp-tabbadge', 'Tab badge counter', 'TAB_BADGE');
            this.checkboxRefs.oledCheck = mkQol('exp-oled', 'OLED pure-black theme', 'OLED_THEME', () => { if (typeof ThemesAndFixes !== 'undefined') { CONFIG.OLED_THEME = !CONFIG.OLED_THEME; ThemesAndFixes.toggleOLED(); } });
            this.checkboxRefs.ctxBarCheck = mkQol('exp-ctxbar', 'Global context window bar', 'GLOBAL_CTX_BAR', (v) => { if (typeof GlobalCtxBar !== 'undefined') { if (v) GlobalCtxBar.start(); else GlobalCtxBar.stop(); } });
            this.checkboxRefs.inlinePrevCheck = mkQol('exp-inlineprev', 'Inline HTML/SVG preview', 'INLINE_PREVIEW');
            this.checkboxRefs.slashPromptsCheck = mkQol('exp-slashprompts', 'Slash prompt expansion', 'SLASH_PROMPTS');
            this.checkboxRefs.captureTtsCheck = mkQol('exp-capturetts', 'Capture TTS audio', 'CAPTURE_TTS_AUDIO');
            if (PLATFORM.id === 'chatgpt') {
                this.checkboxRefs.tempChatCheck = mkQol('exp-tempchat', 'Default to Temp Chat (ChatGPT)', 'TEMP_CHAT_DEFAULT');
            }
            // Export & backup toggles
            this.checkboxRefs.zipDeflateCheck = mkQol('exp-zipdeflate', 'Deflate ZIP compression', 'ZIP_DEFLATE');
            this.checkboxRefs.extractCodeCheck = mkQol('exp-extractcode', 'Extract code files into ZIP', 'EXTRACT_CODE_FILES');
            this.checkboxRefs.fsBackupCheck = mkQol('exp-fsbackup', 'Auto-backup folder', 'FS_AUTO_BACKUP', (v) => { if (typeof FSAutoBackup !== 'undefined') { if (v) FSAutoBackup.start(); else FSAutoBackup.stop(); } });

            // Citation style & numeric limits (inline under QOL & Performance)
            const citRow = document.createElement('div');
            citRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:6px;font-size:11px;';
            const citLbl = document.createElement('span');
            citLbl.textContent = 'Citation style:';
            const citSel = document.createElement('select');
            citSel.style.cssText = 'background:#2b2d31;color:#e8eaed;border:1px solid #44474d;border-radius:4px;padding:2px 4px;font-size:11px;';
            ['inline', 'footnotes', 'endnotes', 'named', 'none'].forEach(st => {
                const opt = document.createElement('option');
                opt.value = st;
                opt.textContent = st;
                if ((CONFIG.CITATION_STYLE || 'inline') === st) opt.selected = true;
                citSel.appendChild(opt);
            });
            citSel.addEventListener('change', () => { CONFIG.CITATION_STYLE = citSel.value; saveSettings(); });
            citRow.appendChild(citLbl);
            citRow.appendChild(citSel);
            this.panel.appendChild(citRow);

            const mkQolNum = (label, cfgKey, fallback) => {
                const row = document.createElement('div');
                row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:4px;font-size:11px;';
                const lbl = document.createElement('span');
                lbl.textContent = label;
                const inp = document.createElement('input');
                inp.type = 'number';
                inp.min = '0';
                inp.value = String(typeof CONFIG[cfgKey] === 'number' ? CONFIG[cfgKey] : fallback);
                inp.style.cssText = 'width:76px;background:#2b2d31;color:#e8eaed;border:1px solid #44474d;border-radius:4px;padding:2px 5px;font-size:11px;';
                inp.addEventListener('change', () => {
                    const n = parseInt(inp.value, 10);
                    CONFIG[cfgKey] = Number.isFinite(n) && n >= 0 ? n : fallback;
                    saveSettings();
                });
                row.appendChild(lbl);
                row.appendChild(inp);
                this.panel.appendChild(row);
            };
            mkQolNum('Chunk max tokens (0=off):', 'CHUNK_MAX_TOKENS', 0);
            mkQolNum('Global context limit:', 'GLOBAL_CTX_LIMIT', 128000);
            mkQolNum('Auto-backup mins:', 'FS_AUTO_BACKUP_MINS', 10);

            // Turbo (v2: all platforms) — moved out of the AI Studio-only block
            const turboCheck = createCheckbox('exp-turbo', 'Turbo (virtualize long chats)', 'TURBO_ENABLED', false);
            turboCheck.checkbox.addEventListener('change', (e) => {
                if (IS_AISTUDIO) {
                    Turbo.enabled = e.target.checked;
                    if (Turbo.enabled) Turbo.attachObserver(); else Turbo.restoreFullDOM();
                } else {
                    GenericTurbo.setEnabled(e.target.checked);
                }
            });
            this.checkboxRefs.turboCheck = turboCheck;
            this.panel.appendChild(turboCheck.wrapper);

            const turboInfo = document.createElement('div');
            turboInfo.className = 'info-label';
            turboInfo.textContent = 'Hides old turns to keep long chats fast. Exports stay complete: pruning pauses during export, and pruned turns are archived (Shadow Store) and merged back in. A restore chip appears above the download button.';
            this.panel.appendChild(turboInfo);

            const turboMaxRow = document.createElement('div');
            turboMaxRow.className = 'range-row';
            const turboMaxLabel = document.createElement('span');
            turboMaxLabel.textContent = 'Max visible';
            const turboMaxInput = document.createElement('input');
            turboMaxInput.type = 'number';
            turboMaxInput.min = '5';
            turboMaxInput.value = CONFIG.TURBO_MAX_VISIBLE;
            turboMaxInput.addEventListener('change', () => {
                const v = parseInt(turboMaxInput.value, 10);
                CONFIG.TURBO_MAX_VISIBLE = Number.isFinite(v) && v >= 5 ? v : 35;
                Turbo.BASE_MAX_VISIBLE = CONFIG.TURBO_MAX_VISIBLE;
                Turbo.MAX_VISIBLE = CONFIG.TURBO_MAX_VISIBLE;
                GenericTurbo.BASE_MAX_VISIBLE = CONFIG.TURBO_MAX_VISIBLE;
                GenericTurbo.MAX_VISIBLE = CONFIG.TURBO_MAX_VISIBLE;
                saveSettings();
                Turbo.optimizeDOM();
                GenericTurbo.lastRun = 0; // explicit user action: bypass the 150ms rate limit
                GenericTurbo.optimizeDOM(true); // v2.7.0 force: MAX_VISIBLE changed, the fingerprint would skip
            });
            turboMaxRow.appendChild(turboMaxLabel);
            turboMaxRow.appendChild(turboMaxInput);
            this.panel.appendChild(turboMaxRow);

            const turboRestoreBtn = document.createElement('button');
            turboRestoreBtn.type = 'button';
            turboRestoreBtn.className = 'action-btn';
            turboRestoreBtn.textContent = '⬆ Restore All Turns';
            turboRestoreBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (IS_AISTUDIO) {
                    Turbo.restoreFullDOM();
                } else {
                    GenericTurbo.restoreFullDOM();
                }
                showToast('All turns restored.', 'success');
            });
            this.panel.appendChild(turboRestoreBtn);

            //===============================================================
            // BRANCH EXPLORER (v2)
            //===============================================================
            if (['claude', 'chatgpt'].includes(PLATFORM.id)) {
                const branchBtn = document.createElement('button');
                branchBtn.type = 'button';
                branchBtn.className = 'action-btn';
                branchBtn.textContent = '🌳 Branch Explorer (Alt+B)';
                branchBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.hide();
                    openBranchExplorer();
                });
                this.panel.appendChild(branchBtn);
            }

            //===============================================================
            // NOTEBOOKLM ARTIFACTS (v2)
            //===============================================================
            if (PLATFORM.id === 'notebooklm') {
                const nbSep = document.createElement('div');
                nbSep.className = 'separator';
                this.panel.appendChild(nbSep);
                const nbTitle = document.createElement('div');
                nbTitle.className = 'section-title';
                nbTitle.textContent = '📓 NotebookLM Artifacts';
                this.panel.appendChild(nbTitle);
                this.checkboxRefs.nblmArtifactsCheck = createCheckbox('exp-nblm-artifacts', 'Include Studio artifacts', 'NBLM_ARTIFACTS');
                this.panel.appendChild(this.checkboxRefs.nblmArtifactsCheck.wrapper);
                this.checkboxRefs.nblmSourcesCheck = createCheckbox('exp-nblm-sources', 'Include source list', 'NBLM_SOURCE_LIST');
                this.panel.appendChild(this.checkboxRefs.nblmSourcesCheck.wrapper);
            }

            //===============================================================
            // WATCH MODE + VAULT (Loominary style)
            //===============================================================
            const watchSeparator = document.createElement('div');
            watchSeparator.className = 'separator';
            this.panel.appendChild(watchSeparator);

            const watchTitle = document.createElement('div');
            watchTitle.className = 'section-title';
            watchTitle.textContent = '👁️ Watch Mode & Vault';
            this.panel.appendChild(watchTitle);

            const watchCheck = createCheckbox('exp-watch', 'Watch Mode (record versions)', 'WATCH_MODE');
            watchCheck.checkbox.addEventListener('change', (e) => {
                if (CONFIG.WATCH_MODE) Watch.start(); else Watch.stop();
            });
            this.checkboxRefs.watchCheck = watchCheck;
            this.panel.appendChild(watchCheck.wrapper);

            const vaultBtn = document.createElement('button');
            vaultBtn.type = 'button';
            vaultBtn.className = 'action-btn';
            vaultBtn.textContent = '🗄 Open Vault';
            vaultBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openVaultDialog();
            });
            this.panel.appendChild(vaultBtn);

            const snapshotBtn = document.createElement('button');
            snapshotBtn.type = 'button';
            snapshotBtn.className = 'action-btn';
            snapshotBtn.textContent = '📸 Snapshot Now';
            snapshotBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                await Watch.takeSnapshot('manual');
                showToast('Snapshot archived to Vault.', 'success');
            });
            this.panel.appendChild(snapshotBtn);



            //===============================================================
            // ACTIONS (v4.0)
            //===============================================================
            const actionsSeparator = document.createElement('div');
            actionsSeparator.className = 'separator';
            this.panel.appendChild(actionsSeparator);

            const actionsTitle = document.createElement('div');
            actionsTitle.className = 'section-title';
            actionsTitle.textContent = '⚡ Actions';
            this.panel.appendChild(actionsTitle);

            const copyBtn = document.createElement('button');
            copyBtn.className = 'action-btn';
            copyBtn.textContent = '⧉ Copy Markdown';
            copyBtn.title = 'Build the export (honors range & options) and copy it to the clipboard';
            copyBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                copyExportMarkdown();
                this.hide();
            });
            this.panel.appendChild(copyBtn);

            const jsonBtn = document.createElement('button');
            jsonBtn.className = 'action-btn';
            jsonBtn.textContent = '⤓ Export JSON';
            jsonBtn.title = 'Download the structured conversation as JSON';
            jsonBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                exportConversationJSON();
                this.hide();
            });
            this.panel.appendChild(jsonBtn);

            const mkActBtn = (label, titleText, onClick) => {
                const b = document.createElement('button');
                b.className = 'action-btn';
                b.textContent = label;
                if (titleText) b.title = titleText;
                b.addEventListener('click', (e) => {
                    e.stopPropagation();
                    try { onClick(); } catch (err) { v28Toast('Action failed: ' + (err.message || err), 'error'); }
                });
                this.panel.appendChild(b);
                return b;
            };

            mkActBtn('⌘ Command Palette (Ctrl+K)', 'Search and run any PowerLLM action', () => {
                if (typeof CommandPalette !== 'undefined') CommandPalette.toggle();
                this.hide();
            });
            mkActBtn('📑 Live Outline (Alt+O)', 'Toggle the floating conversation outline', () => {
                if (typeof LiveOutline !== 'undefined') LiveOutline.toggle();
                this.hide();
            });
            mkActBtn('✨ Prompt Studio', 'Manage reusable prompts and /slash templates', () => {
                if (typeof PromptStudio !== 'undefined') PromptStudio.open();
                this.hide();
            });
            mkActBtn('⌨️ Keyboard Shortcuts (Alt+/)', 'Open the interactive keyboard shortcuts sheet', () => {
                if (typeof ShortcutsGuide !== 'undefined') ShortcutsGuide.open();
                this.hide();
            });
            const scDetails = document.createElement('details');
            scDetails.style.cssText = 'margin:6px 0;padding:5px 7px;border-radius:6px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09);';
            const scSummary = document.createElement('summary');
            scSummary.textContent = '⌨️ Quick Shortcuts Preview';
            scSummary.style.cssText = 'cursor:pointer;font-size:11.5px;font-weight:600;color:#8ab4f8;user-select:none;';
            scDetails.appendChild(scSummary);
            if (typeof ShortcutsGuide !== 'undefined') {
                scDetails.appendChild(ShortcutsGuide.buildTableElement(true));
            }
            this.panel.appendChild(scDetails);

            const resetBtn = document.createElement('button');
            resetBtn.className = 'action-btn danger';
            resetBtn.textContent = '↺ Reset All Settings';
            resetBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                CONFIG = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
                saveSettings();
                this.hide();
                showToast('Settings reset to defaults. Reopen the panel.', 'info');
            });
            this.panel.appendChild(resetBtn);

            this.shadowRoot.appendChild(this.panel);
            document.body.appendChild(this.shadowHost);

            this.panel.addEventListener('mousedown', (e) => e.stopPropagation());
            this.panel.addEventListener('mouseup', (e) => e.stopPropagation());
            this.panel.addEventListener('click', (e) => e.stopPropagation());
            this.panel.addEventListener('pointerdown', (e) => e.stopPropagation());
            this.panel.addEventListener('pointerup', (e) => e.stopPropagation());

            this.updateCheckboxStates();
            this.updateRangeStates();
            this.updateFormatChips();
            if (IS_AISTUDIO) this.updateToggleState();
        },

        updateFormatChips() {
            Object.entries(this.fmtChipRefs).forEach(([value, chip]) => {
                chip.classList.toggle('active', CONFIG.FORMAT === value);
            });
        },

        setExtractionMode(mode) {
            CONFIG.EXTRACTION_MODE = mode;
            saveSettings();
            this.updateToggleState();
            log(`Extraction mode set to: ${mode.toUpperCase()}`, 'info');
        },

        updateToggleState() {
            if (!this.toggleSwitch || !this.toggleLabelXHR || !this.toggleLabelDOM) return;
            if (CONFIG.EXTRACTION_MODE === 'xhr') {
                this.toggleSwitch.classList.remove('dom');
                this.toggleLabelXHR.classList.add('active');
                this.toggleLabelDOM.classList.remove('active');
            } else {
                this.toggleSwitch.classList.add('dom');
                this.toggleLabelXHR.classList.remove('active');
                this.toggleLabelDOM.classList.add('active');
            }
        },

        async openMessagePicker() {
            const built = await captureCurrentConversation(false);
            if (built.error) {
                showToast(built.error.replace(/\n/g, ' '), 'warn');
                return;
            }
            openMessagePickerDialog(built.conv, (result) => this.applyPickerResult(result));
        },

        applyPickerResult(result) {
            CONFIG.RANGE_MODE = result.mode;
            if (result.mode === 'custom') {
                CONFIG.RANGE_START = result.start;
                CONFIG.RANGE_END = result.end;
                CONFIG.RANGE_IDS = [];
                if (this.rangeFromInput) this.rangeFromInput.value = String(result.start);
                if (this.rangeToInput) this.rangeToInput.value = String(result.end);
            } else {
                CONFIG.RANGE_IDS = result.ids.slice();
                if (this.rangeFromInput) this.rangeFromInput.value = '';
                if (this.rangeToInput) this.rangeToInput.value = '';
            }
            saveSettings();
            this.updateRangeStates();
        },

        updateRangeStates() {
            if (!this.radioRefs.full || !this.radioRefs.specific || !this.rangeFromInput || !this.rangeInfoLabel) return;

            const mode = CONFIG.RANGE_MODE;
            const isCustom = mode === 'custom';
            const isSpecific = mode === 'specific';

            this.radioRefs.full.radio.checked = mode === 'all';
            this.radioRefs.custom.radio.checked = isCustom;
            this.radioRefs.specific.radio.checked = isSpecific;

            this.rangeFromInput.disabled = !isCustom;
            this.rangeToInput.disabled = !isCustom;
            if (this.rangeRowElement) this.rangeRowElement.style.opacity = isCustom ? '1' : '0.5';
            if (this.pickButtonElement) this.pickButtonElement.style.opacity = (isCustom || isSpecific) ? '1' : '0.5';

            if (this.rangeSelectedLabel) {
                this.rangeSelectedLabel.textContent = isSpecific
                    ? `Selected: ${CONFIG.RANGE_IDS.length} message(s)${CONFIG.RANGE_IDS.length ? ` (${compressIndices(CONFIG.RANGE_IDS)})` : ''}`
                    : '';
            }

            const info = detectMessageCount();
            this.rangeInfoLabel.textContent = `Detected: ${info.count} messages (${info.source})`;
        },

        updateCheckboxStates() {
            const refs = this.checkboxRefs;
            if (!refs.modelCheck || !refs.thinkingCheck) return;

            refs.thinkingCheck.checkbox.disabled = !CONFIG.INCLUDE_MODEL;
            refs.thinkingCheck.wrapper.style.opacity = CONFIG.INCLUDE_MODEL ? '1' : '0.5';
            if (!CONFIG.INCLUDE_MODEL) {
                CONFIG.INCLUDE_THINKING = false;
                refs.thinkingCheck.checkbox.checked = false;
                saveSettings();
            }

            if (refs.collapsibleCheck) {
                refs.collapsibleCheck.checkbox.disabled = !CONFIG.INCLUDE_THINKING;
                refs.collapsibleCheck.wrapper.style.opacity = CONFIG.INCLUDE_THINKING ? '1' : '0.5';
            }

            if (refs.codeExecCheck) {
                refs.codeExecCheck.checkbox.disabled = !CONFIG.INCLUDE_MODEL;
                refs.codeExecCheck.wrapper.style.opacity = CONFIG.INCLUDE_MODEL ? '1' : '0.5';
                if (!CONFIG.INCLUDE_MODEL) {
                    CONFIG.INCLUDE_CODE_EXECUTION = false;
                    refs.codeExecCheck.checkbox.checked = false;
                    saveSettings();
                }
            }

            if (refs.collapsibleCodeCheck) {
                refs.collapsibleCodeCheck.checkbox.disabled = !CONFIG.INCLUDE_CODE_EXECUTION;
                refs.collapsibleCodeCheck.wrapper.style.opacity = CONFIG.INCLUDE_CODE_EXECUTION ? '1' : '0.5';
            }

            if (refs.collapsibleResultCheck) {
                refs.collapsibleResultCheck.checkbox.disabled = !CONFIG.INCLUDE_CODE_EXECUTION;
                refs.collapsibleResultCheck.wrapper.style.opacity = CONFIG.INCLUDE_CODE_EXECUTION ? '1' : '0.5';
            }

            if (refs.imagesCheck && refs.embedCheck) {
                refs.embedCheck.checkbox.disabled = !CONFIG.INCLUDE_IMAGES;
                refs.embedCheck.wrapper.style.opacity = CONFIG.INCLUDE_IMAGES ? '1' : '0.5';
            }
        },

        // v2.5.1: called by every Tampermonkey-menu toggle so an OPEN panel
        // re-syncs live instead of going stale (three-surface sync fix).
        refreshIfOpen() {
            if (!this.isOpen) return;
            try { this.show(this.anchor || document.getElementById('powerllm-fab')); } catch (e) {}
        },

        show(anchorElement) {
            if (!this.shadowHost) this.init();
            if (!document.body.contains(this.shadowHost)) {
                document.body.appendChild(this.shadowHost);
            }
            this.anchor = anchorElement || this.anchor;

            // Sync states
            Object.entries(this.checkboxRefs).forEach(([key, ref]) => {
                const configKeyMap = {
                    userCheck: 'INCLUDE_USER', modelCheck: 'INCLUDE_MODEL',
                    thinkingCheck: 'INCLUDE_THINKING', collapsibleCheck: 'COLLAPSIBLE_THINKING',
                    codeExecCheck: 'INCLUDE_CODE_EXECUTION', collapsibleCodeCheck: 'COLLAPSIBLE_CODE_EXECUTION',
                    collapsibleResultCheck: 'COLLAPSIBLE_CODE_RESULT', imagesCheck: 'INCLUDE_IMAGES',
                    embedCheck: 'IMAGE_EMBED', systemCheck: 'INCLUDE_SYSTEM_PROMPT',
                    yamlCheck: 'YAML_FRONTMATTER', tocCheck: 'TOC', bttCheck: 'BACK_TO_TOP',
                    turnNumbersCheck: 'TURN_NUMBERS', timestampCheck: 'TIMESTAMP',
                    emojiCheck: 'ROLE_EMOJI', stripEmojiCheck: 'STRIP_EMOJI',
                    turboCheck: 'TURBO_ENABLED', watchCheck: 'WATCH_MODE',
                    autoPinCheck: 'AUTOPIN', copyCodeCheck: 'COPY_CODE',
                    autoCollapseCheck: 'AUTO_COLLAPSE_CODE', wideCheck: 'WIDE_MODE',
                    zenCheck: 'ZEN_MODE', keepAliveCheck: 'KEEP_ALIVE',
                    autoContinueCheck: 'AUTO_CONTINUE', tokenHudCheck: 'TOKEN_HUD',
                    nblmArtifactsCheck: 'NBLM_ARTIFACTS', nblmSourcesCheck: 'NBLM_SOURCE_LIST',
                    // v2.5 QOL keys
                    inputAutogrowCheck: 'INPUT_AUTOGROW', draftGuardCheck: 'DRAFT_GUARD',
                    scrollGuardCheck: 'SCROLL_GUARD', jumpBottomCheck: 'JUMP_BOTTOM',
                    niceScrollCheck: 'NICE_SCROLL', inputFocusCheck: 'INPUT_FOCUS',
                    promptHistoryCheck: 'PROMPT_HISTORY', enterSendCheck: 'ENTER_SEND',
                    soundCompleteCheck: 'SOUND_ON_COMPLETE', streamingGuardCheck: 'STREAMING_GUARD',
                    claudeQuotaCheck: 'CLAUDE_QUOTA_BAR', dsUsageCheck: 'DEEPSEEK_TOKEN_USAGE'
                };
                const cfgKey = configKeyMap[key];
                if (cfgKey && ref) ref.checkbox.checked = !!CONFIG[cfgKey];
            });

            if (this.filenameInput) this.filenameInput.value = CONFIG.FILENAME_TEMPLATE;
            this.rangeFromInput.value = (CONFIG.RANGE_MODE === 'custom' && CONFIG.RANGE_START > 0) ? CONFIG.RANGE_START : '';
            this.rangeToInput.value = (CONFIG.RANGE_MODE === 'custom' && CONFIG.RANGE_END > 0) ? CONFIG.RANGE_END : '';

            this.updateCheckboxStates();
            this.updateRangeStates();
            this.updateFormatChips();
            if (IS_AISTUDIO) this.updateToggleState();

            const rect = anchorElement.getBoundingClientRect();

            // v2.2: display (hidden) first so the panel's REAL size can be measured,
            // then clamp top/left so the whole menu stays inside the viewport.
            // The old fixed `- 420` guess cut the menu off on short windows.
            const M = 8;
            this.panel.style.visibility = 'hidden';
            this.panel.style.display = 'block';
            const pw = this.panel.offsetWidth;
            const ph = this.panel.offsetHeight;

            let top = rect.bottom + 4;
            if (top + ph > window.innerHeight - M) top = Math.max(M, window.innerHeight - ph - M);
            this.panel.style.top = `${top}px`;

            if (rect.left > window.innerWidth / 2 || rect.left + pw > window.innerWidth - M) {
                this.panel.style.right = `${Math.max(M, window.innerWidth - rect.right)}px`;
                this.panel.style.left = 'auto';
            } else {
                this.panel.style.left = `${Math.max(M, rect.left)}px`;
                this.panel.style.right = 'auto';
            }

            this.panel.style.visibility = '';
            this.panel.style.display = 'block';
            this.isOpen = true;

            if (this.closeHandler) {
                document.removeEventListener('mousedown', this.closeHandler, true);
            }

            this.closeHandler = (e) => {
                if (!this.isOpen) return;
                const path = e.composedPath ? e.composedPath() : [];
                if (path.includes(this.shadowHost)) return;
                if (e.target === downloadButton || downloadButton.contains(e.target)) return;
                this.hide();
            };

            this.escapeHandler = (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.hide();
                }
            };

            setTimeout(() => {
                document.addEventListener('mousedown', this.closeHandler, true);
                document.addEventListener('keydown', this.escapeHandler, true);
            }, 100);
        },

        hide() {
            if (this.panel) {
                this.panel.style.display = 'none';
            }
            this.isOpen = false;

            if (this.closeHandler) {
                document.removeEventListener('mousedown', this.closeHandler, true);
                this.closeHandler = null;
            }
            if (this.escapeHandler) {
                document.removeEventListener('keydown', this.escapeHandler, true);
                this.escapeHandler = null;
            }
        },

        toggle(anchorElement) {
            if (this.isOpen) {
                this.hide();
            } else {
                this.show(anchorElement);
            }
        }
    };

    //================================================================================
    // NAVIGATION HANDLER (clears captured data on chat switch — base script)
    //================================================================================

    function clearCapturedData() {
        if (Date.now() - capturedTimestamp < 2000) {
            return;
        }
        capturedChatData = null;
        capturedTimestamp = 0;
    }

    let historyPatched = false;
    function patchHistory() {
        if (historyPatched || typeof history === 'undefined') return;
        historyPatched = true;

        const originalPushState = history.pushState;
        const originalReplaceState = history.replaceState;

        try {
            history.pushState = function() {
                clearCapturedData();
                return originalPushState.apply(this, arguments);
            };

            history.replaceState = function() {
                clearCapturedData();
                return originalReplaceState.apply(this, arguments);
            };

            window.addEventListener('popstate', clearCapturedData);
        } catch (e) {
            log(`History patch failed: ${e.message}`, 'warn');
        }
    }

    //================================================================================
    // INITIALIZATION
    //================================================================================

    function initialize() {
        loadSettings();
        installStyles();
        patchHistory();

        if (IS_AISTUDIO) {
            installXHRInterceptor();
            Turbo.enabled = CONFIG.TURBO_ENABLED;
            Turbo.BASE_MAX_VISIBLE = CONFIG.TURBO_MAX_VISIBLE;
            Turbo.MAX_VISIBLE = CONFIG.TURBO_MAX_VISIBLE;
            if (Turbo.enabled) Turbo.attachObserver();
        }

        // v2: NetSniffer runs everywhere so unknown platforms (notrack, meta.ai,
        // manus, lmarena, orbio, genspark, storm, venice…) get API-grade exports.
        NetSniffer.install();

        // v2: QOL features (AutoPin, CopyCode, Wide, Zen, KeepAlive, AutoContinue,
        // TokenHUD, GenericTurbo) boot from persisted settings.
        bootQOL();

        // Watch Mode autostart
        if (CONFIG.WATCH_MODE) {
            setTimeout(() => Watch.start(), 3000);
        }

        const boot = () => {
            createFloatingButton();
        };
        if (document.readyState === 'loading') {
            window.addEventListener('DOMContentLoaded', boot);
        } else {
            boot();
        }

        // Re-inject the button if the site re-renders the body (SPA behavior)
        const observer = new MutationObserver(debounce(() => {
            createFloatingButton();
        }, 500));
        if (document.body) observer.observe(document.body, { childList: true, subtree: false });

        // Userscript menu commands
        if (typeof GM_registerMenuCommand === 'function') {
            GM_registerMenuCommand('📥 Export current chat', () => exportCurrentConversation());
            GM_registerMenuCommand('📋 Copy Markdown to clipboard', () => copyExportMarkdown());
            GM_registerMenuCommand('🗂️ Export JSON', () => exportConversationJSON());
            GM_registerMenuCommand('⚙️ Open Settings', () => SettingsPanel.toggle(document.getElementById('powerllm-fab')));
            GM_registerMenuCommand('👁 Toggle Watch Mode', () => { Watch.toggle(); CONFIG.WATCH_MODE = Watch.enabled; saveSettings(); SettingsPanel.refreshIfOpen(); });
            GM_registerMenuCommand('🗄 Open Vault', () => openVaultDialog());
            GM_registerMenuCommand('🌳 Branch Explorer', () => openBranchExplorer());
            // v2.7.0: free-positioned button — reset back to the docked default
            // v2.7.2: resets THIS site's slot (or the shared one when linked)
            GM_registerMenuCommand('📍 Reset button position', () => {
                if (CONFIG.FAB_POS_LINKED) CONFIG.FAB_POS = null;
                else delete CONFIG.FAB_POS_SITES[fabSiteKey()];
                saveSettings();
                const fab = document.getElementById('powerllm-fab');
                if (fab) applyButtonPosition(fab);
                showToast(CONFIG.FAB_POS_LINKED
                    ? 'Button position reset to the docked default (all sites).'
                    : `Button position reset to the docked default for ${fabSiteKey()}.`, 'info');
            });
            // v2.7.2: link-all — one shared position across every site again
            GM_registerMenuCommand('📍 FAB position: per-site ⇄ linked (all sites)', () => toggleFabPosLink());
            // v2.7.2: Mascot Mode — Agetha replaces the download arrow on the dock tile
            GM_registerMenuCommand('🎭 Mascot mode: toggle', () => {
                CONFIG.MASCOT_MODE = !CONFIG.MASCOT_MODE;
                saveSettings();
                const fab = document.getElementById('powerllm-fab');
                if (fab) {
                    fab.classList.toggle('powerllm-mascot', CONFIG.MASCOT_MODE);
                    const icon = fab.querySelector('.powerllm-fab-icon');
                    if (icon) TT.setHTML(icon, currentFabIcon());
                }
                showToast(CONFIG.MASCOT_MODE
                    ? 'Mascot mode ON — Agetha has the button.'
                    : 'Mascot mode OFF — classic tile restored.', 'info');
                SettingsPanel.refreshIfOpen();
            });
            GM_registerMenuCommand('⚡ Turbo: toggle DOM pruning', () => {
                CONFIG.TURBO_ENABLED = !CONFIG.TURBO_ENABLED;
                saveSettings();
                if (IS_AISTUDIO) {
                    Turbo.enabled = CONFIG.TURBO_ENABLED;
                    if (Turbo.enabled) Turbo.attachObserver(); else Turbo.restoreFullDOM();
                } else {
                    GenericTurbo.setEnabled(CONFIG.TURBO_ENABLED);
                }
                showToast(`Turbo ${CONFIG.TURBO_ENABLED ? 'ON' : 'OFF'}.`, 'info');
                SettingsPanel.refreshIfOpen();
            });
            GM_registerMenuCommand('🖱️ Copy-code buttons: toggle', () => { CopyCode.toggle(); SettingsPanel.refreshIfOpen(); });
            GM_registerMenuCommand('↔️ Wide mode: toggle', () => { WideMode.toggle(); SettingsPanel.refreshIfOpen(); });
            GM_registerMenuCommand('🧘 Zen mode: toggle', () => { ZenMode.toggle(); SettingsPanel.refreshIfOpen(); });
            GM_registerMenuCommand('💓 Keep-alive: toggle', () => { KeepAlive.toggle(); SettingsPanel.refreshIfOpen(); });
            GM_registerMenuCommand('⏭️ Auto-continue: toggle', () => { AutoContinue.toggle(); SettingsPanel.refreshIfOpen(); });
            GM_registerMenuCommand('📊 Token HUD: toggle', () => { StatsHUD.toggle(); SettingsPanel.refreshIfOpen(); });
            GM_registerMenuCommand('📌 AutoPin: toggle', () => { AutoPin.toggle(); SettingsPanel.refreshIfOpen(); });
            GM_registerMenuCommand('🔔 Sound on complete: toggle', () => { CONFIG.SOUND_ON_COMPLETE = !CONFIG.SOUND_ON_COMPLETE; saveSettings(); showToast(`Sound ${CONFIG.SOUND_ON_COMPLETE ? 'ON' : 'OFF'} — reload page`, 'info'); SettingsPanel.refreshIfOpen(); });
            GM_registerMenuCommand('🚧 Streaming guard: toggle', () => { CONFIG.STREAMING_GUARD = !CONFIG.STREAMING_GUARD; saveSettings(); showToast(`Streaming guard ${CONFIG.STREAMING_GUARD ? 'ON' : 'OFF'}`, 'info'); SettingsPanel.refreshIfOpen(); });
            // v2.6.6: platform-scoped menu entries only where they apply
            if (PLATFORM.id === 'claude') {
                GM_registerMenuCommand('📊 Claude quota bar: toggle', () => { CONFIG.CLAUDE_QUOTA_BAR = !CONFIG.CLAUDE_QUOTA_BAR; saveSettings(); if (CONFIG.CLAUDE_QUOTA_BAR) ClaudeQuotaBar.start(); else ClaudeQuotaBar.stop(); SettingsPanel.refreshIfOpen(); });
            }
            if (PLATFORM.id === 'deepseek') {
                GM_registerMenuCommand('🔢 DeepSeek token usage: toggle', () => { CONFIG.DEEPSEEK_TOKEN_USAGE = !CONFIG.DEEPSEEK_TOKEN_USAGE; saveSettings(); if (CONFIG.DEEPSEEK_TOKEN_USAGE) DeepSeekUsage.start(); else DeepSeekUsage.stop(); SettingsPanel.refreshIfOpen(); });
            }
            GM_registerMenuCommand('🎛️ QOL pack: toggle all', () => {
                const keys = ['INPUT_AUTOGROW','DRAFT_GUARD','SCROLL_GUARD','JUMP_BOTTOM','ENTER_SEND','INPUT_FOCUS','PROMPT_HISTORY','NICE_SCROLL'];
                const on = keys.every(k => CONFIG[k]);
                keys.forEach(k => CONFIG[k] = !on);
                saveSettings();
                showToast('QOL pack ' + (on ? 'OFF' : 'ON') + ' — reload page', 'info');
                SettingsPanel.refreshIfOpen();
            });
            // ---- v2.8.0 Menu Commands ----
            GM_registerMenuCommand('⌨️ Keyboard Shortcuts Guide (Alt+/)', () => { if (typeof ShortcutsGuide !== 'undefined') ShortcutsGuide.toggle(); });
            GM_registerMenuCommand('⌘ Command Palette (Ctrl+K)', () => { if (typeof CommandPalette !== 'undefined') CommandPalette.toggle(); });
            GM_registerMenuCommand('📑 Live Outline (Alt+O)', () => { if (typeof LiveOutline !== 'undefined') LiveOutline.toggle(); });
            GM_registerMenuCommand('✨ Prompt Studio (Slash Prompts)', () => { if (typeof PromptStudio !== 'undefined') PromptStudio.open(); });
            GM_registerMenuCommand('📝 Export DOCX (Word)', async () => {
                if (typeof DocxExporter === 'undefined') return;
                try {
                    await DocxExporter.exportCurrent();
                } catch (e) { v28Toast('DOCX export failed: ' + (e.message || e), 'error'); }
            });
            GM_registerMenuCommand('📋 Copy Formatted HTML (Docs/Notion)', async () => {
                if (typeof DocxExporter === 'undefined') return;
                try {
                    await DocxExporter.copyRichHTML();
                } catch (e) { v28Toast('Rich copy failed: ' + (e.message || e), 'error'); }
            });
            GM_registerMenuCommand('🔁 Copy Handoff Prompt', async () => {
                if (typeof ChunkAndHandoff === 'undefined') return;
                try {
                    const built = await enrichWithArtifacts(await captureCurrentConversation(true));
                    if (built.error) { showToast(built.error, 'error'); return; }
                    const text = ChunkAndHandoff.buildHandoffPrompt(built.conv);
                    await copyTextToClipboard(text);
                    v28Toast('Handoff prompt copied!', 'success');
                } catch (e) { v28Toast('Handoff failed: ' + (e.message || e), 'error'); }
            });
            GM_registerMenuCommand('📦 Export Chunked ZIP', async () => {
                if (typeof ChunkAndHandoff === 'undefined') return;
                try {
                    const built = await enrichWithArtifacts(await captureCurrentConversation(true));
                    if (built.error) { showToast(built.error, 'error'); return; }
                    const limit = CONFIG.CHUNK_MAX_TOKENS > 0 ? CONFIG.CHUNK_MAX_TOKENS : 8000;
                    const chunks = ChunkAndHandoff.splitByTokens(built.conv, limit);
                    const files = chunks.map((c, i) => ({ name: `part_${String(i + 1).padStart(2, '0')}_of_${chunks.length}.md`, data: c.messages.map(m => `## ${m.role}\n\n${m.text || ''}`).join('\n\n') }));
                    const blob = (CONFIG.ZIP_DEFLATE && typeof DeflateZip !== 'undefined') ? await DeflateZip.build(files) : createZip(files);
                    const a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = safeFilename(`${built.conv.title || 'chat'}_chunks_${chunks.length}`, 'zip');
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    v28Toast(`Exported ${chunks.length} chunk(s) ZIP`, 'success');
                } catch (e) { v28Toast('Chunked ZIP failed: ' + (e.message || e), 'error'); }
            });
            GM_registerMenuCommand('🔄 Convert conversations.json → MD ZIP', () => { if (typeof OfficialImporter !== 'undefined') OfficialImporter.openPicker(); });
            GM_registerMenuCommand('💾 Bulk / Incremental Backup', () => { if (typeof BulkBackup !== 'undefined') BulkBackup.runIncremental(); });
            GM_registerMenuCommand('📂 Auto-Backup Folder (toggle)', () => {
                CONFIG.FS_AUTO_BACKUP = !CONFIG.FS_AUTO_BACKUP;
                saveSettings();
                if (typeof FSAutoBackup !== 'undefined') {
                    if (CONFIG.FS_AUTO_BACKUP) FSAutoBackup.start(); else FSAutoBackup.stop();
                }
                v28Toast('Auto-Backup Folder: ' + (CONFIG.FS_AUTO_BACKUP ? 'ON' : 'OFF'), 'info');
            });
            GM_registerMenuCommand('🖼️ Download Page Media ZIP', () => { if (typeof ArtifactBundle !== 'undefined') ArtifactBundle.downloadAllPageMedia(); });
            GM_registerMenuCommand('🔄 Toggle Auto-Retry', () => {
                CONFIG.AUTO_RETRY = !CONFIG.AUTO_RETRY;
                saveSettings();
                if (typeof AutoRetry !== 'undefined') {
                    if (CONFIG.AUTO_RETRY) AutoRetry.start(); else AutoRetry.stop();
                }
                v28Toast('Auto-Retry: ' + (CONFIG.AUTO_RETRY ? 'ON' : 'OFF'), 'info');
            });
            GM_registerMenuCommand('↔️ Toggle RTL Auto-Fix', () => {
                CONFIG.RTL_AUTO_FIX = !CONFIG.RTL_AUTO_FIX;
                saveSettings();
                if (CONFIG.RTL_AUTO_FIX && typeof RTLTypography !== 'undefined') RTLTypography.scan();
                v28Toast('RTL Auto-Fix: ' + (CONFIG.RTL_AUTO_FIX ? 'ON' : 'OFF'), 'info');
            });
            GM_registerMenuCommand('🌑 Toggle OLED Theme', () => { if (typeof ThemesAndFixes !== 'undefined') ThemesAndFixes.toggleOLED(); });
            GM_registerMenuCommand('📊 Toggle Global Context Bar', () => {
                CONFIG.GLOBAL_CTX_BAR = !CONFIG.GLOBAL_CTX_BAR;
                saveSettings();
                if (typeof GlobalCtxBar !== 'undefined') {
                    if (CONFIG.GLOBAL_CTX_BAR) GlobalCtxBar.start(); else GlobalCtxBar.stop();
                }
                v28Toast('Global Context Bar: ' + (CONFIG.GLOBAL_CTX_BAR ? 'ON' : 'OFF'), 'info');
            });
            GM_registerMenuCommand('🛡️ Toggle PII Redact Warning', () => {
                CONFIG.PII_REDACT_WARN = !CONFIG.PII_REDACT_WARN;
                saveSettings();
                v28Toast('PII Redact Warning: ' + (CONFIG.PII_REDACT_WARN ? 'ON' : 'OFF'), 'info');
            });
            GM_registerMenuCommand('🕵️ Toggle Temp Chat', () => { if (typeof TempChat !== 'undefined') TempChat.toggle(); });
        }
    }


    //================================================================================
    // v2 API ENGINES — native internal-API extraction for the major platforms
    // (endpoints/JSON shapes researched from ~50 exporter userscripts on Greasy Fork:
    //  pionxzh ChatGPT Exporter, zion kael 600677, Loominary, AfterChat, dikelps
    //  Gemini exporter, Grok/DeepSeek/Qwen/Kimi/Z.ai adapters, Duck.ai IDB reader).
    // Every engine returns the normalized conversation model from 02_model.js.
    //================================================================================

    const API_DELAY_MS = 400;      // base politeness delay between API calls
    const API_MAX_RETRIES = 3;

    function apiDelay() {
        return delay(API_DELAY_MS + Math.random() * 250);
    }

    // JSON fetch with same-origin credentials, XSSI-prefix stripping and retries.
    async function apiFetch(path, opts = {}) {
        const { method = 'GET', body, headers = {}, accept = 'application/json', raw = false } = opts;
        let lastErr = null;
        for (let attempt = 0; attempt < API_MAX_RETRIES; attempt++) {
            try {
                const res = await fetch(path, {
                    method,
                    credentials: 'same-origin',
                    referrerPolicy: 'same-origin',
                    headers: {
                        accept,
                        ...(body !== undefined ? { 'content-type': 'application/json' } : {}),
                        ...headers
                    },
                    body: body !== undefined ? JSON.stringify(body) : undefined
                });
                if (res.status === 429 || res.status >= 500) {
                    const retryAfter = parseFloat(res.headers.get('retry-after') || '0');
                    await delay(Math.min(15000, Math.max(800 * Math.pow(2, attempt), retryAfter * 1000)));
                    lastErr = new Error(`HTTP ${res.status}`);
                    continue;
                }
                if (res.status === 401) throw new Error('Not logged in / session expired — open the site and log in, then retry.');
                if (!res.ok) {
                    let detail = '';
                    try { detail = (await res.text()).slice(0, 200); } catch (e) {}
                    throw new Error(`HTTP ${res.status}${detail ? `: ${detail}` : ''}`);
                }
                if (raw) return res;
                const text = await res.text();
                const cleaned = text.replace(/^\)\]\}'/, '').trim();
                return cleaned ? JSON.parse(cleaned) : null;
            } catch (e) {
                if (e.message && e.message.startsWith('Not logged in')) throw e;
                lastErr = e;
                await delay(600 * Math.pow(2, attempt));
            }
        }
        throw new Error(`API request failed after ${API_MAX_RETRIES} attempts: ${lastErr ? lastErr.message : 'unknown'}`);
    }

    // localStorage JSON reader used by several token schemes (never throws).
    function lsJSON(key) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch (e) { return null; }
    }

    //================================================================================
    // CHATGPT ENGINE — /backend-api, bearer from /api/auth/session
    //================================================================================

    const ChatGPTApi = {
        token: null,
        accountId: null,
        tokenAt: 0,

        async ensureAuth() {
            if (this.token && Date.now() - this.tokenAt < 120000) return;
            const sess = await apiFetch('/api/auth/session');
            if (!sess || !sess.accessToken) throw new Error('No access token — log in to ChatGPT first.');
            this.token = sess.accessToken;
            this.tokenAt = Date.now();
            try {
                const m = document.cookie.match(/(?:^|;\s*)_account=([^;]+)/);
                if (m) this.accountId = decodeURIComponent(m[1]);
            } catch (e) {}
        },

        headers() {
            const h = { Authorization: `Bearer ${this.token}` };
            if (this.accountId) h['Chatgpt-Account-Id'] = this.accountId;
            return h;
        },

        conversationId() {
            const m = PAGE_URL.match(/chatgpt\.com\/c\/([0-9a-f-]{36})/i) || PAGE_URL.match(/\/c\/([0-9a-f-]{36})/i);
            return m ? m[1] : null;
        },

        async getConversation(id) {
            await this.ensureAuth();
            return apiFetch(`/backend-api/conversation/${id}`, { headers: this.headers() });
        },

        // Walk the mapping tree from current_node up parent links (pionxzh algorithm).
        normalize(data) {
            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = data.title || 'ChatGPT export';
            const mapping = data.mapping || {};
            const nodes = [];

            let startId = data.current_node;
            if (!startId || !mapping[startId]) {
                // fallback: newest leaf by create_time
                const leaf = Object.values(mapping)
                    .filter(n => !n.children || n.children.length === 0)
                    .sort((a, b) => (b.message?.create_time || 0) - (a.message?.create_time || 0))[0];
                startId = leaf ? leaf.id : null;
            }
            let cur = startId;
            const seen = new Set();
            while (cur && mapping[cur] && !seen.has(cur)) {
                seen.add(cur);
                const node = mapping[cur];
                if (node.parent === undefined || node.parent === null) break;
                nodes.unshift(node);
                cur = node.parent;
            }

            let idx = 0;
            for (const node of nodes) {
                const msg = node.message;
                if (!msg || !msg.author) continue;
                const role = msg.author.role;
                if (role === 'system') continue;
                const ct = msg.content?.content_type;
                if (ct === 'model_editable_context' || ct === 'user_editable_context') continue;
                if (msg.recipient && msg.recipient !== 'all') continue;
                if (msg.metadata?.is_visually_hidden_from_conversation) continue;

                const record = {
                    index: ++idx,
                    role: role === 'user' ? 'user' : 'model',
                    kind: role === 'user' ? 'user' : 'response',
                    text: '',
                    thinking: '',
                    code: '',
                    codeResult: '',
                    images: [],
                    timestamp: msg.create_time ? new Date(msg.create_time * 1000).toISOString() : '',
                    model: msg.metadata?.model_slug || ''
                };
                const content = msg.content || {};
                if (ct === 'text' && Array.isArray(content.parts)) {
                    record.text = content.parts.filter(p => typeof p === 'string').join('\n');
                } else if (ct === 'multimodal_text' && Array.isArray(content.parts)) {
                    const texts = [];
                    const imgs = [];
                    for (const p of content.parts) {
                        if (typeof p === 'string') texts.push(p);
                        else if (p && p.content_type === 'image_asset_pointer' && p.asset_pointer) {
                            const fileId = String(p.asset_pointer).replace(/^.*?:\/\//, '');
                            if (fileId && fileId !== 'file-') imgs.push({ kind: 'url', src: fileId, fileId });
                        }
                    }
                    record.text = texts.join('\n');
                    record.images = imgs;
                } else if (ct === 'code') {
                    record.kind = 'code';
                    record.code = content.text || '';
                } else if (ct === 'execution_output') {
                    record.kind = 'code_result';
                    record.codeResult = content.text || '';
                } else if (ct === 'thoughts' || ct === 'reasoning_recap') {
                    record.kind = 'thinking';
                    record.thinking = (content.thoughts || []).map(t => t.summary || t.content || '').filter(Boolean).join('\n') || content.content || '';
                } else if (ct === 'tether_browsing_code') {
                    record.kind = 'code';
                    record.code = content.text || '';
                }
                if (!record.text && !record.thinking && !record.code && !record.codeResult && record.images.length === 0) continue;
                conv.messages.push(record);
            }
            if (nodes.length > 0) {
                const modelNode = [...nodes].reverse().find(n => n.message?.metadata?.model_slug);
                if (modelNode) conv.model = modelNode.message.metadata.model_slug;
            }
            return conv;
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No conversation selected — open a chat at chatgpt.com/c/… first.' };
            const data = await this.getConversation(id);
            if (!data || !data.mapping) return { error: 'Conversation fetch failed (mapping missing).' };
            return { conv: this.normalize(data) };
        }
    };

    //================================================================================
    // CLAUDE ENGINE — /api/organizations/{org}/chat_conversations (superclaude API)
    //================================================================================

    // v2.4: org id fast path — lastActiveOrg cookie (verified by greasyfork 574914),
    // then fallback to iterating /api/organizations.
    function claudeOrgFromCookie() {
        try { const m = document.cookie.match(/(?:^|;\s*)lastActiveOrg=([^;]+)/); if (m) return decodeURIComponent(m[1]); } catch (e) {}
        return null;
    }

    const ClaudeApi = {
        // v2.5.2: this method was missing entirely — build()/loadBranchData() called
        // ClaudeApi.conversationId() and got a swallowed TypeError ("no tree
        // available" even with branches visible). claude.ai/chat/<uuid> pattern
        // per the SuperClaude/Powerest bookmarklet (GF 539886).
        conversationId() {
            const u = (typeof location !== 'undefined' && location.href) || '';
            const m = u.match(/claude\.ai\/chat\/([0-9a-f-]{36})/i) || u.match(/\/chat\/([0-9a-f-]{36})/i);
            return m ? m[1].toLowerCase() : null;
        },

        async ensureOrg() {
            if (this.org && Date.now() - this.orgAt < 60000) return this.org;
            // 1) cookie
            try {
                const m = document.cookie.match(/(?:^|;\s*)lastActiveOrg=([^;]+)/);
                if (m) { this.org = decodeURIComponent(m[1]); this.orgAt = Date.now(); return this.org; }
            } catch (e) {}
            // 2) API fallback
            const orgs = await apiFetch('/api/organizations');
            const list = Array.isArray(orgs) ? orgs : (orgs?.organizations || []);
            const chatOrg = list.find(o => Array.isArray(o.capabilities) && o.capabilities.includes('chat')) || list[0];
            if (!chatOrg || !chatOrg.uuid) throw new Error('Could not resolve Claude organization.');
            this.org = chatOrg.uuid;
            this.orgAt = Date.now();
            return this.org;
        },

        async getTree(convId) {
            const org = await this.ensureOrg();
            return apiFetch(`/api/organizations/${org}/chat_conversations/${convId}?tree=true&rendering_mode=messages&render_all_tools=true&consistency=eventual`);
        },

        // content blocks -> normalized messages (superclaude extractText logic)
        normalize(data) {
            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = data.name || 'Claude export';

            // Build children index by parent_message_uuid (superclaude tree.buildIndex)
            const byUuid = new Map();
            const childrenOf = new Map();
            const msgs = data.chat_messages || [];
            for (const m of msgs) {
                byUuid.set(m.uuid, m);
                const p = m.parent_message_uuid;
                if (!childrenOf.has(p)) childrenOf.set(p, []);
                childrenOf.get(p).push(m);
            }
            for (const list of childrenOf.values()) {
                list.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
            }

            // current branch: walk from current_leaf_message_uuid to root
            const ROOT = '00000000-0000-4000-8000-000000000000';
            const chain = [];
            let cur = data.current_leaf_message_uuid;
            const seen = new Set();
            while (cur && byUuid.has(cur) && !seen.has(cur)) {
                seen.add(cur);
                const m = byUuid.get(cur);
                chain.unshift(m);
                if (!m.parent_message_uuid || m.parent_message_uuid === ROOT) break;
                cur = m.parent_message_uuid;
            }

            let idx = 0;
            for (const m of chain) {
                const record = {
                    index: ++idx,
                    role: m.sender === 'human' ? 'user' : 'model',
                    kind: m.sender === 'human' ? 'user' : 'response',
                    text: '',
                    thinking: '',
                    code: '',
                    codeResult: '',
                    images: [],
                    timestamp: m.created_at || '',
                    model: ''
                };
                if (Array.isArray(m.content)) {
                    const texts = [], thinks = [], tools = [];
                    for (const block of m.content) {
                        if (block.type === 'text' && block.text) texts.push(block.text);
                        else if (block.type === 'thinking' && block.thinking) thinks.push(block.thinking);
                        else if (block.type === 'tool_use' && block.name) tools.push(`[tool: ${block.name}]`);
                        else if (block.type === 'tool_result' && typeof block.content === 'string') tools.push(block.content);
                    }
                    record.text = texts.join('\n');
                    record.thinking = thinks.join('\n\n');
                    if (tools.length && !texts.length) record.text = tools.join('\n');
                    else if (tools.length) record.text += '\n' + tools.join('\n');
                } else if (typeof m.text === 'string') {
                    record.text = m.text;
                }
                if (CONFIG.INCLUDE_IMAGES && Array.isArray(m.attachments)) {
                    record.images = m.attachments
                        .filter(a => a.file_url || a.url || (a.extracted_content && /^data:image\//.test(a.extracted_content)))
                        .map(a => ({
                            kind: /^data:image\//.test(a.file_url || a.url || a.extracted_content || '') ? 'data' : 'url',
                            src: a.file_url || a.url || a.extracted_content
                        }));
                }
                if (!record.text && !record.thinking && record.images.length === 0) continue;
                conv.messages.push(record);
            }
            return conv;
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No conversation selected — open a chat at claude.ai/chat/… first.' };
            const data = await this.getTree(id);
            if (!data || !Array.isArray(data.chat_messages)) {
                return { error: 'Claude API fetch failed (cloudflare/login?) — try DOM mode.' };
            }
            return { conv: this.normalize(data) };
        }
    };

    //================================================================================
    // GEMINI ENGINE — batchexecute RPC hNvQHb (dikelps exporter protocol)
    //================================================================================

    const GeminiApi = {
        config: null,

        readConfig() {
            if (this.config) return this.config;
            const w = typeof window !== 'undefined' ? window : null;
            const g = w && w.WIZ_global_data;
            if (g) {
                this.config = { bl: g.cfb2h, sid: g.FdrFJe, at: g.SNlM0e };
                return this.config;
            }
            // fallback: scrape the token from the DOM/html
            try {
                const html = document.documentElement.innerHTML;
                const at = html.match(/"SNlM0e":"([^"]+)"/);
                const bl = html.match(/"cfb2h":"([^"]+)"/);
                const sid = html.match(/"FdrFJe":"([^"]+)"/);
                if (at && bl && sid) {
                    this.config = { bl: bl[1], sid: sid[1], at: at[1] };
                    return this.config;
                }
            } catch (e) {}
            return null;
        },

        convKey() {
            const m = PAGE_URL.match(/gemini\.google\.com\/(?:u\/\d+\/)?app\/([a-z0-9]+)/i);
            if (!m) return null;
            return m[1].startsWith('c_') ? m[1] : 'c_' + m[1];
        },

        accountScopedPath(path) {
            const m = PAGE_URL.match(/gemini\.google\.com\/(u\/\d+)\//i);
            return m ? `/${m[1]}${path}` : path;
        },

        // One batchexecute call; returns [rawTurns, cursor]
        async rpcHistory(convKey, cursor, pageSize = 50) {
            const cfg = this.readConfig();
            if (!cfg) throw new Error('Gemini page config not found (WIZ_global_data unavailable).');
            const rpcArgs = JSON.stringify([convKey, pageSize, cursor, 1, [0], [4], null, 1]);
            const fReq = JSON.stringify([[['hNvQHb', rpcArgs, null, 'generic']]]);
            const params = new URLSearchParams({
                'rpcids': 'hNvQHb',
                'source-path': location.pathname,
                'bl': cfg.bl,
                'f.sid': cfg.sid,
                'hl': (navigator.language || 'en').split('-')[0],
                '_reqid': String(Math.floor(Math.random() * 900000) + 100000),
                'rt': 'c'
            });
            const res = await fetch(this.accountScopedPath('/_/BardChatUi/data/batchexecute') + '?' + params.toString(), {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
                    'X-Same-Domain': '1'
                },
                body: new URLSearchParams({ 'f.req': fReq, 'at': cfg.at }).toString()
            });
            if (!res.ok) throw new Error(`Gemini RPC HTTP ${res.status}`);
            const text = await res.text();
            return this.parseBatchexecute(text);
        },

        parseBatchexecute(text) {
            // batchexecute envelope: )]}' followed by a JSON array of frames.
            // Each frame: ["wrb.fr", "hNvQHb", "<json-string payload>", null, "generic"].
            // The payload is a JSON-encoded STRING needing a second parse; per the
            // dikelps exporter: payload[0] = rawTurns array, payload[1] = cursor.
            const cleaned = text.replace(/^\)\]\}'?\n?/, '');
            let frames;
            try { frames = JSON.parse(cleaned); } catch (e) { return [null, null]; }
            if (!Array.isArray(frames)) return [null, null];

            for (const frame of frames) {
                if (!Array.isArray(frame) || frame[0] !== 'wrb.fr') continue;
                const payloadStr = frame[2];
                if (typeof payloadStr !== 'string') continue;
                let payload;
                try { payload = JSON.parse(payloadStr); } catch (e) { continue; }
                if (!Array.isArray(payload)) continue;
                // payload[0] is normally the turns ARRAY; but a single-turn page
                // could make payload[0] itself a turn. Disambiguate: a turn's [0]
                // is an ids-triple ["c_…","r1",null] (scalars); a turns array's [0]
                // is a full turn (nested array).
                let rawTurns = Array.isArray(payload[0]) ? payload[0] : null;
                if (rawTurns && rawTurns.length > 0 && !Array.isArray(rawTurns[0])) {
                    rawTurns = [payload]; // payload[0] was a single turn — wrap the payload
                }
                const cursor = payload.length > 1 && typeof payload[1] === 'string' ? payload[1] : null;
                if (rawTurns) return [rawTurns, cursor];
            }
            return [null, null];
        },

        async build() {
            const key = this.convKey();
            if (!key) return { error: 'No conversation selected — open a chat at gemini.google.com/app/… first.' };
            const turns = [];
            let cursor = null;
            const seenCursors = new Set();
            for (let page = 0; page < 100; page++) {
                const [rawTurns, nextCursor] = await this.rpcHistory(key, cursor);
                if (!rawTurns || rawTurns.length === 0) break;
                turns.push(...rawTurns);
                if (!nextCursor || nextCursor === '' || seenCursors.has(nextCursor)) break;
                seenCursors.add(cursor || '');
                cursor = nextCursor;
                await apiDelay();
            }
            if (turns.length === 0) return { error: 'Gemini RPC returned no turns — DOM fallback recommended.' };

            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = document.title.replace(/\s*[-·]\s*Gemini.*$/i, '').trim() || 'Gemini export';

            let idx = 0;
            for (const raw of turns) {
                // rawTurn shape: [[convId, responseId, parentResponseId], null?, [userMarkdown, [ts, ns]], [candidates]]
                try {
                    const ids = raw[0] || [];
                    const userMd = raw[2] && raw[2][0] && raw[2][0][0];
                    if (typeof userMd === 'string' && userMd) {
                        conv.messages.push({
                            index: ++idx,
                            role: 'user',
                            kind: 'user',
                            text: userMd,
                            thinking: '', code: '', codeResult: '', images: [],
                            timestamp: raw[2] && raw[2][1] ? new Date(Number(raw[2][1][0]) * 1000).toISOString() : ''
                        });
                    }
                    const candidate = (raw[3] && raw[3][0] && Array.isArray(raw[3][0]))
                        ? (raw[3][0].find(c => c && c[1] && typeof c[1][0] === 'string' && c[1][0]) || raw[3][0][0])
                        : null;
                    if (candidate && candidate[1] && typeof candidate[1][0] === 'string') {
                        conv.messages.push({
                            index: ++idx,
                            role: 'model',
                            kind: 'response',
                            text: candidate[1][0],
                            thinking: '', code: '', codeResult: '', images: [],
                            timestamp: ''
                        });
                    }
                } catch (e) { /* skip malformed turn */ }
            }
            return { conv };
        }
    };

    //================================================================================
    // GROK ENGINE — /rest/app-chat REST, cookie session
    //================================================================================

    const GrokApi = {
        conversationId() {
            const m = PAGE_URL.match(/grok\.com\/conversation\/([a-z0-9-]+)/i);
            return m ? m[1] : null;
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No conversation selected — open grok.com/conversation/… first.' };

            // 1) response-node graph (gives parent links + ordering)
            const nodesData = await apiFetch(`/rest/app-chat/conversations/${id}/response-node?includeThreads=true`);
            const nodes = (nodesData && nodesData.responseNodes) || [];
            if (nodes.length === 0) return { error: 'Grok API returned no response nodes — DOM fallback recommended.' };

            // 2) batch load all messages (chunks of 50)
            const responseIds = nodes.map(n => n.responseId);
            const responses = [];
            for (let i = 0; i < responseIds.length; i += 50) {
                const chunk = responseIds.slice(i, i + 50);
                // v2.4: responseIds must be POSTed in batches of <=150 (sernik77 gist).
            if (!chunk.length) continue;
            const data = await apiFetch(`/rest/app-chat/conversations/${id}/load-responses`, {
                    method: 'POST',
                    body: { responseIds: chunk }
                });
                responses.push(...((data && data.responses) || []));
                if (i + 50 < responseIds.length) await apiDelay();
            }

            // 3) rebuild the current chain via parentResponseId from the tip
            const byId = new Map();
            for (const r of responses) byId.set(r.responseId, r);
            const nodeById = new Map(nodes.map(n => [n.responseId, n]));

            let tip = null;
            for (const n of nodes) {
                const isLeaf = !nodes.some(x => x.parentResponseId === n.responseId);
                if (isLeaf) {
                    if (!tip || new Date(n.createTime || 0) > new Date(tip.createTime || 0)) tip = n;
                }
            }
            const chain = [];
            let cur = tip ? tip.responseId : null;
            const seen = new Set();
            while (cur && byId.has(cur) && !seen.has(cur)) {
                seen.add(cur);
                const r = byId.get(cur);
                chain.unshift(r);
                const node = nodeById.get(cur);
                cur = node ? node.parentResponseId : null;
            }

            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = document.title.replace(/\s*[-·]\s*Grok.*$/i, '').trim() || 'Grok export';
            let idx = 0;
            for (const r of chain) {
                const record = {
                    index: ++idx,
                    role: r.sender === 'human' ? 'user' : 'model',
                    kind: r.sender === 'human' ? 'user' : 'response',
                    text: r.message || '',
                    thinking: '',
                    code: '',
                    codeResult: '',
                    images: (CONFIG.INCLUDE_IMAGES && Array.isArray(r.fileAttachmentAssetMetadata))
                        ? r.fileAttachmentAssetMetadata.map(a => ({ kind: 'url', src: a.url || a.assetUrl || '' })).filter(i => i.src)
                        : [],
                    timestamp: r.createTime || '',
                    model: r.model || ''
                };
                if (!record.text && record.images.length === 0) continue;
                conv.messages.push(record);
            }
            return { conv };
        }
    };

    //================================================================================
    // DEEPSEEK ENGINE — /api/v0, Bearer from localStorage.userToken
    //================================================================================

    const DeepSeekApi = {
        token() {
            const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('userToken') : null;
            if (!raw) return null;
            try {
                const obj = JSON.parse(raw);
                return obj && obj.value ? obj.value : null;
            } catch (e) { return raw; }
        },

        conversationId() {
            const m = PAGE_URL.match(/chat\.deepseek\.com\/a\/chat\/s\/([0-9a-f-]+)/i);
            return m ? m[1] : null;
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No conversation selected — open chat.deepseek.com/a/chat/s/… first.' };
            const token = this.token();
            if (!token) return { error: 'No DeepSeek token in localStorage — log in first.' };

            const data = await apiFetch(`/api/v0/chat/history_messages?chat_session_id=${id}`, {
                headers: {
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                    'x-client-platform': 'web',
                    'x-client-version': '2.2.0'
                }
            });
            const envelope = data && (data.data && data.data.biz_data) ? data.data.biz_data : data;
            const msgs = (envelope && envelope.chat_messages) || [];
            if (msgs.length === 0) return { error: 'DeepSeek API returned no messages — DOM fallback recommended.' };

            // parent_id chain from the newest leaf (all branches in one response)
            const byId = new Map();
            for (const m of msgs) byId.set(m.message_id, m);
            let tip = msgs[0];
            for (const m of msgs) if (new Date(m.inserted_at || 0) > new Date(tip.inserted_at || 0)) tip = m;
            const chain = [];
            let cur = tip.message_id;
            const seen = new Set();
            while (cur && byId.has(cur) && !seen.has(cur)) {
                seen.add(cur);
                const m = byId.get(cur);
                chain.unshift(m);
                cur = m.parent_id;
            }

            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = document.title.replace(/\s*[-·]\s*DeepSeek.*$/i, '').trim() || 'DeepSeek export';
            let idx = 0;
            for (const m of chain) {
                const record = {
                    index: ++idx,
                    role: (m.role || '').toLowerCase() === 'user' ? 'user' : 'model',
                    kind: 'response',
                    text: m.content || '',
                    thinking: (m.thinking_content || '') && CONFIG.INCLUDE_THINKING ? m.thinking_content : '',
                    code: '', codeResult: '',
                    images: [],
                    timestamp: m.inserted_at || '',
                    model: ''
                };
                record.kind = record.role === 'user' ? 'user' : 'response';
                if (m.search_results && Array.isArray(m.search_results) && m.search_results.length) {
                    record.text += `\n\n> Sources: ${m.search_results.slice(0, 10).map(s => (s.title ? `[${s.title}](${s.url || ''})` : '')).filter(Boolean).join(', ')}`;
                }
                if (!record.text && !record.thinking) continue;
                conv.messages.push(record);
            }
            return { conv };
        }
    };

    //================================================================================
    // QWEN ENGINE — /api/v2, JWT from localStorage qwen_access_token_state
    //================================================================================

    const QwenApi = {
        token() {
            const obj = lsJSON('qwen_access_token_state');
            return obj && obj.token ? obj.token : null;
        },

        conversationId() {
            const m = PAGE_URL.match(/chat\.qwen\.ai\/(?:c|chat)\/([0-9a-f-]+)/i) || PAGE_URL.match(/\/chat\/([0-9a-f-]{36})/i);
            return m ? m[1] : null;
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No conversation selected on chat.qwen.ai.' };
            const token = this.token();
            // v2.4: API validates a client-version header; scrape the real build
            // version from resource timing entries (AfterChat-verified trick).
            let feVersion = '0.3.26';
            try {
                for (const e of (performance.getEntriesByType ? performance.getEntriesByType('resource') : [])) {
                    const m = (e.name || '').match(/qwen-chat-fe\/(\d+\.\d+\.\d+)/);
                    if (m) { feVersion = m[1]; break; }
                }
            } catch (err) { /* keep default */ }
            const data = await apiFetch(`/api/v2/chats/${id}`, {
                headers: {
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                    'x-client-version': feVersion
                }
            });
            const chat = data && data.chat ? data.chat : data;
            const history = chat && chat.history ? chat.history : null;
            if (!history || !history.messages) return { error: 'Qwen API returned no history — DOM fallback recommended.' };

            // messages is an id map; currentId marks the branch tip (walk parentId chain)
            const map = history.messages;
            let cur = history.currentId || null;
            const chain = [];
            const seen = new Set();
            while (cur && map[cur] && !seen.has(cur)) {
                seen.add(cur);
                const m = map[cur];
                chain.unshift(m);
                cur = m.parentId;
            }

            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = (chat && chat.title) || document.title.replace(/\s*[-·]\s*Qwen.*$/i, '').trim() || 'Qwen export';
            let idx = 0;
            for (const m of chain) {
                const record = {
                    index: ++idx,
                    role: m.role === 'user' ? 'user' : 'model',
                    kind: 'response',
                    text: '',
                    thinking: '',
                    code: '', codeResult: '', images: [],
                    timestamp: m.createdAt ? new Date(m.createdAt).toISOString() : ''
                };
                record.kind = record.role === 'user' ? 'user' : 'response';
                if (typeof m.content === 'string') {
                    record.text = m.content;
                } else if (Array.isArray(m.content_list)) {
                    const texts = [], thinks = [];
                    for (const blk of m.content_list) {
                        if (blk.phase === 'answer' && blk.content) texts.push(blk.content);
                        else if ((blk.phase === 'think' || blk.phase === 'thinking_summary') && blk.content) thinks.push(blk.content);
                        else if (blk.phase === 'image_gen_tool' && blk.content) texts.push(`![generated image](${blk.content})`);
                    }
                    record.text = texts.join('\n');
                    record.thinking = thinks.join('\n\n');
                }
                if (m.reasoning_content && !record.thinking) record.thinking = m.reasoning_content;
                if (!record.text && !record.thinking) continue;
                conv.messages.push(record);
            }
            return { conv };
        }
    };

    //================================================================================
    // Z.AI / GLM ENGINE — /api/v1, JWT from localStorage 'token', x-region
    //================================================================================
    // v2.9: batched full-content fetching + account-wide conversation listing,
    // ported from zai-chat-exporter (MIT © 2026 Carlos Javier Cuervo Baracaldo,
    // batched-fetch recovery upstreamed by @a23bc):
    // https://github.com/carlonox/zai-chat-exporter
    //   - POST /api/v1/chats/{id}/messages/batch → full message bodies in
    //     chunks of 50 IDs, retried with exponential backoff, with a
    //     completeness report (missing IDs are surfaced, never silently lost).
    //   - GET /api/v1/chats/?page=N&type=default → paginated chat summaries
    //     (page size 20) for the account-wide bulk backup.

    // Chunked, retrying client for the messages/batch endpoint. Ported from
    // zai-chat-exporter's getMessagesBatched() (MIT) and adapted to PowerLLM:
    // ZaiApi auth headers, injectable fetch/sleep for tests.
    const ZaiBatch = {
        BATCH_SIZE: 50,
        MAX_RETRIES: 3,
        RETRY_DELAY_MS: 500,

        async fetchFull(chatId, messageIds, opts = {}) {
            const batchSize = opts.batchSize || this.BATCH_SIZE;
            const maxRetries = opts.maxRetries !== undefined ? opts.maxRetries : this.MAX_RETRIES;
            const retryDelayMs = opts.retryDelayMs !== undefined ? opts.retryDelayMs : this.RETRY_DELAY_MS;
            const fetchImpl = opts.fetchImpl || ((url, init) => fetch(url, init));
            const sleepImpl = opts.sleepImpl || delay;

            // Normalize + de-duplicate the requested IDs, preserving order.
            const seen = new Set();
            const requestedIds = [];
            if (Array.isArray(messageIds)) {
                for (const id of messageIds) {
                    if (id === undefined || id === null) continue;
                    const idStr = String(id);
                    if (seen.has(idStr)) continue;
                    seen.add(idStr);
                    requestedIds.push(idStr);
                }
            }
            if (requestedIds.length === 0) {
                return { messages: {}, requestedIds: [], returnedIds: [], missingIds: [], duplicateCount: 0, unexpectedIds: [], errors: [], complete: true };
            }
            const batches = [];
            for (let b = 0; b < requestedIds.length; b += batchSize) batches.push(requestedIds.slice(b, b + batchSize));

            const merged = {};
            const returnedSeen = new Set();
            const returnedIds = [];
            let duplicateCount = 0;
            const unexpectedIds = [];
            const errors = [];

            const postBatch = async (batchIds) => {
                const res = await fetchImpl(`/api/v1/chats/${chatId}/messages/batch`, {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: ZaiApi.headers(),
                    body: JSON.stringify({ ids: batchIds })
                });
                if (!res.ok) {
                    const err = new Error(`Batch HTTP ${res.status} for ${batchIds.length} ids`);
                    err.httpStatus = res.status;
                    throw err;
                }
                return res.json();
            };
            const fetchWithRetry = async (batchIds, attempt) => {
                try {
                    const d = await postBatch(batchIds);
                    // Observed shape: { data: { <id>: <message> } }; accept a bare
                    // id→message map too (be defensive about API variants).
                    if (d && typeof d === 'object') {
                        if (d.data && typeof d.data === 'object' && !Array.isArray(d.data)) return d.data;
                        if (!Array.isArray(d)) return d;
                    }
                    return {};
                } catch (err) {
                    if (attempt < maxRetries) {
                        await sleepImpl(retryDelayMs * Math.pow(2, attempt - 1));
                        return fetchWithRetry(batchIds, attempt + 1);
                    }
                    errors.push(err && err.message ? err.message : String(err));
                    return {};
                }
            };
            for (const batchIds of batches) {
                const batchData = await fetchWithRetry(batchIds, 1);
                for (const k of Object.keys(batchData)) {
                    if (!Object.prototype.hasOwnProperty.call(batchData, k)) continue;
                    const msg = batchData[k];
                    // Trust the message's own .id over the map key when present.
                    const realId = (msg && msg.id !== undefined && msg.id !== null) ? String(msg.id) : String(k);
                    if (returnedSeen.has(realId)) { duplicateCount++; continue; }
                    returnedSeen.add(realId);
                    returnedIds.push(realId);
                    merged[realId] = msg;
                }
            }
            const missingIds = requestedIds.filter(id => !returnedSeen.has(id));
            const requestedSet = new Set(requestedIds);
            for (const id of returnedIds) if (!requestedSet.has(id)) unexpectedIds.push(id);
            return {
                messages: merged, requestedIds, returnedIds, missingIds,
                duplicateCount, unexpectedIds, errors,
                complete: missingIds.length === 0 && errors.length === 0 && unexpectedIds.length === 0
            };
        }
    };

    const ZaiApi = {
        token() {
            try {
                const raw = localStorage.getItem('token');
                if (!raw) return null;
                return raw.startsWith('"') ? JSON.parse(raw) : raw;
            } catch (e) { return null; }
        },

        conversationId() {
            const m = PAGE_URL.match(/chat\.z\.ai\/(?:chat|c)\/([0-9a-f-]+)/i);
            return m ? m[1] : null;
        },

        // Shared auth headers for every /api/v1 call (Bearer from the
        // localStorage JWT + x-region — live-verified with the v2.3 engine).
        headers(token) {
            const t = (token !== undefined) ? token : this.token();
            return { ...(t ? { Authorization: `Bearer ${t}` } : {}), 'x-region': 'overseas' };
        },

        async fetchDetails(id) {
            return apiFetch(`/api/v1/chats/${id}`, { credentials: 'include', headers: this.headers() });
        },

        // Walk the parentId chain from history.currentId back to the root.
        // Returns [{id, msg}] in root→leaf order (the current branch only,
        // matching the DOM semantics; cycle-guarded).
        buildChain(history) {
            const map = (history && history.messages) ? history.messages : {};
            let cur = (history && history.currentId) || null;
            const chain = [];
            const seen = new Set();
            while (cur && map[cur] && !seen.has(cur)) {
                seen.add(cur);
                chain.unshift({ id: String(cur), msg: map[cur] });
                cur = (map[cur] && map[cur].parentId) || null;
            }
            return chain;
        },

        // A history value is a stub when it carries no extractable content:
        // no non-empty content string/array, no content_blocks with text,
        // no attachments. Long conversations and agent chats can persist
        // stubs server-side — full bodies only come back from the
        // messages/batch endpoint (zai-chat-exporter finding, verified on a
        // real account).
        isStub(m) {
            if (!m || typeof m !== 'object') return true;
            if (typeof m.content === 'string' && m.content.trim()) return false;
            if (Array.isArray(m.content) && m.content.length > 0) return false;
            if (Array.isArray(m.content_blocks)) {
                for (const blk of m.content_blocks) {
                    if (blk && ((typeof blk.content === 'string' && blk.content.trim()) ||
                        (typeof blk.thinking === 'string' && blk.thinking.trim()))) return false;
                }
            }
            if (Array.isArray(m.files) && m.files.length > 0) return false;
            return true;
        },

        // Batch-fetch full bodies for the whole chain and overlay them on the
        // history values (batch data wins; history stays as fallback per ID).
        async recoverChain(id, chain) {
            const ids = chain.map(e => e.id).filter(Boolean);
            const result = await ZaiBatch.fetchFull(id, ids);
            const overlay = chain.map(e => {
                const full = result.messages[e.id];
                return { id: e.id, msg: full ? full : e.msg };
            });
            return { chain: overlay, report: result };
        },

        // Core builder: a details payload → PowerLLM conversation record.
        // Used by build() (open chat) and buildById() (bulk backup).
        async buildFromData(id, data, opts = {}) {
            // v2.3 live-verified: the chat NAME lives at top level `data.title`,
            // NOT at chat.name (that field does not exist — "GLM export" bug).
            const chat = data && data.chat ? data.chat : data;
            const history = chat && chat.history;
            if (!history || !history.messages) return { error: 'Z.ai API returned no history — DOM fallback recommended.' };

            let chain = this.buildChain(history);
            if (chain.length && chain.some(e => this.isStub(e.msg))) {
                try {
                    const rec = await this.recoverChain(id, chain);
                    chain = rec.chain;
                    const r = rec.report;
                    if (r.complete) log(`Z.ai batch recovery: full content for ${r.returnedIds.length}/${r.requestedIds.length} message(s).`, 'info');
                    else log(`Z.ai batch recovery incomplete: ${r.missingIds.length} missing, ${r.errors.length} batch error(s) — keeping history values where available.`, 'warn');
                } catch (e) {
                    log(`Z.ai batch recovery failed: ${e.message} — using history values.`, 'warn');
                }
            }

            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = ((data && typeof data.title === 'string' && data.title.trim()) ? data.title.trim()
                : (chat && chat.name) || '').trim() || (opts.title || '').trim() || getPageTitleGeneric();
            conv.author = await ZaiUser.getName();
            // Live-verified: `general_agent`-type chats persist only the ROOT user
            // message in chat.history — the assistant turns exist in the DOM only.
            // A short API chain is therefore NOT an error here; fall through so the
            // DOM engine (caller merges) can contribute its turns.
            let idx = 0;
            for (const e of chain) {
                const m = e.msg;
                const record = {
                    index: ++idx,
                    role: m.role === 'user' ? 'user' : 'model',
                    kind: 'response',
                    text: '',
                    thinking: '',
                    code: '', codeResult: '', images: [],
                    model: m.model_name || (Array.isArray(m.models) ? m.models[0] : '') || m.model || ''
                };
                record.kind = record.role === 'user' ? 'user' : 'response';
                if (typeof m.content === 'string') record.text = m.content;
                else if (Array.isArray(m.content_blocks)) {
                    const texts = [], thinks = [];
                    for (const blk of m.content_blocks) {
                        if (blk.type === 'text' && blk.content) texts.push(blk.content);
                        else if (blk.type === 'reasoning' && (blk.content || blk.thinking)) thinks.push(blk.content || blk.thinking);
                        else if (blk.type === 'tool_calls' && blk.name) texts.push(`[tool: ${blk.name}]`);
                    }
                    record.text = texts.join('\n');
                    record.thinking = thinks.join('\n\n');
                }
                // v2.9: batch-endpoint messages carry a unix-seconds timestamp —
                // preserve it as ISO 8601 (zai-chat-exporter normalizes the same
                // field; history values usually lack it).
                if (typeof m.timestamp === 'number' && m.timestamp > 0) {
                    record.timestamp = new Date(m.timestamp * 1000).toISOString();
                }
                if (CONFIG.INCLUDE_IMAGES && Array.isArray(m.files)) {
                    record.images = m.files
                        .map(f => (f.file && f.file.meta && (f.file.meta.cdn_url || f.file.meta.url)) || null)
                        .filter(Boolean)
                        .map(u => ({ kind: 'url', src: u }));
                }
                if (!record.text && !record.thinking && record.images.length === 0) continue;
                conv.messages.push(record);
            }
            // If the API chain is missing the assistant turns (general_agent), the
            // caller falls back to the DOM engine instead of shipping a 1-message
            // export — signal incompleteness via the standard error path.
            if (conv.messages.length > 0 && conv.messages.length < 2 && (data && data.type) === 'general_agent') {
                // keep what we have; exportConversation() merges DOM turns for z.ai.
            }
            return { conv };
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No conversation selected on chat.z.ai.' };
            return this.buildById(id);
        },

        // Fetch an arbitrary conversation by ID (bulk backup — the chat is
        // not open in the browser, so no DOM merge exists for this path).
        async buildById(id, opts = {}) {
            if (!id) return { error: 'No conversation id provided.' };
            const data = await this.fetchDetails(id);
            return this.buildFromData(id, data, opts);
        },

        // GET /api/v1/chats/?page=N&type=default — one page of conversation
        // summaries ({id, title, created_at, updated_at, …}). Ported from
        // zai-chat-exporter's getChats() (MIT).
        async listChats(page = 1, type = 'default') {
            return apiFetch(`/api/v1/chats/?page=${page}&type=${type}`, { credentials: 'include', headers: this.headers() });
        },

        // Paginate listChats until a short or empty page (page size is 20).
        // Ported from zai-chat-exporter's getAllChats() (MIT), plus a hard
        // page cap and a per-page error guard so a flaky page never loses
        // the pages already fetched.
        async listAllChats(opts = {}) {
            const limit = opts.limit || 1000;
            const maxPages = opts.maxPages || 100;
            const all = [];
            let page = 1;
            while (page <= maxPages) {
                let list = null;
                try {
                    list = await this.listChats(page);
                } catch (e) {
                    log(`Z.ai chat listing stopped at page ${page}: ${e.message}`, 'warn');
                    break;
                }
                if (!Array.isArray(list) || list.length === 0) break;
                for (const c of list) { if (all.length < limit) all.push(c); }
                if (list.length < 20 || all.length >= limit) break;
                page++;
            }
            return all;
        }
    };

    // v2.3 live-verified: GET /api/v1/auths/ (cookie auth) returns
    // {id, email, name, role, ...} — the account display name for the `author`
    // front-matter field (replaces the hardcoded "PowerLLM" placeholder).
    const ZaiUser = {
        cached: null,
        async getName() {
            if (this.cached) return this.cached;
            try {
                const r = await apiFetch('/api/v1/auths/', { credentials: 'include' });
                const d = (typeof r === 'string') ? JSON.parse(r) : r;
                if (d && typeof d.name === 'string' && d.name.trim()) {
                    this.cached = d.name.trim();
                    return this.cached;
                }
                if (d && typeof d.email === 'string' && d.email.indexOf('@') > 0) {
                    this.cached = d.email.split('@')[0];
                    return this.cached;
                }
            } catch (e) { /* offline / not logged in */ }
            // DOM fallback: the sidebar account chip (avatar + truncated name span)
            try {
                const span = document.querySelector('header span[class*="truncate"], aside span[class*="truncate"]');
                const t = span ? span.textContent.trim() : '';
                if (t && t.length > 1 && !/^sign in$/i.test(t)) return t;
            } catch (e) { /* ignore */ }
            return 'me';
        }
    };

    //================================================================================
    // KIMI ENGINE — gRPC-web JSON over /apiv2, Bearer from localStorage access_token
    //================================================================================

    const KimiApi = {
        token() {
            try { return localStorage.getItem('access_token'); } catch (e) { return null; }
        },

        conversationId() {
            const m = PAGE_URL.match(/kimi\.com\/chat\/([0-9a-f-]+)/i);
            return m ? m[1] : null;
        },

        async grpc(method, body) {
            const token = this.token();
            return apiFetch(`/apiv2/kimi.gateway.chat.v1.ChatService/${method}`, {
                method: 'POST',
                body,
                headers: {
                    'content-type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {})
                }
            });
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No conversation selected on kimi.com.' };
            const token = this.token();
            if (!token) return { error: 'No Kimi token in localStorage — log in first.' };

            const data = await this.grpc('GetChat', { chat_id: id });
            const messages = (data && data.messages) || [];
            if (messages.length === 0) return { error: 'Kimi API returned no messages — DOM fallback recommended.' };

            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = (data && data.chat && data.chat.name) || 'Kimi export';
            let idx = 0;
            for (const m of messages) {
                const record = {
                    index: ++idx,
                    role: m.role === 'user' ? 'user' : 'model',
                    kind: 'response',
                    text: '',
                    thinking: '',
                    code: '', codeResult: '', images: [],
                    timestamp: m.createTime || ''
                };
                record.kind = record.role === 'user' ? 'user' : 'response';
                if (Array.isArray(m.blocks)) {
                    const texts = [], thinks = [], refs = [];
                    for (const blk of m.blocks) {
                        if (blk.text && blk.text.content) texts.push(blk.text.content);
                        else if (blk.think) {
                            thinks.push(blk.think.summary || blk.think.content || '');
                        } else if (blk.references && blk.references.matchedText) {
                            refs.push(blk.references.matchedText);
                        }
                    }
                    record.text = texts.join('\n');
                    record.thinking = thinks.filter(Boolean).join('\n\n');
                }
                if (!record.text && !record.thinking) continue;
                conv.messages.push(record);
            }
            return { conv };
        }
    };

    //================================================================================
    // DUCK.AI ENGINE — IndexedDB savedAIChatData (no HTTP API at all)
    //================================================================================

    const DuckApi = {
        async build() {
            if (!('indexedDB' in window)) return { error: 'IndexedDB unavailable.' };
            const m = PAGE_URL.match(/duck\.ai\/\?chatID=([a-zA-Z0-9_-]+)/) || PAGE_URL.match(/duckduckgo\.com\/\?duck\/ai\/.*ia=([a-zA-Z0-9_-]+)/);
            let chatId = m ? m[1] : null;

            const db = await new Promise((resolve, reject) => {
                const req = indexedDB.open('savedAIChatData');
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(new Error('IndexedDB open failed'));
                req.onupgradeneeded = (e) => { /* fresh DB — no data */ e.target.transaction && e.target.transaction.abort(); };
            });
            const readAll = (storeName) => new Promise((resolve) => {
                try {
                    const tx = db.transaction(storeName, 'readonly');
                    const store = tx.objectStore(storeName);
                    const out = [];
                    const req = store.openCursor();
                    req.onsuccess = () => {
                        const cursor = req.result;
                        if (cursor) {
                            if (cursor.key !== '__metadata__') out.push({ key: cursor.key, value: cursor.value });
                            cursor.continue();
                        } else resolve(out);
                    };
                    req.onerror = () => resolve(out);
                } catch (e) { resolve([]); }
            });

            const chats = await readAll('saved-chats');
            if (chats.length === 0) return { error: 'No saved chats found in duck.ai IndexedDB.' };

            if (!chatId) chatId = chats[chats.length - 1].key; // most recent if none in URL
            const entry = chats.find(c => c.key === chatId);
            if (!entry) return { error: `Chat ${chatId} not found in IndexedDB.` };

            const conv = emptyConversation();
            conv.source = 'idb';
            conv.title = (entry.value && entry.value.title) || `Duck.ai chat ${chatId}`;
            const messages = (entry.value && entry.value.messages) || (Array.isArray(entry.value) ? entry.value : []);
            let idx = 0;
            for (const m of messages) {
                const content = m.content;
                const text = typeof content === 'string' ? content : (content && content.text) || '';
                const images = (typeof content === 'object' && Array.isArray(content.images))
                    ? content.images.filter(Boolean).map(u => ({ kind: /^data:/.test(u) ? 'data' : 'url', src: u }))
                    : [];
                if (!text && images.length === 0) continue;
                conv.messages.push({
                    index: ++idx,
                    role: m.role === 'user' ? 'user' : 'model',
                    kind: m.role === 'user' ? 'user' : 'response',
                    text, thinking: '', code: '', codeResult: '', images,
                    timestamp: ''
                });
            }
            return { conv };
        }
    };

    //================================================================================
    // NETSNIFFER — universal XHR + fetch interceptor that buffers JSON responses
    // (602133 DeepSeek trick + 584722 token-capture trick, generalized). Gives
    // API-grade exports for ANY platform we don't have a native engine for
    // (notrack.ai, Meta AI, Manus, LMArena, orbio.so, Genspark, STORM, Venice…)
    // by detecting role-bearing JSON arrays in any sniffed response.
    //================================================================================

    const NetSniffer = {
        buffer: new Map(),      // url -> { t, data }
        patched: false,
        MAX_URLS: 60,
        MAX_AGE_MS: 10 * 60 * 1000,

        install() {
            if (this.patched) return;
            this.patched = true;

            // --- XMLHttpRequest patch ---
            try {
                const origOpen = XMLHttpRequest.prototype.open;
                const origSend = XMLHttpRequest.prototype.send;
                XMLHttpRequest.prototype.open = function(method, url) {
                    this.__p_url = url;
                    return origOpen.apply(this, arguments);
                };
                XMLHttpRequest.prototype.send = function(body) {
                    this.addEventListener('load', function() {
                        try {
                            if (!this.__p_url) return;
                            if (this.responseType && this.responseType !== 'text' && this.responseType !== 'json') return;
                            const ct = (this.getResponseHeader && this.getResponseHeader('content-type')) || '';
                            if (!/json/i.test(ct) && !/\/api\/|\/rest\/|batchexecute|graphql/i.test(String(this.__p_url))) return;
                            const text = typeof this.responseText === 'string' ? this.responseText : '';
                            if (!text) return;
                            NetSniffer.absorb(String(this.__p_url), text);
                        } catch (e) {}
                    });
                    return origSend.apply(this, arguments);
                };
            } catch (e) { log(`NetSniffer XHR patch failed: ${e.message}`, 'warn'); }

            // --- fetch patch ---
            try {
                const origFetch = window.fetch;
                if (typeof origFetch === 'function') {
                    window.fetch = async function(input, init) {
                        const url = typeof input === 'string' ? input : (input && input.url) || '';
                        const res = await origFetch.apply(this, arguments);
                        try {
                            const ct = res.headers && res.headers.get && res.headers.get('content-type');
                            if (ct && /json/i.test(ct)) {
                                // clone so page still gets the body
                                const clone = res.clone();
                                clone.text().then(t => { if (t) NetSniffer.absorb(url, t); }).catch(() => {});
                            }
                        } catch (e) {}
                        return res;
                    };
                }
            } catch (e) { log(`NetSniffer fetch patch failed: ${e.message}`, 'warn'); }

            log('NetSniffer installed (XHR + fetch).', 'success');
        },

        absorb(url, text) {
            try {
                const cleaned = text.replace(/^\)\]\}'/, '').trim();
                if (!cleaned.startsWith('{') && !cleaned.startsWith('[')) return;
                const data = JSON.parse(cleaned);
                if (data === null || data === undefined) return;
                if (this.buffer.size > this.MAX_URLS) {
                    // evict oldest
                    let oldest = null, oldestT = Infinity;
                    for (const [u, rec] of this.buffer) {
                        if (rec.t < oldestT) { oldestT = rec.t; oldest = u; }
                    }
                    if (oldest) this.buffer.delete(oldest);
                }
                this.buffer.set(url, { t: Date.now(), data });
            } catch (e) { /* not JSON — ignore */ }
        },

        // Scan buffered JSON for role-bearing message arrays (the generic trick).
        scanForMessages() {
            const candidates = [];
            for (const [url, rec] of this.buffer) {
                const found = this.findRoleArray(rec.data, url, 0);
                if (found) candidates.push({ url, array: found });
            }
            // biggest array wins
            candidates.sort((a, b) => b.array.length - a.array.length);
            return candidates[0] || null;
        },

        findRoleArray(node, url, depth) {
            if (depth > 6) return null;
            if (Array.isArray(node)) {
                if (node.length >= 2 && node.length <= 5000) {
                    let roleCount = 0;
                    for (const item of node) {
                        if (item && typeof item === 'object' && (
                            typeof item.role === 'string' || item.role === 'user' ||
                            item.sender === 'human' || item.sender === 'assistant' ||
                            (typeof item.message === 'object' && item.message && typeof item.message.role === 'string')
                        )) {
                            roleCount++;
                        } else if (item && typeof item === 'object' && ('text' in item || 'content' in item)) {
                            // partially matching — keep scanning
                        }
                    }
                    if (roleCount >= Math.max(2, Math.ceil(node.length * 0.5))) return node;
                }
                for (const child of node) {
                    const r = this.findRoleArray(child, url, depth + 1);
                    if (r) return r;
                }
                return null;
            }
            if (node && typeof node === 'object') {
                for (const key of Object.keys(node)) {
                    const r = this.findRoleArray(node[key], url, depth + 1);
                    if (r) return r;
                }
            }
            return null;
        },

        normalizeFromArray(array, url) {
            const conv = emptyConversation();
            conv.source = 'api';
            conv.url = url;
            conv.title = this.guessTitle() || `Captured chat (${array.length} msgs)`;
            let idx = 0;
            for (const item of array) {
                if (!item || typeof item !== 'object') continue;
                const roleStr = typeof item.role === 'string' ? item.role.toLowerCase()
                    : item.sender === 'human' || item.sender === 'user' ? 'user'
                    : 'model';
                const isUser = roleStr === 'user' || roleStr === 'human' || roleStr === 'client';
                let text = '';
                let thinking = '';
                if (typeof item.text === 'string') text = item.text;
                if (typeof item.content === 'string') text = item.content;
                if (typeof item.message === 'object' && item.message) {
                    text = typeof item.message.content === 'string' ? item.message.content : '';
                    if (Array.isArray(item.message.content)) {
                        text = item.message.content.map(c => (typeof c === 'string' ? c : (c && (c.text || c.content)) || '')).join('\n');
                    }
                    if (item.message.role) {
                        const r = String(item.message.role).toLowerCase();
                        if (r === 'user' || r === 'human') { item.__normRole = 'user'; }
                    }
                }
                if (Array.isArray(item.content)) {
                    const texts = item.content.filter(c => typeof c === 'string' || (c && c.text)).map(c => typeof c === 'string' ? c : c.text).join('\n');
                    if (texts) text = texts;
                }
                if (typeof item.thinking_content === 'string') thinking = item.thinking_content;
                if (item.thinking && typeof item.thinking === 'string') thinking = item.thinking;
                if (Array.isArray(item.blocks)) {
                    const texts = [], thinks = [];
                    for (const b of item.blocks) {
                        if (b.text && b.text.content) texts.push(b.text.content);
                        else if (b.think && (b.think.content || b.think.summary)) thinks.push(b.think.content || b.think.summary);
                        else if (typeof b === 'string') texts.push(b);
                    }
                    text = text || texts.join('\n');
                    thinking = thinking || thinks.join('\n\n');
                }
                if (!text && !thinking) continue;
                conv.messages.push({
                    index: ++idx,
                    role: isUser ? 'user' : 'model',
                    kind: isUser ? 'user' : 'response',
                    text,
                    thinking,
                    code: '', codeResult: '', images: [],
                    timestamp: item.timestamp || item.created_at || item.createTime || item.inserted_at || ''
                });
            }
            return conv;
        },

        guessTitle() {
            try {
                const t = (document.title || '').replace(/\s*[-|·]\s*(ChatGPT|Claude|Gemini|Grok|DeepSeek|Kimi|Mistral|Copilot|Perplexity|Poe|Venice|Meta AI|Manus|Genspark|Arena|NoTrack|NotebookLM|AI Studio|Duck\.ai).*$/i, '').trim();
                return t || '';
            } catch (e) { return ''; }
        },

        async build() {
            // Re-scan current buffer; if empty, ask the user to interact first.
            if (this.buffer.size === 0) {
                return { error: 'NetSniffer has captured nothing yet.\nOpen the conversation / scroll through it so the site fetches its messages, then export again.' };
            }
            const hit = this.scanForMessages();
            if (!hit) {
                return { error: 'No role-bearing message array found in ' + this.buffer.size + ' captured responses.\nTry DOM mode (settings), or scroll the chat and retry.' };
            }
            const conv = this.normalizeFromArray(hit.array, hit.url);
            if (conv.messages.length === 0) {
                return { error: 'NetSniffer found an array but could not normalize it. Try DOM mode.' };
            }
            return { conv };
        }
    };

    //================================================================================
    // API ENGINE REGISTRY — platform id -> build()
    //================================================================================


    //================================================================================
    // v2.4 ENGINES — from deep-research of 50+ exporter scripts (see README refs)
    //================================================================================
    // Mistral Le Chat — tRPC batch (AfterChat-verified post-2026-10 /work routes)
    const MistralApi = {
        convId() { const m = PAGE_URL.match(/chat\.mistral\.ai\/(?:work|chat)\/([a-z0-9-]+)/i); return m ? m[1] : null; },
        async build() {
            const id = this.convId();
            if (!id) return { error: 'No conversation selected on chat.mistral.ai.' };
            const input = encodeURIComponent(JSON.stringify({ 0: { chatId: id }, 1: { chatId: id, cursor: null, limit: 500 }, 2: { chatId: id, cursor: null, limit: 500 } }));
            const data = await apiFetch(`/api/trpc/chat.byId,message.all,canva.all?batch=1&input=${input}`, { credentials: 'include' });
            const msgs = (data && data[1] && data[1].result && data[1].result.data && data[1].result.data.items) || [];
            if (!msgs.length) return { error: 'tRPC returned no messages.' };
            const meta = (data && data[0] && data[0].result && data[0].result.data) || {};
            const conv = emptyConversation();
            conv.source = 'api'; conv.title = (meta.title || meta.name || getPageTitleGeneric() || 'Mistral chat').trim();
            let i = 0;
            for (const m of msgs.slice().reverse()) { // newest-first -> chronological
                const text = (typeof m.content === 'string' ? m.content : '') || '';
                if (!text) continue;
                conv.messages.push({ index: ++i, role: m.role === 'user' ? 'user' : 'model', kind: m.role === 'user' ? 'user' : 'response', text, thinking: '', code: '', codeResult: '', images: [], timestamp: this.ts(m.createdAt) });
            }
            if (!conv.messages.length) return { error: 'No text messages.' };
            return { conv };
        },
        ts(t) { if (!t) return ''; try { const n = t.endsWith('+00') ? t.slice(0, -3) + '+00:00' : t; const d = new Date(n); return isNaN(d) ? '' : d.toISOString(); } catch (e) { return ''; } }
    };

    // Poe — GraphQL /api/gql_POST (AfterChat-verified; persisted hashes refresh via UI use)
    const PoeApi = {
        chatCode() { const m = PAGE_URL.match(/poe\.com\/chat\/([0-9a-z]+)/i); return m ? m[1] : null; },
        gql(query, variables) {
            return apiFetch('/api/gql_POST', {
                method: 'POST', credentials: 'include',
                headers: { 'content-type': 'application/json', 'poegraphql': 'unified', 'poe-queryname': 'ChatPageQuery' },
                body: JSON.stringify({ query, variables })
            });
        },
        async build() {
            const code = this.chatCode();
            if (!code) return { error: 'No chat selected on poe.com.' };
            const data = await this.gql('query ChatPageQuery($chatCode: String!) { chatOfCode(chatCode: $chatCode) { id, title, messagesConnection(first: 100) { edges { node { id, role, message { text }, createdAt } } } } }', { chatCode: code });
            const chat = data && data.data && data.data.chatOfCode;
            const edges = chat && chat.messagesConnection && chat.messagesConnection.edges || [];
            if (!edges.length) return { error: 'GraphQL returned no messages (hash may have rotated).' };
            const conv = emptyConversation();
            conv.source = 'api'; conv.title = (chat.title || 'Poe chat').trim();
            let i = 0;
            for (const e of edges.slice().reverse()) {
                const n = e.node || {};
                const text = (n.message && n.message.text) || '';
                if (!text) continue;
                conv.messages.push({ index: ++i, role: n.role === 'user' ? 'user' : 'model', kind: n.role === 'user' ? 'user' : 'response', text, thinking: '', code: '', codeResult: '', images: [], timestamp: n.createdAt ? new Date(n.createdAt / (n.createdAt > 1e14 ? 1000 : 1)).toISOString() : '' });
            }
            if (!conv.messages.length) return { error: 'No text messages.' };
            return { conv };
        }
    };

    // Microsoft Copilot (consumer) — /c/api/conversations/{id}/history (greasyfork 532612)
    const CopilotApi = {
        convId() { const m = PAGE_URL.match(/chats\/([A-Za-z0-9_-]+)/i); return m ? m[1] : null; },
        // Bearer sniffed from the app's own fetches by NetSniffer; replayed here.
        bearer() { try { const v = localStorage.getItem('copilot_bearer'); return v && v.length > 20 ? v : null; } catch (e) { return null; } },
        async build() {
            const id = this.convId();
            if (!id) return { error: 'No chat id in Copilot URL.' };
            const tok = this.bearer();
            const data = await apiFetch(`/c/api/conversations/${id}/history?api-version=2`, {
                credentials: 'include',
                headers: { ...(tok ? { Authorization: `Bearer ${tok}` } : {}), 'x-search-uilang': (document.documentElement.lang || 'en') }
            });
            const items = data && (Array.isArray(data) ? data : data.value || data.messages || data.history);
            if (!items || !items.length) return { error: 'No history (or needs sniffed bearer).' };
            const conv = emptyConversation();
            conv.source = 'api'; conv.title = getPageTitleGeneric() || 'Copilot chat';
            let i = 0;
            for (const m of items) {
                const text = (m.text || m.message || m.content || '').trim();
                if (!text) continue;
                const isUser = (m.from === 'user') || (m.sender === 'human') || (m.author === 'user') || /sources|tool/i.test(m.entity || m.type || '');
                conv.messages.push({ index: ++i, role: isUser ? 'user' : 'model', kind: isUser ? 'user' : 'response', text, thinking: '', code: '', codeResult: '', images: [], timestamp: m.createdAt || m.timestamp || '' });
            }
            if (!conv.messages.length) return { error: 'No text messages.' };
            return { conv };
        }
    };

    // Perplexity — GET /rest/thread/{uuid} (Reddit + AfterChat confirmed)
    const PplxApi = {
        threadId() { const m = PAGE_URL.match(/perplexity\.ai\/search\/([a-z0-9]+)/i); return m ? m[1] : null; },
        async build() {
            const id = this.threadId();
            if (!id) return { error: 'No thread id in URL.' };
            const data = await apiFetch(`/rest/thread/${id}`, { credentials: 'include' });
            let items = [];
            try {
                items = (data && (data.thread && data.thread.messages || data.messages)) || [];
                if (!items.length && typeof data === 'object') { /* raw shape fallback */ items = data.steps || data.chains || []; }
            } catch (e) {}
            if (!items.length) return { error: 'No messages from /rest/thread (DOM fallback next).' };
            const conv = emptyConversation();
            conv.source = 'api'; conv.title = (data && data.thread && data.thread.title) || getPageTitleGeneric() || 'Perplexity thread';
            let i = 0;
            for (const m of items) {
                const text = m.answer || m.content || m.text || '';
                if (!text) continue;
                conv.messages.push({ index: ++i, role: m.role === 'user' || m.query ? 'user' : 'model', kind: 'response', text, thinking: '', code: '', codeResult: '', images: [], timestamp: m.timestamp || '' });
            }
            if (!conv.messages.length) return { error: 'No text messages.' };
            return { conv };
        }
    };

    // LMArena — /api/history/unified list + /api/evaluation/{uuid} (greasyfork 492216)
    const LMArenaApi = {
        convId() { const m = PAGE_URL.match(/(?:lm)?arena\.ai\/(?:chat|eval)\/([a-z0-9-]+)/i); return m ? m[1] : null; },
        async build() {
            const id = this.convId();
            if (!id) return { error: 'No conversation id in URL.' };
            const data = await apiFetch(`/api/evaluation/${id}`, { credentials: 'include' });
            const ev = data && (data.payload || data);
            const turns = ev && (ev.messages || ev.turns || ev.conversation || []);
            if (!turns.length) return { error: 'No messages (battle/agent modes may need DOM).' };
            const conv = emptyConversation();
            conv.source = 'api'; conv.title = (ev.title || ev.prompt || getPageTitleGeneric() || 'Arena chat').slice(0, 80);
            let i = 0;
            for (const t of turns) {
                const text = t.text || t.content || (Array.isArray(t.message) && t.message.join('\n')) || '';
                if (!text) continue;
                const pos = t.participantPosition === 'a' ? ' [Model A]' : t.participantPosition === 'b' ? ' [Model B]' : '';
                const model = (t.model || '') + pos;
                conv.messages.push({ index: ++i, role: t.role === 'user' || t.from === 'user' ? 'user' : 'model', kind: 'response', text: (model && t.role !== 'user') ? text : text, thinking: '', code: '', codeResult: '', images: [], timestamp: t.createdAt || '', model });
            }
            if (!conv.messages.length) return { error: 'No text messages.' };
            return { conv };
        }
    };


    const API_ENGINES = {
        chatgpt: () => ChatGPTApi.build(),
        claude: () => ClaudeApi.build(),
        gemini: () => GeminiApi.build(),
        grok: () => GrokApi.build(),
        deepseek: () => DeepSeekApi.build(),
        qwen: () => QwenApi.build(),
        zai: () => ZaiApi.build(),
        kimi: () => KimiApi.build(),
        duck: () => DuckApi.build(),
        // v2.4 researched engines
        mistral: () => MistralApi.build(),
        poe: () => PoeApi.build(),
        copilot: () => CopilotApi.build(),
        pplx: () => PplxApi.build(),
        lmarena: () => LMArenaApi.build(),
        // v2.6 engines (deep-research 4)
        huggingchat: () => HuggingChatApi.build(),
        characterai: () => CharacterAIApi.build(),
        sakana: () => SakanaApi.build(),
        stepfun: () => StepFunApi.build()
    };


    //================================================================================
    // v2.6 API ENGINES — HuggingChat / Character.AI / Sakana / StepFun
    // (recipes from AfterChat source + Back Up Character.AI GF 601027)
    //================================================================================

    const HuggingChatApi = {
        conversationId() {
            const u = (typeof location !== 'undefined' && location.href) || '';
            const m = u.match(/huggingface\.co\/chat\/conversation\/([0-9a-f-]+)/i);
            return m ? m[1] : null;
        },

        async getConversation(id) {
            // document.cookie auth; public conversation readable with session cookie
            return apiFetch(`/chat/conversation/${id}`, { accept: 'application/json' });
        },

        normalize(data) {
            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = data.title || 'HuggingChat export';
            const msgs = (data.messages || []).filter(m => m.content);
            let idx = 0;
            for (const m of msgs) {
                conv.messages.push({
                    index: ++idx, role: m.role === 'user' ? 'user' : 'model', kind: 'response',
                    text: (m.content || '').trim(), thinking: '', code: '', codeResult: '',
                    images: [], timestamp: m.createdAt || '', model: m.model || ''
                });
            }
            return conv;
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No conversation selected — open huggingface.co/chat/conversation/… first.' };
            const data = await this.getConversation(id);
            if (!data || !Array.isArray(data.messages)) return { error: 'HuggingChat API fetch failed (logged out?).' };
            return { conv: this.normalize(data) };
        }
    };

    const CharacterAIApi = {
        token() {
            // __NEXT_DATA__ page props token (Back Up Character.AI technique)
            try {
                const nd = document.getElementById('__NEXT_DATA__');
                if (nd) {
                    const j = JSON.parse(nd.textContent);
                    const t = j && j.props && j.props.pageProps && j.props.pageProps.token;
                    if (t) return t;
                }
            } catch (e) {}
            return null;
        },

        headers() {
            const t = this.token();
            return t ? { Authorization: `Token ${t}` } : {};
        },

        async listChats() {
            return apiFetch('https://neo.character.ai/chats/recent/', { headers: this.headers() });
        },

        async getTurns(chatId) {
            // cursor-paged; first page without next_token
            return apiFetch(`https://neo.character.ai/turns/${chatId}/`, { headers: this.headers() });
        },

        normalize(turns, title) {
            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = title || 'Character.AI export';
            // raw turns: {turn_key, candidates:[{content, ...}]}
            const list = Array.isArray(turns) ? turns : (turns.turns || []);
            let idx = 0;
            for (const t of list) {
                const c = t.candidates && t.candidates[0];
                if (!c || !c.content) continue;
                conv.messages.push({
                    index: ++idx, role: t.author && t.author.is_human ? 'user' : 'model', kind: 'response',
                    text: (c.content || '').trim(), thinking: '', code: '', codeResult: '',
                    images: [], timestamp: (t.created_at && t.created_at.timestamp) ? Math.round(t.created_at.timestamp * 1000) : '',
                    model: 'character.ai'
                });
            }
            return conv;
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No chat selected — open character.ai/chat2/… or /chat/… first.' };
            const turns = await this.getTurns(id);
            if (!turns) return { error: 'Character.AI API fetch failed (token expired?).' };
            return { conv: this.normalize(turns, document.title) };
        },

        conversationId() {
            const u = (typeof location !== 'undefined' && location.href) || '';
            const m = u.match(/character\.ai\/chat2\/c\/([0-9a-f-]+)/i) || u.match(/character\.ai\/chat\/([0-9a-f-]+)/i);
            return m ? m[1] : null;
        }
    };

    const SakanaApi = {
        conversationId() {
            const u = (typeof location !== 'undefined' && location.href) || '';
            const m = u.match(/sakana\.ai\/conversation\/([0-9a-f-]+)/i) || u.match(/\/conversation\/([0-9a-f-]+)/i);
            return m ? m[1] : null;
        },

        // Sakana wraps reasoning in <plan>/<think> and the answer in <answer>
        splitContent(text) {
            const thinking = (text.match(/<think>([\s\S]*?)<\/think>/) || [])[1] || '';
            let body = text
                .replace(/<plan>[\s\S]*?<\/plan>/g, '')
                .replace(/<think>[\s\S]*?<\/think>/g, '')
                .replace(/<answer>([\s\S]*?)<\/answer>/g, '$1')
                .replace(/<\/?[a-z_]+>/g, '').trim();
            return { thinking: thinking.trim(), body };
        },

        normalize(data) {
            const conv = emptyConversation();
            conv.source = 'api';
            conv.title = data.title || data.name || 'Sakana AI export';
            const msgs = data.messages || data.chat_messages || [];
            let idx = 0;
            for (const m of msgs) {
                const raw = m.content || m.text || '';
                if (!raw) continue;
                const { thinking, body } = this.splitContent(raw);
                conv.messages.push({
                    index: ++idx, role: m.role === 'user' ? 'user' : 'model', kind: 'response',
                    text: body, thinking, code: '', codeResult: '', images: [],
                    timestamp: m.created_at || '', model: m.model || ''
                });
            }
            return conv;
        },

        async build() {
            const id = this.conversationId();
            if (!id) return { error: 'No conversation selected — open chat.sakana.ai/conversation/… first.' };
            const data = await apiFetch(`/api/v2/conversations/${id}`, { accept: 'application/json' });
            if (!data) return { error: 'Sakana API fetch failed.' };
            return { conv: this.normalize(data) };
        }
    };

    const StepFunApi = {
        conversationId() {
            const u = (typeof location !== 'undefined' && location.href) || '';
            const m = u.match(/(?:studio\.stepfun\.ai|chat\.stepfun\.com)\/playground\/([0-9a-zA-Z-]+)/i);
            return m ? m[1] : null;
        },

        headers() {
            const h = {
                'connect-protocol-version': '1',
                'oasis-appid': '20700',
                'oasis-platform': 'web'
            };
            try {
                const wid = localStorage.getItem('web_id');
                if (wid) h['oasis-webid'] = wid;
            } catch (e) {}
            return h;
        },

        async listConversations() {
            return apiFetch('/api/step.openapi.devcenter.Dashboard/ListConversations', {
                method: 'POST', headers: this.headers(), accept: 'application/json'
            });
        },

        async build() {
            // Connect-RPC list -> find current conversation by id -> fetch turns
            const id = this.conversationId();
            const list = await this.listConversations();
            const conversations = (list && (list.conversations || list.items)) || [];
            const conv = id ? conversations.find(c => c.conversationId === id || c.id === id)
                            : conversations[0];
            if (!conv) return { error: 'StepFun API returned no conversations (logged out?).' };
            const data = await apiFetch(`/api/step.openapi.devcenter.Dashboard/GetConversation?id=${conv.conversationId || conv.id}`, {
                method: 'POST', headers: this.headers(), accept: 'application/json'
            });
            const messages = (data && (data.messages || data.turns)) || [];
            if (!messages.length) return { error: 'StepFun API returned no messages.' };
            const out = emptyConversation();
            out.source = 'api';
            out.title = conv.title || conv.name || 'StepFun export';
            let idx = 0;
            for (const m of messages) {
                out.messages.push({
                    index: ++idx, role: m.role === 'user' || m.userRole ? 'user' : 'model', kind: 'response',
                    text: (m.content || m.text || '').trim(), thinking: '', code: '', codeResult: '',
                    images: [], timestamp: m.createdAt || '', model: m.model || ''
                });
            }
            return { conv: out };
        }
    };

    // Platforms where the NetSniffer is the API-grade engine (unknown internals).
    const SNIFFER_PLATFORMS = new Set([
        'notrack', 'metaai', 'manus', 'orbio', 'genspark', 'storm',
        'venice', 'chatglm', 'notebooklm', 'generic',
        // v2.6: DOM-fallback grade
        'gaim', 'pi', 'kagi', 'stepfun'
    ]);

    function hasNativeApiEngine() {
        return Object.prototype.hasOwnProperty.call(API_ENGINES, PLATFORM.id);
    }

    function isSnifferPlatform() {
        return SNIFFER_PLATFORMS.has(PLATFORM.id);
    }

    // v2: API-first capture chain for a conversation
    async function buildConversationFromAPI() {
        try {
            if (Object.prototype.hasOwnProperty.call(API_ENGINES, PLATFORM.id)) {
                const built = await API_ENGINES[PLATFORM.id]();
                if (built && built.conv && built.conv.messages && built.conv.messages.length > 0) return built;
                if (built && built.error) log(`API engine: ${built.error}`, 'warn');
            }
        } catch (e) {
            log(`API engine failed (${e.message}) — falling back.`, 'warn');
        }
        return null;
    }

    //================================================================================
    // v2 QOL FEATURES — toggleable quality-of-life utilities (researched from
    // ChatGPT Auto-Continue / Wide Screen / anti-logout keep-alive scripts,
    // Lanforia token HUD, Claude Zen / wide CSS, copy-code-button scripts).
    // All are individually toggleable in Settings and/or via GM menu commands.
    //================================================================================

    //================================================================================
    // GENERIC TURBO — DOM pruning virtualization, now on EVERY platform
    // (generalized from the Google AI Studio Ultimate Optimizer UI script:
    //  MAX_VISIBLE hide -> beyond MAX_CACHE detach to RAM; ShadowStore keeps
    //  exports complete even when nodes are pruned from the DOM).
    //================================================================================

    const GenericTurbo = {
        enabled: false,
        suspended: false,   // v2.2: true while an export walks the DOM (no pruning races)
        BASE_MAX_VISIBLE: 35,
        MAX_VISIBLE: 35,
        MAX_CACHE: 50,
        RESTORE_COUNT: 10,
        hiddenMessages: [],
        detachedMessages: [],
        containerRef: null,
        observer: null,
        shadow: new Map(),        // el -> normalized turn snapshot (for export integrity)
        lastSig: new Map(),       // el -> signature (cheap change detection)
        lastRun: 0,
        _convPath: null,          // v2.7.0: conversation identity (purge on switch)
        _anchorEl: null,
        _lastCount: -1,           // v2.7.0: transcript fingerprint (skip no-op passes)
        _lastFirst: null,
        _lastLast: null,

        // v2.6.6: Turbo rides the EXPORTER's adapter selectors (userTurn +
        // modelTurn) — the most battle-tested selector set in this codebase —
        // instead of a parallel, drifting table (the old one missed platforms
        // and matched content fragments on others). getMessages() adds the
        // cluster + leaf filters that clean up the broad fallbacks
        // ([class*="user"] etc.) the adapters carry for export robustness.
        turnSelector() {
            if (IS_AISTUDIO) return 'ms-chat-turn';
            const a = (typeof getAdapter === 'function') ? getAdapter() : null;
            const parts = [];
            if (a && a.userTurn) parts.push(a.userTurn);
            if (a && a.modelTurn) parts.push(a.modelTurn);
            if (!parts.length) parts.push('[data-testid^="conversation-turn"]', '[class*="message-item"]');
            return parts.join(', ');
        },

        // Broad fallbacks in the adapter selectors also match sidebar
        // usernames, "no messages yet" placeholders, tooltips. The transcript
        // lives in ONE DOM subtree: keep only matches under the deepest
        // ancestor holding >= 60% of all matches (the transcript root) and
        // drop the strays.
        clusterFilter(matches) {
            if (matches.length < 4) return matches;
            const counts = new Map();
            for (const el of matches) {
                let p = el.parentElement;
                while (p && p !== document.body) {
                    counts.set(p, (counts.get(p) || 0) + 1);
                    p = p.parentElement;
                }
            }
            const threshold = Math.max(3, Math.ceil(matches.length * 0.6));
            const qualifies = (n) => (counts.get(n) || 0) >= threshold;
            let root = null;
            for (const [node, c] of counts) {
                if (!qualifies(node)) continue;
                if (node.parentElement && qualifies(node.parentElement)) continue; // prefer deeper nodes
                if (!root || c > counts.get(root)) root = node;
            }
            if (!root) return matches;
            return matches.filter(el => root.contains(el));
        },

        getMessages() {
            try {
                const all = Array.from(document.querySelectorAll(this.turnSelector()));
                // v2.2.1: drop "container" matches — an element that itself contains
                // other matched turns (e.g. a chat dock whose class contains "message").
                // Keeps only leaf-level turn elements.
                const leaves = all.filter(el => !all.some(o => o !== el && el.contains(o)));
                return this.clusterFilter(leaves);
            } catch (e) { return []; }
        },

        // The smallest ancestor of a matched leaf that contains no OTHER match:
        // the per-turn shell (bubble incl. avatar/actions). Hiding the shell
        // removes the whole turn visually and can never touch a sibling turn.
        shellFor(el, matches) {
            if (el.__plShell && el.__plShell.isConnected) return el.__plShell;
            let node = el, steps = 0;
            while (node && node !== document.body && steps++ < 12) {
                const parent = node.parentElement;
                if (!parent || parent === document.body) break;
                let spansMultiple = false;
                for (const m of matches) {
                    if (m !== node && parent.contains(m)) { spansMultiple = true; break; }
                }
                if (spansMultiple) break;
                node = parent;
            }
            try { el.__plShell = node; } catch (e) {}
            return node;
        },

        // ShadowStore: capture normalized content BEFORE detaching (Optimizer UI
        // exportedTurns pattern — signature-based, debounced capture).
        captureShadow(el) {
            try {
                const role = this.roleOf(el);
                const text = (el.innerText || el.textContent || '').trim();
                if (!text) return;
                const sig = `${role}:${text.length}`;
                if (this.lastSig.get(el) === sig) return;
                this.lastSig.set(el, sig);
                this.shadow.set(el, {
                    role,
                    markdown: htmlToMarkdown(el).replace(/\n{3,}/g, '\n\n').trim() || text,
                    text
                });
            } catch (e) { /* ignore */ }
        },

        roleOf(el) {
            const adapter = getAdapter();
            const r = roleForGenericTurn(el, adapter);
            return r || 'model';
        },

        // v2.7.0: conversation-switch purge. ShadowStore entries whose element
        // left the DOM were kept FOREVER and merged into EVERY later export
        // ("never cleans the shadowstore, even between different chats") —
        // switching from chat A to B exported A's pruned turns inside B. A
        // switch is: URL pathname moved AND the old first turn is gone (the
        // SPA re-rendered the transcript). First-send URL transitions keep the
        // same live DOM, so they never purge.
        maybePurge(messages) {
            try {
                const path = location.pathname;
                if (this._convPath === null) {
                    this._convPath = path;
                    this._anchorEl = messages[0] || null;
                    return;
                }
                if (path === this._convPath) return;
                const first = messages[0] || null;
                const anchorGone = !this._anchorEl || !this._anchorEl.isConnected;
                if (anchorGone || !first) {
                    this.hiddenMessages.forEach(shell => {
                        if (shell.isConnected && shell.style.display === 'none') shell.style.display = '';
                    });
                    this.hiddenMessages = [];
                    this.shadow.clear();   // old-chat snapshots must not leak into this chat's export
                    this.lastSig.clear();
                    this.MAX_VISIBLE = this.BASE_MAX_VISIBLE;
                    this._lastCount = -1; this._lastFirst = null; this._lastLast = null;
                    log('GenericTurbo: conversation switched — Shadow Store cleared.', 'info');
                }
                this._convPath = path;
                this._anchorEl = first || this._anchorEl;
            } catch (e) {}
        },

        optimizeDOM(force) {
            if (!this.enabled || this.suspended) return;
            if (document.hidden && !force) return;  // background tab: no DOM work
            const now = performance.now();
            if (!force && now - this.lastRun < 150) return;    // rate-limit DOM passes
            this.lastRun = now;

            const messages = this.getMessages();
            this.maybePurge(messages);

            // v2.7.0 fingerprint early-out: the observer fires every ~300ms and
            // every pass used to re-run clusterFilter + shell scans + text sig
            // reads over ALL turns — on long chats that outweighed the pruning
            // benefit (live report: "turbo mode didn't help, page started
            // heavily lagging"). An unchanged transcript boundary (same count,
            // same first/last elements) has nothing to prune: skip the pass.
            if (!force && messages.length === this._lastCount && messages[0] === this._lastFirst
                && messages[messages.length - 1] === this._lastLast) return;
            this._lastCount = messages.length;
            this._lastFirst = messages[0] || null;
            this._lastLast = messages[messages.length - 1] || null;

            if (messages.length <= this.MAX_VISIBLE) {
                // Everything visible: reset hidden state, keep shadow store
                messages.forEach(el => {
                    const shell = el.__plShell || el;
                    if (shell.style.display === 'none') shell.style.display = '';
                    if (el.style.display === 'none') el.style.display = '';
                });
                this.hiddenMessages = [];
                return;
            }

            // capture into shadow BEFORE hiding (export integrity); hide the
            // per-turn SHELL, not the content leaf — the whole turn (avatar,
            // actions, text) collapses, and a shell can never contain a
            // sibling turn by construction.
            const toHide = messages.length - this.MAX_VISIBLE;
            this.hiddenMessages = [];
            messages.forEach((el, index) => {
                if (index < toHide) {
                    this.captureShadow(el);
                    const shell = this.shellFor(el, messages);
                    if (shell.style.display !== 'none') shell.style.display = 'none';
                    this.hiddenMessages.push(shell);
                } else {
                    const shell = el.__plShell || el;
                    if (shell.style.display === 'none') shell.style.display = '';
                    if (el.style.display === 'none') el.style.display = '';
                }
            });

            // v2.6.6: NO detaching on GenericTurbo. el.remove() on React-managed
            // DOMs breaks the framework's reconciliation (nodes vanish from
            // under it — errors, duplicated turns, frozen UI), which is what
            // made Turbo feel "broken" outside AI Studio. display:none already
            // removes turns from layout/paint; the shadow store captured above
            // keeps exports complete. AI Studio keeps its own Turbo object
            // (aistudio branch in bootQOL) which still detaches on the proven
            // Angular DOM. (Hidden leaves stay matched by getMessages(), so
            // captureShadow keeps re-verifying them with signature dedup.)
            StatsHUD.update();
            updateTurboRestoreChip();
        },

        restoreFullDOM() {
            // v2.6.6: shells (not leaves) are what got hidden — unhide both.
            this.getMessages().forEach(el => {
                const shell = el.__plShell || el;
                if (shell.style.display === 'none') shell.style.display = '';
                if (el.style.display === 'none') el.style.display = '';
            });
            this.hiddenMessages.forEach(shell => { if (shell.isConnected && shell.style.display === 'none') shell.style.display = ''; });
            this.detachedMessages = []; // v2.6.6 never detaches; legacy safety only
            this.hiddenMessages = [];
            StatsHUD.update();
            updateTurboRestoreChip();
        },

        restoreBatch() {
            const totalAvailable = this.hiddenMessages.length + this.detachedMessages.length;
            if (totalAvailable === 0) {
                showToast('All history is already visible.', 'info');
                return;
            }
            const count = Math.min(this.RESTORE_COUNT, totalAvailable);
            this.MAX_VISIBLE += count;
            this.lastRun = 0;            // explicit user action: bypass the 150ms rate limit
            this.optimizeDOM(true);      // v2.7.0 force: MAX_VISIBLE grew, the fingerprint would skip
            showToast(`Restored ${count} message(s).`, 'info');
        },

        // Merge shadow-captured turns with a DOM-extracted conversation so exports
        // stay complete after pruning (Optimizer UI "exportedTurns" merge pattern).
        mergeIntoConv(conv) {
            if (!conv || !conv.messages) return conv;
            if (this.shadow.size === 0) return conv;
            const domTexts = new Set(conv.messages.map(m => (m.text || '').slice(0, 120)));
            let added = 0;
            for (const [el, snap] of this.shadow) {
                if (el.isConnected) continue;              // still in DOM: captured by DOM pass
                if (domTexts.has((snap.markdown || '').slice(0, 120))) continue;
                if (!snap.markdown || !snap.markdown.trim()) continue;
                conv.messages.push({
                    index: conv.messages.length + 1,
                    role: snap.role,
                    kind: snap.role === 'user' ? 'user' : 'response',
                    text: snap.markdown,
                    thinking: '', code: '', codeResult: '', images: [],
                    shadow: true
                });
                added++;
            }
            // Re-sort by timestamp if available, else keep DOM-order then shadow
            conv.messages.sort((a, b) => String(a.timestamp || '').localeCompare(String(b.timestamp || '')));
            conv.messages.forEach((m, i) => { m.index = i + 1; });
            if (added > 0) log(`ShadowStore merged ${added} pruned message(s) into the export.`, 'success');
            return conv;
        },

        attach() {
            if (this.observer) return;
            const run = debounce(() => this.optimizeDOM(), 300);
            this.observer = new MutationObserver((muts) => {
                if (!this.enabled) return;
                run();
            });
            this.observer.observe(document.body, { childList: true, subtree: true });
            setTimeout(() => this.optimizeDOM(true), 2000);
            log(`GenericTurbo attached on ${PLATFORM.label} (selector: ${this.turnSelector()}).`, 'info');
        },

        setEnabled(on) {
            this.enabled = !!on;
            if (this.enabled) {
                this.attach();
            } else {
                this.restoreFullDOM();
                if (this.observer) { this.observer.disconnect(); this.observer = null; }
            }
        }
    };

    //================================================================================
    // AUTOPIN — keep the chat pinned to the bottom while streaming
    //================================================================================

    const AutoPin = {
        enabled: false,
        pin: false,
        scrollListener: null,
        observer: null,

        start() {
            if (this.enabled) return;
            this.enabled = true;
            this.pin = true;
            const scroller = findGenericScroller ? findGenericScroller() : document.documentElement;
            if (scroller) {
                // unpin when the user scrolls up > 120px from bottom
                this.scrollListener = () => {
                    const el = scroller === document.documentElement ? document.documentElement : scroller;
                    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
                    this.pin = distance < 120;
                };
                scroller.addEventListener('scroll', this.scrollListener, { passive: true });
            }
            const tick = () => {
                if (!this.enabled) return;
                if (this.pin) {
                    try {
                        const el = scroller === document.documentElement ? document.documentElement : scroller;
                        el.scrollTop = el.scrollHeight;
                    } catch (e) {}
                }
                setTimeout(tick, 600);
            };
            tick();
            showToast('AutoPin: chat stays pinned to the bottom (scroll up to release).', 'success');
        },

        stop() {
            this.enabled = false;
            this.pin = false;
            if (this.scrollListener) {
                try { (findGenericScroller ? findGenericScroller() : document.documentElement).removeEventListener('scroll', this.scrollListener); } catch (e) {}
            }
        },

        toggle() {
            if (this.enabled) this.stop(); else this.start();
            CONFIG.AUTOPIN = this.enabled;
            saveSettings();
        }
    };

    //================================================================================
    // COPY-CODE — copy buttons on every <pre> (ChatGPT copy-button scripts style)
    //================================================================================

    const CopyCode = {
        enabled: false,
        observer: null,
        MAX_HEIGHT: 480,
        LONG_CODE_CHARS: 3000,
        _lifted: new Map(), // wrapper -> [ancestors whose site max-height we lifted]

        start() {
            if (this.enabled) return;
            this.enabled = true;
            const scan = debounce(() => this.decorate(), 400);
            this.observer = new MutationObserver(() => { if (this.enabled) scan(); });
            this.observer.observe(document.body, { childList: true, subtree: true });
            this.decorate();
        },

        stop() {
            this.enabled = false;
            if (this.observer) { this.observer.disconnect(); this.observer = null; }
            document.querySelectorAll('.powerllm-copy-btn').forEach(b => b.remove());
            document.querySelectorAll('.powerllm-code-label').forEach(b => b.remove());
        },

        decorate() {
            const pres = document.querySelectorAll('pre');
            for (const pre of pres) {
                if (pre.__powerllmDecorated) { this.refreshCollapse(pre); continue; }
                // skip pre's inside our own UI — v2.7.2: the branch explorer
                // preview is a bare <pre> and was getting wrapped + collapsed
                // by this very module. And skip math: KaTeX/LaTeX renders and
                // math-y fences are not code (live report).
                if (pre.closest && pre.closest('.settings-panel, .msg-picker, [id^="powerllm-"], [class^="powerllm-"]')) continue;
                if (looksLikeMathNode(pre)) continue;
                pre.__powerllmDecorated = true;
                this.decoratePre(pre);
            }
        },

        // v2.7.2: blocks are decorated ONCE, but code keeps growing while it
        // streams — a block decorated as short never got its expand button
        // later, so only the LAST block of a chat (decorated after it
        // finished growing) had one (live report). Re-check the threshold on
        // every scan; a manual toggle always wins over the re-check.
        refreshCollapse(pre) {
            const wrapper = pre.closest('.powerllm-code-wrap');
            if (!wrapper || wrapper.dataset.userToggled === '1') return;
            const long = CONFIG.AUTO_COLLAPSE_CODE && !!(pre.textContent && pre.textContent.length > this.LONG_CODE_CHARS);
            if (long) {
                if (!wrapper.classList.contains('powerllm-collapsed')) wrapper.classList.add('powerllm-collapsed');
                this.addExpandButton(wrapper, pre);
            } else if (wrapper.classList.contains('powerllm-collapsed')) {
                wrapper.classList.remove('powerllm-collapsed');
                this.restoreLifted(wrapper, pre);
            }
        },

        decoratePre(pre) {
            if (!pre.parentElement) return;
            const wrapper = document.createElement('div');
            wrapper.className = 'powerllm-code-wrap';
            pre.parentElement.insertBefore(wrapper, pre);
            wrapper.appendChild(pre);

            const bar = document.createElement('div');
            bar.className = 'powerllm-code-bar';
            if (CONFIG.COPY_CODE_LABEL) {
                const lang = (pre.querySelector('code') ? pre.querySelector('code').className : '')
                    .match(/language-([\w-]+)/);
                const label = document.createElement('span');
                label.className = 'powerllm-code-label';
                label.textContent = lang ? lang[1] : 'code';
                bar.appendChild(label);
            }
            const copyBtn = document.createElement('button');
            copyBtn.className = 'powerllm-copy-btn';
            copyBtn.type = 'button';
            copyBtn.textContent = '⧉';
            copyBtn.title = 'Copy code (PowerLLM)';
            copyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const code = pre.querySelector('code') || pre;
                copyTextToClipboard(code.textContent || '').then(() => {
                    copyBtn.textContent = '✓';
                    setTimeout(() => { copyBtn.textContent = '⧉'; }, 1200);
                }).catch(() => { copyBtn.textContent = '✕'; });
            });
            bar.appendChild(copyBtn);
            wrapper.appendChild(bar);

            // Auto-collapse very long code blocks (toggleable)
            if (CONFIG.AUTO_COLLAPSE_CODE && pre.textContent && pre.textContent.length > this.LONG_CODE_CHARS) {
                wrapper.classList.add('powerllm-collapsed');
                this.addExpandButton(wrapper, pre);
            }
        },

        addExpandButton(wrapper, pre) {
            if (wrapper.querySelector('.powerllm-expand-btn')) return;
            const more = document.createElement('button');
            more.className = 'powerllm-expand-btn';
            more.type = 'button';
            more.textContent = '▸ expand long code';
            more.addEventListener('click', () => this.toggleExpand(wrapper, pre, more));
            wrapper.appendChild(more);
        },

        // v2.7.2: expanding must beat the SITE's own height caps too — some
        // platforms wrap code in containers with their own max-height, so
        // removing our class still left the block cut off at the bottom (live
        // report). Inline max-height:none on the pre and any capped ancestor
        // (up to 3 levels up) on expand; revert exactly what we set on
        // collapse. Overflow is left alone: with no height cap, overflow:hidden
        // has nothing to clip.
        toggleExpand(wrapper, pre, btn) {
            wrapper.dataset.userToggled = '1';
            const collapsing = wrapper.classList.toggle('powerllm-collapsed');
            if (btn) btn.textContent = collapsing ? '▸ expand long code' : '▾ collapse code';
            if (collapsing) {
                this.restoreLifted(wrapper, pre);
                return;
            }
            pre.style.maxHeight = 'none';
            const want = pre.scrollHeight + 60;
            const lifted = [];
            let el = pre.parentElement, depth = 0;
            while (el && el !== document.body && depth < 3) {
                const mh = parseFloat(getComputedStyle(el).maxHeight);
                if (Number.isFinite(mh) && mh < want) {
                    el.style.maxHeight = 'none';
                    lifted.push(el);
                }
                el = el.parentElement;
                depth++;
            }
            if (lifted.length) this._lifted.set(wrapper, lifted);
        },

        restoreLifted(wrapper, pre) {
            pre.style.maxHeight = '';
            (this._lifted.get(wrapper) || []).forEach(el => { el.style.maxHeight = ''; });
            this._lifted.delete(wrapper);
        },

        toggle() {
            if (this.enabled) this.stop(); else this.start();
            CONFIG.COPY_CODE = this.enabled;
            saveSettings();
        }
    };

    //================================================================================
    // WIDE MODE — per-platform CSS + universal computed-style scanner
    //================================================================================
    // v2.6.4: static selectors alone kept missing the real width caps (these DOMs
    // change monthly), so wide mode "did barely anything" on most sites. Two layers:
    //   1) known per-platform CSS from the verified widescreen scripts (kept);
    //   2) a universal runtime scanner: inside main/[role=main], find layout
    //      containers whose COMPUTED max-width is a hard pixel cap and mark them
    //      [data-powerllm-widen]; one injected rule sets max-width:none on them all.
    //      Re-runs (debounced) via MutationObserver on added nodes + on resize, so
    //      SPA route changes and virtualized lists stay widened.
    // Safety rules (so the old z.ai "96% made it narrower" class of bug can't
    // recur): only ever WIDEN (max-width:none is never smaller than any existing
    // cap); never touch nav/aside/header/footer, dialogs, fixed/sticky bars,
    // media/inline elements, or small (<320px) and near-full-width (>=92vw) caps;
    // never touch elements without nested block children (that keeps prose
    // measures and images at their readable width).
    const WideMode = {
        styleEl: null,
        scanEl: null,
        observer: null,
        scanTimer: null,
        onResize: null,
        ATTR: 'data-powerllm-widen',

        cssForPlatform() {
            const css = {
                // ChatGPT: CSS-var override + direct message-column selectors
                chatgpt: [
                    ':root, body, article, .text-base { --thread-content-margin: 0 !important; --thread-content-max-width: 100% !important; }',
                    'div[class*="max-w-(--thread-content-max-width)"] { max-width: 100% !important; }',
                    '.text-token-text-primary > div > div { max-width: 100% !important; }',
                    '.min-w-fit > div { max-width: 100% !important; }',
                    '.agent-turn, .text-message, .markdown > * { max-width: 100% !important; }',
                    // escaped Tailwind utility classes (GF 513461 technique)
                    '.md\\:max-w-3xl, .lg\\:max-w-\\[40rem\\], .xl\\:max-w-\\[48rem\\] { max-width: 100% !important; }'
                ].join('\n'),
                // Claude: the message column is .mx-auto.max-w-3xl (or max-w-7xl on
                // current UI); widen exactly that column, leave main alone.
                claude: [
                    '.mx-auto.max-w-3xl, main [class~="max-w-3xl"], [class*="lg:max-w-3xl"], main [class~="max-w-7xl"] { max-width: var(--userscript-claude-width, 92vw) !important; }',
                    // inner text wrappers inside the column
                    '[data-testid="composer"] .mx-auto, main div[class*="flex-col"] .mx-auto { max-width: 100% !important; }'
                ].join('\n'),
                // Gemini: Angular Material layout — sidenav content must go 100%
                gemini: 'mat-sidenav-content, .main-content, main, .conversation-container { width: 100% !important; max-width: 100% !important; }',
                aistudio: 'ms-chat-scroll-region, ms-chat-window { max-width: 100% !important; width: 100% !important; }',
                grok: 'main [class*="mx-auto"][class*="max-w"], main .mx-auto.max-w-3xl { max-width: 100% !important; }',
                deepseek: '.cds-scroll-view [class*="max-w-"], main [class*="mx-auto"][class*="max-w"] { max-width: 100% !important; }',
                // z.ai FIX: previously [class*="max-w-[768px]"] { max-width:96% }
                // shrank the column (96% < the original fixed 768-854px on wide
                // screens, and it also capped content-sized containers). Correct
                // approach: OVERRIDE the fixed cap to none and let the column
                // stretch — while forcing the centering wrapper to allow it.
                zai: [
                    '[class*="max-w-[768px]"], [class*="max-w-[808px]"], [class*="max-w-[854px]"], [class*="max-w-[894px]"] { max-width: none !important; }',
                    // keep inner prose from re-imposing a narrower measure
                    '[class*="max-w-[768px]"] > *, [class*="max-w-[808px]"] > * { max-width: none !important; }'
                ].join('\n'),
                generic: [
                    'main, [class*="message-list"], [class*="chat-container"] { max-width: 100% !important; }',
                    'main [class*="mx-auto"][class*="max-w-"], main .max-w-3xl, main .max-w-2xl { max-width: 100% !important; }'
                ].join('\n')
            };
            return css[PLATFORM.id] || css.generic;
        },

        // ---- universal scanner (v2.6.4) ----
        SCAN_CSS: '[data-powerllm-widen] { max-width: none !important; }',
        SCAN_SKIP: 'nav,aside,header,footer,[role="dialog"],[aria-modal="true"],dialog,template',
        BLOCK_CHILD_SEL: 'div, section, article, main, form, ul, ol, table, li, p, h1, h2, h3, h4, h5, h6, blockquote, pre',

        isLayoutContainer(el) {
            const t = el.tagName;
            return t === 'DIV' || t === 'SECTION' || t === 'MAIN' || t === 'ARTICLE' || t === 'FORM' || t.includes('-'); // custom elements too
        },

        // Mark every capped layout container inside the chat region.
        scan() {
            if (typeof document === 'undefined' || !document.body || document.hidden) return;
            const root = document.querySelector('main, [role="main"]') || document.body;
            const vw = Math.max(320, (typeof window !== 'undefined' && window.innerWidth) || document.documentElement.clientWidth || 1280);
            const capMax = vw * 0.92;      // near-full-width caps are left alone
            const capMin = 320;            // small caps (chips, avatars, code) left alone
            let checked = 0;
            const els = root.querySelectorAll('div,section,article,main,form');
            for (const el of els) {
                if (checked++ > 3000) break;                 // perf guard on huge DOMs
                if (el.hasAttribute(this.ATTR)) continue;
                if (!this.isLayoutContainer(el)) continue;
                // needs a block-level child: columns contain message blocks,
                // while prose measures / image wrappers do not
                if (!el.querySelector(this.BLOCK_CHILD_SEL)) continue;
                let cs;
                try { cs = getComputedStyle(el); } catch (e) { continue; }
                if (!cs) continue;
                const pos = cs.position;
                if (pos === 'fixed' || pos === 'sticky' || pos === 'absolute') continue;
                const disp = cs.display;
                if (disp === 'none' || disp === 'inline' || disp === 'inline-block') continue;
                const mw = cs.maxWidth;
                if (!mw || mw === 'none') continue;
                if (/[a-z(]/i.test(mw.replace(/^-?\d+(\.\d+)?(px|%)$/, ''))) continue; // keywords/min()/max() — skip
                const px = parseFloat(mw);
                if (!Number.isFinite(px)) continue;
                if (mw.endsWith('%')) {
                    // unresolved percentage (relative to parent): any cap < 100% can
                    // only be widened by max-width:none — never narrower
                    if (px >= 100 || px < 15) continue;
                } else if (px < capMin || px >= capMax) continue;
                try { if (el.closest(this.SCAN_SKIP)) continue; } catch (e) { continue; }
                el.setAttribute(this.ATTR, '');
            }
        },

        scheduleScan() {
            if (this.scanTimer) return;
            this.scanTimer = setTimeout(() => {
                this.scanTimer = null;
                try { this.scan(); } catch (e) { log(`Wide scan: ${e.message}`, 'info'); }
            }, 400);
        },

        // Re-scan on SPA route changes (UltraWide 557270 technique) and on DOM
        // growth: most sites re-mount capped nodes when navigating or when
        // virtualized lists re-render. The <style> elements persist in <head>;
        // only the ATTR markers need refreshing.
        enable() {
            if (this.styleEl) return;
            this.styleEl = document.createElement('style');
            this.styleEl.id = 'powerllm-wide';
            this.styleEl.textContent = `/* PowerLLM Wide Mode v2.6.4 */\n${this.cssForPlatform()}`;
            document.head.appendChild(this.styleEl);

            this.scanEl = document.createElement('style');
            this.scanEl.id = 'powerllm-wide-scan';
            this.scanEl.textContent = `/* PowerLLM Wide Mode v2.6.4 scanner */\n${this.SCAN_CSS}`;
            document.head.appendChild(this.scanEl);

            this.scheduleScan();
            this.observer = new MutationObserver((muts) => {
                for (const m of muts) {
                    if (m.addedNodes && m.addedNodes.length) { this.scheduleScan(); break; }
                }
            });
            this.observer.observe(document.body, { childList: true, subtree: true });
            this.onResize = () => this.scheduleScan();
            window.addEventListener('resize', this.onResize);
        },

        disable() {
            if (this.observer) { this.observer.disconnect(); this.observer = null; }
            if (this.scanTimer) { clearTimeout(this.scanTimer); this.scanTimer = null; }
            if (this.onResize && typeof window !== 'undefined') { window.removeEventListener('resize', this.onResize); this.onResize = null; }
            if (this.scanEl) { this.scanEl.remove(); this.scanEl = null; }
            if (this.styleEl) { this.styleEl.remove(); this.styleEl = null; }
            try {
                document.querySelectorAll(`[${this.ATTR}]`).forEach((el) => el.removeAttribute(this.ATTR));
            } catch (e) {}
        },

        toggle() {
            CONFIG.WIDE_MODE = !CONFIG.WIDE_MODE;
            saveSettings();
            if (CONFIG.WIDE_MODE) this.enable(); else this.disable();
            showToast(`Wide mode ${CONFIG.WIDE_MODE ? 'ON' : 'OFF'}.`, 'info');
        }
    };

    //================================================================================
    // KEEP-ALIVE — anti-idle heartbeat (keep-awake scripts style)
    //================================================================================

    const KeepAlive = {
        timer: null,
        // cheap endpoints that refresh the session without side effects
        pingTargets() {
            return {
                chatgpt: () => apiFetch('/api/auth/session', { accept: 'application/json' }).catch(() => {}),
                claude: () => apiFetch('/api/organizations', { accept: 'application/json' }).catch(() => {}),
                gemini: () => fetch(location.pathname, { credentials: 'same-origin' }).catch(() => {}),
                deepseek: () => apiFetch('/api/v0/chat_session/fetch_page?count=1', { accept: 'application/json' }).catch(() => {}),
                aistudio: () => fetch(location.pathname, { credentials: 'same-origin' }).catch(() => {})
            };
        },

        start() {
            if (this.timer) return;
            const targets = this.pingTargets();
            const ping = targets[PLATFORM.id] || (() => fetch(location.pathname, { credentials: 'same-origin' }).catch(() => {}));
            this.timer = setInterval(ping, 4 * 60 * 1000);   // every 4 min
            showToast('Keep-alive: session heartbeat every 4 minutes.', 'success');
            log('Keep-alive started.', 'success');
        },

        stop() {
            if (this.timer) { clearInterval(this.timer); this.timer = null; }
            log('Keep-alive stopped.', 'info');
        },

        toggle() {
            CONFIG.KEEP_ALIVE = !CONFIG.KEEP_ALIVE;
            saveSettings();
            if (CONFIG.KEEP_ALIVE) this.start(); else this.stop();
            showToast(`Keep-alive ${CONFIG.KEEP_ALIVE ? 'ON' : 'OFF'}.`, 'info');
        }
    };

    //================================================================================
    // AUTO-CONTINUE — auto-click "Continue generating" when it appears
    // (ChatGPT Auto Continue script pattern, selector-per-platform)
    //================================================================================

    const AutoContinue = {
        enabled: false,
        observer: null,

        selectors() {
            return {
                chatgpt: 'button:has(.arrow-right), button[data-testid="continue-button"], [class*="continue"]',
                claude: 'button[aria-label*="continue" i], [class*="retry"]',
                generic: 'button[class*="continue" i], button[aria-label*="continue" i]'
            };
        },

        start() {
            if (this.enabled) return;
            this.enabled = true;
            const tryClick = debounce(() => this.findAndClick(), 1500);
            this.observer = new MutationObserver(() => { if (this.enabled) tryClick(); });
            this.observer.observe(document.body, { childList: true, subtree: true });
            this.findAndClick();
        },

        findAndClick() {
            const table = this.selectors();
            const sel = table[PLATFORM.id] || table.generic;
            try {
                const btns = document.querySelectorAll(sel);
                for (const b of btns) {
                    const label = (b.textContent || b.getAttribute('aria-label') || '').toLowerCase();
                    if (/continue|继续|continua/.test(label)) {
                        b.click();
                        showToast('Auto-continue: clicked the continue button.', 'info');
                        return;
                    }
                }
            } catch (e) { /* selector invalid on this platform — ignore */ }
        },

        stop() {
            this.enabled = false;
            if (this.observer) { this.observer.disconnect(); this.observer = null; }
        },

        toggle() {
            if (this.enabled) this.stop(); else this.start();
            CONFIG.AUTO_CONTINUE = this.enabled;
            saveSettings();
        }
    };

    //================================================================================
    // STATS HUD — floating stats strip (Lanforia telemetry + token estimate)
    //================================================================================

    const StatsHUD = {
        el: null,
        updateTimer: null,

        ensure() {
            if (this.el && this.el.isConnected) return this.el;
            this.el = document.createElement('div');
            this.el.id = 'powerllm-stats-hud';
            this.el.title = 'PowerLLM stats (chars / words / est. tokens / messages)';
            document.body.appendChild(this.el);
            return this.el;
        },

        current() {
            const info = detectMessageCount ? detectMessageCount() : { count: 0 };
            // AI Studio uses its own ms-chat-turn Turbo; other platforms use GenericTurbo.
            // v2.6.7: AI Studio Turbo DETACHES turns beyond its cache (el.remove())
            // — those are real messages the DOM no longer knows about, so add the
            // detached buffer back in. GenericTurbo only sets display:none, which
            // querySelectorAll still returns, so no correction is needed there.
            const turns = IS_AISTUDIO && typeof Turbo !== 'undefined' && Turbo.getMessages
                ? Turbo.getMessages().length + (Turbo.detachedMessages || []).length
                : (GenericTurbo.getMessages ? GenericTurbo.getMessages().length : info.count);
            const text = this.collectText();
            return {
                turns,
                chars: text.length,
                words: text.split(/\s+/).filter(Boolean).length,
                tokens: estimateTokens(text)
            };
        },

        collectText() {
            // v2.6.6: ride the same filtered turn list Turbo uses (leaf + cluster
            // filters) — the raw selector string also matches sidebar nodes and
            // nested fragments, which inflated chars/words/tokens on most
            // platforms. v2.6.7: hidden (display:none) turns are still matched by
            // querySelectorAll, so Turbo-pruned history stays counted; only
            // AI Studio's DETACHED buffer (removed from the DOM) needs an
            // explicit append. innerText on a non-rendered element degrades to
            // textContent, so per-turn text survives display:none.
            try {
                if (IS_AISTUDIO && typeof Turbo !== 'undefined' && Turbo.getMessages) {
                    const live = Turbo.getMessages().map(el => el.innerText || el.textContent || '').join('\n');
                    const gone = (Turbo.detachedMessages || []).map(el => el.textContent || '').join('\n');
                    return gone ? live + '\n' + gone : live;
                }
                const turns = (typeof GenericTurbo !== 'undefined' && GenericTurbo.getMessages) ? GenericTurbo.getMessages() : [];
                if (turns.length) return turns.map(el => el.innerText || el.textContent || '').join('\n');
                return String(document.body.innerText || '').slice(0, 400000);
            } catch (e) { return ''; }
        },

        update() {
            if (!CONFIG.TOKEN_HUD) { if (this.el) this.el.remove(); return; }
            const el = this.ensure();
            const s = this.current();
            el.textContent = `💬 ${s.turns} · ${formatSize(s.chars)} · ~${s.tokens.toLocaleString()} tokens`;
        },

        start() {
            if (this.updateTimer) return;
            this.update();
            this.updateTimer = setInterval(() => this.update(), 5000);
        },

        stop() {
            if (this.updateTimer) { clearInterval(this.updateTimer); this.updateTimer = null; }
            if (this.el) this.el.remove();
        },

        toggle() {
            CONFIG.TOKEN_HUD = !CONFIG.TOKEN_HUD;
            saveSettings();
            if (CONFIG.TOKEN_HUD) this.start(); else this.stop();
            showToast(`Token HUD ${CONFIG.TOKEN_HUD ? 'ON' : 'OFF'}.`, 'info');
        }
    };

    //================================================================================
    // ZEN MODE — hide sidebars / distractions (Claude Zen style, CSS only)
    //================================================================================

    const ZenMode = {
        styleEl: null,

        cssForPlatform() {
            const css = {
                chatgpt: '#companion-button, aside, nav[aria-label="Chat history"] { display: none !important; }',
                claude: 'aside, [data-testid="sidebar"] { display: none !important; }',
                gemini: 'aside, [class*="sidebar"] { display: none !important; }',
                generic: 'aside, nav, [class*="sidebar"], [class*="side-nav"] { display: none !important; }'
            };
            return css[PLATFORM.id] || css.generic;
        },

        enable() {
            if (this.styleEl) return;
            this.styleEl = document.createElement('style');
            this.styleEl.id = 'powerllm-zen';
            this.styleEl.textContent = `/* PowerLLM Zen Mode */ ${this.cssForPlatform()}`;
            document.head.appendChild(this.styleEl);
        },

        disable() {
            if (this.styleEl) { this.styleEl.remove(); this.styleEl = null; }
        },

        toggle() {
            CONFIG.ZEN_MODE = !CONFIG.ZEN_MODE;
            saveSettings();
            if (CONFIG.ZEN_MODE) this.enable(); else this.disable();
            showToast(`Zen mode ${CONFIG.ZEN_MODE ? 'ON' : 'OFF'}.`, 'info');
        }
    };

    //================================================================================
    // QOL BOOT — apply enabled features on load (called from initialize())
    //================================================================================

    function bootQOL() {
        if (CONFIG.COPY_CODE) CopyCode.start();
        if (CONFIG.WIDE_MODE) WideMode.enable();
        if (CONFIG.ZEN_MODE) ZenMode.enable();
        if (CONFIG.KEEP_ALIVE) KeepAlive.start();
        if (CONFIG.AUTO_CONTINUE) AutoContinue.start();
        if (CONFIG.AUTOPIN) AutoPin.start();
        if (CONFIG.TOKEN_HUD) StatsHUD.start();

        // Turbo v2: run on every platform, using the AI-Studio Turbo object when
        // available (identical semantics), GenericTurbo elsewhere.
        if (CONFIG.TURBO_ENABLED) {
            GenericTurbo.BASE_MAX_VISIBLE = CONFIG.TURBO_MAX_VISIBLE || 35;
            GenericTurbo.MAX_VISIBLE = CONFIG.TURBO_MAX_VISIBLE || 35;
            GenericTurbo.MAX_CACHE = CONFIG.TURBO_MAX_CACHE || 50;
            GenericTurbo.RESTORE_COUNT = CONFIG.TURBO_RESTORE_COUNT || 10;
            if (IS_AISTUDIO) {
                // AI Studio keeps its own Turbo (ms-chat-turn specific + raw-mode interplay)
            } else {
                GenericTurbo.setEnabled(true);
            }
        }

        // Unified module bootstrap (guarded so listeners & intervals bind once)
        if (typeof window !== 'undefined' && !window.__plModulesBooted && typeof DraftGuardV28 !== 'undefined') {
            window.__plModulesBooted = true;
            DraftGuardV28.init();
            StreamResilience.install();
            PIIRedactor.init();
            PromptStudio.initSlash();
            InteractiveCopy.init();
            LiveTelemetry.init();
            if (CONFIG.AUTO_RETRY) AutoRetry.start();
            if (CONFIG.RTL_AUTO_FIX) setInterval(() => RTLTypography.scan(), 3000);
            if (CONFIG.INLINE_PREVIEW) setInterval(() => InlinePreview.decorate(), 2500);
            if (CONFIG.OLED_THEME) { CONFIG.OLED_THEME = false; ThemesAndFixes.toggleOLED(); }
            if (CONFIG.GLOBAL_CTX_BAR) GlobalCtxBar.start();
            if (CONFIG.FS_AUTO_BACKUP) FSAutoBackup.start();

            // Unified keyboard shortcuts (Ctrl+K, Ctrl+Shift+C, Alt+O, Alt+R, Alt+Shift+C, Alt+/, Alt+M, Alt+J, DoubleShift)
            let lastShiftAt = 0;
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Shift' && !e.ctrlKey && !e.altKey && !e.metaKey) {
                    const now = Date.now();
                    if (now - lastShiftAt < 320 && !DraftGuardV28.isPromptComposer(e.target)) { TempChat.toggle(); }
                    lastShiftAt = now;
                    return;
                }
                const kb = Keybindings.map();
                if (Keybindings.matches(e, kb.commandPalette)) { e.preventDefault(); CommandPalette.toggle(); }
                else if (Keybindings.matches(e, kb.selectionMarkdown)) { e.preventDefault(); InteractiveCopy.copySelectionAsMarkdown(); }
                else if (Keybindings.matches(e, kb.outlineToggle)) { e.preventDefault(); LiveOutline.toggle(); }
                else if (Keybindings.matches(e, kb.retryPicker)) { e.preventDefault(); AutoRetry.pickButton(); }
                else if (Keybindings.matches(e, kb.copyLastModel)) { e.preventDefault(); copyLastAssistantMessage(); }
                else if (Keybindings.matches(e, kb.shortcutsGuide)) { e.preventDefault(); if (typeof ShortcutsGuide !== 'undefined') ShortcutsGuide.toggle(); }
                else if (Keybindings.matches(e, kb.exportMd)) { e.preventDefault(); if (typeof copyExportMarkdown === 'function') copyExportMarkdown(); }
                else if (Keybindings.matches(e, kb.exportJson)) { e.preventDefault(); if (typeof exportConversationJSON === 'function') exportConversationJSON(); }
            }, true);

            // ChatGPT temporary chat default
            if (PLATFORM.id === 'chatgpt' && CONFIG.TEMP_CHAT_DEFAULT && location.pathname === '/' && !location.search.includes('temporary-chat')) {
                try {
                    const u = new URL(location.href);
                    u.searchParams.set('temporary-chat', 'true');
                    history.replaceState(null, '', u.toString());
                } catch (e) {}
            }
        }
    }

    //================================================================================
    // v2 BRANCH EXPLORER — visual tree of regenerations/edits with jump-to-branch.
    // Claude: full superclaude-style API tree + PUT current_leaf_message_uuid jump.
    // ChatGPT: read-only mapping tree from the backend API.
    // DeepSeek/Grok/Qwen/Z.ai: read-only parent-id chain visualizer.
    //================================================================================

    const BranchExplorer = {
        overlay: null,
        tree: null,          // { byUuid, childrenOf } index
        convData: null,      // raw API conversation
        selected: null,
        query: '',
        mode: 'preview',     // 'preview' | 'tree'

        // ---------- shared DOM ----------
        open() {
            if (this.overlay) { this.close(); return; }
            const data = BranchTrees.load();
            if (!data) {
                showToast('Branch Explorer needs a supporting conversation (Claude / ChatGPT / DeepSeek / Grok / Qwen / Z.ai).', 'warn');
                return;
            }
            this.render();
        },

        close() {
            if (this.overlay) { this.overlay.remove(); this.overlay = null; }
            this.tree = null; this.convData = null; this.selected = null;
        },

        render() {
            const overlay = document.createElement('div');
            overlay.id = 'powerllm-branch-overlay';
            const modal = document.createElement('div');
            modal.id = 'powerllm-branch-modal';

            const header = document.createElement('div');
            header.className = 'branch-header';
            const title = document.createElement('strong');
            title.textContent = '🌳 Branch Explorer';
            const sub = document.createElement('span');
            sub.className = 'branch-sub';
            header.appendChild(title);
            header.appendChild(sub);
            const closeBtn = document.createElement('button');
            closeBtn.textContent = '✕';
            closeBtn.className = 'branch-close';
            closeBtn.addEventListener('click', () => this.close());
            header.appendChild(closeBtn);
            modal.appendChild(header);

            const toolbar = document.createElement('div');
            toolbar.className = 'branch-toolbar';
            const search = document.createElement('input');
            search.type = 'search';
            search.placeholder = 'Search messages (regex)…';
            search.className = 'branch-search';
            toolbar.appendChild(search);
            const jumpBtn = document.createElement('button');
            jumpBtn.textContent = '⤒ Jump';
            jumpBtn.title = 'Switch the live conversation to the selected branch tip (Claude only)';
            jumpBtn.addEventListener('click', () => this.jumpSelected());
            toolbar.appendChild(jumpBtn);
            modal.appendChild(toolbar);

            const panes = document.createElement('div');
            panes.className = 'branch-panes';
            const treePane = document.createElement('div');
            treePane.className = 'branch-tree-pane';
            const previewPane = document.createElement('div');
            previewPane.className = 'branch-preview-pane';
            panes.appendChild(treePane);
            panes.appendChild(previewPane);
            modal.appendChild(panes);

            overlay.appendChild(modal);
            overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) this.close(); });
            document.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.close(); }, { once: true });
            document.body.appendChild(overlay);
            this.overlay = overlay;

            search.addEventListener('input', debounce(() => {
                this.query = search.value;
                this.renderTree(treePane, previewPane, sub);
            }, 200));

            this.renderTree(treePane, previewPane, sub);
        },

        // ---------- tree rendering (superclaude SVG layout, simplified) ----------
        renderTree(treePane, previewPane, sub) {
            const data = this.convData;
            if (!data) return;
            treePane.textContent = '';
            const index = BranchTrees.buildIndex(data);
            this.tree = index;

            const messages = BranchTrees.messagesOf(data);
            const activePath = new Set(BranchTrees.activeChain(data).map(m => BranchTrees.uuidOf(m)));
            const matches = this.query ? BranchTrees.searchMessages(messages, this.query) : null;

            // v2.7.1: count the PRUNED tree (empty stubs skipped), not the raw
            // message list — index.byUuid also carries id aliases, so use
            // index.size. Flat data collapsed to a chain still reports the
            // real message count.
            const count = (index.size != null) ? index.size : messages.length;
            const skipped = index.pruned ? ` · ${index.pruned} empty skipped` : '';
            sub.textContent = `${count} messages · ${BranchTrees.forkCount(index)} forks${skipped}`;

            // Simple indented list view (no SVG complexity): one row per message,
            // indented by depth, with branch markers.
            const list = document.createElement('div');
            list.className = 'branch-list';

            const roots = BranchTrees.rootsOf(data, index);
            const self = this;
            // v2.7.0: `visited` guards against cycles in corrupt payloads —
            // a self-referential parent link used to recurse forever and kill
            // the whole pane.
            (function walk(node, depth, visited) {
                for (const m of node) {
                    const uuid = BranchTrees.uuidOf(m);
                    if (visited.has(uuid)) continue;
                    visited.add(uuid);
                    const role = BranchTrees.roleOf(m);
                    const kids = index.childrenOf.get(uuid) || [];
                    const text = BranchTrees.textOf(m);
                    const onPath = activePath.has(uuid);
                    const isTip = BranchTrees.isTip(data, uuid);

                    const row = document.createElement('div');
                    row.className = `branch-row role-${role}` + (onPath ? ' on-path' : '') + (isTip ? ' tip' : '') + (self.selected === uuid ? ' selected' : '');
                    row.style.paddingLeft = `${Math.min(depth, 12) * 14}px`;
                    row.textContent = '';
                    const marker = document.createElement('span');
                    marker.className = 'branch-marker';
                    marker.textContent = kids.length > 1 ? '⑂' : (kids.length === 1 ? '│' : '·');
                    row.appendChild(marker);
                    const roleBadge = document.createElement('span');
                    roleBadge.className = `branch-role role-${role}`;
                    roleBadge.textContent = role === 'user' ? 'USER' : 'AI';
                    row.appendChild(roleBadge);
                    const textEl = document.createElement('span');
                    textEl.className = 'branch-text';
                    textEl.textContent = BranchTrees.snippet(text, 90);
                    row.appendChild(textEl);
                    if (matches && !matches.has(uuid)) row.classList.add('muted');
                    row.addEventListener('click', () => {
                        self.selected = uuid;
                        self.renderPreview(previewPane, m);
                        treePane.querySelectorAll('.branch-row.selected').forEach(r => r.classList.remove('selected'));
                        row.classList.add('selected');
                    });
                    list.appendChild(row);

                    const kids2 = index.childrenOf.get(uuid) || [];
                    walk(kids2, depth + 1, visited);
                }
            })(roots, 0, new Set());

            treePane.appendChild(list);
            this.renderPreview(previewPane, null);
        },

        renderPreview(previewPane, m) {
            previewPane.textContent = '';
            if (!m) {
                const hint = document.createElement('div');
                hint.className = 'branch-preview-hint';
                hint.textContent = 'Select a node to preview its content.';
                previewPane.appendChild(hint);
                return;
            }
            const role = document.createElement('div');
            role.className = `branch-role role-${BranchTrees.roleOf(m)}`;
            role.textContent = BranchTrees.roleOf(m) === 'user' ? 'USER' : 'ASSISTANT';
            previewPane.appendChild(role);
            const text = document.createElement('pre');
            text.textContent = BranchTrees.textOf(m) || '(empty)';
            previewPane.appendChild(text);
            const meta = document.createElement('div');
            meta.className = 'branch-meta';
            meta.textContent = BranchTrees.metaOf(m);
            previewPane.appendChild(meta);
        },

        // ---------- jump (Claude only: PUT current_leaf_message_uuid) ----------
        async jumpSelected() {
            if (PLATFORM.id !== 'claude') {
                showToast('Jump is supported on Claude (API branch switch).', 'info');
                return;
            }
            if (!this.selected) { showToast('Select a branch tip node first.', 'warn'); return; }
            try {
                const convId = ClaudeApi.conversationId();
                const org = await ClaudeApi.ensureOrg();
                await apiFetch(`/api/organizations/${org}/chat_conversations/${convId}/current_leaf_message_uuid`, {
                    method: 'PUT',
                    body: { current_leaf_message_uuid: this.selected },
                    headers: {}
                });
                showToast('Branch switched — reloading conversation…', 'success');
                this.close();
                setTimeout(() => { try { location.reload(); } catch (e) {} }, 600);
            } catch (e) {
                showToast(`Branch jump failed: ${e.message}`, 'error');
            }
        }
    };

    //================================================================================
    // BRANCH TREES — platform-normalized tree accessors
    //================================================================================

    const BranchTrees = {
        load() {
            // returns raw platform data or null
            try {
                if (typeof platformBranchData !== 'undefined' && platformBranchData) return platformBranchData;
            } catch (e) {}
            return null;
        },

        // Shape detection (independent of PLATFORM.id so tests/cross-shapes work)
        shapeOf(data) {
            if (!data || typeof data !== 'object') return 'none';
            if (Array.isArray(data.chat_messages)) return 'claude';
            if (data.mapping && typeof data.mapping === 'object') return 'chatgpt';
            if (Array.isArray(data.__messages)) return 'generic';
            return 'none';
        },

        messagesOf(data) {
            const shape = this.shapeOf(data);
            // chatgpt: NODES (parent links live on nodes, not messages)
            if (shape === 'chatgpt') return Object.values(data.mapping || {}).filter(n => n && n.message);
            if (shape === 'claude') return data.chat_messages;
            if (shape === 'generic') return data.__messages;
            return [];
        },

        uuidOf(m) {
            // chatgpt nodes carry their own id; messages may carry message_id/uuid
            return m.uuid || m.message_id || m.id || m.responseId || String(m.index || '');
        },

        roleOf(m) {
            // node form: message nested (message.author.role); bare message form:
            // author.role directly on it
            const r = m.sender || m.role || m.author?.role ||
                (m.message && m.message.author && m.message.author.role) || '';
            const s = String(r).toLowerCase();
            return (s === 'human' || s === 'user') ? 'user' : 'model';
        },

        textOf(m) {
            try {
                // Claude-shaped message: content blocks array
                if (Array.isArray(m.content)) {
                    return m.content.map(b => (b.type === 'text' && b.text) || (b.type === 'thinking' && b.thinking) || '').filter(Boolean).join('\n');
                }
                // ChatGPT-shaped: node (message nested) or message (content.parts)
                const msg = (m.message && typeof m.message === 'object') ? m.message : m;
                const c = msg.content || {};
                if (Array.isArray(c.parts)) return c.parts.filter(p => typeof p === 'string').join('\n');
                return msg.text || c.text || '';
            } catch (e) { return ''; }
        },

        metaOf(m) {
            const ts = m.created_at || m.create_time || m.createTime || m.inserted_at || '';
            const model = m.model || (m.message && m.message.metadata && m.message.metadata.model_slug) || '';
            return [ts ? `⏱ ${ts}` : '', model ? `🏷 ${model}` : ''].filter(Boolean).join(' · ');
        },

        // v2.7.0: parent id resolution shared by buildIndex/activeChain. For
        // ChatGPT BOTH directions are consulted: the node's own parent link
        // AND children[] arrays (some payloads drop the parent field).
        parentIdOf(shape, m, childToParent) {
            if (shape === 'claude') return m.parent_message_uuid || null;
            if (shape === 'chatgpt') {
                return m.parent_id || m.parent
                    || (m.message && m.message.metadata && m.message.metadata.parent_id)
                    || (childToParent ? childToParent.get(this.uuidOf(m)) : null)
                    || null;
            }
            return m.parent_id || m.parent || m.parentResponseId || m.parentId || null;
        },

        buildIndex(data) {
            const shape = this.shapeOf(data);
            const messages = this.messagesOf(data);
            const byUuid = new Map();     // primary uuid AND message-id aliases -> node
            const parentOf = new Map();   // primary uuid -> canonical parent uuid | null
            const childrenOf = new Map();

            // v2.7.1: index nodes under BOTH their node id and their nested
            // message id when they differ. Some payloads reference parents in
            // the message id space; those references resolved to nothing and
            // EVERY message became a structural root (live report: "every
            // message is treated as a branch").
            for (const m of messages) {
                const u = this.uuidOf(m);
                if (!byUuid.has(u)) byUuid.set(u, m);
                const mid = m.message && m.message.id;
                if (mid && mid !== u && !byUuid.has(mid)) byUuid.set(mid, m);
            }
            const canon = (id) => {
                const t = id ? byUuid.get(id) : null;
                return t ? this.uuidOf(t) : (id || null);
            };

            // chatgpt: nodes carry children[] — build reverse links in case
            // parent fields are missing from the payload.
            const childToParent = new Map();
            if (shape === 'chatgpt') {
                for (const m of messages) {
                    const id = this.uuidOf(m);
                    for (const c of (m.children || [])) childToParent.set(c, id);
                }
            }
            for (const m of messages) {
                parentOf.set(this.uuidOf(m), canon(this.parentIdOf(shape, m, childToParent)));
            }

            // v2.7.1: flat data — NO parent link resolves to a known message
            // (DOM-derived or shape-drifted payloads) — used to render every
            // message as its own root branch. Synthesize ONE linear chain in
            // chronological order instead.
            let edges = 0;
            for (const p of parentOf.values()) if (p && byUuid.has(p)) edges++;
            if (edges === 0 && messages.length > 1) {
                const chain = messages.slice().sort((a, b) =>
                    String(this.metaTimestamp(a)).localeCompare(String(this.metaTimestamp(b))));
                chain.forEach((m, i) => parentOf.set(this.uuidOf(m), i === 0 ? null : this.uuidOf(chain[i - 1])));
            }

            // v2.7.1: drop EMPTY messages — file-upload stubs, tool
            // placeholders with no text (live report: "empty elements right
            // after a file upload") — splicing their children up to the
            // nearest kept ancestor so the chain survives. Never drop all.
            const hasText = (m) => (this.textOf(m) || '').trim() !== '';
            const keep = messages.filter(hasText);
            const drop = new Set(messages.filter(m => !hasText(m)).map(m => this.uuidOf(m)));
            if (keep.length === 0) { keep.push(...messages); drop.clear(); }

            const resolveParent = (u) => {
                let p = parentOf.get(u) || null;
                const seen = new Set([u]);
                while (p && drop.has(p) && !seen.has(p)) { seen.add(p); p = parentOf.get(p) || null; }
                return (p && !drop.has(p)) ? p : null;
            };
            const parentOfKept = new Map();
            for (const m of keep) parentOfKept.set(this.uuidOf(m), resolveParent(this.uuidOf(m)));

            // prune dropped nodes and their id aliases from the lookup
            for (const m of messages) {
                if (!drop.has(this.uuidOf(m))) continue;
                for (const [k, v] of byUuid) if (v === m) byUuid.delete(k);
            }
            for (const m of keep) {
                const p = parentOfKept.get(this.uuidOf(m));
                if (p) {
                    if (!childrenOf.has(p)) childrenOf.set(p, []);
                    childrenOf.get(p).push(m);
                }
            }
            for (const list of childrenOf.values()) {
                list.sort((a, b) => String(this.metaTimestamp(a)).localeCompare(String(this.metaTimestamp(b))));
            }
            // v2.7.0: STRUCTURAL roots — a root is any message whose parent id
            // is null or is not a known message (OpenAI root node ids are not
            // necessarily the old fixed sentinel).
            const roots = keep.filter(m => {
                const p = parentOfKept.get(this.uuidOf(m));
                return !p || !byUuid.has(p);
            });
            roots.sort((a, b) => String(this.metaTimestamp(a)).localeCompare(String(this.metaTimestamp(b))));
            return { byUuid, childrenOf, childToParent, parentOf: parentOfKept, roots, size: keep.length, pruned: drop.size };
        },

        metaTimestamp(m) {
            return m.created_at || m.create_time || m.createTime || m.inserted_at || m.createdAt || 0;
        },

        rootsOf(data, index) {
            if (index && Array.isArray(index.roots)) return index.roots;
            // legacy index shape (pre-v2.7.0): sentinel/null keys
            return (index.childrenOf.get(ROOT_SENTINEL) || []).concat(index.childrenOf.get(null) || []);
        },

        activeChain(data) {
            const index = this.buildIndex(data);
            let tipId = this.activeChainTipId(data);
            // v2.7.1: tip may reference either id space; canonicalize it, and
            // walk index.parentOf — already collapsed through dropped
            // empty nodes — so the chain stays connected.
            if (tipId && index.byUuid.has(tipId)) tipId = this.uuidOf(index.byUuid.get(tipId));
            if (tipId && index.byUuid.has(tipId)) {
                const chain = [];
                const seen = new Set();
                let cur = tipId;
                while (cur && index.byUuid.has(cur) && !seen.has(cur)) {
                    seen.add(cur);
                    chain.unshift(index.byUuid.get(cur));
                    cur = index.parentOf.get(cur) || null;
                }
                return chain;
            }
            // heuristic: newest leaf
            let newest = null;
            for (const m of this.messagesOf(data)) {
                if (!newest || String(this.metaTimestamp(m)) > String(this.metaTimestamp(newest))) newest = m;
            }
            return newest ? [newest] : [];
        },

        forkCount(index) {
            let n = 0;
            for (const [p, kids] of index.childrenOf) {
                // v2.7.0: count only MESSAGE parents — several root-level
                // children are separate conversations, not a fork.
                if (kids.length > 1 && index.byUuid.has(p)) n++;
            }
            return n;
        },

        isTip(data, uuid) {
            const tip = this.activeChainTipId(data);
            return tip === uuid;
        },

        activeChainTipId(data) {
            const shape = this.shapeOf(data);
            if (shape === 'claude') return data.current_leaf_message_uuid;
            if (shape === 'chatgpt') return data.current_node;
            return null;
        },

        searchMessages(messages, query) {
            try {
                const re = new RegExp(query, 'i');
                return new Set(messages.filter(m => re.test(this.textOf(m))).map(m => this.uuidOf(m)));
            } catch (e) { return null; }
        },

        snippet(text, n = 80) {
            const t = String(text || '').replace(/\s+/g, ' ');
            return t.length > n ? t.slice(0, n - 1) + '…' : t;
        }
    };

    const ROOT_SENTINEL = '00000000-0000-4000-8000-000000000000';

    //================================================================================
    // Branch data loader: fetch on demand (Claude / ChatGPT APIs already in 13)
    //================================================================================

    async function loadBranchData() {
        try {
            if (PLATFORM.id === 'claude') {
                const id = ClaudeApi.conversationId();
                if (!id) return null;
                const data = await ClaudeApi.getTree(id);
                return data && data.chat_messages ? data : null;
            }
            if (PLATFORM.id === 'chatgpt') {
                const id = ChatGPTApi.conversationId();
                if (!id) return null;
                const data = await ChatGPTApi.getConversation(id);
                return data && data.mapping ? data : null;
            }
        } catch (e) {
            log(`Branch data load failed: ${e.message}`, 'warn');
        }
        return null;
    }

    // v2.6: streaming guard — refuse to export a half-streamed reply (inkpour).
    // Runs before any export path; returns true if blocked.
    async function streamingGuardBlocksExport() {
        if (!CONFIG.STREAMING_GUARD) return false;
        const generating = !!document.querySelector(
            '[data-testid="stop-button"], [data-testid="stop"], [aria-label*="Stop" i], [class*="typing"], [class*="generating"]'
        );
        if (!generating) return false;
        const proceed = confirm('PowerLLM: a response is still streaming.\nExport now anyway? (the reply may be truncated)');
        return !proceed;
    }

    // Async-open the explorer: fetch branch data, stash it, then render.
    async function openBranchExplorer() {
        if (BranchExplorer.overlay) { BranchExplorer.close(); return; }
        updateButtonState('WORKING');
        const data = await loadBranchData();
        updateButtonState('IDLE');
        if (!data) {
            const u = (typeof location !== 'undefined' && location.href) || '';
            const hint = /chatgpt\.com\/c\//i.test(u) || /claude\.ai\/chat\//i.test(u)
                ? 'conversation found but API fetch failed (logged out?)'
                : 'no conversation URL — open a chat first (sidebar click)';
            showToast(`Branch Explorer: ${hint}.`, 'warn');
            return;
        }
        globalThis.__POWERLLM_BRANCH_DATA__ = data;
        platformBranchData = data;
        BranchExplorer.convData = data;
        BranchExplorer.open();
    }

    let platformBranchData = null;

    //================================================================================
    // v2 NOTEBOOKLM ENGINE — chats + Studio artifacts (notes, slides, audio
    // overviews, mind maps, reports, source lists) via DOM + internal endpoints.
    //================================================================================

    const NotebookLM = {
        async build() {
            if (PLATFORM.id !== 'notebooklm') return { error: 'Not on NotebookLM.' };
            const conv = await this.extractChat();
            if (conv && conv.messages.length > 0) {
                conv.artifacts = await this.collectArtifacts();
                return { conv };
            }
            return conv;
        },

        // NotebookLM chat turns live in the main scroll region.
        async extractChat() {
            const conv = emptyConversation();
            conv.source = 'dom';
            conv.title = this.notebookTitle();

            // The chat messages are rendered as user query bubbles + model answers.
            // Selectors derived from the DOM layout (`.chat-query-text`, …) with
            // safe fallbacks for layout drift.
            const turnSelectors = [
                '.chat-query-text', 'user-query', 'user-query-content',
                '.query-text', '[data-test-id="chat-query"]'
            ];
            let userEls = [];
            for (const sel of turnSelectors) {
                try { userEls = Array.from(document.querySelectorAll(sel)); if (userEls.length) break; } catch (e) {}
            }
            const modelSelectors = [
                '.model-response-text', 'model-response', '.chat-response',
                '[data-test-id="chat-response"]', '.response-text'
            ];
            let modelEls = [];
            for (const sel of modelSelectors) {
                try { modelEls = Array.from(document.querySelectorAll(sel)); } catch (e) {}
                if (modelEls.length) break;
            }

            // DOM order interleaving: collect all turn elements in document order.
            const all = [...userEls, ...modelEls]
                .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1);

            // If no direct markers, fall back to the generic engine for this page.
            if (all.length === 0) {
                const built = await buildConversationFromGenericDOM();
                if (built && built.conv) {
                    built.conv.title = this.notebookTitle() || built.conv.title;
                    return built.conv;
                }
                return conv;
            }

            let idx = 0;
            for (const el of all) {
                const role = userEls.includes(el) ? 'user' : 'model';
                const text = htmlToMarkdown(el).replace(/\n{3,}/g, '\n\n').trim() || (el.innerText || '').trim();
                if (!text) continue;
                conv.messages.push({
                    index: ++idx,
                    role,
                    kind: role === 'user' ? 'user' : 'response',
                    text,
                    thinking: '', code: '', codeResult: '', images: [],
                    timestamp: ''
                });
            }
            return conv;
        },

        notebookTitle() {
            try {
                const el = document.querySelector('h1, [class*="notebook"] h1, [data-test-id="notebook-name"]');
                if (el && el.textContent.trim()) return el.textContent.trim();
            } catch (e) {}
            return (document.title || '').replace(/\s*[-·]\s*NotebookLM.*$/i, '').trim() || 'NotebookLM export';
        },

        //-------- artifacts ---------------------------------------------------------
        async collectArtifacts() {
            const found = [];
            if (!CONFIG.NBLM_ARTIFACTS) return found;

            // 1) Notes (Studio-generated notes with headings)
            for (const el of document.querySelectorAll('.note-content, [data-test-id="note-content"], .notes-panel [class*="content"]')) {
                const md = htmlToMarkdown(el).replace(/\n{3,}/g, '\n\n').trim();
                if (md.length > 40) {
                    found.push({ kind: 'notes', title: 'Notebook notes', text: md });
                }
            }
            // Dedupe by content prefix (keep first occurrence)
            {
                const seen = new Set();
                const unique = [];
                for (const a of found) {
                    const key = a.text.slice(0, 80);
                    if (seen.has(key)) continue;
                    seen.add(key);
                    unique.push(a);
                }
                found.length = 0;
                found.push(...unique);
            }

            // 2) Audio overviews: <audio> elements + download links
            for (const audio of document.querySelectorAll('audio')) {
                const src = audio.currentSrc || (audio.querySelector('source') && audio.querySelector('source').src) || audio.src || '';
                if (src && /^https?:/.test(src)) {
                    found.push({ kind: 'audio_overview', title: 'Audio Overview', url: src, mime: 'audio/mpeg', text: '' });
                }
            }
            for (const a of document.querySelectorAll('a[download], a[href*="audio"]')) {
                const href = a.href || '';
                if (/audio|\.mp3|\.wav|sound/i.test(href) && /^https?:/.test(href)) {
                    if (!found.some(x => x.url === href)) {
                        found.push({ kind: 'audio_overview', title: (a.textContent || 'Audio download').trim() || 'Audio Overview', url: href, mime: 'audio/mpeg', text: '' });
                    }
                }
            }

            // 3) Slides: rendered slide decks in Studio panels
            for (const el of document.querySelectorAll('[class*="slide"], [data-test-id="slide"], .slide-content')) {
                const md = htmlToMarkdown(el).replace(/\n{3,}/g, '\n\n').trim();
                if (md.length > 40 && !found.some(a => a.text === md)) {
                    found.push({ kind: 'slides', title: 'Generated slides', text: md });
                }
            }

            // 4) Sources list (uploaded references with titles/links)
            if (CONFIG.NBLM_SOURCE_LIST) {
                const sources = [];
                for (const el of document.querySelectorAll('[class*="source"], [data-test-id*="source"]')) {
                    const titleEl = el.querySelector('h3, h4, .title, [class*="title"]');
                    const title = titleEl ? titleEl.textContent : '';
                    const linkEl = el.querySelector('a');
                    const link = linkEl ? linkEl.href : '';
                    if (title && title.trim()) {
                        sources.push(`- ${title.trim()}${link ? ` — ${link}` : ''}`);
                    }
                }
                if (sources.length > 0) {
                    found.push({ kind: 'source_list', title: 'Sources', text: sources.slice(0, 100).join('\n') });
                }
            }
            return found;
        }
    };

    //================================================================================
    // v2 VENICE ENGINE — native extraction from the local encrypted IndexedDB.
    //
    // Structure (verified by live inspection of venice.ai):
    //   DB "venice-db-encrypted", stores: conversations, messages (also
    //   messageImages, studioImageTurns, studioAudioTurns, studioVideoSessions…).
    //   Rows are ENCRYPTED: row.__encryptedData = [24-byte nacl secretbox nonce]
    //   + [XSalsa20-Poly1305 ciphertext of a TSON-serialized JSON object].
    //   Key = localStorage "encryptionKey" (comma-separated 32 bytes).
    //   Decrypted message shape: { id, content, role: 'user'|'assistant',
    //   conversationId, modelId, modelType, attachments, createdAtUnixTimestamp,
    //   updatedAtUnixTimestamp, streamingStatus, textSettings, … }.
    //   The site itself decrypts in a Web Worker (venice.ai/workers/db-worker.js,
    //   functions encryptWithNacl/decryptWithNacl — Dexie-encrypted with
    //   tweetnacl secretbox + tson serialization).
    //
    // Our approach: load tweetnacl from a CDN ONCE (page context), then read +
    // decrypt rows for the current conversation (URL /chat/{classic|agent}/{id}).
    //================================================================================

    const VeniceApi = {
        nacl: null,
        DB_NAME: 'venice-db-encrypted',

        // Load tweetnacl into page context (small, cached by the browser).
        async ensureNacl() {
            if (this.nacl) return this.nacl;
            if (window.nacl && window.nacl.secretbox) {
                this.nacl = window.nacl;
                return this.nacl;
            }
            await new Promise((resolve, reject) => {
                const s = document.createElement('script');
                s.src = 'https://cdn.jsdelivr.net/npm/tweetnacl@1.0.3/nacl-fast.min.js';
                s.onload = () => resolve();
                s.onerror = () => reject(new Error('tweetnacl CDN load failed'));
                (document.head || document.documentElement).appendChild(s);
            });
            if (!window.nacl || !window.nacl.secretbox) throw new Error('tweetnacl unavailable after load');
            this.nacl = window.nacl;
            return this.nacl;
        },

        // localStorage "encryptionKey" -> Uint8Array(32)
        encryptionKey() {
            try {
                const raw = localStorage.getItem('encryptionKey');
                if (!raw) return null;
                const bytes = new Uint8Array(raw.split(',').map(Number));
                return bytes.length === 32 ? bytes : null;
            } catch (e) { return null; }
        },

        // __encryptedData may be a plain object {0: n, 1: n, ...} or an array/typed array
        encryptedBytes(enc) {
            if (!enc) return null;
            if (enc instanceof Uint8Array) return enc;
            if (Array.isArray(enc)) return new Uint8Array(enc);
            const keys = Object.keys(enc).filter(k => /^\d+$/.test(k)).sort((a, b) => Number(a) - Number(b));
            if (keys.length === 0) return null;
            return new Uint8Array(keys.map(k => enc[k]));
        },

        // Dexie-encrypted layout: nonce(24) || secretbox(tson(obj))
        decryptRow(row, key, nacl) {
            if (!row || !row.__encryptedData) return row; // unencrypted row
            const bytes = this.encryptedBytes(row.__encryptedData);
            if (!bytes || bytes.length <= 24) return null;
            const nonce = bytes.slice(0, 24);
            const message = bytes.slice(24);
            const opened = nacl.secretbox.open(message, nonce, key);
            if (!opened) return null;
            let txt = new TextDecoder('utf-8').decode(opened);
            // TSON may append trailing commas / stray chars; be lenient
            try {
                return JSON.parse(txt);
            } catch (e) {
                try { return JSON.parse(txt.replace(/,\s*([}\]])/g, '$1')); }
                catch (e2) { return null; }
            }
        },

        // Generic IDB helpers
        openDB() {
            return new Promise((resolve, reject) => {
                const req = indexedDB.open(this.DB_NAME);
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(new Error('Cannot open ' + this.DB_NAME));
                req.onupgradeneeded = (e) => { e.target.transaction.abort(); };
            });
        },

        readAll(storeName, db) {
            return new Promise((resolve) => {
                const out = [];
                try {
                    const tx = db.transaction([storeName], 'readonly');
                    const req = tx.objectStore(storeName).openCursor();
                    req.onsuccess = (e) => {
                        const cur = e.target.result;
                        if (cur) {
                            if (cur.key !== '__metadata__') out.push(cur.value);
                            cur.continue();
                        } else resolve(out);
                    };
                    req.onerror = () => resolve(out);
                } catch (e) { resolve(out); }
            });
        },

        conversationId() {
            const m = PAGE_URL.match(/venice\.ai\/chat\/(?:classic|agent|v2)\/([A-Za-z0-9_-]+)/i)
                   || PAGE_URL.match(/\/chat\/(?:classic|agent|v2)\/([A-Za-z0-9_-]+)/i);
            return m ? m[1] : null;
        },

        // Full extraction: current conversation (or most recent by updatedAt).
        async build() {
            const key = this.encryptionKey();
            if (!key) return { error: 'No Venice encryptionKey in localStorage (chats stored server-side only?). DOM fallback will be used.' };
            let nacl;
            try { nacl = await this.ensureNacl(); }
            catch (e) { return { error: e.message + ' — DOM fallback will be used.' }; }

            const db = await this.openDB();
            const [conversations, messages] = await Promise.all([
                this.readAll('conversations', db),
                this.readAll('messages', db)
            ]);

            // Decrypt conversations, keep id + timestamps
            const convs = [];
            for (const c of conversations) {
                const dec = this.decryptRow(c, key, nacl);
                if (!dec) continue;
                convs.push({
                    id: dec.id || c.id || c._id,
                    title: dec.title || null,
                    createdAt: dec.createdAtUnixTimestamp || 0,
                    updatedAt: dec.updatedAtUnixTimestamp || 0
                });
            }
            if (convs.length === 0) return { error: 'No decryptable conversations found in venice-db-encrypted.' };

            // Pick target: URL id, else newest by updatedAt
            const wanted = this.conversationId();
            const target = (wanted && convs.find(c => c.id === wanted)) || convs.sort((a, b) => b.updatedAt - a.updatedAt)[0];

            // Decrypt messages of the target conversation
            const rows = [];
            for (const m of messages) {
                if (m.conversationId && m.conversationId !== target.id) continue;
                const dec = this.decryptRow(m, key, nacl);
                if (!dec) continue;
                rows.push(dec);
            }
            if (rows.length === 0) return { error: 'No decryptable messages for conversation ' + target.id + '.' };
            rows.sort((a, b) => (a.createdAtUnixTimestamp || 0) - (b.createdAtUnixTimestamp || 0));

            const conv = emptyConversation();
            conv.source = 'idb';
            conv.title = target.title || this.titleFromRows(rows) || `Venice chat ${target.id}`;
            conv.date = new Date(target.updatedAt || Date.now()).toISOString();
            let idx = 0;
            for (const r of rows) {
                const role = String(r.role || '').toLowerCase() === 'user' ? 'user' : 'model';
                const content = typeof r.content === 'string' ? r.content : '';
                const images = [];
                // modelType 'image' rows: generated images come via messageImages store
                if (!content && !images.length) continue;
                conv.messages.push({
                    index: ++idx,
                    role,
                    kind: role === 'user' ? 'user' : 'response',
                    text: content,
                    thinking: '',
                    code: '', codeResult: '',
                    images,
                    timestamp: r.createdAtUnixTimestamp ? new Date(r.createdAtUnixTimestamp).toISOString() : '',
                    model: r.modelId || ''
                });
            }

            // Attach image generations from messageImages (kind: images for image rows)
            if (CONFIG.INCLUDE_IMAGES) {
                const imageRows = await this.readAll('messageImages', db);
                for (const im of imageRows) {
                    const dec = this.decryptRow(im, key, nacl);
                    if (!dec) continue;
                    // messageImages rows carry the image bytes/data for a messageId
                    const msgId = dec.messageId || im.messageId;
                    const target2 = conv.messages.find(x => x.images && x.images.length === 0 && (x.veniceId ? x.veniceId === msgId : false));
                    if (target2 && dec.data) {
                        const b64 = typeof dec.data === 'string' ? dec.data : null;
                        if (b64) target2.images.push({ kind: 'data', src: /^data:/.test(b64) ? b64 : 'data:image/' + (dec.ext || 'png') + ';base64,' + b64 });
                    }
                }
                // simpler: image-type rows reference their own generated image via attachments
                for (const r of rows) {
                    if (r.modelType === 'image' && Array.isArray(r.attachments)) {
                        const msg = conv.messages.find(x => x.model === r.modelId && x.text === '');
                        for (const at of r.attachments) {
                            const src = at.url || at.data || at.base64 || null;
                            if (src) (msg || conv.messages[conv.messages.length - 1]).images.push(
                                { kind: /^data:/.test(src) ? 'data' : 'url', src });
                        }
                    }
                }
            }
            return { conv };
        },

        titleFromRows(rows) {
            const first = rows.find(r => r.role === 'user' && r.content);
            return first ? first.content.slice(0, 60) : null;
        }
    };

    //================================================================================
    // v2 ARTIFACTS ENGINE — provider output artifacts that are hard to export:
    //   - Claude Artifacts (tool_use name='artifacts' content blocks, live API)
    //   - Claude Project knowledge files (/projects/{id}/docs — {file_name, content}[])
    //   - ChatGPT Canvas (multimodal/canvas messages + /backend-api/canvas ops)
    //   - Gamma decks (published/view page DOM: cards, headings, layout text)
    //   - Generic rich-output providers (Notion AI, Tome, SlidesGPT-like pages)
    // Artifacts attach to the normalized conversation model (conv.artifacts[]),
    // which every format builder renders (03_builders renderArtifactsMarkdown).
    //================================================================================

    const MIME_TO_FENCE = {
        'text/markdown': 'markdown',
        'text/html': 'html',
        'image/svg+xml': 'svg',
        'application/vnd.ant.mermaid': 'mermaid',
        'application/vnd.ant.react': 'jsx',
        'text/javascript': 'javascript',
        'application/json': 'json'
    };

    //================================================================================
    // CLAUDE ARTIFACTS — scan chat_messages content blocks of the CURRENT tree
    // (tool_use blocks named 'artifacts' with input {title, content, command,
    // language, type}). Verified against the conversations.json exporter research.
    //================================================================================

    const ClaudeArtifacts = {
        // data: raw tree response from /api/organizations/{org}/chat_conversations/{id}?tree=true
        extract(data) {
            const artifacts = [];
            if (!data || !Array.isArray(data.chat_messages)) return artifacts;
            const seenIds = new Set();
            for (const m of data.chat_messages) {
                if (!Array.isArray(m.content)) continue;
                for (const block of m.content) {
                    if (!block || block.type !== 'tool_use' || block.name !== 'artifacts') continue;
                    const input = block.input || {};
                    const { title = 'artifact', content, command, language, type } = input;
                    // create blocks carry full content; update blocks only old_str/new_str
                    if (!content && command !== 'update') continue;
                    const id = block.id || (title + ':' + (content ? content.length : command));
                    if (seenIds.has(id)) continue;
                    seenIds.add(id);
                    if (command === 'update') {
                        // partial edit artifact — keep as a note (full replay needed)
                        artifacts.push({
                            kind: 'artifact_edit',
                            title: `Edit: ${title}`,
                            text: `*(artifact "${title}" was edited; final version is in the latest create block)*`,
                            language: null
                        });
                        continue;
                    }
                    artifacts.push({
                        kind: 'artifact',
                        title,
                        text: '```' + this.fenceFor(language, type) + '\n' + content + '\n```',
                        language: this.fenceFor(language, type),
                        raw: content
                    });
                }
            }
            return artifacts;
        },

        fenceFor(language, type) {
            if (language && MIME_TO_FENCE[language]) return MIME_TO_FENCE[language];
            if (language && MIME_TO_FENCE['text/' + String(language).toLowerCase()]) return MIME_TO_FENCE['text/' + String(language).toLowerCase()];
            if (typeof language === 'string' && /^[a-z0-9]+$/i.test(language) && language.length < 15) return language; // already a fence lang
            if (type && MIME_TO_FENCE[type]) return MIME_TO_FENCE[type];
            return '';
        },

        // Project knowledge files (Claude Project Documents Exporter endpoints)
        async projectDocs() {
            const m = PAGE_URL.match(/claude\.ai\/project\/([0-9a-f-]{36})/i);
            if (!m) return null;
            try {
                const org = await ClaudeApi.ensureOrg();
                const projectId = m[1];
                const [info, docs] = await Promise.all([
                    apiFetch(`/api/organizations/${org}/projects/${projectId}`),
                    apiFetch(`/api/organizations/${org}/projects/${projectId}/docs`)
                ]);
                const artifacts = [];
                if (info && info.prompt_template && String(info.prompt_template).trim()) {
                    artifacts.push({
                        kind: 'system_prompt',
                        title: 'Project instructions',
                        text: String(info.prompt_template)
                    });
                }
                if (Array.isArray(docs)) {
                    for (const doc of docs) {
                        if (doc && doc.file_name && doc.content) {
                            artifacts.push({
                                kind: 'notes',
                                title: doc.file_name,
                                text: doc.content
                            });
                        }
                    }
                }
                return artifacts;
            } catch (e) {
                log(`Claude project docs fetch failed: ${e.message}`, 'warn');
                return null;
            }
        }
    };

    //================================================================================
    // CHATGPT CANVAS — from the conversation mapping: canvas messages carry
    // content_type 'code'/.canvas + canvas_id metadata; the live doc text comes
    // from the /backend-api/canvas/{id} endpoint or the DOM canvas editor.
    //================================================================================

    const ChatGPTCanvas = {
        extract(data) {
            // data: raw /backend-api/conversation/{id} response
            const artifacts = [];
            if (!data || !data.mapping) return artifacts;
            const seenCanvasIds = new Set();
            for (const node of Object.values(data.mapping)) {
                const msg = node && node.message;
                if (!msg || !msg.metadata) continue;
                const canvasId = msg.metadata.canvas_id
                    || (msg.content && msg.content.content_type === 'canvas' && msg.content.canvas_id);
                if (!canvasId || seenCanvasIds.has(canvasId)) continue;
                seenCanvasIds.add(canvasId);
                // The canvas TEXT may be embedded in the content when present
                let text = '';
                if (msg.content) {
                    if (typeof msg.content.text === 'string') text = msg.content.text;
                    else if (Array.isArray(msg.content.parts)) text = msg.content.parts.filter(p => typeof p === 'string').join('\n');
                }
                artifacts.push({
                    kind: 'canvas',
                    title: 'Canvas ' + canvasId.slice(0, 8),
                    text: text || '*(canvas document ' + canvasId + ' — open in ChatGPT to view; full text requires the canvas endpoint)*',
                    canvasId
                });
            }
            return artifacts;
        },

        // Live fetch attempt of the canvas doc content
        async fetchCanvas(canvasId) {
            try {
                await ChatGPTApi.ensureAuth();
                const data = await apiFetch(`/backend-api/canvas/${canvasId}`, { headers: ChatGPTApi.headers() });
                return data;
            } catch (e) { return null; }
        }
    };

    //================================================================================
    // GAMMA DECK ENGINE — published/view pages (gamma.app/view/..., gamma.site
    // custom domains). DOM-based: Gamma renders cards in a scroll container;
    // layout text is server-rendered. Selector chain + full-scroll capture.
    //================================================================================

    const GammaDeck = {
        isGammaPage() {
            return /(^|\.)gamma\.app$|\.gamma\.site$/i.test(location.hostname) && !/\/(edit|create|dashboard|account)/i.test(location.pathname);
        },

        // Robust selector chains (Gamma Chakra UI DOM, verified from published-page HTML)
        containerSelectors() {
            return [
                '[data-testid*="card"]',
                '[class*="card-wrapper"]',
                '[class*="CardContainer"]',
                '[class*="slide"]',
                'main [class*="page"]',
                '.main-content',
                'main'
            ];
        },

        async extractDeck() {
            const conv = emptyConversation();
            conv.source = 'dom';
            conv.platform = 'Gamma';
            conv.title = this.deckTitle();

            // Scroll through the deck so lazy sections mount
            await this.scrollToLoad();

            // Find card containers (each is one slide/page)
            let cards = [];
            for (const sel of this.containerSelectors()) {
                try { cards = Array.from(document.querySelectorAll(sel)); } catch (e) { cards = []; }
                if (cards.length >= 2) break;
            }
            if (cards.length === 0) {
                // fallback: whole main content as one artifact
                const main = document.querySelector('.main-content, main');
                if (!main) return { error: 'No Gamma deck content found on this page.' };
                const md = htmlToMarkdown(main).replace(/\n{3,}/g, '\n\n').trim();
                if (!md) return { error: 'Gamma page contained no extractable text.' };
                conv.artifacts.push({ kind: 'slides', title: conv.title, text: md });
                conv.messages.push({
                    index: 1, role: 'model', kind: 'response',
                    text: `Extracted Gamma deck "${conv.title}" (${md.length} chars). See Artifacts section for the full content.`,
                    thinking: '', code: '', codeResult: '', images: []
                });
                return { conv };
            }

            // Deduplicate nested cards: keep outermost
            const outermost = cards.filter(c => !cards.some(o => o !== c && o.contains(c)));

            // Build one artifact per card (slide)
            const slides = [];
            let n = 0;
            for (const card of outermost) {
                const md = htmlToMarkdown(card).replace(/\n{3,}/g, '\n\n').trim();
                if (md.length < 3) continue;
                const imgs = [];
                if (CONFIG.INCLUDE_IMAGES) {
                    card.querySelectorAll('img').forEach(img => {
                        const src = img.src || img.getAttribute('src') || '';
                        if (/favicon|logo|icon/i.test(src)) return;
                        if (src && /^(https?:|data:image)/.test(src)) imgs.push(src);
                    });
                }
                n++;
                slides.push({ n, md, imgs });
            }

            const deckText = slides.map(s =>
                `## Slide ${s.n}\n\n${s.md}` +
                (s.imgs.length ? '\n\n' + s.imgs.map(u => `![slide image](${u})`).join('\n') : '')
            ).join('\n\n---\n\n');

            conv.artifacts.push({
                kind: 'slides',
                title: conv.title,
                text: deckText
            });
            conv.messages.push({
                index: 1, role: 'model', kind: 'response',
                text: `Extracted Gamma deck "${conv.title}" — ${slides.length} slides. See Artifacts section.`,
                thinking: '', code: '', codeResult: '', images: []
            });
            return { conv };
        },

        async scrollToLoad() {
            // Gamma publishes lazy sections; scroll to bottom and back
            try {
                await new Promise(async (resolve) => {
                    const step = Math.max(600, Math.floor(window.innerHeight * 0.9));
                    let y = 0;
                    const total = document.documentElement.scrollHeight;
                    while (y < total) {
                        y += step;
                        window.scrollTo({ top: y, behavior: 'instant' });
                        await delay(120);
                    }
                    window.scrollTo({ top: 0, behavior: 'instant' });
                    resolve();
                });
            } catch (e) { /* non-fatal */ }
        },

        deckTitle() {
            try {
                const h = document.querySelector('h1');
                if (h && h.textContent.trim()) return h.textContent.trim();
            } catch (e) {}
            return (document.title || 'Gamma deck').replace(/\s*[|·—-]\s*Gamma.*$/i, '').trim() || 'Gamma deck';
        }
    };

    //================================================================================
    // GENERIC RICH-OUTPUT PROVIDERS — catchers for output-style pages where the
    // deliverable IS the page (MindMeister AI, Tome-like, Notion AI docs…).
    // Uses the site adapter's DOM engine, then re-labels output as an artifact.
    //================================================================================

    function extractGenericPageArtifact() {
        // For platforms whose whole page is a document (NotebookLM Studio views,
        // notrack one-shot answers, orbio/manus run outputs…): capture the main
        // content region as one artifact when no chat structure is detected.
        const conv = emptyConversation();
        conv.source = 'dom';
        const main = document.querySelector('main, [role="main"], .main-content, #content') || document.body;
        const md = htmlToMarkdown(main).replace(/\n{3,}/g, '\n\n').trim();
        if (md.length < 40) return null;
        const urlQ = (location.search.match(/[?&](?:q|prompt|text)=([^&]+)/) || [])[1];
        const prompt = urlQ ? decodeURIComponent(urlQ).replace(/\+/g, ' ') : '';
        if (prompt) {
            conv.messages.push({
                index: 1, role: 'user', kind: 'user',
                text: prompt, thinking: '', code: '', codeResult: '', images: []
            });
        }
        conv.messages.push({
            index: conv.messages.length + 1, role: 'model', kind: 'response',
            text: 'Full output captured as an artifact (see Artifacts section).',
            thinking: '', code: '', codeResult: '', images: []
        });
        conv.artifacts.push({
            kind: 'report',
            title: conv.title || 'Page output',
            text: md
        });
        return conv;
    }

    //================================================================================
    // ARTIFACT ORCHESTRATION — attach provider artifacts to a conversation
    //================================================================================

    async function enrichWithArtifacts(built) {
        if (!built || !built.conv) return built;
        const conv = built.conv;
        try {
            // Claude: artifacts from the current tree + project docs on project pages
            if (PLATFORM.id === 'claude') {
                const id = ClaudeApi.conversationId();
                if (id) {
                    const tree = await ClaudeApi.getTree(id);
                    const arts = ClaudeArtifacts.extract(tree);
                    if (arts.length) {
                        conv.artifacts.push(...arts);
                        log(`Attached ${arts.length} Claude artifact(s).`, 'success');
                    }
                }
                const projectArts = await ClaudeArtifacts.projectDocs();
                if (projectArts && projectArts.length) {
                    conv.artifacts.push(...projectArts);
                    log(`Attached ${projectArts.length} Claude project document(s).`, 'success');
                }
            }
            // ChatGPT: canvases from the mapping we already fetched
            if (PLATFORM.id === 'chatgpt') {
                const id = ChatGPTApi.conversationId();
                if (id) {
                    try {
                        const data = await ChatGPTApi.getConversation(id);
                        const arts = ChatGPTCanvas.extract(data);
                        if (arts.length) {
                            conv.artifacts.push(...arts);
                            log(`Attached ${arts.length} ChatGPT Canvas artifact(s).`, 'success');
                        }
                    } catch (e) { /* non-fatal */ }
                }
            }
        } catch (e) {
            log(`Artifact enrichment failed: ${e.message}`, 'warn');
        }
        return built;
    }


    // v2.4 QOL: Alt+P = export current chat (typing guard), Alt+C = copy last
    // assistant message as clean markdown. (RevivalStack 541051 shortcut pattern.)
    let __plTyping = false;
    document.addEventListener('keydown', (e) => {
        const t = e.target;
        __plTyping = t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || t.isContentEditable);
        if (__plTyping) return;
        if (e.altKey && (e.key === 'p' || e.key === 'P')) { e.preventDefault(); const f = document.getElementById('powerllm-fab'); if (f) f.click(); }
        // v2.8.0: Alt+C reserved for AI Studio collapse; copy last assistant moved to Alt+Shift+C (Keybindings)
        if (e.altKey && e.shiftKey && (e.key === 'c' || e.key === 'C')) { e.preventDefault(); copyLastAssistantMessage(); }
    }, true);
    async function copyLastAssistantMessage() {
        try {
            const turns = document.querySelectorAll('[id^="message-"]:not([id$="-start"]), [data-message-author-role], .message-bubble, ms-chat-turn, [data-testid^="conversation-turn-"]');
            let last = null;
            for (const t of turns) { const r = t.getAttribute('data-message-author-role') || t.className || ''; if (/assistant|model|bot|response/i.test(String(r))) last = t; }
            if (last) {
                const md = (last.innerText || '').trim();
                await navigator.clipboard.writeText(md);
                toast('Copied last assistant message (' + md.length + ' chars)');
                return;
            }
            toast('No assistant message found to copy');
        } catch (e) { toast('Copy failed: ' + e.message); }
    }
    function toast(msg) {
        try {
            const d = document.createElement('div');
            d.textContent = msg;
            d.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#1a1a2e;color:#fff;padding:8px 14px;border-radius:8px;font:13px/1.4 sans-serif;z-index:2147483647;transition:opacity .3s';
            document.body.appendChild(d);
            setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 400); }, 2200);
        } catch (e) {}
    }


    //================================================================================
    // v2.5 QOL MODULE — from the gripes catalog (36 items) + 51 userscript review.
    // Every feature is toggleable via CONFIG and the settings panel.
    //================================================================================
    const QOL = {
        lastScrollTop: -1,
        pillEl: null,
        drafts: new Map(),

        init() {
            if (CONFIG.INPUT_AUTOGROW) this.inputAutoGrow();
            // v2.8.0: replaced by DraftGuardV28 in bootV28Modules()
            if (CONFIG.SCROLL_GUARD || CONFIG.JUMP_BOTTOM) this.scrollGuard();
            if (CONFIG.NICE_SCROLL) this.niceScroll();
            if (CONFIG.INPUT_FOCUS) this.inputFocus();
            if (CONFIG.PROMPT_HISTORY) this.promptHistory();
            if (!CONFIG.ENTER_SEND) this.enterMode();
            if (CONFIG.SOUND_ON_COMPLETE) this.soundOnComplete();
            if (CONFIG.CLAUDE_QUOTA_BAR) ClaudeQuotaBar.start();
            if (CONFIG.DEEPSEEK_TOKEN_USAGE) DeepSeekUsage.start();
            // v2.6.7: one versioned line instead of the stacked v2.5/v2.6
            // announcements (users read them as two scripts initializing).
            log(`${SCRIPT_VERSION} QOL initialized (autogrow, drafts, scroll guard, jump pill, prompt history, sound, streaming guard, quota meters).`, 'info');
        },

        // -- 1. Composer auto-grow ("enlarge chatbox", gripe #7) --
        inputAutoGrow() {
            // v2.6.7 rewrite. The old version failed twice: (a) its stylesheet
            // carried `textarea { height: auto !important; }`, and a stylesheet
            // !important BEATS the inline height the JS then tried to set — the
            // box never grew; (b) it only looked at <textarea>, so contenteditable
            // composers (z.ai, Claude, ChatGPT, Poe, Grok…) never grew at all.
            // New contract: tall cap via CSS !important (that one is meant to
            // win), actual growth via INLINE height/min-height (which beats any
            // non-important site rule), contenteditable included, and the
            // composer's near ancestors get their max-height locks removed so a
            // clamped WRAPPER can't hold the box down either.
            // v2.6.8: shrink fix. scrollHeight = max(content, current box), so
            // the inline min-height set on the previous grow floored the
            // re-measure after text was deleted — the box grew fine but never
            // shrank back until reload. Clear BOTH locks before measuring.
            // v2.7.0: the sweeper now re-measures every composer we ever
            // sized, so a PROGRAMMATIC clear (site wipes the composer after
            // send — no input event) shrinks the box again within ~1s.
            const style = document.createElement('style');
            style.id = 'powerllm-autogrow';
            style.textContent = `
textarea, [contenteditable="true"], [contenteditable="plaintext-only"] { max-height: 70vh !important; overflow-y: auto !important; }
.powerllm-grow-wrap { max-height: none !important; height: auto !important; }`;
            document.head.appendChild(style);

            const cap = () => Math.max(160, Math.round(window.innerHeight * 0.7));
            // TEXTAREA or a contenteditable editing host. isContentEditable is
            // the reliable signal but missing on some engines (and test DOMs) —
            // fall back to the attribute, like Draft Guard's isEditable().
            const editable = (el) => {
                if (!el) return false;
                if (el.tagName === 'TEXTAREA') return true;
                if (el.isContentEditable === true) return true;
                try {
                    const a = el.getAttribute('contenteditable');
                    return a === '' || a === 'true' || a === 'plaintext-only';
                } catch (e) { return false; }
            };

            const MARK = 'data-powerllm-grow'; // marks composers we sized (sweeper scope)
            const growTextarea = (el) => {
                // clear BOTH locks FIRST — with the stale min-height still
                // applied, scrollHeight reports the old box size, not the
                // (smaller) content, and the textarea can never shrink.
                el.style.minHeight = '';
                el.style.height = 'auto';
                const h = Math.min(el.scrollHeight, cap());
                if (!(h > 0)) return; // hidden/detached: leave the site's CSS in charge
                el.style.height = h + 'px';
                el.style.minHeight = h + 'px'; // re-locks against a site-locked fixed height
                try { el.setAttribute(MARK, '1'); } catch (e) {}
            };

            // contenteditable editing hosts manage their own height; only
            // raise/lower the floor, never force a height.
            const sizeContenteditable = (el) => {
                el.style.minHeight = '';
                const h = Math.min(el.scrollHeight, cap());
                if (h > 0) {
                    el.style.minHeight = h + 'px';
                    try { el.setAttribute(MARK, '1'); } catch (e) {}
                }
            };

            const grow = (el) => {
                if (!editable(el)) return;
                if (el.tagName === 'TEXTAREA') growTextarea(el);
                else sizeContenteditable(el);
                // unclamp the nearest ancestors: sites like z.ai cap the
                // WRAPPER's height, so a perfectly grown textarea still
                // renders as a 2-line sliver. min-height on the child expands
                // auto-height parents; explicitly locked parents need this.
                let p = el.parentElement, steps = 0;
                while (p && p !== document.body && steps++ < 3) {
                    p.classList.add('powerllm-grow-wrap');
                    p = p.parentElement;
                }
            };

            document.addEventListener('input', (e) => grow(e.target), true);
            // v2.7.0: sites clear the composer PROGRAMMATICALLY after send
            // (Gemini web, z.ai) — no input event fires, so the grown box
            // stayed large until reload (live report). The sweeper re-measures
            // every composer we have ever sized (MARK attribute) so the floor
            // drops again as soon as the content is gone. It only touches
            // marked elements, so untouched site fields are left alone.
            setInterval(() => {
                document.querySelectorAll(
                    `textarea[${MARK}], [contenteditable="true"][${MARK}], [contenteditable="plaintext-only"][${MARK}]`
                ).forEach(el => {
                    if (el.tagName === 'TEXTAREA') growTextarea(el);
                    else sizeContenteditable(el);
                });
            }, 900);
        },

        // -- 2. Draft guard (gripe #9: draft loss on chat switch/crash) --
        draftGuard() {
            // v2.6.6 rewrite. The v2.6.2 rules failed three ways, all reported
            // live: (a) "never restores" — Claude, ChatGPT, Poe and friends use
            //   contenteditable composers, and every listener only looked at
            //   TEXTAREA, so nothing was ever saved there; (b) "never restores"
            //   again — the restore-once marker lived under a per-URL key and
            //   was never reset when a NEW draft was typed, so after the first
            //   restore no later draft on that URL could ever come back;
            // (c) "restores too often" — the sent-check compared raw text
            //   against innerText, which normalizes whitespace differently, so
            //   already-sent drafts resurrected on reload. Fixes: composers are
            //   textarea OR contenteditable; the restore-once flag lives inside
            //   the draft record {v,t,seen} and re-arms when a different draft
            //   is saved; the sent-check normalizes whitespace on both sides.
            // Kept from v2.6.2: L1 turn-watcher, 14-day age cap, in-memory
            // double guard.
            const DRAFT_MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
            const key = () => 'powerllm_draft::' + location.pathname;
            const legacySeenKey = () => 'powerllm_draft_seen::' + location.pathname;
            const restoredDrafts = new Set(); // in-memory double guard
            let lastComposer = null;          // for the unload save
            // v2.7.0: a draft is only "unsent" while its text is still IN the
            // composer. Gemini web clears the composer programmatically on
            // send — no input event, and the L1 turn-watcher's selector does
            // not match Gemini's DOM — so a SENT draft survived for days and
            // resurrected in the next new chat ("restored from YESTERDAY
            // despite being sent" report). Rule: once we have seen non-empty
            // text in the composer this session, an empty composer means the
            // text was sent or deliberately erased — the stored draft dies.
            let sawDraftTyped = false;

            // storage: {v, t, seen} — seen = already restored once
            const readRaw = () => {
                try {
                    const j = JSON.parse(localStorage.getItem(key()) || 'null');
                    return (j && typeof j.v === 'string') ? j : null;
                } catch (e) { return null; }
            };
            const saveDraft = (text, seen) => {
                try { localStorage.setItem(key(), JSON.stringify({ v: text, t: Date.now(), seen: !!seen })); } catch (err) {}
            };
            const clearDraft = () => {
                try { localStorage.removeItem(key()); } catch (err) {}
            };
            const loadDraft = () => {
                let raw = null;
                try { raw = localStorage.getItem(key()); } catch (err) {}
                if (!raw) return null;
                const j = readRaw();
                if (j) {
                    // 14-day age cap — never resurrect something typed weeks ago
                    if (!j.t || Date.now() - j.t > DRAFT_MAX_AGE_MS) { clearDraft(); return null; }
                    return j;
                }
                // legacy plain-text draft (v2.6.1 and earlier): keep once, but
                // re-store with a timestamp so the age cap applies from now on
                saveDraft(raw, false);
                return { v: raw, t: Date.now(), seen: false };
            };
            try { localStorage.removeItem(legacySeenKey()); } catch (err) {} // stale v2.6.2 marker

            // L2: has this text already been sent? (it is in the transcript)
            // textContent, not innerText: innerText EXCLUDES display:none text,
            // so a turn Turbo virtualized away would dodge this check and a
            // sent draft would resurrect. We normalize whitespace anyway.
            const transcriptHas = (text) => {
                const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
                const t = norm(text);
                if (t.length < 40) return false; // too short to match safely
                const probe = t.slice(0, 80);
                try { return norm(document.body ? document.body.textContent : '').includes(probe); }
                catch (e) { return false; }
            };

            // L1: turn-watcher — a new user turn in the transcript = something
            // was sent. A stored draft is then either that turn or obsolete.
            const userTurns = () => {
                try { return document.querySelectorAll(getAdapter().userTurn).length; }
                catch (e) { return -1; }
            };
            const onUserTurnAppeared = () => { clearTimeout(saveTimer); clearDraft(); restoredDrafts.clear(); sawDraftTyped = false; };
            try {
                let last = userTurns();
                const bornAt = Date.now();
                const HYDRATION_MS = 5000; // early increases = page load, not sends
                const check = () => {
                    const now = userTurns();
                    if (last >= 0 && now > last && Date.now() - bornAt > HYDRATION_MS) onUserTurnAppeared();
                    last = now;
                    // v2.7.0 empty-composer poll: catches programmatic clears
                    // (send) that fire no input event. Only a CONNECTED
                    // composer counts — a detached one is an SPA chat switch,
                    // not proof the text was sent.
                    if (sawDraftTyped && lastComposer && lastComposer.isConnected && isEmptyComposer(lastComposer)) {
                        clearTimeout(saveTimer);
                        clearDraft();
                        sawDraftTyped = false;
                    }
                };
                setInterval(check, 800);
                const mo = new MutationObserver(check);
                mo.observe(document.body, { childList: true, subtree: true });
            } catch (e) {}

            // composer helpers (textarea AND contenteditable)
            const isEditable = (el) => {
                if (typeof el.isContentEditable === 'boolean') return el.isContentEditable; // all real browsers
                const attr = el.getAttribute ? el.getAttribute('contenteditable') : null;   // engine fallback
                return attr === '' || attr === 'true' || attr === 'plaintext-only';
            };
            const isComposer = (el) => !!el && (el.tagName === 'TEXTAREA' || isEditable(el));
            const isEmptyComposer = (el) => el.tagName === 'TEXTAREA'
                ? !String(el.value || '').trim()
                : !String(el.innerText || el.textContent || '').trim();
            const textOf = (el) => el.tagName === 'TEXTAREA' ? String(el.value || '') : String(el.innerText || el.textContent || '');
            const setText = (el, text) => {
                if (el.tagName === 'TEXTAREA') {
                    el.value = text;
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    return;
                }
                // contenteditable editors (ProseMirror/Quill/React) only commit
                // text inserted through the editor pipeline — raw textContent +
                // a synthetic input is invisible to them. execCommand
                // ('insertText') is the one insertion path every editor honors.
                el.focus();
                let ok = false;
                try { ok = document.execCommand('insertText', false, text); } catch (e) {}
                if (!ok) {
                    el.textContent = text;
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                }
            };

            // typing = save (throttled 600ms). Saving DIFFERENT text re-arms the
            // restore-once flag (a fresh draft); re-saving the same text keeps it.
            // v2.7.0: an input event carrying EMPTY text after non-empty text
            // means erased (or sent via a site that fires input on clear) —
            // the stored draft dies immediately instead of resurrecting later.
            let saveTimer = null;
            document.addEventListener('input', (e) => {
                const el = e.target;
                if (!isComposer(el)) return;
                const text = textOf(el);
                if (!text.trim()) {
                    if (sawDraftTyped) { clearDraft(); sawDraftTyped = false; }
                    return;
                }
                sawDraftTyped = true;
                lastComposer = el;
                clearTimeout(saveTimer);
                saveTimer = setTimeout(() => {
                    const cur = readRaw();
                    if (!cur || cur.v !== text) saveDraft(text, false);
                    else saveDraft(text, cur.seen);
                }, 600);
            }, true);

            // restore — focus into an EMPTY composer. Gates: in-memory once,
            // persisted once (record.seen), L2 already-sent, L3 age (in loadDraft).
            document.addEventListener('focusin', (e) => {
                const el = e.target;
                if (!isComposer(el)) return;
                lastComposer = el;
                if (!isEmptyComposer(el)) return;
                try {
                    const d = loadDraft();
                    if (!d || !d.v.trim()) return;
                    if (restoredDrafts.has(d.v)) return;
                    if (d.seen) return;
                    if (transcriptHas(d.v)) {
                        clearDraft();
                        toast('Draft discarded — it was already sent.');
                        return;
                    }
                    saveDraft(d.v, true); // mark restored-once, keep text + time
                    restoredDrafts.add(d.v);
                    setText(el, d.v);
                    sawDraftTyped = true; // counts as typed: a later clear (send) must kill it
                    toast('Draft restored (' + d.v.length + ' chars)');
                } catch (err) {}
            });

            // unload: persist genuinely unsent text from the active/last composer
            const persist = (el) => {
                const text = textOf(el);
                if (!text.trim()) return;
                const cur = readRaw();
                if (!cur || cur.v !== text) saveDraft(text, false);
                else saveDraft(text, cur.seen);
            };
            const onLeave = () => {
                if (isComposer(document.activeElement)) { persist(document.activeElement); return; }
                if (isComposer(lastComposer)) persist(lastComposer);
            };
            window.addEventListener('beforeunload', onLeave);
            window.addEventListener('pagehide', onLeave);
        },

        // -- 3. Scroll guard + jump pill (gripes #11/#14: auto-scroll hijack, no jump button) --
        scrollGuard() {
            const scroller = () => {
                // find the dominant scrollable transcript container
                let best = document.scrollingElement, bestH = (best && best.scrollHeight) || 0;
                for (const el of document.querySelectorAll('[class*="scroll"], [class*="conversation"], main, [role="presentation"]')) {
                    if (el.scrollHeight > bestH && el.scrollHeight > window.innerHeight * 1.5) { best = el; bestH = el.scrollHeight; }
                }
                return best || document.documentElement;
            };
            let target = null;
            const isUp = () => {
                const el = target || scroller();
                const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
                return !atBottom;
            };
            const suppress = (e) => {
                // suppress programmatic scroll-to-bottom while the user is reading above
                if (CONFIG.SCROLL_GUARD && isUp() && !this.userScrolled) {
                    e.stopImmediatePropagation();
                }
            };
            window.addEventListener('scroll', (e) => { this.userScrolled = true; clearTimeout(this._uT); this._uT = setTimeout(() => { this.userScrolled = false; }, 800); }, true);
            // "stop generating" testid is the universal is-streaming signal (3 scripts use it)
            const generating = () => !!document.querySelector('[data-testid="stop-button"], [data-testid="stop"], [aria-label*="Stop" i]');
            // counter-hijack: most sites scroll via scrollTo on the container
            const patch = (obj) => {
                if (obj.__plPatched) return;
                obj.__plPatched = true;
                const orig = obj.scrollTo ? obj.scrollTo.bind(obj) : null;
                if (orig) obj.scrollTo = (...a) => { if (CONFIG.SCROLL_GUARD && generating() && isUp()) return; return orig(...a); };
            };
            setInterval(() => { target = target || scroller(); patch(target); this.updatePill(target); }, 1000);
            this.updatePill = (el) => {
                if (!CONFIG.JUMP_BOTTOM) return;
                const up = el && (el.scrollHeight - el.scrollTop - el.clientHeight > 400);
                if (up && !this.pillEl) {
                    const b = document.createElement('button');
                    b.id = 'powerllm-jump';
                    b.textContent = '↓';
                    b.title = 'Jump to bottom (End)';
                    b.style.cssText = 'position:fixed;bottom:90px;right:24px;z-index:2147483647;width:40px;height:40px;border-radius:50%;border:1px solid #5f6368;background:#1a1a2e;color:#fff;font-size:18px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.4)';
                    b.addEventListener('click', () => { const el2 = target || scroller(); el2.scrollTo ? el2.scrollTo({ top: el2.scrollHeight, behavior: 'smooth' }) : window.scrollTo(0, document.body.scrollHeight); });
                    document.body.appendChild(b);
                    this.pillEl = b;
                } else if (!up && this.pillEl) { this.pillEl.remove(); this.pillEl = null; }
            };
        },

        // -- 4. Nice scroll (gripe #13: scroll-snap hijack) + End key (#14) --
        niceScroll() {
            const css = document.createElement('style');
            css.textContent = '* { scroll-behavior: auto !important; scroll-snap-type: none !important; } [class*="snap"] { scroll-snap-align: none !important; }';
            document.head.appendChild(css);
            document.addEventListener('keydown', (e) => {
                if (e.key === 'End' && !e.altKey && !e.ctrlKey) {
                    const el = document.scrollingElement;
                    window.scrollTo(0, document.body.scrollHeight);
                    const cands = document.querySelectorAll('[class*="scroll"]');
                    for (const c of cands) if (c.scrollHeight > window.innerHeight * 1.5) c.scrollTop = c.scrollHeight;
                }
            });
        },

        // -- 5. Input refocus after response (gripe #10) --
        inputFocus() {
            let wasFocused = false;
            document.addEventListener('focusin', (e) => { if (e.target && e.target.tagName === 'TEXTAREA') wasFocused = true; });
            const gen = () => !!document.querySelector('[data-testid="stop-button"], [aria-label*="Stop" i]');
            let wasGen = false;
            setInterval(() => {
                const g = gen();
                if (wasGen && !g && wasFocused) { // stream just ended
                    const ta = document.querySelector('textarea');
                    if (ta && document.activeElement !== ta) { ta.focus(); wasFocused = false; }
                }
                wasGen = g;
            }, 700);
        },

        // -- 6. Prompt history (gripe: lost prompts; recall with Up in empty composer) --
        promptHistory() {
            this.phList = [];
            const phKey = 'powerllm_prompts::' + location.hostname;
            try { this.phList = JSON.parse(localStorage.getItem(phKey) || '[]'); } catch (e) { this.phList = []; }
            document.addEventListener('keydown', (e) => {
                const ta = e.target;
                if (!ta || ta.tagName !== 'TEXTAREA' || ta.value !== '') return;
                if (e.key === 'ArrowUp') {
                    if (this.phList.length) { e.preventDefault(); ta.value = this.phList[this.phList.length - 1]; ta.setSelectionRange(ta.value.length, ta.value.length); }
                }
            });
            const capture = (e) => {
                const ta = e.target;
                if (!ta || ta.tagName !== 'TEXTAREA' || !ta.value.trim()) return;
                const v = ta.value.trim();
                if (this.phList[this.phList.length - 1] !== v) {
                    this.phList.push(v);
                    if (this.phList.length > 100) this.phList.shift();
                    try { localStorage.setItem(phKey, JSON.stringify(this.phList.slice(-100))); } catch (err) {}
                }
            };
            // record on Enter-send or unload
            document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey) capture(e); }, true);
            window.addEventListener('beforeunload', capture);
        },

        // -- 7. Enter-send mode toggle (gripe #8) --
        enterMode() {
            document.addEventListener('keydown', (e) => {
                const ta = e.target;
                if (!ta || ta.tagName !== 'TEXTAREA') return;
                if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) { e.stopImmediatePropagation(); e.preventDefault(); }
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { /* let site send */ }
            }, true);
        },

        // -- 8. Plain-markdown copy (gripe #16: HTML clipboard) --
        clipboardPlain() {
            // our Alt+C already writes plain text; ensure any programmatic copy on
            // our own outputs is plain by keeping writeText usage (no fix needed for
            // site copies we don't control; our export copy is already clean).
        },

        // -- 10. Sound on complete (GF 564339 + response-ready-notifier pattern) --
        soundOnComplete() {
            // tiny data-URI beep — no external asset, no CSP issue
            const gen = () => !!document.querySelector('[data-testid="stop-button"], [data-testid="stop"], [aria-label*="Stop" i]');
            let wasGen = false;
            setInterval(() => {
                const g = gen();
                if (wasGen && !g) {
                    try { if (typeof playNotificationTone === 'function') playNotificationTone(); } catch (e) {}
                    if (document.title) {
                        const t = document.title;
                        document.title = '✅ ' + t;
                        setTimeout(() => { document.title = t; }, 1200);
                    }
                }
                wasGen = g;
            }, 700);
        },

        // -- 9. Mobile banner hiding — REMOVED in v2.6.5 --
        // The old rule hid every element whose class merely CONTAINED "banner",
        // "upsell", "install-app" or "sticky-bar". On mobile UA that nuked real
        // layout containers — Google AI Studio rendered as a black screen — and
        // on chat sites a sticky composer matches "sticky-bar". Wildcard class
        // hiding on foreign DOMs is unfixable-by-design; if nag banners ever
        // return as a feature they must be per-site, opt-in, exact selectors.
    };

    //================================================================================
    // v2.6.4 CLAUDE QUOTA BAR — /api/organizations/<org>/usage
    // (GF 567949 Claude Inline Usage Tracker + GF 570390 technique)
    //================================================================================
    // v2.6.3 bug: utilization was multiplied by 100 as if it were a 0-1 fraction,
    // so any real usage clamped to "100%" and idle showed "0%" — the bar could
    // literally never display anything in between. claude.ai reports utilization
    // ALREADY as a 0-100 percentage; both reference scripts clamp directly.
    // v2.6.6: the usage page now renders from a self-describing limits[] array —
    // kind:'session' is the 5-hour bar, kind:'weekly_all' the weekly all-models
    // bar, plus per-model weekly rows carrying scope.model.display_name (skipped
    // for the compact chip). Plans on the new payload ship ONLY limits[], which
    // made the v2.6.4 parser (flat/rate_limits only) read "n/a". Three payload
    // shapes are handled, in order of preference:
    //   flat:    { five_hour:{utilization,resets_at}, seven_day:{...} }  (float-precise)
    //   limits[]:{ limits:[{kind|group, percent, resets_at, scope?}] }
    //   legacy:  { rate_limits:[{window_duration|type, used_percentage|utilization,
    //             resets_at}] }
    const ClaudeQuotaBar = {
        timer: null,
        barEl: null,
        fillEl: null,
        textEl: null,
        onVisible: null,
        lastTickAt: 0,

        // Pure parser (unit-tested): -> { five:{pct,resets}|null, seven:{...}|null } | null
        // Flat blocks first (float precision), limits[] fills any gaps, legacy
        // rate_limits[] last. Percentages are already 0-100; weekly overage can
        // exceed 100 and is clamped at display time.
        parseUsage(data) {
            if (!data || typeof data !== 'object') return null;
            const out = { five: null, seven: null };
            const num = (v) => (typeof v === 'number' && Number.isFinite(v)) ? v : null;
            if (data.five_hour && typeof data.five_hour === 'object') {
                const p = num(data.five_hour.utilization ?? data.five_hour.percent);
                if (p !== null) out.five = { pct: p, resets: data.five_hour.resets_at || data.five_hour.expires_at || null };
            }
            if (data.seven_day && typeof data.seven_day === 'object') {
                const p = num(data.seven_day.utilization ?? data.seven_day.percent);
                if (p !== null) out.seven = { pct: p, resets: data.seven_day.resets_at || data.seven_day.expires_at || null };
            }
            if (Array.isArray(data.limits)) {
                for (const item of data.limits) {
                    if (!item || typeof item !== 'object') continue;
                    const kind = String(item.kind || item.group || '').toLowerCase();
                    const p = num(item.percent ?? item.utilization);
                    if (p === null) continue;
                    const resets = item.resets_at || item.reset_at || null;
                    if (!out.five && /(session|five.?hour|5h)/.test(kind)) out.five = { pct: p, resets };
                    else if (!out.seven && /(weekly|seven.?day|week)/.test(kind)) out.seven = { pct: p, resets };
                    // per-model weekly rows (scope.model.display_name) are skipped
                    // for the compact chip — the weekly_all row covers the plan bar
                }
            }
            if (Array.isArray(data.rate_limits)) {
                for (const item of data.rate_limits) {
                    if (!item || typeof item !== 'object') continue;
                    const w = String(item.window_duration || item.type || item.limit_type || '').toLowerCase();
                    const p = num(item.used_percentage ?? item.utilization ?? item.percent);
                    if (p === null) continue;
                    const resets = item.resets_at || item.reset_at || null;
                    if (!out.five && /(5h|five.?hour|session)/.test(w)) out.five = { pct: p, resets };
                    else if (!out.seven && /(7d|seven.?day|week)/.test(w)) out.seven = { pct: p, resets };
                }
            }
            return (out.five || out.seven) ? out : null;
        },

        async fetchUsage() {
            try {
                const org = await ClaudeApi.ensureOrg();
                const data = await apiFetch(`/api/organizations/${org}/usage`, { accept: 'application/json' });
                return this.parseUsage(data);
            } catch (e) { return null; }
        },

        // utilization is ALREADY a percentage (0-100) — clamp only, never scale.
        pct(x) { return Math.max(0, Math.min(100, Math.round(x || 0))); },

        resetIn(iso) {
            if (!iso) return '';
            const ms = new Date(iso).getTime() - Date.now();
            if (!Number.isFinite(ms) || ms <= 0) return '';
            const mins = Math.max(1, Math.round(ms / 60000));
            if (mins < 60) return `${mins}m left`;
            return `${Math.floor(mins / 60)}h${String(mins % 60).padStart(2, '0')} left`;
        },

        async tick(force = false) {
            if (!this.barEl || typeof document === 'undefined') return;
            // throttle focus-triggered refreshes to one per minute
            if (!force && Date.now() - this.lastTickAt < 60000) return;
            this.lastTickAt = Date.now();
            const u = await this.fetchUsage();
            if (!this.textEl) return;
            if (!u) {
                // v2.6.7: old chats with no fresh usage fetch this session (fetch
                // failed, org unresolvable, or an unknown payload shape) must not
                // blank the bar to n/a: fall back to the last known-good reading,
                // kept for 6h — longer than the 5-hour window it describes.
                const c = this.cacheGet();
                if (c && Date.now() - c.t < 6 * 60 * 60 * 1000) {
                    this.render(c.u, `cached ${this.ageStr(c.t)}`);
                } else {
                    this.textEl.textContent = 'Claude usage n/a';
                    this.fillEl.style.width = '0%';
                    this.barEl.style.background = '#5f6368';
                }
                return;
            }
            this.cacheSet(u);
            this.render(u);
        },

        // Pure render (unit-tested via exports): percentages are already 0-100.
        render(u, suffix) {
            const f = this.pct(u.five ? u.five.pct : 0);
            const w = this.pct(u.seven ? u.seven.pct : 0);
            const fin = (u.five === null) ? '' : this.resetIn(u.five.resets);
            const fTxt = (u.five === null) ? 'n/a' : (f + '%' + (fin ? ' (' + fin + ')' : ''));
            const wTxt = (u.seven === null) ? 'n/a' : (w + '%');
            this.textEl.textContent = `Claude · 5h ${fTxt} · week ${wTxt}` + (suffix ? ` · ${suffix}` : '');
            this.fillEl.style.width = `${f}%`;
            this.barEl.style.background = (f > 80 || w > 80) ? '#b3261e' : (f > 50 || w > 50) ? '#e8710a' : '#1f883d';
        },

        ageStr(t) {
            const mins = Math.max(1, Math.round((Date.now() - t) / 60000));
            return mins < 60 ? `${mins}m ago` : `${Math.floor(mins / 60)}h${String(mins % 60).padStart(2, '0')} ago`;
        },

        CACHE_KEY: 'powerllm_claude_usage_v1',
        cacheGet() {
            try {
                const raw = (typeof GM_getValue === 'function') ? GM_getValue(this.CACHE_KEY, null) : null;
                const j = raw ? JSON.parse(raw) : null;
                return (j && j.u && j.t && Number.isFinite(j.t)) ? j : null;
            } catch (e) { return null; }
        },
        cacheSet(u) {
            try {
                if (typeof GM_setValue === 'function') GM_setValue(this.CACHE_KEY, JSON.stringify({ u, t: Date.now() }));
            } catch (e) {}
        },

        start() {
            if (PLATFORM.id !== 'claude') { log('Quota bar: Claude only (other platforms later).', 'info'); return; }
            if (this.barEl) return;
            // compact chip top-center: fill = 5-hour window, text = both windows
            this.barEl = document.createElement('div');
            this.barEl.id = 'powerllm-quota-bar';
            this.barEl.style.cssText = 'position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:2147483646;color:#fff;font:10px/1 monospace;padding:3px 10px 4px;border-radius:0 0 7px 7px;background:#1f883d;box-shadow:0 1px 4px rgba(0,0,0,.3);cursor:default;overflow:hidden;white-space:nowrap;';
            this.fillEl = document.createElement('div');
            this.fillEl.style.cssText = 'position:absolute;left:0;top:0;bottom:0;width:0;background:rgba(255,255,255,.22);pointer-events:none;transition:width .4s;';
            this.textEl = document.createElement('span');
            this.textEl.style.cssText = 'position:relative;';
            this.textEl.textContent = 'Claude usage…';
            this.barEl.appendChild(this.fillEl);
            this.barEl.appendChild(this.textEl);
            document.body.appendChild(this.barEl);
            this.lastTickAt = 0;
            this.tick(true);
            this.timer = setInterval(() => this.tick(true), 120000); // 2 min refresh
            this.onVisible = () => { if (!document.hidden) this.tick(false); };
            document.addEventListener('visibilitychange', this.onVisible);
        },

        stop() {
            if (this.timer) clearInterval(this.timer);
            if (this.onVisible) document.removeEventListener('visibilitychange', this.onVisible);
            if (this.barEl) { this.barEl.remove(); this.barEl = null; this.fillEl = null; this.textEl = null; }
        }
    };

    //================================================================================
    // v2.6.4 DEEPSEEK REAL TOKEN USAGE — /api/v0/chat/history_messages
    // (DeepSeek Enhance GF 592029 + webchat-harness technique)
    //================================================================================
    // v2.6.3 bugs, all fixed against the documented 2026-11 wire format:
    //   (a) no chat_session_id on the call -> wrong/empty chat;
    //   (b) no Authorization: Bearer <localStorage.userToken> -> 401;
    //   (c) wrong response path (data.data.messages; real shape is
    //       data.data.biz_data.chat_messages);
    //   (d) accumulated_token_usage read as {prompt_tokens, completion_tokens} —
    //       it is a NUMBER: the running token total of the whole chat;
    //   (e) percent divided by a made-up 10k tier instead of the model's real
    //       context limit (from model_configs, localStorage or client settings).
    const DeepSeekUsage = {
        timer: null,
        hudEl: null,
        lastUsage: null,
        lastSessionId: null,
        ctxLimit: null,
        onVisible: null,

        // Pure parser (unit-tested): history_messages payload -> token count.
        // accumulated_token_usage is a plain number on the newest message (running
        // total for the whole chat). Object shapes ({total_tokens},
        // {input_tokens,output_tokens}, {prompt_tokens,completion_tokens}) are
        // normalized defensively for older API revisions.
        parseUsage(data) {
            const biz = data && data.data && data.data.biz_data;
            const msgs = (biz && biz.chat_messages) || (data && data.data && data.data.messages) || [];
            const cur = biz && biz.chat_session && biz.chat_session.current_message_id;
            const isNum = (v) => (typeof v === 'number' && Number.isFinite(v) && v > 0);
            const norm = (u) => {
                if (isNum(u)) return u;
                if (u && typeof u === 'object') {
                    if (isNum(u.total_tokens)) return u.total_tokens;
                    if (isNum(u.input_tokens) && isNum(u.output_tokens)) return u.input_tokens + u.output_tokens;
                    if (isNum(u.prompt_tokens) && isNum(u.completion_tokens)) return u.prompt_tokens + u.completion_tokens;
                }
                return null;
            };
            // The message the chat currently ends on wins (webchat-harness rule);
            // otherwise the last message that carries a total.
            if (cur) {
                const m = msgs.find((x) => x && x.message_id === cur);
                const v = m ? norm(m.accumulated_token_usage) : null;
                if (v !== null) return v;
            }
            for (let i = msgs.length - 1; i >= 0; i--) {
                const v = norm(msgs[i] ? msgs[i].accumulated_token_usage : null);
                if (v !== null) return v;
            }
            return null;
        },

        // Pure parser (unit-tested): model context limit from either
        // /api/v0/client/settings?scope=model (data.biz_data.settings.model_configs.value)
        // or the localStorage copy (__ds_remote_feature_store_model entries).
        // Uses the default enabled model's min(token_limit, token_limit_with_thinking).
        parseContextLimit(payload) {
            const biz = payload && payload.data && payload.data.biz_data;
            const value = (biz && biz.settings && biz.settings.model_configs && biz.settings.model_configs.value)
                || (payload && payload.entries && payload.entries.model_configs && payload.entries.model_configs.value);
            if (!Array.isArray(value)) return null;
            const isCount = (v) => (typeof v === 'number' && Number.isFinite(v) && v > 0);
            const model = value.find((c) => c && c.enabled && c.is_default) || value.find((c) => c && c.enabled);
            const feature = model && model.file_feature;
            if (!feature) return null;
            const limits = [feature.token_limit, feature.token_limit_with_thinking].filter(isCount);
            return limits.length ? Math.min(...limits) : null;
        },

        storedContextLimit() {
            try {
                const raw = localStorage.getItem('__ds_remote_feature_store_model');
                if (!raw) return null;
                return this.parseContextLimit(JSON.parse(raw));
            } catch (e) { return null; }
        },

        async contextLimit() {
            if (this.ctxLimit) return this.ctxLimit;
            this.ctxLimit = this.storedContextLimit();
            if (!this.ctxLimit) {
                try {
                    const token = DeepSeekApi.token();
                    const data = await apiFetch('/api/v0/client/settings?scope=model', {
                        accept: 'application/json',
                        headers: {
                            ...(token ? { Authorization: `Bearer ${token}` } : {}),
                            'x-client-platform': 'web'
                        }
                    });
                    this.ctxLimit = this.parseContextLimit(data);
                } catch (e) {}
            }
            if (!this.ctxLimit) this.ctxLimit = 65536; // deepseek-chat web tier fallback
            return this.ctxLimit;
        },

        async fetchUsage() {
            try {
                const id = DeepSeekApi.conversationId();
                if (!id) return null;
                const token = DeepSeekApi.token();
                const data = await apiFetch(`/api/v0/chat/history_messages?chat_session_id=${id}`, {
                    accept: 'application/json',
                    headers: {
                        ...(token ? { Authorization: `Bearer ${token}` } : {}),
                        'x-client-platform': 'web'
                    }
                });
                return this.parseUsage(data);
            } catch (e) { return null; }
        },

        async tick() {
            if (!this.hudEl) return;
            const id = DeepSeekApi.conversationId();
            if (!id) { this.hudEl.textContent = 'DeepSeek ctx — open a chat'; this.hudEl.style.background = '#5f6368'; return; }
            if (id !== this.lastSessionId) { this.lastSessionId = id; this.lastUsage = null; }
            const total = await this.fetchUsage();
            if (total === null) {
                // keep the last known reading when a fetch hiccups; only a first miss shows n/a
                if (this.lastUsage === null) {
                    this.hudEl.textContent = 'DeepSeek ctx n/a';
                    this.hudEl.style.background = '#5f6368';
                }
                return;
            }
            this.lastUsage = total;
            const limit = await this.contextLimit();
            const pctv = Math.min(100, Math.round((total / limit) * 100));
            const lim = limit >= 1024 ? `${Math.round(limit / 1024)}k` : `${limit}`;
            this.hudEl.textContent = `ctx ${total.toLocaleString()} tok · ${pctv}% of ${lim}`;
            this.hudEl.style.background = pctv > 80 ? '#b3261e' : pctv > 50 ? '#e8710a' : '#1f883d';
        },

        start() {
            if (PLATFORM.id !== 'deepseek') { log('DeepSeek usage: DeepSeek only.', 'info'); return; }
            if (this.hudEl) return;
            this.hudEl = document.createElement('div');
            this.hudEl.id = 'powerllm-ds-usage';
            this.hudEl.style.cssText = 'position:fixed;bottom:0;right:0;z-index:2147483647;color:#fff;font:11px monospace;padding:2px 8px;border-radius:6px 0 0 0;';
            document.body.appendChild(this.hudEl);
            this.tick();
            this.timer = setInterval(() => this.tick(), 60000);
            this.onVisible = () => { if (!document.hidden) this.tick(); };
            document.addEventListener('visibilitychange', this.onVisible);
        },

        stop() {
            if (this.timer) clearInterval(this.timer);
            if (this.onVisible) document.removeEventListener('visibilitychange', this.onVisible);
            if (this.hudEl) { this.hudEl.remove(); this.hudEl = null; }
            this.lastUsage = null;
            this.lastSessionId = null;
            this.ctxLimit = null;
        }
    };


    //================================================================================
    // v2.8.0 MODULES (Site-Specific + Global Parity + DraftGuardV28 Overhaul)
    //================================================================================
    //================================================================================
    // PowerLLM v2.8.0 — Site-Specific + Global Parity Upgrade Pack
    // (100% local, zero external runtime dependencies, Trusted-Types safe)
    //================================================================================

    // ---- Per-Site Config Overrides & Keybinding Registry ----
    const PerSiteConfig = {
        KEY: 'powerllm_site_overrides_v28',
        loadAll() {
            try {
                const raw = typeof GM_getValue === 'function' ? GM_getValue(this.KEY, '{}') : '{}';
                const parsed = JSON.parse(raw);
                return (parsed && typeof parsed === 'object') ? parsed : {};
            } catch (e) { return {}; }
        },
        siteKey() {
            return (typeof location !== 'undefined' && location.hostname)
                ? location.hostname.replace(/^www\./, '') : 'global';
        },
        get(k) {
            const all = this.loadAll();
            const site = all[this.siteKey()];
            if (site && Object.prototype.hasOwnProperty.call(site, k)) return site[k];
            return CONFIG[k];
        },
        set(k, val, perSiteOnly = false) {
            if (!perSiteOnly) { CONFIG[k] = val; saveSettings(); return; }
            const all = this.loadAll();
            const sk = this.siteKey();
            if (!all[sk]) all[sk] = {};
            all[sk][k] = val;
            try { if (typeof GM_setValue === 'function') GM_setValue(this.KEY, JSON.stringify(all)); } catch (e) {}
            CONFIG[k] = val;
        },
        clearSite() {
            const all = this.loadAll();
            delete all[this.siteKey()];
            try { if (typeof GM_setValue === 'function') GM_setValue(this.KEY, JSON.stringify(all)); } catch (e) {}
        },
        applyForCurrentSite() {
            const all = this.loadAll();
            const site = all[this.siteKey()];
            if (site && typeof site === 'object') Object.assign(CONFIG, site);
        }
    };
    PerSiteConfig.applyForCurrentSite();

    const Keybindings = {
        KEY: 'powerllm_keybindings_v28',
        defaults: {
            commandPalette: 'Ctrl+K',
            selectionMarkdown: 'Ctrl+Shift+C',
            outlineToggle: 'Alt+O',
            retryPicker: 'Alt+R',
            copyLastModel: 'Alt+Shift+C',
            collapseCode: 'Alt+C',
            tempChat: 'DoubleShift',
            exportMd: 'Alt+M',
            exportJson: 'Alt+J',
            branchExplorer: 'Alt+B',
            shortcutsGuide: 'Alt+/'
        },
        map() {
            try {
                const raw = typeof GM_getValue === 'function' ? GM_getValue(this.KEY, '{}') : '{}';
                return Object.assign({}, this.defaults, JSON.parse(raw || '{}'));
            } catch (e) { return Object.assign({}, this.defaults); }
        },
        set(action, combo) {
            const cur = this.map();
            cur[action] = combo;
            try { if (typeof GM_setValue === 'function') GM_setValue(this.KEY, JSON.stringify(cur)); } catch (e) {}
        },
        matches(e, combo) {
            if (!combo || combo === 'DoubleShift') return false;
            const parts = combo.split('+').map(p => p.trim().toLowerCase());
            const needCtrl = parts.includes('ctrl') || parts.includes('cmd');
            const needAlt = parts.includes('alt');
            const needShift = parts.includes('shift');
            const key = parts.find(p => !['ctrl', 'cmd', 'alt', 'shift'].includes(p));
            return (!!(e.ctrlKey || e.metaKey) === needCtrl) &&
                (!!e.altKey === needAlt) &&
                (!!e.shiftKey === needShift) &&
                (String(e.key || '').toLowerCase() === key);
        }
    };

    // ---- Helper: native React/Vue value setter ----
    function setNativeValue(el, value) {
        if (!el) return;
        const proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
        const desc = proto && Object.getOwnPropertyDescriptor(proto, 'value');
        if (desc && desc.set) desc.set.call(el, value);
        else el.value = value;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }

    // ---- Helper: safe toast wrapper ----
    function v28Toast(msg, type = 'info') {
        try { if (typeof showToast === 'function') showToast(msg, type); } catch (e) {}
    }

    // ---- Helper: pure-JS Web Audio chime (replaces silent WAV) ----
    function playNotificationTone() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(660, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.24);
            setTimeout(() => { try { ctx.close(); } catch (e) {} }, 400);
        } catch (e) {}
    }

    //================================================================================
    // 1. ROCK-SOLID DRAFT GUARD v2.8 (Fixes erratic restore, attachments, hijacking)
    //================================================================================
    const DraftGuardV28 = {
        MAX_AGE_MS: 14 * 24 * 60 * 60 * 1000,
        lastPath: '',
        saveTimer: null,
        pillEl: null,
        dismissedKeys: new Set(),
        activeComposer: null,

        // Site-specific primary composer selectors (first) + global smart fallback
        SITE_SELECTORS: {
            chatgpt: ['#prompt-textarea', 'form textarea', 'form [contenteditable="true"]'],
            claude: ['div[contenteditable="true"].ProseMirror', 'fieldset [contenteditable="true"]', '[data-testid="chat-input"]'],
            gemini: ['rich-textarea .ql-editor[contenteditable="true"]', 'rich-textarea [contenteditable="true"]', '.ql-editor'],
            aistudio: ['ms-prompt-input-wrapper textarea', 'textarea[aria-label*="Type" i]', 'footer textarea'],
            deepseek: ['textarea#chat-input', 'textarea[placeholder*="DeepSeek" i]', 'textarea'],
            qwen: ['textarea#chat-input', 'textarea[placeholder*="Qwen" i]', '[contenteditable="true"].editor'],
            zai: ['textarea#chat-input', 'textarea', '[contenteditable="true"]'],
            grok: ['textarea[aria-label*="Ask" i]', 'form textarea', '[contenteditable="true"]'],
            perplexity: ['textarea[placeholder*="Ask" i]', '#ask-input', '[contenteditable="true"]'],
            kimi: ['[contenteditable="true"][role="textbox"]', 'textarea'],
            poe: ['textarea[class*="GrowingTextArea"]', 'textarea'],
            mistral: ['textarea', '[contenteditable="true"].ProseMirror'],
            notebooklm: ['textarea.query-box-input', 'textarea']
        },

        storageKey() {
            const p = (typeof location !== 'undefined' && location.pathname) ? location.pathname : '/';
            return `powerllm_draft_v28::${PLATFORM.id}::${p}`;
        },

        isExcludedInput(el) {
            if (!el || !el.closest) return true;
            // Skip search boxes, modals, rename dialogs, inline edit forms, and PowerLLM's own UI
            if (el.closest('#powerllm-settings-host, .msg-picker, #powerllm-branch-overlay, #powerllm-cmd-overlay, #powerllm-prompt-overlay, [role="dialog"], [aria-modal="true"]')) return true;
            const role = (el.getAttribute('role') || '').toLowerCase();
            if (role === 'searchbox') return true;
            const type = (el.getAttribute('type') || '').toLowerCase();
            if (type === 'search' || type === 'password' || type === 'email') return true;
            const label = ((el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('placeholder') || '')).toLowerCase();
            if (/\b(search|filter|find|rename|title|api.?key|token|password|email)\b/.test(label)) return true;
            // Skip inline edit-message textareas inside existing turns
            if (el.closest('[data-message-author-role="user"], ms-chat-turn, .user-message')) return true;
            return false;
        },

        isPromptComposer(el) {
            if (!el || el.nodeType !== 1) return false;
            const isTA = el.tagName === 'TEXTAREA';
            const ceAttr = el.getAttribute && el.getAttribute('contenteditable');
            const isCE = el.isContentEditable === true || ceAttr === '' || ceAttr === 'true' || ceAttr === 'plaintext-only';
            if (!isTA && !isCE) return false;
            if (this.isExcludedInput(el)) return false;

            const specific = this.SITE_SELECTORS[PLATFORM.id] || [];
            for (const sel of specific) {
                try { if (el.matches(sel) || el.closest(sel) === el) return true; } catch (e) {}
            }
            // Global fallback: must be near the bottom of viewport or inside a form
            try {
                if (el.closest('form, footer, [class*="composer"], [class*="input-area"], [class*="chat-input"]')) return true;
                const r = el.getBoundingClientRect();
                if (r.width >= 200 && r.bottom >= window.innerHeight * 0.55) return true;
            } catch (e) {}
            return false;
        },

        // Extract clean USER-TYPED text only, stripping attachment pills / chips / zero-width chars
        extractCleanText(el) {
            if (!el) return '';
            if (el.tagName === 'TEXTAREA') {
                return String(el.value || '').replace(/[\u200B-\u200D\uFEFF]/g, '');
            }
            try {
                const clone = el.cloneNode(true);
                // Remove embedded attachment chips, file pills, remove buttons, icons & hidden labels
                clone.querySelectorAll(
                    'button, svg, img, figure, [contenteditable="false"], [data-testid*="attachment" i], [data-testid*="file" i], ' +
                    '[class*="attachment" i], [class*="file-chip" i], [class*="file-pill" i], [class*="chip" i], ' +
                    '[class*="mention" i], [class*="placeholder" i], .sr-only, [aria-hidden="true"]'
                ).forEach(n => n.remove());
                // Convert block breaks to newlines cleanly
                clone.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
                clone.querySelectorAll('p, div').forEach(blk => {
                    if (blk.nextSibling) blk.appendChild(document.createTextNode('\n'));
                });
                const raw = (clone.textContent || '').replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/\u00A0/g, ' ');
                // Trim trailing single empty line emitted by ProseMirror/Quill <p><br></p>
                return raw.replace(/\n{3,}/g, '\n\n').replace(/^\n+|\n+$/g, '');
            } catch (e) {
                return String(el.textContent || '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
            }
        },

        isEmpty(el) {
            return !this.extractCleanText(el).trim();
        },

        insertTextSafely(el, text) {
            if (!el || !text) return;
            if (el.tagName === 'TEXTAREA') {
                setNativeValue(el, text);
                try { el.focus(); el.setSelectionRange(text.length, text.length); } catch (e) {}
                return;
            }
            el.focus();
            try {
                const sel = window.getSelection();
                const range = document.createRange();
                range.selectNodeContents(el);
                sel.removeAllRanges();
                sel.addRange(range);
            } catch (e) {}
            let ok = false;
            try { ok = document.execCommand('insertText', false, text); } catch (e) {}
            if (!ok) {
                el.textContent = text;
                el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }));
            }
        },

        read() {
            try {
                const raw = localStorage.getItem(this.storageKey());
                if (!raw) return null;
                const d = JSON.parse(raw);
                if (!d || typeof d.text !== 'string' || !d.text.trim()) return null;
                if (!d.t || Date.now() - d.t > this.MAX_AGE_MS) { this.clear(); return null; }
                return d;
            } catch (e) { return null; }
        },

        write(text) {
            try {
                const cleaned = String(text || '').replace(/[\u200B-\u200D\uFEFF]/g, '');
                if (!cleaned.trim()) { this.clear(); return; }
                localStorage.setItem(this.storageKey(), JSON.stringify({
                    text: cleaned,
                    t: Date.now(),
                    path: location.pathname
                }));
            } catch (e) {}
        },

        clear() {
            try { localStorage.removeItem(this.storageKey()); } catch (e) {}
            this.hidePill();
        },

        hidePill() {
            if (this.pillEl) { this.pillEl.remove(); this.pillEl = null; }
        },

        showRestorePill(composer, draft) {
            this.hidePill();
            if (!composer || !draft || !draft.text.trim()) return;
            // NEVER offer restore if user has already started typing anything
            if (!this.isEmpty(composer)) return;
            const k = this.storageKey();
            if (this.dismissedKeys.has(k)) return;

            const pill = document.createElement('div');
            pill.id = 'powerllm-draft-pill';
            pill.style.cssText = 'position:fixed;z-index:2147483646;background:#202124;color:#e8eaed;border:1px solid #8ab4f8;border-radius:16px;padding:4px 10px;display:flex;align-items:center;gap:8px;font:12px/1.3 system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.45);';

            const preview = draft.text.replace(/\s+/g, ' ').trim().slice(0, 34);
            const lbl = document.createElement('span');
            lbl.textContent = `Draft (${draft.text.length}): "${preview}${draft.text.length > 34 ? '…' : ''}"`;
            lbl.style.cssText = 'max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#bdc1c6;';

            const restoreBtn = document.createElement('button');
            restoreBtn.type = 'button';
            restoreBtn.textContent = 'Restore';
            restoreBtn.style.cssText = 'background:#8ab4f8;color:#202124;border:none;border-radius:10px;padding:2px 9px;font-size:11px;font-weight:600;cursor:pointer;';
            restoreBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!this.isEmpty(composer)) { this.hidePill(); return; }
                this.insertTextSafely(composer, draft.text);
                this.dismissedKeys.add(k);
                this.hidePill();
                v28Toast(`Draft restored (${draft.text.length} chars).`, 'success');
            });

            const discardBtn = document.createElement('button');
            discardBtn.type = 'button';
            discardBtn.textContent = '✕';
            discardBtn.title = 'Discard saved draft';
            discardBtn.style.cssText = 'background:transparent;color:#9aa0a6;border:none;font-size:12px;cursor:pointer;padding:0 3px;';
            discardBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.clear();
                this.dismissedKeys.add(k);
            });

            pill.appendChild(lbl);
            pill.appendChild(restoreBtn);
            pill.appendChild(discardBtn);
            document.body.appendChild(pill);
            this.pillEl = pill;

            try {
                const r = composer.getBoundingClientRect();
                pill.style.left = `${Math.max(10, Math.min(window.innerWidth - 360, r.left))}px`;
                pill.style.top = `${Math.max(10, r.top - 36)}px`;
            } catch (e) {
                pill.style.bottom = '96px';
                pill.style.left = '50%';
                pill.style.transform = 'translateX(-50%)';
            }
        },

        onRouteChange() {
            const p = location.pathname;
            if (p === this.lastPath) return;
            // Cancel any pending save timer from the PREVIOUS chat so it never writes under the new URL!
            if (this.saveTimer) { clearTimeout(this.saveTimer); this.saveTimer = null; }
            this.lastPath = p;
            this.hidePill();
            this.activeComposer = null;
        },

        init() {
            if (typeof document === 'undefined' || !document.body) return;
            this.lastPath = location.pathname;

            // Cancel stale timers on SPA navigation
            setInterval(() => this.onRouteChange(), 400);

            document.addEventListener('input', (e) => {
                if (!CONFIG.DRAFT_GUARD) return;
                this.onRouteChange();
                const el = e.target;
                if (!this.isPromptComposer(el)) return;
                this.activeComposer = el;
                const savedPath = location.pathname;
                const text = this.extractCleanText(el);
                if (!text.trim()) {
                    if (this.saveTimer) { clearTimeout(this.saveTimer); this.saveTimer = null; }
                    this.clear();
                    return;
                }
                // User is actively typing -> hide any restore pill immediately!
                this.hidePill();
                this.dismissedKeys.add(this.storageKey());
                if (this.saveTimer) clearTimeout(this.saveTimer);
                this.saveTimer = setTimeout(() => {
                    if (location.pathname !== savedPath) return;
                    this.write(this.extractCleanText(el));
                }, 450);
            }, true);

            // Clear draft cleanly when the user submits via Enter (without Shift) or clicks a send button
            document.addEventListener('keydown', (e) => {
                if (!CONFIG.DRAFT_GUARD) return;
                if (e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.isComposing) {
                    const el = e.target;
                    if (!this.isPromptComposer(el)) return;
                    if (!CONFIG.ENTER_SEND && !(e.ctrlKey || e.metaKey)) return;
                    setTimeout(() => {
                        if (this.isEmpty(el)) this.clear();
                    }, 300);
                }
            }, true);

            document.addEventListener('click', (e) => {
                if (!CONFIG.DRAFT_GUARD) return;
                const btn = e.target && e.target.closest && e.target.closest('button[type="submit"], button[data-testid*="send" i], button[aria-label*="Send" i]');
                if (!btn) return;
                const comp = this.activeComposer;
                setTimeout(() => {
                    if (comp && this.isEmpty(comp)) this.clear();
                }, 400);
            }, true);

            // Focus into an EMPTY composer offers a non-intrusive pill (NEVER silently overwrites!)
            document.addEventListener('focusin', (e) => {
                if (!CONFIG.DRAFT_GUARD) return;
                this.onRouteChange();
                const el = e.target;
                if (!this.isPromptComposer(el)) return;
                this.activeComposer = el;
                if (!this.isEmpty(el)) { this.hidePill(); return; }
                const d = this.read();
                if (d) this.showRestorePill(el, d);
            }, true);
        }
    };

    //================================================================================
    // 2. DEFLATE ZIP WRITER (Native CompressionStream('deflate-raw') + STORE fallback)
    //================================================================================
    const DeflateZip = {
        async deflateRaw(bytes) {
            if (typeof CompressionStream === 'undefined') return null;
            try {
                const cs = new CompressionStream('deflate-raw');
                const writer = cs.writable.getWriter();
                writer.write(bytes);
                writer.close();
                const reader = cs.readable.getReader();
                const parts = [];
                let total = 0;
                while (true) {
                    const { value, done } = await reader.read();
                    if (done) break;
                    parts.push(value);
                    total += value.length;
                }
                const out = new Uint8Array(total);
                let off = 0;
                for (const p of parts) { out.set(p, off); off += p.length; }
                return out;
            } catch (e) { return null; }
        },

        async build(files) {
            if (!CONFIG.ZIP_DEFLATE || typeof CompressionStream === 'undefined') {
                return createZip(files);
            }
            const encoder = new TextEncoder();
            const chunks = [];
            const central = [];
            let offset = 0;
            const u16 = (v) => [v & 0xFF, (v >> 8) & 0xFF];
            const u32 = (v) => [v & 0xFF, (v >> 8) & 0xFF, (v >> 16) & 0xFF, (v >> 24) & 0xFF];

            for (const file of files) {
                const nameBytes = encoder.encode(file.name);
                const rawBytes = typeof file.data === 'string' ? encoder.encode(file.data) : file.data;
                const crc = crc32(rawBytes);
                let compBytes = null;
                let method = 0;
                // Only compress compressible files >= 128 bytes
                if (rawBytes.length >= 128 && !/\.(png|jpe?g|webp|gif|mp3|wav|mp4|webm|zip)$/i.test(file.name)) {
                    const deflated = await this.deflateRaw(rawBytes);
                    if (deflated && deflated.length < rawBytes.length) {
                        compBytes = deflated;
                        method = 8;
                    }
                }
                const payload = compBytes || rawBytes;
                const local = [
                    ...u32(0x04034b50), ...u16(20), ...u16(0), ...u16(method), ...u16(0), ...u16(0),
                    ...u32(crc), ...u32(payload.length), ...u32(rawBytes.length),
                    ...u16(nameBytes.length), ...u16(0)
                ];
                chunks.push(new Uint8Array(local), nameBytes, payload);
                central.push({ nameBytes, crc, method, compSize: payload.length, rawSize: rawBytes.length, offset });
                offset += local.length + nameBytes.length + payload.length;
            }

            const centralChunks = [];
            let centralSize = 0;
            for (const c of central) {
                const rec = [
                    ...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0), ...u16(c.method), ...u16(0), ...u16(0),
                    ...u32(c.crc), ...u32(c.compSize), ...u32(c.rawSize),
                    ...u16(c.nameBytes.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0),
                    ...u32(c.offset)
                ];
                centralChunks.push(new Uint8Array(rec), c.nameBytes);
                centralSize += rec.length + c.nameBytes.length;
            }
            const end = [
                ...u32(0x06054b50), ...u16(0), ...u16(0),
                ...u16(central.length), ...u16(central.length),
                ...u32(centralSize), ...u32(offset), ...u16(0)
            ];
            return new Blob([...chunks, ...centralChunks, new Uint8Array(end)], { type: 'application/zip' });
        }
    };

    //================================================================================
    // 3. PURE-JS OOXML (.DOCX) EXPORTER + RICH HTML CLIPBOARD COPY
    //================================================================================
    const DocxExporter = {
        xmlEsc(s) {
            return String(s == null ? '' : s)
                .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
        },
        p(text, opts = {}) {
            const rPr = [];
            if (opts.bold) rPr.push('<w:b/>');
            if (opts.italic) rPr.push('<w:i/>');
            if (opts.color) rPr.push(`<w:color w:val="${opts.color}"/>`);
            if (opts.size) rPr.push(`<w:sz w:val="${opts.size}"/><w:szCs w:val="${opts.size}"/>`);
            if (opts.mono) rPr.push('<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/>');
            const pPr = opts.heading ? `<w:pPr><w:pStyle w:val="Heading${opts.heading}"/></w:pPr>` : '';
            const rPrXml = rPr.length ? `<w:rPr>${rPr.join('')}</w:rPr>` : '';
            return `<w:p>${pPr}<w:r>${rPrXml}<w:t xml:space="preserve">${this.xmlEsc(text)}</w:t></w:r></w:p>`;
        },
        async buildBlob(conv, meta) {
            const body = [];
            body.push(this.p(conv.title || 'AI Conversation', { bold: true, size: 36, color: '1249A8', heading: 1 }));
            body.push(this.p(`${conv.platform || PLATFORM.label} · ${meta.list.length} messages · Exported ${new Date().toISOString().slice(0, 10)}`, { italic: true, size: 20, color: '5F6368' }));
            for (const msg of collateTurns(meta.list)) {
                const isUser = msg.role === 'user';
                if (isUser && !CONFIG.INCLUDE_USER) continue;
                if (!isUser && !CONFIG.INCLUDE_MODEL) continue;
                body.push(this.p(`${isUser ? 'User' : 'Assistant'}${CONFIG.TURN_NUMBERS ? ` [#${msg.index}]` : ''}`, { bold: true, size: 24, color: isUser ? '1A73E8' : '1E8E3E' }));
                if (CONFIG.INCLUDE_THINKING && msg.thinking) {
                    body.push(this.p('[Thinking]', { italic: true, size: 18, color: '5F6368' }));
                    msg.thinking.split('\n').forEach(line => body.push(this.p(line, { italic: true, size: 19, color: '5F6368' })));
                }
                const lines = String(msg.text || '').split('\n');
                let inCode = false;
                for (const line of lines) {
                    if (/^```/.test(line.trim())) { inCode = !inCode; continue; }
                    body.push(this.p(line, inCode ? { mono: true, size: 19, color: '202124' } : { size: 22 }));
                }
            }
            const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body.join('')}<w:sectPr/></w:body></w:document>`;
            const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;
            const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;
            const zipBlob = await DeflateZip.build([
                { name: '[Content_Types].xml', data: contentTypes },
                { name: '_rels/.rels', data: rels },
                { name: 'word/document.xml', data: docXml }
            ]);
            return new Blob([zipBlob], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
        },
        async exportCurrent() {
            const built = await enrichWithArtifacts(await captureCurrentConversation(true));
            if (built.error) { v28Toast(built.error, 'error'); return; }
            const meta = prepareMessageList(built.conv.messages);
            if (!meta.list.length) { v28Toast('No messages to export.', 'warn'); return; }
            const blob = await this.buildBlob(built.conv, meta);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = safeFilename(buildFilenameFromTemplate(built.conv), 'docx');
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            v28Toast(`Exported DOCX (${meta.list.length} messages).`, 'success');
        },
        async copyRichHTML() {
            const built = await enrichWithArtifacts(await captureCurrentConversation(true));
            if (built.error) { v28Toast(built.error, 'error'); return; }
            const meta = prepareMessageList(built.conv.messages);
            const html = generateHTML(built.conv, meta);
            const md = await generateMarkdown(built.conv, meta);
            try {
                if (typeof ClipboardItem !== 'undefined' && navigator.clipboard && navigator.clipboard.write) {
                    await navigator.clipboard.write([
                        new ClipboardItem({
                            'text/html': new Blob([html], { type: 'text/html' }),
                            'text/plain': new Blob([md], { type: 'text/plain' })
                        })
                    ]);
                    v28Toast('Copied Rich HTML + Markdown (paste into Word / Notion / Docs).', 'success');
                    return;
                }
            } catch (e) {}
            await copyTextToClipboard(md);
            v28Toast('Copied Markdown fallback.', 'info');
        }
    };

    //================================================================================
    // 4. SMART CHUNKING & CONTINUATION HANDOFF GENERATOR
    //================================================================================
    const ChunkAndHandoff = {
        splitByTokens(conv, maxTokens) {
            const limit = Math.max(500, Number(maxTokens) || 8000);
            const chunks = [];
            let cur = [];
            let curTok = 0;
            for (const m of conv.messages) {
                const t = estimateTokens((m.text || '') + '\n' + (m.thinking || ''));
                if (cur.length > 0 && curTok + t > limit) {
                    chunks.push({ messages: cur, tokens: curTok });
                    cur = [];
                    curTok = 0;
                }
                cur.push(m);
                curTok += t;
            }
            if (cur.length > 0) chunks.push({ messages: cur, tokens: curTok });
            return chunks;
        },
        buildHandoffPrompt(conv, maxTokens = 4000) {
            const lines = [];
            lines.push(`# Continuation Context — ${conv.title || 'Previous Chat'}`);
            lines.push(`> Platform: ${conv.platform || PLATFORM.label} | Original messages: ${conv.messages.length} | Generated by PowerLLM v${SCRIPT_VERSION}`);
            lines.push('');
            lines.push('Please continue our previous conversation seamlessly from the transcript below. Do not summarize it back unless asked; acknowledge context briefly and wait for or answer the latest request.');
            lines.push('');
            // Take tail turns that fit within maxTokens
            const chosen = [];
            let used = 0;
            for (let i = conv.messages.length - 1; i >= 0; i--) {
                const m = conv.messages[i];
                const t = estimateTokens(m.text || '');
                if (chosen.length > 0 && used + t > maxTokens) break;
                chosen.unshift(m);
                used += t;
            }
            if (chosen.length < conv.messages.length) {
                lines.push(`*(Included latest ${chosen.length} of ${conv.messages.length} messages to fit ~${maxTokens} tokens.)*`);
                lines.push('');
            }
            for (const m of chosen) {
                lines.push(`**${m.role === 'user' ? 'User' : 'Assistant'}:**\n${m.text || ''}\n`);
            }
            return lines.join('\n');
        },
        async copyHandoff() {
            const built = await captureCurrentConversation(true);
            if (built.error) { v28Toast(built.error, 'error'); return; }
            const prompt = this.buildHandoffPrompt(built.conv, CONFIG.CHUNK_MAX_TOKENS > 0 ? CONFIG.CHUNK_MAX_TOKENS : 4000);
            await copyTextToClipboard(prompt);
            v28Toast(`Copied continuation handoff (~${estimateTokens(prompt)} tokens).`, 'success');
        },
        async exportChunkedZip(maxTokens = 8000) {
            const built = await captureCurrentConversation(true);
            if (built.error) { v28Toast(built.error, 'error'); return; }
            const chunks = this.splitByTokens(built.conv, maxTokens);
            const files = [];
            for (let i = 0; i < chunks.length; i++) {
                const sub = Object.assign({}, built.conv, { messages: chunks[i].messages });
                const meta = prepareMessageList(sub.messages);
                const md = await generateMarkdown(sub, meta);
                files.push({ name: `part_${String(i + 1).padStart(2, '0')}_of_${String(chunks.length).padStart(2, '0')}.md`, data: md });
            }
            const blob = await DeflateZip.build(files);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = safeFilename(`${built.conv.title || 'chat'}_${chunks.length}chunks`, 'zip');
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            v28Toast(`Exported ${chunks.length} chunked Markdown files as ZIP.`, 'success');
        }
    };

    //================================================================================
    // 5. INDEXEDDB VAULT + FILE SYSTEM ACCESS API AUTO-BACKUP
    //================================================================================
    const IndexedDBVault = {
        DB: 'powerllm_vault_v28',
        VER: 1,
        _db: null,
        open() {
            if (this._db) return Promise.resolve(this._db);
            return new Promise((resolve, reject) => {
                if (typeof indexedDB === 'undefined') { reject(new Error('IndexedDB unavailable')); return; }
                const req = indexedDB.open(this.DB, this.VER);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains('snapshots')) db.createObjectStore('snapshots', { keyPath: 'id' });
                    if (!db.objectStoreNames.contains('manifest')) db.createObjectStore('manifest', { keyPath: 'key' });
                    if (!db.objectStoreNames.contains('handles')) db.createObjectStore('handles', { keyPath: 'id' });
                };
                req.onsuccess = () => { this._db = req.result; resolve(this._db); };
                req.onerror = () => reject(req.error || new Error('IndexedDB open failed'));
            });
        },
        async put(store, obj) {
            const db = await this.open();
            return new Promise((resolve, reject) => {
                const tx = db.transaction(store, 'readwrite');
                tx.objectStore(store).put(obj);
                tx.oncomplete = () => resolve(true);
                tx.onerror = () => reject(tx.error);
            });
        },
        async getAll(store) {
            const db = await this.open();
            return new Promise((resolve, reject) => {
                const tx = db.transaction(store, 'readonly');
                const req = tx.objectStore(store).getAll();
                req.onsuccess = () => resolve(req.result || []);
                req.onerror = () => reject(req.error);
            });
        },
        async search(query, opts = {}) {
            const all = await this.getAll('snapshots');
            const q = String(query || '').trim();
            let re = null;
            if (q) {
                try { re = opts.regex ? new RegExp(q, 'i') : null; } catch (e) { re = null; }
            }
            const ql = q.toLowerCase();
            return all.filter(item => {
                if (opts.platform && item.platform !== opts.platform) return false;
                if (!q) return true;
                const hay = [
                    item.title || '',
                    item.platformLabel || '',
                    ...((item.conversation && item.conversation.messages) || []).map(m => (m.text || '') + ' ' + (m.thinking || ''))
                ].join('\n');
                return re ? re.test(hay) : hay.toLowerCase().includes(ql);
            }).sort((a, b) => String(b.capturedAt || '').localeCompare(String(a.capturedAt || '')));
        },
        async migrateLegacy() {
            try {
                const legacy = typeof loadArchive === 'function' ? loadArchive() : [];
                if (!legacy.length) return 0;
                for (const item of legacy) await this.put('snapshots', item);
                return legacy.length;
            } catch (e) { return 0; }
        }
    };

    const FSAutoBackup = {
        handle: null,
        timer: null,
        async pickFolder() {
            if (typeof window.showDirectoryPicker !== 'function') {
                v28Toast('File System Access API is only available in Chromium/Edge.', 'warn');
                return false;
            }
            try {
                this.handle = await window.showDirectoryPicker({ mode: 'readwrite' });
                await IndexedDBVault.put('handles', { id: 'backup_dir', handle: this.handle });
                v28Toast('Auto-backup folder connected!', 'success');
                return true;
            } catch (e) { return false; }
        },
        async saveCurrent() {
            if (!this.handle) {
                const ok = await this.pickFolder();
                if (!ok) return;
            }
            const built = await captureCurrentConversation(false);
            if (!built || built.error || !built.conv) return;
            const meta = prepareMessageList(built.conv.messages);
            if (!meta.list.length) return;
            const md = await generateMarkdown(built.conv, meta);
            const filename = safeFilename(`${PLATFORM.id}_${buildFilenameFromTemplate(built.conv)}`, 'md');
            try {
                const perm = await this.handle.requestPermission({ mode: 'readwrite' });
                if (perm !== 'granted') return;
                const fh = await this.handle.getFileHandle(filename, { create: true });
                const writable = await fh.createWritable();
                await writable.write(md);
                await writable.close();
                v28Toast(`Auto-saved ${filename} to folder.`, 'success');
            } catch (e) { v28Toast(`Auto-backup failed: ${e.message}`, 'warn'); }
        },
        start() {
            if (this.timer) return;
            const mins = Math.max(2, Number(CONFIG.FS_AUTO_BACKUP_MINS) || 10);
            this.timer = setInterval(() => this.saveCurrent(), mins * 60 * 1000);
        },
        stop() { if (this.timer) { clearInterval(this.timer); this.timer = null; } }
    };

    //================================================================================
    // 6. OFFICIAL CONVERSATIONS.JSON IMPORTER & BULK BACKUP
    //================================================================================
    const OfficialImporter = {
        openPicker() {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json,application/json';
            input.addEventListener('change', async () => {
                const file = input.files && input.files[0];
                if (!file) return;
                try {
                    const data = JSON.parse(await file.text());
                    const arr = Array.isArray(data) ? data : [data];
                    const files = [];
                    for (let i = 0; i < arr.length; i++) {
                        const raw = arr[i];
                        let conv = null;
                        if (raw && raw.mapping) conv = ChatGPTApi.normalize(raw);
                        else if (raw && Array.isArray(raw.chat_messages)) conv = ClaudeApi.normalize(raw);
                        if (!conv || !conv.messages.length) continue;
                        const meta = prepareMessageList(conv.messages);
                        const content = await generateMarkdown(conv, meta);
                        files.push({ name: `${String(i + 1).padStart(4, '0')}_${safeFilename(conv.title || 'chat', 'md')}`, data: content });
                    }
                    if (!files.length) { v28Toast('No recognized ChatGPT/Claude conversations found.', 'warn'); return; }
                    const blob = await DeflateZip.build(files);
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = safeFilename(`PowerLLM_Imported_${files.length}_chats`, 'zip');
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    setTimeout(() => URL.revokeObjectURL(url), 30000);
                    v28Toast(`Imported & converted ${files.length} conversation(s) to Markdown ZIP.`, 'success');
                } catch (e) { v28Toast(`Import failed: ${e.message}`, 'error'); }
            });
            input.click();
        }
    };

    // Bulk Backup: site-specific API listing + global Vault/active batch fallback
    const BulkBackup = {
        aborted: false,
        async listSiteChats() {
            if (PLATFORM.id === 'chatgpt') {
                await ChatGPTApi.ensureAuth();
                const d = await apiFetch('/backend-api/conversations?offset=0&limit=100&order=updated', { headers: ChatGPTApi.headers() });
                return (d && d.items || []).map(x => ({ id: x.id, title: x.title || x.id, updated: x.update_time || '' }));
            }
            if (PLATFORM.id === 'claude') {
                const org = await ClaudeApi.ensureOrg();
                const list = await apiFetch(`/api/organizations/${org}/chat_conversations`);
                return (Array.isArray(list) ? list : []).map(x => ({ id: x.uuid, title: x.name || x.uuid, updated: x.updated_at || '' }));
            }
            if (PLATFORM.id === 'deepseek') {
                const token = DeepSeekApi.token();
                const d = await apiFetch('/api/v0/chat_session/fetch_page?count=100', { headers: token ? { Authorization: `Bearer ${token}` } : {} });
                const list = (d && d.data && d.data.biz_data && d.data.biz_data.chat_sessions) || [];
                return list.map(x => ({ id: x.id, title: x.title || x.id, updated: x.updated_at || '' }));
            }
            if (PLATFORM.id === 'zai') {
                // v2.9: account-wide listing via GET /api/v1/chats/ (endpoint
                // documented by zai-chat-exporter, MIT). Summaries carry a
                // unix-seconds updated_at that feeds the incremental manifest.
                const list = await ZaiApi.listAllChats();
                return (Array.isArray(list) ? list : []).map(x => ({ id: x.id, title: x.title || x.id, updated: x.updated_at || '' }));
            }
            return [];
        },
        async runIncremental() {
            this.aborted = false;
            v28Toast('Bulk backup: scanning conversations…', 'info');
            const items = await this.listSiteChats().catch(() => []);
            if (!items.length) {
                // Global fallback: export IndexedDB Vault + legacy archive
                await IndexedDBVault.migrateLegacy();
                const snaps = await IndexedDBVault.getAll('snapshots');
                if (!snaps.length) { v28Toast('No API list for this site and Vault is empty.', 'warn'); return; }
                const files = snaps.map((s, i) => ({
                    name: `${String(i + 1).padStart(4, '0')}_${safeFilename(s.title || 'chat', 'json')}`,
                    data: JSON.stringify(s.conversation || s, null, 2)
                }));
                const blob = await DeflateZip.build(files);
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = safeFilename(`PowerLLM_GlobalBackup_${snaps.length}`, 'zip');
                document.body.appendChild(a); a.click(); a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 30000);
                v28Toast(`Global Vault backup: ${snaps.length} snapshots.`, 'success');
                return;
            }
            const manifestRows = await IndexedDBVault.getAll('manifest');
            const manifest = new Map(manifestRows.map(r => [r.key, r]));
            const files = [];
            let skipped = 0;
            for (let i = 0; i < items.length; i++) {
                if (this.aborted) break;
                const it = items[i];
                const mk = `${PLATFORM.id}:${it.id}`;
                if (manifest.get(mk) && String(manifest.get(mk).updated) === String(it.updated) && it.updated) {
                    skipped++; continue;
                }
                try {
                    let conv = null;
                    if (PLATFORM.id === 'chatgpt') conv = ChatGPTApi.normalize(await ChatGPTApi.getConversation(it.id));
                    else if (PLATFORM.id === 'claude') conv = ClaudeApi.normalize(await ClaudeApi.getTree(it.id));
                    else if (PLATFORM.id === 'zai') {
                        // v2.9: export via the API chain — background chats have no DOM.
                        const built = await ZaiApi.buildById(it.id, { title: it.title });
                        conv = (built && built.conv) ? built.conv : null;
                    }
                    if (conv && conv.messages.length) {
                        const meta = prepareMessageList(conv.messages);
                        files.push({ name: `${safeFilename(it.title, 'md')}`, data: await generateMarkdown(conv, meta) });
                        await IndexedDBVault.put('manifest', { key: mk, updated: it.updated, exportedAt: Date.now() });
                    }
                    await delay(600);
                } catch (e) {
                    if (/429/.test(String(e.message))) await delay(10000);
                }
            }
            if (!files.length) { v28Toast(`Everything up to date (${skipped} skipped).`, 'info'); return; }
            const blob = await DeflateZip.build(files);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url; a.download = safeFilename(`PowerLLM_${PLATFORM.id}_Backup_${files.length}`, 'zip');
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            v28Toast(`Backed up ${files.length} chat(s), skipped ${skipped} unchanged.`, 'success');
        }
    };

    //================================================================================
    // 7. DEEPSEEK SSE ANTI-RECALL + GLOBAL INTERRUPTED STREAM BUFFER
    //================================================================================
    const StreamResilience = {
        recalledKey: 'powerllm_recalled_v28',
        liveBuffer: '',
        liveRole: 'model',
        installed: false,
        saveRecalled(id, text, thinking) {
            try {
                const map = JSON.parse(localStorage.getItem(this.recalledKey) || '{}');
                map[id || ('ts_' + Date.now())] = { text, thinking: thinking || '', t: Date.now(), url: location.href };
                const keys = Object.keys(map);
                if (keys.length > 50) delete map[keys[0]];
                localStorage.setItem(this.recalledKey, JSON.stringify(map));
            } catch (e) {}
        },
        getRecalled() {
            try { return JSON.parse(localStorage.getItem(this.recalledKey) || '{}'); } catch (e) { return {}; }
        },
        install() {
            if (this.installed || typeof window.fetch !== 'function') return;
            this.installed = true;
            const prevFetch = window.fetch;
            window.fetch = async function(...args) {
                const res = await prevFetch.apply(this, args);
                try {
                    const ct = (res.headers && res.headers.get && res.headers.get('content-type')) || '';
                    if (/text\/event-stream/i.test(ct) && res.body && res.clone) {
                        if ((PLATFORM.id === 'deepseek' && CONFIG.SSE_ANTI_RECALL) || CONFIG.GLOBAL_STREAM_BUFFER) {
                            StreamResilience.tapSSE(res.clone());
                        }
                    }
                } catch (e) {}
                return res;
            };
        },
        async tapSSE(cloneRes) {
            try {
                const reader = cloneRes.body.getReader();
                const dec = new TextDecoder();
                let accText = '';
                let accThink = '';
                let recalled = false;
                while (true) {
                    const { value, done } = await reader.read();
                    if (done) break;
                    const chunk = dec.decode(value, { stream: true });
                    if (/CONTENT_FILTER|TEMPLATE_RESPONSE|content_filter|recalls?/i.test(chunk)) recalled = true;
                    for (const line of chunk.split('\n')) {
                        if (!line.startsWith('data:')) continue;
                        const payload = line.slice(5).trim();
                        if (!payload || payload === '[DONE]') continue;
                        try {
                            const j = JSON.parse(payload);
                            if (typeof j.v === 'string') accText += j.v;
                            else if (j.choices && j.choices[0] && j.choices[0].delta) {
                                const d = j.choices[0].delta;
                                if (d.content) accText += d.content;
                                if (d.reasoning_content) accThink += d.reasoning_content;
                            }
                            if (typeof j.completion === 'string') accText += j.completion;
                        } catch (e) {}
                    }
                    this.liveBuffer = accText;
                }
                if (recalled && (accText || accThink)) {
                    this.saveRecalled(location.pathname, accText, accThink);
                    v28Toast('Stream recall/filter detected — response rescued to Vault.', 'warn');
                }
            } catch (e) {
                if (this.liveBuffer && CONFIG.GLOBAL_STREAM_BUFFER) {
                    this.saveRecalled(location.pathname + '_interrupted', this.liveBuffer, '');
                }
            }
        }
    };

    //================================================================================
    // 8. ARTIFACT CODE-FILE EXTRACTOR + PASSIVE TTS / MEDIA CAPTURE
    //================================================================================
    const ArtifactBundle = {
        capturedAudio: [],
        EXT_MAP: { javascript: 'js', typescript: 'ts', python: 'py', bash: 'sh', shell: 'sh', json: 'json', html: 'html', css: 'css', sql: 'sql', rust: 'rs', go: 'go', java: 'java', cpp: 'cpp', c: 'c', jsx: 'jsx', tsx: 'tsx', svg: 'svg', yaml: 'yml', markdown: 'md' },
        extractCodeFiles(conv) {
            const files = [];
            let idx = 0;
            for (const m of conv.messages || []) {
                const re = /```([\w+-]*)\n([\s\S]*?)```/g;
                let match;
                while ((match = re.exec(m.text || '')) !== null) {
                    idx++;
                    const lang = (match[1] || 'txt').toLowerCase();
                    const ext = this.EXT_MAP[lang] || lang.replace(/[^a-z0-9]/g, '') || 'txt';
                    files.push({ name: `artifacts/snippet_${String(idx).padStart(3, '0')}.${ext}`, data: match[2] });
                }
            }
            return files;
        },
        replayArtifactUpdates(blocks) {
            // Reconstructs final Claude artifact state when update patches (old_str/new_str) appear
            const state = new Map();
            for (const b of blocks || []) {
                if (!b || b.type !== 'tool_use' || b.name !== 'artifacts') continue;
                const inp = b.input || {};
                const key = inp.id || inp.title || 'artifact';
                if (inp.command === 'create' && inp.content) state.set(key, inp.content);
                else if (inp.command === 'update' && inp.old_str && state.has(key)) {
                    state.set(key, state.get(key).replace(inp.old_str, inp.new_str || ''));
                }
            }
            return Array.from(state.entries()).map(([k, v]) => ({ key: k, content: v }));
        },
        async downloadAllPageMedia() {
            const urls = new Set();
            document.querySelectorAll('img[src], video source[src], video[src], audio source[src], audio[src]').forEach(el => {
                const src = el.currentSrc || el.src || el.getAttribute('src') || '';
                if (!src || /favicon|avatar|icon|logo|spinner/i.test(src)) return;
                if (el.tagName === 'IMG' && (el.naturalWidth > 0 && el.naturalWidth < 120)) return;
                urls.add(src);
            });
            if (!urls.size) { v28Toast('No downloadable media found on page.', 'warn'); return; }
            const files = [];
            let i = 0;
            for (const u of urls) {
                i++;
                try {
                    const dataUrl = u.startsWith('data:') ? u : await imageToDataUrl(u);
                    if (!dataUrl) continue;
                    const parts = dataUrl.split(',');
                    const m = parts[0].match(/\/([a-z0-9+.-]+);/i);
                    const ext = m ? m[1].replace('jpeg', 'jpg').replace('svg+xml', 'svg') : 'bin';
                    const bytes = Uint8Array.from(atob(parts[1]), c => c.charCodeAt(0));
                    files.push({ name: `media_${String(i).padStart(3, '0')}.${ext}`, data: bytes });
                } catch (e) {}
            }
            if (!files.length) { v28Toast('Could not fetch media blobs (CORS).', 'warn'); return; }
            const blob = await DeflateZip.build(files);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url; a.download = safeFilename(`PowerLLM_Media_${files.length}`, 'zip');
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            v28Toast(`Downloaded ${files.length} media file(s) as ZIP.`, 'success');
        }
    };

    //================================================================================
    // 9. PRE-SEND PII / API-KEY REDACTOR (Greenfield Privacy Module)
    //================================================================================
    const PIIRedactor = {
        PATTERNS: [
            { name: 'API_KEY', re: /\b(?:sk-(?:proj-)?[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{30,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16})\b/g },
            { name: 'JWT', re: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g },
            { name: 'EMAIL', re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g }
        ],
        vault: new Map(),
        scan(text) {
            const hits = [];
            for (const p of this.PATTERNS) {
                p.re.lastIndex = 0;
                const m = String(text || '').match(p.re);
                if (m) hits.push({ name: p.name, count: m.length });
            }
            return hits;
        },
        redact(text) {
            let out = String(text || '');
            let count = 0;
            for (const p of this.PATTERNS) {
                out = out.replace(p.re, (match) => {
                    count++;
                    const token = `[REDACTED_${p.name}_${count}]`;
                    this.vault.set(token, match);
                    return token;
                });
            }
            return { text: out, count };
        },
        init() {
            document.addEventListener('keydown', (e) => {
                if (!CONFIG.PII_REDACT_WARN) return;
                if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
                const el = e.target;
                if (!DraftGuardV28.isPromptComposer(el)) return;
                const txt = DraftGuardV28.extractCleanText(el);
                const hits = this.scan(txt);
                if (!hits.length) return;
                const summary = hits.map(h => `${h.name}(${h.count})`).join(', ');
                if (confirm(`PowerLLM Privacy: detected ${summary}.\nOK = redact before sending · Cancel = send as-is`)) {
                    e.preventDefault(); e.stopPropagation();
                    const res = this.redact(txt);
                    DraftGuardV28.insertTextSafely(el, res.text);
                    v28Toast(`Redacted ${res.count} sensitive value(s).`, 'success');
                }
            }, true);
        }
    };

    //================================================================================
    // 10. LIVE Q&A OUTLINE / TOC DRAWER + BOOKMARKS + READING PROGRESS
    //================================================================================
    const LiveOutline = {
        panel: null,
        bookmarks: new Set(),
        toggle() {
            if (this.panel) { this.panel.remove(); this.panel = null; return; }
            this.render();
        },
        render() {
            if (this.panel) this.panel.remove();
            const panel = document.createElement('div');
            panel.id = 'powerllm-outline';
            panel.style.cssText = 'position:fixed;top:64px;right:14px;width:270px;max-height:74vh;background:#202124;color:#e8eaed;border:1px solid #5f6368;border-radius:10px;z-index:2147483645;display:flex;flex-direction:column;font:12px/1.4 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.5);overflow:hidden;';
            const hdr = document.createElement('div');
            hdr.style.cssText = 'display:flex;align-items:center;padding:8px 10px;border-bottom:1px solid #5f6368;gap:6px;';
            hdr.innerHTML = '<strong style="flex:1;">Outline</strong>';
            const closeBtn = document.createElement('button');
            closeBtn.textContent = '✕';
            closeBtn.style.cssText = 'background:none;border:none;color:#9aa0a6;cursor:pointer;';
            closeBtn.onclick = () => this.toggle();
            hdr.appendChild(closeBtn);
            const search = document.createElement('input');
            search.placeholder = 'Filter prompts & headings…';
            search.style.cssText = 'margin:6px 8px;padding:4px 8px;background:#101012;border:1px solid #5f6368;border-radius:6px;color:#e8eaed;font-size:11px;';
            const list = document.createElement('div');
            list.style.cssText = 'overflow-y:auto;flex:1;padding:4px 0;';
            const fill = (q = '') => {
                list.textContent = '';
                const ql = q.toLowerCase();
                const turns = (typeof GenericTurbo !== 'undefined' && GenericTurbo.getMessages) ? GenericTurbo.getMessages() : [];
                let count = 0;
                turns.forEach((el, idx) => {
                    const txt = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
                    if (!txt) return;
                    if (ql && !txt.toLowerCase().includes(ql)) return;
                    count++;
                    const row = document.createElement('div');
                    row.style.cssText = 'padding:5px 10px;cursor:pointer;display:flex;align-items:center;gap:6px;border-left:2px solid transparent;';
                    const star = document.createElement('span');
                    const key = `${location.pathname}#${idx}`;
                    star.textContent = this.bookmarks.has(key) ? '★' : '☆';
                    star.style.cssText = 'color:#fbbc04;flex-shrink:0;';
                    star.onclick = (ev) => { ev.stopPropagation(); this.bookmarks.has(key) ? this.bookmarks.delete(key) : this.bookmarks.add(key); fill(search.value); };
                    const lbl = document.createElement('span');
                    lbl.textContent = `${idx + 1}. ${txt.slice(0, 62)}${txt.length > 62 ? '…' : ''}`;
                    lbl.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;';
                    row.appendChild(star);
                    row.appendChild(lbl);
                    row.onclick = () => { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
                    list.appendChild(row);
                });
                if (!count) {
                    const e = document.createElement('div');
                    e.textContent = 'No turns matched.';
                    e.style.cssText = 'padding:12px;color:#9aa0a6;font-style:italic;text-align:center;';
                    list.appendChild(e);
                }
            };
            search.addEventListener('input', debounce(() => fill(search.value), 150));
            panel.appendChild(hdr);
            panel.appendChild(search);
            panel.appendChild(list);
            document.body.appendChild(panel);
            this.panel = panel;
            fill('');
        }
    };

    //================================================================================
    // 11. COMMAND PALETTE (Ctrl+K) — Unified Actions + Full-Text Vault Search
    //================================================================================
    const CommandPalette = {
        overlay: null,
        actions() {
            return [
                { label: 'Export current chat (configured format)', run: () => exportCurrentConversation() },
                { label: 'Export DOCX (Word)', run: () => DocxExporter.exportCurrent() },
                { label: 'Copy Rich HTML + Markdown (Notion/Docs)', run: () => DocxExporter.copyRichHTML() },
                { label: 'Copy Continuation Handoff Prompt', run: () => ChunkAndHandoff.copyHandoff() },
                { label: 'Export Chunked Markdown ZIP (8k tokens/file)', run: () => ChunkAndHandoff.exportChunkedZip(8000) },
                { label: 'Import official conversations.json (ChatGPT/Claude)', run: () => OfficialImporter.openPicker() },
                { label: 'Run Bulk / Incremental Account Backup', run: () => BulkBackup.runIncremental() },
                { label: 'Save to local folder (File System Access API)', run: () => FSAutoBackup.saveCurrent() },
                { label: 'Toggle Live Q&A Outline Drawer (Alt+O)', run: () => LiveOutline.toggle() },
                { label: 'Open Branch Explorer (Alt+B)', run: () => openBranchExplorer() },
                { label: 'Open Prompt Studio (Templates, /slash, Queue)', run: () => PromptStudio.open() },
                { label: 'Download All Page Media (ZIP)', run: () => ArtifactBundle.downloadAllPageMedia() },
                { label: 'Toggle OLED Pure-Black Theme', run: () => ThemesAndFixes.toggleOLED() },
                { label: 'Toggle RTL / Arabic Auto-Fix', run: () => RTLTypography.toggle() },
                { label: 'Toggle Temporary / Incognito Chat', run: () => TempChat.toggle() },
                { label: 'Open Settings Panel', run: () => SettingsPanel.toggle(document.getElementById('powerllm-fab')) }
            ];
        },
        toggle() {
            if (this.overlay) { this.overlay.remove(); this.overlay = null; return; }
            const ov = document.createElement('div');
            ov.id = 'powerllm-cmd-overlay';
            ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483647;display:flex;align-items:flex-start;justify-content:center;padding-top:12vh;';
            const box = document.createElement('div');
            box.style.cssText = 'width:min(560px,92vw);background:#202124;border:1px solid #5f6368;border-radius:10px;overflow:hidden;font:13px/1.4 system-ui,sans-serif;color:#e8eaed;box-shadow:0 12px 36px rgba(0,0,0,.6);';
            const input = document.createElement('input');
            input.placeholder = 'Type a command or search Vault snapshots… (Esc to close)';
            input.style.cssText = 'width:100%;box-sizing:border-box;padding:12px 14px;background:#101012;border:none;border-bottom:1px solid #5f6368;color:#e8eaed;font-size:14px;outline:none;';
            const list = document.createElement('div');
            list.style.cssText = 'max-height:55vh;overflow-y:auto;';
            const render = (q) => {
                list.textContent = '';
                const ql = q.toLowerCase();
                this.actions().filter(a => !ql || a.label.toLowerCase().includes(ql)).forEach(a => {
                    const row = document.createElement('div');
                    row.textContent = a.label;
                    row.style.cssText = 'padding:9px 14px;cursor:pointer;border-bottom:1px solid rgba(95,99,104,.25);';
                    row.onmouseenter = () => row.style.background = '#2d2e31';
                    row.onmouseleave = () => row.style.background = '';
                    row.onclick = () => { this.toggle(); a.run(); };
                    list.appendChild(row);
                });
            };
            input.addEventListener('input', () => render(input.value));
            ov.addEventListener('mousedown', (e) => { if (e.target === ov) this.toggle(); });
            input.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.toggle(); });
            box.appendChild(input);
            box.appendChild(list);
            ov.appendChild(box);
            document.body.appendChild(ov);
            this.overlay = ov;
            render('');
            setTimeout(() => input.focus(), 20);
        }
    };

    //================================================================================
    // 12. PROMPT STUDIO (Library, {{variables}}, /slash commands, Queue, History)
    //================================================================================
    const PromptStudio = {
        KEY: 'powerllm_prompts_lib_v28',
        queue: [],
        load() {
            try { return JSON.parse(localStorage.getItem(this.KEY) || '[]'); } catch (e) { return []; }
        },
        save(arr) {
            try { localStorage.setItem(this.KEY, JSON.stringify(arr)); } catch (e) {}
        },
        fillVariables(template, vars = {}) {
            return String(template || '').replace(/\{\{([^}]+)\}\}/g, (_, name) => {
                const k = name.trim();
                return Object.prototype.hasOwnProperty.call(vars, k) ? vars[k] : (prompt(`Value for {{${k}}}:`) || '');
            });
        },
        initSlash() {
            document.addEventListener('keydown', (e) => {
                if (!CONFIG.SLASH_PROMPTS) return;
                if (e.key !== ' ' && e.key !== 'Tab') return;
                const el = e.target;
                if (!DraftGuardV28.isPromptComposer(el)) return;
                const txt = DraftGuardV28.extractCleanText(el);
                const m = txt.match(/^\/([a-zA-Z0-9_-]+)$/);
                if (!m) return;
                const hit = this.load().find(p => (p.slash || '').toLowerCase() === m[1].toLowerCase());
                if (!hit) return;
                e.preventDefault();
                DraftGuardV28.insertTextSafely(el, this.fillVariables(hit.text));
            }, true);
        },
        open() {
            const existing = document.getElementById('powerllm-prompt-overlay');
            if (existing) { existing.remove(); return; }
            const ov = document.createElement('div');
            ov.id = 'powerllm-prompt-overlay';
            ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483647;display:flex;align-items:center;justify-content:center;';
            const box = document.createElement('div');
            box.style.cssText = 'width:min(540px,92vw);max-height:80vh;background:#202124;border:1px solid #5f6368;border-radius:10px;padding:14px;color:#e8eaed;font:12px/1.4 system-ui,sans-serif;overflow-y:auto;';
            const hdr = document.createElement('div');
            hdr.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;';
            hdr.innerHTML = '<strong>Prompt Studio (/slash & {{vars}})</strong>';
            const closeBtn = document.createElement('button');
            closeBtn.textContent = '✕'; closeBtn.onclick = () => ov.remove();
            hdr.appendChild(closeBtn);
            box.appendChild(hdr);
            const list = document.createElement('div');
            const render = () => {
                list.textContent = '';
                const items = this.load();
                items.forEach((p, idx) => {
                    const row = document.createElement('div');
                    row.style.cssText = 'display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #3c4043;';
                    const info = document.createElement('div');
                    info.style.flex = '1';
                    info.textContent = `/${p.slash || 'prompt'} — ${p.title || p.text.slice(0, 40)}`;
                    const ins = document.createElement('button');
                    ins.textContent = 'Insert';
                    ins.onclick = () => {
                        const target = DraftGuardV28.activeComposer || document.querySelector('textarea, [contenteditable="true"]');
                        if (target) DraftGuardV28.insertTextSafely(target, this.fillVariables(p.text));
                        ov.remove();
                    };
                    const del = document.createElement('button');
                    del.textContent = '✕';
                    del.onclick = () => { const a = this.load(); a.splice(idx, 1); this.save(a); render(); };
                    row.appendChild(info); row.appendChild(ins); row.appendChild(del);
                    list.appendChild(row);
                });
            };
            const addBtn = document.createElement('button');
            addBtn.textContent = '+ New Prompt Template';
            addBtn.style.cssText = 'margin-top:10px;padding:6px 10px;background:#8ab4f8;color:#202124;border:none;border-radius:6px;cursor:pointer;font-weight:600;';
            addBtn.onclick = () => {
                const title = prompt('Prompt title:'); if (!title) return;
                const slash = prompt('Slash trigger (e.g. review):', title.toLowerCase().replace(/\W+/g, '').slice(0, 12));
                const text = prompt('Template text (use {{var}} for variables):'); if (!text) return;
                const a = this.load(); a.push({ title, slash, text }); this.save(a); render();
            };
            box.appendChild(list);
            box.appendChild(addBtn);
            ov.appendChild(box);
            ov.addEventListener('mousedown', (e) => { if (e.target === ov) ov.remove(); });
            document.body.appendChild(ov);
            render();
        }
    };

    //================================================================================
    // 13. CITATION FORMATTER (Perplexity site-specific + Global Markdown normalizer)
    //================================================================================
    const CitationFormatter = {
        format(md, style = CONFIG.CITATION_STYLE) {
            if (!md || style === 'inline') return md;
            const defs = [];
            const seen = new Map();
            const out = md.replace(/\[(\d+)\]\((https?:\/\/[^)]+)\)/g, (_, num, url) => {
                if (style === 'none') return '';
                if (!seen.has(url)) { seen.set(url, seen.size + 1); defs.push({ n: seen.size, url }); }
                const idx = seen.get(url);
                if (style === 'named') {
                    try { return `([${new URL(url).hostname.replace(/^www\./, '')}](${url}))`; } catch (e) { return `([${idx}](${url}))`; }
                }
                return `[^${idx}]`;
            });
            if ((style === 'footnotes' || style === 'endnotes') && defs.length) {
                return `${out}\n\n${style === 'endnotes' ? '## Sources\n\n' : ''}` + defs.map(d => `[^${d.n}]: ${d.url}`).join('\n');
            }
            return out;
        }
    };

    //================================================================================
    // 14. AUTO-RETRY (DeepSeek/Perplexity/Claude + Global heuristic & Alt+R picker)
    //================================================================================
    const AutoRetry = {
        timer: null,
        attempts: 0,
        lastClickAt: 0,
        customSelector: null,
        ERROR_RE: /server is busy|please try again later|something went wrong|rate limit|网络错误|服务器繁忙|Thought for 0 seconds/i,
        BTN_SELECTORS: {
            deepseek: 'button, [role="button"]',
            pplx: 'button',
            claude: 'button[aria-label*="retry" i], button',
            generic: 'button, [role="button"]'
        },
        pickButton() {
            v28Toast('Click the Retry button on the page to teach Auto-Retry (Esc cancels).', 'info');
            const handler = (e) => {
                e.preventDefault(); e.stopPropagation();
                const btn = e.target.closest('button, [role="button"]');
                if (btn) {
                    const cls = (btn.className && typeof btn.className === 'string') ? '.' + btn.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
                    this.customSelector = btn.getAttribute('data-testid') ? `[data-testid="${btn.getAttribute('data-testid')}"]` : (btn.tagName.toLowerCase() + cls);
                    v28Toast(`Auto-Retry learned selector: ${this.customSelector}`, 'success');
                }
                document.removeEventListener('click', handler, true);
            };
            document.addEventListener('click', handler, true);
        },
        tick() {
            if (!CONFIG.AUTO_RETRY) return;
            const cooldown = Number(CONFIG.AUTO_RETRY_COOLDOWN_MS) || 15000;
            if (Date.now() - this.lastClickAt < cooldown) return;
            if (this.attempts >= (Number(CONFIG.AUTO_RETRY_MAX) || 5)) return;
            const bodyTxt = (document.body && document.body.innerText) || '';
            if (!this.ERROR_RE.test(bodyTxt.slice(-1500))) { this.attempts = 0; return; }
            const sel = this.customSelector || this.BTN_SELECTORS[PLATFORM.id] || this.BTN_SELECTORS.generic;
            const btns = Array.from(document.querySelectorAll(sel));
            const target = btns.reverse().find(b => /^(retry|try again|regenerate|重试|重新生成)$/i.test((b.textContent || b.getAttribute('aria-label') || '').trim()));
            if (target && !target.disabled) {
                this.lastClickAt = Date.now();
                this.attempts++;
                target.click();
                v28Toast(`Auto-Retry clicked (${this.attempts}/${CONFIG.AUTO_RETRY_MAX}).`, 'info');
            }
        },
        start() { if (!this.timer) this.timer = setInterval(() => this.tick(), 3000); },
        stop() { if (this.timer) { clearInterval(this.timer); this.timer = null; } }
    };

    //================================================================================
    // 15. INTERACTIVE COPY: Copy-as-LaTeX, Selection-as-Markdown, Per-Table CSV/TSV/JSON
    //================================================================================
    const InteractiveCopy = {
        tableToData(table) {
            const rows = [];
            table.querySelectorAll('tr').forEach(tr => {
                const cells = [];
                tr.querySelectorAll('th, td').forEach(c => cells.push((c.innerText || c.textContent || '').replace(/\s+/g, ' ').trim()));
                if (cells.length) rows.push(cells);
            });
            return rows;
        },
        decorateTables() {
            if (!CONFIG.TABLE_COPY_BAR) return;
            document.querySelectorAll('table').forEach(table => {
                if (table.__plTableDecorated) return;
                if (table.closest && table.closest('#powerllm-settings-host, .msg-picker, [id^="powerllm-"]')) return;
                table.__plTableDecorated = true;
                const bar = document.createElement('div');
                bar.className = 'powerllm-table-bar';
                bar.style.cssText = 'display:flex;gap:4px;justify-content:flex-end;margin-bottom:2px;font:10px/1 system-ui,sans-serif;';
                const mk = (label, fn) => {
                    const b = document.createElement('button');
                    b.type = 'button'; b.textContent = label;
                    b.style.cssText = 'background:#202124;color:#8ab4f8;border:1px solid #5f6368;border-radius:4px;padding:2px 6px;cursor:pointer;';
                    b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); fn(); };
                    return b;
                };
                bar.appendChild(mk('CSV', () => {
                    const csv = this.tableToData(table).map(r => r.map(csvEscape).join(',')).join('\n');
                    copyTextToClipboard(csv).then(() => v28Toast('Table copied as CSV.', 'success'));
                }));
                bar.appendChild(mk('TSV', () => {
                    const tsv = this.tableToData(table).map(r => r.join('\t')).join('\n');
                    copyTextToClipboard(tsv).then(() => v28Toast('Table copied as TSV (Excel-ready).', 'success'));
                }));
                bar.appendChild(mk('JSON', () => {
                    const data = this.tableToData(table);
                    const hdr = data[0] || [];
                    const objs = data.slice(1).map(r => Object.fromEntries(hdr.map((h, i) => [h || `col_${i + 1}`, r[i] || ''])));
                    copyTextToClipboard(JSON.stringify(objs, null, 2)).then(() => v28Toast('Table copied as JSON.', 'success'));
                }));
                if (table.parentElement) table.parentElement.insertBefore(bar, table);
            });
        },
        copySelectionAsMarkdown() {
            const sel = window.getSelection && window.getSelection();
            if (!sel || !sel.rangeCount || sel.isCollapsed) { v28Toast('Select text first.', 'info'); return; }
            const frag = sel.getRangeAt(0).cloneContents();
            const wrap = document.createElement('div');
            wrap.appendChild(frag);
            const md = htmlToMarkdown(wrap).replace(/\n{3,}/g, '\n\n').trim();
            copyTextToClipboard(md).then(() => v28Toast(`Copied selection as Markdown (${md.length} chars).`, 'success'));
        },
        init() {
            // Intercept Ctrl+C when selection contains rendered KaTeX / MathJax / MathML
            document.addEventListener('copy', (e) => {
                if (!CONFIG.COPY_AS_LATEX || !e.clipboardData) return;
                const sel = window.getSelection && window.getSelection();
                if (!sel || !sel.rangeCount || sel.isCollapsed) return;
                const frag = sel.getRangeAt(0).cloneContents();
                const wrap = document.createElement('div');
                wrap.appendChild(frag);
                const maths = wrap.querySelectorAll('.katex, mjx-container, math');
                if (!maths.length) return;
                maths.forEach(m => {
                    const tex = (typeof mathTextOf === 'function' ? mathTextOf(m) : m.textContent || '').trim();
                    const isBlock = m.classList.contains('katex-display') || (m.hasAttribute && m.hasAttribute('display'));
                    m.replaceWith(document.createTextNode(isBlock ? `\n$$\n${tex}\n$$\n` : `$${tex}$`));
                });
                e.preventDefault();
                e.clipboardData.setData('text/plain', wrap.textContent || '');
            });
            setInterval(() => this.decorateTables(), 2500);
        }
    };

    //================================================================================
    // 16. RTL / ARABIC / PERSIAN / HEBREW TYPOGRAPHY FIXER
    //================================================================================
    const RTLTypography = {
        RTL_RE: /[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}]/u,
        LTR_RE: /[A-Za-z]/,
        styleEl: null,
        applyCSS() {
            if (this.styleEl) return;
            const s = document.createElement('style');
            s.id = 'powerllm-rtl';
            s.textContent = `
                .powerllm-rtl-block { direction: rtl !important; text-align: right !important; unicode-bidi: plaintext; }
                .powerllm-rtl-block pre, .powerllm-rtl-block code, .powerllm-rtl-block .katex, .powerllm-rtl-block mjx-container { direction: ltr !important; text-align: left !important; unicode-bidi: isolate; }
            `;
            document.head.appendChild(s);
            this.styleEl = s;
        },
        scan() {
            if (!CONFIG.RTL_AUTO_FIX) return;
            this.applyCSS();
            document.querySelectorAll('p, li, h1, h2, h3, h4, blockquote').forEach(el => {
                if (el.closest && el.closest('pre, code, #powerllm-settings-host')) return;
                const txt = (el.textContent || '').trim();
                if (!txt || txt.length < 3) return;
                if (this.RTL_RE.test(txt.slice(0, 40))) {
                    const rtlCount = (txt.match(/[\p{Script=Arabic}\p{Script=Hebrew}]/gu) || []).length;
                    const ltrCount = (txt.match(/[A-Za-z]/g) || []).length;
                    if (rtlCount >= ltrCount * 0.6) el.classList.add('powerllm-rtl-block');
                }
            });
        },
        toggle() {
            CONFIG.RTL_AUTO_FIX = !CONFIG.RTL_AUTO_FIX; saveSettings();
            if (CONFIG.RTL_AUTO_FIX) this.scan();
            else document.querySelectorAll('.powerllm-rtl-block').forEach(e => e.classList.remove('powerllm-rtl-block'));
            v28Toast(`RTL auto-fix ${CONFIG.RTL_AUTO_FIX ? 'ON' : 'OFF'}.`, 'info');
        }
    };

    //================================================================================
    // 17. LIVE STREAMING TELEMETRY (TPS, TTFT, Response Timer)
    //================================================================================
    const LiveTelemetry = {
        sendAt: 0,
        firstTokAt: 0,
        lastLen: 0,
        badge: null,
        init() {
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey && DraftGuardV28.isPromptComposer(e.target)) {
                    this.sendAt = performance.now(); this.firstTokAt = 0; this.lastLen = 0;
                }
            }, true);
            const gen = () => !!document.querySelector('[data-testid="stop-button"], [data-testid="stop"], [aria-label*="Stop" i]');
            let wasGen = false;
            setInterval(() => {
                if (!CONFIG.LIVE_TELEMETRY) { if (this.badge) this.badge.remove(); return; }
                const g = gen();
                if (g) {
                    if (!wasGen && !this.sendAt) this.sendAt = performance.now();
                    const turns = (typeof GenericTurbo !== 'undefined' && GenericTurbo.getMessages) ? GenericTurbo.getMessages() : [];
                    const last = turns[turns.length - 1];
                    const curTxt = last ? (last.textContent || '') : '';
                    if (!this.firstTokAt && curTxt.length > this.lastLen && this.sendAt) this.firstTokAt = performance.now();
                    const elapsed = Math.max(0.25, (performance.now() - (this.firstTokAt || this.sendAt || performance.now())) / 1000);
                    const tok = estimateTokens(curTxt);
                    const tps = (tok / elapsed).toFixed(1);
                    const ttft = (this.firstTokAt && this.sendAt) ? ((this.firstTokAt - this.sendAt) / 1000).toFixed(2) + 's' : '…';
                    if (!this.badge || !this.badge.isConnected) {
                        this.badge = document.createElement('div');
                        this.badge.id = 'powerllm-live-tps';
                        this.badge.style.cssText = 'position:fixed;bottom:8px;right:12px;z-index:2147483645;background:rgba(32,33,36,.9);color:#6fe39b;border:1px solid #3c4043;border-radius:6px;padding:3px 8px;font:11px/1.3 ui-monospace,monospace;pointer-events:none;';
                        document.body.appendChild(this.badge);
                    }
                    this.badge.textContent = `⚡ ${tps} tok/s · TTFT ${ttft} · ${elapsed.toFixed(1)}s`;
                    if (CONFIG.TAB_BADGE && document.title && !document.title.startsWith('⏳ ')) {
                        document.title = '⏳ ' + document.title.replace(/^✅ /, '');
                    }
                } else if (wasGen) {
                    if (CONFIG.TAB_BADGE && document.title) {
                        const clean = document.title.replace(/^[⏳✅] /, '');
                        document.title = document.hidden ? ('✅ ' + clean) : clean;
                    }
                    if (CONFIG.DESKTOP_NOTIFY && document.hidden && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
                        const n = new Notification(`${PLATFORM.label} finished responding`, { body: 'Click to return to the chat.' });
                        n.onclick = () => { window.focus(); n.close(); };
                    }
                }
                wasGen = g;
            }, 400);
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && document.title) document.title = document.title.replace(/^✅ /, '');
            });
        }
    };

    //================================================================================
    // 18. INLINE HTML / SVG / MERMAID LIVE SANDBOX PREVIEW
    //================================================================================
    const InlinePreview = {
        open(code, lang = 'html') {
            const ov = document.createElement('div');
            ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:2147483647;display:flex;align-items:center;justify-content:center;';
            const wrap = document.createElement('div');
            wrap.style.cssText = 'width:min(90vw,960px);height:min(85vh,700px);background:#fff;border-radius:10px;display:flex;flex-direction:column;overflow:hidden;';
            const bar = document.createElement('div');
            bar.style.cssText = 'background:#202124;color:#e8eaed;padding:6px 12px;display:flex;justify-content:space-between;align-items:center;font:12px system-ui,sans-serif;';
            bar.textContent = `Preview (${lang})`;
            const popupBtn = document.createElement('button');
            popupBtn.textContent = '↗ Popout';
            popupBtn.onclick = () => {
                const w = window.open('', '_blank');
                if (w) TT.writeDocument(w, lang === 'svg' ? `<!doctype html><html><body>${code}</body></html>` : code);
            };
            const closeBtn = document.createElement('button');
            closeBtn.textContent = '✕';
            closeBtn.onclick = () => ov.remove();
            const grp = document.createElement('div');
            grp.style.cssText = 'display:flex;gap:6px;';
            grp.appendChild(popupBtn); grp.appendChild(closeBtn);
            bar.appendChild(grp);
            const iframe = document.createElement('iframe');
            iframe.setAttribute('sandbox', 'allow-scripts');
            iframe.style.cssText = 'flex:1;width:100%;border:none;background:#fff;';
            iframe.srcdoc = lang === 'svg' ? `<!doctype html><html><body style="margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;">${code}</body></html>` : code;
            wrap.appendChild(bar); wrap.appendChild(iframe); ov.appendChild(wrap);
            ov.addEventListener('mousedown', (e) => { if (e.target === ov) ov.remove(); });
            document.body.appendChild(ov);
        },
        decorate() {
            if (!CONFIG.INLINE_PREVIEW) return;
            document.querySelectorAll('.powerllm-code-bar').forEach(bar => {
                if (bar.__plPreviewAdded) return;
                const lbl = bar.querySelector('.powerllm-code-label');
                const lang = lbl ? lbl.textContent.trim().toLowerCase() : '';
                if (!['html', 'svg', 'xml'].includes(lang)) return;
                bar.__plPreviewAdded = true;
                const btn = document.createElement('button');
                btn.type = 'button'; btn.textContent = '▶';
                btn.title = 'Live sandbox preview (PowerLLM)';
                btn.className = 'powerllm-copy-btn';
                btn.style.opacity = '1';
                btn.onclick = (e) => {
                    e.preventDefault(); e.stopPropagation();
                    const pre = bar.parentElement && bar.parentElement.querySelector('pre');
                    if (pre) this.open(pre.textContent || '', lang);
                };
                bar.appendChild(btn);
            });
        }
    };

    //================================================================================
    // 19. TEMP CHAT TOGGLE, OLED THEME, PERPLEXITY QUOTA & GLOBAL CONTEXT BAR
    //================================================================================
    const TempChat = {
        toggle() {
            if (PLATFORM.id === 'chatgpt') {
                const u = new URL(location.href);
                if (u.searchParams.get('temporary-chat') === 'true') u.searchParams.delete('temporary-chat');
                else u.searchParams.set('temporary-chat', 'true');
                location.href = u.toString();
                return;
            }
            const btn = document.querySelector('button[aria-label*="temporary" i], button[aria-label*="incognito" i], [data-testid*="temporary" i]');
            if (btn) { btn.click(); v28Toast('Toggled temporary chat.', 'info'); }
            else v28Toast('Temporary chat button not detected on this site.', 'info');
        }
    };

    const ThemesAndFixes = {
        oledEl: null,
        toggleOLED() {
            CONFIG.OLED_THEME = !CONFIG.OLED_THEME; saveSettings();
            if (CONFIG.OLED_THEME) {
                if (!this.oledEl) {
                    this.oledEl = document.createElement('style');
                    this.oledEl.id = 'powerllm-oled';
                    this.oledEl.textContent = `
                        html, body, main, [role="main"] { background-color: #000000 !important; }
                        .stream-progress, [style*="--stream-progress"] { animation: none !important; transition: none !important; }
                    `;
                    document.head.appendChild(this.oledEl);
                }
            } else if (this.oledEl) { this.oledEl.remove(); this.oledEl = null; }
            v28Toast(`OLED theme ${CONFIG.OLED_THEME ? 'ON' : 'OFF'}.`, 'info');
        }
    };

    const GlobalCtxBar = {
        el: null,
        timer: null,
        tick() {
            if (!CONFIG.GLOBAL_CTX_BAR) { if (this.el) { this.el.remove(); this.el = null; } return; }
            if (!this.el) {
                this.el = document.createElement('div');
                this.el.id = 'powerllm-global-ctx';
                this.el.style.cssText = 'position:fixed;top:0;right:12px;z-index:2147483645;background:#1f883d;color:#fff;font:10px/1 ui-monospace,monospace;padding:3px 8px;border-radius:0 0 6px 6px;pointer-events:none;';
                document.body.appendChild(this.el);
            }
            const s = (typeof StatsHUD !== 'undefined' && StatsHUD.current) ? StatsHUD.current() : { tokens: 0 };
            const lim = Math.max(4096, Number(CONFIG.GLOBAL_CTX_LIMIT) || 128000);
            const pct = Math.min(100, Math.round((s.tokens / lim) * 100));
            this.el.textContent = `ctx ~${s.tokens.toLocaleString()} / ${Math.round(lim / 1000)}k (${pct}%)`;
            this.el.style.background = pct > 85 ? '#b3261e' : pct > 60 ? '#e8710a' : '#1f883d';
        },
        start() { if (!this.timer) { this.tick(); this.timer = setInterval(() => this.tick(), 5000); } },
        stop() { if (this.timer) { clearInterval(this.timer); this.timer = null; } if (this.el) { this.el.remove(); this.el = null; } }
    };


    //================================================================================
    // 23. KEYBOARD SHORTCUTS GUIDE (Modal + Inline SettingsPanel Renderer)
    //================================================================================
    const ShortcutsGuide = {
        ID: 'powerllm-shortcuts-overlay',
        rows() {
            const kb = (typeof Keybindings !== 'undefined' && Keybindings.map) ? Keybindings.map() : {};
            return [
                { cat: 'Navigation & Panels', key: kb.commandPalette || 'Ctrl+K', desc: 'Open / close Command Palette' },
                { cat: 'Navigation & Panels', key: kb.outlineToggle || 'Alt+O', desc: 'Toggle Live Outline drawer' },
                { cat: 'Navigation & Panels', key: 'Alt+P', desc: 'Click PowerLLM FAB (quick export)' },
                { cat: 'Navigation & Panels', key: 'Right-click FAB', desc: 'Open Settings & v2.8.0 Controls panel' },
                { cat: 'Navigation & Panels', key: kb.shortcutsGuide || 'Alt+/', desc: 'Open / close Keyboard Shortcuts Guide' },
                { cat: 'Copy & Export', key: kb.selectionMarkdown || 'Ctrl+Shift+C', desc: 'Copy selected text as Markdown' },
                { cat: 'Copy & Export', key: kb.copyLastModel || 'Alt+Shift+C', desc: 'Copy last assistant message' },
                { cat: 'Copy & Export', key: kb.exportMd || 'Alt+M', desc: 'Copy conversation as Markdown' },
                { cat: 'Copy & Export', key: kb.exportJson || 'Alt+J', desc: 'Export conversation as JSON' },
                { cat: 'Writing & Prompts', key: '/', desc: 'Trigger Prompt Studio slash menu (in empty prompt box)' },
                { cat: 'Writing & Prompts', key: kb.retryPicker || 'Alt+R', desc: 'Pick Retry button for Auto-Retry' },
                { cat: 'Privacy & View', key: kb.tempChat || 'DoubleShift', desc: 'Toggle Temp Chat mode (outside input)' },
                { cat: 'Platform-Specific', key: kb.collapseCode || 'Alt+C', desc: 'Collapse / expand code blocks (AI Studio)' }
            ];
        },
        buildTableElement(compact) {
            const wrap = document.createElement('div');
            wrap.style.cssText = compact ? 'font-size:11px;line-height:1.45;' : 'font-size:12.5px;line-height:1.55;';
            const groups = {};
            this.rows().forEach(r => {
                if (!groups[r.cat]) groups[r.cat] = [];
                groups[r.cat].push(r);
            });
            Object.keys(groups).forEach(cat => {
                const heading = document.createElement('div');
                heading.textContent = cat;
                heading.style.cssText = 'font-weight:700;color:#8ab4f8;margin:' + (compact ? '6px 0 3px;' : '10px 0 4px;') + 'text-transform:uppercase;font-size:' + (compact ? '10px;' : '10.5px;') + 'letter-spacing:.04em;';
                wrap.appendChild(heading);
                groups[cat].forEach(r => {
                    const row = document.createElement('div');
                    row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;padding:' + (compact ? '2px 0;' : '4px 0;') + 'border-bottom:1px solid rgba(255,255,255,0.06);';
                    const desc = document.createElement('span');
                    desc.textContent = r.desc;
                    desc.style.cssText = 'color:#e8eaed;flex:1;';
                    const kbd = document.createElement('kbd');
                    kbd.textContent = r.key;
                    kbd.style.cssText = 'font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:' + (compact ? '10px;' : '11px;') + 'padding:1px 6px;border-radius:4px;background:rgba(255,255,255,0.09);border:1px solid rgba(255,255,255,0.18);color:#fff;white-space:nowrap;';
                    row.appendChild(desc);
                    row.appendChild(kbd);
                    wrap.appendChild(row);
                });
            });
            return wrap;
        },
        open() {
            this.close();
            const ov = document.createElement('div');
            ov.id = this.ID;
            ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.62);z-index:2147483647;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,sans-serif;';
            const box = document.createElement('div');
            box.style.cssText = 'width:min(540px,92vw);max-height:82vh;overflow-y:auto;background:#1e1f22;border:1px solid #44474d;border-radius:12px;padding:16px 18px;color:#e8eaed;box-shadow:0 16px 48px rgba(0,0,0,0.55);';
            const hdr = document.createElement('div');
            hdr.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.1);';
            const title = document.createElement('div');
            title.textContent = '⌨️ PowerLLM v' + SCRIPT_VERSION + ' — Keyboard Shortcuts';
            title.style.cssText = 'font-weight:700;font-size:14px;color:#fff;';
            const closeBtn = document.createElement('button');
            closeBtn.textContent = '✕';
            closeBtn.style.cssText = 'background:transparent;border:none;color:#9aa0a6;font-size:16px;cursor:pointer;padding:2px 6px;';
            closeBtn.addEventListener('click', () => this.close());
            hdr.appendChild(title);
            hdr.appendChild(closeBtn);
            box.appendChild(hdr);
            box.appendChild(this.buildTableElement(false));
            const note = document.createElement('div');
            note.textContent = 'Press Esc to close · Alt+C is reserved for AI Studio code collapse.';
            note.style.cssText = 'margin-top:10px;font-size:11px;color:#9aa0a6;';
            box.appendChild(note);
            ov.appendChild(box);
            ov.addEventListener('click', (e) => { if (e.target === ov) this.close(); });
            const onEsc = (e) => {
                if (e.key === 'Escape') {
                    this.close();
                    document.removeEventListener('keydown', onEsc, true);
                }
            };
            document.addEventListener('keydown', onEsc, true);
            document.body.appendChild(ov);
        },
        close() {
            const existing = document.getElementById(this.ID);
            if (existing) existing.remove();
        },
        toggle() {
            if (document.getElementById(this.ID)) this.close();
            else this.open();
        }
    };

    // Boot QOL after DOM is ready (safe on all platforms; guards inside each feature)
    if (typeof document !== 'undefined' && document.body) {
        QOL.init();
        bootQOL();
    } else if (typeof document !== 'undefined') {
        document.addEventListener('DOMContentLoaded', () => { QOL.init(); bootQOL(); });
    }
    //================================================================================
    // TEST HOOK (Node-based logic tests) — never active in a real userscript env
    //================================================================================

    if (typeof globalThis !== 'undefined' && globalThis.__POWERLLM_TEST__) {
        globalThis.__POWERLLM_EXPORTS__ = {
            CONFIG, DEFAULT_CONFIG,
            prepareMessageList, compressIndices, formatRangeNote, firstSentencePreview,
            generateMarkdown, generateJSON, generateTXT, generateCSV, generateHTML,
            buildFrontMatter, buildTOC, buildFilenameFromTemplate, extractTitleTags,
            createZip, crc32, stripEmojisSafe, estimateTokens, csvEscape,
            buildExport, emptyConversation, PLATFORM_TABLE, PLATFORM, collateTurns,
            appendImageAppendix,
            // v2
            generateJSONL, generateShareGPT, generateAlpaca,
            ChatGPTApi, ClaudeApi, GeminiApi, GrokApi, DeepSeekApi, QwenApi, ZaiApi, KimiApi, DuckApi,
            NetSniffer, API_ENGINES, SNIFFER_PLATFORMS,
            GenericTurbo, BranchTrees, ROOT_SENTINEL,
            ARTIFACT_LABELS, renderArtifactsMarkdown,
            // v2.1
            VeniceApi, ClaudeArtifacts, ChatGPTCanvas, GammaDeck, MIME_TO_FENCE,
            enrichWithArtifacts, extractGenericPageArtifact,
            // v2.2
            Turbo, CORNERS, SITE_ADAPTERS, FAB_ICON_SVG, FAB_ICON_SPINNER,
            // v2.3
            mergeApiWithDomConversation, ZaiUser,
            // v2.4
            MistralApi, PoeApi, CopilotApi, PplxApi, LMArenaApi, claudeOrgFromCookie, QOL,
            HuggingChatApi, CharacterAIApi, SakanaApi, StepFunApi, ClaudeQuotaBar, DeepSeekUsage, collectFootnotes,
            WideMode, StatsHUD,
            // v2.6.5
            TT,
            // v2.7.0
            applyButtonPosition,
            // v2.7.1
            createFloatingButton,
            // v2.7.2
            FAB_ICON_MASCOT, currentFabIcon, looksLikeMathNode, mathTextOf,
            fabSiteKey, getFabPos, saveFabPos, toggleFabPosLink, htmlToMarkdown, CopyCode,
            // v2.8.0
            SCRIPT_VERSION, PerSiteConfig, Keybindings, setNativeValue,
            playNotificationTone, DraftGuardV28, DeflateZip, DocxExporter, ChunkAndHandoff,
            IndexedDBVault, FSAutoBackup, OfficialImporter, BulkBackup, StreamResilience,
            ArtifactBundle, PIIRedactor, LiveOutline, CommandPalette, PromptStudio,
            CitationFormatter, AutoRetry, InteractiveCopy, RTLTypography, LiveTelemetry,
            InlinePreview, TempChat, ThemesAndFixes, GlobalCtxBar, ShortcutsGuide, markdownToHtml, bootQOL,
            // v2.9
            ZaiBatch
        };
        return; // skip DOM init in test mode
    }

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            window.addEventListener('DOMContentLoaded', initialize);
        } else {
            setTimeout(initialize, 0);
        }
    }

})();
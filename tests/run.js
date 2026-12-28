#!/usr/bin/env node
// ============================================================================
// PowerLLM — single-file test suite
// ============================================================================
// Run with:  node tests/run.js
//
// Everything lives in this ONE file on purpose — harness, runner and tests:
//
//   PART 1 — Harness: loads the REAL PowerLLM.user.js into a Node `vm`
//            sandbox through the script's own `__POWERLLM_TEST__` hook
//            (which skips DOM init and exposes every module on
//            `__POWERLLM_EXPORTS__`). Browser / Greasemonkey globals are
//            stubbed; fetch, localStorage, indexedDB and location can be
//            overridden per test to script API scenarios. The tests always
//            run the shipped code — no extraction, no copies.
//
//   PART 2 — Minimal dependency-free runner (register, timeout, report).
//            Runner structure adapted from zai-chat-exporter's tests
//            (MIT): https://github.com/carlonox/zai-chat-exporter
//
//   PART 3 — Tests: syntax gate, load/meta, ZaiBatch (chunked batch
//            client), ZaiApi (chain walk, stub recovery, buildById) and
//            the Z.ai bulk / incremental backup flow.

var fs = require("fs");
var path = require("path");
var vm = require("vm");
var cp = require("child_process");
var assert = require("assert");

var USERJS_PATH = path.resolve(__dirname, "..", "PowerLLM.user.js");

// ============================================================================
// PART 1 — HARNESS
// ============================================================================

function mkJSONResponse(obj, opts) {
  opts = opts || {};
  return {
    ok: opts.ok !== undefined ? opts.ok : true,
    status: opts.status !== undefined ? opts.status : 200,
    json: function () { return Promise.resolve(obj); },
    text: function () { return Promise.resolve(JSON.stringify(obj)); },
    headers: { get: function () { return null; } }
  };
}

function mkFailedResponse(status) {
  return {
    ok: false,
    status: status,
    json: function () { return Promise.reject(new Error("no body")); },
    text: function () { return Promise.resolve(""); },
    headers: { get: function () { return null; } }
  };
}

// Router-style fetch mock: routes = [{ method, url (substring or regex),
// respond(match, init) }]. Unmatched requests get a 400 (apiFetch throws on
// non-retryable statuses, which makes missing mocks loud instead of silent).
function mkRouteFetch(routes) {
  var calls = [];
  var fn = function (url, init) {
    init = init || {};
    var method = (init.method || "GET").toUpperCase();
    var record = { method: method, url: String(url), init: init };
    calls.push(record);
    for (var i = 0; i < routes.length; i++) {
      var r = routes[i];
      var mMethod = (r.method || "GET").toUpperCase();
      if (mMethod !== method) continue;
      var hit = (r.url instanceof RegExp) ? r.url.test(String(url))
        : (String(url).indexOf(r.url) !== -1);
      if (hit) return Promise.resolve(mkJSONResponse(r.respond(record), r));
    }
    return Promise.resolve(mkFailedResponse(400));
  };
  fn.calls = calls;
  fn.posts = function () { return calls.filter(function (c) { return c.method === "POST"; }); };
  fn.gets = function (frag) {
    return calls.filter(function (c) { return c.method === "GET" && (!frag || c.url.indexOf(frag) !== -1); });
  };
  return fn;
}

// Fake IndexedDB — just enough for IndexedDBVault (snapshots / manifest /
// handles stores, put + getAll, event-callback style).
function mkFakeIDB(stores) {
  stores = stores || {};
  function rows(store) { return stores[store] || (stores[store] = []); }
  var db = {
    objectStoreNames: { contains: function () { return true; } },
    createObjectStore: function () { return {}; },
    transaction: function (store) {
      var tx = { oncomplete: null, onerror: null, error: null };
      tx.objectStore = function () {
        return {
          put: function (obj) {
            var r = rows(store);
            for (var i = 0; i < r.length; i++) {
              var keyMatch = (r[i].key !== undefined && obj.key !== undefined && String(r[i].key) === String(obj.key));
              var idMatch = (r[i].id !== undefined && obj.id !== undefined && String(r[i].id) === String(obj.id));
              if (keyMatch || idMatch) { r[i] = obj; return; }
            }
            r.push(obj);
          },
          getAll: function () {
            var req = { onsuccess: null, onerror: null, result: rows(store).slice() };
            setTimeout(function () { if (req.onsuccess) req.onsuccess({ target: req }); }, 0);
            return req;
          }
        };
      };
      setTimeout(function () { if (tx.oncomplete) tx.oncomplete(); }, 0);
      return tx;
    }
  };
  return {
    open: function () {
      var req = { onupgradeneeded: null, onsuccess: null, onerror: null, result: db, error: null };
      setTimeout(function () { if (req.onsuccess) req.onsuccess({ target: req }); }, 0);
      return req;
    },
    __stores: stores
  };
}

// Blob stand-in that keeps its parts so tests can inspect zip payloads.
function FakeBlob(parts, opts) { this.parts = parts; this.type = (opts && opts.type) || ""; }

// URL subclass with the object-URL statics the backup flow needs.
class SandboxURL extends URL {}
SandboxURL.createObjectURL = function () { return "blob:powerllm-test"; };
SandboxURL.revokeObjectURL = function () {};

function quietConsole() {
  // Pass console through but drop the userscript's own [PowerLLM] log lines so
  // each sandboxed load doesn't add noise to the test report.
  function drop(fn) {
    return function () {
      var first = arguments[0];
      // log() emits "%c[PowerLLM] ..." format strings — drop those.
      if (typeof first === "string" && first.indexOf("[PowerLLM]") !== -1) return;
      fn.apply(console, arguments);
    };
  }
  return { log: drop(console.log), info: drop(console.info), warn: drop(console.warn), error: drop(console.error) };
}

function baseSandbox(overrides) {
  var sb = {
    console: quietConsole(),
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    queueMicrotask: queueMicrotask,
    // setInterval is a no-op: bootQOL schedules patch timers at load time and
    // the test hook intentionally leaves them running; firing them under stubs
    // would only produce noise.
    setInterval: function () { return 0; },
    clearInterval: function () {},

    TextDecoder: TextDecoder,
    TextEncoder: TextEncoder,
    URL: SandboxURL,
    URLSearchParams: URLSearchParams,
    Blob: FakeBlob,
    atob: atob,
    btoa: btoa,
    crypto: { getRandomValues: function (b) { for (var i = 0; i < b.length; i++) b[i] = (i * 7 + 11) & 255; return b; }, subtle: {} },

    location: {
      hostname: "chat.z.ai",
      href: "https://chat.z.ai/chat/abc-123",
      origin: "https://chat.z.ai",
      pathname: "/chat/abc-123",
      protocol: "https:"
    },
    navigator: { userAgent: "powerllm-test", language: "en-US" },

    document: {
      readyState: "loading",
      title: "Test Chat | Z.ai",
      addEventListener: function () {},
      removeEventListener: function () {},
      querySelector: function () { return null; },
      querySelectorAll: function () { return []; },
      getElementById: function () { return null; },
      createElement: function (tag) {
        var el = { tagName: tag, style: {}, children: [], textContent: "",
          classList: { add: function () {}, remove: function () {}, toggle: function () {} },
          setAttribute: function () {}, getAttribute: function () { return null; },
          appendChild: function (c) { this.children.push(c); return c; },
          removeChild: function () {}, contains: function () { return false; },
          querySelector: function () { return null; }, querySelectorAll: function () { return []; },
          addEventListener: function () {}, removeEventListener: function () {},
          remove: function () {}, click: function () {} };
        this._created.push(el);
        return el;
      },
      _created: [],
      body: { appendChild: function () {}, classList: { add: function () {}, remove: function () {} } },
      head: { appendChild: function () {} },
      documentElement: { style: {}, classList: { add: function () {}, remove: function () {} } }
    },

    localStorage: {
      _data: { token: '"test-jwt-abc"' },
      getItem: function (k) { return (k in this._data) ? this._data[k] : null; },
      setItem: function (k, v) { this._data[k] = String(v); },
      removeItem: function (k) { delete this._data[k]; }
    },
    sessionStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} },

    MutationObserver: class { observe() {} disconnect() {} },
    ResizeObserver: class { observe() {} disconnect() {} },
    IntersectionObserver: class { observe() {} disconnect() {} },
    matchMedia: function () { return { matches: false, addEventListener: function () {} }; },
    getComputedStyle: function () { return { getPropertyValue: function () { return ""; } }; },
    CustomEvent: class { constructor(t, o) { this.type = t; Object.assign(this, o || {}); } },
    Event: class { constructor(t) { this.type = t; } },
    KeyboardEvent: class { constructor(t, o) { this.type = t; Object.assign(this, o || {}); } },
    MouseEvent: class { constructor(t, o) { this.type = t; Object.assign(this, o || {}); } },
    MessageEvent: class { constructor(t, o) { this.type = t; Object.assign(this, o || {}); } },
    addEventListener: function () {},
    removeEventListener: function () {},
    dispatchEvent: function () {},
    postMessage: function () {},
    requestAnimationFrame: function (f) { return setTimeout(f, 0); },
    indexedDB: mkFakeIDB(),
    performance: { now: function () { return Date.now(); } },

    // Greasemonkey API surface — every getter returns the default.
    GM_getValue: function (k, d) { return d; },
    GM_setValue: function () {},
    GM_deleteValue: function () {},
    GM_listValues: function () { return []; },
    GM_addStyle: function () {},
    GM_registerMenuCommand: function () {},
    GM_unregisterMenuCommand: function () {},
    GM_setClipboard: function () {},
    GM_getResourceText: function () { return ""; },
    GM_getResourceURL: function () { return ""; },
    GM_xmlhttpRequest: function () {},
    GM_download: function () {},
    GM_openInTab: function () {},
    GM_notification: function () {},

    // Default network: tests must provide their own fetch via overrides.
    fetch: function () { return Promise.reject(new Error("no fetch mock configured for this test")); }
  };
  sb.window = sb;
  sb.globalThis = sb;
  sb.self = sb;
  sb.unsafeWindow = sb;

  if (overrides) {
    for (var k in overrides) {
      if (!Object.prototype.hasOwnProperty.call(overrides, k)) continue;
      sb[k] = overrides[k];
    }
  }
  sb.__POWERLLM_TEST__ = true;
  return sb;
}

function loadPowerLLM(overrides) {
  var sb = baseSandbox(overrides);
  vm.createContext(sb);
  var src = fs.readFileSync(USERJS_PATH, "utf8");
  vm.runInContext(src, sb, { filename: "PowerLLM.user.js" });
  if (!sb.__POWERLLM_EXPORTS__) {
    throw new Error("PowerLLM test hook did not produce __POWERLLM_EXPORTS__");
  }
  return { sandbox: sb, mods: sb.__POWERLLM_EXPORTS__ };
}

// Structural comparison for values produced INSIDE the vm sandbox: Node's
// deepStrictEqual is prototype-sensitive and vm-realm arrays/objects have
// different prototypes than host ones, so compare JSON serializations.
function jseq(assertRef, actual, expected, msg) {
  assertRef.strictEqual(JSON.stringify(actual), JSON.stringify(expected), msg);
}

// ============================================================================
// PART 2 — MINIMAL RUNNER
// ============================================================================

var TESTS = [];
var currentGroup = "";

function describe(groupName, fn) {
  currentGroup = groupName;
  fn();
  currentGroup = "";
}

function it(name, fn) {
  TESTS.push({ group: currentGroup, name: name, fn: fn });
}

var PASSED = 0;
var FAILED = 0;
var FAILURES = [];

function runOne(test) {
  return new Promise(function (resolve) {
    var done = false;
    // Safety timeout so a hung test can't stall the suite forever.
    var timer = setTimeout(function () {
      if (done) return;
      done = true;
      FAILED++;
      FAILURES.push({ name: test.name, err: new Error("timeout after 20000ms") });
      console.log("  ✗ " + test.name + "  ->  timeout after 20000ms");
      resolve();
    }, 20000);
    var finish = function (err) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (err) {
        FAILED++;
        FAILURES.push({ name: test.name, err: err });
        console.log("  ✗ " + test.name + "  ->  " + (err && err.message ? err.message : err));
      } else {
        PASSED++;
        console.log("  ✓ " + test.name);
      }
      resolve();
    };
    try {
      var maybe = test.fn();
      if (maybe && typeof maybe.then === "function") {
        maybe.then(function () { finish(null); }, function (err) { finish(err); });
      } else {
        finish(null);
      }
    } catch (err) {
      finish(err);
    }
  });
}

async function runAll() {
  console.log("PowerLLM — Test Suite");
  console.log("====================");
  var lastGroup = null;
  for (var i = 0; i < TESTS.length; i++) {
    // Group headers print lazily, right before the group's first test runs.
    if (TESTS[i].group !== lastGroup) {
      console.log("\n" + TESTS[i].group);
      lastGroup = TESTS[i].group;
    }
    await runOne(TESTS[i]);
  }
  console.log("\n----------------------------------------");
  console.log("Passed: " + PASSED + "  Failed: " + FAILED);
  if (FAILURES.length > 0) {
    console.log("\nFailures:");
    for (var k = 0; k < FAILURES.length; k++) {
      console.log("  - " + FAILURES[k].name);
      if (FAILURES[k].err && FAILURES[k].err.stack) {
        console.log("    " + FAILURES[k].err.stack.split("\n").slice(0, 4).join("\n    "));
      }
    }
    process.exit(1);
  }
  process.exit(0);
}

// ============================================================================
// PART 3 — TESTS
// ============================================================================

// --- shared Z.ai fixtures ---------------------------------------------------

function mkHistory(entries, currentId) {
  var messages = {};
  entries.forEach(function (e) {
    messages[e.id] = {
      id: e.id,
      role: e.role,
      parentId: e.parentId || null,
      content: e.content,
      content_blocks: e.content_blocks,
      files: e.files,
      model_name: e.model_name
    };
  });
  return { currentId: currentId, messages: messages };
}

// Standard 2-turn chat: user question + assistant answer, both with content.
function stdHistory() {
  return mkHistory([
    { id: "u1", role: "user", content: "What is PowerLLM?" },
    { id: "a1", role: "assistant", parentId: "u1", content: "A userscript exporter.", model_name: "GLM-4.7" }
  ], "a1");
}

function mkDetails(history, extras) {
  var d = { id: "chat-1", title: "Test Chat", type: "default", chat: { history: history } };
  if (extras) for (var k in extras) d[k] = extras[k];
  return d;
}

// Routes every Z.ai API call a build()/buildById() needs. The default chatId
// matches the conversation id embedded in the harness page URL (abc-123).
function zaiRoutes(details, batchData, chatId) {
  chatId = chatId || "abc-123";
  var routes = [
    { method: "GET", url: "/api/v1/auths/", respond: function () { return { name: "Zai Tester" }; } },
    { method: "GET", url: "/api/v1/chats/" + chatId, respond: function () { return details; } }
  ];
  if (batchData) {
    routes.push({ method: "POST", url: "/api/v1/chats/" + chatId + "/messages/batch", respond: function () { return { data: batchData }; } });
  }
  return routes;
}

// --- ZaiBatch fixtures --------------------------------------------------------

function mkIds(n) {
  var out = [];
  for (var i = 1; i <= n; i++) out.push("id-" + i);
  return out;
}

// fetchImpl that plays back one response per call (last one repeats).
function seqFetch(responses) {
  var calls = [];
  var fn = function (url, init) {
    calls.push({ url: url, init: init });
    var i = Math.min(calls.length - 1, responses.length - 1);
    return Promise.resolve(responses[i]());
  };
  fn.calls = calls;
  return fn;
}

// fetchImpl that answers every POST with full messages for exactly the IDs
// the request asked for (the well-behaved server).
function echoFetch() {
  var calls = [];
  var fn = function (url, init) {
    calls.push({ url: url, init: init });
    var ids = JSON.parse(init.body).ids;
    return Promise.resolve(mkJSONResponse(batchPayload(ids)));
  };
  fn.calls = calls;
  return fn;
}

function okBody(obj) {
  return function () { return mkJSONResponse(obj); };
}
function failStatus(s) {
  return function () { return mkFailedResponse(s); };
}

function batchPayload(ids, contentFor) {
  var data = {};
  ids.forEach(function (id) { data[id] = { id: id, role: "assistant", content: contentFor || ("body of " + id) }; });
  return { data: data };
}

// --- bulk-backup fixtures -----------------------------------------------------

function mkSummaries(n, updatedBase) {
  var out = [];
  for (var i = 1; i <= n; i++) {
    out.push({ id: "chat-" + i, title: "Chat " + i, created_at: 1000 + i, updated_at: (updatedBase || 1735300000) + i });
  }
  return out;
}

function listRoutes(pages, failPage) {
  var routes = [];
  Object.keys(pages).forEach(function (p) {
    routes.push({ method: "GET", url: "/api/v1/chats/?page=" + p, respond: function () { return pages[p]; } });
  });
  if (failPage) {
    routes.push({ method: "GET", url: "/api/v1/chats/?page=" + failPage, respond: function () { return {}; }, status: 401, ok: false });
  }
  return routes;
}

function fullRunRoutes() {
  var summaries = [
    { id: "chat-1", title: "Chat One", updated_at: 1735300001 },
    { id: "chat-2", title: "Chat Two", updated_at: 1735300002 }
  ];
  var chat1 = { id: "chat-1", title: "Chat One", type: "default",
    chat: { history: mkHistory([
      { id: "u1", role: "user", content: "Question one" },
      { id: "a1", role: "assistant", parentId: "u1", content: "Answer one." }
    ], "a1") } };
  // chat-2 has a content-less assistant stub -> exercises batch recovery
  // inside the backup loop.
  var chat2 = { id: "chat-2", title: "Chat Two", type: "default",
    chat: { history: mkHistory([
      { id: "u1", role: "user", content: "Question two" },
      { id: "a1", role: "assistant", parentId: "u1", content: "" }
    ], "a1") } };
  var batch2 = { data: {
    u1: { id: "u1", role: "user", content: "Question two" },
    a1: { id: "a1", role: "assistant", content: "Recovered backup answer.", model: "GLM-4.7" }
  } };
  return mkRouteFetch([
    { method: "GET", url: "/api/v1/chats/?page=1", respond: function () { return summaries; } },
    { method: "GET", url: "/api/v1/auths/", respond: function () { return { name: "Zai Tester" }; } },
    { method: "GET", url: "/api/v1/chats/chat-1", respond: function () { return chat1; } },
    { method: "GET", url: "/api/v1/chats/chat-2", respond: function () { return chat2; } },
    { method: "POST", url: "/api/v1/chats/chat-2/messages/batch", respond: function () { return batch2; } }
  ]);
}

// --- syntax gate + meta -------------------------------------------------------

describe("PowerLLM.user.js (syntax gate)", function () {
  it("parses cleanly (node --check)", function () {
    cp.execFileSync(process.execPath, ["--check", USERJS_PATH], { stdio: "pipe" });
  });
});

describe("PowerLLM test-mode load", function () {
  it("loads the real userscript and exposes module exports", function () {
    var loaded = loadPowerLLM();
    assert.ok(loaded.mods, "exports object missing");
    assert.strictEqual(typeof loaded.mods.ZaiApi, "object", "ZaiApi not exported");
    assert.strictEqual(typeof loaded.mods.ZaiBatch, "object", "ZaiBatch not exported (v2.9)");
    assert.strictEqual(typeof loaded.mods.BulkBackup, "object", "BulkBackup not exported");
    assert.strictEqual(typeof loaded.mods.ZaiUser, "object", "ZaiUser not exported");
  });

  it("@version header and SCRIPT_VERSION stay in sync", function () {
    var src = fs.readFileSync(USERJS_PATH, "utf8");
    var m = src.match(/\/\/ @version\s+([0-9.]+)/);
    assert.ok(m, "@version header missing");
    var loaded = loadPowerLLM();
    assert.strictEqual(loaded.mods.SCRIPT_VERSION, m[1],
      "SCRIPT_VERSION (" + loaded.mods.SCRIPT_VERSION + ") != @version (" + m[1] + ")");
  });

  it("resolves the z.ai platform from the sandboxed location", function () {
    var loaded = loadPowerLLM();
    assert.strictEqual(loaded.mods.PLATFORM.id, "zai");
  });
});

// --- ZaiBatch.fetchFull -------------------------------------------------------
// The chunked, retrying client for POST /api/v1/chats/{id}/messages/batch,
// ported from zai-chat-exporter's getMessagesBatched() (MIT). Scenarios
// adapted from that project's test_batched_fetch.js.

describe("ZaiBatch.fetchFull", function () {

  it("returns a complete empty result for empty or missing ID lists", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var f = seqFetch([]);
    for (var t = 0; t < 2; t++) {
      var r = await ZaiBatch.fetchFull("c1", t === 0 ? [] : null, { fetchImpl: f });
      assert.strictEqual(r.complete, true);
      jseq(assert, r.requestedIds, []);
      jseq(assert, r.missingIds, []);
      assert.strictEqual(f.calls.length, 0, "no requests expected");
    }
  });

  it("stringifies and de-duplicates requested IDs, preserving order", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var f = seqFetch([]);
    var r = await ZaiBatch.fetchFull("c1", [1, "1", "a", "a", null, undefined, "b"], { fetchImpl: f });
    jseq(assert, r.requestedIds, ["1", "a", "b"]);
  });

  it("sends one POST with {ids:[...]} and the Z.ai auth headers for a small chat", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var f = seqFetch([okBody(batchPayload(["id-1", "id-2", "id-3"]))]);
    var r = await ZaiBatch.fetchFull("chat-9", ["id-1", "id-2", "id-3"], { fetchImpl: f });
    assert.strictEqual(f.calls.length, 1);
    assert.strictEqual(f.calls[0].url, "/api/v1/chats/chat-9/messages/batch");
    assert.strictEqual(f.calls[0].init.method, "POST");
    assert.deepStrictEqual(JSON.parse(f.calls[0].init.body), { ids: ["id-1", "id-2", "id-3"] });
    var h = f.calls[0].init.headers;
    assert.strictEqual(h.Authorization, "Bearer test-jwt-abc", "Bearer token from localStorage");
    assert.strictEqual(h["x-region"], "overseas");
    assert.strictEqual(r.complete, true);
    assert.deepStrictEqual(Object.keys(r.messages).sort(), ["id-1", "id-2", "id-3"]);
  });

  it("chunks 120 IDs into 50/50/20 batches and merges them in order", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var ids = mkIds(120);
    var f = echoFetch();
    var r = await ZaiBatch.fetchFull("c1", ids, { fetchImpl: f });
    assert.strictEqual(f.calls.length, 3);
    var sizes = f.calls.map(function (c) { return JSON.parse(c.init.body).ids.length; });
    assert.deepStrictEqual(sizes, [50, 50, 20]);
    assert.strictEqual(Object.keys(r.messages).length, 120);
    jseq(assert, r.returnedIds, ids, "returned order follows request order");
    assert.strictEqual(r.complete, true);
  });

  it("retries a failed batch and succeeds on the second attempt", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var sleeps = [];
    var f = seqFetch([failStatus(500), okBody(batchPayload(["id-1"]))]);
    var r = await ZaiBatch.fetchFull("c1", ["id-1"], {
      fetchImpl: f,
      sleepImpl: function (ms) { sleeps.push(ms); return Promise.resolve(); }
    });
    assert.strictEqual(f.calls.length, 2);
    assert.strictEqual(r.complete, true);
    assert.deepStrictEqual(sleeps, [500], "base backoff before first retry");
  });

  it("backs off exponentially (500ms then 1000ms) and records permanent failure", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var sleeps = [];
    var f = seqFetch([failStatus(500)]);
    var r = await ZaiBatch.fetchFull("c1", ["id-1", "id-2"], {
      fetchImpl: f,
      sleepImpl: function (ms) { sleeps.push(ms); return Promise.resolve(); }
    });
    assert.strictEqual(f.calls.length, 3, "3 attempts (initial + 2 retries)");
    assert.deepStrictEqual(sleeps, [500, 1000]);
    assert.strictEqual(r.complete, false);
    assert.strictEqual(r.errors.length, 1);
    jseq(assert, r.missingIds, ["id-1", "id-2"]);
  });

  it("does not retry when maxRetries is 0", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var f = seqFetch([failStatus(500)]);
    var r = await ZaiBatch.fetchFull("c1", ["id-1"], { fetchImpl: f, maxRetries: 0, sleepImpl: function () { return Promise.resolve(); } });
    assert.strictEqual(f.calls.length, 1);
    assert.strictEqual(r.complete, false);
    assert.strictEqual(r.errors.length, 1);
  });

  it("counts duplicate IDs in responses and keeps the first copy", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var f = seqFetch([okBody({
      data: { k1: { id: "id-1", content: "first" }, k2: { id: "id-1", content: "second" } }
    })]);
    var r = await ZaiBatch.fetchFull("c1", ["id-1"], { fetchImpl: f });
    assert.strictEqual(r.duplicateCount, 1);
    assert.strictEqual(r.messages["id-1"].content, "first");
    assert.strictEqual(r.returnedIds.length, 1);
    assert.strictEqual(r.complete, true, "duplicates alone do not mean incomplete");
  });

  it("reports unexpected IDs and marks the result incomplete", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var f = seqFetch([okBody(batchPayload(["id-1", "id-99"]))]);
    var r = await ZaiBatch.fetchFull("c1", ["id-1"], { fetchImpl: f });
    jseq(assert, r.unexpectedIds, ["id-99"]);
    assert.strictEqual(r.complete, false);
  });

  it("accepts a bare id->message map (no .data wrapper)", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var f = seqFetch([okBody({ "id-1": { id: "id-1", content: "bare" } })]);
    var r = await ZaiBatch.fetchFull("c1", ["id-1"], { fetchImpl: f });
    assert.strictEqual(r.complete, true);
    assert.strictEqual(r.messages["id-1"].content, "bare");
  });

  it("treats an unusable response shape as an empty batch (missing IDs reported)", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var f = seqFetch([function () { return mkJSONResponse(["not", "an", "object"]); }]);
    var r = await ZaiBatch.fetchFull("c1", ["id-1"], { fetchImpl: f });
    assert.strictEqual(r.complete, false);
    jseq(assert, r.missingIds, ["id-1"]);
    assert.strictEqual(r.errors.length, 0, "shape issue is not a transport error");
  });

  it("reports requested-but-missing IDs", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var f = seqFetch([okBody(batchPayload(["id-1"]))]);
    var r = await ZaiBatch.fetchFull("c1", ["id-1", "id-2", "id-3"], { fetchImpl: f });
    jseq(assert, r.missingIds, ["id-2", "id-3"]);
    assert.strictEqual(r.complete, false);
  });

  it("honors a custom batchSize", async function () {
    var ZaiBatch = loadPowerLLM().mods.ZaiBatch;
    var ids = mkIds(10);
    var f = echoFetch();
    var r = await ZaiBatch.fetchFull("c1", ids, { fetchImpl: f, batchSize: 4 });
    assert.strictEqual(f.calls.length, 3, "10 ids at batchSize 4 -> 3 requests");
    var sizes = f.calls.map(function (c) { return JSON.parse(c.init.body).ids.length; });
    assert.deepStrictEqual(sizes, [4, 4, 2]);
    assert.strictEqual(r.complete, true);
  });
});

// --- ZaiApi: chain walk, stub detection, build, batch recovery, buildById ----

describe("ZaiApi.buildChain", function () {

  it("walks the parentId chain root->leaf from history.currentId", function () {
    var ZaiApi = loadPowerLLM().mods.ZaiApi;
    var chain = ZaiApi.buildChain(stdHistory());
    jseq(assert, chain.map(function (e) { return e.id; }), ["u1", "a1"]);
    assert.strictEqual(chain[0].msg.role, "user");
    assert.strictEqual(chain[1].msg.role, "assistant");
  });

  it("survives parentId cycles without hanging", function () {
    var ZaiApi = loadPowerLLM().mods.ZaiApi;
    var h = mkHistory([
      { id: "m1", role: "user", content: "x", parentId: "m2" },
      { id: "m2", role: "assistant", content: "y", parentId: "m1" }
    ], "m1");
    var chain = ZaiApi.buildChain(h);
    assert.ok(chain.length === 2, "cycle guard terminates the walk");
  });

  it("returns an empty chain when currentId points nowhere", function () {
    var ZaiApi = loadPowerLLM().mods.ZaiApi;
    var chain = ZaiApi.buildChain({ currentId: null, messages: { u1: { id: "u1" } } });
    jseq(assert, chain, []);
  });
});

describe("ZaiApi.isStub", function () {

  it("flags content-less values and passes real content through", function () {
    var ZaiApi = loadPowerLLM().mods.ZaiApi;
    assert.strictEqual(ZaiApi.isStub({}), true, "empty object");
    assert.strictEqual(ZaiApi.isStub({ content: "" }), true, "empty string");
    assert.strictEqual(ZaiApi.isStub({ content: null, content_blocks: [] }), true, "no usable blocks");
    assert.strictEqual(ZaiApi.isStub({ content: "hello" }), false, "plain content");
    assert.strictEqual(ZaiApi.isStub({ content_blocks: [{ type: "reasoning", content: "thinking..." }] }), false, "reasoning block");
    assert.strictEqual(ZaiApi.isStub({ files: [{ file: { meta: { cdn_url: "u" } } }] }), false, "attachment-only user message");
    assert.strictEqual(ZaiApi.isStub({ content: [{ type: "text", text: "array body" }] }), false, "OpenAI-style array content");
  });
});

describe("ZaiApi.build() — fast path", function () {

  it("builds the conversation from history content without touching messages/batch", async function () {
    var f = mkRouteFetch(zaiRoutes(mkDetails(stdHistory())));
    var loaded = loadPowerLLM({ fetch: f });
    var built = await loaded.mods.ZaiApi.build();
    assert.ok(built.conv, "expected a conversation");
    assert.strictEqual(built.conv.title, "Test Chat");
    assert.strictEqual(built.conv.author, "Zai Tester");
    assert.strictEqual(built.conv.source, "api");
    assert.strictEqual(built.conv.messages.length, 2);
    assert.strictEqual(built.conv.messages[0].role, "user");
    assert.strictEqual(built.conv.messages[0].text, "What is PowerLLM?");
    assert.strictEqual(built.conv.messages[1].model, "GLM-4.7");
    assert.strictEqual(f.posts().length, 0, "no messages/batch call when history carries content");
  });

  it("returns an error when the page URL has no conversation id", async function () {
    var loaded = loadPowerLLM({
      location: { hostname: "chat.z.ai", href: "https://chat.z.ai/", origin: "https://chat.z.ai", pathname: "/", protocol: "https:" }
    });
    var built = await loaded.mods.ZaiApi.build();
    assert.ok(built.error, "expected the no-conversation error");
  });

  it("parses content_blocks into text + thinking without a batch call", async function () {
    var h = mkHistory([
      { id: "u1", role: "user", content: "q" },
      {
        id: "a1", role: "assistant", parentId: "u1",
        content_blocks: [
          { type: "reasoning", content: "Let me think." },
          { type: "text", content: "The answer." },
          { type: "tool_calls", name: "web_search" }
        ]
      }
    ], "a1");
    var f = mkRouteFetch(zaiRoutes(mkDetails(h)));
    var loaded = loadPowerLLM({ fetch: f });
    var built = await loaded.mods.ZaiApi.build();
    var last = built.conv.messages[1];
    assert.strictEqual(last.text, "The answer.\n[tool: web_search]");
    assert.strictEqual(last.thinking, "Let me think.");
    assert.strictEqual(f.posts().length, 0);
  });

  it("embeds attachment images from m.files when INCLUDE_IMAGES is on", async function () {
    var h = mkHistory([
      { id: "u1", role: "user", content: "", files: [{ file: { meta: { cdn_url: "https://cdn.z.ai/pic.png" } } }] },
      { id: "a1", role: "assistant", parentId: "u1", content: "nice pic" }
    ], "a1");
    var f = mkRouteFetch(zaiRoutes(mkDetails(h)));
    var loaded = loadPowerLLM({ fetch: f });
    var built = await loaded.mods.ZaiApi.build();
    assert.strictEqual(built.conv.messages[0].images.length, 1);
    assert.strictEqual(built.conv.messages[0].images[0].src, "https://cdn.z.ai/pic.png");
  });
});

describe("ZaiApi.build() — batch recovery (v2.9)", function () {

  it("recovers stub message bodies through messages/batch", async function () {
    // a2 is a content-less stub: history carries the link structure only.
    var h = mkHistory([
      { id: "u1", role: "user", content: "Long conversation question" },
      { id: "a1", role: "assistant", parentId: "u1", content: "First answer." },
      { id: "u2", role: "user", parentId: "a1", content: "Follow-up" },
      { id: "a2", role: "assistant", parentId: "u2", content: "" }
    ], "a2");
    var batchData = {
      u1: { id: "u1", role: "user", content: "Long conversation question" },
      a1: { id: "a1", role: "assistant", content: "First answer." },
      u2: { id: "u2", role: "user", content: "Follow-up" },
      a2: { id: "a2", role: "assistant", content: "Recovered full body.", model: "GLM-4.7", timestamp: 1735382400 }
    };
    var f = mkRouteFetch(zaiRoutes(mkDetails(h), batchData));
    var loaded = loadPowerLLM({ fetch: f });
    var built = await loaded.mods.ZaiApi.build();
    assert.strictEqual(f.posts().length, 1, "one batch POST for the whole chain");
    jseq(assert, JSON.parse(f.posts()[0].init.body).ids, ["u1", "a1", "u2", "a2"]);
    assert.strictEqual(built.conv.messages.length, 4);
    var a2 = built.conv.messages[3];
    assert.strictEqual(a2.text, "Recovered full body.");
    assert.strictEqual(a2.model, "GLM-4.7", "batch-shape .model field is used");
    assert.strictEqual(a2.timestamp, "2024-12-28T10:40:00.000Z", "unix-seconds timestamp -> ISO");
  });

  it("keeps history values for IDs the batch did not return", async function () {
    var h = mkHistory([
      { id: "u1", role: "user", content: "q" },
      { id: "a1", role: "assistant", parentId: "u1", content: "" }
    ], "a1");
    // Server returns only u1; a1 stays a stub and is dropped (warn path),
    // but the user turn still exports.
    var f = mkRouteFetch(zaiRoutes(mkDetails(h), { u1: { id: "u1", role: "user", content: "q" } }));
    var loaded = loadPowerLLM({ fetch: f });
    var built = await loaded.mods.ZaiApi.build();
    assert.strictEqual(built.conv.messages.length, 1);
    assert.strictEqual(built.conv.messages[0].text, "q");
  });

  it("falls back to history values when every batch attempt fails", async function () {
    var h = mkHistory([
      { id: "u1", role: "user", content: "q" },
      { id: "a1", role: "assistant", parentId: "u1", content: "History fallback answer." },
      { id: "a2", role: "assistant", parentId: "a1", content: "" }
    ], "a2");
    var f = mkRouteFetch([
      { method: "GET", url: "/api/v1/auths/", respond: function () { return { name: "Zai Tester" }; } },
      { method: "GET", url: "/api/v1/chats/abc-123", respond: function () { return mkDetails(h); } },
      { method: "POST", url: "/api/v1/chats/abc-123/messages/batch", respond: function () { return {}; }, status: 500, ok: false }
    ]);
    var loaded = loadPowerLLM({ fetch: f });
    loaded.mods.ZaiBatch.RETRY_DELAY_MS = 1; // keep the test fast
    var built = await loaded.mods.ZaiApi.build();
    // a2 stays a stub (dropped), a1 keeps its history body — export survives.
    assert.strictEqual(built.conv.messages.length, 2);
    assert.strictEqual(built.conv.messages[1].text, "History fallback answer.");
    assert.ok(f.posts().length >= 3, "batch endpoint retried");
  });

  it("passes a short general_agent chain through for the DOM merge", async function () {
    var h = mkHistory([{ id: "u1", role: "user", content: "Agent task" }], "u1");
    var f = mkRouteFetch(zaiRoutes(mkDetails(h, { type: "general_agent" })));
    var loaded = loadPowerLLM({ fetch: f });
    var built = await loaded.mods.ZaiApi.build();
    // NOT an error: exportConversation() merges DOM turns for z.ai.
    assert.ok(built.conv, "short general_agent chain is a valid result");
    assert.strictEqual(built.conv.messages.length, 1);
    assert.strictEqual(built.conv.messages[0].role, "user");
  });
});

describe("ZaiApi.buildById() — bulk backup path (v2.9)", function () {

  it("builds an arbitrary chat by id without consulting the page URL", async function () {
    var f = mkRouteFetch(zaiRoutes(mkDetails(stdHistory()), null, "chat-1"));
    var loaded = loadPowerLLM({
      fetch: f,
      location: { hostname: "chat.z.ai", href: "https://chat.z.ai/", origin: "https://chat.z.ai", pathname: "/", protocol: "https:" }
    });
    var built = await loaded.mods.ZaiApi.buildById("chat-1");
    assert.strictEqual(built.conv.title, "Test Chat");
    assert.strictEqual(built.conv.messages.length, 2);
  });

  it("uses opts.title when the details payload has no title", async function () {
    var details = mkDetails(stdHistory());
    delete details.title;
    var f = mkRouteFetch(zaiRoutes(details, null, "chat-1"));
    var loaded = loadPowerLLM({ fetch: f });
    var built = await loaded.mods.ZaiApi.buildById("chat-1", { title: "Fallback Title" });
    assert.strictEqual(built.conv.title, "Fallback Title");
  });

  it("returns an error for a missing id", async function () {
    var loaded = loadPowerLLM();
    var built = await loaded.mods.ZaiApi.buildById("");
    assert.ok(built.error);
  });
});

// --- Z.ai bulk / incremental backup -------------------------------------------
// Paginated listing (GET /api/v1/chats/?page=N&type=default, ported from
// zai-chat-exporter's getChats/getAllChats, MIT) + the BulkBackup flow.

describe("ZaiApi.listChats / listAllChats", function () {

  it("listChats hits the paginated endpoint with type=default", async function () {
    var f = mkRouteFetch(listRoutes({ 1: mkSummaries(3) }));
    var mods = loadPowerLLM({ fetch: f }).mods;
    var list = await mods.ZaiApi.listChats();
    assert.ok(Array.isArray(list));
    assert.strictEqual(list.length, 3);
    assert.strictEqual(f.gets("/api/v1/chats/?page=1&type=default").length, 1, "exact paginated URL with type=default");
  });

  it("paginates until a short page (20 + 20 + 5 = 45 chats)", async function () {
    var f = mkRouteFetch(listRoutes({ 1: mkSummaries(20), 2: mkSummaries(20), 3: mkSummaries(5) }));
    var mods = loadPowerLLM({ fetch: f }).mods;
    var all = await mods.ZaiApi.listAllChats();
    assert.strictEqual(all.length, 45);
    assert.strictEqual(f.gets("/api/v1/chats/?page=").length, 3);
  });

  it("stops on an empty page (20 + 0 = 20 chats, 2 calls)", async function () {
    var f = mkRouteFetch(listRoutes({ 1: mkSummaries(20), 2: [] }));
    var mods = loadPowerLLM({ fetch: f }).mods;
    var all = await mods.ZaiApi.listAllChats();
    assert.strictEqual(all.length, 20);
    assert.strictEqual(f.gets("/api/v1/chats/?page=").length, 2);
  });

  it("keeps pages already fetched when a later page errors", async function () {
    var f = mkRouteFetch(listRoutes({ 1: mkSummaries(20) }, 2));
    var mods = loadPowerLLM({ fetch: f }).mods;
    var all = await mods.ZaiApi.listAllChats();
    assert.strictEqual(all.length, 20, "partial listing instead of a total failure");
    assert.strictEqual(f.gets("/api/v1/chats/?page=").length, 2);
  });

  it("respects maxPages as a hard cap against a misbehaving endpoint", async function () {
    var f = mkRouteFetch(listRoutes({ 1: mkSummaries(20), 2: mkSummaries(20), 3: mkSummaries(20), 4: mkSummaries(20) }));
    var mods = loadPowerLLM({ fetch: f }).mods;
    var all = await mods.ZaiApi.listAllChats({ maxPages: 3 });
    assert.strictEqual(all.length, 60);
    assert.strictEqual(f.gets("/api/v1/chats/?page=").length, 3);
  });

  it("stops once the limit is reached mid-page", async function () {
    var f = mkRouteFetch(listRoutes({ 1: mkSummaries(20), 2: mkSummaries(20) }));
    var mods = loadPowerLLM({ fetch: f }).mods;
    var all = await mods.ZaiApi.listAllChats({ limit: 25 });
    assert.strictEqual(all.length, 25);
    assert.strictEqual(f.gets("/api/v1/chats/?page=").length, 2);
  });
});

describe("BulkBackup (zai)", function () {

  it("listSiteChats maps z.ai summaries into the bulk-backup item shape", async function () {
    var f = fullRunRoutes();
    var mods = loadPowerLLM({ fetch: f }).mods;
    var items = await mods.BulkBackup.listSiteChats();
    assert.strictEqual(items.length, 2);
    jseq(assert, items[0], { id: "chat-1", title: "Chat One", updated: 1735300001 });
    assert.strictEqual(items[1].updated, 1735300002);
  });

  it("runIncremental backs up every chat (incl. batch recovery) and writes the manifest", async function () {
    var f = fullRunRoutes();
    var idb = mkFakeIDB();
    var loaded = loadPowerLLM({ fetch: f, indexedDB: idb });
    await loaded.mods.BulkBackup.runIncremental();

    // Both conversations were exported: details for each, one batch POST
    // for the stub chat, none for the complete one.
    assert.strictEqual(f.gets("/api/v1/chats/chat-1").length, 1, "chat-1 details");
    assert.strictEqual(f.gets("/api/v1/chats/chat-2").length, 1, "chat-2 details");
    assert.strictEqual(f.posts().length, 1, "batch recovery only for the stub chat");
    assert.ok(f.posts()[0].url.indexOf("/api/v1/chats/chat-2/messages/batch") !== -1);

    // Manifest rows recorded for both chats.
    var rows = idb.__stores.manifest || [];
    var keys = rows.map(function (r) { return r.key; }).sort();
    assert.deepStrictEqual(keys, ["zai:chat-1", "zai:chat-2"]);
    assert.strictEqual(rows[0].updated, 1735300001);

    // A ZIP download was triggered and named after the platform.
    var anchors = loaded.sandbox.document._created.filter(function (el) { return (el.tagName || "").toUpperCase() === "A"; });
    assert.strictEqual(anchors.length, 1);
    assert.ok(anchors[0].download.indexOf("PowerLLM_zai_Backup_2") === 0,
      "unexpected download name: " + anchors[0].download);
  });

  it("runIncremental skips chats whose updated_at matches the manifest", async function () {
    var f = fullRunRoutes();
    var idb = mkFakeIDB({ manifest: [{ key: "zai:chat-1", updated: "1735300001", exportedAt: 1 }] });
    var loaded = loadPowerLLM({ fetch: f, indexedDB: idb });
    await loaded.mods.BulkBackup.runIncremental();

    // chat-1 unchanged -> no details fetch; chat-2 exported.
    assert.strictEqual(f.gets("/api/v1/chats/chat-1").length, 0, "unchanged chat must not be fetched");
    assert.strictEqual(f.gets("/api/v1/chats/chat-2").length, 1);
    var rows = idb.__stores.manifest;
    assert.strictEqual(rows.length, 2, "manifest gained only the new chat");
    var anchors = loaded.sandbox.document._created.filter(function (el) { return (el.tagName || "").toUpperCase() === "A"; });
    assert.strictEqual(anchors.length, 1);
    assert.ok(anchors[0].download.indexOf("PowerLLM_zai_Backup_1") === 0);
  });

  it("runIncremental reports 'up to date' and writes no ZIP when nothing changed", async function () {
    var f = fullRunRoutes();
    var idb = mkFakeIDB({ manifest: [
      { key: "zai:chat-1", updated: "1735300001", exportedAt: 1 },
      { key: "zai:chat-2", updated: "1735300002", exportedAt: 1 }
    ] });
    var loaded = loadPowerLLM({ fetch: f, indexedDB: idb });
    await loaded.mods.BulkBackup.runIncremental();
    var anchors = loaded.sandbox.document._created.filter(function (el) { return (el.tagName || "").toUpperCase() === "A"; });
    assert.strictEqual(anchors.length, 0, "no ZIP when everything is skipped");
    assert.strictEqual(f.gets("/api/v1/chats/chat-").length, 0, "no conversation fetches at all");
  });

  it("runIncremental skips conversations that export to zero messages", async function () {
    // chat-1 has history but currentId points nowhere -> zero messages;
    // chat-2 is a healthy 2-turn conversation.
    var f = mkRouteFetch([
      { method: "GET", url: "/api/v1/chats/?page=1", respond: function () {
        return [
          { id: "chat-1", title: "Empty Chat", updated_at: 1735300001 },
          { id: "chat-2", title: "Good Chat", updated_at: 1735300002 }
        ];
      } },
      { method: "GET", url: "/api/v1/auths/", respond: function () { return { name: "Zai Tester" }; } },
      { method: "GET", url: "/api/v1/chats/chat-1", respond: function () {
        return { id: "chat-1", title: "Empty Chat", type: "default",
          chat: { history: mkHistory([{ id: "u1", role: "user", content: "q" }], null) } };
      } },
      { method: "GET", url: "/api/v1/chats/chat-2", respond: function () {
        return { id: "chat-2", title: "Good Chat", type: "default",
          chat: { history: mkHistory([
            { id: "u1", role: "user", content: "Question" },
            { id: "a1", role: "assistant", parentId: "u1", content: "Answer." }
          ], "a1") } };
      } }
    ]);
    var idb = mkFakeIDB();
    var loaded = loadPowerLLM({ fetch: f, indexedDB: idb });
    await loaded.mods.BulkBackup.runIncremental();
    var rows = idb.__stores.manifest || [];
    assert.deepStrictEqual(rows.map(function (r) { return r.key; }), ["zai:chat-2"],
      "only the exportable chat lands in the manifest");
    var anchors = loaded.sandbox.document._created.filter(function (el) { return (el.tagName || "").toUpperCase() === "A"; });
    assert.strictEqual(anchors.length, 1);
    assert.ok(anchors[0].download.indexOf("PowerLLM_zai_Backup_1") === 0);
  });
});

// ============================================================================
// PART 4 — ENTRY POINT
// ============================================================================

runAll().catch(function (e) {
  console.error(e);
  process.exit(1);
});

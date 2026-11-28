import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { initPwaInstallPrompt } from "../../assets/js/pwa-install.js";

const root = new URL("../../", import.meta.url);

describe("PWA manifest", () => {
  const manifest = JSON.parse(readFileSync(new URL("manifest.webmanifest", root), "utf8"));

  it("has the required fields", () => {
    assert.equal(manifest.name, "Batak Toba Play");
    assert.ok(manifest.start_url === "." || manifest.start_url.startsWith("/"));
    assert.ok(["standalone", "fullscreen", "minimal-ui"].includes(manifest.display));
    assert.ok(manifest.icons.length > 0);
  });

  it("icon file exists", () => {
    const iconPath = new URL(manifest.icons[0].src.replace(/^\//, ""), root);
    assert.ok(readFileSync(iconPath).length > 0);
  });
});

describe("service worker", () => {
  const sw = readFileSync(new URL("sw.js", root), "utf8");

  it("cleans only its own stale caches during activation", async () => {
    const listeners = new Map();
    const deleted = [];
    const caches = {
      async keys() {
        return [
          "btp-v1-shell",
          "btp-v2-runtime",
          "btp-v3-obsolete",
          "btp-v3-shell",
          "btp-v3-runtime",
          "another-app-cache",
          "shared-workbox-runtime",
        ];
      },
      async delete(key) {
        deleted.push(key);
        return true;
      },
    };
    const self = {
      location: new URL("https://app.example.test/sw.js"),
      clients: { claim: async () => {} },
      addEventListener(name, handler) {
        listeners.set(name, handler);
      },
      skipWaiting: async () => {},
    };
    runInNewContext(sw, { self, caches, URL, Promise });

    let activation;
    listeners.get("activate")({ waitUntil(promise) { activation = promise; } });
    await activation;

    assert.deepEqual(deleted, ["btp-v1-shell", "btp-v2-runtime", "btp-v3-obsolete"]);
    assert.match(sw, /CACHE_VERSION\s*=\s*"btp-v3"/);
  });

  it("keeps query-bearing published-data requests out of runtime caching", () => {
    const listeners = new Map();
    const opened = [];
    const caches = {
      async open(name) {
        opened.push(name);
        return {};
      },
    };
    const self = {
      location: new URL("https://app.example.test/sw.js"),
      addEventListener(name, handler) {
        listeners.set(name, handler);
      },
    };
    runInNewContext(sw, { self, caches, URL });

    let intercepted = false;
    let backgroundWorkScheduled = false;
    listeners.get("fetch")({
      request: {
        method: "GET",
        mode: "cors",
        url: "https://app.example.test/data/published/items.json?session=synthetic-private-marker",
      },
      respondWith() { intercepted = true; },
      waitUntil() { backgroundWorkScheduled = true; },
    });

    assert.equal(intercepted, false);
    assert.equal(backgroundWorkScheduled, false);
    assert.deepEqual(opened, []);
  });

  it("uses network-first for navigations with offline fallback", () => {
    assert.match(sw, /request\.mode === "navigate"/);
    assert.match(sw, /offline\.html/);
    assert.match(sw, /fetch\(request\)/);
  });

  it("does not persist query-bearing or private/no-store navigation responses", async () => {
    async function runNavigation(url, cacheControl) {
      const listeners = new Map();
      const saved = new Map();
      saved.set(url, new Response("cached previous copy"));
      const cache = {
        async put(request, response) {
          saved.set(request.url, response);
        },
        async delete(request) {
          saved.delete(request.url);
        },
        async match(request) {
          return saved.get(request.url);
        },
      };
      const caches = {
        async open() {
          return cache;
        },
        async match() {
          return undefined;
        },
        async keys() {
          return [];
        },
      };
      const self = {
        location: new URL("https://app.example.test/sw.js"),
        clients: { claim: async () => {} },
        addEventListener(name, handler) {
          listeners.set(name, handler);
        },
        skipWaiting: async () => {},
      };
      runInNewContext(sw, { self, caches, URL, fetch: async () =>
        new Response("<html>page</html>", {
          status: 200,
          headers: { "Cache-Control": cacheControl },
        }),
      });

      let responsePromise;
      listeners.get("fetch")({
        request: { method: "GET", mode: "navigate", url },
        respondWith(promise) {
          responsePromise = promise;
        },
      });
      const response = await responsePromise;
      return { response, cachedUrls: [...saved.keys()] };
    }

    const queryPage = await runNavigation(
      "https://app.example.test/?session=synthetic-private-marker",
      "public, max-age=3600",
    );
    assert.equal(queryPage.response.status, 200);
    assert.deepEqual(queryPage.cachedUrls, []);

    const privatePage = await runNavigation(
      "https://app.example.test/privacy/",
      "private, no-store",
    );
    assert.equal(privatePage.response.status, 200);
    assert.deepEqual(privatePage.cachedUrls, []);
  });

  it("keeps stale-while-revalidate cache writes alive after returning a cached response", () => {
    assert.match(sw, /event\.waitUntil\(networkResponsePromise/);
    assert.match(sw, /await cache\.put\(request, response\.clone\(\)\)/);
  });

  it("never intercepts cross-origin requests (ads/analytics stay network-only)", () => {
    assert.match(sw, /url\.origin !== self\.location\.origin/);
  });

  it("app registers the worker only when the pwa feature flag is on", async () => {
    const { SITE_CONFIG } = await import("../../assets/js/config.js");
    assert.equal(SITE_CONFIG.features.pwa, true);
    const app = readFileSync(new URL("assets/js/app.js", root), "utf8");
    assert.ok(app.includes("SITE_CONFIG.features.pwa"));
    assert.ok(!/"\/sw\.js"/.test(app), "must resolve sw path via import.meta.url, not root-absolute");
  });
});

function createInstallHarness() {
  const windowListeners = new Map();
  const buttonListeners = new Map();
  const button = {
    hidden: true,
    disabled: false,
    addEventListener(name, handler) {
      buttonListeners.set(name, handler);
    },
    async click() {
      await buttonListeners.get("click")?.();
    },
  };
  const status = { hidden: true, textContent: "" };
  const documentRef = {
    querySelector(selector) {
      return selector === "#install-pwa" ? button : selector === "#install-pwa-status" ? status : null;
    },
  };
  const windowRef = {
    addEventListener(name, handler) {
      windowListeners.set(name, handler);
    },
    dispatch(name, event = {}) {
      windowListeners.get(name)?.(event);
    },
  };
  return { button, status, windowRef, documentRef };
}

describe("browser PWA install prompt", () => {
  it("keeps the action hidden until a browser offers installation", () => {
    const harness = createInstallHarness();
    initPwaInstallPrompt(harness);
    harness.windowRef.dispatch("beforeinstallprompt", {});
    assert.equal(harness.button.hidden, true);
    assert.equal(harness.status.hidden, true);
  });

  it("prompts only after the learner activates the button and announces acceptance", async () => {
    const harness = createInstallHarness();
    initPwaInstallPrompt(harness);
    let prevented = false;
    let promptCount = 0;
    harness.windowRef.dispatch("beforeinstallprompt", {
      preventDefault() { prevented = true; },
      async prompt() { promptCount += 1; },
      userChoice: Promise.resolve({ outcome: "accepted" }),
    });

    assert.equal(prevented, true);
    assert.equal(harness.button.hidden, false);
    await harness.button.click();
    await harness.button.click();
    assert.equal(promptCount, 1);
    assert.equal(harness.button.hidden, true);
    assert.equal(harness.status.hidden, false);
    assert.match(harness.status.textContent, /diterima/i);
  });

  it("announces dismissal and installation without storing or sending state", async () => {
    const harness = createInstallHarness();
    initPwaInstallPrompt(harness);
    harness.windowRef.dispatch("beforeinstallprompt", {
      preventDefault() {},
      async prompt() {},
      userChoice: Promise.resolve({ outcome: "dismissed" }),
    });
    await harness.button.click();
    assert.match(harness.status.textContent, /dibatalkan/i);

    harness.windowRef.dispatch("appinstalled");
    assert.equal(harness.button.hidden, true);
    assert.match(harness.status.textContent, /sudah dipasang/i);
  });
});

describe("cache headers", () => {
  const headers = readFileSync(new URL("_headers", root), "utf8");

  it("does not serve immutable caching for unversioned assets", () => {
    const assetsSection = headers.split("/assets/*")[1]?.split(/\n\/[^\n]*/)[0] ?? "";
    assert.ok(assetsSection.includes("must-revalidate"), "assets must revalidate");
    assert.ok(!assetsSection.includes("immutable"), "unversioned assets must not be immutable");
    assert.ok(!headers.includes("max-age=31536000"), "one-year cache removed entirely");
  });

  it("keeps sw.js uncacheable and secures responses", () => {
    assert.match(headers, /\/sw\.js[\s\S]*?no-cache/);
    assert.match(headers, /X-Content-Type-Options: nosniff/);
    assert.match(headers, /Referrer-Policy:/);
  });
});

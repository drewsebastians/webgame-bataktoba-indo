/* Service worker - Batak Toba Play
 * Strategies:
 *   - navigations (HTML): network-first, cache fallback, offline.html last resort
 *   - /assets/* + /data/published/*: stale-while-revalidate
 *   - everything else (incl. future ads/analytics hosts): network only
 * This application's old caches are deleted on activation. Bump CACHE_VERSION
 * whenever the offline shell or caching behavior changes.
 */

const APP_CACHE_PREFIX = "btp-";
const CACHE_VERSION = "btp-f7173a080e3d";
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const PRECACHE_URLS = ["./", "./offline.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(APP_CACHE_PREFIX) && key !== SHELL_CACHE && key !== RUNTIME_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isRuntimeCacheable(url) {
  return (
    url.search === "" &&
    (url.pathname.startsWith("/assets/") ||
      url.pathname.startsWith("/data/published/") ||
      url.pathname.endsWith(".webmanifest"))
  );
}

function isCacheableResponse(response) {
  if (!response.ok) return false;
  const cacheControl = response.headers.get("Cache-Control") ?? "";
  return !/(?:^|,)\s*(?:private|no-store)\b/i.test(cacheControl);
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return; // ads/analytics: never intercepted

  if (request.mode === "navigate") {
    const networkResponsePromise = fetch(request).then(async (response) => {
      const cache = await caches.open(SHELL_CACHE);
      if (url.search === "" && isCacheableResponse(response)) {
        await cache.put(request, response.clone());
      } else {
        // Query strings and private/no-store responses may contain user state.
        // Clear any older copy so it cannot be restored by a later offline visit.
        await cache.delete(request);
      }
      return response;
    });
    event.respondWith(
      networkResponsePromise.catch(async () => {
        const cached = await caches.match(request);
        return cached ?? (await caches.match("./offline.html")) ?? Response.error();
      }),
    );
    return;
  }

  if (isRuntimeCacheable(url)) {
    // stale-while-revalidate; keep background refresh alive until its cache write finishes.
    const cachePromise = caches.open(RUNTIME_CACHE);
    const networkResponsePromise = cachePromise.then(async (cache) => {
      const response = await fetch(request);
      if (isCacheableResponse(response)) await cache.put(request, response.clone());
      else await cache.delete(request);
      return response;
    });
    event.waitUntil(networkResponsePromise.then(() => undefined).catch(() => undefined));
    event.respondWith(
      cachePromise
        .then(async (cache) => {
          const cached = await cache.match(request);
          if (cached) return cached;
          try {
            return await networkResponsePromise;
          } catch {
            return Response.error();
          }
        })
        .catch(() => Response.error()),
    );
  }
  // else: plain network request, no interception
});

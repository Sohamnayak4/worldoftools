// worldof.tools service worker.
//
// Keeps the site's own pages and code on this device, so a tool that was
// used before keeps working without a connection. It only ever stores
// what the site itself sends. Your files are never fetched from the
// network, so they never pass through here and are never stored.
//
// Pages: network first, so a visitor online always gets the latest page.
// The saved copy is used only when the network fails.
// Code in /_next/static: cache first. Those file names change with every
// release, so a saved copy is never out of date.
//
// Worker scripts are never touched. Next.js starts every tool engine from
// one loader file and tells it which engine to load in the part of the
// address after #. The cache ignores that part, so a saved loader would
// start the engine of the first tool used for every later tool. Version 1
// did exactly that, so its caches are deleted.

const VERSION = "v2";
const PAGES = `pages-${VERSION}`;
const ASSETS = `assets-${VERSION}`;
const MAX_PAGES = 60;
const MAX_ASSETS = 400;

const OFFLINE_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>You are offline</title><style>body{margin:0;background:#16181D;color:#E8E6E1;font:16px/1.5 system-ui,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:16px}main{max-width:32rem}h1{font-size:1.5rem;margin:0 0 .5rem}p{color:#9A9FA8;margin:0 0 .75rem}a{color:#F2B84B}</style></head><body><main><h1>You are offline</h1><p>This page has not been opened on this device before, so it is not saved here.</p><p>Tools you have used before on this device still work offline. Connect to the internet to open this one.</p><p><a href="/">Go to the home page</a></p></main></body></html>`;

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = [PAGES, ASSETS];
      const names = await caches.keys();
      await Promise.all(names.filter((name) => !keep.includes(name)).map((name) => caches.delete(name)));
      await self.clients.claim();
    })(),
  );
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  // Oldest entries come first.
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

async function pageFirstFromNetwork(request) {
  const url = new URL(request.url);
  // One saved copy per page, whatever its query string.
  const key = url.origin + url.pathname;
  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") {
      const cache = await caches.open(PAGES);
      await cache.put(key, response.clone());
      trim(PAGES, MAX_PAGES);
    }
    return response;
  } catch {
    const saved = await caches.match(key);
    if (saved) return saved;
    return new Response(OFFLINE_HTML, {
      status: 503,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }
}

async function assetFromCache(request) {
  const saved = await caches.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok && response.type === "basic") {
    const cache = await caches.open(ASSETS);
    await cache.put(request, response.clone());
    trim(ASSETS, MAX_ASSETS);
  }
  return response;
}

async function fileFromNetwork(request) {
  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") {
      const cache = await caches.open(ASSETS);
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    const saved = await caches.match(request);
    if (saved) return saved;
    throw new Error("offline");
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  // Worker scripts go straight to the network. See the note at the top.
  if (request.destination === "worker" || request.destination === "sharedworker") return;
  const url = new URL(request.url);
  // Only this site. Analytics and anything else go straight to the network.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/_vercel/")) return;
  if (url.pathname === "/sw.js") return;

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(assetFromCache(request));
    return;
  }
  if (request.mode === "navigate") {
    event.respondWith(pageFirstFromNetwork(request));
    return;
  }
  // Icons, the manifest and other small site files.
  if (/\.(png|svg|ico|webmanifest|woff2?)$/.test(url.pathname) || url.pathname === "/manifest.webmanifest") {
    event.respondWith(fileFromNetwork(request));
  }
  // Everything else, such as page data for in-app navigation, is left to
  // the network. When that fails offline, Next.js loads the page in full,
  // which the navigate rule above answers from the saved copy.
});

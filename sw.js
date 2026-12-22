// The BuoyBoat service worker: versioned assets and offline navigation.
const CACHE = "buoyboat-v15";
const SHELL = ["/", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png", "/assets/tbb-main.f179cc52d5b9.css", "/assets/tbb-app.9b549834dc85.js", "/assets/tbb-retirement.9d8fb4001587.js", "/assets/tbb-ui.5f7a859ed293.js"];
const VERSIONED = /^\/assets\/(?:tbb-(?:main|app|ui|retirement)\.[a-f0-9]{12}\.(?:css|js)|tbb-demo\/s\d+-[a-f0-9]{12}\.jpg)$/;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await Promise.all(SHELL.map(async p => {
      const req = new Request(new URL(p, self.location.origin), { credentials: "omit", cache: "reload" });
      const res = await fetch(req);
      if (!res.ok) throw new Error("Public shell resource unavailable");
      if (publicResponse(res)) await c.put(req, res);
    }));
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("buoyboat-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Only the public static app shell can enter Cache Storage. Do not intercept
// query-string URLs (auth callbacks, chat deep links, etc.), API paths or
// requests carrying an Authorization header. No private response caching.
const PUBLIC_PAGES = new Set(["/", "/index.html", "/about/", "/contact/", "/privacy/", "/terms/", "/returns/", "/guides/",
  "/guides/antifouling-bottom-paint/", "/guides/boat-washing-tips/", "/guides/hurricane-prep-florida/",
  "/guides/pre-departure-checklist/", "/guides/racor-fuel-filter/"]);
const STATIC = new Set([...SHELL.filter(p => p !== "/"), "/assets/hero-yacht.jpg", "/qr.png"]);
function publicResponse(res) {
  return res.ok && res.type === "basic" && !res.redirected &&
    !/(?:^|,)\s*(?:private|no-store|no-cache)(?:\s*(?:=|,|$))/i.test(res.headers.get("Cache-Control") || "") &&
    !(res.headers.get("Vary") || "").split(",").some(v => /^(cookie|authorization|\*)$/i.test(v.trim()));
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const nav = req.mode === "navigate";
  if (url.search || req.headers?.has("Authorization")) return;
  if (nav ? !PUBLIC_PAGES.has(url.pathname) : !(STATIC.has(url.pathname) || VERSIONED.test(url.pathname))) return;
  const key = nav ? url.origin + url.pathname : req;
  e.respondWith((async () => {
    // If storage is unavailable, still try the network.
    const cache = await caches.open(CACHE).catch(() => null);
    const match = async k => cache ? cache.match(k).catch(() => undefined) : undefined;
    if (!nav && VERSIONED.test(url.pathname) && !url.search) {
      const cached = await match(key);
      if (cached) return cached;
    }
    try {
      const res = nav ? await fetch(req.url, { cache: "no-cache", credentials: "omit" }) : await fetch(req, { credentials: "omit" });
      if (cache && publicResponse(res)) {
        try { await cache.put(key, res.clone()); } catch (_) { /* storage may be full */ }
      }
      return res;
    } catch (_) {
      const cached = await match(key);
      if (cached) return cached;
      if (nav) {
        const home = await match("/");
        if (home) return home;
      }
      // Never return HTML in place of a missing JS, CSS or image.
      return new Response("Offline; resource unavailable.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
  })());
});

// Notifications: show a new-message notice, and open that conversation when it is tapped.
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : "" }; }
  const title = d.title || "The BuoyBoat";
  e.waitUntil(Promise.all([
    self.registration.showNotification(title, {
      body: d.body || "",
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-192.png",
      tag: d.tag || "buoyboat",
      renotify: true,
      data: { url: d.url || "/" }
    }),
    self.navigator && self.navigator.setAppBadge ? self.navigator.setAppBadge().catch(() => {}) : null
  ]));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/", self.location.origin);
  if (url.origin !== self.location.origin) return;
  const cid = url.searchParams.get("chat");
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    const win = list.find(c => new URL(c.url).origin === self.location.origin);
    if (win) {
      if (cid) win.postMessage({ type: "open-chat", cid });
      return win.focus();
    }
    return self.clients.openWindow(url.href);
  }));
});

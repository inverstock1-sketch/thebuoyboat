// The BuoyBoat service worker: lets the site install as an app and open offline.
// Only same-origin GET requests are handled. Supabase and other sites go straight to the network.
const CACHE = "buoyboat-v5";
const SHELL = ["/", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Network first, so people always get the newest version; the cache is only a fallback when offline.
  // Pages are cached by path (so /privacy/ never replaces the home page in the cache).
  const key = req.mode === "navigate" ? url.origin + url.pathname : req;
  e.respondWith(
    // Pages skip the browser's HTTP cache, so the installed app shows a new version right away.
    (req.mode === "navigate" ? fetch(req.url, { cache: "no-cache", credentials: "same-origin" }) : fetch(req)).then(res => {
      if (res.ok && res.type === "basic") {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(key, copy));
      }
      return res;
    }).catch(() => caches.match(key).then(r => r || caches.match("/")))
  );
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

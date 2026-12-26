/* Тез очилиш ва интернетсиз ишлаш. Кешга ёзиш бу ерда эмас, index.html даги keep() да (саҳифа тўлиқ очилгандан кейин).
   til/*.js?v=, quron/*.js?v=, app.js?v= — манзилида нусха рақами бор, шунинг учун кешдан берилади.
   index.html — доим аввал тармоқдан; тармоқ йўқ ёки 3 сонияда жавоб бермаса, кешдагиси. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url), root = new URL(self.registration.scope).pathname;
  if (q.method !== "GET" || u.origin !== self.location.origin) return;
  const kesh = (k) => caches.open("qiroat").then((c) => c.match(k)).catch(() => undefined);
  if (u.search.startsWith("?v=") && (u.pathname === root + "app.js" || u.pathname.startsWith(root + "til/") || u.pathname.startsWith(root + "quron/"))) {
    e.respondWith(kesh(q.url).then((r) => r || fetch(q)));
  } else if (q.mode === "navigate" && (u.pathname === root || u.pathname === root + "index.html")) {
    const net = fetch(q.url, { cache: "no-cache", credentials: "same-origin" });
    e.respondWith(kesh(u.pathname).then((old) => old
      ? Promise.race([net.then((r) => r.ok ? r : old), new Promise((f) => setTimeout(f, 3000, old))]).catch(() => old)
      : net));
  }
});

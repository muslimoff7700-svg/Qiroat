/* Тез очилиш ва интернетсиз ишлаш. Кешга ёзиш бу ерда эмас, index.html даги keep() да (саҳифа тўлиқ очилгандан кейин).
   til/*.js?v=, quron/*.js?v=, app.js?v= — манзилида нусха рақами бор (index.html, fUrl), шунинг учун кешдан берилади.
   index.html — доим аввал тармоқдан; тармоқ йўқ ёки 1 сонияда жавоб бермаса, кешдагиси (янги нусха чиққан бўлса, index.html даги check() «Янгилаш» тугмасини чиқаради). */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url), root = new URL(self.registration.scope).pathname;
  if (q.method !== "GET" || u.origin !== self.location.origin) return;
  const sir = u.pathname === root + "siroj.html" || u.pathname.startsWith(root + "siroj/"); /* «Сирожийя» — алоҳида илова, ўз кеши бор (siroj.html, keep) */
  const kesh = (k) => (u.pathname === root + "tg.js" ? caches.match(k) /* tg.js иккала кешда ҳам бўлиши мумкин */ : caches.open(sir ? "siroj" : "qiroat").then((c) => c.match(k))).catch(() => undefined);
  if (u.search.startsWith("?v=") && (u.pathname === root + "app.js" || u.pathname === root + "tg.js" || u.pathname.startsWith(root + "til/") || u.pathname.startsWith(root + "quron/") || u.pathname.startsWith(root + "siroj/"))) {
    e.respondWith(kesh(q.url).then((r) => r || fetch(q)));
  } else if (q.mode === "navigate" && (u.pathname === root || u.pathname === root + "index.html" || u.pathname === root + "siroj.html")) {
    const net = fetch(q.url, { cache: "no-cache", credentials: "same-origin" });
    /* ?v= ли манзил — янгилаш (index.html, go): унда эскиси фақат тармоқ бўлмаса берилади */
    e.respondWith(kesh(u.pathname).then((old) => old
      ? Promise.race([net.then((r) => r.ok ? r : old)].concat(u.searchParams.has("v") ? [] : new Promise((f) => setTimeout(f, 1000, old)))).catch(() => old)
      : net));
  }
});

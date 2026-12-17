// «Запам'ятовувач» гри (service worker): коли інтернет є — зберігає всі файли гри на телефоні,
// коли інтернету нема — віддає їх із пам'яті. Тож гра відкривається й без інтернету.
// Нову версію гри він теж підхоплює: спершу пробує інтернет, а з пам'яті бере лише якщо інтернету нема.
const CACHE = "night-tower-v89";
const CORE = ["./", "rank.js", "index.html", "style.css", "manifest.json", "icon-192.png", "icon-512.png",
  "js/main.js", "js/engine.js", "js/config.js", "js/meta.js", "js/assets.js",
  // друга гра — «Стрибок у ритмі»
  "hub/", "hub/index.html",
  "rhythm/", "rhythm/index.html", "rhythm/style.css",
  "rhythm/js/main.js", "rhythm/js/engine.js", "rhythm/js/levels.js", "rhythm/js/gen.js", "rhythm/js/music.js", "rhythm/js/save.js",
  // третя гра — «Битва фарбою»
  "paint/", "paint/index.html", "paint/style.css",
  "paint/js/main.js", "paint/js/engine.js", "paint/js/layout.js", "paint/js/sound.js",
  // четверта гра — Block Factory (збирається в ~/block-factory: ./telegram.sh)
  "factory/", "factory/index.html", "factory/game.js", "factory/game.css",
  // п'ята гра — «Плитки в небі» (збирається в ~/plytky: ./telegram.sh)
  "tiles/", "tiles/index.html", "tiles/game.js", "tiles/game.css",
  // шоста гра — «Залізні роботи» (код просто тут, у webapp/robots)
  "robots/", "robots/index.html", "robots/style.css",
  "robots/js/main.js", "robots/js/game.js", "robots/js/art.js", "robots/js/font.js", "robots/js/bench.js", "robots/img/aks.png",
  // сьома гра — «Холодна вершина» (збирається в ~/summit: ./telegram.sh)
  "summit/", "summit/index.html", "summit/game.js", "summit/game.css"];
// сторінка (адреса, що закінчується на «/») → її index.html; так кожна гра відкриває саму себе
const pageKey = url => (url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname);
const TG_SCRIPT = "https://telegram.org/js/telegram-web-app.js";
const WAIT_MS = 4000;      // слабкий інтернет: довше 4 с не чекаємо — беремо з пам'яті

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE.map(u => new Request(u, { cache: "reload" })));
    // усі текстури — список береться з js/assets.js
    const txt = await (await fetch("js/assets.js", { cache: "reload" })).text();
    const names = JSON.parse(txt.match(/\[[^\]]*\]/)[0]);
    await cache.addAll(names.map(n => new Request(`assets/${n}.png`, { cache: "reload" })));
    try { await cache.put(TG_SCRIPT, await fetch(TG_SCRIPT, { mode: "no-cors" })); } catch {}
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const ours = url.origin === self.location.origin || req.url.startsWith(TG_SCRIPT);
  if (!ours) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // свої файли — завжди перепитуємо сервер (no-cache), інакше браузер до 10 хв віддає старі рівні з власного кешу
    const fromNet = (url.origin === self.location.origin ? fetch(req.url, { cache: "no-cache", credentials: "same-origin" }) : fetch(req)).then(res => {
      if (res && (res.ok || res.type === "opaque")) {
        const key = url.origin === self.location.origin ? pageKey(url) : req.url;
        cache.put(new Request(new URL(key, self.location.href)), res.clone());
      }
      return res;
    });
    fromNet.catch(() => {});   // без інтернету — не страшно
    const fromCache = () => req.mode === "navigate"
      ? cache.match(new URL(pageKey(url), self.location.href).href)
      : cache.match(req, { ignoreSearch: true });
    try {
      const res = await Promise.race([fromNet, new Promise((_, no) => setTimeout(() => no("slow"), WAIT_MS))]);
      if (res && (res.ok || res.type === "opaque")) return res;
      return (await fromCache()) || res;
    } catch {
      const hit = await fromCache();
      if (hit) return hit;
      return fromNet;        // у пам'яті нема — чекаємо інтернет далі
    }
  })());
});

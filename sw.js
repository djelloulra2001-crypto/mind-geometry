// هندسة العقول للرياضيات — الأستاذ ربوح جلول
// ملاحظة: ارفع رقم النسخة عند كل تعديل على أي ملف حتى يتحدّث التطبيق عند الطلاب.
const CACHE_NAME = "mind-geometry-v1.2";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./logo.jpg",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./MindGeometry.html",
  "./MindGeometry_v0.2_improved.html",
  "./MindGeometry_v0.3_platform.html",
  "./MindGeometry_v0.4_curriculum.html",
  "./MindGeometry_v0.5_smart_bank.html",
  "./MindGeometry_v0.6_rich_bank.html",
  "./MindGeometry_v0.7_complete.html",
  "./MindGeometry_v0.8_navigation.html",
  "./MindGeometry_game_roots_maze.html"
];

self.addEventListener("install", (event) => {
  // نخزّن كل ملف على حدة: غياب ملف واحد لا يُفشل تثبيت التطبيق كله
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(ASSETS_TO_CACHE.map((url) => cache.add(url).catch(() => null)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});

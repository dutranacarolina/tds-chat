const CACHE_NAME = "pwa-cache-v1";
const urlsToCache = ["/", "/index.html", "/main.js"];

// Instalação: guarda os arquivos no cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)),
  );
});

// Intercepta as requisições: tenta pegar do cache, se falhar, vai pra rede
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => response || fetch(event.request)),
  );
});

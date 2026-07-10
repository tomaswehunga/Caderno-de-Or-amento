const CACHE_NOME = "orcamento-cache-v1";
const FICHEIROS = [
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE_NOME).then((cache) => cache.addAll(FICHEIROS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys().then((chaves) =>
      Promise.all(
        chaves
          .filter((chave) => chave !== CACHE_NOME)
          .map((chave) => caches.delete(chave))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (evento) => {
  evento.respondWith(
    caches.match(evento.request).then((resposta) => {
      return (
        resposta ||
        fetch(evento.request)
          .then((res) => {
            const copia = res.clone();
            caches.open(CACHE_NOME).then((cache) => cache.put(evento.request, copia));
            return res;
          })
          .catch(() => caches.match("./index.html"))
      );
    })
  );
});

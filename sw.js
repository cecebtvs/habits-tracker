// Service worker : permet d'installer l'appli et de l'ouvrir sans internet
const CACHE = 'habits-tracker';

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  // On essaie d'abord internet (pour avoir la dernière version),
  // et si ça ne marche pas, on prend la copie gardée en mémoire.
  event.respondWith(
    fetch(event.request)
      .then(function (reponse) {
        const copie = reponse.clone();
        caches.open(CACHE).then(function (cache) {
          cache.put(event.request, copie);
        });
        return reponse;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});

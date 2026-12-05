// Service worker : installation hors ligne (cache versionné).
// Mise en cache à l'installation. La page (index.html) est cherchée d'abord sur Internet pour que
// chaque nouvelle version s'affiche tout de suite ; la copie en cache ne sert qu'hors ligne.
// Images et musiques : « cache d'abord » avec mise à jour en arrière-plan.
// Pour publier une nouvelle version des fichiers, incrémenter VERSION.
const VERSION = 'dbz-v66';
const STATIQUES = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icons/dragonball.webp',
  './music/track-1.mp3',
  './music/track-2.mp3',
  './music/track-3.mp3',
  './img/bg-0.jpg',
  './img/bg-1.jpg',
  './img/bg-2.jpg',
  './img/bg-3.jpg',
  './img/bg-4.jpg',
  './img/card-00.jpg',
  './img/card-01.jpg',
  './img/card-02.jpg',
  './img/card-03.jpg',
  './img/card-04.jpg',
  './img/card-05.jpg',
  './img/card-06.jpg',
  './img/card-07.jpg',
  './img/card-08.jpg',
  './img/card-09.jpg',
  './img/card-10.jpg',
  './img/card-11.jpg',
  './img/card-12.jpg',
  './img/card-13.jpg',
  './img/card-14.jpg',
  './img/card-15.jpg',
  './img/card-16.jpg',
  './img/card-17.jpg',
  './img/card-18.jpg',
  './img/card-19.jpg',
  './img/card-20.jpg',
  './img/card-21.jpg',
  './img/card-22.jpg',
  './img/card-23.jpg',
  './img/card-24.jpg',
  './img/card-25.jpg',
  './img/card-26.jpg',
  './img/card-27.jpg',
  './img/card-28.jpg',
  './img/card-29.jpg',
  './img/card-30.jpg',
  './img/card-31.jpg',
  './img/card-32.jpg',
  './img/card-33.jpg',
  './img/card-34.jpg',
  './img/card-35.jpg',
  './img/card-36.jpg',
  './img/card-37.jpg',
  './img/card-38.jpg',
  './img/card-39.jpg',
  './img/card-40.jpg',
  './img/card-41.jpg',
  './img/card-42.jpg',
  './img/card-43.jpg',
  './img/card-44.jpg',
  './img/card-45.jpg',
  './img/card-46.jpg',
  './img/card-47.jpg',
  './img/card-48.jpg',
  './img/card-49.jpg',
  './img/card-50.jpg',
  './img/card-51.jpg',
  './img/card-52.jpg',
  './img/card-53.jpg',
  './img/card-54.jpg',
  './img/card-55.jpg',
  './img/card-56.jpg',
  './img/card-57.jpg',
  './img/card-58.jpg',
  './img/card-59.jpg',
  './img/card-60.jpg',
  './img/card-61.jpg',
  './img/card-62.jpg',
  './img/card-63.jpg',
  './img/card-64.jpg',
  './img/card-65.jpg',
  './img/card-66.jpg',
  './img/card-67.jpg',
  './img/card-68.jpg',
  './img/card-69.jpg',
  './img/card-70.jpg',
  './img/card-71.jpg',
  './img/card-72.jpg',
  './img/card-73.jpg',
  './img/card-74.jpg',
  './img/card-75.jpg',
  './img/card-76.jpg',
  './img/card-77.jpg',
  './img/card-78.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(c => c.addAll(STATIQUES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(noms => Promise.all(noms.filter(n => n !== VERSION).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  // Seules les requêtes GET du même site sont mises en cache.
  // Les requêtes « Range » (lecture audio) passent directement au réseau.
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin || req.headers.has('range')) return;
  // Page principale : réseau d'abord (toujours la dernière version), cache seulement hors ligne
  const chemin = new URL(req.url).pathname;
  // Version de test « lore/ » : servie directement par le réseau, sans toucher au cache de la version principale
  if (chemin.includes('/lore/')) return;
  if (req.mode === 'navigate' || chemin.endsWith('/') || chemin.endsWith('/index.html')){
    event.respondWith(
      fetch(req.url, { cache: 'no-cache' })
        .then(res => {
          if (res.ok) caches.open(VERSION).then(c => c.put('./index.html', res.clone()));
          return res;
        })
        .catch(() => caches.match('./index.html').then(c => c || caches.match('./')))
    );
    return;
  }
  event.respondWith(
    caches.match(req).then(enCache => {
      const reseau = fetch(req).then(res => {
        if (res.ok) caches.open(VERSION).then(c => c.put(req, res.clone()));
        return res;
      });
      return enCache || reseau;
    }).catch(() => fetch(req))
  );
});

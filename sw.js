// Działanie bez internetu. Najpierw sieć, żeby nowa wersja pojawiała się sama;
// bez sieci albo przy bardzo wolnym połączeniu zapisana kopia.
'use strict';

const CACHE = 'cinco-palavras-v9';
const FILES = [
  './', 'style.css', 'app.js', 'manifest.webmanifest',
  'data/a1.js', 'data/a2.js', 'data/b1.js', 'data/unverified.js', 'data/grammar-a1.js',
  'data/grammar-a1-details-1.js', 'data/grammar-a1-details-2.js', 'data/grammar-a1-details-3.js',
  'data/a1-tematy-1.js', 'data/a1-tematy-2.js', 'data/a1-tematy-3.js', 'data/a1-tematy-4.js',
  'data/a2-tematy-1.js', 'data/a2-tematy-2.js', 'data/b1-tematy-1.js', 'data/b1-tematy-2.js',
  'data/exercises-a1.js', 'data/phonetics.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'
];
const PATIENCE = 4000; // ms

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Pod tym samym adresem github.io mogą działać inne strony, więc usuwamy tylko własne kopie.
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('cinco-palavras-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const key = request.mode === 'navigate' ? './' : request;

  const network = fetch(request.url, { cache: 'no-cache' }).then(async response => {
    if (response.ok) await (await caches.open(CACHE)).put(key, response.clone());
    return response;
  });
  e.waitUntil(network.catch(() => {}));

  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key, { ignoreSearch: true });
    if (!saved) return network;
    const timeout = new Promise(resolve => setTimeout(resolve, PATIENCE, saved));
    return Promise.race([network.then(r => r.ok ? r : saved, () => saved), timeout]);
  })());
});

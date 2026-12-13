const VERSION = 'burst-v13';

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(['./', 'index.html', 'Fredoka-VariableFont_wdth_wght.ttf'])));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k.startsWith('burst-') && k !== VERSION).map(k => caches.delete(k)))));
});

self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request)));
});

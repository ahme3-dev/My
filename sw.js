const CACHE_NAME = 'ert-game-v1';
const assets = [
  '/',
  '/index.html',
  '/Monster.png',
  '/Servants.png',
  '/Claire.png',
  '/Clara.png',
  '/Sprinter.png',
  '/Master.png',
  '/Sage.png',
  '/phantom.png',
  '/Madman.png',
  '/Map.png',
  '/Monster_close.mp3',
  '/Monster_angry.mp3',
  '/Monster_jumpscare.mp3',
  '/Servants_scare.mp3',
  '/Mapsound.mp3',
  '/Claire_breath.mp3',
  '/Walk.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});

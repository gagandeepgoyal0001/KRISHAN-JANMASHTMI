// Krishna Janmashtami Website - Service Worker
// For better performance and offline capability

const CACHE_NAME = 'krishna-janmashtami-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/styles.css',
  '/script.js',
  '/assets/images/krishna-1-baby.png',
  '/assets/images/krishna-2-flute.png',
  '/assets/images/krishna-3-radha.png',
  '/assets/images/krishna-4-raasleela.png',
  '/assets/images/krishna-5-vrindavan.png',
  '/assets/audio/background-flute.mp3',
  '/assets/audio/hare-krishna-bhajan.mp3',
  '/assets/audio/janmashtami-special.mp3',
  '/assets/icons/favicon.ico',
  '/assets/icons/apple-touch-icon.png'
];

// Install Service Worker
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('🕉️ Krishna Website: Cache opened');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch from cache
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Update Service Worker
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            console.log('🕉️ Krishna Website: Deleting old cache');
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

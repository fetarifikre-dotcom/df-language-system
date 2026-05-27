const cacheName = 'df-system-v1';
const assets = [
  './',
  './index.html'
];

// አፑ መጀመሪያ ሲጫን ፋይሎቹን ለማስቀመጥ
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      return cache.addAll(assets);
    }).then(() => self.skipWaiting())
  );
});

// የድሮ Cache ለማጽዳት
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== cacheName) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// ያለ ኢንተርኔት (Offline) አፑን ከሴቭ የተደረገው ፋይል ላይ ለመክፈት
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cachedResponse => {
      return cachedResponse || fetch(e.request);
    })
  );
});
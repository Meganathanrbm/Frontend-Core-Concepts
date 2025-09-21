const CACHE_VERSION = "offline/v3";
const CACHE_FILES = [
  "./index.html",
  "./photo.png",
  "./script.js",
  "./style.css",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      cache.addAll(CACHE_FILES);
    })
  );
});

self.addEventListener("activate", (e) => {
  // clean up the caches which is not used
  e.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key != CACHE_VERSION) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

self.addEventListener("fetch", (e) => {
  // offline support
  // 1. fetch the request
  // 2. update the catch
  // 3. if fetch failed return the caches
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const cloneResponse = res.clone();
        caches.open(CACHE_VERSION).then((cache) => {
          cache.put(e.request, cloneResponse);
        });
        console.log("returning from network");
        return res;
      })
      .catch(() => {
        console.log("Returning from the cache");
        return caches.match(e.request).then((file) => file);
      })
  );
});

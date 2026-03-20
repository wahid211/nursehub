const CACHE_NAME = 'nursehub-v1';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).then(response => {
        if (!response || response.status !== 200) return response;
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
```

3. Click **File → Save As**
4. Navigate to your `nursehub` folder
5. File name: `service-worker.js`
6. Save as type: **All Files**
7. Click **Save**

---

## Step 7 — Edit your `index.html`

Now we need to add 2 small pieces of code to your existing file.

1. Find `index.html` in your `nursehub` folder
2. Right-click it → **Open with → Notepad**
3. Press **Ctrl + F** to open Find
4. Search for this exact text:
```
   <meta charset="UTF-8" />
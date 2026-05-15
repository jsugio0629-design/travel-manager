// Service Worker - 旅行マネージャー Pro v11
// ネットワーク優先（常に最新を取得）
const CACHE_NAME = 'travel-manager-v11-7';

self.addEventListener('install', event => {
  self.skipWaiting(); // 即座に新バージョンに切り替え
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(key => caches.delete(key))) // 全キャッシュを削除
    )
  );
  self.clients.claim();
});

// 常にネットワーク優先。失敗したときだけキャッシュから返す
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        // 成功したらキャッシュに保存して返す
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request)) // オフライン時のみキャッシュ
  );
});

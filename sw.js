/* 우리아이 컴퓨터 서비스 워커
   - 앱 화면(index.html)과 설정(config.json)은 항상 인터넷에서 먼저 받아 최신으로 유지하고,
     인터넷이 끊기면 마지막으로 받아 둔 것을 씁니다.
   - 아이콘, 스킨 그림, 글꼴은 한 번 받으면 아이패드에 저장해 두고 씁니다.
   - 관리 페이지(admin.html)와 GitHub API는 저장하지 않습니다. */
var CACHE = 'kidpc-v1';
var CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function save(key, res) {
  if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(key, copy); }); }
  return res;
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (/admin\.html$/.test(url.pathname)) return;
    var isConfig = /config\.json$/.test(url.pathname);
    var isPage = req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname);
    if (isConfig || isPage) {
      var key = isConfig ? 'config.json' : 'index.html';
      e.respondWith(
        fetch(new Request(req.url, { cache: 'no-store' }))
          .then(function (res) { return save(key, res); })
          .catch(function () { return caches.match(key).then(function (m) { return m || caches.match('./'); }); })
      );
      return;
    }
    e.respondWith(caches.match(req).then(function (m) {
      return m || fetch(req).then(function (res) { return save(req, res); });
    }));
    return;
  }

  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(function (m) {
      var net = fetch(req).then(function (res) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); return res; }).catch(function () { return m; });
      return m || net;
    }));
  }
});

/* 國文教學網快取程式（Service Worker，V353 教學網、V355 小老師 t/ 與無腦上課 tn/，2026-12-24 老師：加速）
 * 這個站上課投影在用，所以「正確」優先，分三種：
 *   1. 網址帶內容指紋的檔（?v=8 碼，tools/build.py 產生）：算 SHA-256，對得上才存；存了就直接用，不必再問網站。
 *   2. 圖片、字型、聲音：先用存的，同時背景核對，有換圖下一次就是新的。
 *   3. 其他（網頁、講稿、沒有指紋的 js/css/json）：先問網站拿最新的；1.5 秒內沒抓完或斷網，才用存的（新版在背景抓完，下次就是新的）。
 * 不碰：成績 score/、後台與中繼站、POST、聲音影片分段下載。
 * 快取名稱一律 rayoclass- 開頭（rayo0113.github.io 底下各網站共用儲存空間，不要刪到別人的）。
 * 要整個停用：把本檔換成「install 時 skipWaiting、activate 時刪 rayoclass- 快取並 registration.unregister()」再推送。 */
'use strict';
var CACHE = 'rayoclass-files-v1', WAIT = 1500;
var CDN = { 'cdn.jsdelivr.net': 1, 'fonts.googleapis.com': 1, 'fonts.gstatic.com': 1 };
var ROOT = new URL('./', self.location.href), running = {};

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('rayoclass-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* 回傳 { key, kind }：hash＝有指紋、media＝圖片字型聲音、cdn＝外部套件字型、page＝其他；不管的回 null */
function plan(url, nav) {
  var u = new URL(url); u.hash = '';
  if (u.origin !== ROOT.origin) return CDN[u.hostname] ? { key: u.href, kind: u.hostname === 'fonts.googleapis.com' ? 'media' : 'cdn' } : null;
  if (u.pathname.indexOf(ROOT.pathname) !== 0) return null;
  var p = u.pathname.slice(ROOT.pathname.length);
  if (/^score\//.test(p) || p === 'sw.js') return null;
  if (nav || /(^|\/)$|\.html$/.test(p)) { u.search = ''; u.pathname = u.pathname.replace(/index\.html$/, ''); return { key: u.href, kind: 'page' }; }
  if (/\.(js|css|woff2?)$/.test(p) && /^\?v=[0-9a-f]{8}$/.test(u.search)) return { key: u.href, kind: 'hash', v: u.search.slice(3) };
  if (/^\?t=\d+$/.test(u.search)) u.search = '';           /* 無腦上課抓講稿時加的時間，每次不同，不能當檔名 */
  return { key: u.href, kind: /\.(webp|png|jpe?g|gif|svg|woff2?|wav|mp3)$/i.test(p) ? 'media' : 'page' };
}
function find(key) { return caches.open(CACHE).then(function (c) { return c.match(key); }).catch(function () {}); }
function sha8(r) {
  return r.arrayBuffer().then(function (b) { return crypto.subtle.digest('SHA-256', b); }).then(function (h) {
    return [].map.call(new Uint8Array(h, 0, 4), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  });
}
/* 存起來；同一個檔最多留兩個版本（舊網頁還可能用到上一版） */
function save(p, r) {
  return caches.open(CACHE).then(function (c) {
    return c.put(p.key, r).then(function () {
      if (p.kind !== 'hash') return;
      return c.keys(p.key, { ignoreSearch: true }).then(function (qs) { return Promise.all(qs.slice(0, -2).map(function (q) { return c.delete(q); })); });
    });
  }).catch(function () {});   /* 空間滿了：照常顯示，只是沒存 */
}
/* 從網路拿。回傳的 promise 一收到就給畫面用；存檔另外跑（.saved） */
function pull(p, fresh) {
  if (running[p.key]) return running[p.key];
  var own = p.key.indexOf(ROOT.origin) === 0, ok;
  var job = fetch(p.key, { mode: 'cors', credentials: own ? 'same-origin' : 'omit', cache: fresh ? 'no-cache' : 'default' });
  job.saved = job.then(function (r) {
    if (own && (r.status === 404 || r.status === 410)) return caches.open(CACHE).then(function (c) { return c.delete(p.key); });
    if (r.status !== 200 || r.redirected) return;
    var a = r.clone();
    if (p.kind !== 'hash') return save(p, a);
    var b = r.clone();
    return sha8(a).then(function (h) { if (h === p.v) return save(p, b); });   /* 剛上線時網站可能還給舊檔：對不上就不存 */
  }).catch(function () {}).then(function () { delete running[p.key]; });
  running[p.key] = job;
  return job;
}
function give(r, nav) { return r.redirected && nav ? Response.redirect(r.url, 302) : r.clone(); }

self.addEventListener('fetch', function (e) {
  var q = e.request, nav = q.mode === 'navigate';
  if (q.method !== 'GET' || q.headers.has('range')) return;
  var p = plan(q.url, nav); if (!p) return;
  var hit = find(p.key);
  if (p.kind !== 'page') {
    e.respondWith(hit.then(function (r) {
      if (r) return r;
      var j = pull(p, false); e.waitUntil(j.saved);
      return j.then(function (n) { return give(n, nav); });
    }));
    if (p.kind === 'media') e.waitUntil(hit.then(function (r) {
      var at = r && Date.parse(r.headers.get('date') || '');
      if (r && !(at && Date.now() - at < 6e5)) return pull(p, true).saved;
    }));
    return;
  }
  var job = pull(p, true); e.waitUntil(job.saved);
  e.respondWith(hit.then(function (old) {
    if (!old) return job.then(function (n) { return give(n, nav); });
    return new Promise(function (res) {
      var t = setTimeout(function () { res(old); }, WAIT);
      var bad = function () { clearTimeout(t); res(old); };
      job.then(function (n) {
        if (n.status >= 500) return bad();
        var g = give(n, nav);                                      /* 要整個檔抓完才算（網路慢時常常是開頭快、內容拖很久） */
        return n.clone().arrayBuffer().then(function () { clearTimeout(t); res(g); });
      }).catch(bad);
    });
  }));
});

/* 第一次打開時檔案是在本程式啟動前載入的：由網頁把清單交過來，補存一份 */
self.addEventListener('message', function (e) {
  var d = e.data || {}; if (d.rayo !== 'have') return;
  e.waitUntil((d.urls || []).reduce(function (w, u) {
    return w.then(function () {
      var p = plan(u); if (!p) return;
      return find(p.key).then(function (r) { if (!r) return pull(p, false).saved; }).catch(function () {});
    });
  }, Promise.resolve()));
});

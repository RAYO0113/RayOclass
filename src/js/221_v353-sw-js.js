/* V353（12/24 老師：國文教學網也加速）：sw.js 把看過的檔案存在這台平板／電腦，下次打開只要拿網頁本身；斷網也開得起來。
   只在教學網首頁啟用（學生版課文頁、分享站會共用這支程式，不啟用）；本機測試要加 ?swtest 才啟用，免得影響改版檢查。 */
(function () {
  var sw = navigator.serviceWorker; if (!sw || window.top !== window) return;
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (local ? !/[?&]swtest\b/.test(location.search) : !/^\/RayOclass\/(index\.html)?$/.test(location.pathname)) return;
  function go() {
    sw.register('sw.js', { updateViaCache: 'none' }).then(function () { return sw.ready; }).then(function (reg) {
      setTimeout(function () {
        if (!reg.active) return;
        reg.active.postMessage({ rayo: 'have', urls: [location.origin + location.pathname].concat(performance.getEntriesByType('resource').map(function (r) { return r.name; })) });
      }, 3000);
    }).catch(function () {});
  }
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
})();

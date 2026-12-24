(function () {
  /* V360（2026-12-24 老師：「製作新的長卷統整頁，放在課後統整」）
     〈桃花源記〉課文頁「統整」籤頁 →「開啟理想世界長卷」：把 hj/lx.html 蓋在畫面最上層。
     蓋版用 188_v240-l7-tabs-js 的 #l7-anim（樣式在 182），長卷裡「✕ 回課文」送 lbClose，由 188 關掉。
     按鈕寫在課檔 07.js extras.supplement「課後統整·理想世界」，平常 hidden；有這支程式的地方（教學網站）才顯示（樣式 206_v360-lx-css）。 */
  window.lxOpen = function () {
    if (document.getElementById('l7-anim')) return;
    var box = document.createElement('div');
    box.id = 'l7-anim';
    box.innerHTML = '<iframe src="hj/lx.html" title="理想世界長卷" allow="fullscreen"></iframe>';
    (document.fullscreenElement || document.body).appendChild(box);
    setTimeout(function () { var f = box.querySelector('iframe'); if (f) f.focus(); }, 300);
  };
})();

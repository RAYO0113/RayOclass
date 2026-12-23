/* V352 夜讀展卷：書案的天色跟著這一課的封面畫走；手機頁籤自動捲到現在這一格。
   只讀資料、不寫 localStorage。封面圖縮到極小再放大＝模糊，不用 CSS blur，平板不耗電。 */
(function () {
  'use strict';
  var sky = document.createElement('div'); sky.id = 'jn-sky'; sky.setAttribute('aria-hidden', 'true'); sky.innerHTML = '<i></i><i></i>';
  document.body.insertBefore(sky, document.body.firstChild);
  var L = sky.children, at = 0, now = '', DEF = 'img/ui/bg/1-fuguang-dark.webp';
  function paint(src) {
    if (src === now) return; now = src;
    var im = new Image();
    im.onload = function () {
      if (src !== now) return;
      var a = document.createElement('canvas'), b = document.createElement('canvas');
      a.width = 20; a.height = 14; b.width = 160; b.height = 112;
      a.getContext('2d').drawImage(im, 0, 0, 20, 14);
      var g = b.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(a, 0, 0, 160, 112);
      at = 1 - at; L[at].style.backgroundImage = 'url(' + b.toDataURL('image/jpeg', .85) + ')';
      L[at].className = 'on'; L[1 - at].className = '';
    };
    im.src = src;
  }
  function sync() {
    var h = document.querySelector('#wk-slide-area .my-home .my-host');
    var k = h ? h.getAttribute('data-my') : (typeof wkSlides !== 'undefined' && wkSlides[wkIdx] && wkSlides[wkIdx].key) || document.body.getAttribute('data-wk');
    paint((k && window.myBg && window.myBg(k)) || DEF);
  }
  function tab() {
    var s = document.getElementById('wk-sections'), b = s && s.querySelector('.wk-sec-active');
    if (b && s.scrollWidth > s.clientWidth + 4) s.scrollLeft = b.offsetLeft - s.offsetLeft - (s.clientWidth - b.offsetWidth) / 2;
  }
  var q = 0; function later() { if (q) return; q = setTimeout(function () { q = 0; sync(); tab(); }, 30); }
  ['wk-slide-area', 'wk-sections'].forEach(function (id) { var el = document.getElementById(id); if (el) new MutationObserver(later).observe(el, { childList: true, subtree: id === 'wk-sections', attributes: id === 'wk-sections', attributeFilter: id === 'wk-sections' ? ['class'] : undefined }); });
  sync();
})();

/* V328（12/16 老師）：課文旁常駐補充卡（不用點開，學生邊讀邊參考）。
   資料：課檔 textPages[頁].lines[行].side = [{ n:名字, img:圖片路徑, t:說明 }, …]（第八課人物）。
         選用：k＝卡片標題（預設「人物」，〈鬼頭刀〉用「補充」）；w:1＝課本插圖，整張顯示、不裁圓、不寫「圖為示意圖」。
   做法：在那一行「前面」插一個靠右浮動的 aside（不放進 .tp-line 裡，避免影響畫筆／螢光筆的字元位置）。
   一般畫面 #wk-slide-area 與全螢幕 #wkfs-body 都掛。 */
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function card(it) {
    return '<div class="sd-card">' + (it.img ? '<img class="sd-img' + (it.w ? ' sd-wide' : '') + '" src="' + esc(it.img) + '" alt="' + esc(it.n) + (it.w ? '">' : '（示意圖）">') : '') +
      '<div class="sd-tx"><b class="sd-n">' + esc(it.n) + '</b><div class="sd-t">' + it.t + '</div></div></div>';
  }
  function inject(area) {
    if (!area || typeof wkSlides === 'undefined') return;
    var s = wkSlides && wkSlides[wkIdx];
    if (!s || s.type !== 'textpage' || !s.page || !s.page.lines) return;
    var body = area.querySelector('.wks-textpage .tp-body');
    if (!body || body.getAttribute('data-sd')) return;
    var any = false;
    s.page.lines.forEach(function (L, li) {
      if (!L || !L.side || !L.side.length) return;
      var line = body.querySelector('.tp-line[data-li="' + li + '"]');
      if (!line) return;
      var a = document.createElement('aside');
      a.className = 'sd-aside';
      a.innerHTML = '<div class="sd-hd"><span class="sd-k">補</span>' + esc(L.side[0].k || '人物') + '</div>' + L.side.map(card).join('') +
        (L.side.some(function (x) { return x.img && !x.w; }) ? '<div class="sd-note">圖為示意圖</div>' : '');
      line.insertAdjacentElement('beforebegin', a);
      any = true;
    });
    body.setAttribute('data-sd', any ? '1' : '0');
  }
  function run() { try { inject(document.getElementById('wk-slide-area')); inject(document.getElementById('wkfs-body')); } catch (e) {} }
  var _r = wkRenderCurrent;
  wkRenderCurrent = function () { var r = _r.apply(this, arguments); run(); setTimeout(run, 0); return r; };
  ['wk-slide-area', 'wkfs-body'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) new MutationObserver(function () { run(); }).observe(el, { childList: true, subtree: true });
  });
  run();
})();

/* V358 投影畫筆不用切換（老師 12/24）：Apple Pencil 碰到內容就寫，手指照常點按、捲動。
   用過 Apple Pencil 之後（st.penSeen）：點顏色、螢光筆、橡皮擦只是「換筆」，不再切到畫筆模式；「觸控筆」鈕用不到，收起來（body.pen-auto）。
   沒用過筆（電腦滑鼠、手指畫）照舊：點顏色＝畫，點「觸控筆」＝可以點按鈕。
   做法：筆的事件改送一份給 #wk-ink-canvas，原本 015（畫）、036（橡皮擦）、170（跟著捲動）的程式照用，不改它們。
   樂府長卷在投影是另一個 iframe，筆落在裡面主網頁收不到，所以把同一個攔截裝進那個 iframe，座標加上框的位置。 */
(function () {
  'use strict';
  var st = window.wkInkState; if (!st) return;
  var UI = 'button,a,input,select,textarea,label,audio,video,[contenteditable="true"],.wkfs-header,.wkfs-footer,#wk-ink-toolbar,.hm-ui,nav,header,footer';
  var PAGE = '#wk-fullscreen,#ss-anno-ov,#v60-bk-ov,.aq-float,.tp-popup-detached';
  /* 筆直接寫、手指直接點（老師 12/24：「筆跟觸控要一直切換，很麻煩」）。教學網 222 與畫卷 hj/index.html 各有一份，改一份要一起改。
     在 window 最前面攔 Apple Pencil：ok(目標) 是 true 才拿來寫字，按鈕、面板照常點；手指完全不攔。
     寫字當中和剛停筆 0.5 秒內碰到內容的手（手腕）不算點按、不捲頁。 */
  function penHook(win, o) {
    var id = null, last = 0, palm = {}, cap = { capture: true, passive: false };
    function stop(e) { if (e.cancelable) e.preventDefault(); e.stopImmediatePropagation(); }
    function each(l, f) { for (var i = 0; i < l.length; i++) f(l[i]); }
    win.addEventListener('pointerdown', function (e) {
      if (e.__fw || e.pointerType !== 'pen' || !o.ok(e.target)) return;
      if (id !== null) o.up(e);
      id = e.pointerId; stop(e); o.down(e);
    }, cap);
    win.addEventListener('pointermove', function (e) { if (e.__fw || id === null || e.pointerId !== id) return; stop(e); o.move(e); }, cap);
    ['pointerup', 'pointercancel'].forEach(function (t) { win.addEventListener(t, function (e) { if (e.__fw || id === null || e.pointerId !== id) return; id = null; last = Date.now(); stop(e); o.up(e); }, cap); });
    win.addEventListener('touchstart', function (e) {
      if (id !== null) { each(e.touches, function (t) { palm[t.identifier] = 1; }); stop(e); }
      else if (Date.now() - last < 500 && o.ok(e.target)) { each(e.changedTouches, function (t) { palm[t.identifier] = 1; }); stop(e); }
    }, cap);
    win.addEventListener('touchmove', function (e) { if (id !== null) stop(e); }, cap);
    ['touchend', 'touchcancel'].forEach(function (t) { win.addEventListener(t, function (e) { var hit = false; each(e.changedTouches, function (x) { if (palm[x.identifier]) { hit = true; delete palm[x.identifier]; } }); if (hit) stop(e); }, cap); });
    ['click', 'mousedown', 'mouseup'].forEach(function (t) { win.addEventListener(t, function (e) { if ((id !== null || Date.now() - last < 400) && e.isTrusted && o.ok(e.target)) stop(e); }, cap); });
    ['contextmenu', 'selectstart', 'dragstart'].forEach(function (t) { win.addEventListener(t, function (e) { if (id !== null || Date.now() - last < 500) stop(e); }, cap); });
  }
  window.rkPenHook = penHook;   /* V362：註釋小考（224）共用 */
  function fsOpen() { return document.body.classList.contains('v137-fs'); }
  function free() { return fsOpen() && !document.body.classList.contains('hm-on') && !document.getElementById('hj-anim'); }   /* 標記筆開著、畫卷蓋著時不接手 */
  function auto() {
    if (!st.penSeen) return;
    document.body.classList.add('pen-auto');
    if (st.active && window.V137pen) window.V137pen(false);
  }
  function send(type, e, dx, dy) {
    var c = document.getElementById('wk-ink-canvas'); if (!c) return;
    st.active = true;   /* 只在送事件的當下算「畫筆開著」；圖層不加 .active，手指才點得到底下 */
    var v = new PointerEvent(type, { pointerId: e.pointerId, pointerType: 'pen', isPrimary: true, pressure: e.pressure, buttons: e.buttons, clientX: e.clientX + dx, clientY: e.clientY + dy, bubbles: false, cancelable: true });
    v.__fw = 1;   /* 自己轉送的，window 上的攔截不要再接（不然無限循環） */
    try { c.dispatchEvent(v); }
    finally { st.active = false; }
  }
  function opts(ok, off) {
    var hand = function (type) { return function (e) { var d = off(); send(type, e, d[0], d[1]); }; };
    return { ok: ok, down: function (e) { hand('pointerdown')(e); auto(); }, move: hand('pointermove'), up: hand('pointerup') };
  }
  penHook(window, opts(function (t) { return free() && !st.active && !!(t && t.closest) && !!t.closest(PAGE) && !t.closest(UI); }, function () { return [0, 0]; }));
  /* 已經切在畫筆模式時第一次用到筆：寫完這一筆就改成不用切換 */
  ['pointerup', 'pointercancel'].forEach(function (t) { window.addEventListener(t, function (e) { if (e.pointerType === 'pen') setTimeout(auto, 0); }, true); });

  function hookFrame(f) {
    function go() {
      try {
        var w = f.contentWindow; if (!w || w.__penAuto || !w.document || w.location.href === 'about:blank') return; w.__penAuto = 1;
        penHook(w, opts(function (t) { return free() && !st.active && !!(t && t.closest) && !t.closest(UI); }, function () { var r = f.getBoundingClientRect(); return [r.left, r.top]; }));
      } catch (er) {}
    }
    f.addEventListener('load', go); go();
  }
  function boot() {
    try { if (sessionStorage.getItem('rk_pen_seen') === '1') st.penSeen = true; } catch (er) {}
    auto();
    var fs = document.getElementById('wk-fullscreen'); if (!fs) return;
    fs.querySelectorAll(':scope > iframe.wk-yf-frame').forEach(hookFrame);
    new MutationObserver(function (l) { l.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.tagName === 'IFRAME' && n.classList.contains('wk-yf-frame')) hookFrame(n); }); }); }).observe(fs, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 60); }); else setTimeout(boot, 60);
})();

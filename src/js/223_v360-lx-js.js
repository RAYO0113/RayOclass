(function () {
  /* V360（2026-12-24 老師：「製作新的長卷統整頁，放在課後統整」）
     〈桃花源記〉課文頁「統整」籤頁 →「開啟理想世界長卷」：把 hj/lx.html 蓋在畫面最上層。
     蓋版用 188_v240-l7-tabs-js 的 #l7-anim（樣式在 182），長卷裡「✕ 回課文」送 lbClose，由 188 關掉。
     按鈕寫在課檔 07.js extras.supplement「課後統整·理想世界」，平常 hidden；有這支程式的地方（教學網站）才顯示（樣式 206_v360-lx-css）。 */
  /* 12/24（老師：「做出每一課的課後統整」）：第二冊古文五課各有一份，課名 → hj/lx/<代號>.js；不在表裡的（桃花源記）＝理想世界 */
  var LXC = { '岳陽樓記': 'yueyang', '種樹郭橐駝傳': 'guotuotuo', '郁離子選': 'yulizi', '孟子選—性善之四端': 'mengzi', '唐詩選': 'tangshi' };
  window.lxOpen = function (key) {   /* key＝直接開到哪一頁（手機遙控用），沒給就從卷首 */
    if (document.getElementById('l7-anim')) return;
    cur = null;
    var box = document.createElement('div');
    box.id = 'l7-anim';
    var l = typeof wkKey !== 'undefined' && LXC[wkKey];
    box.innerHTML = '<iframe src="hj/lx.html' + (l ? '?l=' + l : '') + (typeof key === 'string' ? '#' + encodeURIComponent(key) : '') + '" title="課後統整長卷" allow="fullscreen"></iframe>';
    (document.fullscreenElement || document.body).appendChild(box);
    setTimeout(function () { var f = box.querySelector('iframe'); if (f) f.focus(); }, 300);
  };

  /* V361（老師 12/24：「這同步到講稿了嗎？後面的 10 題練習題有同步了嗎？我講稿要能先看到答案」）
     長卷每走一步送 lxStep（見 hj/lx.html），這裡記下來交給 186 的講稿同步：位置代號 lx:<頁>#<步>，挑戰題再接 @<十題代號>。
     長卷有兩個開法：課文頁蓋版（#l7-anim）、畫卷裡面（畫卷的 #frm）；兩種都認，關掉就回到原本的位置。
     ⚠ V217TN_EXT 又包一層（AGENTS §10.3 同名陷阱）：順序 223 → 201 → 200 → 197 → 196；長卷沒開時照原本的。 */
  var cur = null, was = false, prev = window.V217TN_EXT;
  function hjFrame() { var f = document.querySelectorAll('iframe.wk-hj-frame'); for (var i = 0; i < f.length; i++) if (f[i].style.display !== 'none' && f[i].getClientRects().length > 0) return f[i]; return null; }
  function lxFrame() {
    var a = document.querySelector('#l7-anim iframe'); if (a) return /hj\/lx\.html/.test(a.getAttribute('src') || '') ? a : null;
    var h = hjFrame(), f = null; try { f = h && h.contentDocument.querySelector('#frm.on iframe'); } catch (e) {}
    return f && /^lx\.html/.test(f.getAttribute('src') || '') ? f : null;
  }
  function now() { if (window.V217TN && window.V217TN.now) window.V217TN.now(); }
  window.LXP = { frame: lxFrame, open: window.lxOpen, close: function () {
    if (document.querySelector('#l7-anim')) window.postMessage({ lbClose: 1 }, location.origin); else { var h = hjFrame(); if (h) h.contentWindow.postMessage({ cjClose: 1 }, location.origin); } } };
  window.V217TN_EXT = function (s) {
    if (cur && lxFrame()) return { id: ('lx:' + cur.key + '#' + cur.step + (cur.q ? '@' + cur.q : '')).slice(0, 80), h: (cur.nm + '　' + cur.h).slice(0, 40) + '（' + (cur.i + 1) + '/' + cur.n + '）' };
    return prev ? prev(s) : null;
  };
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || typeof d !== 'object' || !d.lxStep || e.origin !== location.origin || !lxFrame()) return;   /* 不比對 e.source：iPad 巢狀 iframe 對不上（規範 §9） */
    var x = d.lxStep; cur = { key: String(x.key || '').replace(/[#@~]/g, '').slice(0, 20), step: +x.step || 0, nm: String(x.nm || '理想世界').replace(/[⟫⟪#@~]/g, '').slice(0, 8), h: String(x.h || '').replace(/[⟫⟪]/g, ''), i: +x.i || 0, n: +x.n || 0, q: String(x.q || '').replace(/[^0-9a-z-]/g, '').slice(0, 48) };
    was = true; now();
  });
  setInterval(function () { var o = !!lxFrame(); if (o === was) return; was = o; if (cur) now(); }, 500);   /* 關掉、或畫卷裡再打開（不會重新載入）→ 補送一次 */
})();

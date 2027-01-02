(function () {
  'use strict';
  /* V345（老師 12/22「接著做手機遙控器」）：手機無腦上課按「下一步／上一步」、點旁批 → 中繼站 → 這裡照做。
     ・有登入登記密碼、而且這個分頁看得到時，才接中繼站等指令（/ws?role=pad&cid=…）；背景分頁就斷開。
     ・中繼站只把指令給「最後送位置的那一台」（cid 由 186 產生），別台開著的網站不會動。
     ・沒有在上課畫面（例如切到成績頁）就不動，也不回報 → 手機會提示「平板沒有動」。
     ・做完一定回報一次位置（V217TN.ack；本來就會送的不重複），手機才知道有收到。
     指令：next／prev；tap {id, sub, off}（畫卷旁批、空格、回答；題目頁 sub＝u<第幾個> 、ans 或 all，V375）；go {k, id, a, step}（跳到那一頁）。 */
  var T = window.V217TN; if (!T || !T.cid || !window.WebSocket) return;
  var ws = null, wait = 1000, retryT = 0, beat = 0, lastQ = [];
  function frame(sel) { var f = document.querySelectorAll(sel); for (var i = 0; i < f.length; i++) if (f[i].style.display !== 'none' && f[i].getClientRects().length > 0) return f[i]; return null; }
  function post(f, m) { f.contentWindow.postMessage(m, '*'); return true; }
  function onStage() { return ['wkfs-body', 'wk-slide-area'].some(function (x) { var e = document.getElementById(x); return e && e.getClientRects().length > 0; }) && typeof wkSlides !== 'undefined' && wkSlides.length > 0; }

  function goPage(c) {
    if (typeof wkKey === 'undefined' || c.k !== wkKey || !onStage()) return false;
    var hj = frame('iframe.wk-hj-frame'), m = /^hj:[\w-]+:(.+)$/.exec(c.id), y = /^yf:(.+)$/.exec(c.id), i;
    if (m) {
      if (hj) return post(hj, { hjCmd: 'go', id: m[1] });
      if (typeof window.hjOpen !== 'function') return false;
      window.__hjWant = m[1]; window.hjOpen(); return true;
    }
    if (y) i = frame('iframe.wk-yf-frame') ? wkIdx : wkSlides.findIndex(function (s) { return s && s.type === 'yf'; });
    else i = wkSlides.findIndex(function (s) { return T.sid(s) === c.id; });
    if (i < 0) return false;
    if (hj) window.postMessage({ lbClose: 1 }, location.origin);   /* 198 收到就關畫卷 */
    if (y) { if (i !== wkIdx) wkGoto(i); window.V82_SUBGO({ sub: { t: 'yf', key: y[1], a: c.a, step: c.step } }); } else wkGoto(i);
    return true;
  }
  function run(c) {
    var zb = document.getElementById('zw-review-box'), zf = zb && zb.querySelector('iframe'), hj = frame('iframe.wk-hj-frame'), dir = c.c === 'next' || c.c === 'prev';
    if (zf) {   /* 作文檢討、模擬考檢討：交給講義自己的左右鍵 */
      if (!dir) return false;
      zf.contentDocument.body.dispatchEvent(new zf.contentWindow.KeyboardEvent('keydown', { key: c.c === 'next' ? 'ArrowRight' : 'ArrowLeft', bubbles: true, cancelable: true })); return true;
    }
    var lx = window.LXP && window.LXP.frame(), lm = c.c === 'go' && /^lx:(.+)$/.exec(c.id);   /* V361：理想世界長卷（223）開著時，指令給長卷 */
    if (lm) { if (typeof wkKey === 'undefined' || c.k !== wkKey || !onStage()) return false; if (lx) return post(lx, { lxCmd: 'go', key: lm[1] }); window.LXP.open(lm[1]); return true; }
    if (lx) { if (dir) return post(lx, { lxCmd: c.c }); if (c.c !== 'go') return false; window.LXP.close(); }
    if (c.c === 'go') return goPage(c);
    if (hj) return post(hj, { hjCmd: c.c, id: c.id, sub: c.sub, off: c.off });
    if (window.QZRC && onStage()) { if (c.c === 'tap') return window.QZRC.tap(c); if (c.c === 'next' && window.QZRC.next()) return true; }   /* V375：題目頁（227） */
    if (!dir || !onStage()) return false;
    if (c.c === 'next') wkNext(); else wkPrev();
    return true;
  }
  function got(c) {
    if (!c || document.hidden || !T.on() || lastQ.indexOf(c.q) >= 0) return;
    lastQ.push(c.q); if (lastQ.length > 20) lastQ.shift();
    var n = T.sent(), ok = false;
    try { ok = run(c); } catch (e) { setTimeout(function () { throw e; }); }
    if (ok) setTimeout(function () { if (T.sent() === n) T.ack(); }, 450);
  }
  function drop() { var w = ws; ws = null; clearInterval(beat); if (w) try { w.close(); } catch (e) {} }
  function open() {
    if (ws || document.hidden || !T.on() || !T.live()) return;
    var w, alive = Date.now();
    try { w = new WebSocket(T.live().replace(/^http/, 'ws') + 'ws?role=pad&cid=' + T.cid); } catch (e) { return; }
    ws = w; clearInterval(beat);
    beat = setInterval(function () {   /* iPad 睡醒後連線常常已經斷了卻沒通知 → 沒有回音就重接 */
      if (ws !== w) return;
      if (Date.now() - alive > 45000) { drop(); open(); return; }
      try { w.send('ping'); } catch (e) {}
    }, 20000);
    w.onopen = function () { wait = 1000; alive = Date.now(); };
    w.onmessage = function (e) { alive = Date.now(); if (ws !== w || e.data === 'pong') return; var d = null; try { d = JSON.parse(e.data); } catch (x) {} if (d && d.cmd) got(d.cmd); };
    w.onclose = w.onerror = function () { if (ws !== w) return; drop(); clearTimeout(retryT); retryT = setTimeout(open, wait); wait = Math.min(wait * 2, 15000); };
  }
  document.addEventListener('visibilitychange', function () { drop(); if (!document.hidden) { wait = 1000; open(); } });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { drop(); open(); } });
  setInterval(function () { if (ws && !T.on()) drop(); else open(); }, 5000);   /* 剛登入、剛登出 */
  open();
})();

/* V285（12/8 老師）：二段補交倒數彈窗——上課時（課表對到班級）每班每天跳一次，到 12/11（五）23:00 鎖住為止。
   內容：倒數幾天、截止說明、本班二段還沒交的座號（要成績系統已登入才有；資料來自 V106GR.dl2.miss）。
   學霸網同一件事另有學生自己的彈窗（stu115）。 */
(function () {
  var KEY = 'v285_dl2_seen', tries = 0;
  function at() { return (window.V106GR && V106GR.dl2 && V106GR.dl2.at) || Date.UTC(2026, 11, 13, 15, 0, 0); }
  function tw(ms) { return new Date(ms + 8 * 3600e3).toISOString().slice(0, 10); }
  function wk(d) { return '日一二三四五六'.charAt(new Date(d + 'T00:00:00Z').getUTCDay()); }
  function md(d) { var a = d.split('-'); return (+a[1]) + '/' + (+a[2]) + '（' + wk(d) + '）'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function seen() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function show(cls) {
    var old = document.getElementById('v285-dl2'); if (old) old.remove();
    var td = tw(Date.now()), end = tw(at() - 3600e3), n = Math.round((Date.parse(end) - Date.parse(td)) / 864e5);
    var miss = null; try { miss = V106GR.dl2.miss(cls); } catch (e) {}
    var list = miss == null ? '<p class="v285-m">（成績系統登入後，這裡會列出本班還沒交的座號）</p>'
      : !miss.length ? '<p class="v285-ok">✅ ' + esc(cls) + ' 二段的考卷都交齊了</p>'
      : '<div class="v285-l">' + miss.map(function (x) { return '<div><b>' + esc(x.t) + '</b><span>' + x.seats.join('、') + ' 號</span></div>'; }).join('') + '</div>';
    var o = document.createElement('div'); o.id = 'v285-dl2';
    o.innerHTML = '<div class="v285-box"><div class="v285-h">⏰ 二段補交' + (n > 0 ? '倒數 <em>' + n + '</em> 天' : '<em>最後一天</em>') + '</div>' +
      '<p class="v285-d"><b>' + md(end) + '放學前</b>交給小老師<br>' + md(end) + ' 23:00 鎖住，沒交的一律 <b>0 分</b></p>' +
      '<div class="v285-c">' + esc(cls) + ' 還沒交的</div>' + list +
      '<button type="button" class="v285-x">知道了</button></div>';
    o.addEventListener('click', function (e) { if (e.target === o || e.target.classList.contains('v285-x')) o.remove(); });
    (document.fullscreenElement || document.body).appendChild(o);
  }
  function check() {
    if (Date.now() >= at()) return;
    var slot = null; try { slot = window.V82 && V82.currentSlot && V82.currentSlot(); } catch (e) {}
    if (!slot || !slot.cls) { tries = 0; return; }
    var k = tw(Date.now()) + '|' + slot.cls, s = seen(); if (s[k]) return;
    var q = window.V106GR && V106GR.qp;
    if (q && !q.ready() && tries < 3) { tries++; if (!q.loading()) { try { q.load(); } catch (e) {} } return; }   /* 先讀成績，最多等 3 輪（約 1.5 分鐘），讀不到就只顯示倒數 */
    tries = 0; s[k] = 1; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    show(slot.cls);
  }
  setTimeout(check, 4000); setInterval(check, 30000);
  window.V285DL2 = { show: show, check: check };   /* 測試／老師想再看一次：V285DL2.show('建一忠') */
})();

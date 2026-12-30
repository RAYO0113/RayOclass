(function () {
  'use strict';
  /* V372 右上「高中」：左側課單和下拉選單換成高中國文第一、二冊的課次（老師 12/30）。
     - 切回「高職」恢復原樣；原本的課單（015 initWenxuePage）不動，只是藏起來。
     - 每課 [顯示的篇名, 課檔的課名]；課檔沒有課文頁（textPages）的顯示「製作中」、不能點，做好就自動變成可以點。
     - 加課：把課檔的課名填進第二格。 */
  var BOOKS = [
    ['高中第一冊', [['桃花源記', '桃花源記'], ['再別康橋'], ['樂府古詩選'], ['小王子與狐狸'], ['師說', '師說'], ['發現事理的樂趣'], ['范進中舉'], ['孔乙己'], ['髻', '髻'], ['項脊軒志'], ['煤炭堆上的黃蝴蝶'], ['論語選讀', '論語選讀']]],
    ['高中第二冊', [['醉翁亭記', '醉翁亭記'], ['水證據'], ['晚遊六橋待月記', '晚由六橋待月記'], ['玉山去來'], ['丁挽'], ['唐宋詩選'], ['一桿「稱仔」'], ['臺灣女性古典詩文選'], ['天才夢'], ['劉姥姥進大觀園'], ['我們都失智'], ['孟子選讀']]]
  ];
  var box = null, held = null;
  function ready(k) { var d = k && TEXTBOOK[k]; return !!(d && d.textPages && d.textPages.length); }
  function el(tag, cls, text) { var x = document.createElement(tag); if (cls) x.className = cls; if (text) x.textContent = text; return x; }
  function build() {
    var first = document.getElementById('wenxue-list'); if (!first) return null;
    var side = first.parentNode, b = el('div'); b.id = 'sen-lists';
    BOOKS.forEach(function (bk) {
      b.appendChild(el('div', 'wenxue-sidebar-title', bk[0]));
      bk[1].forEach(function (l, i) {
        var ok = ready(l[1]), t = el('button', 'wenxue-nav-item sen-item' + (ok ? '' : ' sen-wait'));
        t.type = 'button'; t.appendChild(el('span', 'sen-no', String(i + 1))); t.appendChild(el('span', 'sen-name', l[0]));
        if (ok) { t.dataset.k = l[1]; t.addEventListener('click', function () { showWenxue(l[1]); }); }
        else { t.disabled = true; t.appendChild(el('span', 'sen-tag', '製作中')); }
        b.appendChild(t);
      });
    });
    ['wenxue-list', 'wenxue-extra-list', 'wenxue-prose-list'].forEach(function (id) {   /* 高職的三份課單和標題：高中模式時藏起來 */
      var x = document.getElementById(id); if (!x) return;
      x.classList.add('voc-only'); if (x.previousElementSibling) x.previousElementSibling.classList.add('voc-only');
    });
    side.insertBefore(b, side.firstChild);
    return b;
  }
  function options(sen) {   /* 下拉選單：只換課文，作文、檢討那些選項不動 */
    var sel = document.getElementById('wk-text-select'); if (!sel || !sel.options.length) return;
    var now = wkKey || '';
    if (sen && !held) {
      var voc = {}; WK_14.concat(WK_EXTRA, WK_PROSE).forEach(function (k) { voc[k] = 1; });
      held = [].filter.call(sel.options, function (o) { return voc[o.value]; }); if (!held.length) { held = null; return; }
      var f = document.createDocumentFragment();
      BOOKS.forEach(function (bk) {
        var g = document.createElement('optgroup'); g.label = bk[0]; g.className = 'sen-opt';
        bk[1].forEach(function (l, i) { if (ready(l[1])) { var o = el('option', '', (i + 1) + '　' + l[0]); o.value = l[1]; g.appendChild(o); } });
        f.appendChild(g);
      });
      var at = held[0]; sel.insertBefore(f, at); held.forEach(function (o) { o.remove(); });
    } else if (!sen && held) {
      var gs = sel.querySelectorAll('.sen-opt'), ref = gs[0];
      held.forEach(function (o) { sel.insertBefore(o, ref); }); gs.forEach(function (g) { g.remove(); }); held = null;
    } else return;
    sel.value = now; if (sel.selectedIndex < 0) sel.value = '';
  }
  function mark() { if (box) box.querySelectorAll('.sen-item').forEach(function (t) { t.classList.toggle('active', !!t.dataset.k && t.dataset.k === wkKey); }); }
  function apply() { if (!box) box = build(); if (!box) return; options(SITE_MODE === 'sen'); mark(); }
  var _set = setMode; setMode = function () { var r = _set.apply(this, arguments); apply(); return r; };
  var _show = showWenxue; showWenxue = function () { var r = _show.apply(this, arguments), sel = document.getElementById('wk-text-select'); mark(); if (sel && sel.selectedIndex < 0) sel.value = ''; return r; };
  window.addEventListener('load', function () { setTimeout(apply, 0); });
})();

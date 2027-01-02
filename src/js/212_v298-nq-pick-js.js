/* V298（老師 12/13）：註釋選考大框。
   - 日曆新增「註釋小考」時按「📖 開大框選考」：蓋版打開像課本的註釋頁（直排、一次兩頁、頁碼），
     點＝考／不考、點＝必考、🖍 範圍筆（只有拿起筆、拖過文字才會畫；放開自動對齊到前後標點；按 ✓ 才算數）、🧽 擦掉範圍。
   - 「確定，加入日曆・推送學霸網」＝寫進日曆那一筆（學霸網從日曆讀）。
   - 只考的範圍存在日曆那筆 quiz.cut = { "註號|詞": "只考的文字" }：
     小考考卷答案（036 pickVariant）、小考紀錄答案＝交換改與學霸網訂正（043 存 cut、125 enrich 截）、學霸網背註釋（stu115 prac.js）都照它截。
   - 頁碼：PAGES 是用課本 PDF 對出每條註釋印在哪一頁（12/13）；沒有的課用課文段落的課本頁碼。 */
(function () {
  /* 課本 PDF 對出來的：課 → { 頁: [起註, 迄註] }（註釋印的那一頁，不一定是課文那一頁） */
  var PAGES = {
    '樂府詩選—長干行': { 116: [1, 11], 117: [12, 13], 118: [14, 18] },
    '茫茫人海中的一名女孩': { 130: [1, 5], 131: [6, 12], 132: [13, 16], 133: [17, 19], 135: [20, 22], 137: [23, 24] },
    '極短篇小說選': { 166: [1, 5], 167: [6, 9], 168: [10, 11], 172: [12, 15] },
    '鬼頭刀': { 94: [1, 4], 95: [5, 10], 96: [11, 15], 98: [16, 19], 101: [20, 23], 102: [24, 25], 105: [26, 27] }
  };

  /* ───── 截答案（RayOclass 與學霸網同一套規則） ─────
     full＝整條註釋；cut＝老師畫的那段；vars＝拆題 [[詞, 起, 迄, 解釋, 整句?]]；isWhole(v)＝是不是整句那個。
     回傳 null＝找不到（照原本整條）；否則 { a: 只考的文字, v: [[拆題序, 只考的文字]…]（沒拆題＝null） } */
  function W(s) {
    return String(s == null ? '' : s).replace(/<span class='(?:bk|zy)-note'>[\s\S]*?<\/span>/g, '')
      .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '').replace(/\s+/g, '');
  }
  function calc(full, cut, vars, isWhole) {
    var F = W(full), C = W(cut); if (!C) return null;
    var ci = F.indexOf(C); if (ci < 0) return null;
    var ce = ci + C.length, r = { a: String(cut).replace(/^\s+|\s+$/g, ''), v: null };
    if (vars && vars.length) {
      var out = [], from = 0;
      vars.forEach(function (v, j) {
        var wh = isWhole(v), seg = wh ? W(v[3]) : W(v[0]) + '，' + W(v[3]); if (!W(v[3])) return;
        var si = F.indexOf(seg, wh ? 0 : from); if (si < 0) si = F.indexOf(seg); if (si < 0) return;
        if (!wh) from = si + seg.length;
        var s = Math.max(ci, si + (wh ? 0 : W(v[0]).length + 1)), e = Math.min(ce, si + seg.length);
        if (e > s) out.push([j, F.slice(s, e)]);
      });
      r.v = out;
    }
    return r;
  }
  window.nqCutCalc = calc;

  /* ───── 大框 ───── */
  var S = null;   /* { L, D, its, pages, sp, st, cut, n, mode, pend, opts } */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function key(it) { return it[0] + '|' + it[1]; }
  function noBk(h, D) {
    h = String(h).replace(/<span class='bk-note'>[\s\S]*?<\/span>/g, '');
    (D.bk || []).forEach(function (x) { if (x) h = h.split(x).join(''); });
    return h;
  }
  /* 註釋文字（可畫的）＋注音（附在後面，不能畫） */
  function noteText(it, D) {
    var h = noBk(it[3], D), zy = (h.match(/<span class='zy-note'>[\s\S]*?<\/span>/g) || []).map(function (x) { return x.replace(/<[^>]+>/g, ''); }).join('');
    var t = h.replace(/<span class='zy-note'>[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/^\s+|\s+$/g, '');
    return { t: t, zy: zy };
  }
  function firstPage(book) { var m = /P\.?\s*(\d+)/.exec(book || ''); return m ? +m[1] : 0; }
  function buildPages(L, its) {
    var P = PAGES[L], byNo = {}, dup = false;
    if (P) Object.keys(P).forEach(function (pg) { for (var n = P[pg][0]; n <= P[pg][1]; n++) byNo[n] = +pg; });
    else ((window.TEXTBOOK && TEXTBOOK[L] || {}).textPages || []).forEach(function (seg) {
      var pg = firstPage(seg.book), n0 = +seg.noteStart || 0;
      if (pg && n0) (seg.notes || []).forEach(function (x, k) { if (byNo[n0 + k]) dup = true; byNo[n0 + k] = pg; });
    });
    if (dup) byNo = {};   /* V352：一課好幾則、每則注釋都從 1 起（世說、郁離子）→ 編號對不到頁碼，不分頁 */
    var out = [], cur = null, last = 0;
    its.forEach(function (it, i) {
      var pg = byNo[it[0]] || last; last = pg;
      if (!cur || cur.pg !== pg || (!pg && cur.idx.length >= 7)) { cur = { pg: pg, idx: [] }; out.push(cur); }
      cur.idx.push(i);
    });
    return out;
  }

  function box() {
    var m = document.getElementById('nqpk'); if (m) return m;
    m = document.createElement('div'); m.id = 'nqpk';
    m.innerHTML = '<div class="pk-dlg" role="dialog" aria-modal="true" aria-label="註釋選考">' +
      '<div class="pk-top"><h2 class="pk-h"></h2><span class="pk-c pk-sub"></span>' +
        '<span class="pk-c">抽 <input type="number" class="pk-n" min="1" inputmode="numeric"> 題</span><span class="pk-c pk-pg"></span><span class="pk-c pk-cnt"></span></div>' +
      '<div class="pk-top pk-t2"><div class="pk-mode">' +
        '<button type="button" data-pk="m|tap">點＝考／不考</button><button type="button" data-pk="m|must">點＝必考</button>' +
        '<button type="button" data-pk="m|pen" class="pen">🖍 範圍筆</button><button type="button" data-pk="m|erase">🧽 擦掉範圍</button></div>' +
        '<span class="pk-sp"></span><button type="button" class="pk-x" data-pk="all">全選</button><button type="button" class="pk-x" data-pk="none">全不考</button>' +
        '<button type="button" class="pk-go" data-pk="ok">確定，加入日曆・推送學霸網</button><button type="button" class="pk-x" data-pk="close">關閉</button></div>' +
      '<div class="pk-bar"><span class="pk-sp"></span><span class="pk-q"></span><button type="button" class="pk-ok" data-pk="pend|ok">✓ 就考這段</button>' +
        '<button type="button" class="pk-b" data-pk="pend|redo">重畫</button><button type="button" class="pk-b" data-pk="pend|no">取消</button></div>' +
      '<div class="pk-book"><button type="button" class="pk-flip l" data-pk="sp|1" aria-label="下一頁">◀</button><div class="pk-pages"></div>' +
        '<button type="button" class="pk-flip r" data-pk="sp|-1" aria-label="上一頁">▶</button></div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', onClick);
    m.querySelector('.pk-n').addEventListener('input', function (e) { S.n = Math.max(1, +e.target.value || 1); });
    m.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft' && e.target.tagName !== 'INPUT') flip(1);
      else if (e.key === 'ArrowRight' && e.target.tagName !== 'INPUT') flip(-1);
      e.stopPropagation();
    });
    var bk = m.querySelector('.pk-pages');
    bk.addEventListener('pointerdown', penDown);
    bk.addEventListener('pointermove', penMove);
    bk.addEventListener('pointerup', penUp);
    bk.addEventListener('pointercancel', penCancel);
    return m;
  }
  function close() { var m = document.getElementById('nqpk'); if (m) m.classList.remove('open'); S = null; }

  function onClick(e) {
    if (!S) return;
    var b = e.target.closest('[data-pk]');
    if (!b) { var nt = e.target.closest('.pk-nt'); if (nt) tapNote(+nt.getAttribute('data-i')); return; }
    var a = b.getAttribute('data-pk').split('|');
    if (a[0] === 'close') close();
    else if (a[0] === 'm') { S.mode = a[1]; S.pend = null; paint(); }
    else if (a[0] === 'sp') flip(+a[1]);
    else if (a[0] === 'all') { S.its.forEach(function (it) { var k = key(it); if (S.st[k] !== 'must') S.st[k] = 'on'; }); paint(); }
    else if (a[0] === 'none') { S.its.forEach(function (it) { S.st[key(it)] = 'off'; }); paint(); }
    else if (a[0] === 'pend') {
      var p = S.pend; S.pend = null;
      if (p && a[1] === 'ok') {
        if (p.all) delete S.cut[p.k]; else S.cut[p.k] = p.text;
        if (S.st[p.k] === 'off') S.st[p.k] = 'on';
      }
      paint();
    }
    else if (a[0] === 'ok') {
      var on = S.its.filter(function (it) { return S.st[key(it)] !== 'off'; });
      if (!on.length) { alert('一條都沒有選。'); return; }
      var cut = {}; on.forEach(function (it) { var k = key(it); if (S.cut[k]) cut[k] = S.cut[k]; });
      var r = { st: JSON.parse(JSON.stringify(S.st)), cut: cut, n: Math.max(1, +S.n || 1) };
      if (S.opts.onOk(r) !== false) close();
    }
  }
  function flip(d) { if (!S) return; var mx = Math.ceil(S.pages.length / 2) - 1; S.sp = Math.max(0, Math.min(mx, S.sp + d)); S.pend = null; paint(); }
  function tapNote(i) {
    var it = S.its[i]; if (!it) return;
    var k = key(it), st = S.st[k];
    if (S.mode === 'tap') S.st[k] = st === 'off' ? 'on' : 'off';
    else if (S.mode === 'must') S.st[k] = st === 'must' ? 'on' : 'must';
    else if (S.mode === 'erase') delete S.cut[k];
    else return;   /* 範圍筆：點一下不改任何東西 */
    paint();
  }

  /* 範圍筆：只在 pen 模式、拖過同一條註釋的文字才算；放開對齊標點 */
  var drag = null, PUN = '，。；：？！';
  function charAt(x, y) { var el = document.elementFromPoint(x, y); return el && el.closest ? el.closest('.pk-ch') : null; }
  function penDown(e) {
    if (!S || S.mode !== 'pen') return;
    var c = e.target.closest && e.target.closest('.pk-ch'); if (!c) return;
    var nt = c.closest('.pk-nt'); e.preventDefault();
    drag = { i: +nt.getAttribute('data-i'), nt: nt, a: +c.getAttribute('data-c'), b: +c.getAttribute('data-c'), id: e.pointerId, moved: false };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
    S.pend = null; paintBar(); showDrag();
  }
  function penMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    e.preventDefault();
    var c = charAt(e.clientX, e.clientY); if (!c || c.closest('.pk-nt') !== drag.nt) return;
    var b = +c.getAttribute('data-c'); if (b !== drag.b) { drag.b = b; drag.moved = true; showDrag(); }
  }
  function showDrag() {
    if (!drag) return;
    var lo = Math.min(drag.a, drag.b), hi = Math.max(drag.a, drag.b);
    drag.nt.classList.add('pk-drawing');
    Array.prototype.forEach.call(drag.nt.querySelectorAll('.pk-ch'), function (c) { var k = +c.getAttribute('data-c'); c.classList.toggle('dr', k >= lo && k <= hi); });
  }
  function penUp(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    if (!d.moved) { paint(); return; }   /* 沒拖動＝不算（防誤畫） */
    var it = S.its[d.i], ch = Array.from(noteText(it, S.D).t), s = Math.min(d.a, d.b), t = Math.max(d.a, d.b);
    while (s > 0 && PUN.indexOf(ch[s - 1]) < 0) s--;
    while (s < t && (/\s/.test(ch[s]) || PUN.indexOf(ch[s]) >= 0)) s++;
    while (t < ch.length - 1 && PUN.indexOf(ch[t]) < 0) t++;
    var text = ch.slice(s, t + 1).join('');
    S.pend = { k: key(it), i: d.i, s: s, t: t, text: text, all: s === 0 && t >= ch.length - 1 };
    paint();
  }
  function penCancel() { drag = null; if (S) paint(); }

  function paintBar() {
    var m = box(), p = S && S.pend;
    m.querySelector('.pk-bar').classList.toggle('show', !!p);
    if (p) { var it = S.its[p.i]; m.querySelector('.pk-q').innerHTML = '註 ' + it[0] + ' ' + esc(it[1]) + '　只考：<b>' + esc(p.all ? '整條' : p.text) + '</b>'; }
  }
  function paint() {
    var m = box(); if (!S) return;
    m.querySelector('.pk-h').textContent = '〈' + S.L.split('—')[0] + '〉註釋選考';
    m.querySelector('.pk-sub').textContent = S.opts.sub || '';
    m.querySelector('.pk-sub').style.display = S.opts.sub ? '' : 'none';
    var ni = m.querySelector('.pk-n'); if (document.activeElement !== ni) ni.value = S.n;
    var nOn = 0, nMu = 0, nCut = 0, nOff = 0;
    S.its.forEach(function (it) { var k = key(it), st = S.st[k]; if (st === 'off') nOff++; else { nOn++; if (st === 'must') nMu++; if (S.cut[k]) nCut++; } });
    m.querySelector('.pk-cnt').textContent = '考 ' + nOn + ' 條' + ([nMu ? '必考 ' + nMu : '', nCut ? '只考畫線 ' + nCut : '', nOff ? '不考 ' + nOff : ''].filter(Boolean).join('・').replace(/^(.+)$/, '（$1）'));
    Array.prototype.forEach.call(m.querySelectorAll('.pk-mode [data-pk]'), function (b) { b.classList.toggle('on', b.getAttribute('data-pk') === 'm|' + S.mode); });
    m.classList.toggle('pen', S.mode === 'pen');
    var pr = [S.pages[S.sp * 2], S.pages[S.sp * 2 + 1]].filter(Boolean);
    var pgs = S.pages.filter(function (p) { return p.pg && !p.more; });
    m.querySelector('.pk-pg').textContent = pr.length && pr[0].pg ? 'P.' + pr[0].pg + (pr[1] && pr[1].pg && pr[1].pg !== pr[0].pg ? '–' + pr[1].pg : '') + (pgs.length ? '（共 ' + pgs.length + ' 頁）' : '') : '';
    m.querySelector('.pk-pg').style.display = pr.length && pr[0].pg ? '' : 'none';
    var mx = Math.ceil(S.pages.length / 2) - 1;
    m.querySelector('.pk-flip.l').classList.toggle('dis', S.sp >= mx);
    m.querySelector('.pk-flip.r').classList.toggle('dis', S.sp <= 0);
    m.querySelector('.pk-pages').innerHTML = pr.map(function (p) {
      return '<section class="pk-page"><div class="pk-nts">' + p.idx.map(noteHtml).join('') + '</div><div class="pk-pno">' + (p.pg ? '— ' + p.pg + (p.more ? '（續）' : '') + ' —' : '') + '</div></section>';
    }).join('');
    paintBar();
    fit();
  }
  function noteHtml(i) {
    var it = S.its[i], k = key(it), st = S.st[k] || 'on', nt = noteText(it, S.D), ch = Array.from(nt.t);
    var p = S.pend && S.pend.i === i ? S.pend : null, cut = S.cut[k], lo = -1, hi = -1;
    if (p) { lo = p.s; hi = p.t; }
    else if (cut) { var at = nt.t.indexOf(cut); if (at >= 0) { lo = Array.from(nt.t.slice(0, at)).length; hi = lo + Array.from(cut).length - 1; } }
    var body = ch.map(function (c, j) {
      var cls = 'pk-ch' + (lo >= 0 ? (j >= lo && j <= hi ? (p ? ' dr' : ' in') : ' out') : '');
      return '<span class="' + cls + '" data-c="' + j + '">' + esc(c) + '</span>';
    }).join('');
    var tag = st === 'off' ? '<i class="pk-tg off">不考</i>' : st === 'must' ? '<i class="pk-tg must">必考</i>' : '';
    return '<div class="pk-nt ' + st + (cut && st !== 'off' ? ' cut' : '') + (p ? ' pk-drawing' : '') + '" data-i="' + i + '"><span class="pk-no">' + it[0] + '</span><b>' + esc(it[1]) + '</b>　' +
      body + (nt.zy ? '<span class="pk-zy">' + esc(nt.zy) + '</span>' : '') + tag + '</div>';
  }
  /* 一頁的註釋用 MINFS 大小塞不下 → 同一頁分成幾張（頁碼寫「（續）」），字不縮到太小 */
  var MINFS = 17;
  function splitPages() {
    var m = box(), pg0 = m.querySelector('.pk-page'); if (!pg0) return false;
    var meas = document.createElement('section');
    meas.className = 'pk-page';
    meas.style.cssText = 'position:absolute;visibility:hidden;left:-9999px;top:0;flex:none;max-width:none;box-sizing:border-box;width:' + pg0.offsetWidth + 'px;height:' + pg0.offsetHeight + 'px';
    m.querySelector('.pk-pages').appendChild(meas);
    function fits(idx) {
      meas.innerHTML = '<div class="pk-nts" style="font-size:' + MINFS + 'px">' + idx.map(noteHtml).join('') + '</div>';
      var n = meas.firstChild; return n.scrollWidth <= n.clientWidth + 1;
    }
    var out = [];
    S.pages0.forEach(function (p) {
      var rest = p.idx.slice(), first = true;
      while (rest.length) {
        var k = rest.length;
        while (k > 1 && !fits(rest.slice(0, k))) k--;
        out.push({ pg: p.pg, idx: rest.slice(0, k), more: !first });
        rest = rest.slice(k); first = false;
      }
    });
    meas.parentNode.removeChild(meas);
    var ch = out.length !== S.pages.length; S.pages = out; return ch;
  }
  /* 一頁塞不下就把字縮小（最小 13px），再不行就讓那一頁左右捲 */
  function fit() {   /* 兩頁用同一個字級（以塞得最緊的那頁為準） */
    var ns = Array.prototype.slice.call(document.querySelectorAll('#nqpk .pk-nts')), fs = 19;
    function over() { return ns.some(function (n) { return n.scrollWidth > n.clientWidth + 1; }); }
    ns.forEach(function (n) { n.style.fontSize = fs + 'px'; });
    while (over() && fs > 13) { fs -= 0.5; ns.forEach(function (n) { n.style.fontSize = fs + 'px'; }); }
    ns.forEach(function (n) { n.classList.toggle('scr', n.scrollWidth > n.clientWidth + 1); });
  }

  /* opts = { lesson, sub, n, st: {key: on|off|must}, cut: {key: text}, onOk(r) → false＝不關 } */
  window.nqPickOpen = function (opts) {
    if (typeof window.nq2BuildLesson !== 'function') { alert('找不到註釋小考題庫。'); return; }
    var D = window.nq2BuildLesson(opts.lesson); if (!D || !D.items.length) { alert('這一課沒有可以考的註釋。'); return; }
    var pg0 = buildPages(opts.lesson, D.items);
    S = { L: opts.lesson, D: D, its: D.items, pages0: pg0, pages: pg0, sp: 0, st: {}, cut: {}, n: +opts.n || 5, mode: 'tap', pend: null, opts: opts };
    D.items.forEach(function (it) { var k = key(it); S.st[k] = (opts.st && opts.st[k]) || 'on'; if (opts.cut && opts.cut[k]) S.cut[k] = opts.cut[k]; });
    var m = box(); m.classList.add('open'); paint();
    if (splitPages()) paint();
    setTimeout(function () { var b = m.querySelector('.pk-go'); if (b) b.focus(); }, 0);
  };
  window.addEventListener('resize', function () { if (!S) return; S.pages = S.pages0; S.sp = 0; S.pend = null; paint(); if (splitPages()) paint(); });
})();

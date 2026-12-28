/* V362 註釋小考重製（老師 12/24）：畫面更簡單、字更大、可以直接寫字。
   只加外層，題庫、紀錄、編號、日曆照用 036／043／125／128／100，所以它們認的 id 與 class（#nq2-grid .chip.on、#nq2-qlist .qc、.qs mark、.src）都不能改。
   - 選題：課次 → 段落 → 題數 → 開始。原本的逐題點選、必考、排除、拆題收在「自己挑題」裡。
   - 考卷：題目自動放到一頁裝得下的最大字，答案和題目一樣大、點開才佔位子；「一題一題」一次放大一題，下方空白可以寫字。
   - 畫筆：Apple Pencil 直接寫、手指照常點（和投影同一套 rkPenHook）；滑鼠或手指要寫，先按「寫字」。
     筆跡掛在題目上（座標＝離題目左上角幾倍題目寬），捲動、點開答案都跟著題目走；換一份考卷就清空，不存檔。 */
(function () {
  'use strict';
  function $(id) { return document.getElementById('nq2-' + id); }
  function el(tag, attr, html) { var e = document.createElement(tag); for (var k in attr) e.setAttribute(k, attr[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }

  /* ════════ 選題畫面 ════════ */
  var segs = [];   /* 目前選的段落；空＝全課 */
  function lesson() { var s = $('lesson'); return s && s.selectedIndex >= 0 ? s.options[s.selectedIndex].text.replace(/（\d+ 題）$/, '') : ''; }
  function paintSegs() {
    var L = lesson(), box = $('s3seg'); if (!L || !box) return;
    var si = window.nq2BuildLesson(L).si, pages = TEXTBOOK[L].textPages, n = {};
    si.forEach(function (x) { n[x] = (n[x] || 0) + 1; });
    box.innerHTML = '<button type="button" data-s="all"' + (segs.length ? '' : ' class="on"') + '>全課</button>' +
      pages.map(function (p, i) { return n[i] ? '<button type="button" data-s="' + i + '"' + (segs.indexOf(i) >= 0 ? ' class="on"' : '') + '>' + esc(p.seg || '第' + (i + 1) + '頁') + '</button>' : ''; }).join('');
  }
  function paintNum() { document.querySelectorAll('#nq2-s3num [data-n]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-n') === $('rn').value); }); }
  function pickSeg(v) {
    if (v === 'all') segs = [];
    else { var i = segs.indexOf(+v); if (i >= 0) segs.splice(i, 1); else segs.push(+v); }
    window.nq2SetSegs(segs);
    var D = window.nq2BuildLesson(lesson()), nos = D.items.filter(function (it, k) { return !segs.length || segs.indexOf(D.si[k]) >= 0; }).map(function (it) { return it[0]; });
    if (nos.length) { $('ra').value = Math.min.apply(null, nos); $('rb').value = Math.max.apply(null, nos); }
    paintSegs();
  }
  function setMore(on) { $('setup').classList.toggle('more', on); document.getElementById('nq2').classList.toggle('nq3-more', on); $('s3more').textContent = on ? '▲ 收起' : '自己挑題、必考、不考 ▼'; }
  function buildSetup() {
    var bar = document.querySelector('#nq2-setup .bar');
    var s = el('div', { id: 'nq2-s3' },
      '<div class="r"><span class="lb">範圍</span><div class="ch" id="nq2-s3seg"></div></div>' +
      '<div class="r"><span class="lb">題數</span><div class="ch" id="nq2-s3num">' + [3, 5, 8, 10].map(function (n) { return '<button type="button" data-n="' + n + '">' + n + ' 題</button>'; }).join('') + '</div></div>' +
      '<button type="button" class="go3" id="nq2-s3go">開始小考 ▶</button>');
    bar.parentNode.insertBefore(s, bar);
    var m = el('button', { type: 'button', id: 'nq2-s3more' }); bar.parentNode.insertBefore(m, bar);
    m.onclick = function () { setMore(!$('setup').classList.contains('more')); };
    $('s3seg').addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b) pickSeg(b.getAttribute('data-s')); });
    $('s3num').addEventListener('click', function (e) { var b = e.target.closest('[data-n]'); if (b) { $('rn').value = b.getAttribute('data-n'); paintNum(); } });
    $('s3go').onclick = function () { $('bRand').click(); };
    $('rn').addEventListener('input', paintNum);
    ['ra', 'rb'].forEach(function (k) { $(k).addEventListener('input', function () { segs = []; window.nq2SetSegs(null); document.querySelectorAll('#nq2-s3seg .on').forEach(function (b) { b.classList.remove('on'); }); }); });
    $('lesson').addEventListener('change', function () { segs = []; paintSegs(); });
    var root = document.getElementById('nq2'), was = false;
    new MutationObserver(function () {
      var o = root.classList.contains('open'); if (o === was) return; was = o;
      if (o) { segs = []; setMore(false); paintSegs(); paintNum(); }
    }).observe(root, { attributes: true, attributeFilter: ['class'] });
    setMore(false);
  }

  /* ════════ 考卷畫面 ════════ */
  var one = false, cur = 0, first = null;
  function quiz() { return $('quiz'); }
  function blocks() { return Array.prototype.slice.call(document.querySelectorAll('#nq2-qlist > .qc, #nq2-qlist > .t13b, #nq2-qlist > .t13q-board')); }
  function showing() { return document.getElementById('nq2').classList.contains('open') && quiz().classList.contains('show'); }
  /* 字級（老師 12/28：題目和答案一樣大；不替答案留空位，字放大也不要換頁）
     整份：自動用一頁放得下的最大字，只算題目；A− 可以再縮小，A＋ 最多回到這個最大值。
     點開一題：字不變，答案長出來，超出就捲到看得見。
     按「全部顯示答案」：連答案一起重算成一頁（已經寫字就不重算，免得筆跡對不準）。
     題目太多、縮到 .85 還放不下：用原字級往下捲，A＋ 不設限。 */
  var MAX = 2, MIN = .85, lfs = 1, fits = true, packed = false, opened = 0;
  function qcs() { return Array.prototype.slice.call(document.querySelectorAll('#nq2-qlist .qc')); }
  function fit() {
    var ql = $('qlist'); if (!ql.firstElementChild) return;
    if (one) { ql.style.removeProperty('--q-fs'); paintAA(); return; }
    var a = MIN, lo = MIN, hi = MAX, top = ql.scrollTop;
    function ok(v) { ql.style.setProperty('--q-fs', v.toFixed(3)); return ql.scrollHeight <= ql.clientHeight + 1; }
    ql.classList.toggle('asking', !packed); ql.style.overflowY = 'hidden';   /* 量的時候不讓捲軸佔寬度 */
    fits = ok(MIN);
    if (fits && ok(MAX)) a = MAX;
    else if (fits) while (hi - lo > .02) { a = (lo + hi) / 2; if (ok(a)) lo = a; else hi = a; a = lo; }
    ql.style.setProperty('--q-fs', (fits ? a * Math.min(1, lfs) : lfs).toFixed(3));
    ql.clientHeight; ql.classList.remove('asking'); ql.style.overflowY = '';
    ql.scrollTop = top; paintAA();
  }
  function paintAA() { $('bLg').disabled = !one && fits && lfs >= 1; }
  function zoom(d, old) {
    if (one) { old(); return; }
    lfs = Math.max(.6, Math.min(fits ? 1 : 1.6, +((fits ? Math.min(1, lfs) : lfs) + d).toFixed(2))); fit(); redraw();
  }
  function onOpen() {
    var n = qcs().filter(function (x) { return x.classList.contains('open'); }), d = n.length - opened; opened = n.length;
    if (!d || !showing()) return;
    var want = !n.length ? false : n.length === qcs().length && d > 1 ? true : packed;
    if (want !== packed && !ink.list.length) { packed = want; fit(); }
    redraw();
  }
  function reveal(x) {   /* 點開的答案超出畫面：捲到看得見 */
    if (!x.classList.contains('open')) return;
    var ql = $('qlist'), o = ql.getBoundingClientRect(), r = x.getBoundingClientRect();
    if (r.bottom > o.bottom) ql.scrollTop += Math.min(r.bottom - o.bottom, r.top - o.top);
  }
  function paintView() {
    var b = blocks(), can = b.length > 1;
    cur = Math.max(0, Math.min(b.length - 1, cur));
    quiz().classList.toggle('one', one);
    b.forEach(function (x, i) { x.classList.toggle('cur', i === cur); });
    $('p3view').style.display = can ? '' : 'none';
    $('p3view').textContent = one ? '全部題目' : '一題一題';
    $('p3nav').style.display = one ? '' : 'none';
    $('p3pg').textContent = (cur + 1) + ' / ' + b.length;
    $('p3prev').disabled = cur <= 0; $('p3next').disabled = cur >= b.length - 1;
    redraw();
  }
  function go(d) { cur += d; $('qlist').scrollTop = 0; paintView(); }
  function onPaper() {   /* 題目重新產生＝新考卷；只多接一段十三經加分不算 */
    var f = $('qlist').firstElementChild;
    if (f !== first) { first = f; ink = { list: [], one: [] }; hist = []; one = false; cur = 0; erase = false; packed = false; opened = 0; setDraw(false); }
    fit(); paintView();
    ro.disconnect(); blocks().forEach(function (x) { ro.observe(x); });
  }

  /* ════════ 畫筆 ════════ */
  var COL = [['#d62828', '紅'], ['#1d6fd1', '藍'], ['#1f8a4c', '綠'], ['rgba(255,214,0,.42)', '螢光']];
  var ink = { list: [], one: [] }, hist = [], pen = COL[0][0], erase = false, drawing = false, now = null, last = null, raf = 0, cv, cx;
  var ro = new ResizeObserver(function () { redraw(); });
  function view() { return one ? 'one' : 'list'; }
  function penSeen() { return !!(window.wkInkState && wkInkState.penSeen); }
  function redraw() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; paint(); }); }
  function paint() {
    if (!cv || !showing()) return;
    var ql = $('qlist'), w = ql.clientWidth, h = ql.clientHeight, d = window.devicePixelRatio || 1;
    cv.style.top = ql.offsetTop + 'px'; cv.style.width = w + 'px'; cv.style.height = h + 'px';
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, w, h); cx.lineCap = cx.lineJoin = 'round';
    var o = cv.getBoundingClientRect(), rs = blocks().map(function (b) { return b.getBoundingClientRect(); });
    ink[view()].forEach(function (s) {
      var r = rs[s.b]; if (!r || !r.width || (one && s.b !== cur)) return;
      var X = r.left - o.left, Y = r.top - o.top, k = r.width, p = s.p;
      cx.strokeStyle = s.c; cx.lineWidth = s.c === COL[3][0] ? 24 : 4;
      cx.beginPath(); cx.moveTo(X + p[0][0] * k, Y + p[0][1] * k);
      if (p.length === 1) cx.lineTo(X + p[0][0] * k + .1, Y + p[0][1] * k);
      for (var i = 1; i < p.length; i++) cx.quadraticCurveTo(X + p[i - 1][0] * k, Y + p[i - 1][1] * k, X + (p[i - 1][0] + p[i][0]) / 2 * k, Y + (p[i - 1][1] + p[i][1]) / 2 * k);
      if (p.length > 1) cx.lineTo(X + p[p.length - 1][0] * k, Y + p[p.length - 1][1] * k);
      cx.stroke();
    });
  }
  function keep() { hist.push({ v: view(), a: ink[view()].slice() }); if (hist.length > 60) hist.shift(); }
  function rub(e) {   /* 上一點到這一點之間每 8px 查一次，劃得快也不會漏擦 */
    var a = last || [e.clientX, e.clientY], n = Math.max(1, Math.ceil(Math.hypot(e.clientX - a[0], e.clientY - a[1]) / 8));
    for (var i = 1; i <= n; i++) rubAt(a[0] + (e.clientX - a[0]) * i / n, a[1] + (e.clientY - a[1]) * i / n);
    last = [e.clientX, e.clientY];
  }
  function rubAt(px, py) {
    var bs = blocks(), a = ink[view()], left = a.filter(function (s) {
      if (one && s.b !== cur) return true;
      var r = bs[s.b].getBoundingClientRect(), x = px - r.left, y = py - r.top, k = r.width, R = s.c === COL[3][0] ? 26 : 18;
      return !s.p.some(function (p, i) {
        var q = s.p[i + 1] || p, ax = p[0] * k, ay = p[1] * k, dx = q[0] * k - ax, dy = q[1] * k - ay, l = dx * dx + dy * dy;
        var t = l ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l)) : 0;
        return Math.hypot(ax + t * dx - x, ay + t * dy - y) < R;
      });
    });
    if (left.length !== a.length) { ink[view()] = left; redraw(); }
  }
  function add(e) {
    var r = blocks()[now.b].getBoundingClientRect(), l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if (!l.length) l = [e];
    l.forEach(function (x) { now.p.push([(x.clientX - r.left) / r.width, (x.clientY - r.top) / r.width]); });
    redraw();
  }
  function down(e) {
    var bs = blocks(), b = -1; if (!bs.length) return;
    keep(); panel(false);
    if (erase) { now = 'e'; last = null; rub(e); return; }
    if (one) b = cur; else bs.forEach(function (x, i) { if (b < 0 || x.getBoundingClientRect().top <= e.clientY) b = i; });
    now = { b: b, c: pen, p: [] }; ink[view()].push(now); add(e);
  }
  function move(e) { if (now === 'e') rub(e); else if (now) add(e); }
  function up() {
    if (now === 'e' && hist.length && hist[hist.length - 1].a.length === ink[view()].length) hist.pop();   /* 沒擦到東西，不佔一步復原 */
    now = null;
  }
  function setDraw(v) { drawing = v; if (!cv) return; cv.classList.toggle('on', v); paintPen(); }
  function paintPen() {
    var auto = penSeen(), b = $('p3pen');
    b.style.display = auto ? 'none' : ''; b.classList.toggle('on', drawing); b.textContent = drawing ? '✎ 寫字中' : '✎ 寫字';
    document.querySelectorAll('#nq2-p3 [data-c]').forEach(function (x) { x.classList.toggle('on', !erase && (drawing || auto) && COL[+x.getAttribute('data-c')][0] === pen); });
    $('p3er').classList.toggle('on', erase && (drawing || auto));
    $('p3tab').classList.toggle('pen', drawing || auto); $('p3tab').classList.toggle('er', erase); $('p3tab').style.setProperty('--c', pen);   /* 頁籤上的圓點＝現在的筆色 */
  }
  function panel(on) { $('p3').classList.toggle('open', on); $('p3tab').classList.toggle('open', on); }
  function buildQuiz() {
    var q = quiz(), bar = el('div', { id: 'nq2-p3' },
      '<div class="g"><button type="button" id="nq2-p3pen">✎ 寫字</button>' +
      COL.map(function (c, i) { return '<button type="button" class="co" data-c="' + i + '" style="--c:' + c[0] + '" aria-label="' + c[1] + '"></button>'; }).join('') +
      '<button type="button" id="nq2-p3er">橡皮擦</button><button type="button" id="nq2-p3un">↶ 復原</button><button type="button" id="nq2-p3cl">清除</button></div>' +
      '<div class="g" id="nq2-p3r"><button type="button" id="nq2-p3view">一題一題</button></div>');
    q.appendChild(bar);
    /* 工具收在右邊頁籤（老師 12/28：底下那排擋螢幕）；開始寫字、點題目就自動收起 */
    var tab = el('button', { type: 'button', id: 'nq2-p3tab', 'aria-label': '畫筆與字級' }, '<i></i>工具');
    q.appendChild(tab); tab.onclick = function () { panel(!bar.classList.contains('open')); };
    $('qlist').addEventListener('pointerdown', function () { panel(false); }, true);
    /* 一題一題的上一題、下一題放在上方，不用開頁籤 */
    var nav = el('span', { id: 'nq2-p3nav' }, '<button type="button" id="nq2-p3prev" aria-label="上一題">◀</button><b id="nq2-p3pg"></b><button type="button" id="nq2-p3next" aria-label="下一題">▶</button>');
    var t = q.querySelector('.qhead .t'); t.parentNode.insertBefore(nav, t.nextSibling);
    var r = $('p3r'); r.insertBefore($('bLg'), r.firstChild); r.insertBefore($('bSm'), r.firstChild);
    cv = el('canvas', { id: 'nq2-p3cv' }); q.appendChild(cv); cx = cv.getContext('2d');

    [['bSm', -.1], ['bLg', .1]].forEach(function (x) { var b = $(x[0]), old = b.onclick; b.onclick = function () { zoom(x[1], old); }; });
    $('p3prev').onclick = function () { go(-1); };
    $('p3next').onclick = function () { go(1); };
    $('p3view').onclick = function () { one = !one; if (one) cur = 0; $('qlist').scrollTop = 0; paintView(); fit(); panel(false); };
    $('p3pen').onclick = function () { setDraw(!drawing); };
    $('p3er').onclick = function () { erase = !erase; if (!drawing && !penSeen()) setDraw(true); paintPen(); };
    $('p3un').onclick = function () { var h = hist.pop(); if (h) { ink[h.v] = h.a; redraw(); } };
    $('p3cl').onclick = function () { keep(); ink[view()] = one ? ink.one.filter(function (s) { return s.b !== cur; }) : []; redraw(); };
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return;
      pen = COL[+b.getAttribute('data-c')][0]; erase = false;
      if (!drawing && !penSeen()) setDraw(true); else paintPen();
    });

    /* 滑鼠、手指：按了「寫字」畫布才接手 */
    cv.addEventListener('pointerdown', function (e) { if (e.button) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (er) {} if (!now) { down(e); cv._id = e.pointerId; } });
    cv.addEventListener('pointermove', function (e) { if (now && e.pointerId === cv._id) move(e); });
    ['pointerup', 'pointercancel'].forEach(function (t) { cv.addEventListener(t, function (e) { if (now && e.pointerId === cv._id) up(); }); });
    cv.addEventListener('wheel', function (e) { $('qlist').scrollTop += e.deltaY; }, { passive: true });
    /* Apple Pencil：不用切換 */
    if (window.rkPenHook) window.rkPenHook(window, {
      ok: function (t) { return showing() && !!(t && t.closest) && !!t.closest('#nq2-qlist,#nq2-p3cv') && !t.closest('button,input'); },
      down: function (e) {
        if (window.wkInkState) wkInkState.penSeen = true;
        try { sessionStorage.setItem('rk_pen_seen', '1'); } catch (er) {}
        if (now) up();
        if (drawing) setDraw(false); else paintPen();
        down(e);
      }, move: move, up: up
    });

    $('qlist').addEventListener('scroll', redraw, { passive: true });
    window.addEventListener('resize', function () { if (showing()) { fit(); redraw(); } });
    new MutationObserver(onOpen).observe($('qlist'), { subtree: true, attributes: true, attributeFilter: ['class'] });
    $('qlist').addEventListener('click', function (e) { var x = e.target.closest('.qc'); if (x) setTimeout(function () { reveal(x); }, 0); });
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { if (showing()) { fit(); redraw(); } });
    new MutationObserver(onPaper).observe($('qlist'), { childList: true });
    new MutationObserver(function () { if (showing()) { paintPen(); fit(); redraw(); } else { setDraw(false); panel(false); } }).observe(q, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('keydown', function (e) {
      if (!showing() || !one || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || (e.target.closest && e.target.closest('input,select,textarea'))) return;
      e.preventDefault(); e.stopPropagation(); go(e.key === 'ArrowLeft' ? -1 : 1);
    }, true);
    paintPen();
  }
  /* 125 晚一點才加上「小考紀錄」鈕：移到選題畫面，考卷上方只留要用的 */
  function moveRec(n) { var b = $('v108rec'); if (b) $('dark').parentNode.insertBefore(b, $('dark')); else if (n < 40) setTimeout(function () { moveRec(n + 1); }, 500); }
  function boot() { if (!$('quiz') || !window.nq2SetSegs) return; buildSetup(); buildQuiz(); moveRec(0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); }); else boot();
})();

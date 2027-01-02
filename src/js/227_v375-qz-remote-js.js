(function () {
  'use strict';
  /* V375（老師 12/31「你的遙控器沒有做到題目講解的部分」）：題目頁的手機遙控。
     ・對象：基礎練習、習作選擇題、A卷（逐題、手寫、對答案）、課堂提問、歷屆考題、形音義題、補充講義的空格／答案／解析、習作答案總覽。
     ・下一步（219）：先一個一個打開選項解析（題幹拆成甲乙丙丁的，從甲開始），再公布答案，全開了才換頁。A卷「語譯」不排進下一步，用點的。
     ・點手機上的選項、答案 → 打開那一個；再點收起；「全部公布／全部收起」。
     ・平板上用手點也一樣會回報，手機看得到開了哪些。
     回報：186 把 state() 接在頁面代號後面＝@<幾個>.<開了哪些，16 進位，第 1 個＝最低位>.<下一步：第幾個｜a＝公布答案｜-＝換頁>.<答案出來了沒 1/0>。
     這一頁「第幾個」的順序，手機 tn/index.html 的 qzEls() 要和這裡的 units() 一樣；手機會核對個數，不同就不給點。 */
  var T = window.V217TN; if (!T) return;
  var OD = '.iq-od,.aq-od,.wq-od';
  function vis(e) { return !!e && e.getClientRects().length > 0; }
  function all(r, q) { return [].slice.call(r.querySelectorAll(q)); }
  function page() {
    if (typeof wkSlides === 'undefined' || typeof wkIdx === 'undefined') return null;
    var s = wkSlides[wkIdx], r = null; if (!s) return null;
    ['wkfs-body', 'wk-slide-area'].some(function (x) { var b = document.getElementById(x), e = b && b.querySelector('.wk-slide'); if (vis(e)) { r = e; return true; } return false; });
    return r ? units(s, r) : null;
  }
  /* m：opt＝選項（a＝記「答案出來了沒」的那一層）、sum＝總覽（下一步一次全開）、one＝照順序一個一個開 */
  function units(s, r) {
    var u = [], m = 'one', has = function (c) { return r.classList.contains(c); }, a;
    if (s.type === 'iquiz' && has('wks-iquiz')) { u = all(r, '.iq-opt'); m = 'opt'; a = r; }
    else if (s.type === 'aq' && has('wks-aq')) { u = all(r, '.aq-opt').concat(all(r, '.aq-trbox')); m = 'opt'; a = r; }
    else if ((s.type === 'work' || s.type === 'iadv') && has('wks-work')) { a = r.querySelector('.wq-item'); if (all(r, '.wq-item').length !== 1) return null; u = all(r, '.wq-opt'); m = 'opt'; }
    else if (s.type === 'ahand' && has('wks-work')) { u = all(r, '.ah-a'); m = 'sum'; }
    else if (s.type === 'asheet' && has('wks-asheet')) { u = all(r, '.as-a'); m = 'sum'; }
    else if (s.type === 'work_answers' && has('wks-workanswers')) { u = chips(r).length ? [r] : []; m = 'sum'; }
    else if (s.type === 'question' && has('wks-question')) u = all(r, '.wks-q-ansbox');
    else if (s.type === 'exam' && has('wks-exam')) u = all(r, '.wks-exam-ansbox');
    else if (s.type === 'charquiz' && has('wks-charquiz')) u = all(r, '.wks-cq-card');
    else if (s.type === 'hd2' && has('wks-hd2')) u = all(r, '.jy-blank').concat(all(r, '.hd-ansbox'), all(r, '.hd-box'));
    if (m === 'opt') u = all(r, '.jy4-l.has').concat(u);   /* 190 把甲乙丙丁的解析拆到題幹各項底下 → 也算解析 */
    return u.length ? { s: s, r: r, u: u, m: m, a: a } : null;
  }
  function chips(r) { return all(r, '.wk-ao-chip,.wk-ao-choice'); }
  function isOpt(e) { return /(^| )(iq|aq|wq)-opt( |$)/.test(e.className); }
  function isJy(e) { return e.classList.contains('jy4-l'); }
  function cls(e) { return isOpt(e) ? 'on' : isJy(e) ? 'jy4-on' : 'show'; }
  function on(p, e) { return e === p.r ? chips(e).every(function (c) { return c.classList.contains('v68-show'); }) : e.classList.contains(cls(e)); }
  function shown(p) { return p.a ? p.a.classList.contains('ans-on') : p.u.every(function (e) { return on(p, e); }); }
  function nextOf(p) {
    var i;
    if (p.m === 'sum') return shown(p) ? '-' : 'a';
    if (p.m === 'opt') {
      for (i = 0; i < p.u.length; i++) if (!on(p, p.u[i]) && (isJy(p.u[i]) || (isOpt(p.u[i]) && p.u[i].querySelector(OD)))) return i;
      return shown(p) ? '-' : 'a';
    }
    var c = p.u.filter(function (e) { return !on(p, e) && vis(e); });   /* 照畫面由上往下；包在還沒打開的框裡的先不算 */
    c.sort(function (x, y) { return x.compareDocumentPosition(y) & 4 ? -1 : 1; });
    return c.length ? p.u.indexOf(c[0]) : '-';
  }
  function state() {
    var p = null; try { p = page(); } catch (e) {} if (!p) return '';
    var h = '', i, v = 0;
    for (i = 0; i < p.u.length; i++) { if (on(p, p.u[i])) v |= 1 << (i % 4); if (i % 4 === 3 || i === p.u.length - 1) { h = v.toString(16) + h; v = 0; } }
    return '@' + p.u.length + '.' + h + '.' + nextOf(p) + '.' + (shown(p) ? 1 : 0);
  }
  /* 解析打開後可能在畫面外：捲到看得到（用手點時不捲，老師自己會看） */
  function show(e) { setTimeout(function () { if (e.isConnected) e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60); }
  /* 選項、甲乙丙丁只開解析：用手點到最後一個選項時 iqOpt 會連答案一起公布，遙控要留到下一步才公布，所以不走 click */
  function open(p, e) {
    if (!on(p, e)) { if (!isOpt(e) && !isJy(e)) e.click(); e.classList.add(cls(e)); }
    show(e);
  }
  function answer(p, v) {   /* 只公布／收起答案，不動解析 */
    var k = p.a.getAttribute('data-ans') || '';
    p.a.classList.toggle('ans-on', v);
    p.u.forEach(function (e) { if (isOpt(e)) e.classList.toggle('right', v && k.indexOf(e.getAttribute('data-k')) >= 0); });
    if (v) { var b = ['.iq-ansbox', '.aq-ansbox', '.wq-ansbox'].map(function (q) { return p.r.querySelector(q); }).filter(vis)[0]; if (b) show(b); }
  }
  function openAll(p) {
    var b = p.r.querySelector('.iq-onoff,.as-all,.jy-toggle-all');
    if (p.u[0] === p.r) chips(p.r).forEach(function (c) { c.classList.add('v68-show'); });
    else p.u.forEach(function (e) { if (!e.classList.contains('aq-trbox')) e.classList.add(cls(e)); });
    if (p.a) answer(p, true);
    label(p, true);
    if (vis(b) && window.popFx) window.popFx(b);
  }
  function closeAll(p) {
    if (p.u[0] === p.r) { chips(p.r).forEach(function (c) { c.classList.remove('v68-show'); }); return; }
    p.u.forEach(function (e) { e.classList.remove(cls(e)); });
    if (p.a && !keep(p)) answer(p, false);
    label(p, false);
  }
  function keep(p) { return p.s.type === 'work' || p.s.type === 'iadv'; }   /* 習作本來就直接顯示答案（056），只收解析 */
  function label(p, v) {   /* 平板自己那顆「全部顯示」按鈕的字跟著改 */
    var b = p.r.querySelector('.iq-onoff'), j = p.r.querySelector('.jy-toggle-all'), s = p.r.querySelector('.as-all');
    if (b) b.textContent = v ? '關' : '開';
    if (j && p.s.type === 'hd2') j.textContent = v ? '隱藏全部答案' : '顯示全部答案';
    if (s) s.textContent = p.s.type === 'aq' ? '全部顯示' : v ? '已全部顯示' : '顯示全部答案';
  }
  window.QZRC = {
    state: state,
    next: function () {
      var p = page(), n = p ? nextOf(p) : '-'; if (n === '-') return false;
      if (n !== 'a') open(p, p.u[n]); else if (p.a) answer(p, true); else openAll(p);
      T.now(); return true;
    },
    tap: function (c) {
      var p = page(); if (!p || T.sid(p.s) !== c.id) return false;   /* 平板已經換到別頁：不動 */
      if (c.sub === 'all') { if (c.off) closeAll(p); else openAll(p); T.now(); return true; }
      if (c.sub === 'ans') { if (!p.a || keep(p)) return false; answer(p, !c.off); T.now(); return true; }
      var m = /^u(\d+)$/.exec(c.sub), e = m && p.u[+m[1]]; if (!e || e === p.r) return false;
      if (c.off) e.classList.remove(cls(e)); else open(p, e);
      T.now(); return true;
    }
  };
  /* 平板上用手點開、收起 → 也回報（內容沒變 186 不會送） */
  document.addEventListener('click', function (e) { if (e.target && e.target.closest && e.target.closest('#wk-slide-area,#wkfs-body')) setTimeout(function () { if (state()) T.now(); }, 0); }, true);
})();

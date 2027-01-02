/* V365（老師 12/26：要跨到高一下，也是 L1、L2，會和上學期打架）——學期與課次，全站共用這一份。
   ・課次編號：第一冊 L1～L10＝1～10（舊資料不動）、第二冊 L1～L10＝11～20；存檔都存編號，畫面用 lab() 換成「L1」。
   ・畫面上的 L 幾是跟「那一筆的日期」比：和那個學期同一冊寫 L1；上一冊寫「上L1」、下一冊寫「下L1」。
     跟日期比、不跟今天比，同一筆的名稱才不會到了下學期就變掉（成績系統會拿名稱比對）。
   ・一份考卷算哪個學期：課次有第二冊 → 下學期；否則看日期（考試日／期限／建立日）。
   ・t/index.html、tn/index.html 裡也有一份，由 tools/build.py 從這支抄過去，不要手改那兩份。
     成績後台 Code.gs 的 TERMS 要和這裡相同（scripts/成績系統/term_test.js 會比對）。 */
(function (root) {
  'use strict';
  /* [TEXTBOOK 課名, 短名]，照課本順序。第二冊照翰林 114 下目錄，老師還沒用手上的 115 課本核對（OK[2]＝false 時，選課的地方會寫「待核對」） */
  var BOOKS = {
    1: [['身為魚販', '身為魚販'], ['世說新語選', '世說新語選'], ['師說', '師說'], ['珍珠奶茶', '珍珠奶茶'], ['臺灣最美麗的火車線', '火車線'],
      ['論語選—子路曾皙冉有公西華侍坐', '侍坐'], ['樂府詩選—長干行', '長干行'], ['茫茫人海中的一名女孩', '茫茫人海'], ['桃花源記', '桃花源記'], ['極短篇小說選', '極短篇']],
    2: [['人定勝天', '人定勝天'], ['岳陽樓記', '岳陽樓記'], ['現代詩選', '現代詩選'], ['孟子選—性善之四端', '孟子選'], ['郁離子選', '郁離子選'],
      ['鬼頭刀', '鬼頭刀'], ['唐詩選', '唐詩選'], ['咖啡隨想錄', '咖啡隨想錄'], ['種樹郭橐駝傳', '郭橐駝傳'], ['髻', '髻']]
  };
  var OK = { 1: true, 2: false };
  var BOOK_NAME = { 1: '第一冊', 2: '第二冊' };
  /* from＝那個學期的第一天（學制：上學期 8/1～1/31、下學期 2/1～7/31），不是開學日；開學日、課表、行事曆另外設 */
  var TERMS = [{ id: '115-1', from: '2026-08-01', book: 1, name: '上學期' }, { id: '115-2', from: '2027-02-01', book: 2, name: '下學期' }];

  var B2_FROM = '2027-01-01';   /* 這天以前不會有第二冊：以前的按鈕有 L11、L12，萬一有人點過，照舊算上學期、照舊寫 L11 */

  var KEY = {}, SHORT = {}, NUM = {}, ALL = [];
  Object.keys(BOOKS).forEach(function (b) {
    BOOKS[b].forEach(function (x, i) { var n = (b - 1) * 10 + i + 1; KEY[n] = x[0]; SHORT[n] = x[1]; NUM[x[0]] = n; ALL.push(n); });
  });
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() {   /* 測試時間和 V82.fakeNow 共用 */
    try { var f = sessionStorage.getItem('v82FakeNow'); if (f) { var o = JSON.parse(f); return ymd(new Date(o.t + (Date.now() - o.set))); } } catch (e) {}
    return ymd(new Date());
  }
  function book(n) { return Math.floor((+n - 1) / 10) + 1; }
  function no(n) { return (+n - 1) % 10 + 1; }
  function nums(b) { return ALL.filter(function (n) { return book(n) === +b; }); }
  function list(ls) { return (Array.isArray(ls) ? ls : String(ls == null ? '' : ls).split(',')).filter(function (x) { return x !== '' && x != null; }).map(Number).filter(function (n) { return n > 0; }); }
  function term(d) { d = d || today(); var t = TERMS[0]; TERMS.forEach(function (x) { if (d >= x.from) t = x; }); return t; }
  function termById(id) { return TERMS.filter(function (x) { return x.id === id; })[0] || TERMS[0]; }
  function lesOf(it) {   /* 課次欄；空白就看名稱裡的考卷編號 L1101 */
    var L = list(it.lessons); if (L.length) return L;
    var m = /L(\d{2})\d{2}/.exec(it.title || ''); return m ? [+m[1]] : [];
  }
  function termOf(it) {
    var day = String(it.issued || it.due || it.date || it.created || '').slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) day = '';
    var byDay = day ? term(day) : TERMS[0], b = 0;   /* 沒有任何日期的舊考卷留在上學期，不跟著今天跑 */
    if (day && day < B2_FROM) return byDay;
    lesOf(it).forEach(function (n) { if (KEY[n]) b = Math.max(b, book(n)); });
    var byBook = TERMS.filter(function (x) { return x.book === b; })[0];
    return byBook && byBook.from > byDay.from ? byBook : byDay;
  }
  function lab(n, d) {
    d = d || today();
    if (!(+n > 0) || (+n > 10 && d < B2_FROM)) return 'L' + n;
    var b = book(n), c = term(d).book;
    return (b < c ? '上L' : b > c ? '下L' : 'L') + no(n);
  }
  /* 選課用：那天可以選哪幾冊（2027/1/1 起才出現第二冊）；want＝老師點的冊，不能選就用那個學期的冊 */
  function books(d) { return (d || today()) < B2_FROM ? [1] : [1, 2]; }
  function pickBook(want, d) { return books(d).indexOf(+want) >= 0 ? +want : term(d).book; }
  function bookName(b) { return BOOK_NAME[b] + (OK[b] ? '' : '（課次待核對）'); }
  function sorted(ls) { return list(ls).sort(function (a, b) { return a - b; }); }
  function labs(ls, d, sep) { return sorted(ls).map(function (n) { return lab(n, d); }).join(sep == null ? '、' : sep); }
  function range(ls, d) {   /* 連續的課併成區間：L1–3；不跨冊併 */
    var a = sorted(ls), out = [], i = 0;
    while (i < a.length) { var j = i; while (j + 1 < a.length && a[j + 1] === a[j] + 1 && book(a[j + 1]) === book(a[i])) j++; out.push(lab(a[i], d) + (j > i ? '–' + no(a[j]) : '')); i = j + 1; }
    return out.join('、');
  }
  root.RSEM = { KEY: KEY, SHORT: SHORT, NUM: NUM, ALL: ALL, BOOKS: BOOKS, BOOK_NAME: BOOK_NAME, OK: OK, TERMS: TERMS, today: today, book: book, no: no, nums: nums,
    num: function (k) { return NUM[k] || 0; }, books: books, pickBook: pickBook, bookName: bookName, term: term, termById: termById, termOf: termOf, lab: lab, labs: labs, range: range };
})(window);

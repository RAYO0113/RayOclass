/* 教學進度（老師專用，2026-10-06）
   - 資料：localStorage 'plan_v1'＝{ v:1, cls:{ 班名:{ start, until, items:[{id,t,q}], log:{ '日期|節':{s,n,at} } } } }
     items＝依序要上的項目（一項＝一節；q＝這節課前第幾次小考）；日期不寫死，由課表推算。
     log＝老師標記的例外：ok 照預定上完、part 沒上完（下節繼續）、more 多上完 n 項、skip 這節沒上課、at 上到某課第 stop 句（V338）。沒標記的過去節次視為照預定上完。
   - 可用節次＝課表（tp_schedule_v1，否則預設課表）＋調課（tp_override_v1）－學校行事的放假／段考日（V101）。
   - 學生看不到：學生端 Apps Script（stuGet）只讀 exam_cal_v1、nq-records-v1；學生筆記版也不含本程式。
   - 雲端同步：v107 KEYS 加 'plan_v1'（舊站不認得這個鍵，下載時會略過，不會覆寫）。
   - 自動判斷（老師 10/6）：課文項目記 les（課名）＋to（預定上到第幾句，ord 同 V82）。節次過了、老師沒手動標記時，
     讀 V82 該節紀錄（tp_hist_v1，或仍在暫存的 tp_live_v1）該課「最後停的位置」：未到 to → 沒上完；超過下一個課文項目的 to → 多上；
     其餘 → 上完。這節沒開這課 → 照預定。手動標記永遠優先。
   - 顯示：日曆格子（淡色虛線）＋日曆右側「教學進度」＋「📘 教學進度表」編輯視窗＋班級進度面板（待確認、接下來、排不下警示）。 */
(function () {
  'use strict';
  var K = 'plan_v1', SHOW = 'plan_show_v1';
  var CCOL = ['#1f7a7a', '#c0662a', '#6b4aa0', '#3d8a3d'];   /* 同 v98 四班顏色 */
  var WD = ['日', '一', '二', '三', '四', '五', '六'];
  var DEF_PERIODS = [
    { p:1, start:'08:10', end:'09:00' }, { p:2, start:'09:10', end:'10:00' }, { p:3, start:'10:10', end:'11:00' }, { p:4, start:'11:10', end:'12:00' },
    { p:5, start:'13:20', end:'14:10' }, { p:6, start:'14:15', end:'15:05' }, { p:7, start:'15:25', end:'16:15' }, { p:8, start:'16:20', end:'17:10' }];
  var DEF_SLOTS = [[1,1,'冷一孝'],[1,2,'冷一忠'],[1,3,'建一忠'],[1,5,'建一孝'],[2,5,'建一孝'],[3,2,'冷一孝'],[3,3,'冷一孝'],[3,4,'冷一忠'],
    [4,1,'建一孝'],[4,3,'冷一孝'],[4,5,'建一忠'],[5,1,'建一忠'],[5,2,'建一忠'],[5,5,'冷一忠'],[5,6,'冷一忠'],[5,7,'建一孝']];
  /* 範本：115-1 第一次段考後～第二次段考前（老師 10/6 定）；小考在上課前考 */
  var LY = '論語選—子路曾皙冉有公西華侍坐', HC = '臺灣最美麗的火車線';
  var TEMPLATES = [{
    name: '115-1 一段後～二段前（論語・火車線・樂府）', start: '2026-10-19', until: '2026-11-23',
    items: [['作文檢討'], ['論語① 孔子與儒家'], ['論語② 課文', 1, LY], ['論語③ 課文', 2, LY], ['論語④ 課文', 3, LY],
      ['論語 習作（交換改＋檢討）'], ['論語 A卷'], ['論語 A卷檢討'],
      ['火車線① 課文', 0, HC], ['火車線② 課文', 0, HC], ['火車線 習作（交換改＋檢討）'], ['火車線 A卷'], ['火車線 A卷檢討'],
      ['樂府① 詩的流變'], ['樂府② 長干行', 1], ['樂府③ 長干行', 2], ['樂府④ 長干行', 3],   /* 長干行課文資料建好後再補課名 */
      ['樂府 習作（交換改＋檢討）'], ['樂府 A卷'], ['樂府 A卷檢討']]
  }];
  /* 老師 10/16 改：火車線 → 作文說明 → 論語 → 珍奶。四班順序相同（日期由課表推算，已對過老師的表）；
     冷一忠多一節（10/21 三 7 調課，要在調課裡設定），最後一項是彈性節。q＝第幾次小考 */
  var ZN = '珍珠奶茶';
  var ITEMS_1016 = [['公佈成績＋劃卡＋劉克襄＋自然書寫＋題解'],
    ['火車線課文 1', 0, HC], ['火車線課文 2（注釋小考）', 1, HC], ['火車線習題＋習作檢討'], ['火車線 A卷'], ['火車線 A卷檢討'],
    ['作文說明'], ['儒家＆孔子'], ['論語補充講義＋題解（小考）', 2],
    ['論語課文 1', 0, LY], ['論語課文 2', 0, LY], ['論語課文 3', 0, LY], ['論語課文 4（注釋小考）', 3, LY],
    ['論語習題＋習作檢討'], ['論語 A卷'], ['論語 A卷檢討'],
    ['珍珠奶茶', 0, ZN], ['珍奶習作檢討＋A卷'], ['珍奶 A卷檢討']];
  TEMPLATES.unshift(
    { name: '10/16 版（建一忠、建一孝、冷一孝）', start: '2026-10-19', until: '2026-11-23', items: ITEMS_1016 },
    { name: '10/16 版（冷一忠，多一節彈性）', start: '2026-10-19', until: '2026-11-23', items: ITEMS_1016.concat([['彈性節／段考總複習']]) });
  var MARK = { ok: '✓ 照預定', part: '⏸ 沒上完', more: '⏭ 多上', skip: '🚫 沒上課', at: '📍 上到' };

  function get(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { alert('儲存失敗，可能是瀏覽器限制。'); return false; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var a = String(s).split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function md(s) { var a = String(s).split('-'); return (+a[1]) + '/' + (+a[2]); }
  function toMin(t) { var a = String(t).split(':'); return (+a[0]) * 60 + (+a[1]); }
  function uid() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function classes() { return (typeof CLS_LIST !== 'undefined' && CLS_LIST) || []; }
  function ccol(c) { var i = classes().indexOf(c); return CCOL[i < 0 ? 0 : i % CCOL.length]; }
  function short(c) { return String(c).replace('一', ''); }
  function now() {   /* 與 V82 相同：測試時可用 sessionStorage v82FakeNow 模擬時間 */
    try { var f = sessionStorage.getItem('v82FakeNow'); if (f) { var o = JSON.parse(f); return new Date(o.t + (Date.now() - o.set)); } } catch (e) {}
    return new Date();
  }
  function shown() { return !!(window.V98CAL && V98CAL.mode && V98CAL.mode() === 'p'); }   /* V319：只有「進度模式」顯示進度（原本的「顯示進度」勾選拿掉） */
  var SEM_END = '2027-01-19';   /* V319：115-1 最後上課日（1/20 休業式不上課，V320 改）；進度表沒設結束日（或比這早）就排到這天 */

  /* ── 資料 ── */
  function load() { var p = get(K, null); if (!p || typeof p !== 'object' || !p.cls) p = { v: 1, cls: {} }; return p; }
  function save(p) { return put(K, p); }
  function plan(p, c) { var x = p.cls[c]; if (!x) return null; if (!Array.isArray(x.items)) x.items = []; if (!x.log || typeof x.log !== 'object') x.log = {}; return x; }

  /* ── 可用節次 ── */
  function sched() {
    var s = get('tp_schedule_v1', null);
    if (s && s.periods && s.slots) return { periods: s.periods, slots: s.slots.filter(function (x) { return x.normal !== false; }).map(function (x) { return [x.wd, x.p, x.cls]; }) };
    return { periods: DEF_PERIODS, slots: DEF_SLOTS };
  }
  function dayOff(ds) {
    try { return !!(window.V101 && V101.eventsOn(ds).some(function (e) { return e.c === 'off' || e.c === 'exam'; })); } catch (e) { return false; }
  }
  /* 某班 from～to 之間的節次（含調課）：[{key,date,p,manual}] */
  function slots(c, from, to) {
    var S = sched(), ovr = get('tp_override_v1', {}) || {}, out = [];
    for (var d = parse(from), end = parse(to); d <= end; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
      var ds = ymd(d), wd = d.getDay();
      if (dayOff(ds)) continue;
      S.periods.forEach(function (P) {
        var key = ds + '|' + P.p, sl = S.slots.filter(function (x) { return x[0] === wd && x[1] === P.p; })[0];
        var o = ovr[key], who = o ? (o.cls || '') : (sl ? sl[2] : '');   /* V122：調課 cls 空白＝這節不上課（原本會退回課表） */
        if (who === c) out.push({ key: key, date: ds, p: P.p, end: P.end, manual: !!(o && o.cls) });
      });
    }
    return out;
  }
  function slotPast(r) { var n = now(), t = ymd(n); return r.date < t || (r.date === t && n.getHours() * 60 + n.getMinutes() >= toMin(r.end || '23:59')); }

  /* ── 課文句子（ord 算法同 V82 firstOrd：該段第一頁之前的句數＋1＋句序） ── */
  var sentCache = {};
  function plainHead(t) {   /* 去標記同 V82 plain()：{n:號|字} 取字，其他 {x:字|注} 取字；可巢狀 */
    var s = String(t || '').replace(/<[^>]+>/g, ''), prev;
    do { prev = s; s = s.replace(/\{([a-z]):([^{}]*)\}/g, function (_, tag, body) {
      var i = body.indexOf('|'); if (i < 0) return body;
      return tag === 'n' ? body.slice(i + 1) : body.slice(0, i); }); } while (s !== prev);
    return s.replace(/[‹›]/g, '').slice(0, 8);
  }
  function sentences(k) {
    if (sentCache[k]) return sentCache[k];
    var T = (typeof TEXTBOOK !== 'undefined' && TEXTBOOK[k]) || null, P = (T && T.textPages) || [], first = {}, n = 0, out = [], seen = {};
    P.forEach(function (pg) { if (!(pg.seg in first)) first[pg.seg] = n + 1; n += (pg.lines || []).length; });
    P.forEach(function (pg) { (pg.lines || []).forEach(function (L, li) {
      var o = first[pg.seg] + li; if (seen[o]) return; seen[o] = 1;
      var full = plainFull(L.text), notes = (String(L.text || '').match(/\{n:/g) || []).length;
      out.push({ ord: o, seg: pg.seg, head: plainHead(L.text), tail: full.replace(/[，。！？；：、「」『』（）\s]+$/, '').slice(-6).replace(/^[，。！？；：、「」『』（）]+/, ''), w: full.replace(/[，。！？；：、「」『』（）\s]/g, '').length + 5 * notes });   /* V321：份量＝字數＋注釋（一個注釋算 5 字） */
    }); });
    out.sort(function (a, b) { return a.ord - b.ord; });
    return (sentCache[k] = out);
  }
  function plainFull(t) { var s = String(t || '').replace(/<[^>]+>/g, ''), prev;
    do { prev = s; s = s.replace(/\{([a-z]):([^{}]*)\}/g, function (_, tag, body) { var i = body.indexOf('|'); if (i < 0) return body; return tag === 'n' ? body.slice(i + 1) : body.slice(0, i); }); } while (s !== prev);
    return s.replace(/[‹›]/g, ''); }
  function textLessons() { var T = (typeof TEXTBOOK !== 'undefined') ? TEXTBOOK : {}; return Object.keys(T).filter(function (k) { return (T[k].textPages || []).length; }); }
  /* 某課的課文項目依段落平均分句（段落邊界取最接近 總句數×j/項數 的位置） */
  /* V321（老師 12/16：點了幾節，各節從哪句上到哪句）：依份量（字數＋注釋）平均切，盡量切在段落結尾；
     段落太長才從段中切。每節至少一句。 */
  function autoSplit(items, k) {
    var idx = []; items.forEach(function (it, i) { if (it.les === k) idx.push(i); });
    var S = sentences(k); if (!idx.length || !S.length) return;
    var n = idx.length, N = S.length, cum = [], tot = 0;
    S.forEach(function (x) { tot += Math.max(1, x.w || 1); cum.push(tot); });
    var start = 0;   /* 下一節從 S[start] 開始 */
    idx.forEach(function (ii, j) {
      if (j === n - 1) { items[ii].to = S[N - 1].ord; return; }
      var want = tot * (j + 1) / n, best = -1, bs = Infinity, hi = N - (n - j - 1) - 1;   /* 後面每節至少留一句 */
      for (var e = start; e <= hi; e++) {
        var segEnd = e === N - 1 || S[e + 1].seg !== S[e].seg;
        var sc = Math.abs(cum[e] - want) / tot + (segEnd ? 0 : 0.12);
        if (sc < bs) { bs = sc; best = e; }
      }
      if (best < start) best = Math.min(start, N - 1);
      items[ii].to = S[best].ord; start = best + 1;
    });
  }
  /* 某課文項目的範圍：{a,b,ha,tb,segA,segB} */
  function rangeOf(items, i, row) {
    var it = items[i]; if (!it || !it.les) return null;
    var o = row && row.rg && row.rg[i];
    if (o) { var S0 = sentences(it.les), A0 = null, B0 = null; S0.forEach(function (x) { if (!A0 && x.ord >= o.a) A0 = x; if (x.ord <= o.b) B0 = x; });
      if (A0 && B0 && B0.ord >= A0.ord) return { a: A0.ord, b: B0.ord, ha: A0.head, tb: B0.tail, segA: A0.seg, segB: B0.seg }; }
    if (items.some(function (o) { return o.les === it.les && !o.to; })) { items = items.map(function (o) { return o.les ? { les: o.les } : {}; }); autoSplit(items, it.les); it = items[i]; }   /* 舊資料沒切過：當場算 */
    var prev = 0; for (var j = 0; j < i; j++) if (items[j].les === it.les && items[j].to) prev = items[j].to;
    var S = sentences(it.les), A = null, B = null;
    S.forEach(function (x) { if (!A && x.ord > prev) A = x; if (x.ord === it.to) B = x; });
    return A && B ? { a: A.ord, b: B.ord, ha: A.head, tb: B.tail, segA: A.seg, segB: B.seg } : null;
  }
  function rangeHTML(items, i, row) {
    var R = rangeOf(items, i, row); if (!R) return '';
    var seg = R.segA === R.segB ? R.segA : R.segA + '～' + R.segB;
    return '<div class="v321-rg">📖 ' + esc(seg) + '：「' + esc(R.ha) + '…」到「…' + esc(R.tb) + '」<small>（第' + R.a + '～' + R.b + '句）</small></div>';
  }
  /* 該節實際上課紀錄中，某課「最後停的位置」（第幾句）；沒有紀錄或沒開這課 → null */
  function stopAt(c, s, k) {
    var parts = null, h = get('tp_hist_v1', []);
    if (Array.isArray(h)) h.forEach(function (x) { if (x && x.date === s.date && x.period === s.p && x.classId === c && x.parts && x.parts[k]) parts = x.parts; });
    if (!parts) { var lv = get('tp_live_v1', null); if (lv && lv.key === s.key && lv.classId === c && lv.parts && lv.parts[k]) parts = lv.parts; }
    if (!parts) return null;
    var pt = parts[k]; if (pt.carried) return null;   /* V236：接續上節畫面（整節沒碰）不拿來判斷進度，照舊當作沒紀錄 */
    var a = pt.last && (pt.last.ord || pt.last.r), b = pt.max && (pt.max.ord || pt.max.r);
    return a || b || null;
  }
  /* 自動判斷：回傳 {s:'at', les, stop} 或 null（V338：跟老師手動選「上到第幾句」同一套算法） */
  function judge(x, c, s, i) {
    var it = x.items[i]; if (!it || !it.les || !it.to) return null;
    var st = stopAt(c, s, it.les); if (!st) return null;
    return { s: 'at', les: it.les, stop: st };
  }
  /* V338（老師 12/21：多上到哪一句、少上只上到哪一句）：log {s:'at', les, stop}＝這節實際停在某課第 stop 句。
     stop 沒到預定 → 這項下節接著上（從 stop+1 句開始）；超過 → 後面同一課的項目往前補，停在半途的那項下節接著上。 */
  function lesItem(x, g, les) { for (var q = 0; q < g.length; q++) { var it = x.items[g[q]]; if (it.les && it.to && (!les || it.les === les)) return g[q]; } return -1; }
  function pTo(x, k) { var it = x.items[k], pv = 0; for (var j = 0; j < k; j++) if (x.items[j].les === it.les && x.items[j].to) pv = x.items[j].to; return pv; }
  function atStop(x, i, L) {
    var n = x.items.length, g = grp(x, i), k0 = lesItem(x, g, L.les);
    if (k0 < 0) return { its: g, part: false, i: i + g.length, k0: -1 };
    var st = +L.stop || 0, les = x.items[k0].les;
    if (st < x.items[k0].to) return { its: g, part: true, i: i, k0: k0 };
    var its = g.slice(), j = i + g.length;
    while (j < n) {
      var g2 = grp(x, j), k2 = lesItem(x, g2, les); if (k2 < 0) break;
      if (st >= x.items[k2].to) { its = its.concat(g2); j += g2.length; continue; }
      if (st > pTo(x, k2)) return { its: its.concat(g2), part: true, i: j, k0: k0 };
      break;
    }
    return { its: its, part: false, i: j, k0: k0 };
  }

  /* ── 排進度：依序把項目放進節次；log 的例外改變放法 ──
     回傳 rows:[{key,date,p,manual,its:[項目索引],part,mark}]，left:[排不下的項目索引] */
  function place(x) {
    var rows = [], i = 0, n = x.items.length, seen = {}, done = {};   /* done＝各課已經上到第幾句 */
    if (!x.start) return { rows: rows, left: x.items.map(function (_, k) { return k; }) };
    slots(x.c, x.start, x.until && x.until > SEM_END ? x.until : SEM_END).forEach(function (s) {
      var L = x.log[s.key] || null, r = { key: s.key, date: s.date, p: s.p, end: s.end, manual: s.manual, its: [], part: false, mark: L ? L.s : '' };
      if (L && L.s === 'skip') { rows.push(r); return; }
      if (i < n && x.items[i].at && before(s, x.items[i].at)) { r.mark = ''; rows.push(r); return; }   /* V319：從日曆空堂排進來的項目，等到那一節才開始 */
      if (!L && i < n && slotPast(s)) { var A = judge(x, x.c, s, i); if (A) { L = A; r.mark = A.s; r.auto = A; } }
      if (i >= n) { rows.push(r); return; }
      /* V321：w＝跟前一項同一節（一節做兩件事），整組一起放 */
      if (L && L.s === 'at') { var R0 = atStop(x, i, L); r.its = R0.its; r.part = R0.part; i = R0.i; if (R0.k0 >= 0) r.stopAt = { les: x.items[R0.k0].les, stop: +L.stop, to: x.items[R0.k0].to }; }
      else if (L && L.s === 'part') { r.its = grp(x, i); r.part = true; }
      else if (L && L.s === 'more') { var m = Math.max(1, +L.n || 1); for (var j = 0; j <= m && i < n; j++) { var g = grp(x, i); r.its = r.its.concat(g); i += g.length; } }
      else { var g0 = grp(x, i); r.its = g0; i += g0.length; }
      r.cont = r.its.filter(function (k) { return seen[k]; });   /* 延續上一節的項目：小考已考過，不再標 */
      r.its.forEach(function (k) { seen[k] = 1; });
      r.rg = {};   /* V338：這節每個課文項目實際從哪句到哪句 */
      r.its.forEach(function (k) {
        var it = x.items[k]; if (!it.les || !it.to) return;
        var a = Math.max(pTo(x, k), done[it.les] || 0) + 1, b = it.to;
        if (r.stopAt && r.stopAt.les === it.les && r.stopAt.stop < b) b = Math.max(a, r.stopAt.stop);
        else if (r.part && !r.stopAt) b = it.to;
        r.rg[k] = { a: a, b: b };
      });
      r.its.forEach(function (k) {
        var it = x.items[k]; if (!it.les || !it.to) return;
        if (r.stopAt && r.stopAt.les === it.les) done[it.les] = Math.max(done[it.les] || 0, r.stopAt.stop);
        else if (!r.part) done[it.les] = Math.max(done[it.les] || 0, it.to);
      });
      rows.push(r);
    });
    var left = []; for (; i < n; i++) left.push(i);
    return { rows: rows, left: left };
  }
  function grp(x, i) { var o = [i]; for (var j = i + 1; j < x.items.length && x.items[j].w; j++) o.push(j); return o; }
  function before(s, at) { var a = String(at).split('|'); return s.date < a[0] || (s.date === a[0] && s.p < +a[1]); }
  function placed(c) { var p = load(), x = plan(p, c); if (!x) return null; x.c = c; var r = place(x); r.x = x; return r; }
  function itemText(it, cont) { return (it.q && !cont ? '📝小考' + it.q + '＋' : '') + it.t + (cont ? '（續）' : ''); }
  function isCont(r, k) { return !!(r.cont && r.cont.indexOf(k) >= 0); }

  /* ── 標記 ── */
  function mark(c, key, s, les, lesK) {   /* s='at' 時：les＝停在第幾句、lesK＝課名 */
    var p = load(), x = plan(p, c); if (!x) return;
    var L = x.log[key];
    if (!s) delete x.log[key];
    else if (s === 'at') { if (!(+les > 0) || !lesK) return; x.log[key] = { s: 'at', les: lesK, stop: +les, at: new Date().toISOString() }; }
    else if (s === 'more') x.log[key] = { s: 'more', n: L && L.s === 'more' ? Math.min(5, (+L.n || 1) + 1) : 1, at: new Date().toISOString() };
    else x.log[key] = { s: s, at: new Date().toISOString() };
    save(p); refresh();
  }
  function refresh() {
    try { var m = document.getElementById('v98-cal'); if (m && m.classList.contains('open') && window.V98CAL) V98CAL.open(); } catch (e) {}
    try { var cp = document.getElementById('cls-panel'); if (cp && cp.classList.contains('open') && typeof clsRender === 'function') clsRender(); } catch (e) {}
    try { if (ed.open) renderEd(); } catch (e) {}
  }

  /* 某節的實際上課紀錄（V82 tp_hist_v1） */
  function actual(c, r) {
    var h = get('tp_hist_v1', []); if (!Array.isArray(h)) return '';
    return h.filter(function (x) { return x && x.date === r.date && x.period === r.p && x.classId === c; }).map(function (x) {
      return '《' + String(x.lessonId || '').replace(/^論語選—子路曾皙冉有公西華侍坐$/, '侍坐').replace(/^臺灣最美麗的火車線$/, '火車線') + '》';
    }).join('、');
  }
  function btns(c, r, x) {
    if (!r.its.length && r.mark !== 'skip') return '';
    var sel = x && r.mark !== 'skip' ? atSel(c, r, x, 'data-v114') : '';
    var a = [['ok', '✓ 上完'], ['part', '⏸ 沒上完'], ['more', '⏭ 多上一項'], ['skip', '🚫 沒上課']];
    return '<span class="v114-bt">' + a.map(function (b) {
      return '<button type="button" class="' + (r.mark === b[0] ? (r.auto ? 'on auto' : 'on') : '') + '" data-v114="mk|' + esc(c) + '|' + r.key + '|' + b[0] + '">' + b[1] + '</button>';
    }).join('') + (r.mark && !r.auto ? '<button type="button" class="v114-undo" data-v114="mk|' + esc(c) + '|' + r.key + '|" title="取消標記">↺</button>' : '') + sel + '</span>';
  }
  function rowText(x, r) {
    if (r.mark === 'skip') return '<s>（這節沒上課）</s>';
    if (!r.its.length) return '<span class="v114-mut">（進度已排完）</span>';
    return r.its.map(function (k) { return esc(itemText(x.items[k], isCont(r, k))); }).join('＋') + (r.part ? '<em>（沒上完，下節繼續）</em>' : '');
  }
  function markTag(r) {
    if (r.stopAt) return '<span class="v114-mk' + (r.auto ? ' auto">🤖 上課紀錄停在' : '">📍 上到') + '第' + r.stopAt.stop + '句（預定第' + r.stopAt.to + '句）→ ' + atWord(r.stopAt) + '</span>';
    return r.mark && r.mark !== 'skip' ? '<span class="v114-mk">' + (r.mark === 'more' ? '⏭ 多上' : MARK[r.mark]) + '</span>' : '';
  }

  function atWord(o) { return o.stop < o.to ? '少上，下節接著上' : o.stop > o.to ? '多上了' : '剛好上完'; }
  /* V338：「上到第幾句」選單的選項：這節的第一個課文項目，從這節開始的句子到整課最後一句 */
  function stopOpts(x, r) {
    var k0 = lesItem(x, r.its, ''); if (k0 < 0) return null;
    var it = x.items[k0], st = (r.rg && r.rg[k0] && r.rg[k0].a) || pTo(x, k0) + 1, S = sentences(it.les);
    var opts = S.filter(function (z) { return z.ord >= st; }).map(function (z) {
      return { ord: z.ord, label: '第' + z.ord + '句　' + z.head + '…' + z.tail + (z.ord === it.to ? '（預定）' : ''), plan: z.ord === it.to };
    });
    return opts.length ? { les: it.les, opts: opts, cur: r.stopAt && !r.auto ? r.stopAt.stop : 0, to: it.to } : null;
  }
  function atSel(c, r, x, attr) {
    var O = stopOpts(x, r); if (!O) return '';
    return '<label class="v338-at">📍 上到<select ' + attr + '="at|' + esc(c) + '|' + r.key + '|' + esc(O.les) + '"><option value="">（選上到哪句）</option>' +
      O.opts.map(function (o) { return '<option value="' + o.ord + '"' + (o.ord === O.cur ? ' selected' : '') + '>' + esc(o.label) + '</option>'; }).join('') + '</select></label>';
  }
  function onChange(e) {
    var t = e.target, a = t.getAttribute && t.getAttribute('data-v114'); if (!a || a.indexOf('at|') !== 0) return;
    a = a.split('|'); e.stopPropagation(); if (t.value) mark(a[1], a[2] + '|' + a[3], 'at', t.value, a.slice(4).join('|'));
  }

  /* ── 日曆裝飾 ── */
  var busy = false;
  function selDate() { var c = document.querySelector('#v98-cal .v98-d.sel'); return c ? (c.getAttribute('data-v98') || '').slice(2) : ''; }
  function byDate() {
    var m = {}, f = get('exam_cal_cls_v1', '');
    classes().forEach(function (c) {
      if (f && f !== c) return;
      var P = placed(c); if (!P) return;
      P.rows.forEach(function (r) { (m[r.date] = m[r.date] || []).push({ c: c, r: r, x: P.x }); });
    });
    Object.keys(m).forEach(function (k) { m[k].sort(function (a, b) { return a.r.p - b.r.p; }); });
    return m;
  }
  function deco() {
    if (busy) return; busy = true;
    try {
      var box = document.querySelector('#v98-cal .v98-box'); if (!box) return;
      var top = box.querySelector('.v98-top');
      if (top && !top.querySelector('.v114-tb')) {
        var sp = top.querySelector('.v98-sp');
        var html = '<button type="button" class="v114-tb" data-v114="ed">📘 教學進度表</button>';
        if (sp) sp.insertAdjacentHTML('beforebegin', html); else top.insertAdjacentHTML('beforeend', html);
      }
      if (!shown()) return;
      var cells = document.querySelectorAll('#v98-cal .v98-d:not([data-v114])');
      var m = cells.length || !document.querySelector('#v98-cal .v114-day') ? byDate() : null;
      cells.forEach(function (cell) {
        cell.setAttribute('data-v114', '1');
        var ds = (cell.getAttribute('data-v98') || '').slice(2), a = m[ds]; if (!a) return;
        var f = get('exam_cal_cls_v1', '');
        cell.insertAdjacentHTML('beforeend', a.map(function (o) {
          var r = o.r, tx = r.mark === 'skip' ? '（沒上課）' : r.its.map(function (k) { var it = o.x.items[k], ct = isCont(r, k); return (it.q && !ct ? '📝' : '') + it.t + (ct ? '（續）' : ''); }).join('＋');
          if (!tx) return '';
          return '<div class="v114-pill' + (r.mark === 'skip' ? ' sk' : '') + (r.part ? ' pt' : '') + '" style="border-color:' + ccol(o.c) + '" title="' + esc(o.c + ' 第' + r.p + '節・' + tx) + '">' +
            (f ? '' : esc(short(o.c)) + ' ') + esc(tx) + '</div>';
        }).join(''));
      });
      var pEl = document.querySelector('#v98-cal .v319-ped'), pd = selDate();
      if (pEl && pd && !pEl.querySelector('.v319-day')) pEl.innerHTML = dayPanel(pd);   /* V319 */
      var edEl = null, sd = '';   /* V319：考試模式右邊不再附進度（進度改在進度模式排） */
      if (edEl && sd && !edEl.querySelector('.v114-day')) {
        var a = (m || byDate())[sd] || [];
        edEl.insertAdjacentHTML('beforeend', '<div class="v114-day"><h5>📘 教學進度（只有老師看得到）</h5>' + (a.length ? a.map(function (o) {
          var act = actual(o.c, o.r);
          return '<div class="v114-r"><div><span class="v98-tg" style="background:' + ccol(o.c) + '">' + esc(o.c) + '</span> 第' + o.r.p + '節' +
            (o.r.manual ? '<span class="v114-tag">調課</span>' : '') + ' ' + rowText(o.x, o.r) + markTag(o.r) + '</div>' +
            (act ? '<div class="v114-act">實際紀錄：' + esc(act) + '</div>' : '') + btns(o.c, o.r, o.x) + '</div>';
        }).join('') : '<div class="v98-hint">這天沒有排教學進度。</div>') + '</div>');
      }
    } catch (e) { setTimeout(function () { throw e; }); } finally { busy = false; }
  }
  var mo = new MutationObserver(function () { if (!busy) deco(); });
  function watch() {
    var m = document.getElementById('v98-cal'); if (!m) return;
    if (!m.__v114) {
      m.__v114 = 1; mo.observe(m, { childList: true, subtree: true });
      m.addEventListener('click', onClick);
      m.addEventListener('change', onChange);
      m.addEventListener('change', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-v114') === 'show') { put(SHOW, e.target.checked ? '1' : '0'); V98CAL.open(); } });
    }
    deco();
  }
  if (window.V98CAL) { var _o = V98CAL.open; V98CAL.open = function () { var r = _o.apply(this, arguments); watch(); return r; }; }

  function onClick(e) {
    var b = e.target.closest && e.target.closest('[data-v114]'); if (!b) return;
    var a = b.getAttribute('data-v114').split('|');
    if (a[0] === 'mk') { e.stopPropagation(); mark(a[1], a[2] + '|' + a[3], a[4]); }
    else if (a[0] === 'po') { e.stopPropagation(); pop(a[1], a[2], a[3] + '|' + a[4], a[5]); }   /* V319 */
    else if (a[0] === 'ed') { e.stopPropagation(); openEd(); }
    else if (a[0] === 'clr') { e.stopPropagation(); askClear(); }
  }


  /* ── V319：進度模式（老師 12/16）：點日期 → 右邊一節一張卡片，直接插入／換成／刪掉／這節不上；後面自動順延 ── */
  var LES = [[1, '魚販', '身為魚販'], [2, '世說', '世說新語選'], [3, '師說', '師說'], [4, '珍奶', '珍珠奶茶'], [5, '火車線', HC], [6, '論語', LY],
    [7, '長干行', '樂府詩選—長干行'], [8, '茫茫人海', '茫茫人海中的一名女孩'], [9, '桃花源', '桃花源記'], [10, '極短篇', '極短篇小說選']]
    .concat(RSEM.nums(2).map(function (n) { return [n, RSEM.SHORT[n], RSEM.KEY[n]]; }));   /* V365：第二冊；短名會寫進進度文字，改名要連舊資料一起想 */
  var KIND = [['tj', '題解作者'], ['txt', '課文'], ['kb', '課本習題'], ['xz', '習作檢討'], ['a', '考A卷'], ['ar', 'A卷檢討']];
  var pal = null;   /* { c, key, act: ins 插入 | rep 換成 | add 排這節 } */
  function curLes() { var n = +get('plan_pl_v1', RSEM.term().book === 1 ? 9 : 11); return LES.filter(function (x) { return x[0] === n; })[0] || LES[8]; }
  function newItem(x, kind, txt) {
    var L = curLes(), it = { id: uid(), mine: 1 };   /* V324：mine＝老師在進度模式自己排的（清舊進度時留下） */
    if (kind === 'other') { it.t = txt; return it; }
    if (kind === 'txt') {
      var n = x.items.filter(function (o) { return o.t.indexOf(L[1] + '課文') === 0; }).length + 1;
      it.t = L[1] + '課文 ' + n; if (sentences(L[2]).length) it.les = L[2];
    } else it.t = L[1] + { tj: ' 題解＋作者', kb: ' 課本習題', xz: ' 習作檢討', a: ' A卷', ar: ' A卷檢討' }[kind];
    return it;
  }
  function ownIdx(r) { for (var j = 0; j < r.its.length; j++) if (!isCont(r, r.its[j])) return r.its[j]; return r.its[0] + 1; }
  function findRow(c, key) { var P = placed(c); return P ? P.rows.filter(function (z) { return z.key === key; })[0] || null : null; }
  function pop(op, c, key, arg) {
    if (op === 'skip') { pal = null; mark(c, key, 'skip'); return; }
    if (op === 'unskip') { mark(c, key, ''); return; }
    if (op === 'pal') { pal = pal && pal.c === c && pal.key === key && pal.act === arg ? null : { c: c, key: key, act: arg }; refresh(); return; }
    if (op === 'les') { put('plan_pl_v1', +arg); refresh(); return; }
    var p = load(), x = plan(p, c), r = findRow(c, key), date = key.split('|')[0];
    if (op === 'del') {
      if (!x || !r || !r.its.length) return;
      var k = arg != null && arg !== '' ? +arg : ownIdx(r), it = x.items[k]; if (!it) return;
      if (!confirm('刪掉「' + it.t + '」？' + (it.w ? '' : '後面的進度會往前補。'))) return;
      var nx = x.items[k + 1];
      if (!it.w && nx && nx.w) { delete nx.w; if (it.at) nx.at = it.at; }   /* V321：刪掉一組的第一項，第二項接手 */
      x.items.splice(k, 1); lessonsIn(x.items).forEach(function (l) { autoSplit(x.items, l); });
      pal = null; save(p); refresh(); return;
    }
    if (op !== 'add' || !pal || pal.c !== c || pal.key !== key) return;
    var txt = '';
    if (arg === 'other') { txt = prompt('這節要上什麼？（例：作文說明、段考總複習）'); if (!txt || !txt.trim()) return; txt = txt.trim(); }
    if (!x) x = p.cls[c] = { start: date, until: '', items: [], log: {} };
    if (!x.start) x.start = date;
    if (date < x.start) {   /* V320：排在進度表開始日以前：舊的第一項釘在原本那節，開始日往前移 */
      var P0 = placed(c), r0 = P0 && P0.rows.filter(function (z) { return z.its.length; })[0];
      if (r0 && x.items[r0.its[0]] && !x.items[r0.its[0]].at) x.items[r0.its[0]].at = r0.key;
      x.start = date;
    }
    var ni = newItem(x, arg, txt);
    if (pal.act === 'rep' && r && r.its.length) {
      var kk = ownIdx(r), old = x.items[kk]; if (!old) return;
      if (old.q) ni.q = old.q; if (old.at) ni.at = old.at; x.items[kk] = ni;
    } else if (pal.act === 'with' && r && r.its.length) {   /* V321：同一節再加一件事（接在這節最後一項後面） */
      var last = r.its[r.its.length - 1]; ni.w = 1; x.items.splice(last + 1, 0, ni);
    } else if (pal.act === 'ins' && r && r.its.length) x.items.splice(ownIdx(r), 0, ni);
    else {   /* V320（老師 12/16：1/6 排的一直跳到後面）：空堂要插在「這節以前排好的項目」後面，不是接在整份最後面 */
      var at = 0, PP = placed(c);
      if (PP) PP.rows.forEach(function (z) { if (before(z, key) || z.key === key) z.its.forEach(function (k) { if (k + 1 > at) at = k + 1; }); });
      ni.at = key; x.items.splice(Math.min(at, x.items.length), 0, ni);
    }
    lessonsIn(x.items).forEach(function (l) { autoSplit(x.items, l); });
    pal = null; save(p); refresh();
  }
  function poBtn(op, c, key, arg, label, cls) {
    return '<button type="button"' + (cls ? ' class="' + cls + '"' : '') + ' data-v114="po|' + op + '|' + esc(c) + '|' + key + (arg != null ? '|' + arg : '') + '">' + label + '</button>';
  }
  function palHTML2(c, key) {
    var L = curLes(), act = pal.act, bk = RSEM.book(L[0]), bks = RSEM.books(key.split('|')[0]);
    return '<div class="v319-pal"><div class="v319-ph">' + (act === 'ins' ? '在這節插入（原本這節的往後延）' : act === 'rep' ? '把這節換成' : act === 'with' ? '這節再多做一件事（跟原本的一起上，後面不延）' : '這節上') + '</div>' +
      (bks.length > 1 ? '<div class="v319-les v365-bk">' + bks.map(function (b) { return poBtn('les', c, key, RSEM.nums(b)[0], RSEM.bookName(b), b === bk ? 'on' : ''); }).join('') + '</div>' : '') +   /* V365 */
      '<div class="v319-les">' + LES.filter(function (x) { return RSEM.book(x[0]) === bk; }).map(function (x) { return poBtn('les', c, key, x[0], 'L' + RSEM.no(x[0]) + '<small>' + x[1] + '</small>', x[0] === L[0] ? 'on' : ''); }).join('') + '</div>' +
      '<div class="v319-kd">' + KIND.map(function (k) { return poBtn('add', c, key, k[0], '<small>L' + RSEM.no(L[0]) + ' ' + L[1] + '</small>' + k[1]); }).join('') +
      poBtn('add', c, key, 'other', '其他<small>自己打字</small>', 'v319-oth') + '</div></div>';
  }
  function card(c, s) {
    var P = placed(c), x = P ? P.x : null, key = s.key, r = P ? P.rows.filter(function (z) { return z.key === key; })[0] : null;
    var past = slotPast(s), body = '', ops = '', extra = '';
    if (x && x.start && s.date < x.start) { body = '<span class="v114-mut">（還沒排）</span>'; ops = poBtn('pal', c, key, 'add', '＋ 排這節', 'v319-go'); }
    else if (r && r.mark === 'skip') { body = '<s>這節不上課</s>'; ops = poBtn('unskip', c, key, null, '↺ 恢復上課'); }
    else if (r && r.its.length) {
      var own = r.its.filter(function (k) { return !isCont(r, k); }), many = r.its.length > 1;
      body = r.its.map(function (k) {   /* V321：一項一行；課文項目附「從哪句到哪句」；一節多項時每項有自己的 ✕ */
        return '<div class="v321-li">' + esc(itemText(x.items[k], isCont(r, k))) + (many && own.indexOf(k) >= 0 ? poBtn('del', c, key, k, '✕', 'v321-x') : '') + rangeHTML(x.items, k, r) + '</div>';
      }).join('') + (r.part ? '<em>（沒上完，下節繼續）</em>' : '') + markTag(r); extra = actual(c, r);
      ops = poBtn('pal', c, key, 'with', '＋ 同一節再加', 'v321-with') + poBtn('pal', c, key, 'ins', '＋ 插入') + poBtn('pal', c, key, 'rep', '⇄ 換成') + (many ? '' : poBtn('del', c, key, null, '✕ 刪掉', 'v319-del')) + poBtn('skip', c, key, null, '🚫 這節不上');
    } else { body = '<span class="v114-mut">（還沒排）</span>'; ops = poBtn('pal', c, key, 'add', '＋ 排這節', 'v319-go') + poBtn('skip', c, key, null, '🚫 這節不上'); }
    var h = '<div class="v319-card' + (past ? ' past' : '') + '" style="border-left-color:' + ccol(c) + '"><div class="v319-h"><span class="v98-tg" style="background:' + ccol(c) + '">' + esc(c) + '</span> 第' + s.p + '節' +
      (s.manual ? '<span class="v114-tag">調課</span>' : '') + (past ? '<span class="v319-pt">上過了</span>' : '') + '</div><div class="v319-it">' + body + '</div>' +
      (extra ? '<div class="v114-act">實際紀錄：' + esc(extra) + '</div>' : '') + (ops ? '<div class="v114-bt">' + ops + '</div>' : '') +
      (past && r && r.its.length && r.mark !== 'skip' ? btns(c, r, x) : '');
    if (pal && pal.c === c && pal.key === key) h += palHTML2(c, key);
    return h + '</div>';
  }
  function dayPanel(sd) {
    var f = get('exam_cal_cls_v1', ''), all = [];
    if (sd > SEM_END) return '<div class="v319-day"><h4>' + md(sd) + '（' + WD[parse(sd).getDay()] + '）教學進度</h4><div class="v98-empty">學期已經結束（1/20 休業式），寒假不排進度。</div></div>';   /* V320 */
    classes().forEach(function (c) { if (f && f !== c) return; slots(c, sd, sd).forEach(function (s) { all.push({ c: c, s: s }); }); });
    all.sort(function (a, b) { return a.s.p - b.s.p; });
    var h = '<div class="v319-day"><h4>' + md(sd) + '（' + WD[parse(sd).getDay()] + '）教學進度</h4>' +
      '<div class="v319-hint">一張卡＝一節。插入、換成、刪掉、這節不上，後面的進度都會自動順延或往前補。只有你看得到。</div>';
    h += all.length ? all.map(function (o) { return card(o.c, o.s); }).join('') : '<div class="v98-empty">' + (dayOff(sd) ? '這天放假或段考。' : '這天沒有國文課。') + '</div>';
    var warn = classes().filter(function (c) { if (f && f !== c) return false; var P = placed(c); return P && P.left.length; });
    if (warn.length) h += '<div class="v114-warn">⚠ 期末前排不完：' + warn.map(function (c) { return esc(c) + ' ' + placed(c).left.length + ' 項'; }).join('、') + '</div>';
    var oc = oldCount();
    if (oc) h += '<button type="button" class="v324-clr" data-v114="clr">🗑 刪掉舊進度（套範本排的 ' + oc + ' 項），只留我自己排的</button>';   /* V324 */
    return h + '<button type="button" class="v319-all" data-v114="ed">📘 開整份教學進度表（拖曳排順序）</button></div>';
  }

  /* ── V324：刪掉舊進度（老師 12/16：原本套範本的刪掉，只留自己在進度模式排的） ── */
  var CUT = new Date(2026, 11, 16).getTime();
  function isMine(it) { if (it.mine || it.w || it.at) return true; var t = parseInt(String(it.id || '').slice(1, 9), 36); return !isNaN(t) && t >= CUT && /^p/.test(it.id || ''); }
  function oldCount() { var p = load(), n = 0; Object.keys(p.cls).forEach(function (c) { var x = plan(p, c); if (x) x.items.forEach(function (it) { if (!isMine(it)) n++; }); }); return n; }
  function clearOld() {
    var p = load(), keep = [], n = 0, today = ymd(now());
    Object.keys(p.cls).forEach(function (c) {
      var x = plan(p, c); if (!x) return;
      x.c = c; var P = place(x), where = {};   /* 留下的項目釘在現在看到的那一節，刪完日期不跑掉 */
      P.rows.forEach(function (r) { r.its.forEach(function (k) { if (!(k in where)) where[k] = r.key; }); });
      var out = [], prevGone = false;
      x.items.forEach(function (it, k) {
        if (!isMine(it)) { n++; prevGone = true; return; }
        if (it.w && (prevGone || !out.length)) delete it.w;   /* 同一節的第一項被刪了，這項自己當一節 */
        if (!it.w && where[k] && !it.at) it.at = where[k];
        prevGone = false; it.mine = 1; out.push(it);
      });
      delete x.c;
      x.items = out;
      var st = today; out.forEach(function (it) { if (it.at && it.at.split('|')[0] < st) st = it.at.split('|')[0]; });
      x.start = st; x.until = '';
      Object.keys(x.log).forEach(function (k) { if (k.split('|')[0] < st) delete x.log[k]; });
      lessonsIn(out).forEach(function (l) { autoSplit(out, l); });
      if (out.length) keep.push(c + ' ' + out.length + ' 項');
    });
    return { p: p, n: n, keep: keep };
  }
  function askClear() {
    var r = clearOld(); if (!r.n) { alert('沒有舊進度要刪。'); return; }
    if (!confirm('刪掉 12/16 以前套範本排的舊進度，共 ' + r.n + ' 項（日曆上舊的「沒上完／多上」標記也一起清）。\n\n留下你在進度模式自己排的：' + (r.keep.length ? r.keep.join('、') : '（還沒有）') + '\n\n刪了不能復原，確定？')) return;
    save(r.p); pal = null; refresh();
  }
  /* V324：下課彈窗用：某班某天已經下課、還沒確認的進度節次 */
  function rowDesc(x, r) { return r.its.map(function (k) { var R = rangeOf(x.items, k, r); return itemText(x.items[k], isCont(r, k)) + (R ? '（「' + R.ha + '…」到「…' + R.tb + '」）' : ''); }).join('＋'); }
  /* V325：左下小條用：某班這節（key）排了什麼；這節沒排 → 下一節。回傳 {text, key, next} 或 null（沒有進度表） */
  function slotInfo(c, key) {
    var P = placed(c); if (!P || !P.x.items.length) return null;
    var r = P.rows.filter(function (z) { return z.key === key; })[0], next = false;
    if (!r) { r = P.rows.filter(function (z) { return !slotPast(z); })[0]; next = true; }
    if (!r) return null;
    if (r.mark === 'skip') return { text: '這節不上課', key: r.key, next: next };
    if (!r.its.length) return null;
    return { text: rowDesc(P.x, r), key: r.key, next: next };
  }
  function askRows(c, date) {
    var P = placed(c); if (!P) return [];
    return P.rows.filter(function (r) { return r.date === date && r.its.length && r.mark !== 'skip' && !P.x.log[r.key] && slotPast(r); }).map(function (r) {
      return { key: r.key, p: r.p, text: rowDesc(P.x, r), at: stopOpts(P.x, r),
        auto: r.auto && r.stopAt ? '🤖 上課紀錄停在第' + r.stopAt.stop + '句（預定第' + r.stopAt.to + '句），看起來' + atWord(r.stopAt) : '' };
    });
  }

  /* ── 班級進度面板：待確認、接下來、排不下 ── */
  function renderCls() {
    var panel = document.getElementById('cls-panel'); if (!panel || typeof clsCur === 'undefined') return;
    var el = document.getElementById('v114-cls');
    if (!el) {
      el = document.createElement('div'); el.id = 'v114-cls';
      el.addEventListener('click', onClick);
      el.addEventListener('change', onChange);
      var tabs = document.getElementById('cls-tabs');
      if (tabs) tabs.parentNode.insertBefore(el, tabs.nextSibling); else panel.appendChild(el);
    }
    var c = clsCur, P = placed(c);
    var h = '<div class="v114-h">' + esc(c) + '・📘 教學進度<button type="button" data-v114="ed">編輯進度表</button></div>';
    if (!P || !P.x.items.length) { el.innerHTML = h + '<div class="v114-mut">還沒有進度表。按「編輯進度表」可套用範本。</div>'; return; }
    var t = ymd(now()), from = ymd(new Date(now().getTime() - 14 * 864e5));
    var pend = P.rows.filter(function (r) { return r.date >= from && slotPast(r) && (!r.mark || r.auto) && r.its.length; });
    var next = P.rows.filter(function (r) { return !slotPast(r); }).slice(0, 4);
    if (P.left.length) h += '<div class="v114-warn">⚠ 排不下 ' + P.left.length + ' 項（到 ' + md(P.x.until && P.x.until > SEM_END ? P.x.until : SEM_END) + ' 為止）：' +
      P.left.map(function (k) { return esc(P.x.items[k].t); }).join('、') + '</div>';
    if (pend.length) h += '<div class="v114-sub">上過的課，確認一下（沒按＝照預定上完；🤖＝依上課紀錄自動判斷，判斷錯了再按）</div>' + pend.map(function (r) {
      var act = actual(c, r);
      return '<div class="v114-r">' + md(r.date) + '（' + WD[parse(r.date).getDay()] + '）第' + r.p + '節　' + rowText(P.x, r) + markTag(r) +
        (act ? '<div class="v114-act">實際紀錄：' + esc(act) + '</div>' : '') + btns(c, r, P.x) + '</div>';
    }).join('');
    h += '<div class="v114-sub">接下來</div>' + (next.length ? next.map(function (r) {
      return '<div class="v114-r">' + (r.date === t ? '<b>今天</b> ' : '') + md(r.date) + '（' + WD[parse(r.date).getDay()] + '）第' + r.p + '節' +
        (r.manual ? '<span class="v114-tag">調課</span>' : '') + '　' + rowText(P.x, r) + markTag(r) +
        (r.mark === 'skip' ? btns(c, r, P.x) : '<span class="v114-bt"><button type="button" data-v114="mk|' + esc(c) + '|' + r.key + '|skip">🚫 這節不上</button></span>') + '</div>';
    }).join('') : '<div class="v114-mut">（之後沒有排定的節次）</div>');
    el.innerHTML = h;
  }
  if (typeof clsRender === 'function') {
    var _cr = clsRender;
    clsRender = function () { var r = _cr.apply(this, arguments); try { renderCls(); } catch (e) { setTimeout(function () { throw e; }); } return r; };
  }

  /* ── 進度表編輯視窗 ── */
  var ed = { open: false, c: '' };
  function ensureEd() {
    var m = document.getElementById('v114-ed'); if (m) return m;
    m = document.createElement('div'); m.id = 'v114-ed'; m.innerHTML = '<div class="v114-box"></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      if (e.target === m) { closeEd(); return; }
      var b = e.target.closest && e.target.closest('[data-pe]'); if (!b) return;
      var a = b.getAttribute('data-pe').split('|'), p = load(), x = plan(p, ed.c), i = +a[1];
      if (a[0] === 'x') { closeEd(); return; }
      if (a[0] === 'c') { ed.c = a[1]; ed.msg = ''; renderEd(); return; }
      if (a[0] === 'tpl') { applyTpl(+a[1]); return; }
      if (a[0] === 'copy') { copyFrom(a[1]); return; }
      if (a[0] === 'pal' && !x) x = p.cls[ed.c] = { start: '', until: '', items: [], log: {} };
      if (!x) return;
      if (a[0] === 'split') lessonsIn(x.items).forEach(function (k) { autoSplit(x.items, k); });
      else if (a[0] === 'up' && i > 0) x.items.splice(i - 1, 0, x.items.splice(i, 1)[0]);
      else if (a[0] === 'dn' && i < x.items.length - 1) x.items.splice(i + 1, 0, x.items.splice(i, 1)[0]);
      else if (a[0] === 'ins') x.items.splice(i, 0, { id: uid(), t: '（新項目）' });
      else if (a[0] === 'add') x.items.push({ id: uid(), t: '（新項目）' });
      else if (a[0] === 'del') { if (!confirm('刪除「' + x.items[i].t + '」？後面的項目會往前補。')) return; var nx = x.items[i + 1]; if (!x.items[i].w && nx && nx.w) { delete nx.w; if (x.items[i].at) nx.at = x.items[i].at; } x.items.splice(i, 1); }
      else if (a[0] === 'w' && i > 0) { if (x.items[i].w) delete x.items[i].w; else { x.items[i].w = 1; delete x.items[i].at; } }   /* V321：跟上一項同一節 */
      else if (a[0] === 'pl') { ed.pl = a[1]; renderEd(); return; }
      else if (a[0] === 'pb') { ed.pb = +a[1]; ed.pl = RSEM.KEY[RSEM.nums(ed.pb)[0]]; renderEd(); return; }   /* V365 */
      else if (a[0] === 'pal') { palAdd(x, a[1]); }
      else if (a[0] === 'cv') { convert(p, x, i, a[2]); return; }
      else if (a[0] === 'uncv') { unconvert(p, x, i, a[2]); return; }
      else return;
      save(p); renderEd(); refresh();
    });
    m.addEventListener('change', function (e) {
      var t = e.target, f = t.getAttribute && t.getAttribute('data-pf'); if (!f) return;
      var a = f.split('|'), p = load(), x = plan(p, ed.c);
      if (!x) { if (a[0] !== 'start' && a[0] !== 'until') return; x = p.cls[ed.c] = { start: '', until: '', items: [], log: {} }; }
      if (a[0] === 't') { var v = t.value.trim(); if (!v) { t.value = x.items[+a[1]].t; return; } x.items[+a[1]].t = v; }
      else if (a[0] === 'q') { if (t.value) x.items[+a[1]].q = +t.value; else delete x.items[+a[1]].q; }
      else if (a[0] === 'les') { var it = x.items[+a[1]]; if (t.value) { it.les = t.value; autoSplit(x.items, t.value); } else { delete it.les; delete it.to; } }
      else if (a[0] === 'to') { if (t.value) x.items[+a[1]].to = +t.value; }
      else if (a[0] === 'start' || a[0] === 'until') { if (!t.value) return; x[a[0]] = t.value; }
      save(p); renderEd(); refresh();
    });
    m.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeEd(); e.stopPropagation(); });
    /* V135：按住「⠿」上下拖曳排順序（滑鼠、觸控筆、手指都可以） */
    var dr = null;
    function rowAt(ev) { var el = document.elementFromPoint(ev.clientX, ev.clientY); return el && el.closest ? el.closest('#v114-ed .v114-it') : null; }
    m.addEventListener('pointerdown', function (ev) {
      var g = ev.target.closest && ev.target.closest('.v114-grip'); if (!g) return;
      var row = g.closest('.v114-it'); if (!row) return;
      ev.preventDefault(); dr = { from: +row.getAttribute('data-i'), to: +row.getAttribute('data-i'), row: row };
      row.classList.add('drag');
    });
    window.addEventListener('pointermove', function (ev) {
      if (!dr) return; ev.preventDefault();
      var r = rowAt(ev); m.querySelectorAll('.v114-it.drop').forEach(function (x) { x.classList.remove('drop'); });
      if (r && r !== dr.row) { r.classList.add('drop'); dr.to = +r.getAttribute('data-i'); } else if (r === dr.row) dr.to = dr.from;
    }, { passive: false });
    function endDrag() {
      if (!dr) return; var d = dr; dr = null;
      if (d.to === d.from || isNaN(d.to)) { renderEd(); return; }
      var p = load(), x = plan(p, ed.c); if (!x) return;
      x.items.splice(d.to, 0, x.items.splice(d.from, 1)[0]);
      save(p); renderEd(); refresh();
    }
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', function () { dr = null; renderEd(); });
    return m;
  }
  function applyTpl(k) {
    var T = TEMPLATES[k], p = load(), x = plan(p, ed.c); if (!T) return;
    if (x && x.items.length && !confirm(ed.c + ' 已經有 ' + x.items.length + ' 項進度，套用範本會整份換掉（標記也會清除）。確定？')) return;
    var its = T.items.map(function (a) { var o = { id: uid(), t: a[0] }; if (a[1]) o.q = a[1]; if (a[2] && sentences(a[2]).length) o.les = a[2]; return o; });
    lessonsIn(its).forEach(function (k) { autoSplit(its, k); });
    p.cls[ed.c] = { start: T.start, until: T.until, log: {}, items: its };
    save(p); renderEd(); refresh();
  }
  function copyFrom(src) {
    var p = load(), s = plan(p, src); if (!s || src === ed.c) return;
    var x = plan(p, ed.c);
    if (x && x.items.length && !confirm('用 ' + src + ' 的進度表取代 ' + ed.c + ' 的？（' + ed.c + ' 的標記會清除）')) return;
    p.cls[ed.c] = { start: s.start, until: s.until, log: {}, items: s.items.map(function (it) { var o = { id: uid(), t: it.t }; if (it.q) o.q = it.q; if (it.w) o.w = 1; if (it.les) { o.les = it.les; o.to = it.to; } return o; }) };
    save(p); renderEd(); refresh();
  }
  function lessonsIn(items) { var o = []; items.forEach(function (it) { if (it.les && o.indexOf(it.les) < 0) o.push(it.les); }); return o; }
  function shortLes(k) { return String(k).replace(/^論語選—子路曾皙冉有公西華侍坐$/, '侍坐').replace(/^臺灣最美麗的火車線$/, '火車線'); }
  function renderEd() {
    var m = ensureEd(), box = m.querySelector('.v114-box'), cs = classes();
    if (!ed.c || cs.indexOf(ed.c) < 0) ed.c = (typeof clsCur !== 'undefined' && clsCur) || cs[0];
    var P = placed(ed.c), x = P ? P.x : null, dates = {};
    if (P) P.rows.forEach(function (r) { r.its.forEach(function (k) {
      (dates[k] = dates[k] || []).push({ r: r, past: slotPast(r) });
    }); });
    var h = '<div class="v114-top"><h3>📘 教學進度表</h3><span class="v114-note">只有老師看得到（學生網站、學生日曆都不會出現）</span><span class="v98-sp"></span>' +
      '<button type="button" data-pe="x">✕ 關閉</button></div>';
    h += '<div class="v114-cls">' + cs.map(function (c) {
      return '<button type="button" data-pe="c|' + esc(c) + '"' + (c === ed.c ? ' class="on"' : '') + '><i style="background:' + ccol(c) + '"></i>' + esc(c) + '</button>';
    }).join('') + '</div>';
    h += '<div class="v114-bar">期間 <input type="date" data-pf="start" value="' + esc(x ? x.start : '') + '"> ～ <input type="date" data-pf="until" value="' + esc(x ? x.until : '') + '">' +
      '<button type="button" data-pe="split" title="每課的課文項目依段落平均分配句子">⚖ 課文依段落平均分</button>' +
      TEMPLATES.map(function (T, k) { return '<button type="button" data-pe="tpl|' + k + '">套用範本：' + esc(T.name) + '</button>'; }).join('') +
      '<span>從別班複製：</span>' + cs.filter(function (c) { return c !== ed.c; }).map(function (c) { return '<button type="button" data-pe="copy|' + esc(c) + '">' + esc(c) + '</button>'; }).join('') + '</div>';
    if (!x || !x.items.length) h += '<div class="v114-list"><div class="v114-mut">' + esc(ed.c) + ' 還沒有進度表。可以套用範本、從別班複製，或按下面「＋ 新增一項」。</div>';
    else {
      if (P.left.length) h += '<div class="v114-warn">⚠ 有 ' + P.left.length + ' 項排不進 ' + md(x.until && x.until > SEM_END ? x.until : SEM_END) + ' 以前的課。</div>';
      h += '<div class="v114-list"><div class="v114-hd"><span>#</span><span>預定</span><span>項目／課文範圍（設了才會自動判斷）</span><span>課前小考</span><span></span></div>';
      x.items.forEach(function (it, i) {
        var ds = dates[i] || [], done = ds.length && ds.every(function (o) { return o.past; }) && !(ds[ds.length - 1].r.part);
        var when = ds.length ? ds.map(function (o) { return md(o.r.date) + '（' + WD[parse(o.r.date).getDay()] + '）' + o.r.p + (o.r.part ? '⏸' : ''); }).join('、') : '<b class="v114-bad">排不下</b>';
        h += '<div class="v114-it' + (done ? ' done' : '') + '" data-i="' + i + '"><span class="v114-grip" title="按住拖曳排順序">⠿' + (i + 1) + '</span><span class="v114-when">' + when + '</span>' +
          '<span class="v114-tc"><input type="text" data-pf="t|' + i + '" value="' + esc(it.t) + '">' + rangeSel(x.items, i) + cvChips(it, i, ds) + '</span>' +
          '<select data-pf="q|' + i + '"><option value="">—</option>' + [1, 2, 3, 4].map(function (n) { return '<option value="' + n + '"' + (it.q === n ? ' selected' : '') + '>小考' + n + '</option>'; }).join('') + '</select>' +
          '<span class="v114-ops">' + (i > 0 ? '<button type="button" data-pe="w|' + i + '" class="v321-w' + (it.w ? ' on' : '') + '" title="跟上一項同一節上">' + (it.w ? '⇡同一節' : '⇡併上節') + '</button>' : '') + '<button type="button" data-pe="up|' + i + '" title="上移">↑</button><button type="button" data-pe="dn|' + i + '" title="下移">↓</button>' +
          '<button type="button" data-pe="ins|' + i + '" title="在這項前面插入">＋插入</button><button type="button" data-pe="del|' + i + '" title="刪除" class="v114-del">✕</button></span></div>';
      });
    }
    h += palHTML();
    h += '<button type="button" class="v114-add" data-pe="add">＋ 新增一項（自己打字）</button>';
    h += '<div class="v114-help">一項＝一節課（按「⇡併上節」＝跟上一項同一節上，例如兩課習作一起檢討）。日期由課表自動推算：放假、段考、調課、標記「沒上完／多上一項／沒上課」都會讓後面的項目自動順延或提前。灰色＝已經上過。<br>' +
      '按住「⠿」可以上下拖曳排順序。「→ A卷」這類按鈕＝在那天那班的考試日曆加一筆，並直接建好成績項目；轉過之後如果進度順延，日曆日期不會跟著動，要自己改。</div></div>';
    box.innerHTML = h;
    if (ed.msg) { var mb = box.querySelector('.v114-msg'); if (mb) mb.textContent = ed.msg; }
  }

  /* ── V135：常用項目按鈕（先選課，再點項目，加到最後面；之後用「⠿」拖到想要的位置） ── */
  var PL = [['極短篇', '極短篇小說選'], ['桃花源', '桃花源記'], ['茫茫人海', '茫茫人海中的一名女孩'], ['長干行', '樂府詩選—長干行'], ['火車線', HC], ['論語', LY], ['珍奶', '珍珠奶茶'], ['師說', '師說'], ['世說', '世說新語選'], ['魚販', '身為魚販']]
    .concat(RSEM.nums(2).map(function (n) { return [RSEM.SHORT[n], RSEM.KEY[n]]; }), [['不指定', '']]);   /* V365：第二冊 */
  var PAL = [['txt', '課文'], ['sup', '補充講義＋題解'], ['hw', '習題＋習作檢討'], ['a', 'A卷'], ['ar', 'A卷檢討'],
    ['g|作文說明', '作文說明'], ['g|作文檢討', '作文檢討'], ['g|公佈成績＋劃卡', '公佈成績＋劃卡'], ['g|段考總複習', '段考總複習'], ['g|彈性節', '彈性節']];
  function plName(k) { var r = PL.filter(function (x) { return x[1] === k; })[0]; return r ? r[0] : ''; }
  function palHTML() {
    if (ed.pl == null) ed.pl = RSEM.term().book === 1 ? HC : RSEM.KEY[11];
    if (ed.pb == null) ed.pb = RSEM.term().book;
    return '<div class="v114-pal"><div class="v114-msg"></div><div><b>快速加一項</b>　' + (RSEM.books().length > 1 ? [1, 2].map(function (b) { return '<button type="button" data-pe="pb|' + b + '"' + (ed.pb === b ? ' class="on"' : '') + '>' + RSEM.bookName(b) + '</button>'; }).join('') : '') +
      '課：' + PL.filter(function (x) { return !x[1] || RSEM.book(RSEM.num(x[1])) === ed.pb; }).map(function (x) {
      return '<button type="button" data-pe="pl|' + esc(x[1]) + '"' + (ed.pl === x[1] ? ' class="on"' : '') + '>' + esc(x[0]) + '</button>';
    }).join('') + '</div><div>' + PAL.map(function (x) {
      var les = x[0].indexOf('g|') === 0 ? '' : plName(ed.pl);
      if (!les && x[0].indexOf('g|') !== 0) return '';
      return '<button type="button" class="v114-pi" data-pe="pal|' + esc(x[0]) + '">＋ ' + esc(les ? les + (x[0] === 'a' || x[0] === 'ar' ? ' ' : '') + x[1] : x[1]) + '</button>';
    }).join('') + '<label class="v114-q"><input type="checkbox" id="v114-palq"' + (window.__v114palq ? ' checked' : '') + ' onchange="window.__v114palq = this.checked"> 加的這節課前有小考</label></div></div>';
  }
  function palAdd(x, k) {
    var nm = plName(ed.pl), it = { id: uid() }, q = !!window.__v114palq;
    if (k.indexOf('g|') === 0) it.t = k.slice(2);
    else if (!nm) return;
    else if (k === 'txt') {
      var n = x.items.filter(function (o) { return o.t.indexOf(nm + '課文') === 0; }).length + 1;
      it.t = nm + '課文 ' + n; if (ed.pl && sentences(ed.pl).length) it.les = ed.pl;
    }
    else it.t = nm + { sup: '補充講義＋題解', hw: '習題＋習作檢討', a: ' A卷', ar: ' A卷檢討' }[k];
    if (q) { it.t += /小考/.test(it.t) ? '' : '（小考）'; it.q = x.items.filter(function (o) { return o.q; }).length + 1; }
    x.items.push(it);
    if (it.les) autoSplit(x.items, it.les);
    ed.msg = '已加到第 ' + x.items.length + ' 項：' + it.t + '（按住 ⠿ 可以拖到別的位置）';
  }

  /* ── V135：轉考試／作業（日曆＋成績項目） ── */
  var CV = { 'A卷': ['考試', '📝 A卷'], '註釋小考': ['考試', '✎ 注釋小考'], '習作': ['交作業', '📒 習作'], '課後習題': ['交作業', '📄 課本習題'], '其他': ['交作業', '其他作業'] };
  var LESNO = [[/魚販/, 1], [/世說/, 2], [/師說/, 3], [/珍奶|珍珠奶茶/, 4], [/火車線/, 5], [/論語|侍坐/, 6], [/長干行/, 7], [/茫茫人海/, 8], [/桃花源/, 9], [/極短篇/, 10]];
  function lesNo(it) { var s = (it.les || '') + ' ' + it.t, r = LESNO.filter(function (x) { return x[0].test(s); })[0]; return r ? r[1] : 0; }
  function guess(it) {
    var t = it.t, o = [];
    if (/A卷/.test(t) && !/檢討/.test(t)) o.push('A卷');
    if (it.q || /小考/.test(t)) o.push('註釋小考');
    if (/習作/.test(t)) o.push('習作');
    if (/習題/.test(t)) o.push('課後習題');
    Object.keys(it.cal || {}).forEach(function (k) { if (o.indexOf(k) < 0) o.push(k); });
    return o;
  }
  function cvChips(it, i, ds) {
    var d = ds && ds.length ? ds[0].r.date : '', g = guess(it), cal = it.cal || {};
    var h = g.map(function (k) {
      return cal[k] ? '<button type="button" class="v114-cv ok" data-pe="uncv|' + i + '|' + k + '" title="已在 ' + md(d || '') + ' 的日曆；按一下可以撤銷日曆那筆">✓ ' + CV[k][1] + '</button>'
        : '<button type="button" class="v114-cv" data-pe="cv|' + i + '|' + k + '"' + (d ? '' : ' disabled') + ' title="' + (d ? md(d) + ' 加到日曆＋建成績項目' : '排不下，沒有日期') + '">→ ' + CV[k][1] + '</button>';
    }).join('');
    var more = Object.keys(CV).filter(function (k) { return g.indexOf(k) < 0; });
    if (d) h += '<select class="v114-cvs" onchange="if(this.value){var b=document.createElement(\'button\');b.setAttribute(\'data-pe\',\'cv|' + i + '|\'+this.value);this.parentNode.appendChild(b);b.click();}">' +
      '<option value="">→ 其他…</option>' + more.map(function (k) { return '<option value="' + k + '">' + CV[k][1] + '</option>'; }).join('') + '</select>';
    return '<span class="v114-cvw">' + h + '</span>';
  }
  function convert(p, x, i, k) {
    var it = x.items[i], P = placed(ed.c), r = P && P.rows.filter(function (r) { return r.its.indexOf(i) >= 0; })[0];
    if (!it || !CV[k] || !r || !window.V98CAL || !V98CAL.addEntries) return;
    if (it.cal && it.cal[k]) return;
    var n = lesNo(it), e = V98CAL.addEntries([{ date: r.date, cls: ed.c, kind: CV[k][0], item: k, lessons: n ? [n] : [], note: k === '其他' ? it.t : '' }])[0];
    it.cal = it.cal || {}; it.cal[k] = e.id;
    save(p);
    var head = md(r.date) + ' ' + ed.c + '・' + CV[k][1] + ' 已加到日曆';
    ed.msg = head + '；建立成績項目中…'; renderEd(); refresh();
    if (!window.V106GR || !V106GR.addFromCal) { ed.msg = head + '（成績系統沒有載入，之後到成績「從日曆匯入」）'; renderEd(); return; }
    V106GR.addFromCal([e]).then(function (res) {
      ed.msg = head + (res.ok ? (res.n ? '，成績項目也建好了 ✓' : '（這類不建成績項目）') : '。成績系統還沒登入，登入後到成績「📅 從日曆匯入」就會出現。');
      if (ed.open) renderEd();
    }).catch(function (err) { ed.msg = head + '。成績項目沒建成功（' + err.message + '），之後可到成績「從日曆匯入」。'; if (ed.open) renderEd(); });
  }
  function unconvert(p, x, i, k) {
    var it = x.items[i]; if (!it || !it.cal || !it.cal[k]) return;
    if (!confirm('撤銷「' + it.t + '」的' + CV[k][1] + '？\n會刪掉日曆上那一筆。成績項目如果已經建了，要到成績系統自己刪（裡面可能已經有分數）。')) return;
    if (window.V98CAL && V98CAL.removeEntries) V98CAL.removeEntries([it.cal[k]]);
    delete it.cal[k]; if (!Object.keys(it.cal).length) delete it.cal;
    save(p); ed.msg = '已撤銷日曆那一筆'; renderEd(); refresh();
  }
  function rangeSel(items, i) {
    var it = items[i], h = '<span class="v114-rg"><select data-pf="les|' + i + '"><option value="">（不是課文）</option>' +
      textLessons().map(function (k) { return '<option value="' + esc(k) + '"' + (it.les === k ? ' selected' : '') + '>' + esc(shortLes(k)) + '</option>'; }).join('') + '</select>';
    if (it.les) {
      var prev = 0; for (var j = 0; j < i; j++) if (items[j].les === it.les && items[j].to) prev = items[j].to;
      h += ' 第' + (prev + 1) + '句～<select data-pf="to|' + i + '">' + (it.to ? '' : '<option value="">（選上到哪句）</option>') +
        sentences(it.les).filter(function (x) { return x.ord > prev; }).map(function (x) {
          return '<option value="' + x.ord + '"' + (it.to === x.ord ? ' selected' : '') + '>第' + x.ord + '句 ' + esc(x.seg) + '｜' + esc(x.head) + '</option>';
        }).join('') + '</select>';
    }
    return h + '</span>';
  }
  function openEd() { ed.open = true; ensureEd().classList.add('open'); renderEd(); }
  function closeEd() { ed.open = false; var m = document.getElementById('v114-ed'); if (m) m.classList.remove('open'); }

  /* ── 備份：匯出附帶 __plan；匯入時只補本機沒有的班，不覆蓋 ── */
  var exporting = false;
  if (typeof clsLoad === 'function' && typeof clsExport === 'function' && typeof clsSave === 'function') {
    var _l = clsLoad; clsLoad = function () { var d = _l.apply(this, arguments); if (exporting) d.__plan = load(); return d; };
    var _x = clsExport; clsExport = function () { exporting = true; try { return _x.apply(this, arguments); } finally { exporting = false; } };
    var _s = clsSave;
    clsSave = function (d) {
      if (d && d.__plan) {
        var inc = d.__plan; delete d.__plan;
        if (inc && inc.cls) { var p = load(), ch = false; Object.keys(inc.cls).forEach(function (c) { if (!p.cls[c]) { p.cls[c] = inc.cls[c]; ch = true; } }); if (ch) save(p); }
      }
      return _s.apply(this, arguments);
    };
  }

  /* ── V338（老師 12/21）：進度清單給無腦上課（tn/）看，像考試一樣條列 ──
     plan_list_v1＝{ t, rows:[{d 日期, p 節, c 班, x 項目, r 從哪句到哪句, m 標記}] }，前 7 天～後 5 週；
     內容有變才寫（雲端同步會上傳）；雲端還沒拉完不寫，免得舊資料蓋掉別台。 */
  var LIST_K = 'plan_list_v1';
  function listRows() {
    var td = now(), from = ymd(new Date(td.getTime() - 7 * 864e5)), to = ymd(new Date(td.getTime() + 35 * 864e5)), out = [];
    classes().forEach(function (c) {
      var P = placed(c); if (!P || !P.x.items.length) return;
      P.rows.forEach(function (r) {
        if (r.date < from || r.date > to || (!r.its.length && r.mark !== 'skip')) return;
        var o = { d: r.date, p: r.p, c: c, x: r.mark === 'skip' ? '這節不上課' : r.its.map(function (k) { return itemText(P.x.items[k], isCont(r, k)); }).join('＋') };
        var rg = r.its.map(function (k) { var R = rangeOf(P.x.items, k, r); return R ? '「' + R.ha + '…」到「…' + R.tb + '」（第' + R.a + '～' + R.b + '句）' : ''; }).filter(Boolean).join('；');
        if (rg) o.r = rg;
        var m = r.stopAt ? (r.auto ? '🤖' : '📍') + '上到第' + r.stopAt.stop + '句（預定第' + r.stopAt.to + '句）' : r.mark === 'part' ? '⏸ 沒上完' : r.mark === 'more' ? '⏭ 多上' : '';
        if (m) o.m = m;
        if (r.part) o.x += '（沒上完，下節繼續）';
        out.push(o);
      });
    });
    out.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : a.p - b.p; });
    return out;
  }
  function writeList() {
    try {
      var S = window.V107SYNC && V107SYNC.state ? V107SYNC.state() : null; if (S && !S.pulled) return;
      var rows = JSON.stringify(listRows()), old = get(LIST_K, null);
      if (old && JSON.stringify(old.rows) === rows) return;
      put(LIST_K, { t: new Date().toISOString(), rows: JSON.parse(rows) });
    } catch (e) {}
  }
  setTimeout(writeList, 8000); setInterval(writeList, 120000);
  var _save = save; save = function (p) { var r = _save(p); setTimeout(writeList, 300); return r; };

  window.V114PLAN = { listRows: listRows, writeList: writeList, slotInfo: slotInfo, askRows: askRows, data: load, place: function (c) { return placed(c); }, mark: mark, openEditor: openEd, templates: TEMPLATES };
})();

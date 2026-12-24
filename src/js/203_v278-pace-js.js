(function () {
  'use strict';
  /* V278 預定進度（老師 12/2：「用頁數去除以天數，預設我應該要上多少進度」）
     老師定的（12/2 對話）：
     ・頁數＝網站的長卷頁、畫卷步（課文走畫卷）；長卷一頁＝畫卷一步＝1 份。長卷「考點·」「挑戰」頁、畫卷的「回答」步算 0 份
       （老師同意考點改回家做／段考前挑題講）。
     ・算到 END（第三次段考 1/18 前最後一天）。每一班分開算；每節自動重算＝剩下的份 ÷ 剩下的上課節。
     ・順序：長干行（長卷 → 畫卷）→ 桃花源記（畫卷）→ 茫茫人海（排得進才上課文，一節）。極短篇不上課文。
     ・保留節照 11/12 草案：長干行、桃花源記各 3（習題＋習作、A卷、檢討）、茫茫人海 3（上課文）／2（不上）、極短篇 2。不留總複習。
       老師在電腦班級進度勾「已上完」的保留節就不再扣（pace_v1，雲端同步）。
     ・茫茫人海上不上：上課文要多 2 節（課文 1＋保留多 1）；多了之後每節份數仍 ≤ PACE_MAX 才排，否則只交習作、考 A卷，標紅提醒。
     ・顯示：iPad 下方小條（V82 chip，投影全螢幕時本來就藏）、電腦「班級進度」面板。
     ・目前位置：讀 V82 上課紀錄（tp_live_v1＋tp_hist_v1）這幾課最近一筆；長卷／畫卷用 V276 的 sub，課文頁用段、句換成畫卷那一段。
     ⚠ 長卷頁、畫卷步驟清單寫死在下面（12/2 從 yf/、hj/ 讀出）；長卷或畫卷加減頁／步，要重產這兩份清單。 */
  var END = '2027-01-15', PACE_MAX = 17, K = 'pace_v1';
  var NO_CLASS = { '2026-12-04': '校慶' };   /* 行事曆標「活動」但沒上課（老師 11/12：校慶禮拜五沒上課） */
  var CG = '樂府詩選—長干行', TH = '桃花源記', MM = '茫茫人海中的一名女孩', JD = '極短篇小說選';
  var YF = ["封面","作者","題解","講義填空·A","流變·入口","流變·總表1","流變·總表2","流變·總表3","流變·常識","簡介","名稱·名稱由來","名稱·狹義廣義","名稱·三類","名稱·更廣義","特色·精神","特色·特色","特色·形式","特色·標題","特色·分類","講義填空·B","發展·兩漢","發展·魏晉","發展·南北朝","發展·隋","發展·唐","發展·中唐","新樂府·新樂府運動","新樂府·性質","新樂府·精神","新樂府·理論","新樂府作品·杜甫","新樂府作品·白居易","新樂府作品·元稹","影響·詩體","影響·詩人","與古詩·比較","講義填空·CD","代表作","考點·101統測","考點·105統測","考點·108指考","考點·109統測","考點·111學測","考點·105學測","考點·L1","挑戰"];
  var HJ = {
    changgan: ["lead","ask-lead-0","ask-lead-0/a","0-0","0-1","0-2","pan-0","pian-0","hb-0","ask-0-0","ask-0-0/a","ext-0-0","1-0","1-1","pan-1","pian-1","hb-1","ask-1-0","ask-1-0/a","ext-1-0","2-0","2-1","pan-2","pian-2","hb-2","ask-2-0","ask-2-0/a","3-0","3-1","pan-3","pian-3","hb-3","ask-3-0","ask-3-0/a","4-0","4-1","4-2","4-3","pan-4","pian-4","hb-4","ask-4-0","ask-4-0/a","ask-4-1","ask-4-1/a","5-0","5-1","pan-5","pian-5","hb-5","ask-5-0","ask-5-0/a","ask-5-1","ask-5-1/a","all","ask-end-0","ask-end-0/a","ask-end-1","ask-end-1/a","ask-end-2","ask-end-2/a"],
    taohua: ["lead","ask-lead-0","ask-lead-0/a","0-0","ask-0-0","ask-0-0/a","0-1","ask-0-1","ask-0-1/a","0-2","0-3","0-4","pan-0","pan-0-1","pan-0-2","pian-0","xi-0","hb-0","1-0","ask-1-0","ask-1-0/a","1-1","1-2","1-3","1-4","ask-1-1","ask-1-1/a","1-5","1-6","ask-1-2","ask-1-2/a","1-7","ask-1-3","ask-1-3/a","1-8","1-9","1-10","pan-1","pan-1-1","pan-1-2","pan-1-3","pan-1-4","pan-1-5","pan-1-6","pian-1","xi-1","hb-1","2-0","ask-2-0","ask-2-0/a","2-1","ask-2-1","ask-2-1/a","2-2","2-3","ask-2-2","ask-2-2/a","2-4","pan-2","pan-2-1","pan-2-2","pan-2-3","pian-2","xi-2","hb-2","ext-2-0","ext-2-1","ext-2-2","ext-2-3","ext-2-4","ext-2-5","ext-2-6","all","ask-end-0","ask-end-0/a"]
  };
  /* 長卷章節（網站投影片名稱）→ 第一頁：舊紀錄沒有 sub 時用 */
  var YF_CH = { '作者': '作者', '題解': '題解', '詩的流變': '流變·入口', '樂府詩': '簡介', '樂府代表作': '代表作' };
  var RES = [   /* 保留節：[代號, 名稱, 屬於哪課, 茫茫人海只在上課文時才有] */
    ['cg1', '長干行 習題＋習作', CG], ['cg2', '長干行 A卷', CG], ['cg3', '長干行 A卷檢討', CG],
    ['th1', '桃花源記 習題＋習作', TH], ['th2', '桃花源記 A卷', TH], ['th3', '桃花源記 A卷檢討', TH],
    ['mm1', '茫茫人海 習作＋A卷', MM], ['mm2', '茫茫人海 A卷檢討', MM], ['mm3', '茫茫人海 習題（上課文才有）', MM, 1],
    ['jd1', '極短篇 習作＋A卷', JD], ['jd2', '極短篇 A卷檢討', JD]];
  var DEF_PERIODS = [{ p:1, start:'08:10', end:'09:00' }, { p:2, start:'09:10', end:'10:00' }, { p:3, start:'10:10', end:'11:00' }, { p:4, start:'11:10', end:'12:00' },
    { p:5, start:'13:20', end:'14:10' }, { p:6, start:'14:15', end:'15:05' }, { p:7, start:'15:25', end:'16:15' }, { p:8, start:'16:20', end:'17:10' }];
  var DEF_SLOTS = [[1,1,'冷一孝'],[1,2,'冷一忠'],[1,3,'建一忠'],[1,5,'建一孝'],[2,5,'建一孝'],[3,2,'冷一孝'],[3,3,'冷一孝'],[3,4,'冷一忠'],
    [4,1,'建一孝'],[4,3,'冷一孝'],[4,5,'建一忠'],[5,1,'建一忠'],[5,2,'建一忠'],[5,5,'冷一忠'],[5,6,'冷一忠'],[5,7,'建一孝']];   /* 同 V82／教學進度 */

  function get(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function toMin(s) { var a = String(s).split(':'); return (+a[0]) * 60 + (+a[1]); }
  function now() { try { var f = sessionStorage.getItem('v82FakeNow'); if (f) { var o = JSON.parse(f); return new Date(o.t + (Date.now() - o.set)); } } catch (e) {} return new Date(); }

  /* ── 份數軸：長干行長卷 → 長干行畫卷 → 桃花源記畫卷；每一格 {k, kind, id, w} ── */
  var AX = [];
  YF.forEach(function (key) { AX.push({ k: CG, kind: 'yf', id: key, w: /^考點·|^挑戰$/.test(key) ? 0 : 1 }); });
  HJ.changgan.forEach(function (id) { AX.push({ k: CG, kind: 'hj', l: 'changgan', id: id, w: /\/a$/.test(id) ? 0 : 1 }); });
  HJ.taohua.forEach(function (id) { AX.push({ k: TH, kind: 'hj', l: 'taohua', id: id, w: /\/a$/.test(id) ? 0 : 1 }); });
  var CUM = [0]; AX.forEach(function (x, i) { CUM[i + 1] = CUM[i] + x.w; });   /* CUM[i]＝第 i 格之前累積幾份 */
  var TOTAL = CUM[AX.length];
  function axFind(pred) { for (var i = 0; i < AX.length; i++) if (pred(AX[i])) return i; return -1; }
  function endOf(k) { var j = -1; AX.forEach(function (x, i) { if (x.k === k) j = i; }); return j; }

  /* 一筆上課紀錄的位置 → 份數軸上第幾格（-1＝不在軸上） */
  function segIdx(k, seg) { var P = (window.TEXTBOOK && TEXTBOOK[k] && TEXTBOOK[k].textPages) || []; for (var i = 0; i < P.length; i++) if (P[i].seg === seg) return i; return -1; }
  function posIdx(p) {
    if (!p || (p.k !== CG && p.k !== TH)) return -1;
    var sb = p.sub, l = p.k === CG ? 'changgan' : 'taohua', i;
    if (sb && sb.t === 'hj') { i = axFind(function (x) { return x.kind === 'hj' && x.l === sb.l && x.id === sb.id; }); if (i >= 0) return i; }
    if (sb && sb.t === 'yf' && p.k === CG) {
      var key = String(sb.key || '').replace(/^讀詩·.*/, '代表作');
      i = axFind(function (x) { return x.kind === 'yf' && x.id === key; }); if (i >= 0) return i;
    }
    var m = /^yf\|\|樂府長卷·(.+)#/.exec(p.sid || '');
    if (m && p.k === CG) { var fk = YF_CH[m[1]]; if (fk) return axFind(function (x) { return x.kind === 'yf' && x.id === fk; }); }
    if (p.seg) {   /* 課文頁 → 畫卷同一段（點到句子就到那一句） */
      var s = segIdx(p.k, p.seg); if (s < 0) return -1;
      var want = p.li != null ? s + '-' + p.li : s + '-0';
      i = axFind(function (x) { return x.kind === 'hj' && x.l === l && x.id === want; });
      if (i < 0) i = axFind(function (x) { return x.kind === 'hj' && x.l === l && x.id === s + '-0'; });
      return i;
    }
    if (p.k === TH) return axFind(function (x) { return x.k === TH; });   /* 桃花源記其他頁（題解等）→ 畫卷開頭 */
    return -1;
  }
  function label(i) {
    var x = AX[Math.max(0, Math.min(i, AX.length - 1))]; if (!x) return '';
    if (x.kind === 'yf') return '長卷 ' + x.id;
    return (x.k === CG ? '長干行' : '桃花源記') + '畫卷 ' + hjName(x.id);
  }
  var NUM = '一二三四五六七八九十';
  function cn(n) { n = +n + 1; return n <= 10 ? NUM[n - 1] : String(n); }
  function hjName(id) {
    var m;
    if (id === 'lead') return '卷首'; if (id === 'all') return '全卷';
    if ((m = /^pan-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段 看畫';
    if ((m = /^pian-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段 段旨';
    if ((m = /^hb-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段 講義空格';
    if ((m = /^ask-(\d+|lead|end)-(\d+)/.exec(id))) return (m[1] === 'lead' ? '卷首' : m[1] === 'end' ? '卷末' : '第' + cn(m[1]) + '段') + ' 提問' + (+m[2] + 1);
    if ((m = /^ext-(\d+)-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段 補充';
    if ((m = /^(\d+)-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段第' + (+m[2] + 1) + '句';
    return id;
  }

  /* ── 這一班的紀錄：最近一筆（可排除目前這一節） ── */
  function recs(cls) {
    var out = [];
    get('tp_hist_v1', []).forEach(function (r) { if (r && r.classId === cls && r.parts) Object.keys(r.parts).forEach(function (k) { out.push({ key: r.date + '|' + r.period, id: r.id, part: r.parts[k], k: k }); }); });
    var lv = get('tp_live_v1', null);
    if (lv && lv.classId === cls && lv.parts) Object.keys(lv.parts).forEach(function (k) { if (!lv.parts[k].carried) out.push({ key: lv.key, id: lv.id, part: lv.parts[k], k: k, live: 1 }); });
    var seen = {}; out = out.filter(function (e) { var s = e.id + '|' + e.k; if (seen[s]) return false; seen[s] = 1; return true; });
    out.sort(function (a, b) { return String(b.part.lastAt).localeCompare(String(a.part.lastAt)); });
    return out;
  }
  function posOf(cls, skipKey) {
    var R = recs(cls);
    for (var i = 0; i < R.length; i++) {
      if (skipKey && R[i].key === skipKey) continue;
      var p = R[i].part.last || R[i].part.max, j = posIdx(p);
      if (j >= 0) return { i: j, at: R[i].part.lastAt };
    }
    return { i: 0, at: '', none: true };
  }

  /* ── 剩下的上課節：課表＋調課／停課（cls 空白＝不上）－學校放假、段考 ── */
  function sched() { var s = get('tp_schedule_v1', null); return (s && s.periods && s.slots) ? s : null; }
  function periodsLeft(cls, from) {
    var S = sched(), P = S ? S.periods : DEF_PERIODS, ov = get('tp_override_v1', {}), n = 0;
    var slotCls = function (wd, p) {
      if (S) { var sl = S.slots.filter(function (x) { return x.wd === wd && x.p === p && x.normal !== false; })[0]; return sl ? sl.cls : ''; }
      var d = DEF_SLOTS.filter(function (x) { return x[0] === wd && x[1] === p; })[0]; return d ? d[2] : '';
    };
    var d = new Date(from.getFullYear(), from.getMonth(), from.getDate()), fm = from.getHours() * 60 + from.getMinutes(), first = ymd(from), list = [];
    while (ymd(d) <= END) {
      var ds = ymd(d), ev = (window.V101 && V101.eventsOn) ? V101.eventsOn(ds) : [];
      if (!NO_CLASS[ds] && !ev.some(function (e) { return e.c === 'off' || e.c === 'exam'; }) && d.getDay() > 0 && d.getDay() < 6) {
        P.forEach(function (x) {
          if (ds === first && toMin(x.end) <= fm) return;   /* 今天已經下課的節不算 */
          var key = ds + '|' + x.p, o = ov[key], c = o ? o.cls : slotCls(d.getDay(), x.p);
          if (c === cls) { n++; list.push(key); }
        });
      }
      d.setDate(d.getDate() + 1);
    }
    return { n: n, keys: list };
  }

  /* ── 算：剩下的份 ÷（剩下的節－還沒用掉的保留節） ── */
  function done(cls) { var o = get(K, {}); return (o[cls] && o[cls].done) || {}; }
  function calc(cls) {
    var t = now(), cur = (window.V82 && V82.currentSlot) ? V82.currentSlot() : null;
    var inCls = !!(cur && cur.cls === cls && cur.inCore);
    var base = posOf(cls, inCls ? cur.key : ''), act = inCls ? posOf(cls) : base;
    var PL = periodsLeft(cls, t);   /* 還沒下課的節都算（上課中的這一節也在內） */
    if (inCls && PL.keys.indexOf(cur.key) < 0) { PL.n++; PL.keys.unshift(cur.key); }
    var dn = done(cls);
    var resBase = RES.filter(function (r) { return !r[3] && !dn[r[0]]; }).length;
    var resMM = !dn.mm3 ? 1 : 0;
    var left = TOTAL - CUM[Math.min(base.i, AX.length)];
    var free0 = PL.n - resBase, free1 = free0 - resMM - 1;   /* 茫茫人海上課文：課文 1 節＋習題 1 節 */
    var L0 = free0 > 0 ? left / free0 : Infinity, L1 = free1 > 0 ? left / free1 : Infinity;
    var mm = L1 <= PACE_MAX, L = mm ? L1 : L0;
    /* 這一節預定到：從 base 往後走 L 份 */
    var goal = CUM[Math.min(base.i, AX.length)] + L, gi = base.i;
    while (gi < AX.length - 1 && CUM[gi + 1] < goal) gi++;
    var diff = inCls ? Math.round(CUM[act.i] - goal) : 0;
    return { cls: cls, inCls: inCls, base: base, act: act, periods: PL.n, res: resBase + (mm ? resMM + 1 : 0), left: left, L: L, L0: L0, L1: L1, mm: mm, gi: gi, diff: diff, free: mm ? free1 : free0 };
  }
  function fmtL(x) { return isFinite(x) ? (Math.round(x * 10) / 10) + ' 份' : '排不下'; }

  /* ── iPad 小條：V82 chip 後面接「預定到」 ── */
  function paintChip() {
    var chip = document.getElementById('v82-chip'); if (!chip) return;
    var el = document.getElementById('pace-chip');
    var cur = window.V82 && V82.currentSlot ? V82.currentSlot() : null;
    var txt = '';
    var si = null; try { if (cur && cur.cls && window.V114PLAN && V114PLAN.slotInfo) si = V114PLAN.slotInfo(cur.cls, cur.key); } catch (e) {}
    if (si) {   /* V325（老師 12/16）：有在進度模式排 → 顯示老師排的，不再用頁數平均算 */
      var a = si.key.split('|'), dd = a[0].split('-');
      txt = '｜' + (si.next ? '下一節（' + (+dd[1]) + '/' + (+dd[2]) + ' 第' + a[1] + '節）' : '這節') + '預定：' + si.text;
    } else if (cur && cur.cls) {
      var c = calc(cur.cls);
      if (c.left > 0 && isFinite(c.L)) txt = '｜預定到：' + label(c.gi) + (c.inCls && c.diff ? (c.diff > 0 ? '（已超前 ' + c.diff + ' 份）' : '（還差 ' + (-c.diff) + ' 份）') : '');
      else if (c.left > 0) txt = '｜進度排不下';
    }
    if (!el) { el = document.createElement('span'); el.id = 'pace-chip'; el.style.cssText = 'margin-left:4px;font-weight:700'; var t = document.getElementById('v82-chip-t'); if (t) t.insertAdjacentElement('afterend', el); else chip.appendChild(el); }
    if (el.textContent !== txt) el.textContent = txt;
  }

  /* ── 電腦「班級進度」面板：這一班的預定進度＋保留節勾選 ── */
  function box(cls) {
    var c = calc(cls), dn = done(cls);
    var h = '<div class="pace-h">📏 預定進度（算到 ' + END.slice(5).replace('-', '/') + '）</div>';
    h += '<div>上一節停在：' + (c.base.none ? '（還沒有紀錄，從頭算）' : esc(label(c.base.i))) + '</div>';
    h += '<div>剩 ' + c.periods + ' 節，扣保留' + (c.mm ? '＋茫茫人海課文' : '') + ' ' + c.res + ' 節 → 上內容 ' + Math.max(0, c.free) + ' 節；剩 ' + Math.round(c.left) + ' 份 → <b>每節約 ' + fmtL(c.L) + '</b></div>';
    h += '<div>' + (c.inCls ? '這一節' : '下一節') + '預定上到：<b>' + esc(label(c.gi)) + '</b>' + (c.inCls ? '　實際：' + esc(label(c.act.i)) + (c.diff ? (c.diff > 0 ? '（已超前 ' + c.diff + ' 份）' : '（還差 ' + (-c.diff) + ' 份）') : '（剛好）') : '') + '</div>';
    h += c.mm ? '<div>茫茫人海：排得進，上課文 1 節（每節 ' + fmtL(c.L1) + '）</div>'
      : '<div class="pace-bad">茫茫人海：排不進課文 → 只交習作、考 A卷（要上課文的話每節得上 ' + fmtL(c.L1) + '，超過 ' + PACE_MAX + ' 份）</div>';
    h += '<details class="pace-res"><summary>保留節（上完就勾，之後不再扣）</summary>' + RES.map(function (r) {
      return '<label><input type="checkbox" data-pace="' + esc(cls) + '|' + r[0] + '"' + (dn[r[0]] ? ' checked' : '') + '> ' + esc(r[1]) + '</label>';
    }).join('') + '</details>';
    h += '<div class="pace-note">長卷一頁＝畫卷一步＝1 份；長卷考點、挑戰頁、畫卷的回答不算。</div>';
    return h;
  }
  function paintPanel() {
    var panel = document.getElementById('cls-panel'); if (!panel || !panel.classList.contains('open')) return;
    var cls = typeof clsCur !== 'undefined' ? clsCur : ''; if (!cls) return;
    var host = document.getElementById('v82-cls-auto') || panel.querySelector('.cls-body') || panel;
    var el = document.getElementById('pace-box');
    var has = false; try { var PP = window.V114PLAN && V114PLAN.place(cls); has = !!(PP && PP.x.items.length); } catch (e) {}
    if (has) { if (el) el.remove(); return; }   /* V325：這班有自己排的進度 → 舊的頁數平均框不顯示（教學進度在上面） */
    if (!el) { el = document.createElement('div'); el.id = 'pace-box'; }
    if (el.parentNode !== host.parentNode || el.previousSibling !== host) host.insertAdjacentElement('afterend', el);
    el.innerHTML = box(cls);
  }
  document.addEventListener('change', function (e) {
    var a = e.target && e.target.getAttribute && e.target.getAttribute('data-pace'); if (!a) return;
    var p = a.split('|'), o = get(K, {}); o[p[0]] = o[p[0]] || { done: {} }; o[p[0]].done = o[p[0]].done || {};
    if (e.target.checked) o[p[0]].done[p[1]] = new Date().toISOString(); else delete o[p[0]].done[p[1]];
    put(K, o); paintPanel(); paintChip();
  });
  var css = document.createElement('style'); css.id = 'v278-pace-css';
  css.textContent = '#pace-box{margin:10px 0;padding:10px 12px;border:1px solid var(--line,#ddd);border-radius:10px;line-height:1.7;font-size:14px}' +
    '#pace-box .pace-h{font-weight:700;margin-bottom:4px}#pace-box .pace-bad{color:#b3261e;font-weight:700}' +
    '#pace-box .pace-res label{display:block}#pace-box .pace-note{font-size:12px;opacity:.7;margin-top:4px}';
  document.head.appendChild(css);

  if (typeof window.clsRender === 'function') { var r0 = window.clsRender; window.clsRender = function () { var r = r0.apply(this, arguments); try { paintPanel(); } catch (e) {} return r; }; }
  setInterval(function () { try { paintChip(); } catch (e) {} }, 30000);
  window.addEventListener('message', function (e) { if (e.data && (e.data.yfStep || e.data.hjStep)) setTimeout(function () { try { paintChip(); } catch (er) {} }, 800); });
  setTimeout(function () { try { paintChip(); } catch (e) {} }, 2000);
  window.V278PACE = { calc: calc, label: label, periodsLeft: periodsLeft, AX: AX, paintChip: paintChip, paintPanel: paintPanel };
})();

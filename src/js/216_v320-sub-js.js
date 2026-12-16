/* V320：日曆「代課模式」（老師 12/16）：點日期 → 填班級、年級、第幾節、進度。只有老師看得到。
   - 資料：localStorage 'sub_cal_v1'＝[{ id, date, cls, grade, p, prog, note }]；雲端同步（v107 KEYS）；學生端 stuGet 不讀這個鍵。
   - 班級打過一次就變成快選鈕（年級跟著帶）；選了班會顯示這班上一次代課的進度，方便接著上。
   - 顯示：只在代課模式的日曆格子與右邊。 */
(function () {
  'use strict';
  var K = 'sub_cal_v1', GR = ['一', '二', '三'], WD = ['日', '一', '二', '三', '四', '五', '六'];
  var form = { id: '', cls: '', grade: '', p: '', prog: '', note: '' }, msg = '', lastSel = '';

  function get(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { alert('儲存失敗，可能是瀏覽器限制。'); return false; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function md(s) { var a = String(s).split('-'); return (+a[1]) + '/' + (+a[2]); }
  function wdn(s) { var a = String(s).split('-'); return WD[new Date(+a[0], +a[1] - 1, +a[2]).getDay()]; }
  function uid() { return 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function list() { var a = get(K, []); return Array.isArray(a) ? a : []; }
  function on() { return !!(window.V98CAL && V98CAL.mode && V98CAL.mode() === 's'); }
  function selDate() { var c = document.querySelector('#v98-cal .v98-d.sel'); return c ? (c.getAttribute('data-v98') || '').slice(2) : ''; }
  function sortE(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : (+a.p || 99) - (+b.p || 99); }
  function label(e) { return (e.grade ? e.grade + '年級 ' : '') + e.cls + (e.p ? ' 第' + e.p + '節' : ''); }

  /* 用過的班級（最近的在前），帶年級 */
  function known() {
    var o = {}, out = [];
    list().slice().sort(sortE).reverse().forEach(function (e) { if (e.cls && !o[e.cls]) { o[e.cls] = 1; out.push({ cls: e.cls, grade: e.grade || '' }); } });
    return out;
  }
  function lastOf(cls, before) {
    return list().filter(function (e) { return e.cls === cls && e.id !== form.id && (!before || e.date < before) && e.prog; }).sort(sortE).pop() || null;
  }
  function reset() { form = { id: '', cls: form.cls, grade: form.grade, p: '', prog: '', note: '' }; }

  function panel(sd) {
    var es = list().filter(function (e) { return e.date === sd; }).sort(sortE), kn = known();
    var h = '<div class="v320-day"><h4>' + md(sd) + '（' + wdn(sd) + '）代課</h4><div class="v319-hint">填班級、年級、進度。只有你看得到。</div>';
    h += '<div class="v320-list">' + (es.length ? es.map(function (e) {
      return '<div class="v320-it' + (e.id === form.id ? ' cur' : '') + '"><div class="v320-ih"><b>' + esc(label(e)) + '</b>' +
        '<button type="button" data-v320="edit|' + e.id + '">改</button><button type="button" class="v320-x" data-v320="del|' + e.id + '" title="刪除">✕</button></div>' +
        '<div class="v320-pg">' + esc(e.prog || '（沒寫進度）') + '</div>' + (e.note ? '<div class="v320-nt">' + esc(e.note) + '</div>' : '') + '</div>';
    }).join('') : '<div class="v98-hint">這天還沒有代課。</div>') + '</div>';
    h += '<div class="v320-form"><div class="v320-ft">' + (form.id ? '修改這筆' : '新增代課') + '</div>';
    if (kn.length) h += '<div class="v98-row"><span>常代的班（點一下帶入）</span><div class="v320-kn">' + kn.map(function (k) {
      return '<button type="button" data-v320="kn|' + esc(k.cls) + '|' + esc(k.grade) + '"' + (form.cls === k.cls ? ' class="on"' : '') + '>' + esc((k.grade ? k.grade + '年 ' : '') + k.cls) + '</button>';
    }).join('') + '</div></div>';
    h += '<div class="v98-row"><span>班級</span><input type="text" id="v320-cls" value="' + esc(form.cls) + '" placeholder="例：電一甲、機二乙"></div>';
    h += '<div class="v98-row"><span>年級</span><div class="v320-bt">' + GR.map(function (g) {
      return '<button type="button" data-v320="gr|' + g + '"' + (form.grade === g ? ' class="on"' : '') + '>' + g + '年級</button>';
    }).join('') + '</div></div>';
    h += '<div class="v98-row"><span>第幾節（可不選）</span><div class="v320-bt v320-pp">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) {
      return '<button type="button" data-v320="p|' + n + '"' + (+form.p === n ? ' class="on"' : '') + '>' + n + '</button>';
    }).join('') + '</div></div>';
    var last = form.cls ? lastOf(form.cls, sd) : null;
    h += '<div class="v98-row"><span>進度</span>' + (last ? '<div class="v320-last">上次 ' + md(last.date) + '：' + esc(last.prog) + '</div>' : '') +
      '<textarea id="v320-prog" rows="3" placeholder="例：〈岳陽樓記〉第二段、龍騰 L5 習作檢討">' + esc(form.prog) + '</textarea></div>';
    h += '<div class="v98-row"><input type="text" id="v320-note" value="' + esc(form.note) + '" placeholder="備註（可不填，例：幫誰代、交代的作業）"></div>';
    h += '<div class="v320-msg">' + esc(msg) + '</div>';
    h += '<div class="v320-go"><button type="button" class="v98-add" data-v320="save">' + (form.id ? '✓ 存修改' : '＋ 加入') + '</button>' +
      (form.id ? '<button type="button" data-v320="cancel">取消修改</button>' : '') + '</div></div>';
    return h + upcoming() + '</div>';
  }
  function upcoming() {
    var t = new Date(), ts = t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
    var es = list().filter(function (e) { return e.date >= ts; }).sort(sortE).slice(0, 8);
    if (!es.length) return '';
    return '<div class="v320-up"><h5>接下來的代課</h5>' + es.map(function (e) {
      return '<div class="v320-ud" data-v98="d|' + e.date + '">' + md(e.date) + '（' + wdn(e.date) + '）' + esc(label(e)) + (e.prog ? '・' + esc(e.prog) : '') + '</div>';
    }).join('') + '</div>';
  }

  function save(sd) {
    var cls = form.cls.trim();
    if (!cls) { msg = '先填班級。'; return false; }
    var a = list(), o = { id: form.id || uid(), date: sd, cls: cls, grade: form.grade, p: form.p ? +form.p : '', prog: form.prog.trim(), note: form.note.trim() };
    if (form.id) { var i = a.map(function (e) { return e.id; }).indexOf(form.id); if (i >= 0) { o.date = a[i].date; a[i] = o; } else a.push(o); }
    else a.push(o);
    if (!put(K, a)) return false;
    msg = (form.id ? '已改好：' : '已加入：') + md(o.date) + ' ' + label(o);
    reset(); return true;
  }

  function fill(force) {
    var el = document.querySelector('#v98-cal .v320-sed'); if (!el) return;
    var sd = selDate(); if (!sd) return;
    if (sd !== lastSel) { if (lastSel && form.id) reset(); lastSel = sd; msg = ''; }
    if (!force && el.querySelector('.v320-day')) return;
    var ae = document.activeElement, fid = ae && el.contains(ae) ? ae.id : '';
    el.innerHTML = panel(sd);
    if (fid) { var f = document.getElementById(fid); if (f) { f.focus(); try { var n = f.value.length; f.setSelectionRange(n, n); } catch (e) {} } }
  }
  function exam() { return !!(window.V98CAL && V98CAL.mode && V98CAL.mode() === 'e'); }   /* V323：考試模式也顯示代課（老師 12/16） */
  function examSide(by) {
    var ed = document.querySelector('#v98-cal .v98-ed:not(.v320-sed):not(.v319-ped)'), sd = selDate();
    if (!ed || !sd || ed.querySelector('.v323-sub')) return;
    var a = (by[sd] || []).slice().sort(sortE); if (!a.length) return;
    var h4 = ed.querySelector('h4');
    var html = '<div class="v323-sub"><div class="v323-h">這天要代課</div>' + a.map(function (e) {
      return '<div class="v323-r"><b>' + esc(label(e)) + '</b>' + (e.prog ? '<div class="v320-pg">' + esc(e.prog) + '</div>' : '') + (e.note ? '<div class="v320-nt">' + esc(e.note) + '</div>' : '') + '</div>';
    }).join('') + '<div class="v320-nt">要改代課內容，切到上面「代課模式」。</div></div>';
    if (h4) h4.insertAdjacentHTML('afterend', html); else ed.insertAdjacentHTML('afterbegin', html);
  }
  function deco() {
    var ex = exam();
    if (!on() && !ex) return;
    var by = {};
    list().forEach(function (e) { (by[e.date] = by[e.date] || []).push(e); });
    document.querySelectorAll('#v98-cal .v98-d:not([data-v320])').forEach(function (cell) {
      cell.setAttribute('data-v320', '1');
      var a = by[(cell.getAttribute('data-v98') || '').slice(2)]; if (!a) return;
      cell.insertAdjacentHTML('beforeend', a.sort(sortE).map(function (e) {
        return '<div class="v320-pill" title="' + esc(label(e) + (e.prog ? '・' + e.prog : '')) + '">代 ' + esc(e.cls) + (e.p ? ' ' + e.p : '') + (e.prog ? ' ' + esc(e.prog) : '') + '</div>';
      }).join(''));
    });
    if (ex) { examSide(by); return; }
    fill(false);
  }
  function refresh() { if (window.V98CAL) V98CAL.open(); }

  var busy = false, mo = new MutationObserver(function () { if (busy) return; busy = true; try { deco(); } finally { busy = false; } });
  function watch() {
    var m = document.getElementById('v98-cal'); if (!m) return;
    if (!m.__v320) {
      m.__v320 = 1; mo.observe(m, { childList: true, subtree: true });
      m.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-v320]'); if (!b) return;
        e.stopPropagation();
        var a = b.getAttribute('data-v320').split('|'), sd = selDate();
        if (a[0] === 'kn') { form.cls = a[1]; form.grade = a[2] || form.grade; }
        else if (a[0] === 'gr') form.grade = form.grade === a[1] ? '' : a[1];
        else if (a[0] === 'p') form.p = +form.p === +a[1] ? '' : a[1];
        else if (a[0] === 'save') { if (sd && save(sd)) { refresh(); return; } }
        else if (a[0] === 'cancel') { reset(); msg = ''; }
        else if (a[0] === 'edit') { var x = list().filter(function (z) { return z.id === a[1]; })[0]; if (x) { form = { id: x.id, cls: x.cls, grade: x.grade || '', p: x.p || '', prog: x.prog || '', note: x.note || '' }; msg = ''; } }
        else if (a[0] === 'del') {
          var d = list().filter(function (z) { return z.id === a[1]; })[0]; if (!d) return;
          if (!confirm('刪除「' + md(d.date) + ' ' + label(d) + '」這筆代課？')) return;
          put(K, list().filter(function (z) { return z.id !== a[1]; })); if (form.id === a[1]) reset(); msg = ''; refresh(); return;
        }
        fill(true);
      });
      m.addEventListener('input', function (e) {
        var id = e.target.id;
        if (id === 'v320-cls') {   /* 班級一改，「上次進度」提示跟著換（不整塊重畫，免得打字被打斷） */
          form.cls = e.target.value;
          var box = e.target.closest('.v320-form'), last = lastOf(form.cls.trim(), selDate()), ex = box && box.querySelector('.v320-last'), pg = document.getElementById('v320-prog');
          if (ex) ex.remove();
          if (last && pg) pg.insertAdjacentHTML('beforebegin', '<div class="v320-last">上次 ' + md(last.date) + '：' + esc(last.prog) + '</div>');
        }
        else if (id === 'v320-prog') form.prog = e.target.value;
        else if (id === 'v320-note') form.note = e.target.value;
      });
    }
    deco();
  }
  if (window.V98CAL) { var _o = V98CAL.open; V98CAL.open = function () { var r = _o.apply(this, arguments); watch(); return r; }; }
})();

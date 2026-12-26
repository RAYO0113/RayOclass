
(function () {
  /* 課次表在 077（RSEM）：存編號（第二冊＝11～20），畫面依那一筆的日期寫 L 幾 */
  var LESSONS = RSEM.SHORT;
  var KINDS = ['考試', '交作業'];
  function disp(k) { return String(k).replace('課後習題', '課本後習題'); }   /* V123：畫面上叫「課本後習題」（基礎練習＋進階練習）；存的值仍是「課後習題」 */
  var ITEMS = ['A卷', 'A卷檢討', '習作', '習作檢討', '註釋小考', '十三經小考', '課後習題', '課後習題檢討', '補考', '其他'];   /* V322：補考（老師 12/16：要推給學生看，時間寫進備註） */   /* V123：加習作檢討、課後習題檢討（重要進度檢核「檢討」格） */   /* v102：加 A卷檢討 */   /* v100：加註釋小考 */
  var QK = RSEM.KEY;
  var T13L = 6;   /* V213：十三經小考固定 L6〈論語選〉 */
  var CCOL = ['#1f7a7a', '#c0662a', '#6b4aa0', '#3d8a3d'];   /* 四班顏色，依 CLS_LIST 順序 */
  var K = { data: 'exam_cal_v1', cls: 'exam_cal_cls_v1' };
  var WD = ['日', '一', '二', '三', '四', '五', '六'];   /* v103：星期日開頭 */
  var exporting = false;
  var mode = get('cal_mode_v1', 'e'); if (mode !== 'p' && mode !== 's') mode = 'e';   /* V320：s＝代課模式 */   /* V319：p＝進度模式（只有老師看得到）、e＝考試模式 */

  function get(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { alert('儲存失敗，可能是瀏覽器限制。'); return false; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function classes() { return (typeof CLS_LIST !== 'undefined' && CLS_LIST) || []; }
  function ccol(c) { var i = classes().indexOf(c); return CCOL[i < 0 ? 0 : i % CCOL.length]; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function md(s) { var a = String(s).split('-'); return (+a[1]) + '/' + (+a[2]); }
  function wdName(s) { return WD[parse(s).getDay()]; }
  function list() { var a = get(K.data, []); return Array.isArray(a) ? a : []; }
  function uid() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  /* 當天有國文課的班級：讀 V82 課表（老師改過的 tp_schedule_v1 優先，否則 V82 預設課表的同一份資料） */
  var DEF_SLOTS = [[1,'冷一孝'],[1,'冷一忠'],[1,'建一忠'],[1,'建一孝'],[2,'建一孝'],[3,'冷一孝'],[3,'冷一忠'],
    [4,'建一孝'],[4,'冷一孝'],[4,'建一忠'],[5,'建一忠'],[5,'冷一忠'],[5,'建一孝']];
  function meets(dateStr) {
    var wd = parse(dateStr).getDay(), s = get('tp_schedule_v1', null), out = {};
    if (s && s.slots) s.slots.forEach(function (x) { if (x.wd === wd && x.normal !== false && x.cls) out[x.cls] = 1; });
    else DEF_SLOTS.forEach(function (x) { if (x[0] === wd) out[x[1]] = 1; });
    return out;
  }

  function lesText(ls, d) { return RSEM.range(ls, d); }   /* 連續的課併成區間：L1、L2、L3 → L1–3；d＝那一筆的日期 */
  function lesLong(ls, d) {
    return (ls || []).slice().sort(function (a, b) { return a - b; })
      .map(function (n) { return RSEM.lab(n, d) + (LESSONS[n] ? ' ' + LESSONS[n] : ''); }).join('、');
  }
  function label(e) {
    if (e.item === '十三經小考') return '十三經小考' + (e.quiz && e.quiz.n ? ' 抽' + e.quiz.n + '格' : '') + (e.note ? '（' + e.note + '）' : '');   /* V213 */
    if (e.item === '註釋小考') {
      var q = e.quiz || {}, np = (q.pick || []).length, nm = (q.must || []).length;
      return '小考 ' + lesText(e.lessons, e.date) + (np ? ' 選' + (np + nm) + '題' : (e.quiz ? ' 註' + q.a + '–' + q.b + ' 抽' + q.n : '')) + (q.t13b ? '＋十三經' + q.t13b.n + '格（滿分' + (100 + (q.t13b.pts || 0)) + '）' : '') +
        (!np && nm ? '（必考' + nm + '）' : '') + (q.vm && Object.keys(q.vm).length ? '（指定小字詞' + Object.keys(q.vm).length + '）' : '') + (e.note ? '（' + e.note + '）' : '');
    }
    if (e.item === '補考') return '補考' + (e.note ? ' ' + e.note : '');   /* V322 */
    if (/檢討$/.test(e.item)) return disp(e.item) + ' ' + lesText(e.lessons, e.date) + (e.note ? '（' + e.note + '）' : '');
    var it = e.item === '其他' ? (e.note || '其他') : disp(e.item);
    var s = it + (e.lessons && e.lessons.length ? ' ' + lesText(e.lessons, e.date) : '') + ' ' + (e.kind === '考試' ? '考' : '交');
    if (e.item !== '其他' && e.note) s += '（' + e.note + '）';
    return s;
  }

  /* 狀態 */
  var view = null;           /* 目前月份第一天 */
  var sel = null;            /* 選取的日期字串 */
  var fCls = get(K.cls, '');  /* 篩選班級，空＝全部 */
  var form = { cls: [], kind: '考試', item: 'A卷', les: [], note: '', qa: '', qb: '', qn: '5', qmode: 'pick', qs: {}, qvm: {}, qcut: {}, qv: -1, qt: '0', qtp: '20', t1: '12:00', t2: '13:00' };   /* V298：qcut＝只考的範圍 { "註號|詞": 文字 }（大框選考的範圍筆） */   /* V214：qt/qtp＝L6 註釋小考加考十三經的格數／分數 */   /* V143：qvm＝小字詞標記 { "註號|詞": { 字詞: must|ex } }，qv＝正在設定的題 */

  function ensure() {
    var m = document.getElementById('v98-cal'); if (m) return m;
    m = document.createElement('div'); m.id = 'v98-cal';
    m.innerHTML = '<div class="v98-box"></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      if (e.target === m) { close(); return; }
      var b = e.target.closest && e.target.closest('[data-v98]'); if (!b) return;
      var a = b.getAttribute('data-v98').split('|'), t = a[0];
      if (t === 'x') close();
      else if (t === 'm') { view = new Date(view.getFullYear(), view.getMonth() + (+a[1]), 1); render(); }
      else if (t === 't') { var n = new Date(); view = new Date(n.getFullYear(), n.getMonth(), 1); pick(ymd(n)); }
      else if (t === 'mode') { mode = (a[1] === 'p' || a[1] === 's') ? a[1] : 'e'; put('cal_mode_v1', mode); if (mode !== 'e' && !sel) sel = ymd(new Date()); render(); }   /* V319 */
      else if (t === 'f') { fCls = a[1]; put(K.cls, fCls); render(); }
      else if (t === 'd') pick(a[1]);
      else if (t === 'fc') { tog(form.cls, a[1]); render(); }
      else if (t === 'fca') { form.cls = form.cls.length === classes().length ? [] : classes().slice(); render(); }
      else if (t === 'fk') { form.kind = a[1]; render(); }
      else if (t === 'fi') { if (form.item === '十三經小考' && a[1] !== '十三經小考') { form.qn = '5'; if (curBk() !== RSEM.book(T13L)) form.les = []; } form.item = a[1]; if (a[1] === '十三經小考') { form.kind = '考試'; form.les = [T13L]; form.qn = String(get('nq-t13-n', 5) || 5); }   /* V213 */
        if (a[1] === '補考') form.kind = '考試';   /* V322 */
        if (a[1] === '註釋小考') { form.kind = '考試'; form.les = form.les.slice(0, 1); qDefault(); } render(); }
      else if (t === 'fl') { if (form.item === '十三經小考') return; if (form.item === '註釋小考') { form.les = form.les[0] === +a[1] ? [] : [+a[1]]; form.qa = form.qb = ''; form.qs = {}; form.qvm = {}; form.qcut = {}; form.qv = -1; form.qmode = 'pick'; qDefault(); } else tog(form.les, +a[1]); render(); }
      else if (t === 'fb') { form.bk = +a[1]; clearLes(); render(); }   /* V365：第一冊／第二冊 */
      else if (t === 'add') add();
      else if (t === 'del') del(a[1]);
      else if (t === 'quiz') startQuiz(a[1]);
      else if (t === 'qm') { form.qmode = a[1]; form.qv = -1; render(); }
      else if (t === 'qc') { qTog(+a[1]); render(); }
      else if (t === 'qx') { form.qs = {}; form.qvm = {}; form.qcut = {}; form.qv = -1; render(); }
      else if (t === 'qbig') openBig();   /* V298 */
      else if (t === 'qvs') { qvSet(+a[1], a[2]); render(); }
      else if (t === 'qvx') { form.qv = -1; render(); }
    });
    m.addEventListener('input', function (e) { if (e.target.id === 'v98-note') { form.note = e.target.value; syncAdd(); }
      else if (e.target.id === 'v98-t1' || e.target.id === 'v98-t2') { form[e.target.id.slice(4)] = e.target.value; syncAdd(); }   /* V322 */
      else if (/^v98-q(a|b|n|t|tp)$/.test(e.target.id)) { form[e.target.id.slice(4)] = e.target.value; syncAdd(); } });
    /* 不讓 ←→ 等鍵觸發課文換頁；Esc 關閉 */
    m.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); } e.stopPropagation(); });
    return m;
  }
  function curBk() { return RSEM.pickBook(form.bk, sel); }
  function clearLes() { form.les = []; form.qa = form.qb = ''; form.qs = {}; form.qvm = {}; form.qcut = {}; form.qv = -1; form.qmode = 'pick'; }
  function tog(arr, v) { var i = arr.indexOf(v); if (i < 0) arr.push(v); else arr.splice(i, 1); }

  function pick(d) {
    if (sel && RSEM.term(sel).id !== RSEM.term(d).id && form.item !== '十三經小考') { form.bk = 0; clearLes(); }   /* V365：換到另一個學期的日期，課次重選 */
    sel = d;
    var v = parse(d);
    if (!view || v.getMonth() !== view.getMonth() || v.getFullYear() !== view.getFullYear()) view = new Date(v.getFullYear(), v.getMonth(), 1);
    /* 預設班級：有篩選就用該班；否則用當天有課的班 */
    if (fCls) form.cls = [fCls];
    else { var mt = meets(d); form.cls = classes().filter(function (c) { return mt[c]; }); }
    render();
  }

  function valid() {
    if (form.item === '十三經小考') { var tn = +form.qn; return !!(sel && form.cls.length && tn >= 1 && tn <= 13); }   /* V213 */
    if (form.item === '註釋小考') { var qa = +form.qa, qb = +form.qb, qn = +form.qn;
      return !!(sel && form.cls.length && form.les.length === 1 && (qKeys('pick').length || (qa > 0 && qb >= qa && qn > 0))); }
    if (form.item === '補考') return !!(sel && form.cls.length && form.t1);   /* V322：課次可不選 */
    return sel && form.cls.length && (form.item !== '其他' ? form.les.length : form.note.trim());
  }
  /* v100：註釋小考 */
  function noteRange(n) {
    var k = QK[n], T = (typeof TEXTBOOK !== 'undefined') ? TEXTBOOK : {}, nos = [];
    ((T[k] || {}).textPages || []).forEach(function (p) { (p.lines || []).forEach(function (l) {
      var re = /\{n:(\d+)\|/g, m; while ((m = re.exec(l.text || ''))) nos.push(+m[1]); }); });
    return nos.length ? [Math.min.apply(null, nos), Math.max.apply(null, nos)] : null;
  }
  function qDefault() {
    if (!form.les.length) return;
    var r = noteRange(form.les[0]); if (!r) return;
    if (!form.qa) form.qa = String(r[0]); if (!form.qb) form.qb = String(r[1]);
  }
  function quizRow() {
    var r = form.les.length ? noteRange(form.les[0]) : null;
    return '<div class="v98-row v100-q"><span>註釋範圍與題數' + (r ? '（本課註' + r[0] + '～' + r[1] + '）' : (form.les.length ? '（這一課沒有註釋資料）' : '（先選一課）')) + '</span>' +
      '註 <input type="number" id="v98-qa" min="1" value="' + esc(form.qa) + '"> ～ <input type="number" id="v98-qb" min="1" value="' + esc(form.qb) + '">' +
      '　抽 <input type="number" id="v98-qn" min="1" value="' + esc(form.qn) + '"> 題</div>' +
      (form.les[0] === T13L ? '<div class="v98-row v100-q"><span>聯合小考：加考十三經當加分（13 部照順序排，抽到的變空格；0＝不加考）</span>' +
        '十三經 <input type="number" id="v98-qt" min="0" max="13" value="' + esc(form.qt) + '"> 格・共 <input type="number" id="v98-qtp" min="0" value="' + esc(form.qtp) + '"> 分' +
        (+form.qt > 0 ? '　→ 滿分 ' + (100 + (+form.qtp || 0)) : '') + '</div>' : '') + chooser();   /* V214 */
  }
  /* v102：在日曆直接點題目（選題／必考／不考），存在這一筆 */
  function quizItems(n) { var k = QK[n]; try { return (k && typeof window.nq2BuildLesson === 'function') ? window.nq2BuildLesson(k).items : []; } catch (e) { return []; } }
  function qKey(it) { return it[0] + '|' + it[1]; }
  function qKeys(m) { return Object.keys(form.qs).filter(function (k) { return form.qs[k] === m; }); }
  function qTog(i) {
    var it = quizItems(form.les[0])[i]; if (!it) return;
    var k = qKey(it);
    if (form.qmode === 'vr') { form.qv = (quizVars(form.les[0])[i] && form.qv !== i) ? i : -1; return; }
    if (form.qs[k] === form.qmode) delete form.qs[k]; else form.qs[k] = form.qmode;
    if (form.qs[k] !== 'must') qvClearMust(k);
  }
  /* V143：小字詞（同註釋小考「點＝指定小字詞」）：必考＝這條一定考這一個（自動設為必考題）；不考＝不會抽到；至少留一個 */
  function quizVars(n) { var k = QK[n]; try { return (k && typeof window.nq2BuildLesson === 'function') ? window.nq2BuildLesson(k).vars : {}; } catch (e) { return {}; } }
  function vName(v) { return v[4] === 'whole' ? '整句' : v[0]; }
  function qvClearMust(k) {
    var m = form.qvm[k]; if (!m) return;
    Object.keys(m).forEach(function (w) { if (m[w] === 'must') delete m[w]; });
    if (!Object.keys(m).length) delete form.qvm[k];
  }
  function qvSet(j, st) {
    var i = form.qv, it = quizItems(form.les[0])[i], vs = quizVars(form.les[0])[i]; if (!it || !vs || !vs[j]) return;
    var k = qKey(it), w = vs[j][0], m = form.qvm[k] || {};
    if (st === 'ex' && vs.filter(function (v) { return v[0] !== w && m[v[0]] !== 'ex'; }).length === 0) { alert('至少要留一個可以考的。整條都不考請用「不考」模式點題目。'); return; }
    if (st === 'must') { Object.keys(m).forEach(function (x) { if (m[x] === 'must') delete m[x]; }); m[w] = 'must'; form.qs[k] = 'must'; }
    else if (st === 'ex') m[w] = 'ex';
    else delete m[w];
    if (Object.keys(m).length) form.qvm[k] = m; else delete form.qvm[k];
  }
  function qvBadge(it, vs) {
    if (!vs) return '';
    var m = form.qvm[qKey(it)] || {}, mu = vs.filter(function (v) { return m[v[0]] === 'must'; })[0];
    if (mu) return '<i class="v143-vb mu">考「' + esc(vName(mu)) + '」</i>';
    var nx = vs.filter(function (v) { return m[v[0]] === 'ex'; }).length;
    return '<i class="v143-vb' + (nx ? ' ex' : '') + '">' + (vs.length - nx) + '選1' + (nx ? '・' + nx + '不考' : '') + '</i>';
  }
  function qvPanel(its, vars) {
    var i = form.qv, it = its[i], vs = vars[i]; if (!it || !vs) return '';
    var m = form.qvm[qKey(it)] || {};
    return '<div class="v143-vp"><div class="v143-vh"><b>註' + it[0] + ' 指定小字詞</b>' +
      '<button type="button" data-v98="qvx">完成</button></div><div class="v143-vn">隨機＝可能抽到；必考＝一定考這一個（只能一個）；不考＝不會抽到</div>' + vs.map(function (v, j) {
        var st = m[v[0]] || 'rnd';
        return '<div class="v143-vr ' + st + '"><span class="w">' + esc(vName(v)) + '</span>' + [['rnd', '隨機'], ['must', '必考'], ['ex', '不考']].map(function (o) {
          return '<button type="button" data-v98="qvs|' + j + '|' + o[0] + '"' + (st === o[0] ? ' class="on ' + o[0] + '"' : '') + '>' + o[1] + '</button>';
        }).join('') + '</div>';
      }).join('') + '</div>';
  }
  function chooser() {
    if (!form.les.length) return '';
    var its = quizItems(form.les[0]); if (!its.length) return '';
    var a = +form.qa || 0, b = +form.qb || 9999, np = qKeys('pick').length, nm = qKeys('must').length, nx = qKeys('ex').length;
    var vars = quizVars(form.les[0]), nv = Object.keys(form.qvm).length;
    var h = '<div class="v98-row v102-qm"><button type="button" class="v298-big" data-v98="qbig">📖 開大框選考</button><span>點題目＝（可不點，直接隨機抽）</span>' + [['pick', '選題'], ['must', '必考'], ['ex', '不考'], ['vr', '小字詞']].map(function (m) {
      return '<button type="button" class="v102-m-' + m[0] + (form.qmode === m[0] ? ' on' : '') + '" data-v98="qm|' + m[0] + '">' + m[1] + '</button>';
    }).join('') + (np + nm + nx + nv + Object.keys(form.qcut).length ? '<button type="button" data-v98="qx">全部清除</button>' : '') + '</div>';
    if (form.qmode === 'vr') h += '<div class="v143-hint">點有「N選1」的題目，指定其中一個小字詞必考，或幾個不考。</div>';
    h += '<div class="v102-qgrid' + (form.qmode === 'vr' ? ' v143-vrm' : '') + '">' + its.map(function (it, i) {
      var st = form.qs[qKey(it)] || '', out = it[0] < a || it[0] > b;
      return '<button type="button" class="v102-qc' + (st ? ' ' + st : '') + (out && !st ? ' out' : '') + (vars[i] ? ' hv' : '') + (form.qv === i ? ' cur' : '') + '" data-v98="qc|' + i + '" title="' + esc(it[0] + ' ' + it[1]) + '"><b>' + it[0] + '</b><span class="t">' + esc(it[1]) + '</span>' + qvBadge(it, vars[i]) + (form.qcut[qKey(it)] ? '<i class="v298-cb">畫線</i>' : '') + '</button>';
    }).join('') + '</div>';
    h += qvPanel(its, vars);
    h += '<div class="v102-qsum">' + (np
      ? '自己選了 ' + np + ' 題' + (nm ? '＋必考 ' + nm + ' 題' : '') + '：只考這些題，不再隨機抽。'
      : '從註' + (form.qa || '?') + '～' + (form.qb || '?') + ' 隨機抽 ' + (form.qn || '?') + ' 題' + (nm ? '，必考 ' + nm + ' 題一定在內' : '') + (nx ? '，不考 ' + nx + ' 題不會抽到' : '') + '。') + (nv ? '指定小字詞 ' + nv + ' 題。' : '') + (Object.keys(form.qcut).length ? '只考畫線 ' + Object.keys(form.qcut).length + ' 條。' : '') + '</div>';
    return h;
  }
  /* V298：大框選考（212）。考／不考／必考對應 qs 的 ex／must；範圍＝註 qa～qb；確定＝直接加進日曆 */
  function openBig() {
    var n = form.les[0], its = quizItems(n); if (!its.length || typeof window.nqPickOpen !== 'function') return;
    var hasPick = qKeys('pick').length > 0, a = +form.qa || 0, b = +form.qb || 9999, st = {};
    its.forEach(function (it) {
      var k = qKey(it), q = form.qs[k];
      st[k] = q === 'must' ? 'must' : (q === 'ex' || (hasPick && q !== 'pick') || it[0] < a || it[0] > b) ? 'off' : 'on';
    });
    window.nqPickOpen({ lesson: QK[n], sub: (sel ? md(sel) + ' ' : '') + (form.cls.length ? form.cls.join('、') : '（還沒選班級）'), n: +form.qn || 5, st: st, cut: form.qcut,
      onOk: function (r) {
        var on = its.filter(function (it) { return r.st[qKey(it)] !== 'off'; }), nos = on.map(function (it) { return it[0]; });
        var lo = Math.min.apply(null, nos), hi = Math.max.apply(null, nos);
        form.qs = {};
        its.forEach(function (it) { var k = qKey(it), x = r.st[k];
          if (x === 'must') form.qs[k] = 'must';
          else if (x === 'off' && it[0] >= lo && it[0] <= hi) form.qs[k] = 'ex';
          if (x === 'off') delete form.qvm[k]; });
        form.qa = String(lo); form.qb = String(hi); form.qn = String(r.n); form.qcut = r.cut; form.qmode = 'pick'; form.qv = -1;
        if (!valid()) { render(); alert((!sel ? '還沒點日期' : !form.cls.length ? '還沒勾班級' : '題數或範圍不對') + '。剛剛選的都記住了：關掉大框，在日曆補好後按「＋ 加入」。'); return false; }
        add(); return true;
      } });
  }
  function qBtn(e) { return (e.item === '註釋小考' || e.item === '十三經小考') && e.quiz ? '<button type="button" class="v100-qgo" data-v98="quiz|' + e.id + '">開始小考</button>' : ''; }
  /* 開始小考：關日曆 → 開註釋小考 → 帶入課次、範圍、題數並抽題（老師按「開始小考」出題） */
  function startQuiz(id) {
    var e = list().filter(function (x) { return x.id === id; })[0]; if (!e || !e.quiz) return;
    if (e.item === '十三經小考') { t13Quiz(e); return; }   /* V213 */
    var k = QK[e.lessons[0]];
    if (typeof window.nq2Open !== 'function' || !k) { alert('這一課目前沒有註釋小考資料。'); return; }
    close();
    var p = document.getElementById('cls-panel'); if (p && p.classList.contains('open')) clsToggle();
    window.nq2Open();
    var s = document.getElementById('nq2-lesson'), hit = -1;
    for (var i = 0; i < s.options.length; i++) if (s.options[i].text.replace(/（\d+ 題）$/, '') === k) hit = i;
    if (hit < 0) { alert('註釋小考找不到〈' + k + '〉。'); return; }
    s.selectedIndex = hit; if (typeof s.onchange === 'function') s.onchange({ target: s });
    /* v102：依這筆的選題／必考／不考決定題目，再到小考畫面逐題點選 */
    var its = quizItems(e.lessons[0]), q = e.quiz, pick = q.pick || [], must = q.must || [], ex = q.ex || [], want = {};
    if (pick.length) pick.concat(must).forEach(function (x) { want[x] = 1; });
    else {
      must.forEach(function (x) { want[x] = 1; });
      var pool = its.filter(function (it) { var kk = qKey(it); return it[0] >= q.a && it[0] <= q.b && ex.indexOf(kk) < 0 && !want[kk]; });
      for (var j = pool.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), tt = pool[j]; pool[j] = pool[r]; pool[r] = tt; }
      pool.slice(0, Math.max(0, q.n - must.length)).forEach(function (it) { want[qKey(it)] = 1; });
    }
    document.getElementById('nq2-ra').value = q.a;
    document.getElementById('nq2-rb').value = q.b;
    document.getElementById('nq2-rn').value = pick.length ? pick.length + must.length : q.n;
    document.getElementById('nq2-mPick').click();
    document.getElementById('nq2-bClear').click();
    its.forEach(function (it, i) {
      var c = document.querySelector('#nq2-grid .chip[data-i="' + i + '"]'); if (!c) return;
      if (!!want[qKey(it)] !== c.classList.contains('on')) c.click();
    });
    if (typeof window.nq2SetVOverlay === 'function') window.nq2SetVOverlay(q.vm || null);
    if (typeof window.nq2SetCut === 'function') window.nq2SetCut(q.cut || null);   /* V298：只考畫線那段 */   /* V143：這一筆指定的小字詞 */
    pend = [e.cls]; hookDlg();
    if (typeof window.nq2T13Bonus === 'function') window.nq2T13Bonus(q.t13b ? q.t13b.n : 0, q.t13b ? q.t13b.pts : null);   /* V214：聯合小考 */
    document.getElementById('nq2-bGo').click();   /* V213（老師 11/5）：抽完直接出考卷，不先讓學生看到抽到哪幾題 */
  }
  /* V213：十三經小考——開註釋小考 → 選〈論語選〉→ 切到十三經小考 → 帶入格數 → 抽（184 的「抽！」會直接出考卷） */
  function t13Quiz(e) {
    var k = QK[T13L];
    if (typeof window.nq2Open !== 'function') { alert('找不到註釋小考。'); return; }
    close();
    var p = document.getElementById('cls-panel'); if (p && p.classList.contains('open')) clsToggle();
    window.nq2Open();
    var s = document.getElementById('nq2-lesson'), hit = -1;
    for (var i = 0; i < s.options.length; i++) if (s.options[i].text.replace(/（\d+ 題）$/, '') === k) hit = i;
    if (hit < 0) { alert('註釋小考找不到〈' + k + '〉。'); return; }
    s.selectedIndex = hit; s.dispatchEvent(new Event('change'));
    var tb = document.getElementById('nq2-t13btn'); if (!tb) { alert('找不到「十三經小考」按鈕。'); return; }
    if (!tb.classList.contains('on')) tb.click();
    var ni = document.getElementById('nq2-t13n'); if (ni && e.quiz.n) ni.value = e.quiz.n;
    pend = [e.cls]; hookDlg();
    var go = document.querySelector('#nq2-t13 [data-t="draw"]'); if (go) go.click();
  }
  /* 從日曆開的小考：「記錄本次小考」視窗自動勾好該班 */
  var pend = null;
  function hookDlg() {
    var d = document.getElementById('nq2-v60dlg'); if (!d || d.__v100) return; d.__v100 = 1;
    new MutationObserver(function () {
      if (!d.classList.contains('show') || !pend) return;
      d.querySelectorAll('.v60-cls input').forEach(function (x) {
        if (pend.indexOf(x.value) >= 0 && !x.checked) { x.checked = true; x.dispatchEvent(new Event('change', { bubbles: true })); }
      });
    }).observe(d, { attributes: true, attributeFilter: ['class'] });
    var nq = document.getElementById('nq2');
    if (nq) new MutationObserver(function () { if (!nq.classList.contains('open')) pend = null; }).observe(nq, { attributes: true, attributeFilter: ['class'] });
  }
  /* 「記錄本次小考」（v60，nq-records-v1）同一天、同課、有勾該班 → 日曆該筆自動完成 */
  function reconcile() {
    var recs = get('nq-records-v1', []); if (!Array.isArray(recs) || !recs.length) return;
    var a = list(), ch = false;
    a.forEach(function (e) {
      if ((e.item !== '註釋小考' && e.item !== '十三經小考') || e.done) return;
      var k = QK[(e.lessons || [])[0]]; if (!k) return;
      recs.forEach(function (r) {
        if (e.done || !r || r.lesson !== k || (r.classes || []).indexOf(e.cls) < 0 || !r.createdAt) return;
        if ((r.kind === 't13') !== (e.item === '十三經小考')) return;   /* V213：十三經小考與註釋小考各算各的 */
        if (ymd(new Date(r.createdAt)) === e.date) { e.done = e.date; ch = true; }
      });
    });
    if (ch) put(K.data, a);
  }
  function syncAdd() { var b = document.querySelector('#v98-cal .v98-add'); if (b) b.disabled = !valid(); }

  function add() {
    if (!valid()) return;
    var a = list();
    form.cls.forEach(function (c) {
      var q = form.item === '註釋小考', t13 = form.item === '十三經小考';
      if (form.item === '補考') {   /* V322：學生端只看得到 item／kind／note，所以時間、範圍都寫進 note */
        var tm = form.t1 + (form.t2 ? '～' + form.t2 : ''), L = form.les.length ? '範圍 ' + lesText(form.les, sel) : '';
        a.push({ id: uid(), date: sel, cls: c, kind: '考試', item: '補考', lessons: form.les.slice(), note: [tm, L, form.note.trim()].filter(Boolean).join('・'), time: { a: form.t1, b: form.t2 } }); return; }
      if (t13) { a.push({ id: uid(), date: sel, cls: c, kind: '考試', item: form.item, lessons: [T13L], note: form.note.trim(), quiz: { t13: 1, n: +form.qn } }); return; }   /* V213 */
      a.push({ id: uid(), date: sel, cls: c, kind: q ? '考試' : (/檢討$/.test(form.item) ? '檢討' : form.kind), item: form.item, lessons: form.les.slice(), note: form.note.trim(),
        quiz: q ? { a: +form.qa, b: +form.qb, n: +form.qn, pick: qKeys('pick'), must: qKeys('must'), ex: qKeys('ex'), vm: Object.keys(form.qvm).length ? JSON.parse(JSON.stringify(form.qvm)) : undefined,
          cut: Object.keys(form.qcut).length ? JSON.parse(JSON.stringify(form.qcut)) : undefined,   /* V298 */
          t13b: form.les[0] === T13L && +form.qt > 0 ? { n: Math.min(13, +form.qt), pts: Math.max(0, +form.qtp || 0) } : undefined } : undefined });   /* V214：聯合小考加考十三經 */
    });
    put(K.data, a);
    form.note = ''; form.les = []; form.qs = {}; form.qvm = {}; form.qcut = {}; form.qv = -1; form.qmode = 'pick';   /* V216：十三經格數（qt）不清掉，一班一班加時每筆都帶得到 */
    render();
  }
  function del(id) {
    var a = list(), e = a.filter(function (x) { return x.id === id; })[0]; if (!e) return;
    if (!confirm('刪除「' + md(e.date) + ' ' + e.cls + '・' + label(e) + '」？')) return;
    put(K.data, a.filter(function (x) { return x.id !== id; }));
    render();
  }

  function shown(e) { return !fCls || e.cls === fCls; }
  function byDay() {
    var m = {}, order = classes();
    list().forEach(function (e) { if (shown(e)) (m[e.date] = m[e.date] || []).push(e); });
    Object.keys(m).forEach(function (k) { m[k].sort(function (a, b) { return order.indexOf(a.cls) - order.indexOf(b.cls) || (a.kind < b.kind ? -1 : 1); }); });
    return m;
  }
  function tag(c) { return '<span class="v98-tg" style="background:' + ccol(c) + '">' + esc(c) + '</span>'; }

  function render() {
    try { reconcile(); } catch (e) {}
    var m = ensure(), box = m.querySelector('.v98-box');
    m.classList.toggle('v319-pm', mode === 'p');   /* V319 */
    m.classList.toggle('v320-sm', mode === 's');   /* V320 */
    var y = view.getFullYear(), mo = view.getMonth(), today = ymd(new Date()), days = byDay();
    var h = '<div class="v98-top"><button type="button" data-v98="m|-1">◀</button><h3>' + y + ' 年 ' + (mo + 1) + ' 月</h3>' +
      '<button type="button" data-v98="m|1">▶</button><button type="button" data-v98="t">今天</button>' +
      '<span class="v98-sp"></span><span class="v319-mode"><button type="button" data-v98="mode|p"' + (mode === 'p' ? ' class="on"' : '') + '>進度模式</button><button type="button" data-v98="mode|e"' + (mode === 'e' ? ' class="on"' : '') + '>考試模式</button><button type="button" data-v98="mode|s"' + (mode === 's' ? ' class="on"' : '') + '>代課模式</button></span>' +
      '<span class="v98-sp"></span><button type="button" data-v98="x">✕ 關閉</button></div>';
    h += '<div class="v98-cls"><button type="button" data-v98="f|"' + (fCls ? '' : ' class="on"') + '>四班全部</button>' +
      classes().map(function (c) { return '<button type="button" data-v98="f|' + esc(c) + '"' + (fCls === c ? ' class="on"' : '') + '><i style="background:' + ccol(c) + '"></i>' + esc(c) + '</button>'; }).join('') +
      '<span class="v98-lg">● 小圓點＝當天有國文課的班</span></div>';
    h += '<div class="v98-main"><div class="v98-grid">' + WD.map(function (w) { return '<div class="v98-wh">' + w + '</div>'; }).join('');
    var first = new Date(y, mo, 1), start = new Date(y, mo, 1 - first.getDay());
    var weeks = Math.ceil((first.getDay() + new Date(y, mo + 1, 0).getDate()) / 7);
    for (var i = 0; i < weeks * 7; i++) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), ds = ymd(d), wd = d.getDay();
      var cl = 'v98-d' + (d.getMonth() !== mo ? ' out' : '') + (wd === 0 || wd === 6 ? ' we' : '') + (ds === today ? ' today' : '') + (ds === sel ? ' sel' : '');
      var mt = meets(ds), dots = classes().filter(function (c) { return mt[c] && (!fCls || c === fCls); })
        .map(function (c) { return '<i class="v98-dot" title="' + esc(c) + ' 有課" style="background:' + ccol(c) + '"></i>'; }).join('');
      h += '<div class="' + cl + '" data-v98="d|' + ds + '"><div class="v98-dn"><b>' + d.getDate() + '</b><span class="v98-dots">' + dots + '</span></div>' +
        (days[ds] || []).map(function (e) {
          return '<div class="v98-pill ' + (e.kind === '考試' ? 'ex' : 'hw') + (e.item === '註釋小考' || e.item === '十三經小考' ? ' qz' : /檢討$/.test(e.item) ? ' rvw' : '') + '" data-cid="' + e.id + '" style="border-left-color:' + ccol(e.cls) + '" title="' + esc(e.cls + '・' + label(e)) + '">' +
            (fCls ? '' : esc(e.cls.replace('一', '')) + ' ') + esc(label(e)) + '</div>';
        }).join('') + '</div>';
    }
    h += '</div><div class="v98-side">' + (mode === 'p' ? '<div class="v98-ed v319-ped"></div>' : mode === 's' ? '<div class="v98-ed v320-sed"></div>' : editor() + upcoming()) + '</div></div>';   /* V319：進度模式右邊由 138 填 */
    box.innerHTML = h;
    syncAdd();
  }

  function editor() {
    if (!sel) return '<div class="v98-ed"><h4>新增安排</h4><div class="v98-empty">先在左邊點一個日期。</div></div>';
    var mt = meets(sel), cs = classes();
    var h = '<div class="v98-ed"><h4>' + md(sel) + '（' + wdName(sel) + '）新增安排</h4>';
    h += '<div class="v98-row"><span>班級（可複選；● 當天有課）</span>' + cs.map(function (c) {
      return '<button type="button" data-v98="fc|' + esc(c) + '"' + (form.cls.indexOf(c) >= 0 ? ' class="on"' : '') + '>' +
        (mt[c] ? '<i class="v98-dot" style="background:' + ccol(c) + ';margin-right:3px"></i>' : '') + esc(c) + '</button>';
    }).join('') + '<button type="button" data-v98="fca">' + (form.cls.length === cs.length ? '全不選' : '四班') + '</button></div>';
    if (form.item !== '註釋小考' && form.item !== '十三經小考' && form.item !== '補考' && !/檢討$/.test(form.item)) h += '<div class="v98-row"><span>類型</span>' + KINDS.map(function (k) { return '<button type="button" data-v98="fk|' + k + '"' + (form.kind === k ? ' class="on"' : '') + '>' + k + '</button>'; }).join('') + '</div>';
    h += '<div class="v98-row"><span>項目</span>' + ITEMS.map(function (k) { return '<button type="button" data-v98="fi|' + k + '"' + (form.item === k ? ' class="on"' : '') + '>' + disp(k) + '</button>'; }).join('') + '</div>';
    if (form.item === '十三經小考') h += '<div class="v98-row v100-q"><span>' + RSEM.lab(T13L, sel) + ' 論語選・十三經小考（13 部隨機抽，「不抽」設定沿用註釋小考裡的）</span>' +
      '抽 <input type="number" id="v98-qn" min="1" max="13" value="' + esc(form.qn) + '"> 格</div>';   /* V213 */
    else {
    if (form.item === '補考') h += '<div class="v98-row v322-tm"><span>補考時間（學生看得到）</span><input type="time" id="v98-t1" value="' + esc(form.t1) + '"> ～ <input type="time" id="v98-t2" value="' + esc(form.t2) + '"></div>';   /* V322 */
    h += '<div class="v98-row"><span>第幾課' + (form.item === '註釋小考' ? '（單選）' : form.item === '補考' ? '（補考範圍，可不選）' : '（可複選）') + '</span>';
    if (RSEM.books(sel).length > 1) h += RSEM.books(sel).map(function (b) { return '<button type="button" data-v98="fb|' + b + '"' + (curBk() === b ? ' class="on"' : '') + '>' + RSEM.bookName(b) + '</button>'; }).join('') + '<i class="v365-br"></i>';   /* V365 */
    RSEM.nums(curBk()).forEach(function (n) { h += '<button type="button" class="v98-l' + (form.les.indexOf(n) >= 0 ? ' on' : '') + '" data-v98="fl|' + n + '">L' + RSEM.no(n) + '<small>' + esc(LESSONS[n]) + '</small></button>'; });
    h += '</div>';
    }
    if (form.item === '註釋小考') h += quizRow();
    h += '<div class="v98-row"><input type="text" id="v98-note" value="' + esc(form.note) + '" placeholder="' + (form.item === '其他' ? '內容（必填，例：第一次段考）' : form.item === '補考' ? '備註（可不填，例：地點 國文科辦公室、帶 2B 鉛筆）' : '備註（可不填）') + '"></div>';
    h += '<button type="button" class="v98-add" data-v98="add">＋ 加入</button>';
    var items = list().filter(function (e) { return e.date === sel; }).sort(function (a, b) { return cs.indexOf(a.cls) - cs.indexOf(b.cls); });
    h += '<div class="v98-has">' + (items.length ? items.map(function (e) {
      return '<div class="v98-it">' + tag(e.cls) + '<span class="v98-tx" title="' + esc(lesLong(e.lessons, e.date)) + '">' + esc(label(e)) + '</span>' + qBtn(e) + '<button type="button" data-v98="del|' + e.id + '" title="刪除">✕</button></div>';
    }).join('') : '<div class="v98-hint">這天還沒有安排。</div>') + '</div></div>';
    return h;
  }

  function upcoming() {
    var t = ymd(new Date()), end = ymd(new Date(Date.now() + 21 * 864e5)), days = byDay();
    var ks = Object.keys(days).filter(function (k) { return k >= t && k <= end; }).sort();
    return '<div class="v98-up"><h4>接下來三週</h4>' + (ks.length ? ks.map(function (k) {
      return '<div class="v98-ud" data-v98="d|' + k + '">' + md(k) + '（' + wdName(k) + '）' + (k === t ? ' 今天' : '') + '</div>' +
        days[k].map(function (e) { return '<div class="v98-it">' + tag(e.cls) + '<span class="v98-tx">' + esc(label(e)) + '</span>' + qBtn(e) + '<button type="button" data-v98="del|' + e.id + '" title="刪除">✕</button></div>'; }).join('');
    }).join('') : '<div class="v98-empty">三週內沒有安排。</div>') + '</div>';
  }

  function open() {
    var n = new Date();
    if (!view) view = new Date(n.getFullYear(), n.getMonth(), 1);
    if (mode !== 'e' && !sel) sel = ymd(n);   /* V319／V320 */
    ensure().classList.add('open');
    render();
  }
  function close() { var m = document.getElementById('v98-cal'); if (m) m.classList.remove('open'); }

  /* 「班級進度」面板頂端加入口按鈕 */
  function addBtn() {
    var p = document.getElementById('cls-panel'); if (!p || document.getElementById('v98-open')) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'v98-open'; b.textContent = '📅 進度／考試日曆';
    b.onclick = open;
    var head = p.querySelector('.cls-head');
    p.insertBefore(b, head ? head.nextSibling : p.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBtn); else addBtn();

  /* 備份：匯出附帶 __v98cal；匯入時只補本機沒有的項目（依 id），不覆蓋 */
  var _v98load = clsLoad;
  clsLoad = function () { var d = _v98load.apply(this, arguments); if (exporting) d.__v98cal = list(); return d; };
  var _v98exp = clsExport;
  clsExport = function () { exporting = true; try { return _v98exp.apply(this, arguments); } finally { exporting = false; } };
  var _v98save = clsSave;
  clsSave = function (d) {
    if (d && d.__v98cal) {
      var cur = list(), have = {}; cur.forEach(function (e) { have[e.id] = 1; });
      (Array.isArray(d.__v98cal) ? d.__v98cal : []).forEach(function (e) { if (e && e.id && !have[e.id]) cur.push(e); });
      put(K.data, cur); delete d.__v98cal;
    }
    return _v98save.apply(this, arguments);
  };

  /* V135：教學進度表「轉考試／作業」用：加入整理好的日曆項目（{date,cls,kind,item,lessons,note}），回傳加入後的項目；remove 依 id 刪（不問） */
  function addEntries(es) {
    var a = list(), out = (es || []).map(function (e) {
      var o = { id: uid(), date: e.date, cls: e.cls, kind: e.kind, item: e.item, lessons: (e.lessons || []).slice(), note: e.note || '' };
      a.push(o); return o;
    });
    if (out.length) put(K.data, a);
    return out;
  }
  function removeEntries(ids) {
    var kill = {}; (ids || []).forEach(function (i) { kill[i] = 1; });
    var a = list(), b = a.filter(function (x) { return !kill[x.id]; });
    if (b.length !== a.length) put(K.data, b);
    return a.length - b.length;
  }
  window.V98CAL = { mode: function () { return mode; }, open: open, close: close, data: list, addEntries: addEntries, removeEntries: removeEntries };
})();

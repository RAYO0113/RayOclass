(function () {
  /* V276（老師 12/1「畫卷或長卷加入更多錨點，不管是課堂紀錄或手機講稿，我都需要更精準的紀錄與跟隨」）
     一、手機講稿：位置代號後面接「錨點」
       ・長卷：yf:<頁>#<第幾步>@<固定錨點>（錨點由 yf/ 的 v276-yf-anchor-js 給，例 空①、列樂府、題1；頁面加減段落也不會錯位）。
         下一步（⟫ 後面）也接 @錨點，放不下就不接。
       ・畫卷：hj:<課>:<步驟>@<子錨點>（hj/ 的 v276-hj-sub-js：老師點開哪一條旁批／講義空格／回答，例 3-1.nt2、hb②、ans）。
         換步就清掉子錨點。
     二、課堂紀錄（078 V82）：在畫卷、長卷裡也記到「哪一步」
       ・078 的 pagePos() 會問 window.V82_EXT(p, 投影片)：畫卷開著 → p.sub = {t:'hj', l, id}、p.lbl＝「畫卷 第4段第2句」；
         長卷頁 → p.sub = {t:'yf', key, step, a}、p.lbl＝「長卷 作者・空①」。sid、seg 不變（還原時先回到同一張投影片）。
       ・畫卷／長卷每走一步就記一次（V82.recordHere，0.4 秒內合併）。
       ・「繼續上課」：078 restore() 回到那張投影片後呼叫 window.V82_SUBGO(pos) → 畫卷：直接開在那一步；長卷：跳到那一頁、打開到那一步。
     ⚠ 同名陷阱（AGENTS §10.3）：window.V217TN_EXT 依序被 196 → 197 → 200 → 本檔包住；實際生效的是本檔這一支（它先叫 200）。
       V82_EXT、V82_SUBGO 是新名字，只有本檔定義。 */
  var YF = null, HJ = null, HJSUB = null, hjSrc = null, recT = 0;
  function shownIn(sel, src) {
    var fs = document.querySelectorAll(sel);
    for (var i = 0; i < fs.length; i++) if (fs[i].contentWindow === src && fs[i].style.display !== 'none' && fs[i].getClientRects().length > 0) return fs[i];
    return null;
  }
  function clean(s, n) { return String(s == null ? '' : s).replace(/[#@~⟫⟪|]/g, '').slice(0, n || 30); }
  function rec() { clearTimeout(recT); recT = setTimeout(function () { try { if (window.V82 && window.V82.recordHere) window.V82.recordHere(); } catch (e) {} }, 400); }

  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || typeof d !== 'object') return;
    if (d.yfStep && shownIn('iframe.wk-yf-frame', e.source)) {
      var y = d.yfStep, nx = y.nx || null;
      YF = { key: String(y.key || ''), step: isNaN(+y.step) ? -1 : +y.step, h: String(y.h || ''), a: clean(y.a), nxa: nx ? clean(nx.a) : '' };
      rec();
    }
    if (d.hjStep && shownIn('iframe.wk-hj-frame', e.source)) {
      var id = String(d.hjStep.id || '').replace(/[^\w\/-]/g, '');
      if (!HJ || HJ.id !== id || hjSrc !== e.source) HJSUB = null;   /* 換步、或關掉重開畫卷 → 子錨點清掉 */
      HJ = { l: String(d.hjStep.l || '').replace(/[^\w-]/g, ''), id: id }; hjSrc = e.source;
      rec();
    }
    if (d.hjSub && shownIn('iframe.wk-hj-frame', e.source)) {
      var s = d.hjSub;
      if (HJ && String(s.id || '') === HJ.id) {
        HJSUB = clean(s.sub);
        if (window.V217TN && window.V217TN.now) window.V217TN.now();
        rec();
      }
    }
  });

  /* ── 一、手機講稿 ── */
  var prev = window.V217TN_EXT;
  window.V217TN_EXT = function (s) {
    var r = prev ? prev(s) : null;
    if (!r || !r.id) return r;
    var id = String(r.id), h = String(r.h || '');
    if (/^yf:/.test(id) && YF && YF.a && id.indexOf('@') < 0 && id.indexOf('變形記·') < 0) id = (id + '@' + YF.a).slice(0, 80);
    else if (/^hj:/.test(id) && HJ && HJSUB && id === 'hj:' + HJ.l + ':' + HJ.id) id = (id + '@' + HJSUB).slice(0, 80);
    /* 長卷下一步（200 接在 h 的 ⟫ 後面）也接錨點：⟫yf:頁#步⟪頁名 → ⟫yf:頁#步@錨點⟪頁名；超過 79 字就不接 */
    if (YF && YF.nxa && /⟫yf:[^⟪]*#\d+/.test(h)) {
      var h2 = h.replace(/(⟫yf:[^⟪@]*#\d+)/, '$1@' + YF.nxa);
      if (h2.length <= 79) h = h2;
    }
    return { id: id, h: h };
  };

  /* ── 二、課堂紀錄 ── */
  function shownFrame(sel) {
    var fs = document.querySelectorAll(sel);
    for (var i = 0; i < fs.length; i++) if (fs[i].style.display !== 'none' && fs[i].getClientRects().length > 0) return fs[i];
    return null;
  }
  var NUM = '一二三四五六七八九十';
  function cn(n) { n = +n + 1; return n <= 10 ? NUM[n - 1] : String(n); }
  function hjLabel(id) {
    var m;
    if (id === 'lead') return '卷首';
    if (id === 'all') return '全卷';
    if ((m = /^pan-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段 看畫';
    if ((m = /^pian-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段 段旨';
    if ((m = /^hb-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段 講義空格';
    if ((m = /^ask-(\d+|lead|end)-(\d+)(\/a)?$/.exec(id))) return (m[1] === 'lead' ? '卷首' : m[1] === 'end' ? '卷末' : '第' + cn(m[1]) + '段') + ' 提問' + (+m[2] + 1) + (m[3] ? ' 回答' : '');
    if ((m = /^ext-(\d+)-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段 補充' + (+m[2] + 1);
    if ((m = /^(\d+)-(\d+)/.exec(id))) return '第' + cn(m[1]) + '段第' + (+m[2] + 1) + '句';
    return id;
  }
  window.V82_EXT = function (p, s) {
    if (!p) return p;
    if (HJ && hjSrc && shownIn('iframe.wk-hj-frame', hjSrc)) {
      p.sub = { t: 'hj', l: HJ.l, id: HJ.id };
      p.lbl = '畫卷 ' + hjLabel(HJ.id);
      return p;
    }
    if (s && s.type === 'yf' && YF && shownFrame('iframe.wk-yf-frame') && !/^變形記·/.test(YF.key)) {
      p.sub = { t: 'yf', key: YF.key, step: YF.step, a: YF.a };
      p.lbl = '長卷 ' + YF.key + (YF.a ? '・' + YF.a : '');
      return p;
    }
    return p;
  };
  window.V82_SUBGO = function (pos) {
    var sb = pos && pos.sub; if (!sb) return;
    if (sb.t === 'hj') {
      if (typeof window.hjOpen !== 'function' || (window.hjGo && window.hjGo(sb.id))) return;   /* V351：畫卷已經開著（嵌在頁面裡）→ 直接跳到那一步 */
      window.__hjWant = sb.id;   /* 198 的 hjOpen 會用它當開場那一步（用完清掉） */
      window.hjOpen();
      return;
    }
    if (sb.t === 'yf') {
      var n = 0;
      (function tryGo() {
        var f = shownFrame('iframe.wk-yf-frame');
        if (f && f.contentWindow) f.contentWindow.postMessage({ yfCmd: 'goto', key: sb.key, a: sb.a || '', step: sb.step }, '*');
        if (++n < 12 && !(YF && YF.key === sb.key && (!sb.a || YF.a === sb.a))) setTimeout(tryGo, 400);
      })();
    }
  };
})();

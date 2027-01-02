(function () {
  /* V260（老師 11/18：「課文頁加按鈕」）課文畫卷的入口。
     有畫卷的課（HJ_LESSONS），課文頁上方的按鈕列（.tp-btns，注釋／段旨／段析／翻譯那一排）多一顆「畫卷 ▸」；
     點了蓋滿整個畫面開 hj/index.html?l=<課代號>，直接跳到這一段的「看畫」那一步。畫卷裡「✕ 回課文」（送 lbClose）關掉，回到原本那一頁。
     iframe 的 class 是 wk-hj-frame：197 認這個 class 把畫卷位置送給手機講稿；關掉就移除，197 自動退回長卷／課文的同步。
     一般畫面、投影都能開：投影時蓋在投影層上面（z-index 最高），網站的畫筆、換頁列在畫卷底下，畫卷自己有上一步／下一步。 */
  var HJ_LESSONS = { '樂府詩選—長干行': 'changgan', '桃花源記': 'taohua', '岳陽樓記': 'yueyang',
    '師說': 'shishuo', '世說新語選': 'xinyu', '種樹郭橐駝傳': 'guotuotuo', '郁離子選': 'yulizi', '燭之武退秦師': 'zhuzhiwu', '夢溪筆談選': 'mengxi', '赤壁賦': 'chibi', '蘭亭集序': 'lanting', '庖丁解牛': 'paoding',
    '紅樓夢': 'honglou', '臺煤減稅片': 'taimei', '清代臺灣鐵路': 'tielu', '天工開物': 'tiangong', '出師表': 'chushi', '鴻門宴': 'hongmen', '醉翁亭記': 'zuiweng', '始得西山宴遊記': 'xishan', '勞山道士': 'laoshan', '漁父': 'yufu', '大同與小康': 'datong', '晚由六橋待月記': 'liuqiao', '詩經': 'shijing', '論語選—子路曾皙冉有公西華侍坐': 'shizuo', '論孟選': 'lunmeng', '樂府詩選—飲馬長城窟行': 'yinma', '論語選讀': 'lunyu', '范進中舉': 'fanjin' };   /* V352：老師 12/24 要；桃花源記：老師 11/19 說上線 */
  var BOX = 'hj-anim';
  var TOP_FIRST = { changgan: 1, taohua: 1, yueyang: 1, shishuo: 1, xinyu: 1, guotuotuo: 1, yulizi: 1, zhuzhiwu: 1, mengxi: 1, chibi: 1, lanting: 1, paoding: 1,
    honglou: 1, taimei: 1, tielu: 1, tiangong: 1, chushi: 1, hongmen: 1, zuiweng: 1, xishan: 1, laoshan: 1, yufu: 1, datong: 1, liuqiao: 1, shijing: 1, shizuo: 1, lunmeng: 1, yinma: 1, lunyu: 1, fanjin: 1 };   /* 第一段課文開畫卷時從卷首開始的課（V281） */

  /* V350（老師 12/23：「文言文都改成長卷模式，不用另外做兩份，直接把原本的 PPT 改成畫卷」）：
     DIRECT 裡的課，走到課文那幾頁就直接開畫卷，不停在點浮框的課文頁。關掉畫卷＝離開課文：走完全卷的回到課文後面那一頁（沒有就回課文前一頁），其他回課文前一頁。
     課文頁資料（textPages）照舊是正本，手機講稿、進度都靠它，不刪。其他課有了畫卷、老師說好再加進來。 */
  var DIRECT = { '岳陽樓記': 1, '種樹郭橐駝傳': 1, '郁離子選': 1, '燭之武退秦師': 1, '夢溪筆談選': 1, '赤壁賦': 1, '蘭亭集序': 1, '庖丁解牛': 1,
    '紅樓夢': 1, '臺煤減稅片': 1, '清代臺灣鐵路': 1, '天工開物': 1, '出師表': 1, '鴻門宴': 1, '醉翁亭記': 1, '始得西山宴遊記': 1, '勞山道士': 1, '漁父': 1, '大同與小康': 1, '晚由六橋待月記': 1, '詩經': 1, '論孟選': 1, '樂府詩選—飲馬長城窟行': 1, '論語選讀': 1, '范進中舉': 1 }, lastId = '';
  function direct() { return !!(DIRECT[wkKey] && HJ_LESSONS[wkKey] && segOf() >= 0); }
  function leaveText() {
    var a = -1, z = -1; wkSlides.forEach(function (s, i) { if (s.type === 'textpage') { if (a < 0) a = i; z = i; } });
    var done = /^(all|ask-end)/.test(lastId), to = done && z + 1 < wkSlides.length ? z + 1 : a - 1;
    if (to >= 0) wkGoto(to);
  }

  /* V351（老師 12/24：「畫卷能不能不要預設全螢幕」）：平常嵌在課文區（左邊課文清單、上方籤頁都在），按「⛶ 放大」才蓋滿視窗；投影全螢幕、手機窄畫面照舊蓋滿。
     iframe 一搬家就會重新載入，所以框一直掛在 body：嵌入＝用 absolute 對齊課文區，放大＝改成 fixed，不重載。
     嵌入時畫卷走到哪一段，網站的頁碼、籤頁跟著（sync）；點網站籤頁、◀▶ 換段，畫卷跟著跳。 */
  var want0 = '', emb = false, sync = false, live = false, boxKey = '', boxSeg = -1;
  function boxEl() { return document.getElementById(BOX); }
  function area() { return document.getElementById('wk-slide-area'); }
  function canEmbed() { return !wkProjMode && innerWidth >= 760 && !!area(); }
  function place() {
    var b = boxEl(), a = area(); if (!b || !emb || !a) return;
    var r = a.getBoundingClientRect();
    if (!r.width) { b.style.visibility = 'hidden'; return; }
    var h = Math.max(480, innerHeight - (r.top + scrollY) - 14);
    a.style.height = h + 'px'; r = a.getBoundingClientRect();
    b.style.cssText = 'position:absolute;z-index:5;overflow:hidden;border-radius:6px;background:#F4F0E7;left:' + (r.left + scrollX) + 'px;top:' + (r.top + scrollY) + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
  }
  function setEmb(on) {
    var b = boxEl(), a = area(); if (!b) return; emb = on;
    if (a) { a.classList.toggle('hj-on', on); if (!on) a.style.height = ''; }
    if (on) { spotOff(); unwatch(); qpMove(document.body); place(); }
    else { b.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#F4F0E7'; qpMove(b); watch(b); }
    toHj({ hjCmd: 'embed', on: on, tog: !wkProjMode && innerWidth >= 760, back: wkProjMode || innerWidth < 760 || !DIRECT[boxKey] });
    if (!on) sendTabs();   /* 要在 embed 之後送：籤頁先顯示出來才量得到寬度 */
  }
  function segPages() { var o = []; wkSlides.forEach(function (s, i) { if (s.type === 'textpage') o.push(i); }); return o; }
  function follow(id) {   /* 畫卷走到別段 → 網站頁碼、籤頁跟上 */
    var P = segPages(), m = /^(?:[a-z]+-)?(\d+)/.exec(id), n = m ? +m[1] : /^(all|ask-end)/.test(id) ? P.length - 1 : 0;
    if (P[n] == null) return; boxSeg = n; if (P[n] === wkIdx) return;
    sync = true; try { wkIdx = P[n]; wkRenderCurrent(); } finally { sync = false; }
  }
  window.hjGo = function (id) { if (!boxEl()) return false; toHj({ hjCmd: 'go', id: id }); return true; };
  function spotOff() { if (window.spotToggle) window.spotToggle(false); var dp = document.getElementById('display-panel'); if (dp) dp.classList.toggle('open', false); }
  addEventListener('resize', function () { if (!boxEl()) return; if (emb && !canEmbed()) setEmb(false); else place(); });
  if (window.ResizeObserver && area()) new ResizeObserver(function () { place(); }).observe(area().parentNode);

  function segOf() {   /* 現在是這一課的第幾段課文（0 起算）；不是課文頁回 -1 */
    if (!wkSlides || !wkSlides[wkIdx] || wkSlides[wkIdx].type !== 'textpage') return -1;
    var n = 0;
    for (var i = 0; i < wkIdx; i++) if (wkSlides[i].type === 'textpage') n++;
    return n;
  }
  /* 12/9（老師：「畫卷不能快速加分 好麻煩」）：畫卷蓋在最上層，⭐ 加分盤被壓在底下 → 開畫卷時把 ⭐ 和小盤搬進畫卷這一層，關掉再搬回 body
     老師同天再說「右邊籤頁也要留／班級進度那個」→ 班級進度籤頁（cls-tab）和拉出的面板（cls-panel）一起搬
     面板裡的「常用工具」（成績、日曆…）開的視窗也會被畫卷蓋住 → 畫卷開著時，body 新加的或剛變成顯示的視窗都搬進畫卷層；關掉畫卷全部搬回 body */
  /* V350（老師 12/23：「畫卷 聚光燈跟籤頁的功能都會少」）：聚光燈（火炬圓鈕）、右側「顯示設定」一起搬進畫卷；
     課文上方那排籤頁（封面、作者、背景…）送進畫卷上方的段落列，點了關畫卷、到那一頁。顯示設定的字級、日夜會連動畫卷 */
  function frameWin() { var f = document.querySelector('#' + BOX + ' iframe'); return f && f.contentWindow; }
  function toHj(m) { var w = frameWin(); if (w) w.postMessage(m, '*'); }
  function dark() { return document.body.classList.contains('dark-mode'); }
  function sendTabs() {
    var last = -1; wkSlides.forEach(function (s, i) { if (s.type === 'textpage') last = i; });
    toHj({ hjTabs: wkBuildSections(wkSlides).filter(function (x) { return wkSlides[x.idx] && wkSlides[x.idx].type !== 'textpage'; })
      .map(function (x) { return { label: x.label, idx: x.idx, after: x.idx > last }; }) });
    toHj({ hjCmd: 'night', on: dark() });
  }
  function spotKeys(f) {   /* 焦點在畫卷裡時，L 開關聚光燈、Esc 關聚光燈（跟課文頁一樣） */
    try {
      f.contentWindow.addEventListener('keydown', function (e) {
        var t = e.target, dot = document.getElementById('spot-dot');
        if (!window.spotToggle || (t && t.closest && t.closest('input,textarea,select,[contenteditable="true"]'))) return;
        if (e.key === 'Escape' && dot && dot.classList.contains('on')) { window.spotToggle(false); e.preventDefault(); e.stopImmediatePropagation(); }
        else if ((e.key === 'l' || e.key === 'L') && !e.ctrlKey && !e.metaKey && !e.altKey) { window.spotToggle(); e.preventDefault(); }
      }, true);
    } catch (er) {}
  }
  function baseNow() { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--base-size')) || 15; }
  var _sbs = window.setBaseSize;
  if (typeof _sbs === 'function') window.setBaseSize = setBaseSize = function () {
    var p = baseNow(), r = _sbs.apply(this, arguments), b = baseNow();
    if (b !== p) toHj({ hjCmd: 'fs', p: p, b: b });
    return r;
  };
  if (window.MutationObserver) {
    var wasDark = null;
    new MutationObserver(function () { if (dark() !== wasDark) { wasDark = dark(); toHj({ hjCmd: 'night', on: wasDark }); } }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  var moved = [], mo = null;
  function qpMove(to) { ['cls-panel', 'cls-tab', 'display-panel', 'display-tab', 'qp-pad', 'qp-fab', 'spot-layer', 'spot-dot'].forEach(function (id) { var el = document.getElementById(id); if (el && el.parentNode !== to) to.appendChild(el); }); }
  function liftIn(box, el) {
    if (!el || el.nodeType !== 1 || el === box || el.parentNode !== document.body || /^(SCRIPT|STYLE|LINK)$/.test(el.tagName)) return;
    var cs = getComputedStyle(el); if (cs.display === 'none' || (cs.position !== 'fixed' && cs.position !== 'absolute')) return;
    moved.push(el); box.appendChild(el);
  }
  function watch(box) {
    if (!window.MutationObserver || mo) return;   /* 只裝一個：漏掉的會把下一次開的畫卷搬走 */
    mo = new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(function (n) { liftIn(box, n); });
        else liftIn(box, m.target);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
  }
  function unwatch() {
    if (mo) { mo.disconnect(); mo = null; }
    moved.forEach(function (el) { if (el.parentNode && el.parentNode.id === BOX) document.body.appendChild(el); }); moved = [];
  }
  function close() { if (!emb) spotOff(); emb = false; live = false; var ar = area(); if (ar) { ar.classList.remove('hj-on'); ar.style.height = ''; } unwatch(); qpMove(document.body); var b = document.getElementById(BOX); if (b) b.remove(); window.focus();
    /* V268（老師 11/25「手機講稿有時候沒跟著平板」）：關掉畫卷後原本不會再送位置，手機一直停在畫卷最後一步 → 關掉就補送目前這一頁 */
    try { if (window.V217TN) window.V217TN.send(); } catch (e) {} }

  window.hjOpen = function () {
    var key = HJ_LESSONS[wkKey]; if (!key || document.getElementById(BOX)) return;
    var seg = segOf(), want = window.__hjWant || (seg > 0 || (seg === 0 && !TOP_FIRST[key]) ? seg + '-0' : null);   /* V359：整段課文上完才看圖，一段的開頭＝第一句 */   /* V276：「繼續上課」可指定開在哪一步（201） */
    /* V281（老師 12/3）：長干行第一段開畫卷＝開在卷首（題目「長干行」），不直接跳第一段；V282 桃花源記也比照 */
    window.__hjWant = null; boxKey = wkKey; boxSeg = seg; live = !want; want0 = want || '';
    var box = document.createElement('div');
    box.id = BOX;
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#F4F0E7';
    var f = document.createElement('iframe');
    f.className = 'wk-hj-frame'; f.title = '課文畫卷'; f.setAttribute('allow', 'fullscreen');
    f.style.cssText = 'width:100%;height:100%;border:0;display:block';
    f.src = 'hj/index.html?l=' + key + '&v=' + encodeURIComponent(window.APP_VERSION || '') + (want ? '&go=' + encodeURIComponent(want) : '');   /* 12/9：帶版號，上線後不讀到舊畫卷 */   /* V268：直接開在這一段的看畫，不再先送卷首再跳（手機會閃一下） */
    lastId = '';
    box.appendChild(f);
    (document.fullscreenElement || document.body).appendChild(box);
    setEmb(canEmbed());
    /* 畫卷第一次回報位置（剛載入＝卷首）時，跳到這一段的看畫 */
    function first(e) {
      if (e.source !== f.contentWindow || !e.data || !e.data.hjStep) return;
      window.removeEventListener('message', first);
      setEmb(emb); if (emb) toHj({ hjCmd: 'night', on: dark() }); spotKeys(f);
      if (want && e.data.hjStep.id !== want) f.contentWindow.postMessage({ hjCmd: 'go', id: want }, '*');
    }
    window.addEventListener('message', first);
    setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (er) {} }, 400);
  };
  window.addEventListener('message', function (e) {
    /* 11/25 老師：「畫卷的回課文失效」→ 不再要求訊息一定來自畫卷 iframe 本身（巢狀、iPad 上可能對不上）；畫卷開著、同網站送來的 lbClose 就關 */
    var b = document.getElementById(BOX);
    if (b && e.data && e.data.lbClose && (e.origin === location.origin || e.origin === 'null')) { var d = direct(); close(); if (d) leaveText(); }
    if (b && e.data && e.source === frameWin()) {
      if (typeof e.data.hjLeave === 'number') { close(); wkGoto(e.data.hjLeave); return; }
      if (typeof e.data.hjNight === 'boolean' && e.data.hjNight !== dark()) toggleDarkMode();
    }
    if (b && e.data && e.source === frameWin() && e.data.hjBig) setEmb(!emb);
    if (b && e.data && e.data.hjStep) {
      lastId = e.data.hjStep.id || '';
      if (!live && (/^(pan-)?\d/.test(lastId) || lastId === want0)) live = true;
      if (live && e.source === frameWin() && !wkProjMode) follow(lastId);
    }
  });

  /* 課文頁的按鈕列加「畫卷 ▸」（一般畫面、投影各自重畫，所以每次換頁都補） */
  var _render = wkRenderCurrent;
  wkRenderCurrent = function () {
    var r = _render.apply(this, arguments);
    try {
      if (!sync && boxEl() && !wkProjMode) {   /* V351：畫卷嵌在頁面裡時，換到別頁就收起來；換到別段就跳過去 */
        var sg = segOf();
        if (sg < 0 || wkKey !== boxKey) close();
        else if (sg !== boxSeg) { boxSeg = sg; window.hjGo(sg + '-0'); }
      }
      if (HJ_LESSONS[wkKey] && segOf() >= 0) {
        document.querySelectorAll('#wk-slide-area .tp-btns, #wkfs-body .tp-btns').forEach(function (row) {
          if (row.querySelector('.tp-b-hj')) return;
          var b = document.createElement('button');
          b.className = 'tp-b tp-b-hj'; b.type = 'button'; b.textContent = '畫卷 ▸';
          b.onclick = function (ev) { ev.stopPropagation(); window.hjOpen(); };
          row.appendChild(b);
        });
      }
      if (direct() && canEmbed()) area().classList.add('hj-on'); else if (!boxEl() && area()) area().classList.remove('hj-on');
      place();
      if (direct() && !document.getElementById(BOX)) setTimeout(function () { if (direct()) window.hjOpen(); }, 350);   /* 晚一點開：讓「繼續上課」（201）、手機遙控（219）先指定要開在哪一步 */
    } catch (er) { setTimeout(function () { throw er; }); }
    return r;
  };
  var _goto = wkGoto;   /* 已經在這一段，再點一次籤頁 → 畫卷回到這一段開頭 */
  wkGoto = function (idx) { var same = emb && boxEl() && idx === wkIdx, r = _goto.apply(this, arguments); if (same && segOf() >= 0) window.hjGo(segOf() + '-0'); return r; };
  function keep(fn) {   /* 進出投影全螢幕：畫卷重開在同一步 */
    return function () {
      var had = !!boxEl(), id = lastId; if (had) close();
      if (had && id) window.__hjWant = id;
      var r = fn.apply(this, arguments);
      if (had) setTimeout(function () { if (segOf() >= 0) window.hjOpen(); }, 400);
      return r;
    };
  }
  wkOpenProj = keep(wkOpenProj); wkCloseProj = keep(wkCloseProj);
  /* 別的功能把課文區換成別的內容（作文講義等）→ 收起畫卷 */
  if (window.MutationObserver && area()) new MutationObserver(function () { if (emb && boxEl() && !area().querySelector('.tp-line')) close(); }).observe(area(), { childList: true });
})();

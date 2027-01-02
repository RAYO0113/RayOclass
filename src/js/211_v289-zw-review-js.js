(function () {
  /* V289（老師 12/9：「併入我的國文教學網站 上線」）作文檢討講義的入口。
     左側選單「作文教學」下面多一區「作文檢討」，每份一顆；點了蓋滿整個畫面開 zw/<代號>.html（一頁一頁、點一下出一條的互動講義）。
     頁內「✕ 回網站」或 Esc（送 lbClose）關掉，回到原本那一頁。做法同 199_v270-dk-entry-js。
     新增一份：zw/<代號>.html 放好，在 LIST 加一筆。 */
  var LIST = [['memory-taste', '〈記憶中的味道〉從審題到 A+'],
    ['memory-taste-short', '〈記憶中的味道〉精簡版（30 頁）']];   /* 12/17 老師：精簡版另外新增，不取代原本的 */
  /* 12/14（老師代課，學生龍騰版）：「作文」區下面再一區「模擬考檢討」。講義同樣放 zw/<代號>.html（代號 mk 開頭），開法、手機講稿同步都同作文檢討；
     講稿內容在加密的 tn/notes.enc.json 的 mk[代號]（tnote_build_20261214.js）。新增一份：zw/mk<卷>.html 放好，在 MK_LIST 加一筆。 */
  var MK_LIST = [['mk114-3', '114-3 第三次聯模　國文']];
  var BOX = 'zw-review-box';

  /* 12/9（老師：「作文沒掛到講稿裡去」）：講義每翻一頁／出一條送 zwStep，這裡記下來；186 送位置時先問 V217TN_ZW()，
     有就送 zwr:<代號>:<頁>#<出到第幾條>（手機講稿上半放同一頁鏡像）。關掉講義就清掉，手機回到原本的課。 */
  var ZW = null;
  window.V217TN_ZW = function () { if (!ZW || !document.getElementById(BOX)) return null;
    return { id: ('zwr:' + ZW.d + ':' + ZW.p + '#' + ZW.s).slice(0, 80), h: ((/^mk/.test(ZW.d) ? '模擬考檢討　' : '作文檢討　') + (ZW.sec || '') + '（' + ZW.p + '/' + ZW.n + '）').slice(0, 60) }; };
  function tnNow() { if (window.V217TN && window.V217TN.now) window.V217TN.now(); }
  /* 12/14（老師：「我沒點投影，也不要自己變成全螢幕」「要讓我的滑桿也可以控制字體大小」）：
     - 投影模式（#wk-fullscreen 開著）或瀏覽器全螢幕時才蓋滿畫面；平常嵌在「文學」頁右邊的內容區（藏起原本的課文投影，關掉再放回），左側選單、顯示設定都還在。
     - 字級：包 setBaseSize（做法同 195 長卷），把「目前字級 ÷ 15」送進講義（mkZoom），講義字乘上倍率。 */
  var HID = [], MAINST = null;
  function close() { var b = document.getElementById(BOX); if (FSKEEP) { try { if (document.fullscreenElement) document.exitFullscreen(); } catch (er) {} FSKEEP = null; } if (b) b.remove(); HID.forEach(function (x) { x[0].style.display = x[1]; }); HID = []; if (MAINST) { MAINST[0].style.alignSelf = MAINST[1]; MAINST[0].style.width = MAINST[2]; MAINST = null; } window.focus(); if (ZW) { ZW = null; tnNow(); } }
  function projOn() { var fs = document.getElementById('wk-fullscreen'); return !!document.fullscreenElement || !!(fs && getComputedStyle(fs).display !== 'none'); }
  function base() { return parseFloat(document.documentElement.style.getPropertyValue('--base-size')) || parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--base-size')) || 15; }
  function pushZoom() { var b = document.getElementById(BOX), f = b && b.querySelector('iframe'); if (f && f.contentWindow) try { f.contentWindow.postMessage({ mkZoom: Math.max(0.6, Math.min(3, base() / 15)) }, '*'); } catch (er) {} }
  var _sbs = window.setBaseSize;
  if (typeof _sbs === 'function') window.setBaseSize = setBaseSize = function () { var r = _sbs.apply(this, arguments); try { pushZoom(); } catch (er) {} return r; };
  window.zwReviewOpen = function (code) {
    if (document.getElementById(BOX)) close();
    var box = document.createElement('div');
    box.id = BOX;
    var f = document.createElement('iframe');
    f.title = /^mk/.test(code) ? '模擬考檢討' : '作文檢討'; f.setAttribute('allow', 'fullscreen'); f.setAttribute('allowfullscreen', '');   /* 講義裡的「⛶ 全螢幕」鈕要用 */
    f.style.cssText = 'width:100%;height:100%;border:0;display:block';
    f.src = 'zw/' + encodeURIComponent(code) + '.html?v=' + encodeURIComponent(window.APP_VERSION || 'x');   /* 12/17：快取版本跟網站版號走（講義裡的共用檔 deck.css／deck.js 也帶同一個 v），不用再手動換 */
    f.addEventListener('load', pushZoom);
    box.appendChild(f);
    var main = document.querySelector('#tab-wenxue .wenxue-layout > div:not(.wenxue-sidebar)');
    if (projOn() || !main) {
      box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#efe8de';
      (document.fullscreenElement || document.body).appendChild(box);
    } else {
      [].forEach.call(main.children, function (c) { HID.push([c, c.style.display]); c.style.display = 'none'; });
      /* 12/17：窄螢幕時版面改上下排，內容欄只有內容寬（講義被擠成一條）→ 開著講義時撐滿，關掉還原 */
      MAINST = [main, main.style.alignSelf, main.style.width]; main.style.alignSelf = 'stretch'; main.style.width = '100%';
      var top = main.getBoundingClientRect().top + window.scrollY;
      box.style.cssText = 'position:relative;width:100%;height:' + Math.max(480, window.innerHeight - 16) + 'px;border-radius:10px;overflow:hidden;background:#efe8de;box-shadow:0 2px 12px rgba(60,40,20,.12)';
      main.appendChild(box);
      window.scrollTo({ top: Math.max(0, top - 8), behavior: 'smooth' });
    }
    setTimeout(function () { try { f.focus(); } catch (er) {} }, 400);
  };
  /* 12/14：講義的「⛶ 全螢幕」：把講義盒蓋滿整個視窗（同投影），瀏覽器允許就同時真全螢幕；再按或 Esc 還原 */
  var FSKEEP = null;
  function setFs(on) {
    var b = document.getElementById(BOX); if (!b) return;
    if (on && !FSKEEP) { FSKEEP = { css: b.style.cssText }; b.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#efe8de';
      try { if (!document.fullscreenElement && b.requestFullscreen) b.requestFullscreen().catch(function () {}); } catch (er) {} }
    else if (!on && FSKEEP) { try { if (document.fullscreenElement) document.exitFullscreen(); } catch (er) {} b.style.cssText = FSKEEP.css; FSKEEP = null; }   /* 原地切換（搬動 iframe 會重新載入、跳回第一頁） */
    var f = b.querySelector('iframe'); if (f && f.contentWindow) f.contentWindow.postMessage({ mkFsState: !!FSKEEP }, '*'); pushZoom();
  }
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && FSKEEP) setFs(false); });
  window.addEventListener('message', function (e) {
    var b = document.getElementById(BOX);
    if (b && e.data && 'mkFs' in e.data) { var f0 = b.querySelector('iframe'); if (f0 && e.source === f0.contentWindow) setFs(!!e.data.mkFs); }
    if (b && e.data && e.data.lbClose && (e.origin === location.origin || e.origin === 'null')) close();
    var f = b && b.querySelector('iframe'), z = e.data && e.data.zwStep;
    if (z && f && e.source === f.contentWindow) {
      ZW = { d: String(z.d || '').replace(/[^\w-]/g, ''), p: +z.p || 1, n: +z.n || 0, s: +z.s || 0, sec: String(z.sec || '').replace(/[#@~⟫⟪|]/g, '').slice(0, 30) };
      tnNow();
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.getElementById(BOX)) close(); });
  /* 嵌在內容區時，點左側別的課／換課下拉，就先關掉講義、放回課文投影區 */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#tab-wenxue .wenxue-sidebar button, #tab-wenxue .wk-control-bar button');
    if (b && !b.closest('#wenxue-zwr-list,#wenxue-mkr-list,.bk-ui') && HID.length && document.getElementById(BOX)) close();
  }, true);
  document.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('#tab-wenxue') && e.target.tagName === 'SELECT' && HID.length && document.getElementById(BOX)) close(); }, true);

  window.addEventListener('load', function () {
    var zw = document.getElementById('wenxue-zuowen-list');
    if (!zw || document.getElementById('wenxue-zwr-list')) return;
    zw.insertAdjacentHTML('afterend',
      '<div class="wenxue-sidebar-title" style="margin-top:12px">作文檢討</div><div id="wenxue-zwr-list">' +
      LIST.map(function (d) {
        return '<button class="wenxue-nav-item" onclick="zwReviewOpen(\'' + d[0] + '\')">' + d[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="wenxue-sidebar-title" style="margin-top:12px">模擬考檢討</div><div id="wenxue-mkr-list">' +
      MK_LIST.map(function (d) {
        return '<button class="wenxue-nav-item" onclick="zwReviewOpen(\'' + d[0] + '\')">' + d[1] + '</button>';
      }).join('') + '</div>');
  });
})();

(function () {
  /* V289（老師 12/9：「併入我的國文教學網站 上線」）作文檢討講義的入口。
     左側選單「作文教學」下面多一區「作文檢討」，每份一顆；點了蓋滿整個畫面開 zw/<代號>.html（一頁一頁、點一下出一條的互動講義）。
     頁內「✕ 回網站」或 Esc（送 lbClose）關掉，回到原本那一頁。做法同 199_v270-dk-entry-js。
     新增一份：zw/<代號>.html 放好，在 LIST 加一筆。 */
  var LIST = [['memory-taste', '〈記憶中的味道〉從審題到 A+']];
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
  function close() { var b = document.getElementById(BOX); if (b) b.remove(); window.focus(); if (ZW) { ZW = null; tnNow(); } }
  window.zwReviewOpen = function (code) {
    if (document.getElementById(BOX)) return;
    var box = document.createElement('div');
    box.id = BOX;
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#efe8de';
    var f = document.createElement('iframe');
    f.title = /^mk/.test(code) ? '模擬考檢討' : '作文檢討'; f.setAttribute('allow', 'fullscreen');
    f.style.cssText = 'width:100%;height:100%;border:0;display:block';
    f.src = 'zw/' + encodeURIComponent(code) + '.html?v=20261214';
    box.appendChild(f);
    (document.fullscreenElement || document.body).appendChild(box);
    setTimeout(function () { try { f.focus(); } catch (er) {} }, 400);
  };
  window.addEventListener('message', function (e) {
    var b = document.getElementById(BOX);
    if (b && e.data && e.data.lbClose && (e.origin === location.origin || e.origin === 'null')) close();
    var f = b && b.querySelector('iframe'), z = e.data && e.data.zwStep;
    if (z && f && e.source === f.contentWindow) {
      ZW = { d: String(z.d || '').replace(/[^\w-]/g, ''), p: +z.p || 1, n: +z.n || 0, s: +z.s || 0, sec: String(z.sec || '').replace(/[#@~⟫⟪|]/g, '').slice(0, 30) };
      tnNow();
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.getElementById(BOX)) close(); });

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

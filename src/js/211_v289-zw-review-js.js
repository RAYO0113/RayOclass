(function () {
  /* V289（老師 12/9：「併入我的國文教學網站 上線」）作文檢討講義的入口。
     左側選單「作文教學」下面多一區「作文檢討」，每份一顆；點了蓋滿整個畫面開 zw/<代號>.html（一頁一頁、點一下出一條的互動講義）。
     頁內「✕ 回網站」或 Esc（送 lbClose）關掉，回到原本那一頁。做法同 199_v270-dk-entry-js。
     新增一份：zw/<代號>.html 放好，在 LIST 加一筆。 */
  var LIST = [['memory-taste', '〈記憶中的味道〉從審題到 A+']];
  var BOX = 'zw-review-box';

  function close() { var b = document.getElementById(BOX); if (b) b.remove(); window.focus(); }
  window.zwReviewOpen = function (code) {
    if (document.getElementById(BOX)) return;
    var box = document.createElement('div');
    box.id = BOX;
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#efe8de';
    var f = document.createElement('iframe');
    f.title = '作文檢討'; f.setAttribute('allow', 'fullscreen');
    f.style.cssText = 'width:100%;height:100%;border:0;display:block';
    f.src = 'zw/' + encodeURIComponent(code) + '.html?v=20261209';
    box.appendChild(f);
    (document.fullscreenElement || document.body).appendChild(box);
    setTimeout(function () { try { f.focus(); } catch (er) {} }, 400);
  };
  window.addEventListener('message', function (e) {
    var b = document.getElementById(BOX);
    if (b && e.data && e.data.lbClose && (e.origin === location.origin || e.origin === 'null')) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.getElementById(BOX)) close(); });

  window.addEventListener('load', function () {
    var zw = document.getElementById('wenxue-zuowen-list');
    if (!zw || document.getElementById('wenxue-zwr-list')) return;
    zw.insertAdjacentHTML('afterend',
      '<div class="wenxue-sidebar-title" style="margin-top:12px">作文檢討</div><div id="wenxue-zwr-list">' +
      LIST.map(function (d) {
        return '<button class="wenxue-nav-item" onclick="zwReviewOpen(\'' + d[0] + '\')">' + d[1] + '</button>';
      }).join('') + '</div>');
  });
})();

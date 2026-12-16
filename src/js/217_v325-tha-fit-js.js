/* V325（老師 12/16：〈桃花源記〉作者·補充故事頁，iPad 按 A＋ 後文字卡上下超出，標題、金句被切掉）
   故事頁文字卡（.tha-st-tx）高度固定、內容置中；放不下時：先加寬文字卡（.tha-fit-w），還是放不下再把字縮到剛好（最小到原本的 60%）。
   A＋／A− 照樣有效，只是不會超出。每 0.5 秒看一次畫面上的故事頁（只有幾張，很省）。 */
(function () {
  'use strict';
  function over(t) {
    var cs = t.children; if (!cs.length) return false;
    var st = getComputedStyle(t), room = t.clientHeight - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom);
    return cs[cs.length - 1].getBoundingClientRect().bottom - cs[0].getBoundingClientRect().top > room + 1;
  }
  function fit(t) {
    if (!t.offsetParent) return;   /* 沒顯示 */
    var key = getComputedStyle(t.parentNode.parentNode).fontSize + '|' + innerWidth + 'x' + innerHeight + '|' + t.textContent.length;
    if (t.__fit === key) return;
    t.style.removeProperty('font-size'); t.classList.remove('tha-fit-w');
    if (over(t)) {
      t.classList.add('tha-fit-w');
      var f0 = parseFloat(getComputedStyle(t).fontSize), f = f0;
      while (over(t) && f > f0 * 0.6) { f *= 0.94; t.style.setProperty('font-size', f.toFixed(1) + 'px', 'important'); }
    }
    t.__fit = key;
  }
  function run() { var a = document.querySelectorAll('.tha-st-tx'); for (var i = 0; i < a.length; i++) { try { fit(a[i]); } catch (e) {} } }
  setInterval(run, 500);
  window.addEventListener('resize', function () { setTimeout(run, 50); });
  document.addEventListener('click', function () { setTimeout(run, 80); }, true);
})();

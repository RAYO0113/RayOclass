(function () {
  /* V310（老師 12/15）：說明頁（作者、題解）裡的講義空格 .rk-blank。
     點一下：藍字落下＋上方浮出「✎ 填進講義 P.100 ①」；再點一下收回。樣式在 199_v310-tha-css.css。
     一般畫面與全螢幕（#wkfs-body）都靠 document 的委派點按，不必各掛一次。 */
  document.addEventListener('click', function (e) {
    var hb = e.target && e.target.closest ? e.target.closest('.wks-info-body .rk-blank') : null;
    if (!hb) return;
    e.stopPropagation();
    /* V336（12/18 老師：作者頁大標題先把答案秀出來了）：標題也改成空格；同一個講義編號＋頁碼的空格（例：標題與文學成就頁的③④）一起開、一起收 */
    var twins = [].filter.call(document.querySelectorAll('.wks-info-body .rk-blank'), function (x) { return x !== hb && x.dataset.n === hb.dataset.n && x.dataset.p === hb.dataset.p; });
    if (hb.classList.contains('on')) { hb.classList.remove('on', 'tip'); twins.forEach(function (x) { x.classList.remove('on', 'tip'); }); return; }
    twins.forEach(function (x) { x.classList.add('on'); });
    hb.classList.add('on', 'tip');
    clearTimeout(hb._rkT);
    hb._rkT = setTimeout(function () { hb.classList.remove('tip'); }, 2900);
  }, true);
})();

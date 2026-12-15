(function () {
  /* V310（老師 12/15）：說明頁（作者、題解）裡的講義空格 .rk-blank。
     點一下：藍字落下＋上方浮出「✎ 填進講義 P.100 ①」；再點一下收回。樣式在 199_v310-tha-css.css。
     一般畫面與全螢幕（#wkfs-body）都靠 document 的委派點按，不必各掛一次。 */
  document.addEventListener('click', function (e) {
    var hb = e.target && e.target.closest ? e.target.closest('.wks-info-body .rk-blank') : null;
    if (!hb) return;
    e.stopPropagation();
    if (hb.classList.contains('on')) { hb.classList.remove('on', 'tip'); return; }
    hb.classList.add('on', 'tip');
    clearTimeout(hb._rkT);
    hb._rkT = setTimeout(function () { hb.classList.remove('tip'); }, 2900);
  }, true);
})();

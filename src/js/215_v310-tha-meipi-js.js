/* V310 作者、題解頁（.tha）的藍字改「眉批欄」：老師 12/15 說小浮框會擋住原文，
   投影時螢幕下方又會被學生的頭擋住，所以解釋改放在頁面最上方。
   點藍字 → 原文變粗體、上面出現向上的箭頭，解釋出現在頁首的眉批欄；再點一次（或點那則眉批）就收起。
   眉批欄蓋在頁首（頁籤、標題）那一塊上，內文不動；眉批多到頁首放不下時，內文才往下讓位。
   最多同時三則，多的會把最早那則收掉；內文會被擠出畫面時也從最早那則收。只管 .wks-info-body .tha 裡的藍字，課文頁的浮框不變。
   V336（12/18 老師）：頁面往下捲之後點藍字，眉批要出現在「現在看得到的最上面」，不要留在頁首要捲回去才看得到。
   V337（12/18 老師）：V336 用程式跟著捲動搬位置，投影模式下 slide 自己就是捲動框、定位又對著外層算，眉批會跑來跑去 → 改 position:sticky。 */
(function () {
  var MAX = 3;
  function parts(slide) {
    return { top: slide.querySelector(':scope > .wks-info-topbar') || slide.querySelector(':scope > .wks-info-head'),
             wrap: slide.querySelector(':scope > .wks-info-wrap') };
  }
  function layout(slide) {
    var band = slide.querySelector(':scope > .tha-mb'), p = parts(slide);
    if (!band || !p.wrap) return;
    var live = band.querySelectorAll('.tha-mi:not(.out)').length;
    if (!live) { if (!band.children.length) band.remove(); p.wrap.style.marginTop = ''; slide.__mbRoom = null; slide.classList.remove('tha-mb-open'); return; }
    var y0 = slide.__mbY0 || 0;   /* V337：頁首在 slide 裡的位置，眉批欄插進去之前量（bandOf） */
    if (slide.__mbRoom == null) slide.__mbRoom = p.wrap.offsetTop - (p.top ? p.top.offsetTop : 0) - 6;   /* 頁首原本的高度：在內文還沒讓位前量一次 */
    var room = slide.__mbRoom;
    var lift = Math.min(8, y0);                               /* 往上多蓋一點，頁籤框線不會露出來 */
    var fs = parseFloat(getComputedStyle(slide.querySelector('.tha') || slide).fontSize) || 20;
    var cap = room + lift - Math.round(fs * .9);              /* 眉批底下留一個箭頭的高度，第一行的箭頭才不會被蓋住 */
    band.style.minHeight = cap + 'px';
    var h = band.offsetHeight;
    /* V337：眉批欄是 slide 的第一個子元素、position:sticky，頁面捲下去就自己黏在畫面最上緣；
       負的上下邊界讓它不佔版面位置（蓋在頁首上），頁首、內文都不會被推動 */
    band.style.marginTop = (-lift) + 'px';
    band.style.top = (-(parseFloat(getComputedStyle(slide).paddingTop) || 0)) + 'px';   /* 黏到畫面最上緣，不留上方縫隙讓內文透出來 */
    band.style.marginBottom = (lift - h) + 'px';
    var extra = Math.max(0, h - cap);
    p.wrap.style.marginTop = extra ? extra + 'px' : '';
    slide.classList.add('tha-mb-open');
    shade(slide);
  }
  /* 捲下去（眉批已經黏在頂端、蓋在內文上）時加陰影；只換 class，不搬位置 */
  function scroller(el, self) {
    for (var e = self ? el : el.parentElement; e && e !== document.body; e = e.parentElement) {
      var o = getComputedStyle(e).overflowY;
      if ((o === 'auto' || o === 'scroll') && e.scrollHeight > e.clientHeight + 1) return e;
    }
    return null;
  }
  function shade(slide) {
    var band = slide.querySelector(':scope > .tha-mb');
    if (!band) return;
    var up = scroller(slide, true);
    var stuck = !!up && (up === slide ? slide.scrollTop : (up.getBoundingClientRect().top - slide.getBoundingClientRect().top)) > (slide.__mbY0 || 0) + 2;
    band.classList.toggle('tha-mb-float', stuck);
  }
  function bandOf(slide) {
    var b = slide.querySelector(':scope > .tha-mb');
    if (!b) {
      b = document.createElement('div'); b.className = 'tha-mb';
      var tp = parts(slide).top;
      slide.__mbY0 = tp ? tp.getBoundingClientRect().top - slide.getBoundingClientRect().top + slide.scrollTop : 0;
      var bg = getComputedStyle(slide).backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') b.style.backgroundColor = bg;
      slide.insertBefore(b, slide.firstChild);   /* V337：放第一個，sticky 才會從頁首開始黏 */
    }
    return b;
  }
  function close(g) {
    g.classList.remove('mb-on');
    var it = g.__mbItem; g.__mbItem = null;
    if (!it) return;
    var slide = it.closest('.wk-slide');
    it.classList.add('out');
    if (slide) layout(slide);
    setTimeout(function () { it.remove(); if (slide) layout(slide); }, 200);
  }
  function open(g, slide) {
    var band = bandOf(slide);
    var live = [].slice.call(band.querySelectorAll('.tha-mi:not(.out)'));
    while (live.length >= MAX) { var old = live.shift(); if (old.__mbWord) close(old.__mbWord); }
    var gd = g.querySelector('.tp-gd');
    var word = [].map.call(g.childNodes, function (n) { return n === gd ? '' : n.textContent; }).join('').trim();
    var it = document.createElement('div');
    it.className = 'tha-mi';
    it.innerHTML = '<span class="tha-mw"></span><span class="tha-md"></span>';
    it.firstChild.textContent = word;
    it.lastChild.innerHTML = gd ? gd.innerHTML : '';
    it.__mbWord = g; g.__mbItem = it;
    it.addEventListener('click', function (e) { e.stopPropagation(); close(g); });
    band.appendChild(it);
    g.classList.add('mb-on');
    layout(slide);
    fit(slide, it);
  }
  /* 內文被眉批往下擠到超出畫面時，從最早那則開始收，直到放得下（至少留剛點的那則） */
  function fit(slide, keep) {
    var box = slide.closest('#wkfs-body');   /* 只在投影模式管；一般模式頁面本來就可以捲 */
    if (!box) return;
    var tha = slide.querySelector('.tha');
    if (!tha) return;
    var wr = parts(slide).wrap, push = wr ? (parseFloat(wr.style.marginTop) || 0) : 0;
    if (slide.scrollHeight - push > slide.clientHeight + 1 || scroller(slide, true)) return;   /* V336：頁面本來就要捲（字放大），不用硬收，眉批會貼在畫面頂端 */
    var lim = box.getBoundingClientRect().bottom;
    var band = slide.querySelector(':scope > .tha-mb');
    while (band && tha.getBoundingClientRect().bottom > lim + 1) {
      var old = [].filter.call(band.querySelectorAll('.tha-mi:not(.out)'), function (x) { return x !== keep; })[0];
      if (!old || !old.__mbWord) break;
      var w = old.__mbWord; w.classList.remove('mb-on'); w.__mbItem = null; old.remove();
      layout(slide);
    }
  }
  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('.wks-info-body .tha .tp-g');
    if (!g) return;
    var slide = g.closest('.wk-slide');
    if (!slide) return;
    e.stopPropagation(); e.preventDefault();
    if (g.classList.contains('mb-on')) close(g); else open(g, slide);
  }, true);
  window.addEventListener('resize', function () { document.querySelectorAll('.wk-slide.tha-mb-open').forEach(layout); });
  document.addEventListener('scroll', function () { document.querySelectorAll('.wk-slide.tha-mb-open').forEach(shade); }, { passive: true, capture: true });
})();

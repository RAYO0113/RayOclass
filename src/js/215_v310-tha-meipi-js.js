/* V310 作者、題解頁（.tha）的藍字改「眉批欄」：老師 12/15 說小浮框會擋住原文，
   投影時螢幕下方又會被學生的頭擋住，所以解釋改放在頁面最上方。
   點藍字 → 原文變粗體、上面出現向上的箭頭，解釋出現在頁首的眉批欄；再點一次（或點那則眉批）就收起。
   眉批欄蓋在頁首（頁籤、標題）那一塊上，內文不動；眉批多到頁首放不下時，內文才往下讓位。
   最多同時三則，多的會把最早那則收掉；內文會被擠出畫面時也從最早那則收。只管 .wks-info-body .tha 裡的藍字，課文頁的浮框不變。
   V336（12/18 老師）：頁面往下捲之後點藍字，眉批要出現在「現在看得到的最上面」，不要留在頁首要捲回去才看得到 → pin()。 */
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
    var y0 = p.top ? p.top.offsetTop : 0;
    if (slide.__mbRoom == null) slide.__mbRoom = p.wrap.offsetTop - y0 - 6;   /* 頁首原本的高度：在內文還沒讓位前量一次 */
    var room = slide.__mbRoom;
    slide.__mbTop0 = Math.max(0, y0 - 8);                     /* 往上多蓋一點，頁籤框線不會露出來 */
    band.style.top = slide.__mbTop0 + 'px';
    var fs = parseFloat(getComputedStyle(slide.querySelector('.tha') || slide).fontSize) || 20;
    var cap = room + Math.min(8, y0) - Math.round(fs * .9);   /* 眉批底下留一個箭頭的高度，第一行的箭頭才不會被蓋住 */
    band.style.minHeight = cap + 'px';
    var extra = Math.max(0, band.offsetHeight - cap);
    p.wrap.style.marginTop = extra ? extra + 'px' : '';
    slide.classList.add('tha-mb-open');
    pin(slide);
  }
  /* 頁面捲下去時，眉批欄貼在畫面看得到的最上緣（蓋在內文上、加陰影）；捲回頁首就回原位 */
  function scroller(el) {
    for (var e = el.parentElement; e && e !== document.body; e = e.parentElement) {
      var o = getComputedStyle(e).overflowY;
      if ((o === 'auto' || o === 'scroll') && e.scrollHeight > e.clientHeight + 1) return e;
    }
    return null;
  }
  function pin(slide) {
    var band = slide.querySelector(':scope > .tha-mb');
    if (!band || slide.__mbTop0 == null) return;
    var sr = slide.getBoundingClientRect(), up = scroller(slide);
    var clip = up ? up.getBoundingClientRect().top : 0;
    var vis = slide.scrollTop + Math.max(0, clip - sr.top);   /* 現在看得到的最上緣（slide 座標） */
    var top = Math.max(slide.__mbTop0, vis);
    band.style.top = top + 'px';
    band.classList.toggle('tha-mb-float', top > slide.__mbTop0 + 1);
  }
  function bandOf(slide) {
    var b = slide.querySelector(':scope > .tha-mb');
    if (!b) {
      b = document.createElement('div'); b.className = 'tha-mb';
      var cs = getComputedStyle(slide), bg = cs.backgroundColor;
      b.style.left = cs.paddingLeft; b.style.right = cs.paddingRight;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') b.style.backgroundColor = bg;
      slide.appendChild(b);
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
    if (slide.scrollHeight - push > slide.clientHeight + 1 || scroller(slide)) return;   /* V336：頁面本來就要捲（字放大），不用硬收，眉批會貼在畫面頂端 */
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
  document.addEventListener('scroll', function () { document.querySelectorAll('.wk-slide.tha-mb-open').forEach(pin); }, { passive: true, capture: true });
})();

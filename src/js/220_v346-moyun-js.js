/* V346 墨暈：首頁與古文封面換成一幅會動的畫（老師 12/23：不要這麼 AI、互動動畫更帥、標題像電影海報的書法字）。
   - 整站只有一張 WebGL 畫布，在首頁／封面／投影封面之間搬來搬去；沒有動作時停止重畫，不耗電。
   - 碰畫面＝起水波（畫和字一起晃）；換課＝墨從碰的地方暈開；課名是畫在畫裡的毛筆字。
   - 只讀資料、不寫 localStorage；不攔截觸控（passive），投影畫記照舊。
   - 沒有 WebGL 或系統設「減少動態」時，直接畫成靜止的一張。
   加課：在 M 加一行（img 圖、t 課名用 / 分直行、s 小字、x 課名右緣位置 0～1、dark 深色圖），重跑 tools/make_font_maobi.py。 */
(function () {
  'use strict';
  var BG = 'img/ui/bg/', HJ = 'img/hj/';
  var M = {
    '師說': { img: BG + '8-booklover-dark.webp', t: '師/說', x: .62, dark: 1 },
    '桃花源記': { img: HJ + 'taohua/1.webp', t: '桃花/源記', x: .3 },
    '岳陽樓記': { img: BG + '1-fuguang-dark.webp', t: '岳陽/樓記', x: .68, dark: 1 },
    '赤壁賦': { img: BG + '7-dongpo-dark.webp', t: '赤壁賦', x: .62, dark: 1 },
    '紅樓夢': { img: BG + '2-garden-dark.webp', t: '紅樓夢', x: .6, dark: 1 },
    '燭之武退秦師': { img: BG + '6-gugong-dark.webp', t: '燭之武/退秦師', x: .64, dark: 1 },
    '世說新語選': { img: BG + '4-snowpeak-dark.webp', t: '世說/新語', x: .66, dark: 1 },
    '論語選—子路曾皙冉有公西華侍坐': { img: BG + '2-garden-light.webp', t: '侍坐', s: '論語選', x: .58 },
    '樂府詩選—長干行': { img: HJ + 'changgan/6.webp', t: '長干行', s: '樂府詩選', x: .24 },
    '晚由六橋待月記': { img: BG + '3-westlake-dark.webp', t: '晚由六橋/待月記', x: .62, dark: 1 },
    '種樹郭橐駝傳': { t: '種樹/郭橐駝傳' }, '郁離子選': { t: '郁離子' }, '夢溪筆談選': { t: '夢溪/筆談' },
    '天工開物': { t: '天工/開物' }, '蘭亭集序': { t: '蘭亭/集序' }, '臺煤減稅片': { t: '臺煤/減稅片' },
    '清代臺灣鐵路': { t: '清代臺灣/鐵路' }, '庖丁解牛': { t: '庖丁/解牛' }, '大同與小康': { t: '大同/與小康' },
    '勞山道士': { t: '勞山/道士' }, '醉翁亭記': { t: '醉翁/亭記' }, '始得西山宴遊記': { t: '始得西山/宴遊記' }
  };
  var HOME = ['師說', '世說新語選', '論語選—子路曾皙冉有公西華侍坐', '樂府詩選—長干行', '桃花源記', '岳陽樓記', '赤壁賦', '紅樓夢', '燭之武退秦師', '晚由六橋待月記'];
  var STILL = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function info(key) {
    if (typeof WK_PROSE !== 'undefined' && WK_PROSE.indexOf(key) >= 0) return null;   /* 白話維持稿紙封面 */
    if (!TEXTBOOK[key]) return null;
    var m = M[key] || { t: key.length > 4 ? key.slice(0, 3) + '/' + key.slice(3) : key };
    var a = TEXTBOOK[key].author || {}, by = (a.name || '').split('，')[0], dy = String(a.dynasty || '').split('（')[0];
    return { key: key, img: m.img || BG + (WK_14.indexOf(key) >= 0 ? '2-garden-light.webp' : '1-fuguang-light.webp'),
      cols: m.t.split('/'), x: m.x || .6, dark: !!m.dark, sub: [m.s, dy, by].filter(Boolean).join('　') };
  }

  /* ── 著色器 ── */
  var VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}';
  var FS = 'precision highp float;varying vec2 v;uniform sampler2D A,B,T;uniform float asp,now,bleed,wr;uniform vec2 org,box;uniform vec3 R[12];' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}' +
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*9.1)*.08;}' +
    'void main(){vec2 q=vec2(v.x*asp,v.y),d=vec2(0.);float s=0.;' +
    'for(int i=0;i<12;i++){float a=now-R[i].z;if(a<0.||a>3.2)continue;vec2 e=q-R[i].xy;float l=length(e)+1e-4,f=l-a*.34;' +
    'float w=sin(f*62.)*exp(-f*f*150.)*exp(-a*1.25);d+=e/l*w;s+=w;}' +
    'vec2 u=clamp(v+vec2(d.x/asp,d.y)*.021,.001,.999);vec3 c=texture2D(B,u).rgb;' +
    'if(bleed<1.){vec2 o=q-vec2(org.x*asp,org.y);float k=length(o)/length(vec2(asp,1.));' +
    'float g=bleed*1.5-k-(fb(q*3.6)-.5)*.62-(n(q*46.)-.5)*.035;vec3 a=texture2D(A,u).rgb;' +
    'float m=smoothstep(.1,.3,g),ink=smoothstep(0.,.02,g)*(1.-smoothstep(.07,.32,g));' +
    'c=mix(a,c,m);c=mix(c,vec3(.075,.07,.075),ink*(.72+.28*fb(q*9.)));}' +
    'vec4 t=texture2D(T,u);float y=(v.y-box.x)/max(box.y-box.x,.01);' +
    'float r=wr*1.75-y-(fb(q*11.)-.2)*.55;float dry=smoothstep(.7,1.,n(vec2(q.x*22.+q.y*9.,q.y*230.-q.x*92.))*.62+n(q*7.)*.5)*.42;' +
    't*=smoothstep(0.,.16,r)*(1.-dry*step(.5,t.a));c=c*(1.-t.a)+t.rgb;' +
    'c+=s*.13;gl_FragColor=vec4(c,1.);}';

  var cv = document.createElement('canvas'), gl = null, U = {}, tex = [];
  cv.className = 'my-cv'; cv.setAttribute('aria-hidden', 'true');
  function init() {
    gl = STILL ? null : cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    function sh(k, s) { var o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(o)); return o; }
    var P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var L = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(L); gl.vertexAttribPointer(L, 2, gl.FLOAT, false, 0, 0);
    ['A', 'B', 'T', 'asp', 'now', 'bleed', 'wr', 'org', 'box', 'R'].forEach(function (k) { U[k] = gl.getUniformLocation(P, k); });
    tex = [0, 1, 2].map(function (i) {
      var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (a) { gl.texParameteri(gl.TEXTURE_2D, a[0], a[1]); });
      return t;
    });
    gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1); gl.uniform1i(U.T, 2);
  }
  function up(i, c) { gl.activeTexture(gl.TEXTURE0 + i); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, i === 2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); }

  /* ── 畫面內容：底圖＋毛筆課名 ── */
  function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  var imgs = {};
  function load(src) {
    return imgs[src] || (imgs[src] = new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { delete imgs[src]; no(new Error('圖讀不到：' + src)); }; i.src = src; }));
  }
  function wait(p, ms) { return Promise.race([p, new Promise(function (r) { setTimeout(r, ms); })]); }
  function paint(im, w, h) {
    var c = mk(w, h), g = c.getContext('2d'), k = Math.max(w / im.width, h / im.height), iw = im.width * k, ih = im.height * k;
    g.drawImage(im, (w - iw) * .5, (h - ih) * .5, iw, ih); return c;
  }
  /* 海報式排字：直行由右到左，字有大小、左右錯落 */
  var SZ = [1.12, .94, 1.04, .9], DX = [-.05, .09, -.08, .05];
  function letter(o, w, h) {
    var c = mk(w, h), g = c.getContext('2d'), n = Math.max.apply(null, o.cols.map(function (s) { return s.length; })), m = o.cols.length;
    var narrow = w < h, s = Math.min(h * .8 / (n + (m > 1 ? .5 : .1)), w * (narrow ? .8 : .56) / (m * 1.08 + .4));
    s = Math.min(s, h * .34);
    var tw = s * 1.06 * m, right = narrow ? (w + tw) / 2 + s * .1 : Math.max(tw + s * .78, Math.min(w * o.x + tw / 2, w - s * .2));
    var tall = Math.max.apply(null, o.cols.map(function (t, i) { return t.length * s + i * s * .5; })), top = Math.max(h * .06, (h - tall) / 2);
    var ink = o.dark ? '#f3e3b6' : '#191513', fog = o.dark ? 'rgba(8,8,12,.85)' : 'rgba(250,240,214,.95)';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    function put(ch, x, y, z, f) {
      g.font = f.replace('$', z + 'px'); g.fillStyle = ink; g.shadowColor = fog;
      g.shadowBlur = z * .42; g.fillText(ch, x, y); g.shadowBlur = z * .12; g.fillText(ch, x, y);
    }
    var lastX = 0;
    o.cols.forEach(function (t, i) {
      var x = right - s * 1.06 * (i + .5), y = top + i * s * .5; lastX = x;
      Array.from(t).forEach(function (ch, j) { var k = (i * 2 + j) % 4; put(ch, x + DX[k] * s, y + s * (j + .5), s * SZ[k], '$ RayMaobi,"DFKai-SB",serif'); });
    });
    var z = Math.max(15 * w / (o.cssw || w), s * .15), sx = lastX - s * .62 - z, chs = Array.from(o.sub), sy = Math.min(top + tall - chs.length * z * 1.22, h - chs.length * z * 1.22 - z);
    chs.forEach(function (ch, j) { put(ch, sx, sy + z * 1.22 * (j + .5), z, '700 $ RayGenRyuRead,"Noto Serif TC",serif'); });
    return { c: c, box: [top / h, Math.min(1, (top + tall) / h)] };
  }

  /* ── 狀態與動畫 ── */
  var host = null, cur = null, scene = null, rip = [], t0 = performance.now(), bs = -1e9, ws = -1e9, org = [.5, .5], raf = 0, tok = 0;
  function sec() { return (performance.now() - t0) / 1000; }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 2.2); }
  function draw() {
    raf = 0; if (!gl || !scene || !cv.isConnected) return;
    var n = sec(), b = Math.min(1, (n - bs) / 1.9), w = Math.min(1, (n - ws) / 1.7);
    rip = rip.filter(function (r) { return n - r[2] < 3.2; });
    var f = new Float32Array(36); for (var i = 0; i < 12; i++) { var r = rip[i] || [0, 0, -99]; f.set(r, i * 3); }
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform1f(U.asp, cv.width / cv.height); gl.uniform1f(U.now, n); gl.uniform1f(U.bleed, b >= 1 ? 1 : ease(b) * .98); gl.uniform1f(U.wr, w < 0 ? 0 : w);
    gl.uniform2f(U.org, org[0], org[1]); gl.uniform2f(U.box, scene.box[0], scene.box[1]); gl.uniform3fv(U.R, f);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (b < 1 || w < 1 || rip.length) raf = requestAnimationFrame(draw);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(draw); }
  function drop(x, y, late) { if (!gl || !host) return; rip.push([x * cv.width / cv.height, y, sec() + (late || 0)]); if (rip.length > 12) rip.shift(); kick(); }
  function flat(s) { var c = mk(s.bg.width, s.bg.height), g = c.getContext('2d'); g.drawImage(s.bg, 0, 0); g.drawImage(s.tx, 0, 0); return c; }

  function show(key, at, rewrite) {
    var o = info(key), my = ++tok; if (!o || !host) return;
    var H = host, W = H.clientWidth, Hh = H.clientHeight; if (W < 40 || Hh < 40) return;
    var k = Math.min(window.devicePixelRatio || 1, 2, 2000 / Math.max(W, Hh)), w = Math.round(W * k), h = Math.round(Hh * k);
    o.cssw = W;
    var fonts = document.fonts && document.fonts.load ? wait(Promise.all([document.fonts.load('80px RayMaobi', o.cols.join('')), document.fonts.load('700 20px RayGenRyuRead', o.sub || '一')]).catch(function () {}), 4000) : null;
    Promise.all([load(o.img), fonts]).then(function (r) {
      if (my !== tok || host !== H) return;
      var old = scene, bg = paint(r[0], w, h), L = letter(o, w, h), changed = !old || cur !== key;
      cv.width = w; cv.height = h;
      scene = { bg: bg, tx: L.c, box: L.box };
      if (!gl) { cv.getContext('2d').drawImage(flat(scene), 0, 0); cur = key; H.classList.add('my-on'); return; }
      if (changed) {
        var a = mk(w, h), g = a.getContext('2d'); g.fillStyle = '#131114'; g.fillRect(0, 0, w, h);
        if (old) g.drawImage(flat(old), 0, 0, w, h);
        up(0, a); org = at || [.5, .5]; bs = sec(); ws = bs + .75;
      } else if (rewrite) ws = sec() + .15;
      up(1, bg); up(2, L.c); cur = key; H.classList.add('my-on'); kick();
    }).catch(function (e) { H.classList.add('my-off'); console.warn(e); });
  }

  /* ── 掛到首頁／封面 ── */
  var ro = window.ResizeObserver ? new ResizeObserver(function () { clearTimeout(ro.t); ro.t = setTimeout(function () { if (host && host.isConnected && (Math.abs(host.clientWidth - ro.w) > 2 || Math.abs(host.clientHeight - ro.h) > 2)) { size(); show(cur || host.getAttribute('data-my')); } }, 120); }) : null;
  function size() { if (ro) { ro.w = host.clientWidth; ro.h = host.clientHeight; } }
  function pt(e) { var r = host.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
  var lp = null;
  function wire(el) {
    if (el._my) return; el._my = 1;
    el.addEventListener('pointerdown', function (e) { if (host !== el) return; var p = pt(e); lp = [e.clientX, e.clientY]; drop(p[0], p[1]); drop(p[0], p[1], .16); }, { passive: true });
    el.addEventListener('pointermove', function (e) {
      if (host !== el) return; if (lp && Math.hypot(e.clientX - lp[0], e.clientY - lp[1]) < 60) return;
      lp = [e.clientX, e.clientY]; var p = pt(e); drop(p[0], p[1]);
    }, { passive: true });
  }
  function scan() {
    var fs = document.getElementById('wk-fullscreen'), proj = typeof wkProjMode !== 'undefined' && wkProjMode;
    var el = proj ? fs.querySelector('#wkfs-body .my-host') : document.querySelector('#wk-slide-area .my-host');
    if (!el) { if (host && ro) ro.unobserve(host); host = null; return; }
    if (el === host && cv.parentNode === el) return;
    if (host && ro) ro.unobserve(host);
    host = el; el.insertBefore(cv, el.firstChild); wire(el); size(); if (ro) ro.observe(el);
    show(el.getAttribute('data-my'), null, true);
  }
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); });
  cv.addEventListener('webglcontextrestored', function () { init(); scene = null; if (host) show(cur); });

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var _r = wkRenderSlideHTML;
  wkRenderSlideHTML = function (s) {
    var h = _r.apply(this, arguments);
    if (!s || s.type !== 'cover' || !info(s.key) || h.indexOf('wks-cover') < 0) return h;
    return h.replace(/class="wk-slide wks-cover[^"]*"/, function (m) { return m.slice(0, -1) + ' my-host" data-my="' + esc(s.key) + '"'; });
  };

  /* 首頁 */
  function start() {
    try { var o = JSON.parse(localStorage.getItem('tp_live_v1') || 'null'), k = o && o.lessonId; if (HOME.indexOf(k) >= 0) return k; } catch (e) {}
    return '桃花源記';
  }
  function home() {
    var w = document.querySelector('#wk-slide-area .wk-welcome'); if (!w || w._my2) return; w._my2 = 1;
    var sel = start(), names = HOME.filter(info);
    w.className = 'wk-welcome my-home';
    w.innerHTML = '<div class="my-host" data-my="' + esc(sel) + '"></div><div class="my-strip"><div class="my-list">' + names.map(function (k) {
      return '<button type="button" class="my-it" data-k="' + esc(k) + '">' + esc(k.split('—').pop().replace('子路曾皙冉有公西華', '')) + '</button>'; }).join('') +
      '</div><button type="button" class="my-go">開始上課</button></div>';
    function mark() { w.querySelectorAll('.my-it').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-k') === sel ? 'true' : 'false'); }); w.querySelector('.my-host').setAttribute('data-my', sel); }
    w.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('my-go') || b.getAttribute('data-k') === sel) { showWenxue(sel); return; }
      sel = b.getAttribute('data-k'); mark();
      var r = b.getBoundingClientRect(), q = host ? host.getBoundingClientRect() : r;
      show(sel, [(r.left + r.width / 2 - q.left) / q.width, 1]);
    });
    mark();
  }

  /* 頁籤、按鈕前面的小圖示：包起來藏掉，文字內容不變（其他程式仍用 textContent 判斷） */
  var IC = /^(?:[\u25C9\u25C6\u25A4\u2710\u270E\u2726\u25B6\u25B8]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF]|\uD83C[\uDF00-\uDFFF]|\uFE0F|\s)+/;
  function icons() {
    document.querySelectorAll('#wk-sections button, #wkfs-sections button, .wk-control-bar .wk-proj-btn').forEach(function (b) {
      var t = b.firstChild; if (!t || t.nodeType !== 3) return; var m = IC.exec(t.nodeValue); if (!m || m[0].length === t.nodeValue.length) return;
      var i = document.createElement('i'); i.className = 'my-ic'; i.textContent = m[0]; t.nodeValue = t.nodeValue.slice(m[0].length); b.insertBefore(i, t);
    });
  }

  try { init(); } catch (e) { gl = null; cv = document.createElement('canvas'); cv.className = 'my-cv'; console.warn(e); }
  home(); icons(); scan();
  var q = 0; function later() { if (q) return; q = setTimeout(function () { q = 0; icons(); scan(); }, 0); }
  ['wk-slide-area', 'wkfs-body', 'wk-sections', 'wkfs-sections'].forEach(function (id) { var el = document.getElementById(id); if (el) new MutationObserver(later).observe(el, { childList: true, subtree: id.indexOf('sections') > 0 }); });
  var _o = wkOpenProj, _c = wkCloseProj;
  wkOpenProj = function () { var r = _o.apply(this, arguments); later(); return r; };
  wkCloseProj = function () { var r = _c.apply(this, arguments); later(); return r; };
})();

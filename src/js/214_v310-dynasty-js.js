(function () {
  /* V310（老師 12/15：學生歷史很弱，想多看朝代圖加強印象，放在字體滑桿那邊）
     「朝代圖」：投影模式標題列 A−／A＋ 前面一顆「朝代」、顯示設定面板字體大小下面一顆「📜 朝代圖」。
     打開是依序排列的朝代卡；目前這課的朝代標朱紅「本課」；有 textPages 的課（本學期在上的課）依課檔 title 開頭
     「朝代 作者〈篇名〉」把作者標在對應朝代上（當代、沒寫朝代的課不標）。不寫死課名，新課自動出現。
     朝代年代是一般歷史年表，不是教材內容。樣式在 200_v310-dynasty-css.css。 */
  var D = [
    ['先秦', '夏', '約前2070–前1600'], ['先秦', '商', '前1600–前1046'], ['先秦', '西周', '前1046–前771'],
    ['先秦', '春秋', '前770–前476', '東周前段'], ['先秦', '戰國', '前475–前221', '東周後段'],
    ['秦漢', '秦', '前221–前207', '秦始皇統一'], ['秦漢', '西漢', '前202–西元8'], ['秦漢', '東漢', '25–220'],
    ['魏晉南北朝', '三國', '220–280', '魏、蜀、吳'], ['魏晉南北朝', '西晉', '265–316'], ['魏晉南北朝', '東晉', '317–420', '北方：十六國'],
    ['魏晉南北朝', '南北朝', '420–589', '南朝：宋、齊、梁、陳'],
    ['隋唐五代', '隋', '581–618'], ['隋唐五代', '唐', '618–907', '初、盛、中、晚唐'], ['隋唐五代', '五代十國', '907–960'],
    ['宋元', '北宋', '960–1127'], ['宋元', '南宋', '1127–1279'], ['宋元', '元', '1271–1368', '蒙古人建立'],
    ['明清', '明', '1368–1644'], ['明清', '清', '1644–1912', '滿人建立'], ['民國', '中華民國', '1912–']
  ];
  function band(dy) {   /* 課檔 title 開頭的朝代 → 朝代卡 */
    if (!dy) return '';
    if (/南朝|北朝/.test(dy)) return '南北朝';
    if (/唐/.test(dy)) return '唐';
    var hit = '';
    D.forEach(function (d) { if (!hit && dy.indexOf(d[1]) >= 0) hit = d[1]; });
    if (hit) return hit;
    if (/^宋/.test(dy)) return '北宋';
    if (/^晉/.test(dy)) return '東晉';
    if (/^漢/.test(dy)) return '西漢';
    return '';
  }
  function lessonsOn() {   /* {朝代卡: [{name, yrs, work, key}]} */
    var out = {};
    try {
      Object.keys(TEXTBOOK).forEach(function (k) {
        var d = TEXTBOOK[k]; if (!d || !d.textPages) return;
        var m = /^(\S+)\s+(\S+?)\s*([〈《][^〉》]+[〉》])/.exec(d.title || ''); if (!m) return;
        var b = band(m[1]); if (!b) return;
        var y = /(\d{3,4})\s*[–-]\s*(\d{3,4})/.exec((d.author && d.author.dynasty) || '');
        (out[b] = out[b] || []).push({ name: m[2], yrs: y ? y[1] + '–' + y[2] : '', work: m[3], key: k });
      });
    } catch (e) {}
    return out;
  }
  function curBand() {
    try { var k = (typeof wkKey !== 'undefined') ? wkKey : ''; var d = k && TEXTBOOK[k]; if (!d) return ''; var m = /^(\S+)\s/.exec(d.title || ''); return m ? band(m[1]) : ''; } catch (e) { return ''; }
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function close() { var o = document.getElementById('dyn-ov'); if (o) o.remove(); document.removeEventListener('keydown', onKey, true); }
  function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); } }
  window.dynOpen = function () {
    if (document.getElementById('dyn-ov')) { close(); return; }
    var on = lessonsOn(), cur = curBand(), curKey = (typeof wkKey !== 'undefined') ? wkKey : '';
    var html = '', lastG = '';
    D.forEach(function (d, i) {
      var g = d[0], who = on[d[1]] || [];
      html += '<div class="dyn-c dyn-g' + ['先秦', '秦漢', '魏晉南北朝', '隋唐五代', '宋元', '明清', '民國'].indexOf(g) + (d[1] === cur ? ' dyn-cur' : '') + '">'
        + (g !== lastG ? '<span class="dyn-gn">' + g + '</span>' : '')
        + (d[1] === cur ? '<span class="dyn-here">本課</span>' : '')
        + '<b class="dyn-n">' + d[1] + '</b><span class="dyn-y">' + d[2] + '</span>'
        + (d[3] ? '<span class="dyn-s">' + d[3] + '</span>' : '')
        + who.map(function (w) { return '<span class="dyn-a' + (w.key === curKey ? ' me' : '') + '">' + esc(w.name) + (w.yrs ? ' <i>' + w.yrs + '</i>' : '') + '<br><small>' + esc(w.work) + '</small></span>'; }).join('')
        + '</div>';
      lastG = g;
    });
    var ov = document.createElement('div');
    ov.id = 'dyn-ov';
    ov.innerHTML = '<div class="dyn-box" role="dialog" aria-label="朝代圖"><div class="dyn-h"><span>中國朝代順序</span><button type="button" class="dyn-x" aria-label="關閉">✕</button></div>'
      + '<div class="dyn-grid">' + html + '</div>'
      + '<div class="dyn-song">夏商與西周，東周分兩段；春秋和戰國，一統秦兩漢；三分魏蜀吳，二晉前後延；南北朝並立，隋唐五代傳；宋元明清後，皇朝至此完。</div></div>';
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('.dyn-x')) close(); });
    (document.fullscreenElement || document.body).appendChild(ov);
    document.addEventListener('keydown', onKey, true);
  };
  function addBtns() {
    var fs = document.querySelector('#wk-fullscreen .wkfs-ctrl-btns');
    if (fs && !fs.querySelector('.dyn-btn')) {
      var b = document.createElement('button');
      b.className = 'wkfs-ctrl-btn dyn-btn'; b.type = 'button'; b.title = '朝代圖'; b.textContent = '朝代';
      b.onclick = window.dynOpen; fs.insertBefore(b, fs.firstChild);
    }
    var s = document.querySelector('#display-panel .display-setting');
    if (s && !document.getElementById('dyn-panel-btn')) {
      var r = document.createElement('div');
      r.className = 'display-setting dyn-set';
      r.innerHTML = '<div><div class="display-dark-title">朝代圖</div><div class="display-dark-sub">中國朝代順序</div></div><button type="button" id="dyn-panel-btn" class="display-dark-btn">📜 打開</button>';
      r.querySelector('button').onclick = window.dynOpen;
      s.insertAdjacentElement('afterend', r);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBtns); else addBtns();
})();

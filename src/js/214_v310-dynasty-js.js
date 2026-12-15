(function () {
  /* V310（老師 12/15：學生歷史很弱，想多看朝代圖加強印象，放在字體滑桿那邊）
     「朝代圖」：投影模式標題列 A−／A＋ 前面一顆「朝代」、顯示設定面板字體大小下面一顆「📜 打開」。
     朝代卡依序編號；目前這課的朝代標朱紅「本課」（依課檔 title 開頭的朝代）。
     老師 12/15 第二輪：不標作者、要標順序；有些朝代點開看重要帝王譜（卡上有「帝王 ▸」的才有）。
     朝代年代、帝王都是一般歷史常識，不是教材內容。樣式在 200_v310-dynasty-css.css。 */
  var D = [
    ['先秦', '夏', '約前2070–前1600'], ['先秦', '商', '前1600–前1046'], ['先秦', '西周', '前1046–前771'],
    ['先秦', '春秋', '前770–前476', '東周前段'], ['先秦', '戰國', '前475–前221', '東周後段'],
    ['秦漢', '秦', '前221–前207'], ['秦漢', '西漢', '前202–西元8'], ['秦漢', '東漢', '25–220'],
    ['魏晉南北朝', '三國', '220–280', '魏、蜀、吳'], ['魏晉南北朝', '西晉', '265–316'], ['魏晉南北朝', '東晉', '317–420', '北方：十六國'],
    ['魏晉南北朝', '南北朝', '420–589', '南朝：宋、齊、梁、陳'],
    ['隋唐五代', '隋', '581–618'], ['隋唐五代', '唐', '618–907'], ['隋唐五代', '五代十國', '907–960'],
    ['宋元', '北宋', '960–1127'], ['宋元', '南宋', '1127–1279'], ['宋元', '元', '1271–1368', '蒙古人建立'],
    ['明清', '明', '1368–1644'], ['明清', '清', '1644–1912', '滿人建立'], ['民國', '中華民國', '1912–']
  ];
  /* 重要帝王譜：[稱號, 名字, 重要事蹟] */
  var K = {
    '秦': [['秦始皇', '嬴政', '滅六國、統一天下；統一文字、度量衡；焚書坑儒'], ['秦二世', '胡亥', '陳勝、吳廣起義，秦朝很快滅亡']],
    '西漢': [['漢高祖', '劉邦', '打敗項羽，建立漢朝'], ['漢文帝、漢景帝', '劉恆、劉啟', '休養生息，「文景之治」'], ['漢武帝', '劉徹', '罷黜百家，獨尊儒術；設立樂府官署；派張騫通西域']],
    '東漢': [['光武帝', '劉秀', '王莽篡漢後，重建漢朝（光武中興）'], ['漢獻帝', '劉協', '末代皇帝；曹操「挾天子以令諸侯」']],
    '三國': [['魏文帝', '曹丕', '220 年篡漢稱帝，三國開始'], ['蜀漢昭烈帝', '劉備', '諸葛亮輔佐'], ['吳大帝', '孫權', '據守江東']],
    '西晉': [['晉武帝', '司馬炎', '篡魏建晉，滅吳，統一天下'], ['晉惠帝', '司馬衷', '八王之亂，天下大亂']],
    '東晉': [['晉元帝', '司馬睿', '南渡，在建康重建晉朝'], ['晉孝武帝', '司馬曜', '年號「太元」（〈桃花源記〉「晉太元中」）；淝水之戰'], ['晉恭帝', '司馬德文', '讓位給劉裕，東晉亡']],
    '南北朝': [['宋武帝', '劉裕', '420 年建立南朝 宋'], ['宋文帝', '劉義隆', '年號「元嘉」，元嘉之治（陶淵明卒於元嘉四年）'], ['梁武帝', '蕭衍', '篤信佛教'], ['北魏孝文帝', '元宏', '遷都洛陽，推行漢化']],
    '隋': [['隋文帝', '楊堅', '統一南北'], ['隋煬帝', '楊廣', '開鑿大運河；設進士科']],
    '唐': [['唐高祖', '李淵', '建立唐朝'], ['唐太宗', '李世民', '「貞觀之治」'], ['武則天', '武曌', '唯一的女皇帝，改國號為周'], ['唐玄宗', '李隆基', '前期「開元之治」，後期安史之亂']],
    '北宋': [['宋太祖', '趙匡胤', '陳橋兵變建宋；杯酒釋兵權'], ['宋神宗', '趙頊', '任用王安石變法'], ['宋徽宗、宋欽宗', '趙佶、趙桓', '靖康之難，兩帝被金人擄走，北宋亡']],
    '南宋': [['宋高宗', '趙構', '南渡，定都臨安；岳飛被殺']],
    '元': [['元世祖', '忽必烈', '定國號為元，滅南宋']],
    '明': [['明太祖', '朱元璋', '推翻元朝，建立明朝'], ['明成祖', '朱棣', '遷都北京；派鄭和下西洋'], ['崇禎帝', '朱由檢', '末代皇帝，李自成攻破北京']],
    '清': [['順治', '福臨', '清兵入關，定都北京'], ['康熙', '玄燁', '平三藩，收臺灣'], ['雍正', '胤禛', '整頓吏治'], ['乾隆', '弘曆', '與康熙、雍正合稱「康雍乾盛世」'], ['光緒', '載湉', '戊戌變法'], ['宣統', '溥儀', '末代皇帝，辛亥革命後退位']]
  };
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
  function curBand() {
    try { var k = (typeof wkKey !== 'undefined') ? wkKey : ''; var d = k && TEXTBOOK[k]; if (!d) return ''; var m = /^(\S+)\s/.exec(d.title || ''); return m ? band(m[1]) : ''; } catch (e) { return ''; }
  }
  function close() { var o = document.getElementById('dyn-ov'); if (o) o.remove(); document.removeEventListener('keydown', onKey, true); }
  function onKey(e) {
    if (e.key !== 'Escape') return;
    e.stopPropagation(); e.preventDefault();
    var o = document.getElementById('dyn-ov');
    if (o && o.classList.contains('dyn-open')) showKings(o, ''); else close();
  }
  function showKings(ov, name) {
    var box = ov.querySelector('.dyn-k');
    ov.querySelectorAll('.dyn-c.sel').forEach(function (c) { c.classList.remove('sel'); });
    if (!name || !K[name]) { ov.classList.remove('dyn-open'); box.innerHTML = ''; return; }
    var c = ov.querySelector('.dyn-c[data-d="' + name + '"]'); if (c) c.classList.add('sel');
    ov.classList.add('dyn-open');
    box.innerHTML = '<div class="dyn-kh"><b>' + name + '</b>　重要帝王<button type="button" class="dyn-kx">收起 ✕</button></div>'
      + '<ol>' + K[name].map(function (k) { return '<li><b>' + k[0] + '</b><span class="dyn-kn">' + k[1] + '</span><span class="dyn-kt">' + k[2] + '</span></li>'; }).join('') + '</ol>';
  }
  window.dynOpen = function () {
    if (document.getElementById('dyn-ov')) { close(); return; }
    var cur = curBand(), html = '', lastG = '';
    D.forEach(function (d, i) {
      var g = d[0], has = !!K[d[1]];
      html += '<div class="dyn-c dyn-g' + ['先秦', '秦漢', '魏晉南北朝', '隋唐五代', '宋元', '明清', '民國'].indexOf(g) + (d[1] === cur ? ' dyn-cur' : '') + (has ? ' dyn-has' : '') + '" data-d="' + d[1] + '">'
        + '<span class="dyn-no">' + (i + 1) + '</span>'
        + (g !== lastG ? '<span class="dyn-gn">' + g + '</span>' : '')
        + (d[1] === cur ? '<span class="dyn-here">本課</span>' : '')
        + '<b class="dyn-n">' + d[1] + '</b><span class="dyn-y">' + d[2] + '</span>'
        + (d[3] ? '<span class="dyn-s">' + d[3] + '</span>' : '')
        + (has ? '<span class="dyn-more">帝王 ▸</span>' : '')
        + '</div>';
      lastG = g;
    });
    var ov = document.createElement('div');
    ov.id = 'dyn-ov';
    ov.innerHTML = '<div class="dyn-box" role="dialog" aria-label="朝代圖"><div class="dyn-h"><span>中國朝代順序</span><button type="button" class="dyn-x" aria-label="關閉">✕</button></div>'
      + '<div class="dyn-grid">' + html + '</div><div class="dyn-k"></div>'
      + '<div class="dyn-song">夏商與西周，東周分兩段；春秋和戰國，一統秦兩漢；三分魏蜀吳，二晉前後延；南北朝並立，隋唐五代傳；宋元明清後，皇朝至此完。</div></div>';
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.closest('.dyn-x')) { close(); return; }
      if (e.target.closest('.dyn-kx')) { showKings(ov, ''); return; }
      var c = e.target.closest('.dyn-c.dyn-has');
      if (c) showKings(ov, c.classList.contains('sel') ? '' : c.getAttribute('data-d'));
    });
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

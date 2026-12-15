(function () {
  /* V310（老師 12/15：學生歷史很弱，想多看朝代圖加強印象，放在字體滑桿那邊）
     「朝代圖」：投影模式標題列 A−／A＋ 前面一顆「朝代」、顯示設定面板字體大小下面一顆「📜 打開」。
     老師 12/15 第三輪：
     - 順序編號放左上角、不要圈圈；春秋、戰國用一個框框起來寫「東周」；五代十國寫「五代」。
     - 帝王譜不是講誰重要，是要「對照作者」：底下直接列帝王譜。預設列本課作者在世期間的皇帝（作者生卒年取課檔
       author.dynasty 裡的「365–427」），並在出生、去世那一朝標出來；課本寫「生於東晉 哀帝 興寧三年」就能對到。
       沒有生卒年的課列本課朝代整份；點上面的朝代卡可換成那一朝的帝王譜。
     朝代年代、帝王、年號都是一般歷史常識，不是教材內容；只列常用年號。樣式在 200_v310-dynasty-css.css。 */
  var D = [
    ['先秦', '夏', '約前2070–前1600'], ['先秦', '商', '前1600–前1046'], ['先秦', '西周', '前1046–前771'],
    ['先秦', '春秋', '前770–前476'], ['先秦', '戰國', '前475–前221'],
    ['秦漢', '秦', '前221–前207'], ['秦漢', '西漢', '前202–西元8'], ['秦漢', '東漢', '25–220'],
    ['魏晉南北朝', '三國', '220–280', '魏、蜀、吳'], ['魏晉南北朝', '西晉', '265–316'], ['魏晉南北朝', '東晉', '317–420', '北方：十六國'],
    ['魏晉南北朝', '南北朝', '420–589', '南朝：宋、齊、梁、陳'],
    ['隋唐五代', '隋', '581–618'], ['隋唐五代', '唐', '618–907'], ['隋唐五代', '五代', '907–960'],
    ['宋元', '北宋', '960–1127'], ['宋元', '南宋', '1127–1279'], ['宋元', '元', '1271–1368', '蒙古人建立'],
    ['明清', '明', '1368–1644'], ['明清', '清', '1644–1912', '滿人建立'], ['民國', '中華民國', '1912–']
  ];
  /* 帝王譜：[稱號, 名字, 起, 迄, 常用年號]；年份負數＝西元前 */
  var E = {
    '秦': [['秦始皇', '嬴政', -221, -210, ''], ['秦二世', '胡亥', -210, -207, '']],
    '西漢': [['高祖', '劉邦', -202, -195, ''], ['惠帝', '劉盈', -195, -188, ''], ['（呂后臨朝）', '呂雉', -188, -180, ''], ['文帝', '劉恆', -180, -157, ''], ['景帝', '劉啟', -157, -141, ''], ['武帝', '劉徹', -141, -87, '建元、元狩、太初等'], ['昭帝', '劉弗陵', -87, -74, ''], ['宣帝', '劉詢', -74, -49, ''], ['元帝', '劉奭', -49, -33, ''], ['成帝', '劉驁', -33, -7, ''], ['哀帝', '劉欣', -7, -1, ''], ['平帝', '劉衎', -1, 5, '']],
    '東漢': [['光武帝', '劉秀', 25, 57, '建武'], ['明帝', '劉莊', 57, 75, '永平'], ['章帝', '劉炟', 75, 88, '建初'], ['和帝', '劉肇', 88, 105, '永元'], ['殤帝', '劉隆', 105, 106, ''], ['安帝', '劉祜', 106, 125, ''], ['順帝', '劉保', 125, 144, ''], ['沖帝', '劉炳', 144, 145, ''], ['質帝', '劉纘', 145, 146, ''], ['桓帝', '劉志', 146, 168, ''], ['靈帝', '劉宏', 168, 189, '建寧、熹平、光和、中平'], ['少帝', '劉辯', 189, 189, ''], ['獻帝', '劉協', 189, 220, '建安']],
    '西晉': [['武帝', '司馬炎', 265, 290, '泰始、太康'], ['惠帝', '司馬衷', 290, 307, '永平、元康、永康、永寧、太安、永興'], ['懷帝', '司馬熾', 307, 313, '永嘉'], ['愍帝', '司馬鄴', 313, 316, '建興']],
    '東晉': [['元帝', '司馬睿', 317, 322, '建武、大興、永昌'], ['明帝', '司馬紹', 322, 325, '太寧'], ['成帝', '司馬衍', 325, 342, '咸和、咸康'], ['康帝', '司馬岳', 342, 344, '建元'], ['穆帝', '司馬聃', 344, 361, '永和、升平'], ['哀帝', '司馬丕', 361, 365, '隆和、興寧'], ['廢帝', '司馬奕', 365, 371, '太和'], ['簡文帝', '司馬昱', 371, 372, '咸安'], ['孝武帝', '司馬曜', 372, 396, '寧康、太元'], ['安帝', '司馬德宗', 396, 418, '隆安、元興、義熙'], ['恭帝', '司馬德文', 418, 420, '元熙']],
    '南北朝': [['宋武帝', '劉裕', 420, 422, '永初'], ['宋少帝', '劉義符', 422, 424, '景平'], ['宋文帝', '劉義隆', 424, 453, '元嘉'], ['宋孝武帝', '劉駿', 453, 464, '孝建、大明'], ['宋前廢帝', '劉子業', 464, 465, '永光、景和'], ['宋明帝', '劉彧', 465, 472, '泰始、泰豫'], ['宋後廢帝', '劉昱', 472, 477, '元徽'], ['宋順帝', '劉準', 477, 479, '昇明']],
    '隋': [['文帝', '楊堅', 581, 604, '開皇、仁壽'], ['煬帝', '楊廣', 604, 618, '大業']],
    '唐': [['高祖', '李淵', 618, 626, '武德'], ['太宗', '李世民', 626, 649, '貞觀'], ['高宗', '李治', 649, 683, '永徽等'], ['中宗', '李顯', 684, 684, '嗣聖'], ['睿宗', '李旦', 684, 690, '垂拱等'], ['武則天（周）', '武曌', 690, 705, '天授、大足等'], ['中宗（復位）', '李顯', 705, 710, '神龍、景龍'], ['睿宗（復位）', '李旦', 710, 712, '景雲、太極'], ['玄宗', '李隆基', 712, 756, '先天、開元、天寶'], ['肅宗', '李亨', 756, 762, '至德、乾元、寶應'], ['代宗', '李豫', 762, 779, '廣德、大曆'], ['德宗', '李適', 779, 805, '建中、貞元'], ['順宗', '李誦', 805, 805, '永貞'], ['憲宗', '李純', 805, 820, '元和'], ['穆宗', '李恆', 820, 824, '長慶'], ['敬宗', '李湛', 824, 827, '寶曆'], ['文宗', '李昂', 827, 840, '大和、開成'], ['武宗', '李炎', 840, 846, '會昌'], ['宣宗', '李忱', 846, 859, '大中'], ['懿宗', '李漼', 859, 873, '咸通'], ['僖宗', '李儇', 873, 888, '乾符、中和等'], ['昭宗', '李曄', 888, 904, '大順、天復等'], ['哀帝', '李柷', 904, 907, '天祐']],
    '北宋': [['太祖', '趙匡胤', 960, 976, '建隆、乾德、開寶'], ['太宗', '趙光義', 976, 997, '太平興國、雍熙、淳化等'], ['真宗', '趙恆', 997, 1022, '咸平、景德、大中祥符等'], ['仁宗', '趙禎', 1022, 1063, '天聖、景祐、慶曆、皇祐、嘉祐等'], ['英宗', '趙曙', 1063, 1067, '治平'], ['神宗', '趙頊', 1067, 1085, '熙寧、元豐'], ['哲宗', '趙煦', 1085, 1100, '元祐、紹聖、元符'], ['徽宗', '趙佶', 1100, 1125, '崇寧、大觀、政和、宣和等'], ['欽宗', '趙桓', 1125, 1127, '靖康']],
    '南宋': [['高宗', '趙構', 1127, 1162, '建炎、紹興'], ['孝宗', '趙昚', 1162, 1189, '隆興、乾道、淳熙'], ['光宗', '趙惇', 1189, 1194, '紹熙'], ['寧宗', '趙擴', 1194, 1224, '慶元、嘉泰、開禧、嘉定'], ['理宗', '趙昀', 1224, 1264, '寶慶、紹定、淳祐、景定等'], ['度宗', '趙禥', 1264, 1274, '咸淳'], ['恭帝', '趙㬎', 1274, 1276, '德祐'], ['端宗', '趙昰', 1276, 1278, '景炎'], ['帝昺', '趙昺', 1278, 1279, '祥興']],
    '明': [['太祖', '朱元璋', 1368, 1398, '洪武'], ['惠帝', '朱允炆', 1398, 1402, '建文'], ['成祖', '朱棣', 1402, 1424, '永樂'], ['仁宗', '朱高熾', 1424, 1425, '洪熙'], ['宣宗', '朱瞻基', 1425, 1435, '宣德'], ['英宗', '朱祁鎮', 1435, 1449, '正統'], ['代宗', '朱祁鈺', 1449, 1457, '景泰'], ['英宗（復位）', '朱祁鎮', 1457, 1464, '天順'], ['憲宗', '朱見深', 1464, 1487, '成化'], ['孝宗', '朱祐樘', 1487, 1505, '弘治'], ['武宗', '朱厚照', 1505, 1521, '正德'], ['世宗', '朱厚熜', 1521, 1567, '嘉靖'], ['穆宗', '朱載坖', 1567, 1572, '隆慶'], ['神宗', '朱翊鈞', 1572, 1620, '萬曆'], ['光宗', '朱常洛', 1620, 1620, '泰昌'], ['熹宗', '朱由校', 1620, 1627, '天啟'], ['思宗', '朱由檢', 1627, 1644, '崇禎']],
    '清': [['世祖', '福臨', 1644, 1661, '順治'], ['聖祖', '玄燁', 1661, 1722, '康熙'], ['世宗', '胤禛', 1722, 1735, '雍正'], ['高宗', '弘曆', 1735, 1796, '乾隆'], ['仁宗', '顒琰', 1796, 1820, '嘉慶'], ['宣宗', '旻寧', 1820, 1850, '道光'], ['文宗', '奕詝', 1850, 1861, '咸豐'], ['穆宗', '載淳', 1861, 1875, '同治'], ['德宗', '載湉', 1875, 1908, '光緒'], ['（末代）', '溥儀', 1908, 1912, '宣統']]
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
  function curInfo() {   /* {band, name, b, d}：本課朝代、作者、生卒年 */
    try {
      var k = (typeof wkKey !== 'undefined') ? wkKey : ''; var d = k && TEXTBOOK[k]; if (!d) return {};
      var m = /^(\S+)\s+(\S+?)\s*[〈《]/.exec(d.title || ''), o = { band: m ? band(m[1]) : '', name: m ? m[2] : '' };
      var y = /(前)?(\d{2,4})\s*[–-]\s*(前)?(\d{2,4})/.exec((d.author && d.author.dynasty) || '');
      if (y) { o.b = y[1] ? -y[2] : +y[2]; o.d = y[3] ? -y[4] : +y[4]; }
      return o;
    } catch (e) { return {}; }
  }
  function yr(n) { return n < 0 ? '前' + (-n) : String(n); }
  function span(a, b) { return a === b ? yr(a) : yr(a) + '–' + yr(b); }
  function rowsHtml(rows, info) {
    var bornDone = false, deadDone = false;
    return rows.map(function (r) {
      var e = r[0], tag = '';
      if (info.b != null && !bornDone && e[2] <= info.b && info.b <= e[3]) { tag += '<span class="dyn-mk">' + info.name + '生 ' + yr(info.b) + '</span>'; bornDone = true; }
      if (info.d != null && !deadDone && e[2] <= info.d && info.d <= e[3]) { tag += '<span class="dyn-mk">' + info.name + '卒 ' + yr(info.d) + '</span>'; deadDone = true; }
      var live = info.b != null && e[3] >= info.b && e[2] <= info.d;
      return '<li class="' + (live ? 'live' : '') + '"><span class="dyn-kd">' + r[1] + '</span><b>' + e[0] + '</b><span class="dyn-kn">' + e[1] + '</span><span class="dyn-ky">' + span(e[2], e[3]) + '</span>'
        + (e[4] ? '<span class="dyn-kt">' + e[4] + '</span>' : '') + tag + '</li>';
    }).join('');
  }
  function showList(ov, name) {
    var box = ov.querySelector('.dyn-k'), info = ov._info || {};
    ov.querySelectorAll('.dyn-c.sel').forEach(function (c) { c.classList.remove('sel'); });
    var rows = [], title = '';
    if (!name && info.b != null) {   /* 預設：本課作者在世期間 */
      D.forEach(function (d) { (E[d[1]] || []).forEach(function (e) { if (e[3] >= info.b && e[2] <= info.d) rows.push([e, d[1] === '南北朝' ? '南朝' : d[1]]); }); });
      title = '帝王譜　對照 ' + info.name + '（' + span(info.b, info.d) + '）';
    }
    if (!rows.length) {
      name = name || info.band;
      if (!E[name]) { box.innerHTML = '<div class="dyn-kh">帝王譜<span class="dyn-hint">點上面的朝代看帝王譜</span></div>'; return; }
      E[name].forEach(function (e) { rows.push([e, name === '南北朝' ? '南朝' : name]); });
      title = (name === '南北朝' ? '南朝 宋' : name) + '　帝王譜';
      var c = ov.querySelector('.dyn-c[data-d="' + name + '"]'); if (c) c.classList.add('sel');
    }
    box.innerHTML = '<div class="dyn-kh"><b>' + title + '</b><span class="dyn-hint">點上面的朝代可換</span>'
      + (name && info.b != null ? '<button type="button" class="dyn-kx">回到對照作者</button>' : '') + '</div>'
      + '<ol class="' + (rows.length > 15 ? 'long' : '') + (name ? ' one' : '') + '">' + rowsHtml(rows, info) + '</ol>';   /* 唐、明這種長的分四欄，投影才放得下一屏 */
  }
  function close() { var o = document.getElementById('dyn-ov'); if (o) o.remove(); document.removeEventListener('keydown', onKey, true); }
  function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); } }
  function card(d, i, cur) {
    var has = !!E[d[1]];
    return '<div class="dyn-c dyn-g' + ['先秦', '秦漢', '魏晉南北朝', '隋唐五代', '宋元', '明清', '民國'].indexOf(d[0]) + (d[1] === cur ? ' dyn-cur' : '') + (has ? ' dyn-has' : '') + '" data-d="' + d[1] + '">'
      + '<span class="dyn-no">' + (i + 1) + '</span>'
      + (d[1] === cur ? '<span class="dyn-here">本課</span>' : '')
      + '<b class="dyn-n">' + d[1] + '</b><span class="dyn-y">' + d[2] + '</span>'
      + (d[3] ? '<span class="dyn-s">' + d[3] + '</span>' : '') + '</div>';
  }
  window.dynOpen = function () {
    if (document.getElementById('dyn-ov')) { close(); return; }
    var info = curInfo(), html = '';
    for (var i = 0; i < D.length; i++) {
      if (D[i][1] === '春秋') { html += '<div class="dyn-zhou"><span class="dyn-zl">東周</span>' + card(D[i], i, info.band) + card(D[i + 1], i + 1, info.band) + '</div>'; i++; }
      else html += card(D[i], i, info.band);
    }
    var ov = document.createElement('div');
    ov.id = 'dyn-ov'; ov._info = info;
    ov.innerHTML = '<div class="dyn-box" role="dialog" aria-label="朝代圖"><div class="dyn-h"><span>中國朝代順序</span><button type="button" class="dyn-x" aria-label="關閉">✕</button></div>'
      + '<div class="dyn-grid">' + html + '</div><div class="dyn-k"></div></div>';
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.closest('.dyn-x')) { close(); return; }
      if (e.target.closest('.dyn-kx')) { showList(ov, ''); return; }
      var c = e.target.closest('.dyn-c.dyn-has');
      if (c) showList(ov, c.getAttribute('data-d'));
    });
    showList(ov, '');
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

(function () {
  'use strict';
  /* V372 左側課單照冊分（老師 12/30）
     - 高職：翰林／龍騰切換。主版本照冊排，另一版有、主版本沒有的課，列在同一冊的「補充」。高中：龍騰一到五冊。
     - 每課標「部定」（高中標「15篇」）「選讀」「白話」；上面一排可以只看其中一類。
     - 還沒有課文頁的課顯示成淡色、不能點；課檔做好就自動變成可以點。
     - 原本三份課單（015 initWenxuePage 的 WK_14／WK_EXTRA／WK_PROSE）不動，只是藏起來；沒排進任何一冊的課會列在最後的「其他」，不會不見。
     - 切換的只是課次排法，課文內容是同一份。
     加課：一課一行「課次|篇名|類別|課檔的課名」。課檔課名和篇名一樣時第四格可以省略。
     類別：b 高中 15 篇、c 古文、m 白話、a 應用文（不標）。高職的「部定」看課檔有沒有在 WK_14。
     課次依據：docs/課文盤點/各版本課次對照表（翰林第二、四、六冊是 114 下的排法；第四冊第 9 課照 115 版〈天工開物選〉）。 */
  var H = ['翰林', [
    '1|身為魚販|m;2|世說新語選|c;3|師說|c;4|珍珠奶茶|m;5|臺灣最美麗的火車線|m;6|論語選—侍坐|c|論語選—子路曾皙冉有公西華侍坐;7|樂府詩選—長干行|c;8|茫茫人海中的一名女孩|m;9|桃花源記|c;10|極短篇小說選|m',
    '1|人定勝天|m;2|岳陽樓記|c;3|現代詩選|m|現代詩選（翰林二）;4|孟子選—性善之四端|c;5|郁離子選|c;6|鬼頭刀|m;7|唐詩選|c;8|咖啡隨想錄|m;9|種樹郭橐駝傳|c;10|髻|m',
    '1|廚房裡的包容，只要努力工作就不會餓死|m;2|夢溪筆談選|c;3|現代詩選|m|現代詩選（翰林三）;4|蒹葭|c|詩經;5|漁父|c;6|孔乙己|m;7|燭之武退秦師|c;8|青春跟著時間慢慢飛|m;9|賈探春敏慧興利|c|紅樓夢;10|在爛泥溝渠中仰望星空|m',
    '1|翡冷翠在下雨|m;2|庖丁解牛|c;3|我的太魯閣|m;4|赤壁賦|c;5|出走與回家|m;6|大同與小康|c;7|詞選|c;8|恆久的滋味|m;9|天工開物選|c|天工開物;10|一桿「稱仔」|m',
    '1|艾之味|m;2|蘭亭集序|c;3|現代詩選|m|現代詩選（翰林五）;4|曲選|c;5|臺煤減稅片|c;5|清代臺灣鐵路|c;6|鴻門宴|c;7|雁門關外，蕭峯捨命退遼兵|m;8|應用文|a|應用文（翰林五）',
    '1|目送|m;2|勞山道士|c;3|漸|m;4|夜夜笙歌馬赫坡|m;5|重生：大愛|m;6|玩偶之家|m;7|那晚的月光|m;8|應用文|a|應用文（翰林六）'
  ]];
  var L = ['龍騰', [
    '1|AI時代，有思想的人生更出色|m;2|世說新語選|c;3|師說|c;4|論牛肉麵|m;5|詠物篇|m;6|桃花源記|c;7|論孟選|c;8|孔乙己|m;9|樂府詩選—長干行|c;9|樂府詩選—飲馬長城窟行|c;10|牛仔褲|m;11|如何做一個自我要求的讀者|m;12|化不可能為可能|m',
    '1|髻|m;2|范進中舉|c;3|醉翁亭記|c;4|水經|m;5|種樹郭橐駝傳|c;6|我有一個夢|m;7|夢溪筆談選|c;8|郁離子選|c;9|現代詩選|m|現代詩選（龍騰二）;10|死去活來|m;11|小畢的故事|m;12|現代詩選（自學）|m|現代詩選（龍騰二自學）',
    '1|岳陽樓記|c;2|飛魚的呼喚|m;3|礦村行|m;4|燭之武退秦師|c;5|散戲|m;6|賈探春敏慧興利|c|紅樓夢;7|結核|m;8|近體詩選|c;9|出師表|c;10|隔閡|m;11|臺灣最美麗的火車線|m;12|山．城草木疏：綠活筆記選|m',
    '1|蒹葭|c|詩經;2|漁父|c;3|天才夢|m;4|蘭亭集序|c;5|聽說|m;6|天工開物選|c|天工開物;7|鬼頭刀|m;8|赤壁賦|c;9|現代詩選|m|現代詩選（龍騰四）;10|生活美學的起點|m|生活美學的起點（龍騰四）;11|食物、農夫與我們的餐桌|m;12|現代詩選（自學）|m|現代詩選（龍騰四自學）',
    '1|鴻門宴|c;2|翡冷翠在下雨|m;3|肚痛帖|m;4|一桿「稱仔」|m;5|臺煤減稅片|c;5|清代臺灣鐵路|c;6|反正不會為了一株苦苓樹|m;7|詞曲選|c;8|如何享受尼克|m;9|方文山：給我時間，就可以憑空生出一個世界|m',
    '1|庖丁解牛|c;2|神鵰重劍|m;3|蜘蛛之絲|m;4|現代詩選|m|現代詩選（龍騰六）;5|生活美學的起點|m|生活美學的起點（龍騰六）;6|第九味|m;7|目送|m;8|山海經傳|m;9|高處眼亮|m'
  ]];
  var S = ['高中', [
    '1|桃花源記|b;2|再別康橋|m;3|樂府古詩選|c;4|小王子與狐狸|m;5|師說|b;6|發現事理的樂趣|m;7|范進中舉|c;8|孔乙己|m;9|髻|m;10|項脊軒志|b;11|煤炭堆上的黃蝴蝶|m;12|論語選讀|c',
    '1|醉翁亭記|c;2|水證據|m;3|晚遊六橋待月記|b|晚由六橋待月記;4|玉山去來|m;5|丁挽|m;6|唐宋詩選|c;7|一桿「稱仔」|m;8|臺灣女性古典詩文選—畫菊自序|b;9|天才夢|m;10|劉姥姥進大觀園|c;11|我們都失智|m;12|孟子選讀|c',
    '1|飛魚季|m;2|出師表|b;3|兩個孔明的文化玄機|m;4|勞山道士|b;5|散戲|m;6|赤壁賦|b;7|扼口|m;8|詞選|c|詞選（高中）;9|新詩選|m|新詩選（高中三）;10|燭之武退秦師|b;11|真愛|m;12|墨韓選讀|c',
    '1|大同與小康|b;2|第九味|m;3|虬髯客傳|b;4|潛藏在認知裡的「錯誤知識」|m;5|諫逐客書|b;6|壯遊|m;7|曲選|c|曲選（高中）;8|和好的藝術|m;9|戰士，乾杯！|m;10|鹿港乘桴記|b;11|池上日記|m;12|老莊選讀|c',
    '1|鴻門宴|b;2|勸和論|b;3|新詩選|m|新詩選（高中五）;4|雲裡找門|m;5|先秦韻文選|c;6|一點六米寬的樓梯|m;7|在迷宮中仰望星斗|m;8|馮諼客孟嘗君|c;9|竹藪中|m;10|好奇的眼睛|m'
  ]];
  var CN = '一二三四五六';
  [H, L, S].forEach(function (b) {
    b[1] = b[1].map(function (v) { return v.split(';').map(function (x) { x = x.split('|'); return { no: x[0], name: x[1], t: x[2], k: x[3] || x[1] }; }); });
  });

  function get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var ver = get('site_ver', 'h') === 'l' ? 'l' : 'h', only = '', box = null;
  var shut = {}; try { shut = JSON.parse(get('site_books', '')) || {}; } catch (e) {}   /* 收合狀態：{ 'voc1': 1 收、0 開 }；沒記錄時前兩冊打開 */

  function sen() { return SITE_MODE === 'sen'; }
  function ready(k) { var d = TEXTBOOK[k]; return !!d && ((d.textPages && d.textPages.length > 0) || String(d.content || '').indexOf('（製作中）') < 0); }
  function kind(x) { return !sen() && WK_14.indexOf(x.k) >= 0 ? 'b' : x.t; }
  function closed(id, v) { return id in shut ? !!shut[id] : v > 1; }
  function el(tag, cls, text) { var x = document.createElement(tag); if (cls) x.className = cls; if (text) x.textContent = text; return x; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }

  /* 這個模式要排哪些：[{ name 冊名, id 收合用, items, sup 補充課次, supName }] */
  function plan() {
    var m = sen() ? S : ver === 'l' ? L : H, o = sen() ? null : ver === 'l' ? H : L, has = {}, out;
    m[1].forEach(function (v) { v.forEach(function (x) { has[x.k] = 1; }); });
    out = m[1].map(function (v, i) {
      return { name: (sen() ? '高中' : '') + '第' + CN[i] + '冊', id: (sen() ? 'sen' : 'voc') + (i + 1), v: i, items: v,
        sup: o ? o[1][i].filter(function (x) { return !has[x.k]; }) : [], supName: o ? '補充・' + o[0] : '' };
    });
    if (!sen()) {   /* 網站有、兩版六冊都沒有的課（高中才有的、龍騰課外選文） */
      out.forEach(function (g) { g.sup.forEach(function (x) { has[x.k] = 1; }); });
      var rest = [].concat(WK_14, WK_EXTRA, WK_PROSE).filter(function (k) { return !has[k] && TEXTBOOK[k]; })
        .map(function (k) { return { no: '', name: wkName(k), t: WK_PROSE.indexOf(k) >= 0 ? 'm' : 'c', k: k }; });
      if (rest.length) out.push({ name: '其他', id: 'voc0', v: 9, items: rest, sup: [], supName: '' });
    }
    return out;
  }
  function row(x, prev) {
    var ok = ready(x.k), t = kind(x), b = btn('wenxue-nav-item bk-item' + (ok ? '' : ' bk-wait'), '', function () { showWenxue(x.k); });
    b.dataset.k = x.k; b.disabled = !ok; if (!ok) b.title = '還沒有課文頁';
    b.appendChild(el('span', 'bk-no', x.no && prev && prev.no === x.no ? '' : x.no)); b.appendChild(el('span', 'bk-name', x.name));
    if (t !== 'a') b.appendChild(el('span', 'bk-tag bk-' + t, t === 'b' ? (sen() ? '15篇' : '部定') : t === 'c' ? '選讀' : '白話'));
    return b;
  }
  function draw() {
    if (!box) return;
    box.textContent = '';
    if (!sen()) {
      var sw = el('div', 'bk-ver bk-ui');
      [['h', '翰林'], ['l', '龍騰']].forEach(function (a) {
        var b = btn(ver === a[0] ? 'on' : '', a[1], function () { ver = a[0]; put('site_ver', ver); apply(); }); b.setAttribute('aria-pressed', ver === a[0]); sw.appendChild(b);
      });
      box.appendChild(sw);
    }
    var ch = el('div', 'bk-chips bk-ui');
    [['', '全部'], ['b', sen() ? '15篇' : '部定14篇'], ['c', '選讀古文'], ['m', '白話文']].forEach(function (a) {
      var b = btn(only === a[0] ? 'on' : '', a[1], function () { only = a[0]; draw(); mark(); }); b.setAttribute('aria-pressed', only === a[0]); ch.appendChild(b);
    });
    box.appendChild(ch);
    var fit = function (x) { return !only || kind(x) === only; };
    plan().forEach(function (g) {
      var a = g.items.filter(fit), s = g.sup.filter(fit); if (!a.length && !s.length) return;
      var fold = !only && closed(g.id, g.v), sec = el('div', 'bk-vol' + (fold ? ' bk-shut' : ''));
      if (only) sec.appendChild(el('div', 'bk-head', g.name));
      else {
        var h = btn('bk-head bk-ui', g.name, function () { var s = sec.classList.toggle('bk-shut'); shut[g.id] = s ? 1 : 0; put('site_books', JSON.stringify(shut)); h.setAttribute('aria-expanded', !s); });
        h.setAttribute('aria-expanded', !fold); sec.appendChild(h);
      }
      var list = el('div', 'bk-list'); sec.appendChild(list);
      a.forEach(function (x, i) { list.appendChild(row(x, a[i - 1])); });
      if (s.length) { list.appendChild(el('div', 'bk-sup', g.supName)); s.forEach(function (x, i) { list.appendChild(row(x, s[i - 1])); }); }
      box.appendChild(sec);
    });
  }
  function options() {   /* 下拉選單：只換課文，作文那些選項不動 */
    var sel = document.getElementById('wk-text-select'); if (!sel || !sel.options.length) return;
    var now = sel.value, voc = {};
    WK_14.concat(WK_EXTRA, WK_PROSE).forEach(function (k) { voc[k] = 1; });
    [].slice.call(sel.options).forEach(function (o) { if (voc[o.value]) o.remove(); });
    [].slice.call(sel.querySelectorAll('.bk-opt')).forEach(function (g) { g.remove(); });
    var f = document.createDocumentFragment();
    plan().forEach(function (g) {
      [[g.name, g.items], [g.name + '　' + g.supName, g.sup]].forEach(function (p) {
        var r = p[1].filter(function (x) { return ready(x.k); }); if (!r.length) return;
        var og = document.createElement('optgroup'); og.label = p[0]; og.className = 'bk-opt';
        r.forEach(function (x) { var o = el('option', '', (x.no ? x.no + '　' : '') + x.name); o.value = x.k; og.appendChild(o); });
        f.appendChild(og);
      });
    });
    sel.insertBefore(f, sel.options[0].nextSibling);
    sel.value = wkKey || now; if (sel.selectedIndex < 0) sel.value = '';
  }
  function mark() {
    if (!box) return;
    box.querySelectorAll('.bk-item').forEach(function (b) {
      var on = b.dataset.k === wkKey; b.classList.toggle('active', on);
      if (on) { var v = b.closest('.bk-shut'); if (v) { v.classList.remove('bk-shut'); v.querySelector('.bk-head').setAttribute('aria-expanded', true); } }   /* 開的課在收起來的那一冊：打開給人看 */
    });
    var sel = document.getElementById('wk-text-select'); if (sel && sel.selectedIndex < 0) sel.value = '';
  }
  function build() {
    var first = document.getElementById('wenxue-list'); if (!first) return;
    box = el('div'); box.id = 'bk-lists';
    ['wenxue-list', 'wenxue-extra-list', 'wenxue-prose-list'].forEach(function (id) {   /* 原本的三份課單藏起來 */
      var x = document.getElementById(id); if (!x) return;
      x.classList.add('bk-old'); if (x.previousElementSibling) x.previousElementSibling.classList.add('bk-old');
    });
    first.parentNode.insertBefore(box, first.parentNode.firstChild);
  }
  function apply() { if (!box) build(); if (!box) return; draw(); options(); mark(); }
  var _set = setMode; setMode = function () { var r = _set.apply(this, arguments); only = ''; apply(); return r; };
  var _show = showWenxue; showWenxue = function () { var r = _show.apply(this, arguments); mark(); return r; };
  window.addEventListener('load', function () { setTimeout(apply, 0); });
})();

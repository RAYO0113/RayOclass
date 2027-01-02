/* 課文畫卷設定：〈天工開物〉。引擎＝hj/index.html；開法 hj/index.html?l=tiangong。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/16.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '天工開物',
  file: '16',
  maxCol: 13,
  clauseCol: true,
  author: { dynasty: '明', name: '宋應星' },
  leadArt: {},
  pans: [
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'tiangong/s01' }   /* 各地的人帶著貨物來往買賣 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'tiangong/s02' },   /* 富貴人家坐車出遠門 */
        { from: 1, img: 'tiangong/s03' },   /* 小販背著貨物去賣 */
        { from: 2, img: 'tiangong/s04' },   /* 南方行船，北方行車 */
        { from: 4, img: 'tiangong/s05' }   /* 造車船的工匠，沒有人祭拜 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'tiangong/s06' },   /* 大船航行在平靜的大海 */
        { from: 1, img: 'tiangong/s07' },   /* 列子駕著輕風飛行 */
        { from: 2, img: 'tiangong/s08' }   /* 奚仲造車 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'tiangong/s09' },   /* 夜裡點著油燈工作 */
        { from: 1, img: 'tiangong/s10' }   /* 織女燒柴織布，書生靠雪光讀書 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'tiangong/s11' },   /* 結滿果實的草木 */
        { from: 1, img: 'tiangong/s12' }   /* 用木石榨油，油流出來 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'tiangong/s13' },   /* 車和船載著重物遠行 */
        { from: 1, img: 'tiangong/s14' },   /* 給車軸上油、用油填補船縫 */
        { from: 3, img: 'tiangong/s15' }   /* 鐵鍋炒菜，嬰兒啼哭 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'tiangong/s16' },   /* 一卷書從古代傳到現代、從中原傳到遠方 */
        { from: 1, img: 'tiangong/s17' }   /* 後來的人捧著書閱讀 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'tiangong/s18' },   /* 老師口頭教學生 */
        { from: 1, img: 'tiangong/s19' },   /* 拿著文書傳達命令 */
        { from: 2, img: 'tiangong/s20' }   /* 讀書人和百姓都在用紙 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'tiangong/s21' },   /* 砍竹子，去掉青皮，做出白紙 */
        { from: 1, img: 'tiangong/s22' },   /* 印書、糊窗、包裝 */
        { from: 2, img: 'tiangong/s23' }   /* 一代一代的人改進造紙 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：備課用書補充注釋、段旨、句意，課本應用練習 1、2，老師 PPT（飲水思源）；其餘（互通有無、如履平地、好逸惡勞、巧奪天工、負重致遠、補苴罅漏、雷厲風行、汗牛充棟、源遠流長、老死不相往來）為 Claude 依文意補；解釋與字音：教育部《重編國語辭典修訂本》；「錙銖必較」「釜底抽薪」參照課本詳解；坐、菹沮俎：備課用書「形音義辨析」；列子、御泠風、織女燃薪、楮先生、蔡倫、西漢紙：備課用書補充注釋與補充資料；殺青：課本題解',
  zy: {
    '0-0': [['來往貿遷', '互通有無　互相交換，滿足各自的需要。', '成語']],
    '0-1': [['各居而老死', '老死不相往來　原本指住得很近，卻到死都不往來。後來指彼此不打交道。出自《老子》。', '成語']],
    '1-1': [['坐窮負販', '「坐」當「因為」的例子：李白〈長干行〉「坐愁紅顏老」、杜牧〈山行〉「停車坐愛楓林晚」。', '補充']],
    '1-4': [['始造舟車者', '飲水思源　比喻不忘本。', '成語'], ['尸祝', '越俎ㄗㄨˇ代庖ㄆㄠˊ　主持祭祀的人放下祭器，代替廚師下廚。比喻超出自己的職分，代替別人做事。原文裡主持祭祀的人就是「尸祝」。', '成語']],
    '2-0': [['如平地', '如履ㄌㄩˇ平地　好像走在平地上一樣。比喻事情進行順利，輕易無阻。', '成語']],
    '2-1': [['列子', '《列子》書中有很多寓言，例如愚公移山、杞ㄑㄧˇ人憂天、歧ㄑㄧˊ路亡羊。', '補充'], ['御泠風', '出自《莊子．逍遙遊》：列子乘著風飛行，輕飄飄的，出去十五天才回來。', '補充']],
    '3-0': [['繼晷', '焚膏繼晷ㄍㄨㄟˇ　點油燈接著白天的日光。形容夜以繼日地勤讀，不懈怠。', '成語'], ['好勞而惡逸', '好ㄏㄠˋ逸惡ㄨˋ勞　貪圖安逸，憎惡勞動。　注意：課文是「好勞而惡逸」，順序相反。', '成語']],
    '3-1': [['織女燃薪', '三國時的薛ㄒㄩㄝ靈芸ㄩㄣˊ，家裡貧窮，晚上燒麻蒿ㄏㄠ來照明，工作到深夜。', '補充'], ['映雪', '映雪囊ㄋㄤˊ螢ㄧㄥˊ　孫康靠雪光讀書，車胤ㄧㄣˋ靠螢火蟲的光讀書。形容在艱困的環境中勤奮讀書。', '成語']],
    '4-2': [['人巧', '巧奪天工　雖然是人工製造，但是精巧勝過天然。比喻人工巧妙神奇。', '成語']],
    '5-0': [['負重致遠', '負重致遠　比喻能夠擔負重責大任。這裡用字面的意思：把重物運到遠方。', '成語']],
    '5-1': [['一銖', '錙ㄗ銖ㄓㄨ必較　連很少的錢、很小的事情，都非常計較。', '成語'], ['罅完', '補苴ㄐㄩ罅ㄒㄧㄚˋ漏ㄌㄡˋ　補好裂縫，堵住漏洞。比喻彌補事物的缺失。', '成語']],
    '5-3': [['菹蔬', '長得很像的字：「菹」ㄐㄩ是醃菜；「沮」ㄐㄩˇ喪，意志消沉；刀「俎」ㄗㄨˇ，砧ㄓㄣ板。', '補充'], ['釜', '釜ㄈㄨˇ底抽薪ㄒㄧㄣ　從鍋底抽掉柴火。比喻從根本上解決問題。', '成語']],
    '6-0': [['華達夷', '無遠弗ㄈㄨˊ屆ㄐㄧㄝˋ　無論多遠，沒有不能到達的地方。', '成語']],
    '7-1': [['風行', '雷厲ㄌㄧˋ風行　像打雷一樣猛烈，像颳風一樣快。比喻執行政令嚴格迅速。', '成語'], ['冰釋', '渙ㄏㄨㄢˋ然冰釋　像冰塊遇熱融化。比喻疑慮、誤會，一下子完全消除。', '成語']],
    '7-2': [['楮先生', '出自韓愈〈毛穎ㄧㄥˇ傳〉。韓愈把毛筆和紙都寫成人：「毛穎」是毛筆，「楮先生」是紙。', '補充']],
    '8-0': [['殺其青', '「殺青」原本指製作竹簡：先用火烤，再刮去青皮。後來也指著作定稿，或電影、電視劇拍完。這一篇借來指造紙。', '補充']],
    '8-1': [['萬卷', '汗牛充棟ㄉㄨㄥˋ　形容書籍極多。', '成語']],
    '8-2': [['開於上古', '源遠流長　水的源頭很遠，流經的路程很長。比喻歷史悠久。', '成語'], ['漢、晉時人', '東漢的蔡倫改用樹皮、破布、麻頭、魚網造紙，成本大幅降低。但是考古發現，西漢就有紙了。', '補充']]
  },
  extras: {
    1: [
      { type: 'page', name: '人和貨物，為什麼需要舟車？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.45} #sheet table.sy td,#sheet table.sy th{padding:.6em .5em;text-align:center;vertical-align:middle;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.7em} #sheet table.sy td,#sheet table.sy th{padding:.4em .2em}}</style><table class="sy"><tr><th>點開看</th><th>課文怎麼說</th><th>意思是什麼</th></tr><tr><th>人</th><td class="blk" onclick="this.classList.toggle(\'on\')">行畏周行</td><td class="blk" onclick="this.classList.toggle(\'on\')">要出門，怕走遠路</td></tr><tr><th>貨物</th><td class="blk" onclick="this.classList.toggle(\'on\')">坐窮負販</td><td class="blk" onclick="this.classList.toggle(\'on\')">當地缺少，要運來賣</td></tr><tr><th>辦法</th><td class="blk" onclick="this.classList.toggle(\'on\')">南資舟而北資車</td><td class="blk" onclick="this.classList.toggle(\'on\')">靠船和車，互通有無</td></tr></table>',
        noteSrc: '課文〈舟車緒言〉第二段；分「載人、運貨」兩路＝113 統測第 10 題魚骨圖與備課用書句意；「互通有無」＝同題答案' }
    ],
    5: [
      { type: 'page', name: '油從哪裡來？用到哪裡去？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.4em .5em;text-align:center;vertical-align:middle;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.7em} #sheet table.sy td,#sheet table.sy th{padding:.4em .2em}}</style><table class="sy"><tr><th>點開看</th><th>課文怎麼說</th><th>意思是什麼</th></tr><tr><th>材料</th><td class="blk" onclick="this.classList.toggle(\'on\')">草木之實</td><td class="blk" onclick="this.classList.toggle(\'on\')">芝麻、油菜籽、茶籽</td></tr><tr><th>方法</th><td class="blk" onclick="this.classList.toggle(\'on\')">假媒水火，<br>憑藉木石</td><td class="blk" onclick="this.classList.toggle(\'on\')">炒香、壓碎、蒸熟，<br>再用木頭敲打出油</td></tr><tr><th>用途</th><td class="blk" onclick="this.classList.toggle(\'on\')">斯其功用，<br>一端而已哉</td><td class="blk" onclick="this.classList.toggle(\'on\')">點燈、潤滑車輪、<br>填補船縫、炒菜</td></tr></table>',
        noteSrc: '材料、方法、用途三欄＝課本應用練習 5；芝麻、油菜籽、茶籽與榨油步驟＝龍騰課本「傳統榨油術簡介」；四種用途＝備課用書「教學問題引導」6' }
    ],
    8: [
      { type: 'page', name: '竹子變成紙的五個步驟',
        body: '<style>#sheet .zz input{position:absolute;opacity:0;pointer-events:none} #sheet .zz .bs{display:flex;gap:.3em} #sheet .zz label{flex:1;text-align:center;padding:.1em 0;font-size:.95em;line-height:1.35;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);font-weight:700;cursor:pointer} #sheet .zz svg{width:100%;max-height:39vh;font-family:inherit;display:block;margin:.3em 0 0} #sheet .zz svg g.s{display:none} #sheet .zz p{margin:.15em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none;line-height:1.5} #sheet .zz .c0{display:block} #sheet .zz .tp-ruby{font-size:.55em} #sheet .zz input:checked~svg .s0,#sheet .zz input:checked~.c0{display:none}#zz1:checked~svg .s1{display:inline!important} #zz1:checked~.c1{display:block!important} #zz1:checked~.bs label[for=zz1]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)} #zz2:checked~svg .s2{display:inline!important} #zz2:checked~.c2{display:block!important} #zz2:checked~.bs label[for=zz2]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)} #zz3:checked~svg .s3{display:inline!important} #zz3:checked~.c3{display:block!important} #zz3:checked~.bs label[for=zz3]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)} #zz4:checked~svg .s4{display:inline!important} #zz4:checked~.c4{display:block!important} #zz4:checked~.bs label[for=zz4]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)} #zz5:checked~svg .s5{display:inline!important} #zz5:checked~.c5{display:block!important} #zz5:checked~.bs label[for=zz5]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)} </style><div class="zz"><input type="radio" name="zz" id="zz1"><input type="radio" name="zz" id="zz2"><input type="radio" name="zz" id="zz3"><input type="radio" name="zz" id="zz4"><input type="radio" name="zz" id="zz5"><div class="bs"><label for="zz1">①<br>斬竹漂塘</label><label for="zz2">②<br>煮楻足火</label><label for="zz3">③<br>蕩料入簾</label><label for="zz4">④<br>覆簾壓紙</label><label for="zz5">⑤<br>透火焙乾</label></div><svg viewBox="0 0 1000 360" role="img" aria-label="用竹子造紙的五個步驟"><g fill="none" stroke="currentColor" stroke-width="4"><g class="s0" stroke="none" fill="currentColor" font-size="74" font-weight="700" text-anchor="middle"><text x="190" y="205">竹子</text><text x="500" y="205" fill="var(--rk-zhu)">→ ？ →</text><text x="810" y="205">白紙</text></g><g class="s s1"><g stroke="var(--rk-pi-yi)" stroke-width="16" stroke-linecap="round"><path d="M70 330 V40 M125 330 V70 M180 330 V50"/></g><g fill="var(--rk-pi-yi)" stroke="none"><path d="M70 60 q55 -30 80 6 q-50 6 -80 -6 Z M125 110 q-55 -26 -84 10 q52 6 84 -10 Z M180 90 q55 -26 84 10 q-52 6 -84 -10 Z M180 170 q-50 -26 -78 8 q48 8 78 -8 Z"/></g><ellipse cx="620" cy="235" rx="340" ry="118" fill="var(--rk-pi-zy)" fill-opacity=".22" stroke="var(--rk-pi-zy)" stroke-width="4"/><g stroke="var(--rk-pi-yi)" stroke-linecap="round"><path d="M420 190 h360" stroke-width="24"/></g><path d="M510 177 v26 M600 177 v26 M690 177 v26" stroke="var(--rk-card)" stroke-width="4"/><g stroke="var(--rk-pi-yi)" stroke-linecap="round"><path d="M450 232 h380" stroke-width="24"/></g><path d="M545 219 v26 M640 219 v26 M735 219 v26" stroke="var(--rk-card)" stroke-width="4"/><g stroke="var(--rk-pi-yi)" stroke-linecap="round"><path d="M400 274 h350" stroke-width="24"/></g><path d="M487 261 v26 M575 261 v26 M662 261 v26" stroke="var(--rk-card)" stroke-width="4"/><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="620" y="85">竹子泡在水塘</text></g><g class="s s2"><path d="M250 340 Q270 215 500 215 Q730 215 750 340 Z" fill="var(--rk-mute)" fill-opacity=".35"/><path d="M365 60 L385 225 H615 L635 60 Z" fill="var(--rk-card)"/><path d="M412 60 l8 165 M456 60 l4 165 M500 60 v165 M544 60 l-4 165 M588 60 l-8 165"/><path d="M370 105 H630 M379 180 H621" stroke-width="9"/><ellipse cx="500" cy="60" rx="135" ry="26" fill="var(--rk-pi-yi)" fill-opacity=".45"/><path d="M430 340 Q430 262 500 262 Q570 262 570 340 Z" fill="var(--rk-card)"/><path transform="translate(475 338) scale(0.6)" d="M0 0 C-42 -6 -40 -50 -14 -76 C-12 -56 0 -56 2 -100 C34 -72 44 -14 0 0 Z" fill="var(--rk-zhu)"/><path transform="translate(525 338) scale(0.68)" d="M0 0 C-42 -6 -40 -50 -14 -76 C-12 -56 0 -56 2 -100 C34 -72 44 -14 0 0 Z" fill="var(--rk-zhu)"/><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="200" y="120">大木桶</text><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="800" y="320">大火</text></g><g class="s s3"><path d="M240 235 H760 V345 H240 Z" fill="var(--rk-card)"/><path d="M242 252 Q370 236 500 252 T758 252 V343 H242 Z" fill="var(--rk-pi-zy)" fill-opacity=".22" stroke="none"/><path d="M330 70 H700 L640 165 H270 Z" fill="var(--rk-card)" stroke-width="7"/><path d="M360 70 l-60 95 M390 70 l-60 95 M420 70 l-60 95 M450 70 l-60 95 M480 70 l-60 95 M510 70 l-60 95 M540 70 l-60 95 M570 70 l-60 95 M600 70 l-60 95 M630 70 l-60 95 M660 70 l-60 95 M690 70 l-60 95" stroke-width="2"/><path d="M320 180 q-13 22 0 30 q13 -8 0 -30 Z" fill="var(--rk-pi-zy)" stroke="none"/><path d="M410 180 q-13 22 0 30 q13 -8 0 -30 Z" fill="var(--rk-pi-zy)" stroke="none"/><path d="M500 180 q-13 22 0 30 q13 -8 0 -30 Z" fill="var(--rk-pi-zy)" stroke="none"/><path d="M590 180 q-13 22 0 30 q13 -8 0 -30 Z" fill="var(--rk-pi-zy)" stroke="none"/><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="165" y="130">竹簾</text><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="500" y="328">紙漿</text></g><g class="s s4"><path d="M330 215 H670 V335 H330 Z" fill="var(--rk-card)"/><path d="M330 231 H670 M330 246 H670 M330 261 H670 M330 276 H670 M330 291 H670 M330 306 H670 M330 321 H670" stroke-width="2"/><rect x="290" y="183" width="420" height="32" rx="6" fill="var(--rk-mute)" fill-opacity=".45"/><path d="M385 183 Q370 85 455 72 Q560 48 610 105 Q640 150 612 183 Z" fill="var(--rk-mute)" fill-opacity=".75"/><path d="M295 250 q-13 22 0 30 q13 -8 0 -30 Z" fill="var(--rk-pi-zy)" stroke="none"/><path d="M278 295 q-13 22 0 30 q13 -8 0 -30 Z" fill="var(--rk-pi-zy)" stroke="none"/><path d="M705 250 q-13 22 0 30 q13 -8 0 -30 Z" fill="var(--rk-pi-zy)" stroke="none"/><path d="M722 295 q-13 22 0 30 q13 -8 0 -30 Z" fill="var(--rk-pi-zy)" stroke="none"/><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="170" y="215">木板</text><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="790" y="120">石頭</text><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="160" y="310">紙膜</text></g><g class="s s5"><rect x="250" y="35" width="560" height="305" fill="var(--rk-mute)" fill-opacity=".25"/><path d="M250 96 H810 M250 157 H810 M250 218 H810 M250 279 H810 M330 35 v61 M470 35 v61 M610 35 v61 M750 35 v61 M270 157 v61 M410 157 v61 M550 157 v61 M690 157 v61 M330 279 v61 M470 279 v61 M610 279 v61 M750 279 v61" stroke-width="2"/><g fill="rgb(var(--rk-paper))"><rect x="300" y="75" width="190" height="175"/><rect x="560" y="75" width="190" height="175"/></g><path transform="translate(150 335) scale(1.25)" d="M0 0 C-42 -6 -40 -50 -14 -76 C-12 -56 0 -56 2 -100 C34 -72 44 -14 0 0 Z" fill="var(--rk-zhu)"/><path transform="translate(205 338) scale(0.9)" d="M0 0 C-42 -6 -40 -50 -14 -76 C-12 -56 0 -56 2 -100 C34 -72 44 -14 0 0 Z" fill="var(--rk-zhu)"/><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="395" y="178">紙膜</text><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="655" y="178">紙膜</text><text fill="currentColor" stroke="none" font-size="46" font-weight="700" text-anchor="middle" x="890" y="200">火牆</text></g></g></svg><p class="c0">點步驟，看竹子怎麼變成紙</p><p class="c1">砍下竹子，泡在水塘，讓竹子吸飽水</p><p class="c2">「楻」唸<span class="tp-ruby"><span class="tp-ruby-col"><span class="tp-ruby-char">ㄏ</span><span class="tp-ruby-char">ㄨ</span><span class="tp-ruby-char">ㄤ</span></span><span class="tp-ruby-tone">ˊ</span></span>。用大火煮爛，煮成紙漿</p><p class="c3">用竹簾撈起紙漿，濾掉水，成為紙膜</p><p class="c4">紙膜疊好，壓上木板和石頭，擠出水</p><p class="c5">「焙」唸<span class="tp-ruby"><span class="tp-ruby-col"><span class="tp-ruby-char">ㄅ</span><span class="tp-ruby-char">ㄟ</span></span><span class="tp-ruby-tone">ˋ</span></span>。貼在爐火邊烘乾，揭下就是紙</p></div>',
        noteSrc: '課本應用練習 8 與詳解（斬竹漂塘→煮楻足火→蕩料入簾→覆簾壓紙→透火焙乾）；圖為 Claude 照課本插圖重畫的示意簡圖；「楻」的注音查漢典' },
      { type: 'page', name: '三篇緒言比一比',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.3} #sheet table.sy td,#sheet table.sy th{padding:.28em .5em;text-align:center;vertical-align:middle;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.7em} #sheet table.sy td,#sheet table.sy th{padding:.4em .2em}}</style><table class="sy"><tr><th>點開看</th><th>有什麼用</th><th>作者想說什麼</th></tr><tr><th>舟車</th><td class="blk" onclick="this.classList.toggle(\'on\')">載人、運貨</td><td class="blk" onclick="this.classList.toggle(\'on\')">發明的人值得尊敬</td></tr><tr><th>膏液・油</th><td class="blk" onclick="this.classList.toggle(\'on\')">照明、交通、炒菜</td><td class="blk" onclick="this.classList.toggle(\'on\')">取油的人很聰明</td></tr><tr><th>殺青・紙</th><td class="blk" onclick="this.classList.toggle(\'on\')">傳知識、傳命令</td><td class="blk" onclick="this.classList.toggle(\'on\')">不是一個人的功勞</td></tr></table>',
        noteSrc: '課本題解、備課用書結構表（引言、事例、省思）與段旨' }
    ]
  },
  asks: {
    0: [
      { at: 1, kind: 'open', q: '人沒辦法只靠自己過日子。作者認為，大家靠什麼連在一起？',
        a: '・來往貿遷：人來人往，買賣貨物<br>・要來往，就要靠船和車<br><b>沒有交流，就沒有社會。</b>',
        src: '16.js 第1段第2行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' }
    ],
    1: [
      { at: 3, kind: 'open', q: '有了船和車，生活有什麼不一樣？',
        a: '・人：出遠門比較輕鬆<br>・貨物：缺少的東西，有人運來賣<br>・城市繁榮，國家強盛<br><b>人和貨物動起來，國家才有活力。</b>',
        src: '16.js 第2段第4行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' },
      { at: 4, kind: 'open', q: '作者為什麼替發明舟車的人抱不平？',
        a: '・舟車帶來方便，也讓國家繁榮<br>・發明的人，卻沒有得到後人的崇敬<br><b>大家都在用，卻沒有人記得是誰發明的。</b>',
        src: '16.js 第2段第5行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' }
    ],
    2: [
      { at: 2, kind: 'open', q: '作者為什麼說奚仲這些人是「神人」？',
        a: '・他們讓社會進步，經濟繁榮<br>・他們讓人有了乘風飛行的感覺<br><b>發明交通工具，貢獻很大，也很神奇。</b>',
        src: '16.js 第3段第3行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' }
    ],
    3: [
      { at: 1, kind: 'open', q: '以前的人晚上要做事，用什麼照明？效果好嗎？',
        a: '・織女燒柴，書生靠雪光<br>・幫助不大，有心也很難做成事<br><b>所以需要更好的照明方法：用油點燈。</b>',
        src: '16.js 第4段第2行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' }
    ],
    4: [
      { at: 2, kind: 'open', q: '「天工」是大自然的資源，「開物」是人去開發。這一段，哪裡是天工？哪裡是開物？',
        a: '・天工：草木之實，其中蘊藏膏液<br>・開物：假媒水火，憑藉木石，而後傾注而出<br><b>大自然有材料，人有技術，才有油可以用。</b>',
        src: '16.js 第5段第3行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' }
    ],
    5: [
      { at: 3, kind: 'open', q: '作者為什麼拿「嬰兒沒有奶喝」，比喻炒菜沒有油？',
        a: '・嬰兒不能沒有奶<br>・日常生活也不能沒有油<br><b>用大家都懂的事，說明油有多重要。</b>',
        src: '16.js 第6段第4行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' },
      { at: 4, kind: 'open', q: '回頭找一找：油有哪四種用途？',
        a: '・照明：點油燈<br>・潤滑車軸，讓車輪轉動<br>・填補船身的縫隙<br>・炒菜<br><b>照明、交通、飲食，都要用油。</b>',
        src: '16.js 第6段第5行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' }
    ],
    6: [
      { at: 1, kind: 'open', q: '紙讓知識跨越了哪兩種距離？',
        a: '・時間：古傳今，從古代到現代<br>・空間：華達夷，從中原到遠方<br><b>沒見過面的人，也能讀到前人的想法。</b>',
        src: '16.js 第7段第2行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' }
    ],
    7: [
      { at: 2, kind: 'open', q: '哪些人、做什麼事，會用到紙？',
        a: '・國君：把命令傳給人民<br>・老師：教導學生<br>・立約的人：留下憑證<br><b>聰明的人、愚鈍的人，都要靠紙。</b>',
        src: '16.js 第8段第3行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' }
    ],
    8: [
      { at: 1, kind: 'open', q: '紙除了印書，還能做什麼？',
        a: '・精細的紙：印書，記下各家的思想<br>・粗糙的紙：糊窗戶擋風、包裝物品<br><b>紙的質地不同，用途也不同。</b>',
        src: '16.js 第9段第2行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' },
      { at: 2, kind: 'open', q: '很多人說「紙是蔡倫發明的」。作者同意嗎？',
        a: '・不同意：事已開於上古，很早就會造紙<br>・漢、晉的人是改良造紙，不是發明<br><b>造紙靠一代代改進，不是一個人的功勞。</b>',
        src: '16.js 第9段第3行 ask（備課用書「教學問題引導」1～11 為主，問法改成口語；「天工、開物」一題出自課本題解與老師 PPT；「替發明的人抱不平」「紙跨越哪兩種距離」「哪些人用紙」出自備課用書句意、段旨與結構表）' }
    ],
    end: [
      { kind: 'open', q: '三篇緒言的寫法，有什麼相同的地方？',
        a: '・都用「宋子曰」開頭，提出自己的看法<br>・都先發問，讓讀者想一想這項技術有多重要<br><b>先問問題，再說道理，讀者印象更深。</b>',
        src: '備課用書「教學問題引導」12、寫作技巧（一）（三）；小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '車船、油、紙，到了今天有什麼新的發展？',
        a: '・車船：速度更快，有了飛機，還能到外太空<br>・油：取油更快，種類更多，也成為能源<br>・紙：更精美，石頭也能做紙，還能做衣服<br><b>今天的方便，也是一代一代的人改進來的。</b>',
        src: '課本「問題討論」一＋備課用書答案；小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '你喜歡看紙本書，還是用手機、平板看書？為什麼？',
        a: '・紙本：不耗電，眼睛較不累，不容易分心<br>・數位：攜帶方便，不占空間，容易分享<br><b>沒有標準答案，說得出理由就好。</b>',
        src: '課本「問題討論」二＋備課用書答案；小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

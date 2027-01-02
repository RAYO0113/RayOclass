/* 課文畫卷設定：〈論語選—子路曾皙冉有公西華侍坐〉。引擎＝hj/index.html；開法 hj/index.html?l=shizuo。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/01.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '論語選—子路曾皙冉有公西華侍坐',
  file: '01',
  maxCol: 11,
  clauseCol: true,
  author: { dynasty: '論語', name: '先進篇' },
  leadArt: {},
  pans: [
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'shizuo/s01' },   /* 四位弟子陪孔子坐著 */
        { from: 1, img: 'shizuo/s02' }   /* 孔子問志 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'shizuo/s03' },   /* 千乘之國夾在大國之間 */
        { from: 1, img: 'shizuo/s04' },   /* 子路說三年有成 */
        { from: 2, img: 'shizuo/s05' }   /* 孔子微微一笑 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'shizuo/s06' },   /* 冉有答：小國，使民富足 */
        { from: 2, img: 'shizuo/s07' }   /* 禮樂等待君子 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'shizuo/s08' },   /* 公西華答：願意學 */
        { from: 2, img: 'shizuo/s09' }   /* 宗廟典禮上的小相 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'shizuo/s10' },   /* 瑟聲漸弱，曾皙放下瑟起身 */
        { from: 3, img: 'shizuo/s11' },   /* 暮春，沂水邊，舞雩臺，唱著歌回家 */
        { from: 4, img: 'shizuo/s12' }   /* 孔子長嘆，贊同曾皙 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'shizuo/s13' },   /* 三人離開，曾皙留下來問 */
        { from: 4, img: 'shizuo/s14' },   /* 孔子說為什麼笑子路 */
        { from: 5, img: 'shizuo/s15' }   /* 小國也是國家，典禮也是大事 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：時不我與、退避三舍、哂納見備課用書形音義辨析與題目，當仁不讓、循循善誘出自《論語》，其餘為 Claude 依文意補；解釋與字音：教育部《重編國語辭典修訂本》；侍坐／侍立／侍側、會同、暮春、舞雩：備課用書補注；「何以」另解：備課用書引朱熹注；饑饉：〈賈探春敏慧興利〉備課用書補注',
  zy: {
    '0-0': [['侍坐', '侍立：孔子坐，弟子站在旁邊。侍坐：孔子和弟子都坐著。侍側：弟子有的坐，有的站。', '補充']],
    '0-1': [['毋吾以也', '循ㄒㄩㄣˊ循善誘　一步一步引導別人學習。出自《論語．子罕》。', '成語']],
    '0-2': [['不吾知也', '懷才不遇　有才能，卻不受重用。', '成語'], ['何以', '另有一說：「何以」是「怎麼」，全句是「那麼你們要怎麼做呢」。', '補充']],
    '1-0': [['率爾', '率爾操觚ㄍㄨ　不多考慮就動筆寫，比喻草率作文。', '成語'], ['師旅', '內憂外患　國家內部的動亂和外敵的侵擾。子路說的國家：外有戰爭，內有饑荒。', '成語'], ['饑饉', '穀物沒有收成叫「饑」，蔬菜沒有收成叫「饉」。', '補充']],
    '1-2': [['哂', '哂ㄕㄣˇ納　送禮時，請人收下的客氣話，也說「笑納」。', '成語']],
    '3-1': [['願學焉', '虛懷若谷　心胸像山谷一樣寬廣，形容為人謙虛，能接納別人的意見。', '成語']],
    '3-2': [['會同', '諸侯按時去見天子叫「會」，大家一起去見天子叫「同」。', '補充']],
    '4-1': [['鼓瑟', '膠ㄐㄧㄠ柱鼓瑟ㄙㄜˋ　把瑟的弦柱黏住再彈，音調就不能改。比喻頑固，不知變通。', '成語'], ['舍瑟', '退避三舍ㄕㄜˋ　比喻主動讓步，不和人爭。一舍是三十里。', '成語']],
    '4-3': [['莫春', '暮春、季春、春末，意思相近，都是農曆三月。', '補充'], ['冠者', '弱冠ㄍㄨㄢˋ　男子二十歲左右。', '成語'], ['舞雩', '舞雩一帶種了很多樹，可以乘涼。', '補充']],
    '4-4': [['與', '時不我與ㄩˇ　時間不等人，比喻錯失時機，後悔莫及。這裡的「與」是等待。', '成語']],
    '5-4': [['讓', '當仁不讓　遇到應該做的事，主動承擔，不推讓。出自《論語．衛靈公》。', '成語']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '翰林 技高國文(1) 補充講義〈論語選〉（課檔 01.js handoutV2）：第一、三段＝參、修辭「倒裝」P.70；第五段＝貳、形音義比較「一字多音・與」P.70；第六段＝（一）文本透視鏡 P.68、（二）文本異世界 P.69',
  hbPage: { 0: 'P.70', 2: 'P.70', 4: 'P.70', 5: 'P.68-69' },
  hb: {
    0: ['一日長乎爾→{1|長乎爾一日}',
        '毋吾以也→{2|毋以吾也}',
        '不吾知也→不知吾也',
        '則何以哉→則以何哉'],
    2: ['可使足民→{3|可使民足}'],
    4: ['一字多音：與',
        '{1|ㄩˇ}　贊同、讚許：吾「與」點也',
        '{2|ㄩˊ}　通「歟」：唯赤則非邦也「與」',
        '{3|ㄩˋ}　參加：參「與」'],
    5: ['強調{1|禮讓}：為國以{2|禮}，其言不讓',
        '孔子的回答均針對「{3|其言不讓}」',
        '核心：「{1|志}」；中心思想：治國以{2|禮}',
        '文體：{3|語錄}體']
  },
  extras: {
    3: [
      { type: 'page', name: '三個人怎麼說自己的能力？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .5em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap}</style><table class="sy"><tr><th></th><th>想為國家做什麼</th><th>開口怎麼說</th></tr><tr><th>子路</th><td class="blk" onclick="this.classList.toggle(\'on\')">使人民有勇、知方</td><td class="blk" onclick="this.classList.toggle(\'on\')">由也為之</td></tr><tr><th>冉有</th><td class="blk" onclick="this.classList.toggle(\'on\')">使人民富足</td><td class="blk" onclick="this.classList.toggle(\'on\')">求也為之</td></tr><tr><th>公西華</th><td class="blk" onclick="this.classList.toggle(\'on\')">參與宗廟、會同的禮儀</td><td class="blk" onclick="this.classList.toggle(\'on\')">非曰能之，願學焉</td></tr></table>',
        noteSrc: '01.js 第四段「本段統整」表（老師已上線）' }
    ],
    4: [
      { type: 'page', name: '年紀和說話的順序',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .5em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap}</style><table class="sy"><tr><th>弟子</th><th>比孔子小幾歲</th><th>第幾個說</th></tr><tr><th>子路</th><td>九歲</td><td class="blk" onclick="this.classList.toggle(\'on\')">一</td></tr><tr><th>曾皙</th><td>二十多歲</td><td class="blk" onclick="this.classList.toggle(\'on\')">四（他在鼓瑟）</td></tr><tr><th>冉有</th><td>二十九歲</td><td class="blk" onclick="this.classList.toggle(\'on\')">二</td></tr><tr><th>公西華</th><td>四十二歲</td><td class="blk" onclick="this.classList.toggle(\'on\')">三</td></tr></table>',
        noteSrc: '年齡：課本注釋 1～4；「此時才問年紀第二大的曾皙」：課檔 01.js 第五段句意' },
      { type: 'page', name: '「志」的兩種說法',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .5em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap}</style><table class="sy"><tr><th></th><th>子路、冉有、公西華</th><th>曾皙</th></tr><tr><th>說的是</th><td class="blk" onclick="this.classList.toggle(\'on\')">想承擔的政務</td><td class="blk" onclick="this.classList.toggle(\'on\')">嚮往的生活</td></tr><tr><th>從哪裡說起</th><td class="blk" onclick="this.classList.toggle(\'on\')">治理工作</td><td class="blk" onclick="this.classList.toggle(\'on\')">生活景象</td></tr><tr><th>強調</th><td class="blk" onclick="this.classList.toggle(\'on\')">怎麼做</td><td class="blk" onclick="this.classList.toggle(\'on\')">想過什麼樣的生活</td></tr></table>',
        noteSrc: '01.js 第五段「本段統整」表（老師已上線）' }
    ]
  },
  asks: {
    0: [
      { at: 2, kind: 'open', q: '孔子問「如或知爾，則何以哉」，是在問什麼？',
        a: '・如或知爾：如果有人了解你、願意任用你<br>・則何以哉：你要怎麼做？<br><b>孔子問的是每個人的志向。</b>',
        src: '01.js 第1段 qa（老師已上線的課堂提問）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '子路的國家遇到什麼困難？',
        a: '・夾在大國之間<br>・外患：戰爭（師旅）<br>・內憂：饑荒（饑饉）<br><b>內憂外患都有，處境非常艱難。</b>',
        src: '01.js 第2段 qa（老師已上線的課堂提問）' },
      { at: 1, kind: 'open', q: '子路想在三年內做到什麼？',
        a: '・有勇：人民有勇氣<br>・知方：人民懂得禮義<br><b>困難這麼大，卻說三年就能做到，看得出他很有自信。</b>',
        src: '01.js 第2段 qa（老師已上線的課堂提問）' },
      { at: 2, kind: 'open', q: '孔子為什麼「哂」子路？先猜猜看。',
        a: '・看子路怎麼開口：「率爾而對」<br>・看他說的話：「由也為之」<br><b>先記下你的猜測，第六段孔子會自己說。</b>',
        src: '01.js 第2段 qa（老師已上線的課堂提問）' }
    ],
    2: [
      { at: 1, kind: 'open', q: '冉有和子路，哪裡不同？',
        a: '・國家：子路說千乘之國；冉有說方六、七十，甚至五、六十里的小國<br>・目標：子路要有勇、知方；冉有要使人民富足<br><b>冉有說的國家比較小，目標也不一樣。</b>',
        src: '01.js 第3段 qa（老師已上線的課堂提問）' },
      { at: 2, kind: 'open', q: '禮樂，冉有交給誰？',
        a: '・以俟君子：等待有才德的君子來推行<br>・他自己負責使人民富足<br><b>他只說自己做得到的，態度謙退。</b>',
        src: '01.js 第3段 qa（老師已上線的課堂提問）' }
    ],
    3: [
      { at: 1, kind: 'open', q: '「非曰能之，願學焉」是什麼態度？',
        a: '・不說自己已經能做到<br>・只說願意學習<br><b>「能」換成「學」，更加謙虛。</b>',
        src: '01.js 第4段 qa（老師已上線的課堂提問）' },
      { at: 2, kind: 'open', q: '公西華想做什麼？',
        a: '・場合：宗廟祭祀、諸侯會同的典禮<br>・工作：小相，協助引導、贊禮<br><b>他想參與國家的禮儀大事，卻只說做「小」相。</b>',
        src: '01.js 第4段 qa（老師已上線的課堂提問）' }
    ],
    4: [
      { at: 1, kind: 'open', q: '曾皙和子路，回答前的動作哪裡不同？',
        a: '・子路：率爾而對，搶先回答<br>・曾皙：鼓瑟希，鏗爾，舍瑟而作<br><b>曾皙停下來、放下瑟、起身才回答，可以推論他比較從容。</b>',
        src: '01.js 第5段 qa（老師已上線的課堂提問）' },
      { at: 2, kind: 'open', q: '曾皙說「異乎三子者之撰」，孔子怎麼回應？',
        a: '・何傷乎：說說無妨<br>・亦各言其志也：本來就是各說各的志向<br><b>孔子鼓勵他放心說。</b>',
        src: '01.js 第5段 qa（老師已上線的課堂提問）' },
      { at: 3, kind: 'open', q: '曾皙描繪的是什麼畫面？',
        a: '・時間：暮春<br>・人物：大人和孩子<br>・活動：到沂水邊洗浴，在舞雩乘涼，唱著歌回家<br><b>大家一起過著安定、和樂的生活。</b>',
        src: '01.js 第5段 qa（老師已上線的課堂提問）' },
      { at: 3, kind: 'open', q: '曾皙沒有談治國，為什麼也算「志」？',
        a: '・前三人：受任後想承擔的政務<br>・曾皙：自己嚮往的生活<br><b>志向也可以是想過的生活，不一定是官職。</b>',
        src: '01.js 第5段 qa（老師已上線的課堂提問）' },
      { at: 4, kind: 'open', q: '孔子為什麼說「吾與點也」？',
        a: '・與：贊同<br>・曾皙描繪的，像禮樂治理下的太平社會<br><b>寄寓了孔子對禮樂教化、太平盛世的期待。</b>',
        src: '01.js 第5段 qa（老師已上線的課堂提問）' }
    ],
    5: [
      { at: 4, kind: 'open', q: '孔子笑子路，笑的是什麼？',
        a: '・為國以禮：治國要講禮<br>・其言不讓：子路說話卻不謙讓<br><b>笑的是態度，不是能力。</b>',
        src: '01.js 第6段 qa（老師已上線的課堂提問）' },
      { at: 8, kind: 'open', q: '孔子否定冉有、公西華了嗎？',
        a: '・冉有：小國也是國家<br>・公西華：宗廟會同也是諸侯的大事，「小相」只是謙稱<br><b>沒有，他們說的也都是治國大事。</b>',
        src: '01.js 第6段 qa（老師已上線的課堂提問）' }
    ],
    end: [
      { kind: 'open', q: '如果有人願意重用你——四個人各從什麼地方想起？',
        a: '・子路：我有能力解決什麼問題？<br>・冉有：我能負責到什麼程度？<br>・公西華：我想在哪個領域貢獻自己？<br>・曾皙：我理想中的生活是什麼樣子？<br><b>四種想法都可以是「志」；你會從哪一種想起？</b>',
        src: '01.js 全課統整⑯（老師已上線的課堂提問）；小結論後半句為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '這一篇讀起來像小說，作者怎麼安排場景？',
        a: '・開頭：「侍坐」點出大家坐在一起<br>・一半：「鼓瑟希」，才知道一直有人在彈瑟<br>・最後：「三子者出，曾皙後」，五個人變成兩個人<br><b>全文用對話寫成，場景卻一直在變。</b>',
        src: '備課用書「教學問題引導」第 7 題（課後統整）；縮短' },
      { kind: 'open', q: '從這一篇，看得出孔子怎麼教學生？',
        a: '・循循善誘：先說不要在意年紀，讓學生敢說<br>・因材施教：對子路微笑，對曾皙讚許<br>・用問答的方式，讓學生想自己的志向<br><b>他先聽每個人說完，最後才說明原因。</b>',
        src: '備課用書「教學問題引導」第 8 題（課後統整）；小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

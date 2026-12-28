/* 課文畫卷設定：〈紅樓夢〉。引擎＝hj/index.html；開法 hj/index.html?l=honglou。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/17.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '紅樓夢',
  file: '17',
  maxCol: 13,
  clauseCol: true,
  author: { dynasty: '清代', name: '曹雪芹' },
  leadArt: {},
  ttl: '賈探春敏慧興利',
  folds: { '0-1': ['只有丫鬟、婆子諸'], '1-1': ['竟沒看見朱夫子'], '2-1': ['這園子只算'], '2-4': ['揀出幾個本分老誠、'], '4-0': ['便和李紈命人將'], '4-3': ['一年這些玩的', '大小雀鳥的糧食'], '4-6': ['況他老頭子和他兒子'], '5-0': ['蘅蕪苑和怡紅院', '這兩處大地方'], '5-1': ['如今香料鋪', '並大市大廟賣的'], '5-3': ['還有一帶籬芭上'], '5-5': ['跟寶姑娘的', '上回他還採了些', '晒乾了編成'], '5-9': ['我倒替你們想出一個人來——'], '6-1': ['這如今我們'] },
  pans: [
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'honglou/s01' },   /* 平兒往探春處來 */
        { from: 2, img: 'honglou/s02' }   /* 姊妹三人議論家務 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'honglou/s03' },   /* 寶釵拿不自棄文取笑探春 */
        { from: 6, img: 'honglou/s04' },   /* 探春引姬子回嘴 */
        { from: 11, img: 'honglou/s05' }   /* 李紈打斷，寶釵說學問便是正事 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'honglou/s06' },   /* 探春提出辦法：揀出老媽媽 */
        { from: 6, img: 'honglou/s07' },   /* 說出四個好處 */
        { from: 11, img: 'honglou/s08' },   /* 寶釵看字畫，邊聽邊點頭 */
        { from: 14, img: 'honglou/s09' }   /* 平兒替鳳姐說話 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'honglou/s10' },   /* 寶釵摸著平兒的臉笑 */
        { from: 6, img: 'honglou/s11' },   /* 一枝花也不許掐 */
        { from: 9, img: 'honglou/s12' }   /* 探春請平兒回鳳姐 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'honglou/s13' },   /* 查園中婆子的名單 */
        { from: 2, img: 'honglou/s14' },   /* 婆子爭著要竹子、稻地 */
        { from: 5, img: 'honglou/s15' }   /* 指著名冊選人 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'honglou/s16' },   /* 蘅蕪苑的香草、怡紅院的花 */
        { from: 4, img: 'honglou/s17' },   /* 鶯兒的娘會編花籃 */
        { from: 9, img: 'honglou/s18' },   /* 改用老葉媽 */
        { from: 16, img: 'honglou/s19' }   /* 用筆圈出人名 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'honglou/s20' },   /* 賬房剝一層皮 */
        { from: 5, img: 'honglou/s21' },   /* 寶釵：裡頭也不用歸賬 */
        { from: 10, img: 'honglou/s22' }   /* 一年省下四百兩 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '「利慾薰心」「不亢不卑」「暴殄天物」課文注釋已有，不重放。斷章取義、見利忘義：課文用語；中飽私囊、利益均霑、知人善任、物盡其用、人盡其才、開源節流：課本賞析與備課用書問答用語；紈褲子弟、未雨綢繆、伶牙俐齒、八面玲瓏、興利除弊、虎頭蛇尾、瓜田李下為 Claude 依文意補；解釋與字音：教育部《重編國語辭典修訂本》；「姬子」壓過孔朱、「竊」、所有權和管理權：老師 PPT 備忘；「多蠱」「抓他乖」：龍騰課本注釋；饑饉、金銀藤：備課用書補注',
  zy: {
    '1-0': [['膏粱紈綺', '紈褲ㄎㄨˋ子弟　浮華、不懂人生甘苦的富家子弟。「膏粱子弟」意思相近。', '成語']],
    '1-7': [['姬子', '「姬」是周朝天子的姓。探春編出這個書名，是故意用周公壓過寶釵說的朱子、孔子。', '補充'], ['竊堯舜之詞', '另有一說：「竊」是盜用，這裡指嘴上說的，不是心裡想的。', '補充']],
    '1-8': [['斷章取義', '斷章取義　只取文章或談話的某一句，不管整篇原來的意思。', '成語']],
    '2-4': [['本分老誠', '知人善任　能看出人才，並依照專長任用。', '成語']],
    '2-7': [['不至作踐', '物盡其用　讓一切東西發揮最大的功效。', '成語']],
    '2-10': [['以補不足', '開源節流　開發財源，節省支出。', '成語']],
    '2-11': [['三年之內', '未雨綢ㄔㄡˊ繆ㄇㄡˊ　還沒下雨就先把窩巢修好。比喻事先準備，防患未然。', '成語'], ['饑饉', '穀物沒有收成叫「饑」，蔬菜沒有收成叫「饉」。', '補充']],
    '2-13': [['使之以權', '另有一說：李紈的話把兩種權分開：園子還是賈府的（所有權），交給老媽媽去管（管理權）。', '補充']],
    '3-1': [['一套一個樣子', '伶ㄌㄧㄥˊ牙俐ㄌㄧˋ齒　形容人口才好，很會說話。', '成語']],
    '3-8': [['不和也變和了', '八面玲瓏　形容人處世圓滑，面面俱到。', '成語']],
    '3-12': [['多蠱多妒', '龍騰：「多蠱」是多疑。', '補充'], ['抓他乖', '龍騰：自己搶先行動，讓別人出醜。', '補充']],
    '3-14': [['好事', '興利除弊ㄅㄧˋ　振興有利的事，革除有害的事。標題「敏慧興利」的「興利」就是這個意思。', '成語']],
    '4-4': [['怠於終', '虎頭蛇尾　老虎頭大，蛇尾巴小。比喻做事有始無終。', '成語']],
    '4-6': [['代代都是管打掃竹子', '人盡其才　每個人都能充分發揮自己的才能。', '成語']],
    '5-3': [['金銀藤', '就是金銀花，也叫忍冬：花剛開是白色，後來轉成金黃色；冬天也不凋謝。', '補充']],
    '5-8': [['看小了', '瓜田李下　比喻容易引起懷疑的場合。', '成語']],
    '5-14': [['見利忘義', '見利忘義　看見有利可圖，就不顧道義。', '成語']],
    '6-0': [['剝一層皮', '中飽私囊ㄋㄤˊ　經手公款時，用不正當的手段從中牟ㄇㄡˊ利，裝進自己的口袋。', '成語']],
    '6-9': [['包了去', '利益均霑ㄓㄢ　大家共同分享利益。', '成語']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '翰林 技高國文(3) 補充講義〈賈探春敏慧興利〉（一）文本透視鏡（解答版 T/紅樓夢/jy.txt）；①②③⑧⑨ 原題勾選、④～⑦ 原題選代號，這裡直接寫字。講義的分段和課本略有不同，這裡照課文內容放到對應的段落。頁碼：檔案看不出本表在哪一頁，先不標',
  hb: {
    0: ['借鏡：賴大家花園的財政改革方式是{1|承包取利}'],
    1: ['著眼於利弊：{2|探春}',
        '輔之以學問：{3|寶釵}'],
    2: ['{4|使之以權}：專人收什料理',
        '{5|物盡其用}：不至作踐，白辜負了東西',
        '{6|動之以利}：老媽媽們也可借此小補',
        '{7|節省開支}：省了這些花兒匠……的工費'],
    3: ['監管修理，出面說明的人：{8|平兒}',
        '「我們奶奶雖有此心，也未必好出口」',
        '「這樣好事，奶奶豈有不依的」'],
    5: ['用葉媽，不用{9|鶯兒}的娘：避免圖利自己人之嫌',
        '又共仝斟酌出幾人來，俱是他四人素昔冷眼取中的'],
    6: ['避免年終算賬歸錢，又剝一層皮',
        '裡頭也不用歸賬：誰領這一分的，就攬一宗事去',
        '每年可省下四百兩銀子']
  },
  extras: {
    0: [
      { type: 'page', name: '先認識這五個人',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.24em .5em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap}</style><table class="sy"><tr><th>人物</th><th>點開看：她是誰</th></tr><tr><th>賈探春</th><td class="blk" onclick="this.classList.toggle(\'on\')">寶玉的妹妹，精明果決</td></tr><tr><th>薛寶釵</th><td class="blk" onclick="this.classList.toggle(\'on\')">寶玉的表姊，處事圓融</td></tr><tr><th>李紈</th><td class="blk" onclick="this.classList.toggle(\'on\')">寶玉的大嫂，溫柔敦厚</td></tr><tr><th>鳳姐</th><td class="blk" onclick="this.classList.toggle(\'on\')">原本的管家，正在養病</td></tr><tr><th>平兒</th><td class="blk" onclick="this.classList.toggle(\'on\')">鳳姐的心腹丫鬟，替她傳話</td></tr></table>',
        noteSrc: '課本題解、注釋 1、2、6；李紈、平兒的個性：課本賞析二' }
    ],
    5: [
      { type: 'page', name: '誰來管？為什麼選她？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .5em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap}</style><table class="sy"><tr><th>管什麼</th><th>交給誰</th><th>為什麼</th></tr><tr><th>竹子</th><td class="blk" onclick="this.classList.toggle(\'on\')">老祝媽</td><td class="blk" onclick="this.classList.toggle(\'on\')">丈夫和兒子代代管竹子</td></tr><tr><th>菜和稻</th><td class="blk" onclick="this.classList.toggle(\'on\')">老田媽</td><td class="blk" onclick="this.classList.toggle(\'on\')">本來就會種田</td></tr><tr><th>香草</th><td class="blk" onclick="this.classList.toggle(\'on\')">老葉媽</td><td class="blk" onclick="this.classList.toggle(\'on\')">誠實，又能請教鶯兒的娘</td></tr></table>',
        noteSrc: '課文第五、六段；「適才任用」「避免圖利自己人」：備課用書段析' }
    ],
    6: [
      { type: 'page', name: '錢要怎麼走？',
        body: '<style>#sheet .hlm label{display:inline-block;padding:.12em .8em;margin:0 .4em .2em 0;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);font-weight:700;cursor:pointer} #sheet .hlm input{position:absolute;opacity:0;pointer-events:none} #sheet .hlm svg{width:100%;max-height:43vh;font-family:inherit;display:block} #sheet .hlm svg .rt{opacity:0;transition:opacity .4s} #sheet .hlm p{margin:.2em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none} #sheet .hlm .c0{display:block} #sheet .hlm input:checked~.c0{display:none} #hm1:checked~svg .r1,#hm2:checked~svg .r2,#hm3:checked~svg .r3{opacity:1!important} #hm1:checked~.c1,#hm2:checked~.c2,#hm3:checked~.c3{display:block!important} #hm1:checked~label[for=hm1],#hm2:checked~label[for=hm2],#hm3:checked~label[for=hm3]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)}</style><div class="hlm"><input type="radio" name="hm" id="hm1"><input type="radio" name="hm" id="hm2"><input type="radio" name="hm" id="hm3"><label for="hm1">老規矩</label><label for="hm2">探春的辦法</label><label for="hm3">寶釵的辦法</label><svg viewBox="0 0 1000 340" role="img" aria-label="承包的老媽媽把錢交出去的三種走法"><defs><marker id="hma" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="var(--rk-zhu)"/></marker></defs><g fill="none" stroke="var(--rk-zhu)" stroke-width="8" stroke-linecap="round"><path class="rt r1" d="M205 178 L385 88" marker-end="url(#hma)"/><path class="rt r1" d="M612 88 L752 158" marker-end="url(#hma)"/><path class="rt r2" d="M250 220 L738 220" marker-end="url(#hma)"/><path class="rt r3" d="M250 220 L738 220" stroke-dasharray="2 20" marker-end="url(#hma)"/></g><g fill="var(--rk-card)" stroke="currentColor" stroke-width="4"><rect x="20" y="180" width="225" height="84" rx="14"/><rect x="395" y="30" width="210" height="84" rx="14"/><rect x="750" y="180" width="230" height="84" rx="14"/></g><g fill="currentColor" font-size="40" font-weight="700" text-anchor="middle"><text x="132" y="236">老媽媽</text><text x="500" y="86">賬房</text><text x="865" y="236">大觀園</text></g><g fill="var(--rk-zhu)" font-size="36" font-weight="700" text-anchor="middle"><text class="rt r1" x="500" y="160">先拿走一份</text><text class="rt r2" x="494" y="200">交錢</text><text class="rt r3" x="494" y="200">頭油、胭粉、掃帚、飼料</text></g></svg><p class="c0">點一種辦法，看錢往哪裡走</p><p class="c1">經過賬房，又被剝一層皮</p><p class="c2">不經過賬房，直接交到園子裡；但有人多、有人少，會計較</p><p class="c3">不用交錢，直接供應用品：一年省下四百兩</p></div>',
        noteSrc: '課文第七段；示意圖為 Claude 畫' },
      { type: 'page', name: '探春和寶釵，哪裡不一樣？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .5em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap}</style><table class="sy"><tr><th></th><th>探春</th><th>寶釵</th></tr><tr><th>想法</th><td class="blk" onclick="this.classList.toggle(\'on\')">管錢就會看重利</td><td class="blk" onclick="this.classList.toggle(\'on\')">求利也要講道理</td></tr><tr><th>做法</th><td class="blk" onclick="this.classList.toggle(\'on\')">承包，專人管理</td><td class="blk" onclick="this.classList.toggle(\'on\')">不歸賬，大家有好處</td></tr><tr><th>作風</th><td class="blk" onclick="this.classList.toggle(\'on\')">果決，有魄力</td><td class="blk" onclick="this.classList.toggle(\'on\')">周到，得人心</td></tr></table>',
        noteSrc: '課本「問題討論」一＋備課用書答案（縮短）' }
    ]
  },
  asks: {
    0: [
      { at: 3, kind: 'open', q: '賴大家花園裡的「事故」，是什麼事？',
        a: '・把花園裡的物產包給別人管<br>・每年從中拿到利潤<br><b>這裡的「事故」是「事情」，不是意外。</b>',
        src: '17.js 第1段第4行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' }
    ],
    1: [
      { at: 7, kind: 'open', q: '探春搬出「姬子」這段話，想說什麼？',
        a: '・有權勢的人追求利益<br>・往往顧不到仁義<br><b>姬子是虛構的人，這句話是探春借來開玩笑的。</b>',
        src: '17.js 第2段第8行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' },
      { at: 13, kind: 'open', q: '寶釵說「學問中便是正事」，她在提醒什麼？',
        a: '・做事要有道理、有標準<br>・不能只想著賺錢<br><b>探春看重「利」，寶釵提醒她別忘了「義」。</b>',
        src: '17.js 第2段第14行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' }
    ],
    2: [
      { at: 2, kind: 'open', q: '探春為什麼不學賴大家，直接把東西賣掉賺錢？',
        a: '・顯得小氣，有損賈府的體面<br>・改成用園子的收益，貼補園子的開銷<br><b>要省錢，也要顧到面子。</b>',
        src: '17.js 第3段第3行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' },
      { at: 10, kind: 'open', q: '探春的做法是什麼？有哪四個好處？',
        a: '・做法：挑老媽媽，把園子分給她們管<br>・①專人負責　②物盡其用<br>・③做的人有收入　④省下工錢<br><b>一個辦法，開源和節流都做到了。</b>',
        src: '17.js 第3段第11行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' },
      { at: 15, kind: 'open', q: '鳳姐為什麼不好開口？',
        a: '・姑娘們就住在園子裡<br>・為了省錢派人看管，她們不方便，賈府也沒面子<br><b>平兒把「沒做」說成「有苦衷」，替鳳姐顧了面子。</b>',
        src: '17.js 第3段第16行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' }
    ],
    3: [
      { at: 8, kind: 'open', q: '平兒的「遠愁」和「近慮」，是擔心什麼？',
        a: '・遠愁：以後管園子的人和小丫鬟吵架，姑娘們埋怨鳳姐<br>・近慮：眼前鳳姐的面子<br><b>以後的事、眼前的人，她都想到了。</b>',
        src: '17.js 第4段第9行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' },
      { at: 8, kind: 'open', q: '為什麼說平兒「不亢不卑」？',
        a: '・不亢：不得意的說「鳳姐早就想到了」<br>・不卑：也不一直討好探春<br><b>對兩邊都尊重，話說得剛剛好。</b>',
        src: '17.js 第4段第9行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' },
      { at: 12, kind: 'open', q: '探春為什麼一定要平兒先告訴鳳姐？',
        a: '・表示尊重：家本來是鳳姐管的<br>・免得誤會：以為探春要跟她比本事、挑她毛病<br><b>事情要做對，人也要顧到。</b>',
        src: '17.js 第4段第13行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' }
    ],
    4: [
      { at: 4, kind: 'open', q: '寶釵這兩句話，在提醒探春什麼？',
        a: '・開頭熱心的人，不一定能做到最後<br>・話說得漂亮的人，可能只想要利益<br><b>大話不能全信，要看專長來選人。</b>',
        src: '17.js 第5段第5行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' }
    ],
    5: [
      { at: 3, kind: 'open', q: '蘅蕪苑和怡紅院，有什麼東西可以賣錢？',
        a: '・蘅蕪苑：香料、香草<br>・怡紅院：玫瑰等花草，晒乾賣到茶葉鋪、藥鋪<br><b>看起來只是好看的東西，也能變成收入。</b>',
        src: '17.js 第6段第4行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' },
      { at: 8, kind: 'open', q: '鶯兒的媽媽最懂香草，寶釵為什麼不用她？',
        a: '・鶯兒是寶釵的丫鬟，算是自己人<br>・別人會覺得寶釵有私心<br><b>能力夠還不夠，還要避開嫌疑。</b>',
        src: '17.js 第6段第9行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' }
    ],
    6: [
      { at: 4, kind: 'open', q: '探春為什麼不讓賬房收錢？',
        a: '・新辦法跳過了賬房，會被刁難<br>・賬房會從中剝削，中飽私囊<br><b>制度再好，錢被中間的人拿走就沒用了。</b>',
        src: '17.js 第7段第5行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' },
      { at: 10, kind: 'open', q: '寶釵說不用交賬，那要怎麼做？有什麼好處？',
        a: '・做法：承包的人各負責一項園裡的用品<br>・好處：賬房剝削不到，也不用比誰交得多<br>・一年還省下四百兩<br><b>換一個做法，兩個問題一起解決。</b>',
        src: '17.js 第7段第11行 ask（備課用書「教學問題引導」為主；「不讓賬房收錢」「不用交賬」兩題依備課用書第七段問答與課本賞析三）' }
    ],
    end: [
      { kind: 'open', q: '探春和寶釵的做法，有哪些地方值得學？',
        a: '・給權力，也給好處：讓人願意認真做<br>・會什麼，就管什麼：找有專長的人<br>・沒承包的人也分得到好處，就不會來搗亂<br><b>看懂人心，再訂制度。</b>',
        src: '備課用書「教學問題引導」課後統整第 1 題；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '探春、寶釵、平兒、李紈，你最欣賞哪一位？為什麼？',
        a: '・探春：勇於承擔，又肯和別人商量<br>・寶釵：了解人性，會提出好建議<br>・平兒：有地位但不驕傲，說話有分寸<br>・李紈：沒有權力欲望，肯放手讓探春做<br><b>選誰都可以，要從課文找一句話當理由。</b>',
        src: '備課用書「教學問題引導」課後統整第 2 題；小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '如果要替班上開源節流，你會怎麼做？',
        a: '・開源：園遊會請有專長的同學表演；用線上表單先收預購；實習課的成品整理後拿來賣<br>・節流：比賽道具改一改，變成教室布置，或留到下一次比賽用<br><b>開源靠人的專長，節流靠東西再利用。</b>',
        src: '課本「問題討論」二＋備課用書答案；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

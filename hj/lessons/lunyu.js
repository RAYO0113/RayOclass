/* 課文畫卷設定：〈論語選讀〉。引擎＝hj/index.html；開法 hj/index.html?l=lunyu。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/38.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '論語選讀',
  file: '38',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '戰國初年成書', name: '孔門弟子編纂' },
  leadArt: {},
  pans: [
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'lunyu/s01' },   /* 孔子坐著，顏淵、子路站在旁邊，各自說志向 */
        { from: 4, img: 'lunyu/s02' },   /* 長沮、桀溺一起耕田，子路在田邊問渡口，孔子在車上等 */
        { from: 13, img: 'lunyu/s03' }   /* 孔子稱讚顏淵，子路在旁邊不服氣 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'lunyu/s04' },   /* 孔子對弟子們說話，曾子點頭答應 */
        { from: 2, img: 'lunyu/s05' },   /* 孔子和子貢談話，窗外有人扶老人過橋 */
        { from: 6, img: 'lunyu/s06' }   /* 顏淵恭敬行禮，向孔子請教 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'lunyu/s07' },   /* 少年孔子在燈下讀書 */
        { from: 2, img: 'lunyu/s08' },   /* 學生在家扶著長輩，書放在旁邊 */
        { from: 5, img: 'lunyu/s09' },   /* 夜裡，曾子靜靜坐著反省 */
        { from: 7, img: 'lunyu/s10' }   /* 遠方的朋友來訪，一起討論 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'lunyu/s11' },   /* 使者手持符節，出使外國 */
        { from: 5, img: 'lunyu/s12' },   /* 讀書人背著行李，走在很長的路上 */
        { from: 8, img: 'lunyu/s13' }   /* 少年、壯年、老年三個人站在一起 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'lunyu/s14' },   /* 兒子帶著笑容，恭敬端飯給父母 */
        { from: 4, img: 'lunyu/s15' },   /* 幾個好朋友一起讀書 */
        { from: 7, img: 'lunyu/s16' }   /* 孔子在一旁靜靜看人做事 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'lunyu/s17' },   /* 國君用禮樂教化百姓 */
        { from: 2, img: 'lunyu/s18' },   /* 孔子和子路談衛國的事，遠處是宮門 */
        { from: 8, img: 'lunyu/s19' },   /* 子夏在小城裡，和農民一起看田 */
        { from: 10, img: 'lunyu/s20' }   /* 風吹過草原，草往同一邊倒 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '章旨：課本每章篇題下的說明（縮短），出處照課本篇末；成語解釋與字音：教育部《重編國語辭典修訂本》；合音字、「施勞」「歸仁」「殆」「三省」「犬馬」「暴虎」的另一說：教師用書補注；「己所不欲，勿施於人」解釋恕：教師用書引楊伯峻；巧言＝便佞、令色＝善柔：教師用書引劉寶楠；「無人問津」「畏葸不前」「推己及人」「通權達變」「不辱使命」「言過其實」「付之闕如」為 Claude 依課文字詞補',
  zy: {
    '0-0': [['【一】', '出自《論語》〈公冶長〉。顏淵、子路、孔子各自說志向。', '章旨'], ['盍', '「盍」是「何不」兩個字合起來唸。同類：「諸」＝之乎，「叵ㄆㄛˇ」＝不可，「甭ㄅㄥˊ」＝不用。', '補充']],
    '0-2': [['施勞', '另有一說：不把辛苦的事加在別人身上。課本用「張揚功勞」。', '補充']],
    '0-4': [['【二】', '出自《論語》〈微子〉。隱者嘲笑孔子到處奔走；孔子不認同避世。', '章旨'], ['津', '無人問津　沒有人來詢問。比喻事物已遭冷落，無人探問。', '成語']],
    '0-13': [['【三】', '出自《論語》〈述而〉。孔子稱讚顏淵，提醒子路不要只靠勇氣。', '章旨'], ['用之則行，舍之則藏', '用行舍藏ㄘㄤˊ　能做官就做，不能就退隱，不強求富貴名利。出自本課。', '成語']],
    '0-15': [['暴虎馮河', '暴虎馮ㄆㄧㄥˊ河　比喻有勇無謀。　另有一說：「暴虎」是不坐車，徒步和老虎搏鬥。', '成語']],
    '1-0': [['【一】', '出自《論語》〈里仁〉。孔子的道，用「忠恕」兩個字貫通。', '章旨'], ['一以貫之', '一以貫之　用一種道理，貫通所有的事物。出自本課。', '成語']],
    '1-1': [['恕', '孔子自己解釋過「恕」：「己所不欲，勿施於人」。自己不喜歡的，不要加在別人身上。', '補充']],
    '1-2': [['【二】', '出自《論語》〈雍也〉。說明聖人的境界，和求仁的方法。', '章旨'], ['博施', '博施ㄕ濟眾　廣施德惠，救助眾人。出自本課。', '成語']],
    '1-4': [['己欲立而立人', '推己及人　將心比心，設身處地替別人著想。', '成語']],
    '1-6': [['【三】', '出自《論語》〈顏淵〉。實踐仁德，要「克己復禮」。', '章旨'], ['克己復禮', '克己復禮　克制自己的私欲，使言行舉止合乎禮節。出自本課。', '成語'], ['天下歸仁', '另有一說：天下的人民，都歸附這位仁君。', '補充']],
    '1-10': [['【四】', '出自《論語》〈泰伯〉。恭、慎、勇、直，都要用禮來節制。', '章旨'], ['葸', '畏葸ㄒㄧˇ不前　畏懼怯懦，不敢前進。', '成語']],
    '2-0': [['【一】', '出自《論語》〈為政〉。孔子說自己一生學習的過程。', '章旨']],
    '2-1': [['從心所欲', '從心所欲　完全順著自己的心意去做事。也說「隨心所欲」。　孔子還多一句「不踰矩」：不超過規矩。', '成語']],
    '2-2': [['【二】', '出自《論語》〈學而〉。先學做人，再學書本上的知識。', '章旨']],
    '2-4': [['【三】', '出自《論語》〈為政〉。學習和思考，兩樣都重要。', '章旨'], ['殆', '另有一說：「殆」是疲倦。只想不學，沒有收穫，精神疲累。', '補充']],
    '2-5': [['【四】', '出自《論語》〈學而〉。曾子每天用三件事反省自己。', '章旨'], ['三省', '另有一說：「三」不是剛好三次，是「很多次」的意思。', '補充']],
    '2-7': [['【五】', '出自《論語》〈學而〉。學習的方法、樂趣和態度。', '章旨']],
    '3-0': [['【一】', '出自《論語》〈子路〉。孔子把士分成三等，批評當時的從政者。', '章旨']],
    '3-1': [['不辱君命', '不辱使命　順利完成任務，沒有辜負託付者的期盼。', '成語']],
    '3-4': [['斗筲之人', '斗筲ㄕㄠ之人　比喻器量狹小、才疏學淺的人。出自本課。', '成語']],
    '3-5': [['【二】', '出自《論語》〈泰伯〉。士要弘毅，勇於承擔重任。', '章旨'], ['任重而道遠', '任重道遠　負擔繁重，路途遙遠。比喻長期肩負重大的任務。出自本課。', '成語']],
    '3-7': [['【三】', '出自《論語》〈里仁〉。君子不固執，一切看合不合「義」。', '章旨'], ['義', '通權達變　不墨守常規，根據實際情況，作適當的處置。', '成語']],
    '3-8': [['【四】', '出自《論語》〈季氏〉。少年、壯年、老年，各有要警惕的事。', '章旨']],
    '3-9': [['血氣方剛', '血氣方剛　形容年輕人精力旺盛，易於衝動。出自本課。', '成語']],
    '3-10': [['【五】', '出自《論語》〈憲問〉。說得多、做得少，君子覺得可恥。', '章旨'], ['言而過其行', '言過其實　說話虛妄誇大，與事實不相符。', '成語']],
    '4-0': [['【一】', '出自《論語》〈為政〉。孝順，要有恭敬的心。', '章旨']],
    '4-1': [['犬馬', '另有一說：狗會看門，馬會拉車，也是在「養」人，只是沒有恭敬的心。', '補充']],
    '4-2': [['【二】', '出自《論語》〈為政〉。孝順，要有和悅的臉色。', '章旨']],
    '4-4': [['【三】', '出自《論語》〈季氏〉。分清楚好朋友和壞朋友。', '章旨']],
    '4-5': [['友直，友諒，友多聞', '直諒ㄌㄧㄤˋ多聞　指人正直誠信，見識淵博。出自本課。', '成語']],
    '4-6': [['友善柔，友便佞', '巧言令色　話說得很動聽，臉色裝得很和善，可是一點也不誠懇。　巧言像「便佞」，令色像「善柔」。', '成語']],
    '4-7': [['【四】', '出自《論語》〈為政〉。觀察一個人的方法。', '章旨']],
    '5-0': [['【一】', '出自《論語》〈為政〉。用道德治國，比用刑罰更好。', '章旨']],
    '5-2': [['【二】', '出自《論語》〈子路〉。治國要先端正名分。', '章旨']],
    '5-4': [['闕', '付之闕ㄑㄩㄝ如　指某些應該有的，卻仍缺乏。「闕」不要寫成「缺」。', '成語']],
    '5-5': [['名不正，則言不順', '名正言順　名義正當，說話也有道理。出自本課。', '成語']],
    '5-6': [['無所措手足', '手足無措ㄘㄨㄛˋ　舉止慌亂，沒有主意，不知如何是好。出自本課。', '成語']],
    '5-8': [['【三】', '出自《論語》〈子路〉。做事不要求快，不要貪小利。', '章旨']],
    '5-9': [['欲速，則不達', '欲速則不達　做事太急，反而不能達到目的。出自本課。', '成語']],
    '5-10': [['【四】', '出自《論語》〈顏淵〉。治國不必殺人，在上位的人要先做好。', '章旨']],
    '5-12': [['草上之風，必偃', '風行草偃ㄧㄢˇ　比喻在上位者用道德感化人民。出自本課。', '成語']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '龍騰 高中國文(1) 補充講義〈論語選讀〉心智繪圖 P.222～227，A1～A8（教師用解答版）；兩篇一張圖，所以兩段的編號連著走；有些編號圖上有兩三格，這裡只放一格',
  hbPage: { 0: 'P.222～223', 1: 'P.222～223', 2: 'P.224～225', 3: 'P.224～225', 4: 'P.226～227', 5: 'P.226～227' },
  hb: {
    0: ['子路待人，顏淵修身，孔子{1|淑世}',
        '孔子是{2|辟人}之士；長沮、桀溺是辟世之士',
        '子路個性：{3|衝動逞勇}；建議：好謀而成'],
    1: ['求仁的方法：{4|能近取譬}，就是同理心',
        '一般人：{5|己欲立而立人，己欲達而達人}',
        '實踐：{6|克己復禮}；要自覺：{7|為仁由己}',
        '在上位者：{8|篤於親、不遺故舊}'],
    2: ['德行優先；行有餘力，再學{1|文}',
        '學習方法：{2|學思並重}',
        '重視複習：{3|學而時習之，不亦說乎}'],
    3: ['上等的士：{4|行己有恥／不辱君命}',
        '今之從政者：{5|斗筲之人}',
        '士：{6|弘毅}；君子：{7|無適無莫}，通權達變',
        '恥其言而過其行：{8|言實相符、言必有信}'],
    4: ['子游問孝：{1|敬（心意誠敬）}',
        '子夏問孝：{2|色悅（臉色和悅）}',
        '識人之法：{3|視其所以，觀其所由，察其所安}'],
    5: ['德治：{4|道之以德，齊之以禮}',
        '治國：{5|重德輕法}；最先做：{6|正名}',
        '見解長遠：無{7|欲速}，無見小利',
        '不用刑殺，改用：{8|子欲善，而民善}']
  },
  extras: {
    1: [
      { type: 'page', name: '同樣問「仁」，孔子的回答不一樣',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;vertical-align:middle;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.84em} #sheet table.sy td,#sheet table.sy th{padding:.2em .15em;line-height:1.2;white-space:normal}}</style><table class="sy"><tr><th>誰問</th><th>孔子怎麼回答</th><th>意思</th></tr><tr><th>子貢</th><td class="blk" onclick="this.classList.toggle(\'on\')">己欲立而立人，<br>己欲達而達人</td><td class="blk" onclick="this.classList.toggle(\'on\')">推己及人</td></tr><tr><th>顏淵</th><td class="blk" onclick="this.classList.toggle(\'on\')">克己復禮</td><td class="blk" onclick="this.classList.toggle(\'on\')">言行合於禮</td></tr><tr><th>樊<small style="font-size:.6em;margin:0 .12em;white-space:nowrap">ㄈㄢˊ</small>遲<small style="font-size:.6em;margin:0 .12em;white-space:nowrap">ㄔˊ</small></th><td class="blk" onclick="this.classList.toggle(\'on\')">愛人</td><td class="blk" onclick="this.classList.toggle(\'on\')">關懷別人</td></tr></table>',
        noteSrc: '顏淵、子貢：課文與課本注釋；樊遲問仁「愛人」（《論語．顏淵》）：補充講義 C1；「意思」欄依課本注釋、解讀縮短，為 Claude 整理' }
    ],
    2: [
      { type: 'page', name: '年齡怎麼說？只說後半句，叫「藏詞」',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.25} #sheet table.sy td,#sheet table.sy th{padding:.17em .4em;text-align:center;vertical-align:middle;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.84em} #sheet table.sy td,#sheet table.sy th{padding:.2em .15em;line-height:1.2;white-space:normal}}</style><table class="sy"><tr><th colspan="2">出自這一章</th><th colspan="2">其他說法</th></tr><tr><th>15</th><td class="blk" onclick="this.classList.toggle(\'on\')">志學</td><th>15　女子</th><td class="blk" onclick="this.classList.toggle(\'on\')">及笄<small style="font-size:.6em;margin:0 .12em;white-space:nowrap">ㄐㄧ</small></td></tr><tr><th>30</th><td class="blk" onclick="this.classList.toggle(\'on\')">而立</td><th>20　男子</th><td class="blk" onclick="this.classList.toggle(\'on\')">弱冠<small style="font-size:.6em;margin:0 .12em;white-space:nowrap">ㄍㄨㄢˋ</small></td></tr><tr><th>40</th><td class="blk" onclick="this.classList.toggle(\'on\')">不惑</td><th>40</th><td class="blk" onclick="this.classList.toggle(\'on\')">強仕</td></tr><tr><th>50</th><td class="blk" onclick="this.classList.toggle(\'on\')">知命</td><th>70</th><td class="blk" onclick="this.classList.toggle(\'on\')">古稀</td></tr><tr><th>60</th><td class="blk" onclick="this.classList.toggle(\'on\')">耳順</td><th>80</th><td class="blk" onclick="this.classList.toggle(\'on\')">杖朝</td></tr><tr><th>70</th><td class="blk" onclick="this.classList.toggle(\'on\')">從心所欲</td><th>100</th><td class="blk" onclick="this.classList.toggle(\'on\')">期頤<small style="font-size:.6em;margin:0 .12em;white-space:nowrap">ㄧˊ</small></td></tr></table>',
        noteSrc: '教師用書「藏詞與年齡的稱謂」（《論語》、《禮記》、杜甫詩）；字音：教育部《重編國語辭典修訂本》' }
    ],
    4: [
      { type: 'page', name: '四個人問孝，四種回答',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;vertical-align:middle;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.84em} #sheet table.sy td,#sheet table.sy th{padding:.2em .15em;line-height:1.2;white-space:normal}}</style><table class="sy"><tr><th>誰問</th><th>孔子怎麼回答</th><th>意思</th></tr><tr><th>孟懿<small style="font-size:.6em;margin:0 .12em;white-space:nowrap">ㄧˋ</small>子</th><td class="blk" onclick="this.classList.toggle(\'on\')">無違</td><td class="blk" onclick="this.classList.toggle(\'on\')">照著禮來做</td></tr><tr><th>孟武伯</th><td class="blk" onclick="this.classList.toggle(\'on\')">父母唯其疾之憂</td><td class="blk" onclick="this.classList.toggle(\'on\')">只讓父母擔心你生病</td></tr><tr><th>子游</th><td class="blk" onclick="this.classList.toggle(\'on\')">不敬，何以別乎</td><td class="blk" onclick="this.classList.toggle(\'on\')">要有恭敬的心</td></tr><tr><th>子夏</th><td class="blk" onclick="this.classList.toggle(\'on\')">色難</td><td class="blk" onclick="this.classList.toggle(\'on\')">要有好臉色</td></tr></table>',
        noteSrc: '子游、子夏：課文；孟懿子、孟武伯（《論語．為政》）：教師用書「類篇延伸」；「意思」欄：無違依同章「生事之以禮」，唯其疾之憂依教師用書「唯：只、僅」，為 Claude 整理' }
    ],
    5: [
      { type: 'page', name: '六篇在講什麼？從自己到天下',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.25} #sheet table.sy td,#sheet table.sy th{padding:.17em .4em;text-align:center;vertical-align:middle;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.84em} #sheet table.sy td,#sheet table.sy th{padding:.2em .15em;line-height:1.2;white-space:normal}}</style><table class="sy"><tr><th>篇名</th><th>重點</th><th>範圍</th></tr><tr><th>人生選擇</th><td class="blk" onclick="this.classList.toggle(\'on\')">承擔天下，不逃避</td><td class="blk" onclick="this.classList.toggle(\'on\')">總說</td></tr><tr><th>仁德實踐</th><td class="blk" onclick="this.classList.toggle(\'on\')">推己及人，合於禮</td><td class="blk" onclick="this.classList.toggle(\'on\')">自己</td></tr><tr><th>立志為學</th><td class="blk" onclick="this.classList.toggle(\'on\')">先做人，再讀書</td><td class="blk" onclick="this.classList.toggle(\'on\')">自己</td></tr><tr><th>理想人格</th><td class="blk" onclick="this.classList.toggle(\'on\')">弘毅、守義、言行一致</td><td class="blk" onclick="this.classList.toggle(\'on\')">自己</td></tr><tr><th>人際相處</th><td class="blk" onclick="this.classList.toggle(\'on\')">孝順、交友、看人</td><td class="blk" onclick="this.classList.toggle(\'on\')">別人</td></tr><tr><th>政治主張</th><td class="blk" onclick="this.classList.toggle(\'on\')">正名，用道德治國</td><td class="blk" onclick="this.classList.toggle(\'on\')">天下</td></tr></table>',
        noteSrc: '次第「修己→治人→治百姓」：課本 P.163 前言；六篇重點依各篇前言、章旨縮短，為 Claude 整理' }
    ]
  },
  asks: {
    0: [
      { at: 3, kind: 'open', q: '三個人的志向，哪裡不一樣？',
        a: '・子路：東西和朋友共用，對朋友大方<br>・顏淵：不誇耀、不張揚，謙虛修養自己<br>・孔子：讓老人、朋友、小孩都得到照顧<br><b>孔子想的不只是自己和朋友，是天下的人。</b>',
        src: '38.js 第1段第4行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 12, kind: 'open', q: '天下這麼亂，桀溺和孔子的選擇有什麼不同？',
        a: '・桀溺：天下都一樣亂，改變不了，所以隱居<br>・孔子：正因為天下亂，更要留下來改變<br><b>隱者避開亂世，孔子選擇承擔。</b>',
        src: '38.js 第1段第13行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 16, kind: 'open', q: '孔子不想躲進山林，又說「舍之則藏」。這樣矛盾嗎？',
        a: '・不矛盾<br>・不躲進山林：積極入世，想改變社會<br>・舍之則藏：不被重用時，也不違背正道<br><b>想做事，但是不放棄原則。</b>',
        src: '38.js 第1段第17行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    1: [
      { at: 5, kind: 'open', q: '子貢說的「博施濟眾」，和孔子說的「仁」，差在哪裡？',
        a: '・博施濟眾：聖人的境界，堯、舜也怕做不到<br>・仁：從自己開始，再推到別人，人人可做<br><b>行仁不用好高騖遠，先從自己做起。</b>',
        src: '38.js 第2段第6行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 9, kind: 'open', q: '顏淵問的是「仁」，孔子為什麼一直談「禮」？',
        a: '・仁在心裡，看不見；禮在行為上，看得見<br>・看、聽、說、做都合於禮，就是在實踐仁<br><b>仁是內在，禮是外在，兩個互相配合。</b>',
        src: '38.js 第2段第10行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 11, kind: 'open', q: '恭敬、謹慎、勇敢、正直都是優點，為什麼會變成缺點？',
        a: '・沒有用禮來節制，就容易過頭<br>・過度恭敬，白費力氣；過度謹慎，畏首畏尾<br>・好勇逞強，闖禍；心直口快，太急切<br><b>優點也要做得剛剛好，禮就是那個標準。</b>',
        src: '38.js 第2段第12行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    2: [
      { at: 3, kind: 'open', q: '孔子為什麼把「學文」放在最後？',
        a: '・先學做人：孝順、敬長、謹慎、守信、愛人<br>・都做到了，還有力氣，再學書本上的知識<br><b>先會做人，知識才能用在對的地方。</b>',
        src: '38.js 第3段第4行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 8, kind: 'open', q: '從這一章看，學習有哪些快樂？',
        a: '・常常溫習，學得更深，心裡高興<br>・志同道合的朋友來，一起討論<br>・別人不知道我的才學，也不生氣<br><b>學習是為了充實自己，快樂也來自自己。</b>',
        src: '38.js 第3段第9行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    3: [
      { at: 3, kind: 'open', q: '「言必信，行必果」不好嗎？孔子為什麼說「小人哉」？',
        a: '・說到做到，已經算是「士」了<br>・但是不懂得變通，器量不夠大<br>・「小人」不是壞人，是才識器量不足的人<br><b>守信用是基本，還要懂得變通。</b>',
        src: '38.js 第4段第4行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 6, kind: 'open', q: '士為什麼要「弘」，又要「毅」？',
        a: '・弘：心胸寬大，才能把行仁當成自己的責任<br>・毅：意志堅強，才能堅持一輩子<br><b>責任重、路又遠，兩樣都不能少。</b>',
        src: '38.js 第4段第7行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    4: [
      { at: 3, kind: 'open', q: '子游、子夏都問孝，孔子的回答哪裡不同？',
        a: '・回答子游：要有恭敬的心<br>・回答子夏：要有和悅的臉色<br>・相同點：只給吃的、只幫忙做事，還不夠<br><b>一個在心裡，一個在臉上，都是真心。</b>',
        src: '38.js 第5段第4行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 8, kind: 'open', q: '孔子看人，分成哪三步？',
        a: '・視：看他做了什麼<br>・觀：看他為什麼這樣做<br>・察：看他做了這件事，心裡安不安<br><b>從外面看到心裡，才能看清楚一個人。</b>',
        src: '38.js 第5段第9行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    5: [
      { at: 1, kind: 'open', q: '兩種治國的方法，人民的反應有什麼不同？',
        a: '・用政令、刑罰：人民只怕被罰，不覺得可恥<br>・用道德、禮教：人民有羞恥心，自己會向善<br><b>刑罰管得住行為，道德才能改變人心。</b>',
        src: '38.js 第6段第2行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 7, kind: 'open', q: '名分不正，最後為什麼會影響到人民？',
        a: '・名分不正→說話不合理→事情做不成<br>・接著，禮樂不能推行→刑罰不恰當<br>・最後，人民不知道該怎麼做<br><b>一個接一個出錯，所以要先正名。</b>',
        src: '38.js 第6段第8行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 12, kind: 'open', q: '「風」和「草」比喻什麼？孔子想告訴季康子什麼？',
        a: '・風：在上位者的德行；草：人民的德行<br>・風往哪邊吹，草就往哪邊倒<br>・要人民向善，自己先做好，不用殺人<br><b>在上位的人做榜樣，人民自然跟著向善。</b>',
        src: '38.js 第6段第13行 ask（課本「問題與討論」：第一篇一（③）、第二篇一（④⑤）、第三篇一（⑧）、第四篇一（⑨）、第六篇二（⑮）＋教師用書答案；其他依課本每章「解讀」。問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    end: [
      { kind: 'open', q: '同樣的問題，孔子為什麼給不同的答案？',
        a: '・顏淵、子貢都問仁；子游、子夏都問孝<br>・每個學生的個性、程度、缺點都不一樣<br>・孔子看學生需要什麼，就教什麼<br><b>這就是「因材施教」。</b>',
        src: '教師用書「子夏問孝」解讀補充引程子語（因材而告）；問法、條列、小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '六篇裡，哪一句對現在的你最有用？',
        a: '・想定目標：「吾十有五而志於學」<br>・想改掉急躁：「欲速，則不達」<br>・想交到好朋友：「友直，友諒，友多聞」<br><b>選一句寫下來，這個星期就試試看。</b>',
        src: 'Claude 依課文與課本前言「現代社會可實際活用的生活智慧」擬的開放題，沒有標準答案', by: 'Claude' }
    ]
  }
};

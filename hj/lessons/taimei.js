/* 課文畫卷設定：〈臺煤減稅片〉。引擎＝hj/index.html；開法 hj/index.html?l=taimei。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/19.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '臺煤減稅片',
  file: '19',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '清代', name: '沈葆楨' },
  leadArt: {},
  folds: { '0-0': ['二十九日'], '0-1': ['土煤'], '0-3': ['事務衙門'], '0-4': ['大臣等稱'], '4-1': ['總理衙門'], '4-3': ['南北洋各口'] },
  pans: [
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'taimei/s01' },   /* 沈葆楨在燈下寫奏片 */
        { from: 2, img: 'taimei/s02' },   /* 皇帝用朱筆批示 */
        { from: 3, img: 'taimei/s03' }   /* 總理衙門的官員商量，寫公文回覆 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'taimei/s04' },   /* 臺灣的荒地，人很少 */
        { from: 1, img: 'taimei/s05' },   /* 大海另一邊，靠勞力生活的人 */
        { from: 2, img: 'taimei/s06' }   /* 一邊種田，一邊挖煤 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'taimei/s07' },   /* 中國人家用煤煮飯、取暖 */
        { from: 2, img: 'taimei/s08' },   /* 臺灣人家煮飯不用煤 */
        { from: 4, img: 'taimei/s09' }   /* 賣不出去的煤堆成小山 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'taimei/s10' },   /* 夾板船載著煤，繞過舊金山 */
        { from: 2, img: 'taimei/s11' },   /* 船隻通過蘇伊士運河 */
        { from: 3, img: 'taimei/s12' },   /* 日本煤占住市場 */
        { from: 5, img: 'taimei/s13' },   /* 洋商聽到消息，趕來買煤 */
        { from: 7, img: 'taimei/s14' }   /* 船局用煤造船 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'taimei/s15' },   /* 奏片上寫著：每噸減為稅銀一錢 */
        { from: 1, img: 'taimei/s16' },   /* 公文從總理衙門送到總稅司 */
        { from: 5, img: 'taimei/s17' }   /* 奏片寫好，恭敬呈給皇上 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：利市三倍、炊金爨玉、錙銖必較＝課本應用練習 1；物以稀為貴＝備課用書句意；一舉數得＝備課用書句意「一舉三得」；地廣人稀＝老師 PPT 賞析；薄利多銷＝110 學年第三次模擬考第 37 題；窒礙難行、下不為例為 Claude 依文意補；解釋與字音：教育部《重編國語辭典修訂本》。臣等、一錢＝備課用書補充注釋；臺灣一口＝備課用書補注＋老師 PPT；洋煤稅率、蘇伊士運河＝老師 PPT；藉、向＝備課用書形音義辨析；「不是生活窮困」為 Claude 依課本應用練習 1(C) 補',
  zy: {
    '0-0': [['臣等', '「臣」是官員對皇帝自稱。寫「臣等」，表示不只一個人：沈葆楨主筆，還有其他官員一起具名。', '補充']],
    '0-1': [['進口洋煤', '那時進口洋煤，一噸收稅銀五分；出口的本地煤，一噸收將近六錢七分，差了十幾倍。所以要請求比照洋煤。', '補充']],
    '0-4': [['臺灣一口', '「口」是進出的地方，這裡指臺灣開放的通商口岸。另有一說：「口」是計算的單位，「一口」就是臺灣這一地。', '補充']],
    '1-0': [['人稀', '地廣人稀　土地廣闊，人煙稀少。', '成語']],
    '1-1': [['利市三倍', '利市三倍　形容獲利極多。', '成語']],
    '2-0': [['炊爨', '炊金爨ㄘㄨㄢˋ玉　主人用珍貴的飲食款待客人。　注意：不是生活窮困。', '成語']],
    '2-1': [['窒礙', '窒ㄓˋ礙難行　有所阻礙，難以進行。', '成語']],
    '2-2': [['藉', '「藉」有兩個音。ㄐㄧㄝˋ：依賴（憑藉）、假借（藉口）；ㄐㄧˊ：用在「狼藉」，例如「杯盤狼藉」。', '補充']],
    '3-2': [['埃及紅海開通', '蘇伊士運河，西元一八五九年動工，一八六九年開通，連接地中海和紅海。歐洲到亞洲的船，從此有了近路。', '補充'], ['稀', '物以稀為貴　東西稀少就顯得珍貴。', '成語']],
    '3-4': [['減稅', '薄利多銷　用低價、少賺一點的方式賣東西，吸引人多買，增加銷量。', '成語']],
    '3-5': [['計較錙銖', '錙ㄗ銖ㄓㄨ必較　斤斤計較。錙、銖都是很小的重量單位。', '成語']],
    '3-6': [['於民間生計', '一舉數得　做一件事情，同時得到多方面的好處。', '成語']],
    '3-7': [['向', '「向」是一直以來。字形相近的還有「嚮」ㄒㄧㄤˋ（嚮往、嚮導）和「晌」ㄕㄤˇ（晌午，就是正午）。', '補充']],
    '4-0': [['一錢', '「錢」是重量單位，十錢是一兩。一錢大約三・七七公克，「稅銀一錢」就是這麼重的銀子。', '補充']],
    '4-3': [['援以為例', '下不為例　表示只此一次，以後不能照這個例子做同樣的事。', '成語']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '翰林 技高國文(5) 補充講義 第五課「三、課文深究」形近字表 ①、修辭表 ②（檔名含「第五課」的解答版 T/古典文獻/hl_補充講義.txt）；兩張表各自編號。講義的段旨段析表沒有空格。頁碼：檔案看不出這兩張表在哪一頁，先不標',
  hb: {
    1: ['修辭表：「墾田之利微，不若煤礦之利鉅；墾田之利緩，不若煤礦之利速。」是{2|映襯}（兼對偶）'],
    2: ['形近字表：炊「爨」、分「爨」，音{1|ㄘㄨㄢˋ}']
  },
  extras: {
    3: [
      { type: 'page', name: '三種煤比一比',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em}#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>點開看</th><th>品質</th><th>價格</th><th>結果</th></tr><tr><th>西洋煤</th><td class="blk" onclick="this.classList.toggle(\'on\')">最好</td><td class="blk" onclick="this.classList.toggle(\'on\')">愈來愈貴</td><td class="blk" onclick="this.classList.toggle(\'on\')">數量變少</td></tr><tr><th>日本煤</th><td class="blk" onclick="this.classList.toggle(\'on\')">接近臺煤</td><td class="blk" onclick="this.classList.toggle(\'on\')">成本低</td><td class="blk" onclick="this.classList.toggle(\'on\')">獨占利益</td></tr><tr><th>臺煤</th><td class="blk" onclick="this.classList.toggle(\'on\')">容易碎</td><td class="blk" onclick="this.classList.toggle(\'on\')">稅收得多</td><td class="blk" onclick="this.classList.toggle(\'on\')">賣不出去</td></tr></table>',
        noteSrc: '課文第三、四段；老師 PPT「請比較西洋煤、臺煤、東洋煤的品質與價格」表（紅海開通前後、出口稅額高）' }
    ],
    4: [
      { type: 'page', name: '減稅減了多少',
        body: '<p style="text-align:center;font-weight:700;margin:0 0 .3em"><span style="white-space:nowrap">一兩＝十錢</span>　<span style="white-space:nowrap">一錢＝十分</span></p><style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em}#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>點開看</th><th>一噸收多少</th><th>一百噸收多少</th></tr><tr><th>臺煤原來</th><td class="blk" onclick="this.classList.toggle(\'on\')">將近六錢七分</td><td class="blk" onclick="this.classList.toggle(\'on\')">大約 67 兩</td></tr><tr><th>臺煤減稅後</th><td class="blk" onclick="this.classList.toggle(\'on\')">一錢</td><td class="blk" onclick="this.classList.toggle(\'on\')">10 兩</td></tr><tr><th>進口洋煤</th><td class="blk" onclick="this.classList.toggle(\'on\')">五分</td><td class="blk" onclick="this.classList.toggle(\'on\')">5 兩</td></tr></table>',
        noteSrc: '六錢七分、五分：老師 PPT（同治時，洋煤進口稅率一噸稅銀五分，土煤出口稅率一噸近六錢七分）；一錢：課文；一百噸為 Claude 依「一兩＝十錢、一錢＝十分」換算，和 110 學年第三次模擬考第 38 題算法相同（該題引原奏，一噸六錢七分二釐，一百噸六十七兩二錢）' },
      { type: 'page', name: '臺煤的處境',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em}#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>優勢</th><td class="blk" onclick="this.classList.toggle(\'on\')">煤很多，臺灣自己用不到</td></tr><tr><th>劣勢</th><td class="blk" onclick="this.classList.toggle(\'on\')">出口的成本高，不好賣</td></tr><tr><th>機會</th><td class="blk" onclick="this.classList.toggle(\'on\')">西洋煤變少、變貴</td></tr><tr><th>威脅</th><td class="blk" onclick="this.classList.toggle(\'on\')">日本煤更便宜，搶走市場</td></tr></table>',
        noteSrc: '老師 PPT「SWOT 分析」問答：優勢、劣勢、機會、威脅；文字縮短' },
      { type: 'page', name: '和現在的公文比',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em}#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>現在的公文</th><th>本文在哪裡</th><th>寫了什麼</th></tr><tr><th>主旨</th><td class="blk" onclick="this.classList.toggle(\'on\')">第一段</td><td class="blk" onclick="this.classList.toggle(\'on\')">引出減稅</td></tr><tr><th>說明</th><td class="blk" onclick="this.classList.toggle(\'on\')">二～四段</td><td class="blk" onclick="this.classList.toggle(\'on\')">為何賣不好</td></tr><tr><th>辦法</th><td class="blk" onclick="this.classList.toggle(\'on\')">第五段</td><td class="blk" onclick="this.classList.toggle(\'on\')">每噸收一錢</td></tr></table>',
        noteSrc: '課本賞析：「與當今公文『主旨』、『說明』、『辦法』的三段式架構相似」；各段對應依老師 PPT 賞析（第一段引出主題、第二～四段相當於說明、第五段提出具體辦法）' }
    ]
  },
  asks: {
    0: [
      { at: 4, kind: 'open', q: '第一個字「再」是什麼意思？沈葆楨為什麼這樣開頭？',
        a: '・奏摺裡寫的事以外，還有另一件事要報告<br>・這篇是「片」，夾在奏摺裡一起送給皇帝<br><b>看到「再」，就知道後面是附帶報告的事。</b>',
        src: '19.js 第1段第5行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 4, kind: 'open', q: '第一段在交代以前的事。誰做了什麼？為什麼要先說這些？',
        a: '・沈葆楨：上奏，談臺煤的稅<br>・皇帝：交給總理衙門商量<br>・總理衙門：准許斟酌減稅<br><b>先說事情的經過，再帶出主題：減稅。</b>',
        src: '19.js 第1段第5行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '沈葆楨認為，經營臺灣有哪兩個難題？',
        a: '・土曠：土地荒廢<br>・人稀：人口太少<br><b>人太少是根本的原因，要先想辦法讓人來。</b>',
        src: '19.js 第2段第1行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 2, kind: 'open', q: '種田和挖煤，沈葆楨比了哪兩件事？',
        a: '・賺多賺少：種田「微」，煤礦「鉅」<br>・賺快賺慢：種田「緩」，煤礦「速」<br><b>煤礦賺得多又賺得快，才吸引得了人。</b>',
        src: '19.js 第2段第3行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    2: [
      { at: 2, kind: 'open', q: '沈葆楨為什麼要比較中國各省和臺灣的用煤？',
        a: '・中國各省：天天用煤，出口多了，煤價會漲<br>・臺灣：生活用不到煤，可以拿去出口<br><b>臺煤出口，不影響百姓，還能賺錢。</b>',
        src: '19.js 第3段第3行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 4, kind: 'open', q: '臺灣的煤這麼多，為什麼挖得不多？',
        a: '・品質比不上西洋煤，但和日本煤差不多<br>・真正的原因：滯銷，賣不出去<br><b>賣不出去，自然就不會多挖。</b>',
        src: '19.js 第3段第5行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    3: [
      { at: 3, kind: 'open', q: '西洋煤變貴了，臺煤為什麼還是賣不好？',
        a: '・以前：西洋煤又好又便宜，比不過<br>・後來：西洋煤變少、變貴<br>・但是日本煤成本低，占走了利益<br><b>最大的對手，從西洋煤換成日本煤。</b>',
        src: '19.js 第4段第4行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 6, kind: 'open', q: '沈葆楨要怎麼吸引洋商來買臺煤？這樣做有什麼好處？',
        a: '・方法：減稅，讓臺煤的成本降低<br>・洋商：想省錢，聽到消息就來買<br>・朝廷：總稅收不會差太多<br>・百姓：生活會變好<br><b>一個辦法，好幾方都有好處。</b>',
        src: '19.js 第4段第7行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    4: [
      { at: 3, kind: 'open', q: '減稅的辦法，沈葆楨說了哪三點？',
        a: '・稅額：每噸減為稅銀一錢<br>・理由：請總理衙門發文說清楚，臺煤是洋船要用的，不影響百姓<br>・限制：南北洋各港口不能照樣要求<br><b>辦法、理由、限制都寫清楚，皇帝才容易答應。</b>',
        src: '19.js 第5段第4行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 5, kind: 'open', q: '從哪些字詞，可以看出這是寫給皇帝的公文？',
        a: '・稱呼自己：臣等<br>・請求：如蒙天恩允准、伏懇<br>・結尾：附片覆陳、伏乞皇上聖鑒、謹奏<br><b>下對上的公文，用詞恭敬，寫法固定。</b>',
        src: '19.js 第5段第6行 ask（備課用書「教學問題引導」1～11 題，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    end: [
      { kind: 'open', q: '煤有哪些用途？沈葆楨為什麼主張把臺煤賣出去？',
        a: '・生活用：煮飯、取暖。但臺灣用不到煤<br>・船用：洋船、船局都需要煤<br>・所以臺煤要賣給洋船<br><b>先看清楚誰需要，再決定賣給誰。</b>',
        src: '老師 PPT 討論題（煤有哪些用途）＋答案；問法、小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '臺灣發電，現在還是用很多煤。改用綠色能源，對環境有什麼影響？',
        a: '・好處：排放的二氧化碳少，臺灣有陽光和風，適合發展<br>・問題：製造太陽能板也會排放二氧化碳，廢電池不好處理<br><b>每一種能源都有好處，也有代價。</b>',
        src: '課本「問題討論」二＋備課用書正反方答案；問法改寫成口語，條列、小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

/* 課文畫卷設定：〈清代臺灣鐵路〉。引擎＝hj/index.html；開法 hj/index.html?l=tielu。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/20.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '清代臺灣鐵路',
  file: '20',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '清代', name: '唐贊袞　編' },
  leadArt: {},
  ttl: '清代臺灣鐵路買票收費章程',
  folds: { '0-0': ['全臺商務總局'] },
  pans: [
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'tielu/s01' },   /* 衙門外的牆上貼著公告，百姓圍過來看 */
        { from: 2, img: 'tielu/s02' }   /* 工人在山路上一段一段鋪鐵軌 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'tielu/s03' },   /* 一列小火車停在大稻埕車站 */
        { from: 2, img: 'tielu/s04' },   /* 港口邊，從外國買來的車廂正在卸下 */
        { from: 4, img: 'tielu/s05' }   /* 火車票房的窗口，商人和百姓來買票 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'tielu/s06' },   /* 來往的商人和百姓，站著讀公告 */
        { from: 2, img: 'tielu/s07' }   /* 有人拿著狀紙，到商務總局投訴 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'tielu/s08' },   /* 車廂裡，三種座位坐著不同的乘客 */
        { from: 2, img: 'tielu/s09' },   /* 行李過秤，裝進貨車 */
        { from: 6, img: 'tielu/s10' },   /* 乘客在票房窗口買票，貨物綁上牌子 */
        { from: 9, img: 'tielu/s11' },   /* 驗票員在車廂裡一個一個查票 */
        { from: 11, img: 'tielu/s12' }   /* 火車跑得很快，乘客坐在位子上等到站 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'tielu/s13' },   /* 票房裡，一個人賣票，一個人收錢 */
        { from: 2, img: 'tielu/s14' },   /* 驗票員看著工人搬貨 */
        { from: 4, img: 'tielu/s15' },   /* 洋人司機開著火車，不停的往前 */
        { from: 5, img: 'tielu/s16' }   /* 燈下，職員整理票根和帳本 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：不言而喻、探囊取物＝補充講義形近字表、備課用書形音義辨析；言簡意賅＝課本賞析；一視同仁＝備課用書問題討論答案；假公濟私＝課本題解；徇私舞弊、混淆視聽＝備課用書（徇私舞弊見講義題目解析，混淆視聽見形音義辨析）；嚴懲不貸、獲益匪淺、中飽私囊為 Claude 依文意補；解釋與字音：教育部《重編國語辭典修訂本》（中飽私囊、不言而喻用字略改白話）。補充：鐵路、墨銀＝課本素養Fun；大稻埕、錫口＝課本題解；巡撫、合行、仰、龍馬郵票＝備課用書補充注釋；按名取值、書票另有一說、切切、換算＝老師 PPT；驗票司事＝課本賞析；石＝備課用書形音義辨析',
  zy: {
    '0-0': [['諭', '不言而喻　事理淺顯，不待說明就能明白。　注意：「曉諭」是告訴大家，用「諭」；「不言而喻」是明白，用「喻」。', '成語']],
    '0-1': [['鐵路', '這是當時中國第一條以載客為目的的鐵路。全線分兩段：雞籠（基隆）到大稻埕（臺北），再到竹塹（新竹）。', '補充']],
    '1-0': [['大稻埕至錫口', '大稻埕在今天的臺北市大同區；錫口就是今天的松山。光緒十四年，這一段先通車。', '補充'], ['撫', '巡撫是清代管理一省的長官，軍事、司法、民政都歸他管。劉銘傳是臺灣第一任巡撫。', '補充']],
    '1-4': [['按名取值', '另有一說：按照座位的等級和路程的遠近來收費。', '補充']],
    '1-5': [['合行', '另有一說：唸ㄏㄜˊ　ㄒㄧㄥˊ，是「應當施行」的意思。', '補充']],
    '2-0': [['示仰', '「仰」在下行公文裡表示命令，例如「令仰遵照」；在上行公文裡表示尊敬，例如「仰懇鑒察」。', '補充']],
    '2-3': [['切切', '「切切」在公文裡是叮嚀。在白居易〈琵琶行〉「小絃切切如私語」裡，是形容聲音細小。', '補充'], ['章程', '言簡意賅ㄍㄞ　言辭簡練，意思完備。', '成語']],
    '3-0': [['洋三角', '當時用的多半是墨西哥銀元，簡稱「墨銀」。銀元上有一隻展開翅膀的老鷹，所以又叫「鷹洋」。', '補充']],
    '3-2': [['囊', '探囊取物　伸手到袋子裡拿東西，比喻事情很容易辦到。', '成語'], ['石', '「石」有兩個音。ㄉㄢˋ：重量單位，一石是一百二十斤；ㄕˊ：石頭。', '補充']],
    '3-4': [['驗票司事', '驗票司事就是現在的列車長：查票，也管貨物的裝卸。', '補充']],
    '3-9': [['凡客位及貨物', '一視同仁　對人平等看待，不分厚薄。', '成語'], ['有票方准上車', '假公濟私　假借公家的名義，謀取個人的私利。　以前有人用這種方法坐車不買票，才訂了這份章程。', '成語']],
    '3-10': [['不貸', '嚴懲不貸　嚴厲處罰，絕不寬恕。', '成語']],
    '3-12': [['匪', '獲益匪淺　得到很多的益處。　注意：「匪」是「不」，不是盜匪。', '成語']],
    '4-0': [['書票', '另有一說：書票是「撰寫車票的人員」。', '補充']],
    '4-1': [['發票', '臺灣早期的火車票，是用「龍馬郵票」改成的。這種郵票印好以後沒有使用，正好鐵路通車，就拿來當車票。', '補充']],
    '4-3': [['瞻徇情面', '徇私舞弊　為謀取私利而違法造假。', '成語'], ['淆', '混淆視聽　以假象或謊言，使人分辨不出是非真偽。', '成語']],
    '4-6': [['按時作價', '那時流通的是外國銀元，實際交易要經過換算，所以要照當時的幣值來算。', '補充']],
    '4-7': [['以多報少', '中飽私囊ㄋㄤˊ　經手公款的人，用不正當的手段，從中牟利自肥。', '成語']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '翰林 技高國文(5) 補充講義 第五課「三、課文深究」形近字表 ③⑥⑧⑪、修辭表 ①②（檔名含「第五課」的解答版 T/古典文獻/hl_補充講義.txt）；兩張表各自編號。頁碼：檔案看不出這兩張表在哪一頁，先不標',
  hb: {
    0: ['形近字表：曉「諭」、譬「喻」、不言而「喻」、每下「愈」況，音{6|ㄩˋ}'],
    3: ['形近字表：行「囊」、毛「囊」{3|ㄋㄤˊ}',
        '修辭表：洋三角、洋二角、洋一角{1|遞降}',
        '修辭表：細重貨物、粗鬆貨物兩句{2|映襯}'],
    4: ['形近字表：弊「竇」、鼻「竇」炎，音{8|ㄉㄡˋ}',
        '形近字表：瞻「徇」、「殉」職，音{11|ㄒㄩㄣˋ}']
  },
  extras: {
    3: [
      { type: 'page', name: '算算看，要付多少錢？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.25} #sheet table.sy td,#sheet table.sy th{padding:.3em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em}#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>臺北到錫口</th><th>要付多少</th><th>看哪一條</th></tr><tr><th>大人坐一等座</th><td class="blk" onclick="this.classList.toggle(\'on\')">三角</td><td class="blk" onclick="this.classList.toggle(\'on\')">第一條</td></tr><tr><th>七歲小孩坐二等座</th><td class="blk" onclick="this.classList.toggle(\'on\')">一角</td><td class="blk" onclick="this.classList.toggle(\'on\')">第二條</td></tr><tr><th>四歲小孩</th><td class="blk" onclick="this.classList.toggle(\'on\')">免費</td><td class="blk" onclick="this.classList.toggle(\'on\')">第二條</td></tr><tr><th>一石行李</th><td class="blk" onclick="this.classList.toggle(\'on\')">一角</td><td class="blk" onclick="this.classList.toggle(\'on\')">第三條</td></tr><tr><th>四十斤行李</th><td class="blk" onclick="this.classList.toggle(\'on\')">半角</td><td class="blk" onclick="this.classList.toggle(\'on\')">第三條</td></tr></table>',
        noteSrc: '課文章程（一）（二）（三）；備課用書語譯「未達五十斤減半」；例子為 Claude 依條文出題' }
    ],
    4: [
      { type: 'page', name: '誰負責什麼？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.25} #sheet table.sy td,#sheet table.sy th{padding:.3em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em}#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>站務人員</th><th>工作</th><th>在哪裡</th></tr><tr><th>書票</th><td class="blk" onclick="this.classList.toggle(\'on\')">賣票</td><td class="blk" onclick="this.classList.toggle(\'on\')">票房</td></tr><tr><th>收錢</th><td class="blk" onclick="this.classList.toggle(\'on\')">收票錢</td><td class="blk" onclick="this.classList.toggle(\'on\')">票房</td></tr><tr><th>驗票司事</th><td class="blk" onclick="this.classList.toggle(\'on\')">查票、管貨物</td><td class="blk" onclick="this.classList.toggle(\'on\')">火車上</td></tr><tr><th>司車洋人</th><td class="blk" onclick="this.classList.toggle(\'on\')">開火車</td><td class="blk" onclick="this.classList.toggle(\'on\')">火車上</td></tr></table>',
        noteSrc: '課文章程（十一）（十二）（十三）；課本賞析（驗票司事即列車長、司車洋人即火車駕駛）' },
      { type: 'page', name: '犯規了，怎麼罰？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.25} #sheet table.sy td,#sheet table.sy th{padding:.3em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em}#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>誰</th><th>犯了什麼規定</th><th>怎麼罰</th></tr><tr><th>乘客</th><td class="blk" onclick="this.classList.toggle(\'on\')">沒買票</td><td class="blk" onclick="this.classList.toggle(\'on\')">加倍收費</td></tr><tr><th>乘客</th><td class="blk" onclick="this.classList.toggle(\'on\')">沒到站就下車</td><td class="blk" onclick="this.classList.toggle(\'on\')">加倍收費</td></tr><tr><th>司車洋人</th><td class="blk" onclick="this.classList.toggle(\'on\')">中途停車</td><td class="blk" onclick="this.classList.toggle(\'on\')">議罰</td></tr><tr><th>站務人員</th><td class="blk" onclick="this.classList.toggle(\'on\')">多收洋銀</td><td class="blk" onclick="this.classList.toggle(\'on\')">立即重罰</td></tr><tr><th>站務人員</th><td class="blk" onclick="this.classList.toggle(\'on\')">以多報少</td><td class="blk" onclick="this.classList.toggle(\'on\')">議罰、開除</td></tr></table>',
        noteSrc: '課文章程（九）（十）（十二）（十三）（十五）（十六）；備課用書語譯' },
      { type: 'page', name: '十六條，在管什麼？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.25} #sheet table.sy td,#sheet table.sy th{padding:.3em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em}#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>條號</th><th>管什麼</th><th>管誰</th></tr><tr><th>一～三條</th><td class="blk" onclick="this.classList.toggle(\'on\')">票價</td><td class="blk" onclick="this.classList.toggle(\'on\')">乘客</td></tr><tr><th>四～六條</th><td class="blk" onclick="this.classList.toggle(\'on\')">行李、貨物</td><td class="blk" onclick="this.classList.toggle(\'on\')">乘客</td></tr><tr><th>七～九條</th><td class="blk" onclick="this.classList.toggle(\'on\')">先買票再上車</td><td class="blk" onclick="this.classList.toggle(\'on\')">乘客</td></tr><tr><th>第十條</th><td class="blk" onclick="this.classList.toggle(\'on\')">下車的安全</td><td class="blk" onclick="this.classList.toggle(\'on\')">乘客</td></tr><tr><th>十一～十六條</th><td class="blk" onclick="this.classList.toggle(\'on\')">分工、帳目</td><td class="blk" onclick="this.classList.toggle(\'on\')">站務人員</td></tr></table>',
        noteSrc: '課本賞析：第一至十條規範乘客、第十一至十六條規範站務人員；第一至十條的細分依老師 PPT 賞析（一～三票價分級、四～六行李貨物、七～九使用者付費、十人身安全）' }
    ]
  },
  asks: {
    0: [
      { at: 2, kind: 'open', q: '這份公告是誰發的？臺灣為什麼要蓋鐵路？',
        a: '・發公告的機關：全臺商務總局<br>・推動的人：臺灣巡撫劉銘傳<br>・目的：通商、便民<br><b>先說機關和目的，百姓才看得明白。</b>',
        src: '20.js 第1段第3行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    1: [
      { at: 3, kind: 'open', q: '鐵路還沒全部蓋好，為什麼大稻埕到錫口可以先通車？',
        a: '・這裡是行人一定會經過的地方<br>・貨車、客車已經從外國買到了<br><b>有人需要，車也有了，就可以先試辦。</b>',
        src: '20.js 第2段第4行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    2: [
      { at: 2, kind: 'open', q: '這份公告要大家知道哪兩件事？',
        a: '・坐火車、載貨物，都要先照定價買票<br>・有人多收錢，可以向總局檢舉<br><b>要大家守規定，也保護大家不被多收錢。</b>',
        src: '20.js 第3段第3行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    3: [
      { at: 1, kind: 'open', q: '大人的票分幾種？小孩要不要買票？',
        a: '・大人：一等三角、二等二角、三等一角<br>・小孩五歲以內：免費<br>・超過五歲到十歲：半票<br><b>看座位等級，也看年齡，來決定票價。</b>',
        src: '20.js 第4段第2行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 5, kind: 'open', q: '乘客帶的行李和貨物，要怎麼收費？',
        a: '・一般行李：每石一角，不到五十斤減半<br>・小又重的貨物：照重量<br>・大又輕的貨物：照體積<br><b>占重量的算重量，占空間的算空間。</b>',
        src: '20.js 第4段第6行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 8, kind: 'open', q: '託運貨物，為什麼要發兩個牌子？',
        a: '・一個綁在貨物上<br>・一個交給乘客拿著<br>・到站的時候，用牌子驗貨、領貨<br><b>兩個牌子對得上，貨物才不會領錯。</b>',
        src: '20.js 第4段第9行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 10, kind: 'open', q: '沒買票就上車，會怎麼樣？驗票員舞弊呢？',
        a: '・乘客、貨物沒票：加倍收費<br>・驗票員舞弊：從重處罰，不寬恕<br><b>兩邊都會受罰，執行規定的人罰得更重。</b>',
        src: '20.js 第4段第11行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    4: [
      { at: 1, kind: 'open', q: '賣票和收錢，為什麼要分成兩個人做？',
        a: '・一個人賣票，一個人收錢<br>・上車發票，到站收票<br>・目的：互相稽查<br><b>工作分開，才能互相檢查，不容易做假。</b>',
        src: '20.js 第5段第2行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 4, kind: 'open', q: '火車中途停車，乘客趁機先下車，誰會受罰？',
        a: '・開火車的洋人：不該中途停車，議罰<br>・乘客：還沒到站就下車，加倍收費<br><b>誰違反了哪一條，就照那一條處罰。</b>',
        src: '20.js 第5段第5行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 5, kind: 'open', q: '小小一張票根，有什麼用？',
        a: '・乘客：上車、下車的憑據<br>・總局：每天查帳的憑據<br><b>有票根可以對，就不容易做假。</b>',
        src: '20.js 第5段第6行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' },
      { at: 7, kind: 'open', q: '站務人員做了什麼事，會被開除？',
        a: '・客位、貨物「以多報少」<br>・定即議罰，革退不用<br><b>以多報少就是貪汙，所以罰得最重。</b>',
        src: '20.js 第5段第8行 ask（備課用書「教學問題引導」1～14 題與課本「問題討論」一的答案，問法改寫成口語；條列與小結論為 Claude 依答案整理）' }
    ],
    end: [
      { kind: 'open', q: '這份章程，對乘客和站務人員罰得一樣重嗎？',
        a: '・乘客沒買票：只要加倍付錢<br>・站務人員作假：從重處罰，最重開除<br><b>執行規定的人犯規，罰得更重。</b>',
        src: '課本「問題討論」一＋備課用書答案（對乘客逃票的懲罰較輕，對站務人員徇私舞弊從重議罰）；問法、小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '從這份章程，可以看出哪些管理的方法？',
        a: '・一視同仁：不管是誰，都要買票<br>・分工負責：賣票、收錢、驗票都分開<br>・互相檢查：用車票和票根對帳<br><b>規定清楚、分工清楚，才管得好。</b>',
        src: '課本「問題討論」一＋備課用書答案（一視同仁、分層負責、以票根為據的監督機制）；條列、小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

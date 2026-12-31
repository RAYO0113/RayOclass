/* 課文畫卷設定：〈樂府詩選—飲馬長城窟行〉。引擎＝hj/index.html；開法 hj/index.html?l=yinma。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/37.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '樂府詩選—飲馬長城窟行',
  file: '37',
  maxCol: 9,
  clauseCol: true,
  author: { dynasty: '漢', name: '佚名' },
  leadArt: {},
  pans: [
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'yinma/s01' },   /* 河邊的青草一路長到遠方，婦人站在河岸往遠處看 */
        { from: 1, img: 'yinma/s02' },   /* 夜裡她睡著了，夢見丈夫就站在身旁 */
        { from: 3, img: 'yinma/s03' }   /* 她忽然醒來，身邊沒有人；遠方，丈夫一個人在趕路 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'yinma/s04' },   /* 冬天，沒有葉子的桑樹在風裡，遠處是寒冷的海 */
        { from: 1, img: 'yinma/s05' }   /* 隔壁人家一家團聚，燈火明亮；她一個人站在門口 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'yinma/s06' },   /* 遠方的客人來到門口，把一封鯉魚形的信交給她 */
        { from: 1, img: 'yinma/s07' },   /* 她叫孩子一起打開鯉魚形的木板，裡面有一塊白絹 */
        { from: 2, img: 'yinma/s08' }   /* 她挺直身子跪著讀信 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語與「宿昔」「魚雁」的解釋、字音：教育部《重編國語辭典修訂本》（觸景生情、朝思暮想、魂牽夢縈、天各一方、輾轉反側、冷暖自知、形單影隻、喜出望外、紙短情長為 Claude 依課文情境補）；書信別稱：龍騰教師用書 P.149 批注；枯桑海水「看似無枝葉」、雙鯉魚「成雙」對比孤單、加餐與〈行行重行行〉：三民文選備課用書；疊字：教師用書「類疊」批注＋字義，為 Claude 縮寫',
  zy: {
    '0-0': [['青青河畔草', '觸景生情　看見眼前景象，引發內心種種情緒。', '成語'], ['綿綿', '疊字：「青青」寫草的顏色，「綿綿」寫連綿不斷的樣子。兩個疊字放在句子開頭，讀起來有節奏。', '補充']],
    '0-1': [['不可思', '朝思暮想　白天晚上都在想念，形容思念極深。', '成語'], ['宿昔', '這裡是「昨夜」。「宿昔」還有「往日」「時常」的意思，要看上下文。', '補充']],
    '0-2': [['夢見', '魂牽夢縈ㄧㄥˊ　形容十分掛念、思念的樣子。', '成語']],
    '0-3': [['各異縣', '天各一方　分離後各住一地，相隔遙遠。', '成語'], ['展轉', '輾轉反側　形容因心事而翻來覆去睡不著覺。也寫作「展轉反側」。', '成語']],
    '1-0': [['枯桑', '枯桑看起來沒有枝葉，其實知道風在吹；海水看起來沒有結凍，其實知道天冷。', '補充'], ['知天寒', '冷暖自知　水的冷暖，喝的人自己才知道。比喻自己的體會，自己最清楚。', '成語']],
    '1-1': [['誰肯', '形單影隻ㄓ　形容孤單無依。', '成語']],
    '2-0': [['客從遠方來', '喜出望外　因意想不到的喜事而特別高興。', '成語'], ['雙鯉魚', '「雙」是成雙，也襯托出她一個人的孤單。', '補充']],
    '2-1': [['鯉魚', '魚雁　指書信。「魚」出自本詩；「雁」出自《漢書》蘇武的故事：把信綁在雁腳上。', '補充'], ['尺素書', '書信的別稱：尺素、尺書、尺牘ㄉㄨˊ、書函、書簡、魚雁。', '補充']],
    '2-3': [['加餐食', '民歌常用「加餐」叮嚀對方照顧身體，例如〈行行重行行〉：「棄置勿復道，努力加餐飯。」', '補充'], ['長相憶', '紙短情長　深長的情意，不是筆墨寫得完的。', '成語']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '龍騰 技高國文第一冊 補充講義第九課（附答案）：八、形音義辨析「一字多音」㉕㉗～㉟（P.110～111）；（三）〈飲馬長城窟行〉與〈長干行〉比較 ⑬⑮⑯（P.106，原題是勾選，這裡直接寫字）',
  hbPage: { 0: 'P.110', 1: 'P.111', 2: 'P.106、P.110' },
  hb: {
    0: ['「青青」河畔草{28|ㄑㄧㄥ}：綠色的',
        '郁郁「青青」{29|ㄐㄧㄥ}：草木茂盛',
        '在我「傍」{25|ㄆㄤˊ}　依山「傍」水{27|ㄅㄤˋ}',
        '忽「覺」{30|ㄐㄩㄝˊ}　睡「覺」{31|ㄐㄧㄠˋ}'],
    1: ['「相」音{34|ㄒㄧㄤ}，有三個意思',
        '我：誰肯相為言　你：相迎不道遠',
        '互相：展轉不相見',
        '「相」音{35|ㄒㄧㄤˋ}：長相、吉人天相'],
    2: ['「遺」我{32|ㄨㄟˋ}　不「遺」餘力{33|ㄧˊ}',
        '全詩用第{13|一}人稱來寫',
        '收信以前：婦人對丈夫{15|單向}的思念',
        '收信以後：夫婦{16|雙向}的思念']
  },
  extras: {
    0: [
      { type: 'page', name: '頂針接龍：一句接一句',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.4em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>上一句</th><th>下一句</th><th>她在哪裡？</th></tr><tr><th>綿綿思<b>遠道</b></th><td class="blk" onclick="this.classList.toggle(\'on\')"><b>遠道</b>不可思</td><td class="blk" onclick="this.classList.toggle(\'on\')">醒著，想念遠方的他</td></tr><tr><th>宿昔<b>夢見</b>之</th><td class="blk" onclick="this.classList.toggle(\'on\')"><b>夢見</b>在我傍</td><td class="blk" onclick="this.classList.toggle(\'on\')">夢裡，他就在身旁</td></tr><tr><th>忽覺在<b>他鄉</b></th><td class="blk" onclick="this.classList.toggle(\'on\')"><b>他鄉</b>各異縣</td><td class="blk" onclick="this.classList.toggle(\'on\')">醒來，他還在他鄉</td></tr></table>',
        noteSrc: '龍騰教師用書 P.148 批注「頂針」（切換場景，交織夢境與現實）、文章結構表（景色、夢境、夢醒、現實）；場景說明為 Claude 縮寫' }
    ],
    2: [
      { type: 'page', name: '詩裡沒有馬，為什麼叫〈飲馬長城窟行〉？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.4em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>飲ㄧㄣˋ馬</th><td class="blk" onclick="this.classList.toggle(\'on\')">給馬喝水</td></tr><tr><th>長城窟ㄎㄨ</th><td class="blk" onclick="this.classList.toggle(\'on\')">長城下的泉水洞窟</td></tr><tr><th>行</th><td class="blk" onclick="this.classList.toggle(\'on\')">樂曲，後來是樂府詩的體裁</td></tr><tr><th>原本寫什麼</th><td class="blk" onclick="this.classList.toggle(\'on\')">軍旅生活的艱苦</td></tr><tr><th>後來也寫</th><td class="blk" onclick="this.classList.toggle(\'on\')">女子思念出征的丈夫</td></tr></table>',
        noteSrc: '龍騰課本 P.146 題解；行（原意「樂曲」）也見補充講義 P.103 ④，飲ㄧㄣˋ馬也見 P.110 ㉓' },
      { type: 'page', name: '她的心情，高高低低',
        body: '<style>#sheet .cvw{position:relative;font-size:.95em} #sheet .cvw svg{position:absolute;left:14%;top:0;width:86%;height:8.5em;color:var(--c);opacity:.45} #sheet .cvw table{position:relative;table-layout:fixed;width:100%;border-collapse:separate;border-spacing:.25em 0;margin:0} #sheet .cvw td,#sheet .cvw th{border:0;padding:0;height:1.7em;line-height:1.25;text-align:center;vertical-align:middle;white-space:nowrap} #sheet .cvw td:not(.blk),#sheet .cvw th{background:none} #sheet .cvw td.blk{border:2px solid var(--c);border-radius:var(--rk-r-s);background-color:rgb(var(--rk-paper));font-weight:700;font-size:.86em} #sheet .cvw .up{width:14%;color:var(--rk-mute);font-size:.8em;text-align:left} #sheet .cvw .up i{font-style:normal} #sheet .cvw th{height:2.9em;border-top:2px solid var(--rk-line);font-size:.9em} @media(max-width:600px){#sheet .cvw{font-size:.62em} #sheet .cvw .up{width:8%} #sheet .cvw .up i{display:none} #sheet .cvw svg{left:8%;width:92%} #sheet .cvw td.blk{font-size:.7em}}</style><div class="cvw"><svg viewBox="0 0 50 50" preserveAspectRatio="none"><polyline points="5,25 15,35 25,45 35,5 45,15" fill="none" stroke="currentColor" stroke-width="4" vector-effect="non-scaling-stroke"/></svg><table><tr><td class="up">▲<i> 高興</i></td><td></td><td></td><td></td><td class="blk" onclick="this.classList.toggle(\'on\')">歡喜</td><td></td></tr><tr><td class="up"></td><td></td><td></td><td></td><td></td><td class="blk" onclick="this.classList.toggle(\'on\')">有點惆悵</td></tr><tr><td class="up"></td><td class="blk" onclick="this.classList.toggle(\'on\')">想念</td><td></td><td></td><td></td><td></td></tr><tr><td class="up"></td><td></td><td class="blk" onclick="this.classList.toggle(\'on\')">失落</td><td></td><td></td><td></td></tr><tr><td class="up">▼<i> 難過</i></td><td></td><td></td><td class="blk" onclick="this.classList.toggle(\'on\')">最孤單</td><td></td><td></td></tr><tr><th class="up"></th><th>看到<br>青草</th><th>夢醒<br>以後</th><th>別人<br>團聚</th><th>收到<br>信</th><th>讀完<br>信</th></tr></table></div>',
        noteSrc: '龍騰學習卷第 7 題（心情圖：先降，收到信轉為欣喜）、進階卷第 9 題（情緒曲線：想到鄰人最低，收到信最高，讀信後因沒提到歸期略降）、文章結構表；心情用詞為 Claude 依賞析縮寫' },
      { type: 'page', name: '和〈長干行〉比一比',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.3} #sheet table.sy td,#sheet table.sy th{padding:.2em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>飲馬長城窟行</th><th>長干行</th></tr><tr><th>丈夫去哪裡</th><td class="blk" onclick="this.classList.toggle(\'on\')">出征，守邊疆</td><td class="blk" onclick="this.classList.toggle(\'on\')">出遠門經商</td></tr><tr><th>看到什麼</th><td class="blk" onclick="this.classList.toggle(\'on\')">河邊的青草</td><td class="blk" onclick="this.classList.toggle(\'on\')">門前的綠苔</td></tr><tr><th>襯托孤單</th><td class="blk" onclick="this.classList.toggle(\'on\')">鄰居團聚</td><td class="blk" onclick="this.classList.toggle(\'on\')">蝴蝶雙飛</td></tr><tr><th>丈夫的信</th><td class="blk" onclick="this.classList.toggle(\'on\')">收到了</td><td class="blk" onclick="this.classList.toggle(\'on\')">還在等</td></tr><tr><th>最後的心情</th><td class="blk" onclick="this.classList.toggle(\'on\')">歡喜又惆悵</td><td class="blk" onclick="this.classList.toggle(\'on\')">盼望去迎接</td></tr></table>',
        noteSrc: '龍騰課本兩首題解、課文注釋與教師用書批注、賞析；課本自我評量第 10 題、三民文選備課「比較」表（結局）。已避開補充講義 P.106 的比較表（類型、敘事視角、內容、情節轉折、敘事技巧）；用詞為 Claude 縮寫' }
    ]
  },
  asks: {
    0: [
      { at: 0, kind: 'open', q: '什麼景色讓她想起丈夫？和思念哪裡像？',
        a: '・河邊翠綠的青草<br>・青草一路長到遠方，丈夫也在遠方<br>・青草連綿不斷，思念也連綿不斷<br><b>寫的是青草，想的是遠方的他。</b>',
        src: '37.js 第1段第1行 ask（龍騰教師用書「課文引導提問」①（景色）②（頂針）③（枯桑）④（收信前後）與頁面批注、賞析（歸期、羨慕鄰里）；「不可思」：三民文選備課「問題引導」二＋龍騰進階卷第 5 題；收信動作：教師用書批注「恭謹珍惜」＋三民批注「呼、烹、長跪」。問法改寫成口語，小結論為 Claude 整理）' },
      { at: 1, kind: 'open', q: '明明很想他，為什麼說「不可思」？',
        a: '・丈夫不在身邊，再怎麼想也見不到面<br>・提醒自己：不要太難過<br>・可是看到青草就想，睡著了也夢見他<br><b>嘴上說不要想，心裡一直在想。</b>',
        src: '37.js 第1段第2行 ask（龍騰教師用書「課文引導提問」①（景色）②（頂針）③（枯桑）④（收信前後）與頁面批注、賞析（歸期、羨慕鄰里）；「不可思」：三民文選備課「問題引導」二＋龍騰進階卷第 5 題；收信動作：教師用書批注「恭謹珍惜」＋三民批注「呼、烹、長跪」。問法改寫成口語，小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '句子頭尾相接，讀起來有什麼效果？',
        a: '・遠道、夢見、他鄉：場景換得很快<br>・想念→作夢→醒來，在夢境和現實之間來回<br>・一句接一句，讀來流暢，像思念停不下來<br><b>句子接得緊，思念也接得緊。</b>',
        src: '37.js 第1段第4行 ask（龍騰教師用書「課文引導提問」①（景色）②（頂針）③（枯桑）④（收信前後）與頁面批注、賞析（歸期、羨慕鄰里）；「不可思」：三民文選備課「問題引導」二＋龍騰進階卷第 5 題；收信動作：教師用書批注「恭謹珍惜」＋三民批注「呼、烹、長跪」。問法改寫成口語，小結論為 Claude 整理）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '枯桑、海水「知道」什麼？她想說什麼？',
        a: '・枯桑沒有葉子，也感受得到風<br>・海水感受得到天氣寒冷<br>・她嘴上不說，久別的辛苦自己知道<br><b>說不出口的苦，只有自己知道。</b>',
        src: '37.js 第2段第1行 ask（龍騰教師用書「課文引導提問」①（景色）②（頂針）③（枯桑）④（收信前後）與頁面批注、賞析（歸期、羨慕鄰里）；「不可思」：三民文選備課「問題引導」二＋龍騰進階卷第 5 題；收信動作：教師用書批注「恭謹珍惜」＋三民批注「呼、烹、長跪」。問法改寫成口語，小結論為 Claude 整理）' },
      { at: 1, kind: 'open', q: '看到別人回家團聚，她心裡怎麼想？',
        a: '・別人有家人可以疼愛，她只有一個人<br>・看見別人和樂，她又羨慕又感慨<br>・苦沒有人可以說，也沒有人來安慰<br><b>別人愈熱鬧，她愈覺得孤單。</b>',
        src: '37.js 第2段第2行 ask（龍騰教師用書「課文引導提問」①（景色）②（頂針）③（枯桑）④（收信前後）與頁面批注、賞析（歸期、羨慕鄰里）；「不可思」：三民文選備課「問題引導」二＋龍騰進階卷第 5 題；收信動作：教師用書批注「恭謹珍惜」＋三民批注「呼、烹、長跪」。問法改寫成口語，小結論為 Claude 整理）' }
    ],
    2: [
      { at: 1, kind: 'open', q: '收到信，她做了哪些動作？看得出什麼心情？',
        a: '・呼：趕快叫孩子來<br>・烹：打開鯉魚形的信盒<br>・長跪、讀：挺直身子跪著，恭敬地讀<br><b>她很高興，也很珍惜這封信。</b>',
        src: '37.js 第3段第2行 ask（龍騰教師用書「課文引導提問」①（景色）②（頂針）③（枯桑）④（收信前後）與頁面批注、賞析（歸期、羨慕鄰里）；「不可思」：三民文選備課「問題引導」二＋龍騰進階卷第 5 題；收信動作：教師用書批注「恭謹珍惜」＋三民批注「呼、烹、長跪」。問法改寫成口語，小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '收到信以前和以後，她的心情有什麼不同？',
        a: '・以前：分開很久，沒有人安慰，悲傷又無奈<br>・以後：有丈夫的消息和關心，轉為歡喜<br><b>一封信，讓悲傷變成歡喜。</b>',
        src: '37.js 第3段第4行 ask（龍騰教師用書「課文引導提問」①（景色）②（頂針）③（枯桑）④（收信前後）與頁面批注、賞析（歸期、羨慕鄰里）；「不可思」：三民文選備課「問題引導」二＋龍騰進階卷第 5 題；收信動作：教師用書批注「恭謹珍惜」＋三民批注「呼、烹、長跪」。問法改寫成口語，小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '信裡沒有說到哪一件事？這表示什麼？',
        a: '・沒有說什麼時候回家<br>・表示短時間還回不來<br>・戰爭還沒結束，兩個人還是要分開<br><b>歡喜裡，還藏著一點惆悵。</b>',
        src: '37.js 第3段第4行 ask（龍騰教師用書「課文引導提問」①（景色）②（頂針）③（枯桑）④（收信前後）與頁面批注、賞析（歸期、羨慕鄰里）；「不可思」：三民文選備課「問題引導」二＋龍騰進階卷第 5 題；收信動作：教師用書批注「恭謹珍惜」＋三民批注「呼、烹、長跪」。問法改寫成口語，小結論為 Claude 整理）' }
    ],
    end: [
      { kind: 'open', q: '全詩都在寫「思」：看到青草、作夢、讀信，是哪幾句？',
        a: '・看到青草：綿綿思遠道<br>・睡著作夢：夢見在我傍<br>・讀到信：下言長相憶<br><b>從「思念」開始，到「相憶」結束。</b>',
        src: '龍騰教師用書：前後部之比較「詩眼：思」、賞析「以思念始，以相憶終」；問法與小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '從這一家人的分離，看得出當時的社會怎麼了？',
        a: '・男人被徵調去守邊疆、修長城<br>・戰爭和勞役，讓很多家庭分開<br>・民歌是大家一起傳唱的，唱的是很多人的心聲<br><b>一個人的思念，也是那個時代很多人的思念。</b>',
        src: '龍騰課本題解、作者（集體傳唱反映的心聲）、教師用書「寫作背景」；小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '想念一個人，你會怎麼表達？等待時，怎麼排解？',
        a: '・表達：寫信、傳訊息、視訊、看以前的照片<br>・排解：轉移注意力、培養興趣、專心學習<br>・多和身邊的家人、朋友相處<br><b>把想念說出來，也把自己照顧好。</b>',
        src: '龍騰課本「問題與討論」三＋教師用書答案（縮短）；小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

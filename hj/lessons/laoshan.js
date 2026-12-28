/* 課文畫卷設定：〈勞山道士〉。引擎＝hj/index.html；開法 hj/index.html?l=laoshan。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/24.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '勞山道士',
  file: '24',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '清', name: '蒲松齡' },
  leadArt: {},
  pans: [
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'laoshan/s01' },   /* 王生背著書箱上勞山 */
        { from: 2, img: 'laoshan/s02' },   /* 山頂道觀，道士坐蒲團 */
        { from: 5, img: 'laoshan/s03' }   /* 王生拜師，留在觀中 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'laoshan/s04' },   /* 清晨授斧，隨眾採樵 */
        { from: 1, img: 'laoshan/s05' }   /* 手足重繭，偷偷想回家 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'laoshan/s06' },   /* 翦紙如鏡，月明輝室 */
        { from: 3, img: 'laoshan/s07' }   /* 一壺酒，倒不完 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'laoshan/s08' },   /* 擲箸月中，嫦娥起舞 */
        { from: 5, img: 'laoshan/s09' },   /* 三人移席，漸入月中 */
        { from: 7, img: 'laoshan/s10' }   /* 燭來客杳，道士獨坐 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'laoshan/s11' },   /* 王生告辭，道士笑 */
        { from: 5, img: 'laoshan/s12' },   /* 傳授口訣，王生不敢入牆 */
        { from: 8, img: 'laoshan/s13' },   /* 俛首驟入，穿牆而過 */
        { from: 10, img: 'laoshan/s14' }   /* 贈旅費，叮嚀潔持 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'laoshan/s15' },   /* 自詡遇仙，妻子不信 */
        { from: 1, img: 'laoshan/s16' }   /* 頭觸硬壁，額上墳起 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：「手足重繭」為課文原詞；「怙惡不悛」為 PPT 備忘與 A卷用詞；其餘（嬌生慣養、負笈從師、好逸惡勞、餘音繞梁、杳如黃鶴、急功近利、趑趄不前、自吹自擂、惱羞成怒）為 Claude 依文意補；解釋與字音：教育部《重編國語辭典修訂本》。觀寺廟庵、稽首、嫦娥、霓裳舞、廣寒、異史氏：備課用書補注與資料補充 2-18～2-24；另有一說三條：老師 PPT',
  zy: {
    '0-0': [['故家子', '嬌生慣養　從小被寵愛，沒受過折磨、歷練。', '成語']],
    '0-1': [['負笈', '負笈從師　背著書箱，出外拜師求學。', '成語']],
    '0-2': [['觀', '道教的叫「觀」，佛教的叫「寺」；「廟」供奉神明；「庵」是女性出家人住的小佛堂。', '補充']],
    '0-5': [['不能作苦', '好ㄏㄠˋ逸惡ㄨˋ勞　貪圖安逸，討厭勞動。', '成語']],
    '0-6': [['稽首', '一種很隆重的跪拜禮：頭慢慢碰到地面，停留一段時間。拜神、拜祖先、拜師時都用過。', '補充']],
    '1-1': [['手足重繭', '手足重繭　手掌和腳底都長出厚繭。形容非常辛勞。也說「胼ㄆㄧㄢˊ手胝ㄓ足」。', '成語']],
    '2-5': [['盎盂', '另有一說：這裡指酒杯。', '補充']],
    '3-0': [['嫦娥', '傳說是后羿ㄧˋ的妻子，偷吃不死藥，飛上月宮成仙。李商隱詩：「嫦娥應悔偷靈藥，碧海青天夜夜心。」', '補充']],
    '3-2': [['霓裳舞', '白居易也寫過這支舞：「千歌萬舞不可數，就中最愛霓裳舞。」', '補充']],
    '3-3': [['廣寒', '傳說唐玄宗遊月宮，看見「廣寒清虛之府」的題字，後來就用「廣寒宮」稱月宮。', '補充'], ['烈', '另有一說：指聲音的高度，意思接近「嘹ㄌㄧㄠˊ亮」。', '補充']],
    '3-4': [['歌', '餘音繞梁　歌聲繞著屋梁不散。形容音樂美妙，餘味不絕。', '成語']],
    '3-7': [['杳', '杳如黃鶴　比喻一去不返，無影無蹤。', '成語']],
    '4-4': [['小技', '急功近利　急著看到成效，只貪求眼前的利益。', '成語']],
    '4-8': [['逡巡', '趑ㄗ趄ㄐㄩ不前　想要往前走，卻又猶豫不進。', '成語']],
    '4-10': [['潔持', '另有一說：潔身修持。', '補充']],
    '5-0': [['自詡', '自吹自擂ㄌㄟˊ　比喻自我宣傳、吹噓。', '成語']],
    '5-1': [['頭觸硬壁', '碰壁　遭遇挫折。王生是真的撞牆，也是求道失敗。', '補充']],
    '5-3': [['慚忿', '惱羞成怒　羞愧到極點，變成生氣。', '成語'], ['罵', '怙ㄏㄨˋ惡不悛ㄑㄩㄢ　做了壞事，卻不肯悔改。', '成語'], ['而已', '原文後面還有一段「異史氏曰」。「異史氏」是蒲松齡自稱，這一段是他的評論，課本沒有收。', '補充']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '翰林 技高國文(6) 補充講義 L02〈勞山道士〉形近字表 ③、修辭表 ①～⑤（解答版 114f550323）；兩張表各自編號，這裡只放對得到課文的格子。頁碼：檔案看不出這兩張表在哪一頁，先不標',
  hb: {
    0: ['形近字「蒲」團：讀音{3|ㄆㄨˊ}',
        '轉品「請師之」：{1|名詞}→{2|動詞}'],
    2: ['轉品「心奇之」：{3|形容詞}→{4|動詞}',
        '唯恐「樽」盡：借代為{5|酒}']
  },
  extras: {
    3: [
      { type: 'page', name: '四種法術，最後怎麼了？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.3} #sheet table.sy td,#sheet table.sy th{padding:.36em .4em;vertical-align:middle;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th,#sheet table.sy i{white-space:nowrap;font-style:normal} @media(max-width:600px){#sheet table.sy{font-size:.74em} #sheet table.sy td,#sheet table.sy th{padding:.5em .15em} #sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>法術</th><th>課文怎麼寫</th><th>最後怎麼了</th></tr><tr><th>剪紙變月亮</th><td class="blk" onclick="this.classList.toggle(\'on\')">翦紙如鏡</td><td class="blk" onclick="this.classList.toggle(\'on\')">紙圓如鏡而已</td></tr><tr><th>酒倒不完</th><td class="blk" onclick="this.classList.toggle(\'on\')">竟不少減</td><td>課文沒有寫</td></tr><tr><th>筷子變嫦娥</th><td class="blk" onclick="this.classList.toggle(\'on\')">以箸擲月中</td><td class="blk" onclick="this.classList.toggle(\'on\')">已復為箸</td></tr><tr><th>人走進月亮</th><td class="blk" onclick="this.classList.toggle(\'on\')">漸入月中</td><td class="blk" onclick="this.classList.toggle(\'on\')">客杳矣</td></tr></table>',
        noteSrc: '四種法術：備課用書「教學問題引導」第 3 題；「最後」一欄＝課文第三、四段原句，Claude 整理成表' },
      { type: 'page', name: '「過了多久」的詞',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.3} #sheet table.sy td,#sheet table.sy th{padding:.36em .4em;vertical-align:middle;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th,#sheet table.sy i{white-space:nowrap;font-style:normal} @media(max-width:600px){#sheet table.sy{font-size:.74em} #sheet table.sy td,#sheet table.sy th{padding:.5em .15em} #sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>詞</th><th>課文</th><th>意思</th></tr><tr><th>俄頃</th><td>俄頃，月明輝室</td><td class="blk" onclick="this.classList.toggle(\'on\')">不久</td></tr><tr><th>已而</th><td>已而歌曰</td><td class="blk" onclick="this.classList.toggle(\'on\')">過了一會兒</td></tr><tr><th>移時</th><td>移時，月漸暗</td><td class="blk" onclick="this.classList.toggle(\'on\')">不久</td></tr><tr><th>月餘</th><td>過月餘，手足重繭</td><td class="blk" onclick="this.classList.toggle(\'on\')">一個多月</td></tr></table>',
        noteSrc: '課本注釋 18、43；備課用書旁注「已而＝過了一會兒」；「月餘」依語譯「一個多月」。Claude 整理成表' }
    ],
    5: [
      { type: 'page', name: '王生的心情，忽高忽低',
        body: '<style>#sheet .lsm label{display:inline-block;padding:.1em .5em;margin:0 .2em .15em 0;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);font-weight:700;cursor:pointer} #sheet .lsm input{position:absolute;opacity:0;pointer-events:none} #sheet .lsm svg{width:100%;max-height:41vh;font-family:inherit;display:block} #sheet .lsm .pt{opacity:.35;transition:opacity .3s} #sheet .lsm .pt circle{transition:r .3s} #sheet .lsm p{margin:.1em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none} #sheet .lsm .c0{display:block} #sheet .lsm input:checked~.c0{display:none} #ls1:checked~svg .p1{opacity:1} #ls1:checked~svg .p1 circle{r:19px} #ls2:checked~svg .p2{opacity:1} #ls2:checked~svg .p2 circle{r:19px} #ls3:checked~svg .p3{opacity:1} #ls3:checked~svg .p3 circle{r:19px} #ls4:checked~svg .p4{opacity:1} #ls4:checked~svg .p4 circle{r:19px} #ls5:checked~svg .p5{opacity:1} #ls5:checked~svg .p5 circle{r:19px} #ls6:checked~svg .p6{opacity:1} #ls6:checked~svg .p6 circle{r:19px}#ls1:checked~.c1,#ls2:checked~.c2,#ls3:checked~.c3,#ls4:checked~.c4,#ls5:checked~.c5,#ls6:checked~.c6{display:block!important} #ls1:checked~label[for=ls1],#ls2:checked~label[for=ls2],#ls3:checked~label[for=ls3],#ls4:checked~label[for=ls4],#ls5:checked~label[for=ls5],#ls6:checked~label[for=ls6]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)}</style><div class="lsm"><input type="radio" name="ls" id="ls1"><input type="radio" name="ls" id="ls2"><input type="radio" name="ls" id="ls3"><input type="radio" name="ls" id="ls4"><input type="radio" name="ls" id="ls5"><input type="radio" name="ls" id="ls6"><label for="ls1">拜師</label><label for="ls2">砍柴</label><label for="ls3">看法術</label><label for="ls4">又一月</label><label for="ls5">穿牆</label><label for="ls6">撞牆</label><svg viewBox="0 0 1000 390" role="img" aria-label="王生的心情：拜師時高，砍柴時低，看法術又高，又一個月再低，學會穿牆最高，撞牆最低"><path d="M20 195 H980" stroke="var(--rk-line)" stroke-width="3" stroke-dasharray="10 10"/><path d="M85 130 C167.5 130 167.5 268 250 268 C332.5 268 332.5 112 415 112 C500 112 500 285 585 285 C667.5 285 667.5 70 750 70 C832.5 70 832.5 318 915 318" fill="none" stroke="var(--rk-pi-yi)" stroke-width="9" stroke-linecap="round"/><g class="pt p1"><circle cx="85" cy="130" r="13" fill="var(--rk-zhu)"/><text x="85" y="98" font-size="40" font-weight="700" text-anchor="middle" fill="currentColor">拜師</text></g><g class="pt p2"><circle cx="250" cy="268" r="13" fill="var(--rk-zhu)"/><text x="250" y="326" font-size="40" font-weight="700" text-anchor="middle" fill="currentColor">砍柴</text></g><g class="pt p3"><circle cx="415" cy="112" r="13" fill="var(--rk-zhu)"/><text x="415" y="80" font-size="40" font-weight="700" text-anchor="middle" fill="currentColor">看法術</text></g><g class="pt p4"><circle cx="585" cy="285" r="13" fill="var(--rk-zhu)"/><text x="585" y="343" font-size="40" font-weight="700" text-anchor="middle" fill="currentColor">又一月</text></g><g class="pt p5"><circle cx="750" cy="70" r="13" fill="var(--rk-zhu)"/><text x="750" y="38" font-size="40" font-weight="700" text-anchor="middle" fill="currentColor">穿牆</text></g><g class="pt p6"><circle cx="915" cy="318" r="13" fill="var(--rk-zhu)"/><text x="915" y="376" font-size="40" font-weight="700" text-anchor="middle" fill="currentColor">撞牆</text></g></svg><p class="c0">從左到右點一點：王生現在的心情是高還是低？</p><p class="c1">「能之！」：充滿期待</p><p class="c2">「不堪其苦，陰有歸志」：想回家</p><p class="c3">「竊忻慕，歸念遂息」：又想留下</p><p class="c4">「苦不可忍」「心不能待」：決定走</p><p class="c5">「大喜，入謝」：最得意</p><p class="c6">「慚忿，罵老道士」：又丟臉又生氣</p></div>',
        noteSrc: '情節起伏：備課用書「教學問題引導」第 11 題、課本賞析、應用練習 8；課文引句照原文；曲線的高低是 Claude 畫的示意圖' },
      { type: 'page', name: '同一個字，兩個讀音',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.3} #sheet table.sy td,#sheet table.sy th{padding:.24em .4em;vertical-align:middle;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th,#sheet table.sy i{white-space:nowrap;font-style:normal} @media(max-width:600px){#sheet table.sy{font-size:.74em} #sheet table.sy td,#sheet table.sy th{padding:.5em .15em} #sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>字</th><th>課文</th><th>讀音</th><th>課文</th><th>讀音</th></tr><tr><th>觀</th><th>有觀宇</th><td class="blk" onclick="this.classList.toggle(\'on\')"><i>ㄍㄨㄢˋ</i><br>道教的廟宇</td><th>神觀爽邁</th><td class="blk" onclick="this.classList.toggle(\'on\')"><i>ㄍㄨㄢ</i><br>容貌儀態</td></tr><tr><th>少</th><th>少慕道</th><td class="blk" onclick="this.classList.toggle(\'on\')"><i>ㄕㄠˋ</i><br>從小</td><th>竟不少減</th><td class="blk" onclick="this.classList.toggle(\'on\')"><i>ㄕㄠˇ</i><br>稍微</td></tr><tr><th>勝</th><th>良宵勝樂</th><td class="blk" onclick="this.classList.toggle(\'on\')"><i>ㄕㄥˋ</i><br>美好</td><th>不勝酒力</th><td class="blk" onclick="this.classList.toggle(\'on\')"><i>ㄕㄥ</i><br>承受</td></tr></table>',
        noteSrc: '讀音、意思：課本注釋 4、6、9、22、30 與課本印的注音；「不勝」：備課用書旁注「承受」。Claude 整理成表' }
    ]
  },
  asks: {
    0: [
      { at: 4, kind: 'open', q: '作者怎麼寫道士？從外表和內在各找一句。',
        a: '・外表：坐蒲團上，素髮垂領，神觀爽邁<br>・內在：叩而與語，理甚玄妙<br><b>外表像仙人，談吐有學問，所以想拜師。</b>',
        src: '24.js 第1段第5行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' },
      { at: 5, kind: 'open', q: '道士才剛見面，就說王生「恐嬌惰不能作苦」。這句話有什麼作用？',
        a: '・呼應前面的「故家子」：大戶子弟，過慣好日子<br>・看出道士很會看人<br>・先埋伏筆：王生後面真的吃不了苦<br><b>一句話預告了結局，這就是伏筆。</b>',
        src: '24.js 第1段第6行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '王生剛入門，道士為什麼先叫他去砍柴？',
        a: '・道觀的生活需要柴火<br>・鍛鍊體力和意志<br>・看看他是不是真的能吃苦<br><b>砍柴既是生活需要，也是考驗。</b>',
        src: '24.js 第2段第1行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' }
    ],
    2: [
      { at: 6, kind: 'open', q: '從分酒到喝酒，王生的想法怎麼變？找出課文的句子。',
        a: '・先懷疑：「壺酒何能遍給？」<br>・再擔心：「唯恐樽盡」<br>・最後驚奇：「竟不少減。心奇之」<br><b>從不相信到驚奇，法術開始吸引他。</b>',
        src: '24.js 第3段第7行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' }
    ],
    3: [
      { at: 9, kind: 'open', q: '道士為什麼在大家面前展露法術？',
        a: '・看看王生面對喝酒、美女的反應<br>・讓他知道：享樂是虛幻的，不是學道的目的<br><b>表面上是玩樂，其實是在考驗王生。</b>',
        src: '24.js 第4段第10行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' },
      { at: 10, kind: 'open', q: '王生本來想回家，為什麼又留下來？他有沒有看懂道士的用意？',
        a: '・「竊忻慕」：他羨慕的是神奇的法術<br>・他沒有想通，為什麼要先砍柴<br>・所以留下來，不是因為能吃苦了<br><b>他留下來是為了法術，不是為了學道。</b>',
        src: '24.js 第4段第11行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' }
    ],
    4: [
      { at: 5, kind: 'open', q: '道士會那麼多法術，王生為什麼只要穿牆術？',
        a: '・他等不及了：「心不能待」<br>・長生術要學很久，他只求一招馬上能用的<br>・回家以後才看得出來：他想拿來炫耀<br><b>他要的是速成的法術，不是慢慢修行。</b>',
        src: '24.js 第5段第6行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' },
      { at: 6, kind: 'open', q: '道士笑了兩次。這兩次「笑」，意思一樣嗎？',
        a: '・第一次「笑曰」：早就料到，會心一笑<br>・第二次「笑而允之」：笑他動機不好<br><b>一次是早就料中，一次是笑他想得太美。</b>',
        src: '24.js 第5段第7行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' },
      { at: 9, kind: 'open', q: '穿牆要怎麼做？最重要的訣竅是什麼？',
        a: '・步驟：先唸咒語，再低頭快跑，衝進牆裡<br>・訣竅：「勿逡巡」，不要遲疑<br><b>從「不敢入」到「奔而入」，關鍵在相信自己做得到。</b>',
        src: '24.js 第5段第10行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' }
    ],
    5: [
      { at: 1, kind: 'open', q: '同樣是「奔而入」，在道觀穿得過去，回家為什麼失靈？',
        a: '・道士交代過：「歸宜潔持，否則不驗」<br>・王生一到家就「自詡遇仙」，當場表演<br>・他學穿牆術，只是為了炫耀<br><b>心態不正，法術就不靈。</b>',
        src: '24.js 第6段第2行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' },
      { at: 3, kind: 'open', q: '最後王生罵道士，故事就結束了。這樣的結局有什麼效果？',
        a: '・諷刺不想努力、只想得到好處的人<br>・「碰壁」有另一層意思：想一步登天，就會處處碰壁<br>・他只會罵別人，沒有檢討自己<br><b>結局好笑，也在諷刺想走捷徑的人。</b>',
        src: '24.js 第6段第4行 ask（備課用書「教學問題引導」1～10 題、應用練習 4、5；第五段「為什麼只要穿牆術」為 PPT 提問；第三段一題為 Claude 依課文與段析出題，第四段第二題的第三條答案為 Claude 依第五段「苦不可忍」整理）' }
    ],
    end: [
      { kind: 'open', q: '道士的法術裡，你覺得哪一種最神奇？說一個理由。',
        a: '・先回想五種：剪紙變月亮、酒倒不完、筷子變嫦娥、走進月宮、穿牆<br>・例如剪紙變月亮：一張紙照亮整間房間，還引出後面的嫦娥<br><b>沒有標準答案，理由要從課文找。</b>',
        src: '課本「問題討論」第一題；備課用書 2-23 參考解答，縮短' },
      { kind: 'open', q: '王生學道，為什麼失敗？',
        a: '・意志不堅定：兩次受不了苦，都想回家<br>・只想速成：不學基本功，只要一招法術<br>・動機不正：學穿牆術，是為了炫耀<br><b>不能吃苦、想速成、愛炫耀，所以失敗。</b>',
        src: '備課用書「教學問題引導」第 10 題（課後統整），縮短' },
      { kind: 'open', q: '目標一直達不到，該堅持，還是停下來？',
        a: '・先問自己：我是不是真的喜歡這個目標？<br>・真的喜歡：繼續努力，成功要花時間<br>・不喜歡或不適合：可以停下來，換一個方向<br><b>停下來換方向，不代表失敗。重點是想清楚為什麼。</b>',
        src: '課本「問題討論」第二題；備課用書 2-23 參考解答，縮短' }
    ]
  }
};

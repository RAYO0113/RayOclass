/* 課文畫卷設定：〈始得西山宴遊記〉。引擎＝hj/index.html；開法 hj/index.html?l=xishan。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/23.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '始得西山宴遊記',
  file: '23',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '唐', name: '柳宗元' },
  leadArt: {},
  pans: [
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'xishan/s01' },   /* 貶居永州，憂懼不安 */
        { from: 2, img: 'xishan/s02' },   /* 上高山，入深林，窮迴谿 */
        { from: 3, img: 'xishan/s03' }   /* 披草而坐，傾壺而醉 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'xishan/s04' },   /* 坐法華西亭，望見西山 */
        { from: 1, img: 'xishan/s05' },   /* 渡湘江，斫榛莽，焚茅茷 */
        { from: 2, img: 'xishan/s06' },   /* 登上山頂，俯瞰數州 */
        { from: 5, img: 'xishan/s07' },   /* 縈青繚白，外與天際 */
        { from: 8, img: 'xishan/s08' }   /* 引觴滿酌，暮色自遠而至 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語解釋與字音：教育部《重編國語辭典修訂本》；惴惴不安、漫無目的、無遠弗屆、借酒澆愁、日有所思夜有所夢、一覽無遺、出類拔萃、渾然忘我是 Claude 依課文字義或投影片用語挑的，披荊斬棘、同流合汙、流連忘返是投影片原有用語；「縈青繚白」辭典解作樹林與白雲，這裡照投影片寫青山與白雲；永貞革新：龍騰〈種樹郭橐駝傳〉課本作者介紹；染溪改名愚溪：投影片注釋；〈永州八記〉前四記、後四記的年代：投影片題解；特出／特立：103 年統測引文',
  zy: {
    '0-0': [['僇人', '他參加「永貞革新」，失敗了，被貶到永州當司馬。', '補充'], ['惴慄', '惴ㄓㄨㄟˋ惴不安　因為害怕、擔心，心神不定。', '成語']],
    '0-1': [['漫漫', '漫無目的　沒有任何目標。', '成語']],
    '0-2': [['無遠不到', '無遠弗ㄈㄨˊ屆ㄐㄧㄝˋ　不管多遠，都到得了。', '成語']],
    '0-3': [['傾壺而醉', '借酒澆愁　借喝酒來排遣愁悶。', '成語']],
    '0-4': [['意有所極，夢亦同趣', '日有所思，夜有所夢　白天一直想的事，晚上就可能夢到。', '成語'], ['覺而起', '「覺」當「睡醒」，唸ㄐㄩㄝˊ。「睡覺」的「覺」唸ㄐㄧㄠˋ。', '補充']],
    '1-0': [['九月二十八日', '這是〈永州八記〉的第一篇，年、月、日都寫得很清楚。', '補充']],
    '1-1': [['染溪', '柳宗元後來在這裡蓋房子，把它改名叫「愚溪」。', '補充'], ['斫榛莽', '披荊ㄐㄧㄥ斬棘ㄐㄧˊ　砍掉有刺的草木。比喻克服種種困難。', '成語']],
    '1-4': [['尺寸千里', '尺寸千里　登高遠望，千里的遠景就像在尺寸之間。', '成語'], ['莫得遯隱', '一覽無遺　一眼望去就看得很清楚，沒有遺漏。', '成語']],
    '1-5': [['縈青繚白', '縈青繚白　青山和白雲互相環繞。形容山林風光很美。', '成語']],
    '1-6': [['特出', '有的版本寫「特立」。', '補充'], ['特出', '出類拔萃ㄘㄨㄟˋ　才能特別出眾，超越別人。', '成語'], ['不與培塿為類', '同流合汙　跟壞人一起做壞事。作者說自己不是這樣。', '成語']],
    '1-9': [['不欲歸', '流連忘返　玩得太開心，捨不得離開。', '成語']],
    '1-10': [['心凝形釋', '渾然忘我　整個人融入其中，忘了自己的存在。', '成語']],
    '1-12': [['元和四年', '西元 809 年。〈永州八記〉的前四篇都寫在這一年，後四篇寫在元和七年。', '補充']]
  },
  extras: {
    1: [
      { type: 'page', name: '坐在山頂，三種看法',
        body: '<style>#sheet .xsv label{display:inline-block;padding:.12em .7em;margin:0 .4em .2em 0;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);font-weight:700;cursor:pointer} #sheet .xsv input{position:absolute;opacity:0;pointer-events:none} #sheet .xsv svg{width:100%;max-height:43vh;font-family:inherit;display:block} #sheet .xsv .v1,#sheet .xsv .v2,#sheet .xsv .v3{opacity:0;transition:opacity .5s} #xs1:checked~svg .v1,#xs2:checked~svg .v2,#xs3:checked~svg .v3{opacity:1!important} #sheet .xsv p{margin:.2em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none} #sheet .xsv .c0{display:block} #sheet .xsv input:checked~.c0{display:none} #xs1:checked~.c1,#xs2:checked~.c2,#xs3:checked~.c3{display:block!important} #xs1:checked~label[for=xs1],#xs2:checked~label[for=xs2],#xs3:checked~label[for=xs3]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)}</style><div class="xsv"><input type="radio" name="xs" id="xs1"><input type="radio" name="xs" id="xs2"><input type="radio" name="xs" id="xs3"><label for="xs1">往下看</label><label for="xs2">往遠看</label><label for="xs3">往四周看</label><svg viewBox="0 0 1000 400" role="img" aria-label="坐在西山頂上，往下、往遠、往四周看"><defs><marker id="xsm" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--rk-zhu)" stroke="none"/></marker><clipPath id="xsc"><rect width="1000" height="400" rx="12"/></clipPath></defs><g clip-path="url(#xsc)"><rect width="1000" height="400" fill="var(--rk-pi-yi)" fill-opacity=".1"/><g stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M-20 232 C20 227.6 36 188 60 188 C84 188 100 227.6 140 232 Z" fill="var(--rk-yi)" fill-opacity="0.16"/><path d="M100 232 C135 228.6 149 198 170 198 C191 198 205 228.6 240 232 Z" fill="var(--rk-yi)" fill-opacity="0.16"/><path d="M220 232 C260 228 276 192 300 192 C324 192 340 228 380 232 Z" fill="var(--rk-yi)" fill-opacity="0.16"/><path d="M620 232 C660 228 676 192 700 192 C724 192 740 228 780 232 Z" fill="var(--rk-yi)" fill-opacity="0.16"/><path d="M755 232 C790 228.6 804 198 825 198 C846 198 860 228.6 895 232 Z" fill="var(--rk-yi)" fill-opacity="0.16"/><path d="M860 232 C900 227.4 916 186 940 186 C964 186 980 227.4 1020 232 Z" fill="var(--rk-yi)" fill-opacity="0.16"/><path d="M26 372 C53 369 63.8 342 80 342 C96.2 342 107 369 134 372 Z" fill="var(--rk-yi)" fill-opacity="0.3"/><path d="M136 372 C158 369.6 166.8 348 180 348 C193.2 348 202 369.6 224 372 Z" fill="var(--rk-yi)" fill-opacity="0.3"/><path d="M226 372 C244 370.2 251.2 354 262 354 C272.8 354 280 370.2 298 372 Z" fill="var(--rk-yi)" fill-opacity="0.3"/><path d="M720 372 C740 369.8 748 350 760 350 C772 350 780 369.8 800 372 Z" fill="var(--rk-yi)" fill-opacity="0.3"/><path d="M875 372 C900 369.2 910 344 925 344 C940 344 950 369.2 975 372 Z" fill="var(--rk-yi)" fill-opacity="0.3"/><path d="M806 366 Q842 392 878 366" fill="var(--rk-yi)" fill-opacity=".3"/><g class="v2"><path d="M-20 232 C20 227.6 36 188 60 188 C84 188 100 227.6 140 232 Z" fill="var(--rk-yi)" fill-opacity="0.7"/><path d="M860 232 C900 227.4 916 186 940 186 C964 186 980 227.4 1020 232 Z" fill="var(--rk-yi)" fill-opacity="0.7"/><path d="M460 96 Q280 86 118 180" fill="none" stroke="var(--rk-zhu)" stroke-width="5" stroke-linecap="round" marker-end="url(#xsm)"/><path d="M544 96 Q720 86 884 180" fill="none" stroke="var(--rk-zhu)" stroke-width="5" stroke-linecap="round" marker-end="url(#xsm)"/><text x="120" y="130" font-size="38" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">千里之外</text><text x="880" y="130" font-size="38" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">千里之外</text></g><g class="v3"><ellipse cx="501" cy="150" rx="400" ry="86" fill="none" stroke="var(--rk-zhu)" stroke-width="5" stroke-dasharray="16 13"/><path transform="translate(170 92) scale(1.15)" d="M-52 12 Q-64 -6 -40 -10 Q-32 -30 -8 -22 Q10 -36 26 -18 Q52 -20 50 0 Q62 12 44 14 Z" style="fill:rgb(var(--rk-paper))" stroke-width="2"/><path transform="translate(330 222) scale(0.95)" d="M-52 12 Q-64 -6 -40 -10 Q-32 -30 -8 -22 Q10 -36 26 -18 Q52 -20 50 0 Q62 12 44 14 Z" style="fill:rgb(var(--rk-paper))" stroke-width="2"/><path transform="translate(690 226) scale(1)" d="M-52 12 Q-64 -6 -40 -10 Q-32 -30 -8 -22 Q10 -36 26 -18 Q52 -20 50 0 Q62 12 44 14 Z" style="fill:rgb(var(--rk-paper))" stroke-width="2"/><path transform="translate(842 96) scale(1.2)" d="M-52 12 Q-64 -6 -40 -10 Q-32 -30 -8 -22 Q10 -36 26 -18 Q52 -20 50 0 Q62 12 44 14 Z" style="fill:rgb(var(--rk-paper))" stroke-width="2"/><text x="501" y="48" font-size="38" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">青山、白雲、天邊</text></g><path d="M292 392 C352 372 392 300 430 214 C448 170 466 128 484 118 L518 118 C540 128 556 176 576 222 C612 304 656 372 716 392 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M292 392 C352 372 392 300 430 214 C448 170 466 128 484 118 L518 118 C540 128 556 176 576 222 C612 304 656 372 716 392 Z" fill="var(--rk-yi)" fill-opacity=".42"/><path d="M452 206 C446 250 424 300 398 346 M500 150 C506 210 500 270 508 350 M552 220 C566 270 584 310 610 350" fill="none" stroke-width="1.4" opacity=".55"/><g class="v1"><path d="M136 372 C158 369.6 166.8 348 180 348 C193.2 348 202 369.6 224 372 Z" fill="var(--rk-yi)" fill-opacity="0.85"/><path d="M806 366 Q842 392 878 366 Z" fill="var(--rk-yi)" fill-opacity=".85"/><path d="M462 112 Q300 160 206 330" fill="none" stroke="var(--rk-zhu)" stroke-width="5" stroke-linecap="round" marker-end="url(#xsm)"/><path d="M540 112 Q730 160 832 344" fill="none" stroke="var(--rk-zhu)" stroke-width="5" stroke-linecap="round" marker-end="url(#xsm)"/><text x="112" y="322" font-size="38" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">小土堆</text><text x="918" y="338" font-size="38" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">小洞穴</text></g><g fill="var(--rk-zhu)" stroke="none"><circle cx="501" cy="84" r="9.5"/><path d="M491 97 Q501 91 511 97 L514 113 L530 118 L501 119 L472 118 L488 113 Z"/></g></g></g></svg><p class="c0">作者坐在西山頂上，他看到什麼？點一點</p><p class="c1">若垤若穴：別的山變小，西山就顯得高</p><p class="c2">尺寸千里：千里的景物縮在眼前，一覽無遺</p><p class="c3">縈青繚白：青山白雲圍著西山，更顯得崇高</p></div>',
        noteSrc: '視角（俯瞰、遠眺、環視）、課文、用意：投影片提問 3；圖為 Claude 畫的示意圖（不是真實地圖）' },
      { type: 'page', name: '前後兩次宴遊，差在哪？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>第一段：以前</th><th>第二段：這一次</th></tr><tr><th>西山</th><td class="blk" onclick="this.classList.toggle(\'on\')">未始知西山之怪特</td><td class="blk" onclick="this.classList.toggle(\'on\')">始指異之</td></tr><tr><th>宴</th><td class="blk" onclick="this.classList.toggle(\'on\')">披草而坐，傾壺而醉</td><td class="blk" onclick="this.classList.toggle(\'on\')">引觴滿酌，頹然就醉</td></tr><tr><th>遊</th><td class="blk" onclick="this.classList.toggle(\'on\')">施施而行，漫漫而遊</td><td class="blk" onclick="this.classList.toggle(\'on\')">攀援而登，箕踞而遨</td></tr><tr><th>感受</th><td class="blk" onclick="this.classList.toggle(\'on\')">借酒澆愁，沒有目的</td><td class="blk" onclick="this.classList.toggle(\'on\')">陶醉其中，忘了回家</td></tr></table>',
        noteSrc: '「始得西山」「宴」「遊」三列：投影片提問 4；「感受」一列：投影片賞析' },
      { type: 'page', name: '兩個被貶官的人，兩篇遊記',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>始得西山宴遊記</th><th>醉翁亭記</th></tr><tr><th>作者</th><td class="blk" onclick="this.classList.toggle(\'on\')">柳宗元，貶到永州</td><td class="blk" onclick="this.classList.toggle(\'on\')">歐陽脩，貶到滁州</td></tr><tr><th>種類</th><td class="blk" onclick="this.classList.toggle(\'on\')">山水遊記</td><td class="blk" onclick="this.classList.toggle(\'on\')">臺閣名勝記</td></tr><tr><th>文眼</th><td class="blk" onclick="this.classList.toggle(\'on\')">始</td><td class="blk" onclick="this.classList.toggle(\'on\')">樂</td></tr><tr><th>主旨</th><td class="blk" onclick="this.classList.toggle(\'on\')">物我兩忘</td><td class="blk" onclick="this.classList.toggle(\'on\')">與民同樂</td></tr></table>',
        noteSrc: '投影片「記體名篇比較」（縮短）；〈醉翁亭記〉也有課文畫卷' }
    ]
  },
  asks: {
    0: [
      { at: 0, kind: 'open', q: '剛被貶到永州，作者的心情怎麼樣？',
        a: '・覺得自己是罪人：「為僇人」<br>・常常憂愁、害怕：「恆惴慄」<br>・對未來很茫然<br><b>身分變了，心也一直不安。</b>',
        src: '23.js 第1段第1行 ask（教學投影片的提問、句意說明與賞析；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 4, kind: 'open', q: '坐、醉、臥、夢、覺、起、歸，連著唸有什麼感覺？',
        a: '・節奏很快，一個動作接一個動作<br>・每次都一樣，單調、重複<br>・苦悶的心情沒有消失，連作夢都在想<br><b>去了很多地方，心裡還是悶。</b>',
        src: '23.js 第1段第5行 ask（教學投影片的提問、句意說明與賞析；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 5, kind: 'open', q: '「未始知西山之怪特」這一句，在文章裡有什麼作用？',
        a: '・承上：前面遊過的山水，在這裡做總結<br>・啟下：引出下一段要寫的西山<br><b>西山還沒出現，先讓我們好奇。</b>',
        src: '23.js 第1段第6行 ask（教學投影片的提問、句意說明與賞析；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '作者為什麼要把「九月二十八日」寫得這麼清楚？',
        a: '・這一天，他第一次發現西山的奇特<br>・這一次遊覽，和以前都不一樣<br><b>對自己很重要的日子，才會特別記下來。</b>',
        src: '23.js 第2段第1行 ask（教學投影片的提問、句意說明與賞析；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 5, kind: 'open', q: '作者沒寫西山有多高。他怎麼讓我們覺得很高？',
        a: '・往下看：幾個州都在座位底下<br>・往遠看：千里的景物縮得很小<br>・往四周看：青山白雲都環繞著它<br><b>把別的景物寫小，西山就顯得高。</b>',
        src: '23.js 第2段第6行 ask（教學投影片的提問、句意說明與賞析；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 6, kind: 'open', q: '「不與培塿為類」，作者只是在說山嗎？',
        a: '・說山：西山很高，和小土丘不一樣<br>・說自己：人格高尚，不和別人同流合汙<br><b>西山，就是作者眼中的自己。</b>',
        src: '23.js 第2段第7行 ask（教學投影片的提問、句意說明與賞析；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 9, kind: 'open', q: '兩段都寫喝醉。前後兩次，有什麼不一樣？',
        a: '・第一段：醉了就睡，醒了就回家<br>・第二段：喝到天黑，還捨不得走<br><b>一樣是醉，前面是苦悶，後面是快樂。</b>',
        src: '23.js 第2段第10行 ask（教學投影片的提問、句意說明與賞析；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 11, kind: 'open', q: '他明明去過很多地方，為什麼說自己以前「未始遊」？',
        a: '・以前：漫無目的，只想忘記煩惱<br>・這一次：用心體會，心和山水合在一起<br><b>用心去看，才算真正的「遊」。</b>',
        src: '23.js 第2段第12行 ask（教學投影片的提問、句意說明與賞析；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    end: [
      { kind: 'open', q: '課文裡有四個「始」字，意思一樣嗎？',
        a: '・未「始」知、未「始」遊：曾經<br>・「始」指異之：才<br>・遊於是乎「始」：開始<br><b>從「不曾知道」到「從此開始」，心境變了。</b>',
        src: '投影片的字義與賞析（以「始」字點出心境轉折）；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '作者發現了西山，也發現了什麼？',
        a: '・西山很高，和小土丘不一樣<br>・他把自己的人格，寄託在西山上<br>・他重新發現自己的價值<br><b>找到西山，也找回了自己。</b>',
        src: '投影片提問 4 的說明；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '心情不好的時候，你會去哪裡？回來以後，有什麼不一樣？',
        a: '・去走路、看海、爬山<br>・只是發呆：像第一段，煩惱還在<br>・用心去看、去聽：像第二段，心情會變開闊<br><b>換一個地方，也換一種心情去看。</b>',
        src: '投影片賞析（以山水慰藉自己、重振精神）；問題、舉例、小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

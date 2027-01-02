/* 課文畫卷設定：〈庖丁解牛〉。引擎＝hj/index.html；開法 hj/index.html?l=paoding。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/11.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '庖丁解牛',
  file: '11',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '戰國', name: '莊子' },
  leadArt: {},
  pans: [
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'paoding/s01' },   /* 庖丁為文惠君解牛 */
        { from: 2, img: 'paoding/s02' }   /* 奏刀騞然，合於桑林之舞 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'paoding/s03' }   /* 文惠君讚嘆 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'paoding/s04' },   /* 庖丁釋刀對曰 */
        { from: 1, img: 'paoding/s05' },   /* 所見無非牛者 */
        { from: 3, img: 'paoding/s06' },   /* 以神遇而不以目視 */
        { from: 4, img: 'paoding/s07' }   /* 批大郤，導大窾 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'paoding/s08' },   /* 良庖割，族庖折 */
        { from: 1, img: 'paoding/s09' },   /* 刀刃若新發於硎 */
        { from: 2, img: 'paoding/s10' }   /* 以無厚入有間 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'paoding/s11' },   /* 每至於族，怵然為戒 */
        { from: 2, img: 'paoding/s12' },   /* 謋然已解，如土委地 */
        { from: 3, img: 'paoding/s13' }   /* 提刀而立，躊躇滿志 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'paoding/s14' }   /* 文惠君得養生焉 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：課本應用練習 2、備課用書「從庖丁解牛衍發而來的成語」與賞析、句意；「順其自然」為 Claude 依文意補；解釋與字音：教育部《重編國語辭典修訂本》；「新發於硎」「如土委地」字典沒有整句，照備課用書；庖丁二說、解字、桑林、進、硎、異文、養生主：備課用書補充注釋與疑難辨析；「不是吃補品」為 Claude 補充說明',
  zy: {
    '0-0': [['解牛', '「解」本來就是把牛分割開來：甲骨文畫的是兩隻手、一頭牛、一支角。莊子不說「殺牛」，說「解牛」，已經暗示要順著牛的結構。', '補充'], ['庖丁', '庖丁解牛　比喻對事物瞭解透澈，做事能得心應手。出自本課。', '成語']],
    '0-3': [['桑林之舞', '「桑林」是商湯求雨時的樂舞，動作威武，很有章法。用來形容庖丁的手、肩、腳、膝，配合得有條有理。', '補充'], ['中經首之會', '神乎其技　形容手法、技巧極為高明巧妙。', '成語']],
    '1-0': [['善哉', '出神入化　形容技藝已到達高超絕妙的境界。', '成語']],
    '2-0': [['進乎技', '「進」另一種說法：進獻。意思變成：我喜好的是道，藉著解牛的技術進獻給您看。課本用「超越」。', '補充']],
    '2-2': [['未嘗見全牛', '目無全牛　比喻技藝純熟高超。　注意：不是「沒有整體觀念」。', '成語']],
    '2-3': [['官知止而神欲行', '官止神行　形容技巧純熟，或對某事物有透澈的了解，能從心所欲。', '成語']],
    '2-4': [['批大郤，導大窾', '批郤ㄒㄧˋ導窾ㄎㄨㄢˇ　比喻凡事得其要領，就可以迎刃而解。', '成語'], ['因其固然', '順其自然　順著事物本來的性質，自然發展。', '成語']],
    '2-5': [['肯綮', '中ㄓㄨㄥˋ肯　說話切實扼要，恰到好處。「肯綮」是筋骨相接的地方，後來比喻事情的關鍵。', '成語']],
    '3-0': [['族庖', '越俎ㄗㄨˇ代庖ㄆㄠˊ　掌管祭祀的人放下祭器，代替廚師下廚。比喻超出自己的職分，代替別人做事。也出自《莊子》。', '成語']],
    '3-1': [['新發於硎', '新發於硎　刀剛從磨刀石上磨好，形容刀刃鋒利。也可以指剛展露才華的新人。', '成語'], ['硎', '「硎」另一種說法：鑄造刀劍的模子。整句變成：刀刃像剛做好的一樣。課本用「磨刀石」。', '補充']],
    '3-3': [['恢恢乎', '恢恢有餘　比喻綽綽ㄔㄨㄛˋ有餘，能力、空間都很夠。', '成語'], ['游刃必有餘地', '游刃有餘　比喻對於事情能勝任愉快，從容不費力。', '成語']],
    '4-1': [['怵然為戒', '如履ㄌㄩˇ薄冰　好像走在薄冰上。比喻做事極為謹慎小心。', '成語']],
    '4-2': [['謋然已解', '有的版本多一句「牛不知其死也」：牛還不知道自己已經死了。更能看出庖丁的動作有多快。', '補充'], ['如土委地', '如土委地　像土塊崩解，散落在地上。比喻事情很容易。', '成語']],
    '4-3': [['躊躇滿志', '躊躇滿志　心滿意足，從容自得的樣子。　注意：「躊躇」平常是「猶豫不決」，這裡是「得意」。', '成語'], ['善刀而藏之', '善刀而藏ㄘㄤˊ　把刀擦乾淨收起來。比喻收斂才能，不向人炫耀。「韜ㄊㄠ光養晦ㄏㄨㄟˋ」意思相近。', '成語']],
    '5-0': [['養生', '這裡的「養生」不是吃補品、做運動，是保養生命和精神。這篇選自《莊子》的〈養生主〉。', '補充']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '翰林 技高國文(4) 補充講義〈庖丁解牛〉形似字 ③⑧、一字多義「更」①（114f550245 解答版）；兩張表各自編號，這裡只放對得到課文的三格。頁碼：檔案看不出這兩張表在哪一頁，先不標',
  hb: {
    0: ['形似字表：膝之所「踦」，音{3|ㄧˇ}'],
    3: ['一字多義表：良庖歲「更」刀，音{1|ㄍㄥ}，意思是更換'],
    4: ['形似字表：「謋」然已解，音{8|ㄏㄨㄛˋ}']
  },
  extras: {
    2: [
      { type: 'page', name: '解牛三階段',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.5} #sheet table.sy td,#sheet table.sy th{padding:.6em .5em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap}</style><table class="sy"><tr><th>點開看</th><th>課文怎麼說</th><th>看到什麼</th></tr><tr><th>剛開始</th><td class="blk" onclick="this.classList.toggle(\'on\')">所見無非牛者</td><td class="blk" onclick="this.classList.toggle(\'on\')">牛的外表</td></tr><tr><th>三年後</th><td class="blk" onclick="this.classList.toggle(\'on\')">未嘗見全牛</td><td class="blk" onclick="this.classList.toggle(\'on\')">裡面的結構</td></tr><tr><th>現在</th><td class="blk" onclick="this.classList.toggle(\'on\')">以神遇</td><td class="blk" onclick="this.classList.toggle(\'on\')">不用看，用心領會</td></tr></table>',
        noteSrc: '三階段：課文第三段；意思：課本注釋 ⑬⑭⑮、備課用書「問題討論」一答案' }
    ],
    3: [
      { type: 'page', name: '三種廚師，刀怎麼走',
        body: '<style>#sheet .pdk label{display:inline-block;padding:.12em .9em;margin:0 .5em .2em 0;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);font-weight:700;cursor:pointer} #sheet .pdk input{position:absolute;opacity:0;pointer-events:none} #sheet .pdk svg{width:100%;max-height:43vh;font-family:inherit;display:block} #sheet .pdk .kn{transform:translate(500px,0);transition:transform .9s cubic-bezier(.4,0,.2,1)} #sheet .pdk .hit{opacity:0;transition:opacity .3s .8s} #pk1:checked~svg .kn{transform:translate(335px,58px)} #pk2:checked~svg .kn{transform:translate(880px,120px)} #pk3:checked~svg .kn{transform:translate(500px,172px)} #pk1:checked~svg .hit{opacity:1} #sheet .pdk p{margin:.2em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none} #sheet .pdk .c0{display:block} #sheet .pdk input:checked~.c0{display:none} #pk1:checked~.c1,#pk2:checked~.c2,#pk3:checked~.c3{display:block!important} #pk1:checked~label[for=pk1],#pk2:checked~label[for=pk2],#pk3:checked~label[for=pk3]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)}</style><div class="pdk"><input type="radio" name="pk" id="pk1"><input type="radio" name="pk" id="pk2"><input type="radio" name="pk" id="pk3"><label for="pk1">族庖</label><label for="pk2">良庖</label><label for="pk3">庖丁</label><svg viewBox="0 0 1000 375" role="img" aria-label="三種廚師的刀：砍骨頭、割筋肉、走骨頭中間的空隙"><rect x="30" y="170" width="940" height="195" rx="70" fill="var(--rk-zhu)" fill-opacity=".18"/><g fill="var(--rk-card)" stroke="currentColor" stroke-width="4"><path d="M182 245 C162 208 215 190 235 222 L415 222 C432 190 478 205 470 245 L470 290 C478 332 432 345 415 313 L235 313 C215 345 162 327 182 290 Z"/><path d="M818 245 C838 208 785 190 765 222 L585 222 C568 190 522 205 530 245 L530 290 C522 332 568 345 585 313 L765 313 C785 345 838 327 818 290 Z"/></g><g fill="currentColor" font-size="42" text-anchor="middle"><text x="325" y="298">骨頭</text><text x="675" y="298">骨頭</text><text x="98" y="283">筋肉</text></g><g class="hit" stroke="var(--rk-zhu)" stroke-width="6" fill="none" stroke-linecap="round"><path d="M300 212 L280 188 M370 212 L390 188 M335 226 L325 240 L343 250 L334 262"/></g><g class="kn"><path d="M-10 58 L10 58 L10 138 L0 163 L-10 138 Z" fill="var(--rk-mute)" stroke="currentColor" stroke-width="3"/><rect x="-14" y="0" width="28" height="60" rx="8" fill="currentColor"/></g></svg><p class="c0">點一位廚師，看刀往哪裡走</p><p class="c1">「折也」：砍骨頭，一個月換一把</p><p class="c2">「割也」：割筋肉，一年換一把</p><p class="c3">「以無厚入有間」：走空隙，十九年像新的</p></div>',
        noteSrc: '折、割、以無厚入有間：課文第四段與課本注釋；圖為 Claude 畫的示意圖（不是牛的真實骨骼）' }
    ],
    5: [
      { type: 'page', name: '解牛就是做人',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.34em .5em;text-align:center;border:1px solid var(--rk-line)}</style><table class="sy"><tr><th>牛的身體</th><td class="blk" onclick="this.classList.toggle(\'on\')">複雜的社會</td></tr><tr><th>刀</th><td class="blk" onclick="this.classList.toggle(\'on\')">自己</td></tr><tr><th>筋骨交錯的地方</th><td class="blk" onclick="this.classList.toggle(\'on\')">難處理的事</td></tr><tr><th>順著空隙下刀</th><td class="blk" onclick="this.classList.toggle(\'on\')">順應自然，不硬碰硬</td></tr><tr><th>擦好刀，收起來</th><td class="blk" onclick="this.classList.toggle(\'on\')">做好善後，收斂鋒芒</td></tr></table>',
        noteSrc: '比喻：課本題解、賞析、應用練習 7；「收斂鋒芒」：課本賞析' }
    ]
  },
  asks: {
    0: [
      { at: 3, kind: 'open', q: '莊子從哪兩方面寫庖丁的動作？',
        a: '・視覺：手觸、肩倚、足履、膝踦，像跳舞<br>・聽覺：砉然響然、奏刀騞然，像音樂<br><b>原本血腥的場面，寫成了一場藝術表演。</b>',
        src: '11.js 第1段第4行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' },
      { at: 3, kind: 'open', q: '這一段完全沒有寫牛的反應。為什麼？',
        a: '・只寫庖丁的動作有多美<br>・不寫牛的痛苦，讀者才會專心看他的技術<br><b>寫什麼、不寫什麼，都是作者的選擇。</b>',
        src: '11.js 第1段第4行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '文惠君這一問，在故事裡有什麼作用？',
        a: '・引出庖丁的回答，讓他說出十九年的經驗<br>・文章從這裡進入主題<br><b>一個好問題，帶出整篇的道理。</b>',
        src: '11.js 第2段第1行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' }
    ],
    2: [
      { at: 3, kind: 'open', q: '庖丁從新手到高手，經過哪三個階段？',
        a: '・始：所見無非牛者，只看到牛的外表<br>・三年之後：未嘗見全牛，看懂裡面的結構<br>・方今：以神遇而不以目視，用心神去領會<br><b>從用眼睛看，進步到用心領會。</b>',
        src: '11.js 第3段第4行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' },
      { at: 3, kind: 'open', q: '「以神遇而不以目視」是什麼感覺？生活裡有沒有類似的例子？',
        a: '・看不見的人，在自己家裡也能行動自如<br>・有些廚師閉著眼睛切肉，還能準確把肉片拋進鍋子<br><b>練到很熟，身體自己就知道該怎麼做。</b>',
        src: '11.js 第3段第4行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' },
      { at: 4, kind: 'open', q: '「依乎天理」「因其固然」，可以怎麼用在待人處世？',
        a: '・遇到困難、得失成敗，先看清楚狀況<br>・不硬碰硬，順著情勢，心平氣和去面對<br><b>順應自然，不勉強自己，也不勉強別人。</b>',
        src: '11.js 第3段第5行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' }
    ],
    3: [
      { at: 1, kind: 'open', q: '三種廚師的刀，壽命差多少？為什麼？',
        a: '・族庖：一個月，因為砍骨頭<br>・良庖：一年，因為割筋肉<br>・庖丁：十九年還像新的，因為走空隙<br><b>刀的壽命，要看用刀的方法。</b>',
        src: '11.js 第4段第2行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' },
      { at: 3, kind: 'open', q: '刀不可能真的沒有厚度。那「無厚」在比喻什麼？',
        a: '・放下執著，放下情緒<br>・不強求，就不會失望、埋怨<br><b>把自己看得「薄」一點，路就會變寬。</b>',
        src: '11.js 第4段第4行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' }
    ],
    4: [
      { at: 1, kind: 'open', q: '遇到難下刀的地方，庖丁做了哪些事？',
        a: '・心：怵然為戒，提高警覺<br>・眼睛：視為止，專注看著<br>・手：行為遲、動刀甚微，慢慢來、輕輕下刀<br><b>愈厲害的人，遇到難處愈小心。</b>',
        src: '11.js 第5段第2行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' },
      { at: 3, kind: 'open', q: '完成工作後，庖丁為什麼要「善刀而藏之」？',
        a: '・善後：把工具整理好<br>・收斂鋒芒：不向別人炫耀<br><b>得意的時候，更要懂得收。</b>',
        src: '11.js 第5段第4行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' }
    ],
    5: [
      { at: 0, kind: 'open', q: '文惠君說了兩次「善哉」，稱讚的東西一樣嗎？',
        a: '・第二段的「善哉」：稱讚解牛的技術<br>・第六段的「善哉」：領悟了養生的道理<br><b>從「技」到「道」，文惠君也進步了。</b>',
        src: '11.js 第6段第1行 ask（備課用書「教學問題引導」為主；「三種廚師」「善刀而藏」出自課本賞析，「遇到難下刀的地方」出自備課用書第五段句意）' }
    ],
    end: [
      { kind: 'open', q: '你學專業技能，走到庖丁的哪一個階段了？',
        a: '・剛入學：看到的都是表面，不知道從哪裡下手<br>・練了一陣子：看懂步驟，也懂原理<br>・再往上：不用多想，手自然就會做<br><b>每一位高手，都從「所見無非牛」開始。</b>',
        src: '課本「問題討論」一＋備課用書答案；問法改寫成口語，條列、小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '怎樣才能從「職人」變成「達人」？',
        a: '・不斷練習，每次找出可以再進步的地方<br>・不只學技術，還要想背後的道理<br>・多向老師、專家請教<br><b>技術練熟了，再用心去想，才能由「技」進到「道」。</b>',
        src: '課本「問題討論」二＋備課用書答案；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

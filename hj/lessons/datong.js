/* 課文畫卷設定：〈大同與小康〉。引擎＝hj/index.html；開法 hj/index.html?l=datong。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/28.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '大同與小康',
  file: '28',
  maxCol: 11,
  clauseCol: true,
  author: { dynasty: '禮記', name: '禮運篇' },
  leadArt: {},
  pans: [
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'datong/s01' },   /* 孔子參加歲末大祭 */
        { from: 1, img: 'datong/s02' },   /* 登上宮門外的高臺，長長嘆氣 */
        { from: 3, img: 'datong/s03' }   /* 言偃在旁邊發問 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'datong/s04' },   /* 孔子說起從前的兩個好時代 */
        { from: 1, img: 'datong/s05' },   /* 大家推舉賢能的人 */
        { from: 2, img: 'datong/s06' },   /* 老人、小孩、孤苦的人都有人照顧 */
        { from: 5, img: 'datong/s07' },   /* 把東西和力氣拿出來一起用 */
        { from: 6, img: 'datong/s08' }   /* 夜裡，大門開著 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'datong/s09' },   /* 人人只顧自己的家 */
        { from: 1, img: 'datong/s10' },   /* 城牆與護城河，父親把王位傳給兒子 */
        { from: 2, img: 'datong/s11' },   /* 用禮義教導君臣、父子、兄弟、夫婦 */
        { from: 4, img: 'datong/s12' },   /* 戰爭發生 */
        { from: 5, img: 'datong/s13' }   /* 六位君子以禮治國 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：天下為公、選賢與能、夜不閉戶＝出自本課；力有未逮、民胞物與、路不拾遺、禮崩樂壞＝老師 PPT 第 58、67、70、81 張；任人唯賢＝老師舊版 PPT 第 40 張；推己及人＝A 卷第 12 題解析；物盡其用、人盡其才＝備課用書句意；以身作則＝備課用書「教學問題引導」第 15 題；風行草偃＝課本應用練習 1；鰥寡孤獨、固若金湯、父慈子孝、兄友弟恭、爾虞我詐、勾心鬥角為 Claude 依文意補；解釋與字音：教育部《重編國語辭典修訂本》，文字縮短；蜡祭、臘八粥、言偃、五帝、「志」二說、「功為己」二說、男主外女主內：備課用書 6-13～6-20；「後人旁注」：備課用書頁邊小字、老師 PPT；六君子：課本 P.107；「小康」兩個意思：字典',
  zy: {
    '0-0': [['蜡', '蜡祭是年底的大祭，祭祀和農業有關的神。後來十二月叫「臘月」，十二月初八吃「臘八粥」，都和蜡祭有關。', '補充']],
    '0-2': [['仲尼之嘆', '有人認為「仲尼之嘆，蓋嘆魯也」是後人寫在旁邊的說明，後來混進課文。因為這時候言偃還不知道老師為什麼嘆氣。', '補充'], ['嘆魯', '禮崩樂ㄩㄝˋ壞　典章制度、禮儀教化遭到破壞，社會秩序混亂。', '成語']],
    '0-3': [['言偃', '言偃就是子游，是孔門「文學」科的代表。他注重禮樂，當過魯國的武城宰。', '補充']],
    '1-0': [['大道之行也', '「大道」實行的時候，指五帝的時代：黃帝、顓ㄓㄨㄢ頊ㄒㄩˋ、帝嚳ㄎㄨˋ、堯、舜。', '補充'], ['未之逮', '力有未逮　能力有所不及。', '成語'], ['志', '另有一說：「志」是志向。意思變成：孔子雖然沒趕上，但立志要讓大道再行於天下。', '補充']],
    '1-1': [['天下為公', '天下為公　君位傳給賢人，不傳給兒子；天下為大家所共有。出自本課。', '成語'], ['選賢與能', '選賢與能　選拔有品德的人，把政事託付給有能力的人。出自本課。「任人唯賢」意思相近。', '成語']],
    '1-2': [['不獨親其親', '推己及人　將心比心，設身處地替別人著想。', '成語'], ['不獨子其子', '民胞物與ㄩˇ　把人民當成同胞，把動物當成同類。比喻博愛。', '成語']],
    '1-4': [['矜、寡、孤、獨', '鰥ㄍㄨㄢ寡孤獨　孤獨困苦、無依無靠的人。也寫成「矜寡孤獨」。', '成語'], ['男有分，女有歸', '這是古代農業社會的觀念：男主外，女主內。', '補充']],
    '1-5': [['不必藏於己', '物盡其用　使一切東西發揮最大的功效。', '成語'], ['不必為己', '人盡其才　每個人都能充分發揮自己的才能。', '成語']],
    '1-6': [['外戶而不閉', '夜不閉戶　晚上不用關門防小偷，比喻社會安寧。出自本課。「路不拾遺」意思相近：看到別人掉的東西，不會據為己有。', '成語']],
    '2-1': [['城郭溝池以為固', '固若金湯　比喻防守嚴密。「金」是金屬造的城牆，「湯」是像滾水的護城河。', '成語']],
    '2-2': [['父子', '父慈子孝　父親慈愛，兒女孝順。「兄友弟恭」：兄弟和睦，互相友愛尊敬。', '成語']],
    '2-3': [['功為己', '「以功為己」還有另一種說法：君王用禮義來替自己立功辦事。課本用「獎勵為自己效力的人」。', '補充']],
    '2-4': [['謀用是作', '爾虞ㄩˊ我詐　彼此互相詐騙。「勾心鬥角」意思相近。', '成語']],
    '2-5': [['禹、湯', '禹：傳位給兒子，從此開始世襲。　湯：推翻夏桀ㄐㄧㄝˊ的暴政，建立商朝。', '補充'], ['文、武、成王、周公', '文王：施行仁政。　武王：推翻商紂ㄓㄡˋ，建立周朝。　成王：武王的兒子。　周公：武王的弟弟，制定禮樂制度。', '補充']],
    '2-6': [['刑仁講讓', '以身作則　用自己的言行，當別人的榜樣。', '成語'], ['示民有常', '風行草偃ㄧㄢˇ　風一吹，草就倒下。比喻在上位的人用品德感化人民。', '成語']],
    '2-7': [['小康', '「小康」有兩個意思。本課：安定，但還沒到「大同」的社會。今天常說的「小康家庭」：略有財產，可以養活自己。', '補充']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '翰林 技高國文(4) 補充講義第 6 課（113f550708 教用）：「大同」與「小康」的比較表 ①～⑫（P.49～50）、音義比較表 ②⑤⑥⑦⑧（P.50～51）、修辭表 ①～⑤（P.51）；三張表各自編號。講義印「以仁德唯依歸」，老師手寫改成「為」，這裡照改',
  hbPage: { 0: 'P.51', 1: 'P.49～51', 2: 'P.49～51' },
  hb: {
    0: ['音義表　仲尼「與」於蜡賓：音{6|ㄩˋ}，意思是{7|參與}'],
    1: ['比較表　上古{1|五帝}；以{3|仁}為治',
        '比較表　天下為{5|公}',
        '比較表　以{9|公}出發，以{10|仁德}為依歸',
        '音義表　「矜」寡孤獨：音{2|ㄍㄨㄢ}',
        '音義表　選賢「與」能：音{5|ㄩˇ}',
        '音義表　女有「歸」：意思是{8|歸宿}',
        '修辭表　丘未之逮也：{1|倒裝}',
        '修辭表　不獨「親」其親：{2|名詞}→{3|動詞}'],
    2: ['比較表　{2|三代}之英；以{4|禮義}為紀',
        '比較表　天下為{6|家}',
        '比較表　{7|謀}用是作，{8|兵}由此起',
        '比較表　以{11|私}出發，以{12|禮義}為依歸',
        '修辭表　以「賢」勇知：{4|形容詞}→{5|動詞}']
  },
  extras: {
    1: [
      { type: 'page', name: '孔子說的三個時代',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.76em} #sheet table.sy td,#sheet table.sy th{padding:.4em .25em;white-space:normal}}</style><table class="sy"><tr><th>點開看</th><th>五帝</th><th>→ 夏、商、周</th><th>→ 孔子的時代</th></tr><tr><th>社會</th><td class="blk" onclick="this.classList.toggle(\'on\')">大同</td><td class="blk" onclick="this.classList.toggle(\'on\')">小康</td><td class="blk" onclick="this.classList.toggle(\'on\')">亂世</td></tr><tr><th>靠什麼</th><td class="blk" onclick="this.classList.toggle(\'on\')">德治</td><td class="blk" onclick="this.classList.toggle(\'on\')">禮治</td><td class="blk" onclick="this.classList.toggle(\'on\')">禮只剩儀式</td></tr><tr><th>孔子的心情</th><td class="blk" onclick="this.classList.toggle(\'on\')">嚮往</td><td class="blk" onclick="this.classList.toggle(\'on\')">肯定</td><td class="blk" onclick="this.classList.toggle(\'on\')">感嘆</td></tr></table>',
        noteSrc: '大同、小康、德治、禮治、嚮往、肯定、感嘆：課本題解；亂世：習作「綜合理解練習」3；禮只剩儀式：課本題解「祭禮徒具儀式」；五帝、三代：課本注釋 ⑦⑧、備課用書 6-13。時間排列參考課本 P.107 圖' },
      { type: 'page', name: '放到今天的臺灣來看',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.76em} #sheet table.sy td,#sheet table.sy th{padding:.4em .25em;white-space:normal}}</style><table class="sy"><tr><th>選賢與能</th><td class="blk" onclick="this.classList.toggle(\'on\')">投票選舉</td></tr><tr><th>老有所終</th><td class="blk" onclick="this.classList.toggle(\'on\')">長照、老人安養</td></tr><tr><th>壯有所用</th><td class="blk" onclick="this.classList.toggle(\'on\')">職業訓練、失業補助</td></tr><tr><th>幼有所長</th><td class="blk" onclick="this.classList.toggle(\'on\')">托育、生育補助</td></tr><tr><th>矜寡孤獨廢疾者</th><td class="blk" onclick="this.classList.toggle(\'on\')">孤兒院、身心障礙補助</td></tr></table>',
        noteSrc: '備課用書「教學問題引導」第 6 題；選賢與能＝選舉：A 卷第 14 題解析（中央選舉委員會）；身心障礙補助、職業訓練、托育：老師 PPT 第 87～89 張' }
    ],
    2: [
      { type: 'page', name: '王位傳給誰？',
        body: '<style>#sheet .dtk label{display:inline-block;padding:.12em .8em;margin:0 .4em .2em 0;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);font-weight:700;cursor:pointer} #sheet .dtk input{position:absolute;opacity:0;pointer-events:none} #sheet .dtk svg{width:100%;max-height:43vh;font-family:inherit;display:block} #sheet .dtk .cr{transform:translate(150px,0);transition:transform 1s cubic-bezier(.4,0,.2,1)} #dk1:checked~svg .cr{transform:translate(470px,0)} #dk2:checked~svg .cr{transform:translate(680px,0)} #dk3:checked~svg .cr{transform:translate(870px,0)} #sheet .dtk p{margin:.2em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none} #sheet .dtk .c0{display:block} #sheet .dtk input:checked~.c0{display:none} #dk1:checked~.c1,#dk2:checked~.c2,#dk3:checked~.c3{display:block!important} #dk1:checked~label[for=dk1],#dk2:checked~label[for=dk2],#dk3:checked~label[for=dk3]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)}</style><div class="dtk"><input type="radio" name="dk" id="dk1"><input type="radio" name="dk" id="dk2"><input type="radio" name="dk" id="dk3"><label for="dk1">大同</label><label for="dk2">小康：世</label><label for="dk3">小康：及</label><svg viewBox="0 0 1000 365" role="img" aria-label="君王把王冠傳給賢能的人、兒子或弟弟"><g fill="var(--rk-card)" stroke="currentColor" stroke-width="4" stroke-linejoin="round" font-size="40" font-weight="700" text-anchor="middle"><g transform="translate(150,0)"><circle cx="0" cy="168" r="34"/><path d="M-58 292 C-58 232 -32 212 0 212 C32 212 58 232 58 292 Z"/><text x="0" y="350" stroke="none" fill="currentColor">君王</text></g><g transform="translate(470,0)"><circle cx="0" cy="168" r="34"/><path d="M-58 292 C-58 232 -32 212 0 212 C32 212 58 232 58 292 Z"/><text x="0" y="350" stroke="none" fill="currentColor">賢能的人</text></g><g transform="translate(680,0)"><circle cx="0" cy="168" r="34"/><path d="M-58 292 C-58 232 -32 212 0 212 C32 212 58 232 58 292 Z"/><text x="0" y="350" stroke="none" fill="currentColor">兒子</text></g><g transform="translate(870,0)"><circle cx="0" cy="168" r="34"/><path d="M-58 292 C-58 232 -32 212 0 212 C32 212 58 232 58 292 Z"/><text x="0" y="350" stroke="none" fill="currentColor">弟弟</text></g></g><path d="M250 230 H365 M345 212 L367 230 L345 248" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g class="cr"><path d="M-46 118 L-56 52 L-24 84 L0 40 L24 84 L56 52 L46 118 Z" fill="var(--rk-gold)" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></g></svg><p class="c0">點一個，看王冠傳給誰</p><p class="c1">選賢與能：堯傳給舜，舜傳給禹</p><p class="c2">「世」是父死子繼：禹之後，兒子啟接位</p><p class="c3">「及」是兄終弟及：商朝比較常見</p></div>',
        noteSrc: '課本注釋 ⑫㉗；堯舜禹、禹之後啟接位、商朝兄終弟及較普遍：備課用書 6-20～6-21「禪讓制與世及制」；圖為 Claude 畫的示意圖' },
      { type: 'page', name: '八個「以」：用禮義做什麼',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.76em} #sheet table.sy td,#sheet table.sy th{padding:.4em .25em;white-space:normal}}</style><table class="sy"><tr><th colspan="2">人和人的關係</th><th colspan="2">制度和獎勵</th></tr><tr><th>以正君臣</th><td class="blk" onclick="this.classList.toggle(\'on\')">端正</td><th>以設制度</th><td class="blk" onclick="this.classList.toggle(\'on\')">設立</td></tr><tr><th>以篤父子</th><td class="blk" onclick="this.classList.toggle(\'on\')">使感情敦厚</td><th>以立田里</th><td class="blk" onclick="this.classList.toggle(\'on\')">設立</td></tr><tr><th>以睦兄弟</th><td class="blk" onclick="this.classList.toggle(\'on\')">使感情和睦</td><th>以賢勇知</th><td class="blk" onclick="this.classList.toggle(\'on\')">尊崇</td></tr><tr><th>以和夫婦</th><td class="blk" onclick="this.classList.toggle(\'on\')">使關係和諧</td><th>以功為己</th><td class="blk" onclick="this.classList.toggle(\'on\')">獎勵</td></tr></table>',
        noteSrc: '課文第三段、課本注釋 ㉚～㉞、備課用書語譯' }
    ]
  },
  asks: {
    0: [
      { at: 2, kind: 'open', q: '孔子參加完祭典，為什麼嘆氣？',
        a: '・魯國的祭禮不完備<br>・只有外在的儀式，沒有內在的精神<br><b>他嘆的是：禮已經變成空殼。</b>',
        src: '28.js 第1段第3行 ask（備課用書「教學問題引導」第 1、3、4、5、12、13 題；「君子何嘆」「大門不用關」出自老師 PPT 第 64、90 張，「城牆和護城河」出自老師舊版 PPT 第 86 張；問法改成口語，條列縮短、小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '「君子何嘆？」這一問，在文章裡有什麼作用？',
        a: '・承接上文：孔子的嘆息<br>・引出下文：大同和小康<br><b>一個問題，把前後接起來。</b>',
        src: '28.js 第1段第4行 ask（備課用書「教學問題引導」第 1、3、4、5、12、13 題；「君子何嘆」「大門不用關」出自老師 PPT 第 64、90 張，「城牆和護城河」出自老師舊版 PPT 第 86 張；問法改成口語，條列縮短、小結論為 Claude 整理）' }
    ],
    1: [
      { at: 1, kind: 'open', q: '「天下為公」是什麼意思？領導人怎麼產生？',
        a: '・天下是大家的，統治者沒有私心<br>・領導人由大家推舉，選有品德、有才能的人<br>・位子不傳給自己的子孫<br><b>公，就是不把天下當成自己家的。</b>',
        src: '28.js 第2段第2行 ask（備課用書「教學問題引導」第 1、3、4、5、12、13 題；「君子何嘆」「大門不用關」出自老師 PPT 第 64、90 張，「城牆和護城河」出自老師舊版 PPT 第 86 張；問法改成口語，條列縮短、小結論為 Claude 整理）' },
      { at: 2, kind: 'open', q: '「不獨親其親」，是說不用先愛自己的家人嗎？',
        a: '・不是。「不獨」是「不只」<br>・先愛自己的家人，再推到別人的家人<br>・和孟子說的「老吾老以及人之老，幼吾幼以及人之幼」相近<br><b>從自己家開始，把愛推出去。</b>',
        src: '28.js 第2段第3行 ask（備課用書「教學問題引導」第 1、3、4、5、12、13 題；「君子何嘆」「大門不用關」出自老師 PPT 第 64、90 張，「城牆和護城河」出自老師舊版 PPT 第 86 張；問法改成口語，條列縮短、小結論為 Claude 整理）' },
      { at: 6, kind: 'open', q: '大門不用關，為什麼不怕？',
        a: '・人人沒有私心，不會想占有別人的東西<br>・大家樂意付出，也願意互相照顧<br><b>不用防別人，是因為人人為公。</b>',
        src: '28.js 第2段第7行 ask（備課用書「教學問題引導」第 1、3、4、5、12、13 題；「君子何嘆」「大門不用關」出自老師 PPT 第 64、90 張，「城牆和護城河」出自老師舊版 PPT 第 86 張；問法改成口語，條列縮短、小結論為 Claude 整理）' }
    ],
    2: [
      { at: 1, kind: 'open', q: '小康世界，為什麼需要城牆和護城河？',
        a: '・君王把天下當成自己的私產<br>・彼此會爭奪土地、人民、財物<br>・所以要用城牆和護城河，保護自己擁有的<br><b>東西分成「我的」「你的」，就要防守。</b>',
        src: '28.js 第3段第2行 ask（備課用書「教學問題引導」第 1、3、4、5、12、13 題；「君子何嘆」「大門不用關」出自老師 PPT 第 64、90 張，「城牆和護城河」出自老師舊版 PPT 第 86 張；問法改成口語，條列縮短、小結論為 Claude 整理）' },
      { at: 4, kind: 'open', q: '大同「謀閉而不興」，小康「謀用是作」。為什麼差這麼多？',
        a: '・大同：人人無私互助，東西不分你我，所以沒有奸謀<br>・小康：人我分得很清楚，人人只顧自己家<br>・統治者要用計謀，戰爭也跟著發生<br><b>差別在一個字：大同是「公」，小康是「私」。</b>',
        src: '28.js 第3段第5行 ask（備課用書「教學問題引導」第 1、3、4、5、12、13 題；「君子何嘆」「大門不用關」出自老師 PPT 第 64、90 張，「城牆和護城河」出自老師舊版 PPT 第 86 張；問法改成口語，條列縮短、小結論為 Claude 整理）' },
      { at: 7, kind: 'open', q: '小康的執政者如果不照禮做，會怎麼樣？',
        a: '・在位的人會被罷黜<br>・人民會把他當成禍害<br><b>在小康，有權力的人也要守禮。</b>',
        src: '28.js 第3段第8行 ask（備課用書「教學問題引導」第 1、3、4、5、12、13 題；「君子何嘆」「大門不用關」出自老師 PPT 第 64、90 張，「城牆和護城河」出自老師舊版 PPT 第 86 張；問法改成口語，條列縮短、小結論為 Claude 整理）' }
    ],
    end: [
      { kind: 'open', q: '小康比不上大同，但還是有優點。請從三方面找出來。',
        a: '・政治：建立傳位制度，修築城牆、充實軍備，保衛國家<br>・社會：用禮義訂出規範，百姓知道該怎麼做<br>・經濟：人人願意為增加自己的財物而努力<br><b>有禮義當規範，社會就能安定。</b>',
        src: '課本「問題討論」一＋備課用書 6-17 答案、「教學問題引導」第 16 題；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '大同世界有可能實現嗎？',
        a: '・很難馬上全部實現<br>・但是可以一步一步靠近<br>・安養機構、志工服務，已經實現了一部分<br><b>堅持去做，實現的可能就會變大。</b>',
        src: '備課用書「教學問題引導」第 14 題；問法改寫成口語，條列、小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '你心目中的理想世界，要有哪些條件？',
        a: '・政治：制度公平，有能力的人可以發揮<br>・社會：不同的人都得到平等的對待和照顧<br>・經濟：東西和人才都用得上，沒有人挨餓受凍<br><b>先想清楚要什麼，再想怎麼做到。</b>',
        src: '備課用書「教學問題引導」第 18 題（請學生自由發揮，這裡是示例）；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

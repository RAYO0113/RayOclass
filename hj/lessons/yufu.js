/* 課文畫卷設定：〈漁父〉。引擎＝hj/index.html；開法 hj/index.html?l=yufu。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/27.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '漁父',
  file: '27',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '戰國', name: '屈原' },
  leadArt: {},
  pans: [
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'yufu/s01' },   /* 屈原在江邊徘徊，邊走邊吟唱 */
        { from: 2, img: 'yufu/s02' },   /* 漁父停船，問屈原 */
        { from: 3, img: 'yufu/s03' }   /* 屈原獨自站著，說我獨清、我獨醒 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'yufu/s04' },   /* 漁父坐在船上，勸屈原與世推移 */
        { from: 1, img: 'yufu/s05' }   /* 淈泥揚波，餔糟歠釃：漁父打比方 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'yufu/s06' },   /* 彈去帽子上的灰塵，抖乾淨衣服 */
        { from: 2, img: 'yufu/s07' }   /* 屈原面對湘江，神情堅決 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'yufu/s08' },   /* 漁父微笑，划槳離開 */
        { from: 1, img: 'yufu/s09' },   /* 漁父唱滄浪歌 */
        { from: 3, img: 'yufu/s10' }   /* 小船走遠，屈原還站在江邊 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：課本課文與賞析、備課用書問題引導與賞析、補充講義「源自楚辭的成語」、翰林甲卷第 3、4 題；「眾醉獨醒」為 Claude 依字典補；解釋與字音：教育部《重編國語辭典修訂本》；「與世推移」照課本注釋，「淈泥揚波」照翰林甲卷第 4 題解析（字典沒有整句）；第三人稱與作者疑問、顏色、形容、見、漁父、三閭大夫、《史記》異文、端午、滄浪歌、滄浪一說、濯纓濯足：課本題解、備課用書補注與資料補充；莞的三個讀音：老師 PPT（B3L6漁父課文 第 62 張）',
  zy: {
    '0-0': [['屈原既放', '直接叫出「屈原」，是旁人說故事的口氣（第三人稱）。所以有些學者認為，這篇可能是後人為了悼ㄉㄠˋ念屈原而寫的。', '補充']],
    '0-1': [['顏色', '古今意思不同。「顏色」：這裡是臉色，現在多指色彩。　「形容」：這裡是身體容貌，現在多指描寫。', '補充'], ['形容枯槁', '形容枯槁　身形乾瘦。', '成語']],
    '0-2': [['漁父', '「父」是古代對年長者的通稱，「漁父」就是捕魚的老人。文學裡的漁父，常常是有道家思想的隱士。', '補充'], ['三閭大夫', '屈、景、昭三族，都是楚國王族的分支。屈原自己就是屈氏的後人。', '補充']],
    '0-3': [['眾人皆醉我獨醒', '眾醉獨醒　比喻在混濁的環境中，不同流合汙。', '成語'], ['見放', '「見」放在動詞前面，有兩種意思：①被：「見放」就是被放逐　②我：「敬請見諒」就是請原諒我。', '補充']],
    '1-0': [['與世推移', '與世推移　隨著世俗而進退應變。出自本課。意思相近的有「隨俗方圓」「與世偃ㄧㄢˇ仰」。', '成語']],
    '1-1': [['淈其泥而揚其波', '淈泥揚波　和世人一起混濁，同流合汙。出自本課。', '成語']],
    '1-2': [['餔其糟而歠其釃', '餔糟歠醨ㄌㄧˊ　吃酒渣，喝薄酒。比喻隨波逐流，跟著世俗走的生活態度。出自本課。', '成語']],
    '1-3': [['深思高舉', '懷瑾ㄐㄧㄣˇ握瑜ㄩˊ　瑾、瑜都是美玉，比喻有高貴的美德和才能。　《史記》寫這一段，用「懷瑾握瑜」代替「深思高舉」。', '成語']],
    '2-0': [['新沐者必彈冠', '彈冠振衣　拂去帽子上的灰塵，清潔衣服。後來比喻準備出來做官。　注意：和本課「潔身自愛」的意思不同。', '成語']],
    '2-1': [['受物之汶汶', '同流合汙　跟著世俗起落。後來多指跟壞人一起做壞事。', '成語']],
    '2-2': [['寧赴湘流', '寧為玉碎，不為瓦全　比喻人寧願保全節操而死，也不苟且求活。', '成語'], ['江魚', '相傳屈原在五月五日投汨ㄇㄧˋ羅江，人們划船去救、投米祭他，後來就有端午划龍舟、包粽子。', '補充']],
    '2-3': [['皓皓之白', '擇善固執　選擇正確的事去做，而且堅持不變。', '成語']],
    '3-0': [['莞爾', '「莞」有三個讀音：莞ㄨㄢˇ爾，微笑；莞ㄍㄨㄢ草，一種水草；東莞ㄍㄨㄢˇ，地名。', '補充']],
    '3-1': [['歌曰', '這首〈滄浪歌〉是當時江、漢一帶的民歌，《孟子》裡也有。', '補充'], ['滄浪', '「滄浪」另一種說法：青蒼色的水。課本用「河流名」。', '補充']],
    '3-2': [['濯吾足', '濯纓濯足　①比喻受人敬重或輕視，都是自己招來的　②比喻超脫世俗。　注意：本課的意思是看情況進退。', '成語']],
    '3-3': [['遂去', '分道揚鑣ㄅㄧㄠ　比喻各人依照自己的志向，各奔前程。', '成語'], ['不復與言', '道不同，不相為ㄨㄟˋ謀　思想、志趣不同，就沒辦法一起討論或做事。', '成語']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '翰林 技高國文(3) 補充講義〈漁父〉（115f259247 解答版）：文本透視鏡 ①～⑤；形近字表 ①④、一字多音表 ①②（三張表各自編號）。文本透視鏡原題是勾選、選代號，這裡直接寫出答案的文字。頁碼：檔案看不出在哪一頁，先不標',
  hb: {
    0: ['屈原被放逐後的樣子：{1|神情憔悴，容貌枯瘦}',
        '「舉世皆濁我獨清，眾人皆醉我獨醒」的真義：{2|對自我操守與理想的堅持}',
        '形近字表：形容枯「槁」，音{1|ㄍㄠˇ}'],
    1: ['漁父的處世之道：{3|隨俗進退，遠害全身}',
        '形近字表：「餔」糟歠釃，音{4|ㄅㄨ}',
        '一字多音表：「釃」{1|ㄌㄧˊ}薄酒；{2|ㄙ}斟酒'],
    2: ['屈原表明堅守節操、{4|寧死不屈}的心志'],
    3: ['結局顯現屈原{5|堅定不移、堅貞不屈、不食周粟}的決心']
  },
  extras: {
    1: [
      { type: 'page', name: '文學裡的漁父，有四種樣子',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap}</style><table class="sy"><tr><th>哪一種</th><th>點開看是誰</th></tr><tr><th>儒家</th><td class="blk" onclick="this.classList.toggle(\'on\')">姜太公：等明君來賞識他</td></tr><tr><th>道家</th><td class="blk" onclick="this.classList.toggle(\'on\')">本課漁父：避世隱居，明哲保身</td></tr><tr><th>俠客</th><td class="blk" onclick="this.classList.toggle(\'on\')">護送伍子胥過江的漁父</td></tr><tr><th>文人</th><td class="blk" onclick="this.classList.toggle(\'on\')">張志和、蘇軾：悠閒自在</td></tr></table>',
        noteSrc: '課本 P.91「素養Fun：漁父形象相見歡」' }
    ],
    3: [
      { type: 'page', name: '滄浪之水：洗什麼？',
        body: '<style>#sheet .yfs label{display:inline-block;padding:.12em .9em;margin:0 .5em .2em 0;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);font-weight:700;cursor:pointer} #sheet .yfs input{position:absolute;opacity:0;pointer-events:none} #sheet .yfs svg{width:100%;max-height:41vh;font-family:inherit;display:block} #sheet .yfs .ht,#sheet .yfs .ft{transition:transform 1.1s cubic-bezier(.4,0,.2,1),opacity .6s} #sheet .yfs .mud,#sheet .yfs .clr{transition:opacity .9s} #sheet .yfs .mud{opacity:0} #yf1:checked~svg .ht{transform:translateY(78px)} #yf1:checked~svg .ft{opacity:.22} #yf2:checked~svg .ft{transform:translateY(92px)} #yf2:checked~svg .ht{opacity:.22} #yf2:checked~svg .mud{opacity:1!important} #yf2:checked~svg .clr{opacity:0} #sheet .yfs p{margin:.25em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none} #sheet .yfs .c0{display:block} #sheet .yfs input:checked~.c0{display:none} #yf1:checked~.c1,#yf2:checked~.c2{display:block!important} #yf1:checked~label[for=yf1],#yf2:checked~label[for=yf2]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)}</style><div class="yfs"><input type="radio" name="yf" id="yf1"><input type="radio" name="yf" id="yf2"><label for="yf1">水清</label><label for="yf2">水濁</label><svg viewBox="0 0 1000 380" role="img" aria-label="水清的時候洗帽帶，水濁的時候洗腳"><g class="ht"><path d="M222 92 C222 20 378 20 378 92 Z" fill="currentColor"/><path d="M286 40 C286 18 314 18 314 40 Z" fill="currentColor"/><rect x="206" y="88" width="188" height="13" rx="6" fill="currentColor"/><path d="M230 100 C234 140 270 158 300 166 M370 100 C366 140 330 158 300 166 M300 166 C292 186 284 196 280 214 M300 166 C308 186 316 196 320 214" fill="none" stroke="var(--rk-zhu)" stroke-width="10" stroke-linecap="round"/><circle cx="300" cy="166" r="10" fill="var(--rk-zhu)"/></g><g class="ft" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="var(--rk-card)"><path d="M706 60 L704 140 C702 170 712 180 732 180 L820 180 A9 9 0 0 0 829 166 A8 8 0 0 0 816 158 A8 8 0 0 0 802 152 A8 8 0 0 0 788 148 C768 142 758 130 756 112 L754 60 Z"/><path d="M816 158 L812 166 M802 152 L798 160 M788 148 L784 156" fill="none"/><path d="M636 60 L634 152 C632 182 644 192 664 192 L752 192 A9 9 0 0 0 761 178 A8 8 0 0 0 748 170 A8 8 0 0 0 734 164 A8 8 0 0 0 720 160 C700 154 690 142 688 124 L686 60 Z"/><path d="M748 170 L744 178 M734 164 L730 172 M720 160 L716 168" fill="none"/><path d="M628 22 L768 22 L764 66 L632 66 Z" fill="var(--rk-mute)"/></g><g class="clr"><path d="M0 232 C80 216 150 248 240 232 S410 216 500 232 S670 248 760 232 S930 216 1000 232 V380 H0 Z" fill="var(--rk-pi-yi)" fill-opacity=".24"/><g fill="none" stroke="var(--rk-pi-yi)" stroke-width="4" stroke-linecap="round"><path d="M0 232 C80 216 150 248 240 232 S410 216 500 232 S670 248 760 232 S930 216 1000 232"/><path d="M455 300 C475 280 515 280 537 300 C515 320 475 320 455 300 Z M455 300 L434 286 M455 300 L434 314"/><path d="M845 322 C861 306 893 306 911 322 C893 338 861 338 845 322 Z M845 322 L828 311 M845 322 L828 333"/></g><g fill="var(--rk-pi-yi)" fill-opacity=".45"><ellipse cx="120" cy="364" rx="34" ry="12"/><ellipse cx="196" cy="368" rx="24" ry="9"/><ellipse cx="620" cy="366" rx="32" ry="11"/><ellipse cx="700" cy="369" rx="20" ry="8"/></g></g><g class="mud"><path d="M0 232 C80 216 150 248 240 232 S410 216 500 232 S670 248 760 232 S930 216 1000 232 V380 H0 Z" fill="var(--rk-gold)" fill-opacity=".62"/><g fill="none" stroke="var(--rk-gold)" stroke-width="5" stroke-linecap="round"><path d="M0 232 C80 216 150 248 240 232 S410 216 500 232 S670 248 760 232 S930 216 1000 232"/><path d="M70 286 C110 270 150 302 196 284 M330 322 C376 304 420 338 470 318 M560 280 C600 264 640 296 684 278 M820 330 C862 312 900 344 944 326 M200 350 C236 336 270 362 306 348"/></g></g></svg><p class="c0">先猜一猜：水清，洗什麼？水濁，洗什麼？</p><p class="c1">水清＝社會清明 → 洗帽帶＝出來做官</p><p class="c2">水濁＝世局混亂 → 洗腳＝歸隱</p></div>',
        noteSrc: '課本注釋 ㉒㉓、備課用書句意「借喻社會清明……世局混亂」；圖為 Claude 畫的示意圖' },
      { type: 'page', name: '屈原和漁父，哪裡不一樣？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap}</style><table class="sy"><tr><th>點開看</th><th>屈原</th><th>漁父</th></tr><tr><th>樣子</th><td class="blk" onclick="this.classList.toggle(\'on\')">顏色憔悴</td><td class="blk" onclick="this.classList.toggle(\'on\')">莞爾而笑</td></tr><tr><th>清和濁</th><td class="blk" onclick="this.classList.toggle(\'on\')">我獨清</td><td class="blk" onclick="this.classList.toggle(\'on\')">淈其泥，揚其波</td></tr><tr><th>醉和醒</th><td class="blk" onclick="this.classList.toggle(\'on\')">我獨醒</td><td class="blk" onclick="this.classList.toggle(\'on\')">餔其糟，歠其釃</td></tr><tr><th>態度</th><td class="blk" onclick="this.classList.toggle(\'on\')">寧為玉碎</td><td class="blk" onclick="this.classList.toggle(\'on\')">與世推移</td></tr></table>',
        noteSrc: '醒醉、清濁：備課用書「問題討論」一答案的表；樣子、態度：課本課文與賞析' }
    ]
  },
  asks: {
    0: [
      { at: 1, kind: 'open', q: '屈原被放逐後，是什麼樣子？看得出他的心情嗎？',
        a: '・做的事：在江邊徘徊，邊走邊吟唱<br>・樣子：臉色憔悴，身體枯瘦<br><b>看得出來：他心裡非常痛苦、悲憤。</b>',
        src: '27.js 第1段第2行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' },
      { at: 2, kind: 'open', q: '漁父認得屈原，為什麼還要問「何故至於斯」？',
        a: '・三閭大夫地位高，應該在朝廷<br>・他卻在偏遠的江邊，又憔悴、又枯瘦<br><b>這一問，寫出屈原從前和現在的差別。</b>',
        src: '27.js 第1段第3行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' },
      { at: 3, kind: 'open', q: '「濁」和「清」、「醉」和「醒」，各在說什麼？',
        a: '・濁、清：說人品。有人貪心骯髒，有人清高<br>・醉、醒：說見識和態度。有人糊里糊塗，有人看得明白<br><b>屈原自認又清又醒，才會被放逐。</b>',
        src: '27.js 第1段第4行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '漁父說的「聖人」，和儒家的「聖人」一樣嗎？',
        a: '・道家（漁父說的）：不執著，跟著世俗改變<br>・儒家：愛護眾人，知道做不到，還是要做<br><b>同樣叫「聖人」，做人的方法不一樣。</b>',
        src: '27.js 第2段第1行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' },
      { at: 2, kind: 'open', q: '漁父真的要屈原去攪泥巴、喝酒嗎？他想說什麼？',
        a: '・攪泥巴、喝酒都是打比方：跟大家一樣<br>・勸屈原順著世道調整，不要太執著<br><b>漁父希望屈原避開禍害，先保護自己。</b>',
        src: '27.js 第2段第3行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' },
      { at: 3, kind: 'open', q: '屈原為什麼被放逐？屈原和漁父的說法，哪裡不一樣？',
        a: '・屈原說：大家都濁、都醉，容不下我<br>・漁父說：是你太清高，才讓自己被放逐<br><b>屈原看的是世人，漁父看的是屈原自己。</b>',
        src: '27.js 第2段第4行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' }
    ],
    2: [
      { at: 0, kind: 'open', q: '漁父在勸他，屈原為什麼突然講洗頭、洗澡？',
        a: '・剛洗乾淨的人，不想再碰到髒東西<br>・清白的人，也不想被世俗弄髒<br><b>用生活小事說道理：做人要潔身自愛。</b>',
        src: '27.js 第3段第1行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' },
      { at: 3, kind: 'open', q: '從哪些句子看得出，屈原「寧為玉碎，不為瓦全」？',
        a: '・寧赴湘流，葬於江魚之腹中<br>・安能以皓皓之白，而蒙世俗之塵埃乎<br><b>玉寧可碎掉，也不當完整的瓦片：他把清白看得比命還重。</b>',
        src: '27.js 第3段第4行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' }
    ],
    3: [
      { at: 0, kind: 'open', q: '漁父聽完，為什麼「莞爾而笑」？',
        a: '・他明白：屈原堅持清白，勸不動了<br>・他覺得：跟著世俗改變，不等於人品變壞<br><b>這不是看不起他，像是在說：好吧，隨你。</b>',
        src: '27.js 第4段第1行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' },
      { at: 2, kind: 'open', q: '漁父唱這首歌，想勸屈原什麼？',
        a: '・水清，洗帽帶：社會清明，就出來做事<br>・水濁，洗腳：社會混亂，就退隱自保<br><b>看情況做選擇，不用苦苦堅持。</b>',
        src: '27.js 第4段第3行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' },
      { at: 3, kind: 'open', q: '故事寫到「不復與言」就停了。這樣結尾有什麼好處？',
        a: '・歌聲還在，話卻停了，讓人一直想下去<br>・兩個人想法不同，不用再爭論<br><b>話說完了，意思還沒完，留給讀者自己想。</b>',
        src: '27.js 第4段第4行 ask（備課用書「教學問題引導」第 1～13 題為主，問法改成口語；第二段「屈原和漁父的說法，哪裡不一樣」為 Claude 依備課用書第二段段析、第 4 題整理；小結論多為 Claude 依備課用書答案縮寫）' }
    ],
    end: [
      { kind: 'open', q: '屈原和漁父，你比較認同誰？為什麼？',
        a: '・認同漁父：世界的問題很複雜，有彈性才找得到最好的方法<br>・認同屈原：有些事不能退讓，要堅持自己的理想<br><b>堅持和彈性，都是一種人生的選擇。</b>',
        src: '課本「問題討論」一；「認同漁父」依備課用書答案，「認同屈原」為 Claude 依課本賞析整理；小結論依課本賞析縮寫', by: 'Claude' },
      { kind: 'open', q: '如果是現在，遇到很難過的關，可以怎麼辦？',
        a: '・現在的我們，比屈原有更多選擇、更多機會<br>・「留得青山在，不怕沒柴燒」：先照顧好自己<br>・在逆境中重新振作，環境才有機會改善<br><b>先保住自己，才有下一次機會。</b>',
        src: '備課用書「教學問題引導」課後統整二題＋答案；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '畢業後要升學還是就業？你和家人想法不同，怎麼辦？',
        a: '・選自己喜歡的，才願意花時間、花心力學好<br>・和家人好好溝通，說清楚自己的想法<br>・願意為自己的選擇努力、負責<br><b>先想清楚自己要什麼，再好好說給家人聽。</b>',
        src: '課本「問題討論」二＋備課用書答案；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

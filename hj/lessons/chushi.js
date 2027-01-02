/* 課文畫卷設定：〈出師表〉。引擎＝hj/index.html；開法 hj/index.html?l=chushi。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/25.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '出師表',
  file: '25',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '三國蜀漢', name: '諸葛亮' },
  leadArt: {},
  pans: [
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'chushi/s01' },   /* 先帝創業未半，中道崩殂；天下三分 */
        { from: 2, img: 'chushi/s02' },   /* 侍衛之臣、忠志之士 */
        { from: 4, img: 'chushi/s03' }   /* 開張聖聽 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'chushi/s04' }   /* 宮中府中，賞罰一體 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'chushi/s05' },   /* 郭攸之、費禕、董允 */
        { from: 3, img: 'chushi/s06' },   /* 將軍向寵 */
        { from: 6, img: 'chushi/s07' },   /* 先漢興隆，後漢傾頹 */
        { from: 8, img: 'chushi/s08' }   /* 貞亮死節之臣 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'chushi/s09' },   /* 躬耕於南陽 */
        { from: 1, img: 'chushi/s10' },   /* 三顧草廬 */
        { from: 3, img: 'chushi/s11' },   /* 受任於敗軍之際 */
        { from: 4, img: 'chushi/s12' },   /* 白帝城託孤 */
        { from: 6, img: 'chushi/s13' }   /* 五月渡瀘 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'chushi/s14' },   /* 託臣以討賊興復之效 */
        { from: 4, img: 'chushi/s15' }   /* 臨表涕泣 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語解釋與字音：教育部《重編國語辭典修訂本》，文字縮短；「開張聖聽→廣開言路」「不宜異同→一視同仁」「夙夜→夙夜匪懈」「傾頹→前車之鑑」「受任→臨危受命」「雅言→從善如流」為 Claude 依文意補的相關成語（字典都查過，一視同仁、廣開言路、臨危受命教師用書也用到）；崩薨卒、存亡、遺詔、白帝城託孤、鞠躬盡瘁與〈後出師表〉、七擒孟獲：教師用書頁邊補充與作者介紹；卑鄙、感激古今義：課本自我評量 2',
  zy: {
    '0-0': [['崩殂', '古時候，不同身分的人過世，說法不同：天子「崩」、諸侯「薨ㄏㄨㄥ」、大夫「卒」、士「不祿」、平民「死」。', '補充']],
    '0-1': [['危急存亡之秋', '危急存亡之秋　生死存亡的緊要關頭。　注意：「秋」是時候，不是秋天。', '成語']],
    '0-4': [['開張聖聽', '廣開言路　政府鼓勵人民充分發表意見，做為施政的參考。', '成語']],
    '0-5': [['妄自菲薄', '妄自菲ㄈㄟˇ薄　過於自卑，看輕自己。', '成語'], ['引喻失義', '引喻失義　舉的例子不恰當。', '成語']],
    '1-0': [['陟罰臧否', '陟ㄓˋ罰臧ㄗㄤ否ㄆㄧˇ　獎勵好人，懲罰壞人。', '成語'], ['不宜異同', '一視同仁　對人平等看待，不分厚薄。', '成語']],
    '1-1': [['作姦犯科', '作姦犯科　為非作歹，違法亂紀。也寫成「作奸犯科」。', '成語']],
    '2-2': [['裨補闕漏', '裨ㄅㄧˋ補闕ㄑㄩㄝ漏　補救缺失和遺漏。', '成語']],
    '2-6': [['後漢所以傾頹', '前車之鑑ㄐㄧㄢˋ　前人失敗的經驗，可以拿來提醒自己。', '成語']],
    '2-9': [['計日而待', '計日而待　很快就會到來，數著日子就能等到。', '成語']],
    '3-1': [['卑鄙', '「卑鄙」古今意思不同。這裡：出身低、見識淺，是謙虛的話。今天：罵人品行不好。', '補充'], ['三顧臣於草廬之中', '三顧茅廬　劉備拜訪諸葛亮三次才見到。比喻誠心邀請人才。', '成語']],
    '3-2': [['感激', '「感激」古今意思不同。這裡：感動、振奮。今天：心裡感謝別人。', '補充']],
    '3-3': [['受任於敗軍之際', '臨危受命　在危險的時候，勇敢接下艱難的任務。', '成語']],
    '3-4': [['臨崩寄臣以大事', '「白帝城託孤」：劉備臨終前說，劉禪值得輔佐，就輔佐他；如果他沒有才能，你可以取代他。諸葛亮流著淚，表示會誓死效忠。', '補充']],
    '3-5': [['夙夜', '夙ㄙㄨˋ夜匪ㄈㄟˇ懈ㄒㄧㄝˋ　早晚都勤奮，不懈怠。「匪」是不。', '成語']],
    '3-6': [['五月渡瀘', '七擒ㄑㄧㄣˊ七縱ㄗㄨㄥˋ　諸葛亮南征，七次捉住孟獲，又七次放他走，讓他真心歸順。比喻用策略使對方心服。', '成語'], ['不毛', '不毛之地　草木不生的地方。', '成語']],
    '3-9': [['職分', '鞠ㄐㄩˊ躬盡瘁ㄘㄨㄟˋ　不怕辛苦，為國事盡心盡力。諸葛亮在〈後出師表〉也表示過這樣的決心。', '成語']],
    '4-2': [['察納雅言', '從善如流　樂意接受別人好的勸告。', '成語']],
    '4-3': [['遺詔', '劉備留給劉禪的話：「勿以惡小而為之，勿以善小而不為。」壞事再小也不要做，好事再小也要做。', '補充']],
    '4-4': [['不知所云', '不知所云　自己不知道說了些什麼。　注意：今天多用來批評別人說話、寫文章很亂，讓人聽不懂。', '成語']]
  },
  extras: {
    0: [
      { type: 'page', name: '誰是誰',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} #sheet table.sy .sm{font-size:.86em}</style><table class="sy"><tr><th>稱呼</th><th>是誰</th><th>重點</th></tr><tr><th>先帝</th><td class="blk" onclick="this.classList.toggle(\'on\')">劉備</td><td class="blk" onclick="this.classList.toggle(\'on\')">已經去世，提到 13 次</td></tr><tr><th>陛下</th><td class="blk" onclick="this.classList.toggle(\'on\')">後主劉禪</td><td class="blk" onclick="this.classList.toggle(\'on\')">才二十歲，提到 7 次</td></tr><tr><th>臣、愚</th><td class="blk" onclick="this.classList.toggle(\'on\')">諸葛亮自己</td><td class="blk" onclick="this.classList.toggle(\'on\')">「愚」是謙虛的話</td></tr></table>',
        noteSrc: '身分：課本注釋 ①⑨㉘、題解；次數：課本賞析（先帝十三次、陛下七次），另用程式數過課文相符' }
    ],
    2: [
      { type: 'page', name: '諸葛亮推薦了誰',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} #sheet table.sy .sm{font-size:.86em}</style><table class="sy"><tr><th>官職</th><th>是誰</th><th>優點</th></tr><tr><th>侍中、侍郎</th><td class="blk" onclick="this.classList.toggle(\'on\')">郭攸之、費禕、董允</td><td class="blk" onclick="this.classList.toggle(\'on\')">忠誠、老實</td></tr><tr><th>將軍</th><td class="blk" onclick="this.classList.toggle(\'on\')">向寵</td><td class="blk" onclick="this.classList.toggle(\'on\')">公正，懂軍事</td></tr><tr><th>尚書</th><td class="blk" onclick="this.classList.toggle(\'on\')">陳震</td><td class="blk" onclick="this.classList.toggle(\'on\')">忠貞、誠信</td></tr><tr><th>長史、參軍</th><td class="blk" onclick="this.classList.toggle(\'on\')">張裔、蔣琬</td><td class="blk" onclick="this.classList.toggle(\'on\')">忠貞、誠信</td></tr></table>',
        noteSrc: '課文第三段、課本注釋 ㉔㉕㉛㉜㊶～㊺；整理方式參考教師用書「課文引導提問」第 3 題表格' }
    ],
    3: [
      { type: 'page', name: '二十一年，發生了什麼',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} #sheet table.sy .sm{font-size:.86em}</style><table class="sy"><tr><th>207 年</th><td class="blk" onclick="this.classList.toggle(\'on\')">三顧茅廬</td><td class="blk" onclick="this.classList.toggle(\'on\')">三顧臣於草廬之中</td></tr><tr><th>208 年</th><td class="blk" onclick="this.classList.toggle(\'on\')">長坂坡、赤壁之戰</td><td class="blk" onclick="this.classList.toggle(\'on\')">受任於敗軍之際</td></tr><tr><th>223 年</th><td class="blk" onclick="this.classList.toggle(\'on\')">白帝城託孤</td><td class="blk" onclick="this.classList.toggle(\'on\')">臨崩寄臣以大事</td></tr><tr><th>225 年</th><td class="blk" onclick="this.classList.toggle(\'on\')">渡瀘南征</td><td class="blk" onclick="this.classList.toggle(\'on\')">五月渡瀘，深入不毛</td></tr><tr><th>227 年</th><td class="blk" onclick="this.classList.toggle(\'on\')">上〈出師表〉</td><td class="blk" onclick="this.classList.toggle(\'on\')">獎率三軍，北定中原</td></tr></table>',
        noteSrc: '課本「爾來二十有一年」要事錄；二十一年從三顧茅廬算起：課本注釋「爾來二十有一年」' }
    ],
    4: [
      { type: 'page', name: '後主「宜」和「不宜」做什麼',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} #sheet table.sy .sm{font-size:.86em}</style><table class="sy"><tr><th>建議</th><th>宜</th><th>不宜</th></tr><tr><th>聽意見</th><td class="blk" onclick="this.classList.toggle(\'on\')">開張聖聽</td><td class="blk" onclick="this.classList.toggle(\'on\')">妄自菲薄，引喻失義</td></tr><tr><th>賞罰</th><td class="blk" onclick="this.classList.toggle(\'on\')">付有司，論其刑賞</td><td class="blk" onclick="this.classList.toggle(\'on\')">偏私，內外異法</td></tr><tr><th>反省</th><td class="blk" onclick="this.classList.toggle(\'on\')">自課，諮諏善道，<br>察納雅言</td><td>（沒有寫）</td></tr></table>',
        noteSrc: '課本「問題與討論」一（檢索課文填表）；三個主題名稱為 Claude 整理，參考教師用書「廣開言路、賞罰公平」' }
    ]
  },
  asks: {
    0: [
      { at: 1, kind: 'open', q: '國家「危急」，危急在哪裡？',
        a: '・先帝去世了，大業還沒有完成<br>・天下分成三國，蜀漢最弱小<br><b>先知道有多危險，後主才聽得進建議。</b>',
        src: '25.js 第1段第2行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' },
      { at: 3, kind: 'open', q: '國家這麼危急，大臣為什麼還願意拚命？',
        a: '・他們追念先帝特別好的對待<br>・想把這份恩情，報答在後主身上<br><b>諸葛亮用大臣的忠心，來激勵後主。</b>',
        src: '25.js 第1段第4行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' },
      { at: 5, kind: 'open', q: '皇帝自己說「我們不會成功」，大臣會怎麼樣？',
        a: '・覺得沒有希望，士氣受到打擊<br>・忠臣不敢再說真話<br><b>所以後主不該看輕自己，也不該亂舉例子。</b>',
        src: '25.js 第1段第6行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' }
    ],
    1: [
      { at: 2, kind: 'open', q: '皇宮和丞相府，為什麼要用同一套賞罰標準？',
        a: '・兩邊本來就是一體<br>・標準一樣，才看得出皇帝公平、英明<br>・偏心的話，就會「內外異法」<br><b>賞罰公平，國家的法紀才站得穩。</b>',
        src: '25.js 第2段第3行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' }
    ],
    2: [
      { at: 4, kind: 'open', q: '諸葛亮推薦人才，為什麼一直提到「先帝」？',
        a: '・表示這些人都是先帝看過、選過的<br>・表示自己沒有私心，不是要培養自己的勢力<br>・用感情打動後主，讓他願意接受<br><b>借先帝來說，更有說服力。</b>',
        src: '25.js 第3段第5行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' },
      { at: 6, kind: 'open', q: '先漢為什麼興盛？後漢為什麼衰敗？',
        a: '・先漢：親近賢臣，疏遠小人<br>・後漢：親近小人，疏遠賢臣<br><b>用對人，國家興盛；用錯人，國家衰敗。</b>',
        src: '25.js 第3段第7行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' }
    ],
    3: [
      { at: 2, kind: 'open', q: '諸葛亮本來不求名利，為什麼後來願意出來做事？',
        a: '・劉備身分高，卻三次親自來拜訪<br>・劉備虛心請教他天下大事<br>・他很感動，想報答這份誠意<br><b>有人真心看重他，他就為那個人盡力。</b>',
        src: '25.js 第4段第3行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' },
      { at: 7, kind: 'open', q: '第一段說「益州疲弊」，這裡說「兵甲已足」。前後矛盾嗎？',
        a: '・第一段：讓後主知道國勢危急，北伐有必要<br>・這一段：告訴後主準備好了，北伐做得到<br><b>不矛盾：先說為什麼要打，再說打得成。</b>',
        src: '25.js 第4段第8行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' },
      { at: 9, kind: 'open', q: '諸葛亮為什麼要北伐？',
        a: '・報答先帝的恩情，完成先帝恢復漢朝的心願<br>・忠於後主，盡自己的本分<br><b>兩個理由：報先帝，忠陛下。</b>',
        src: '25.js 第4段第10行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' }
    ],
    4: [
      { at: 1, kind: 'open', q: '郭攸之、費禕、董允出現三次。每一次的用意一樣嗎？',
        a: '・第三段：推薦他們，請後主多問他們<br>・第四段：說清楚他們的工作，是進盡忠言<br>・第五段：怠慢了工作，就要處罰<br><b>推薦人才，也要求人才負起責任。</b>',
        src: '25.js 第5段第2行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' },
      { at: 3, kind: 'open', q: '全文說了十三次「先帝」。為什麼要一直提？',
        a: '・用父子感情，打動後主<br>・提醒後主：先帝會看人、會用人，要向他學<br>・說明自己的心意：感謝先帝，忠於後主<br>・借先帝的名義，讓勸告更有力量<br><b>提到「先帝」，有感情，也有分量。</b>',
        src: '25.js 第5段第4行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' },
      { at: 4, kind: 'open', q: '諸葛亮寫到最後，為什麼流淚？',
        a: '・就要出征了，捨不得離開<br>・常用長輩的口氣說話，怕超過臣子的本分<br>・擔心後主懦弱，被小人影響<br><b>不捨和擔心都在裡面，所以說「不知所云」。</b>',
        src: '25.js 第5段第5行 ask（教師用書「課文引導提問」第 1～8 題與答案、頁邊提示；問法改成口語，條列縮短、小結論為 Claude 整理。「大臣為什麼還願意拚命」「皇帝自己說不會成功」「為什麼一直提先帝」「本來不求名利為什麼答應」「前後矛盾嗎」「用同一套標準」依教師用書頁邊提示出題）' }
    ],
    end: [
      { kind: 'open', q: '諸葛亮一直對皇帝說「宜」「不宜」，算不算沒禮貌？',
        a: '・劉備交代過劉禪：對待丞相要「事之如父」<br>・所以兩人是君臣，也像長輩和晚輩<br>・他仍守住分寸：稱「陛下」，自稱「臣」<br><b>話說得直，身分守得住，所以不算失禮。</b>',
        src: '課本「問題與討論」二＋教師用書答案；問法改寫成口語，條列、小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '和家裡長輩意見不一樣，怎麼說，才比較有機會被接受？',
        a: '・說道理：針對他擔心的事，講清楚你的計畫<br>・說感受：把心裡真正的想法告訴他<br>・注意語氣：尊重對方，不說氣話<br><b>像諸葛亮一樣，有理、有情、有分寸。</b>',
        src: '課本「問題與討論」三＋教師用書答案；問法改寫成口語，條列、小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

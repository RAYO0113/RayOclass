/* 課文畫卷設定：〈詩經〉。引擎＝hj/index.html；開法 hj/index.html?l=shijing。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/26.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '詩經',
  file: '26',
  maxCol: 9,
  clauseCol: true,
  author: { dynasty: '先秦', name: '佚名' },
  leadArt: {},
  ttl: '關雎、蓼莪',
  pans: [
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'shijing/s01' },   /* 一對雎鳩在河中小洲上和鳴 */
        { from: 1, img: 'shijing/s02' }   /* 淑女站在河邊，君子在遠處望見她 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'shijing/s03' },   /* 淑女在河邊採荇菜，荇菜左右浮動 */
        { from: 2, img: 'shijing/s04' }   /* 夜裡，君子躺在床上翻來覆去 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'shijing/s05' },   /* 君子彈琴奏瑟，想親近淑女 */
        { from: 2, img: 'shijing/s06' }   /* 鐘鼓齊奏，迎娶的熱鬧場面 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'shijing/s07' }   /* 野地裡，一株高大的莪，旁邊是矮小的青蒿 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'shijing/s08' }   /* 父母彎著腰工作，非常勞累 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'shijing/s09' },   /* 空的小酒瓶倒在大酒罈旁邊 */
        { from: 2, img: 'shijing/s10' }   /* 一個人回到空空的家 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'shijing/s11' },   /* 父母抱著孩子，進進出出 */
        { from: 3, img: 'shijing/s12' }   /* 長大的孩子抬頭看遼闊的天空 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'shijing/s13' }   /* 高大的南山，暴風吹過 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'shijing/s14' }   /* 山下只剩他一個人，遠處別人扶著父母 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語解釋與字音：教育部《重編國語辭典修訂本》；窈窕淑女、寤寐以求、輾轉反側、琴瑟調和：備課用書「成語活用」；生我劬勞、昊天罔極、顧復之恩：翰林〈目送〉等課補充講義也有；蓼莪之思：補充講義「詩經中常見的成語」（字典沒有這一條）；失怙、失恃、缾罄罍恥、寸草春暉、風樹之悲、參差不齊為 Claude 依課文字詞補；篇名、雎鳩傳說、樂而不淫：備課用書題解與賞析；雙聲疊韻：〈蒹葭〉備課用書；重章疊句：〈蒹葭〉備課用書；「樂」音ㄌㄜˋ、鐘鼓是貴族樂器：龍騰投影片〈先秦韻文選〉',
  zy: {
    '0-0': [['關關', '篇名取首句的第一字「關」和第三字「雎」，和詩的內容沒有關係。', '補充'], ['雎鳩', '傳說雎鳩雌雄相愛，形影不離；如果一隻先死，另一隻就憂傷不食。', '補充']],
    '0-1': [['窈窕淑女', '窈窕淑女　體態美好又有德性的女子。出自本課。', '成語']],
    '1-0': [['參差', '參差不齊　雜亂不整齊。', '成語'], ['荇菜', '「參差」聲母相同，是雙聲。「窈窕」韻母相同，是疊韻。「輾轉」雙聲又疊韻。', '補充']],
    '1-1': [['寤寐求之', '寤寐以求　形容願望強烈、迫切，隨時都想得到。也說「夢寐以求」。出自本課。', '成語']],
    '1-3': [['悠哉悠哉', '本課：思念不已。現在常用：悠閒自得。兩個意思不同。', '補充'], ['輾轉反側', '輾轉反側　形容因心事而翻來覆去睡不著覺。出自本課。', '成語']],
    '2-0': [['左右采之', '同樣的句子，只換幾個字反覆唱，叫「重章疊句」，也叫「複沓ㄊㄚˋ」。這是《詩經》的特色。', '補充']],
    '2-1': [['琴瑟', '琴瑟和鳴　比喻夫妻感情和諧融洽。也說「琴瑟調和」。「琴瑟不調」相反，比喻夫妻不和。', '成語']],
    '2-3': [['窈窕淑女', '樂ㄌㄜˋ而不淫，哀而不傷　孔子稱讚〈關雎〉：歡樂，但不放縱；悲傷，但不過分。', '成語'], ['樂', '龍騰：「樂」音ㄌㄜˋ，取悅。', '補充'], ['鐘鼓', '龍騰：鐘鼓是貴族才用的樂器，所以主角是貴族。', '補充']],
    '3-0': [['蓼蓼者莪', '蓼莪之思　表示孝子思念父母。出自本課。', '成語']],
    '3-1': [['生我劬勞', '生我劬勞　父母生養兒女，極為勞苦。出自本課。', '成語']],
    '5-0': [['缾之罄矣，維罍之恥', '缾罄罍恥　比喻關係密切，彼此利害一致。注意：和詩裡「不能及時孝養父母」的意思不同。', '成語']],
    '5-2': [['無父何怙', '失怙　指父親過世。出自本課。', '成語'], ['無母何恃', '失恃　指母親過世。出自本課。', '成語']],
    '6-2': [['顧我復我', '顧復之恩　比喻父母養育的恩德。出自本課。', '成語']],
    '6-3': [['欲報之德', '寸草春暉　比喻父母恩情深重，子女即使盡心盡力，也難以報答。', '成語'], ['昊天罔極', '昊天罔極　比喻父母的恩德像天一樣廣大，無以回報。出自本課。', '成語']],
    '8-1': [['不卒', '風樹之悲　比喻父母亡故，兒女不能奉養的悲傷。', '成語']]
  },
  extras: {
    2: [
      { type: 'page', name: '《詩經》六義：三種內容，三種寫法',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.4em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th colspan="2">內容（體裁）</th><th colspan="2">寫法（作法）</th></tr><tr><th>風</th><td class="blk" onclick="this.classList.toggle(\'on\')">各國的民間歌謠</td><th>賦</th><td class="blk" onclick="this.classList.toggle(\'on\')">直接寫出來</td></tr><tr><th>雅</th><td class="blk" onclick="this.classList.toggle(\'on\')">朝會、宴饗的樂曲</td><th>比</th><td class="blk" onclick="this.classList.toggle(\'on\')">用事物打比方</td></tr><tr><th>頌</th><td class="blk" onclick="this.classList.toggle(\'on\')">宗廟祭祀的樂歌</td><th>興</th><td class="blk" onclick="this.classList.toggle(\'on\')">由景物引出感情</td></tr></table>',
        noteSrc: '備課用書「作者」欄與「國學常識：詩六義簡介」' }
    ],
    6: [
      { type: 'page', name: '九個「我」：父母做了什麼？',
        body: '<style>#sheet table.sy{width:100%;table-layout:fixed;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.4em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><colgroup><col style="width:19%"><col style="width:14.3%"><col style="width:19%"><col style="width:14.3%"><col style="width:19%"><col style="width:14.3%"></colgroup><tr><th>生我</th><td class="blk" onclick="this.classList.toggle(\'on\')">生下</td><th>鞠<small style="font-size:.55em;margin:0 .15em;white-space:nowrap">ㄐㄩˊ</small>我</th><td class="blk" onclick="this.classList.toggle(\'on\')">養育</td><th>拊<small style="font-size:.55em;margin:0 .15em;white-space:nowrap">ㄈㄨˇ</small>我</th><td class="blk" onclick="this.classList.toggle(\'on\')">撫育</td></tr><tr><th>畜<small style="font-size:.55em;margin:0 .15em;white-space:nowrap">ㄒㄩˋ</small>我</th><td class="blk" onclick="this.classList.toggle(\'on\')">養活</td><th>長<small style="font-size:.55em;margin:0 .15em;white-space:nowrap">ㄓㄤˇ</small>我</th><td class="blk" onclick="this.classList.toggle(\'on\')">餵養</td><th>育我</th><td class="blk" onclick="this.classList.toggle(\'on\')">保護</td></tr><tr><th>顧我</th><td class="blk" onclick="this.classList.toggle(\'on\')">看顧</td><th>復我</th><td class="blk" onclick="this.classList.toggle(\'on\')">反覆</td><th>腹我</th><td class="blk" onclick="this.classList.toggle(\'on\')">懷抱</td></tr></table>',
        noteSrc: '字義：補充講義語譯＋教育部辭典（Claude 整理）' }
    ],
    8: [
      { type: 'page', name: '賦、比、興，是哪一種？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.3} #sheet table.sy td,#sheet table.sy th{padding:.2em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>詩句</th><th>哪一種</th><th>怎麼看出來</th></tr><tr><th>關關雎鳩</th><td class="blk" onclick="this.classList.toggle(\'on\')">興</td><td class="blk" onclick="this.classList.toggle(\'on\')">由水鳥，想到君子和淑女</td></tr><tr><th>輾轉反側</th><td class="blk" onclick="this.classList.toggle(\'on\')">賦</td><td class="blk" onclick="this.classList.toggle(\'on\')">直接寫思念</td></tr><tr><th>匪莪伊蒿</th><td class="blk" onclick="this.classList.toggle(\'on\')">比</td><td class="blk" onclick="this.classList.toggle(\'on\')">用植物比喻自己</td></tr><tr><th>父兮生我</th><td class="blk" onclick="this.classList.toggle(\'on\')">賦</td><td class="blk" onclick="this.classList.toggle(\'on\')">直接寫父母做的事</td></tr><tr><th>南山烈烈</th><td class="blk" onclick="this.classList.toggle(\'on\')">興</td><td class="blk" onclick="this.classList.toggle(\'on\')">由高山，想到父母的恩情</td></tr></table>',
        noteSrc: '興（關關雎鳩）、賦（悠哉悠哉）、比（匪莪伊蒿）：備課用書「詩六義簡介」表；賦（父兮生我）：備課用書評量第 6 題；興（南山烈烈）：補充講義第 1 題；理由為 Claude 縮寫' },
      { type: 'page', name: '《詩經》和《楚辭》，哪裡不一樣？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.3} #sheet table.sy td,#sheet table.sy th{padding:.2em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>詩經</th><th>楚辭</th></tr><tr><th>地域</th><td class="blk" onclick="this.classList.toggle(\'on\')">北方，黃河</td><td class="blk" onclick="this.classList.toggle(\'on\')">南方，長江</td></tr><tr><th>句法</th><td class="blk" onclick="this.classList.toggle(\'on\')">大多四言</td><td class="blk" onclick="this.classList.toggle(\'on\')">六、七言，多「兮」</td></tr><tr><th>作者</th><td class="blk" onclick="this.classList.toggle(\'on\')">多民間人士</td><td class="blk" onclick="this.classList.toggle(\'on\')">多貴族，如屈原</td></tr><tr><th>風格</th><td class="blk" onclick="this.classList.toggle(\'on\')">寫實質樸</td><td class="blk" onclick="this.classList.toggle(\'on\')">浪漫華美</td></tr><tr><th>四部</th><td class="blk" onclick="this.classList.toggle(\'on\')">經部</td><td class="blk" onclick="this.classList.toggle(\'on\')">集部</td></tr></table>',
        noteSrc: '備課用書「國學常識：詩經與楚辭的比較」（縮短）' }
    ]
  },
  asks: {
    0: [
      { at: 0, kind: 'open', q: '這首詩要寫人，為什麼先寫水鳥？',
        a: '・雎鳩成雙成對，互相和鳴<br>・看到牠們，就聯想到君子和淑女<br>・先寫景物，再引出感情，這叫「興」<br><b>從鳥寫到人，情意自然就出來了。</b>',
        src: '26.js 第1段第1行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '寫追求淑女，為什麼要寫採荇菜？',
        a: '・也許她正在河邊採荇菜，身影印在君子心裡<br>・荇菜左右浮動，像她的心，捉摸不定<br><b>寫的是荇菜，想的是她。</b>',
        src: '26.js 第2段第1行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '追不到她，君子的心情怎麼變化？',
        a: '・寤寐求之：一開始，時時都想追求<br>・求之不得，寤寐思服：追不到，日夜想念<br>・悠哉悠哉，輾轉反側：反覆想念，睡不著覺<br><b>思念一層比一層深。</b>',
        src: '26.js 第2段第4行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' }
    ],
    2: [
      { at: 1, kind: 'open', q: '「窈窕淑女」在詩裡出現四次。為什麼一直喊她？',
        a: '・一次又一次呼喚，可見愛慕很深、情意很真<br>・外表美、內在美，君子兩樣都看重<br><b>這四個字，把整首詩串在一起。</b>',
        src: '26.js 第3段第2行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' },
      { at: 2, kind: 'open', q: '流、采、芼，意思都是採摘。為什麼要換一個字，再唱一次？',
        a: '・同樣的句子反覆唱，節奏很清楚，像在唱歌<br>・荇菜柔軟纏繞，像綿綿不斷的情意<br><b>反覆唱，歌更好聽，情意也更深。</b>',
        src: '26.js 第3段第3行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '「琴瑟友之」和「鐘鼓樂之」，哪一個先，哪一個後？',
        a: '・先：彈琴奏瑟，親近她、讓她開心<br>・後：在熱鬧的鐘鼓聲中，迎娶她<br><b>從追求她，一路想到結婚。</b>',
        src: '26.js 第3段第4行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' }
    ],
    3: [
      { at: 0, kind: 'open', q: '詩人說自己是「蒿」，不是「莪」，想說什麼？',
        a: '・莪又高又大：父母期望中的美材<br>・蒿：不成材的自己<br><b>用植物打比方，說自己沒有達到期望。</b>',
        src: '26.js 第4段第1行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' }
    ],
    4: [
      { at: 1, kind: 'open', q: '第二章和第一章很像。換了哪些字？為什麼要再唱一次？',
        a: '・蒿→蔚：都比喻不成材的自己<br>・劬勞→勞瘁：都是勞苦<br>・反覆唱，心裡的難過更強烈<br><b>和〈關雎〉一樣，都是換字再唱。</b>',
        src: '26.js 第5段第2行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' }
    ],
    5: [
      { at: 0, kind: 'open', q: '小酒瓶空了，為什麼是大酒罈的恥辱？',
        a: '・大酒罈是滿的，小酒瓶卻空了<br>・比喻自己沒有及時孝養父母<br><b>用酒器打比方，說出心裡的羞愧。</b>',
        src: '26.js 第6段第1行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '失去父母以後，詩人的生活變成什麼樣子？',
        a: '・沒有人可以依靠：無父何怙？無母何恃？<br>・出門：滿懷憂傷<br>・回家：好像沒有回來一樣<br><b>父母不在，家也不像家了。</b>',
        src: '26.js 第6段第4行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' }
    ],
    6: [
      { at: 2, kind: 'open', q: '這一章有九個「我」。父母為「我」做了哪些事？',
        a: '・生、鞠：生下我、養育我<br>・拊、畜、長、育：撫育、養活、餵養、保護<br>・顧、復、腹：反覆看顧我、抱著我<br><b>九個動作接連寫出來，看得到父母的勞苦。</b>',
        src: '26.js 第7段第3行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '父母的恩德，為什麼用「天」來說？',
        a: '・天沒有盡頭<br>・父母的恩德也沒有窮盡，不知道怎麼報答<br><b>恩德太大，怎麼報答都不夠。</b>',
        src: '26.js 第7段第4行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' }
    ],
    7: [
      { at: 0, kind: 'open', q: '懷念父母，為什麼先寫高山和暴風？',
        a: '・先寫眼前的景：高大的南山、急速的暴風<br>・再引出心裡的情：父母養育的恩情很偉大<br><b>和〈關雎〉先寫水鳥一樣，都是「興」。</b>',
        src: '26.js 第8段第1行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' }
    ],
    8: [
      { at: 1, kind: 'open', q: '最後一句「我獨不卒」，詩人最難過的是什麼？',
        a: '・別人都能奉養父母<br>・只有他，不能奉養父母到最後<br><b>想孝順父母，要及時。</b>',
        src: '26.js 第9段第2行 ask（〈關雎〉：備課用書「課文問題引導」1、2，頁面批注、結構表、課文深入鑑賞；流、采、芼一題另依龍騰投影片提問②。〈蓼莪〉：沒有現成的提問，為 Claude 依補充講義的語譯與第 1～3 題解析擬的。小結論為 Claude 整理）' }
    ],
    end: [
      { kind: 'open', q: '〈關雎〉寫的是什麼樣的愛情？',
        a: '・目標是結婚，是負責任的愛情<br>・君子配淑女，兩個人都有美好的品德<br>・愛得很熱烈，但是有分寸<br><b>再怎麼喜歡，也要尊重對方。</b>',
        src: '備課用書「課文問題引導」2＋答案；小結論依龍騰投影片提問③，為 Claude 縮寫', by: 'Claude' },
      { kind: 'open', q: '「誰言寸草心，報得三春暉」，和〈蓼莪〉哪一句意思最像？',
        a: '・寸草心：小草的心意，比喻子女的孝心<br>・三春暉：春天的陽光，比喻父母的恩情<br>・最像的是「欲報之德，昊天罔極」<br><b>父母的恩情太深，怎麼報答都不夠。</b>',
        src: '補充講義〈蓼莪〉第 2 題＋解析；對應的詩句與小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '一首寫愛情，一首寫親情。兩首詩的寫法，哪裡一樣？',
        a: '・都用「興」：關關雎鳩、南山烈烈<br>・都換字再唱：流→采→芼、蒿→蔚<br>・都以四個字一句為主<br><b>四個字一句、反覆唱，是《詩經》的特色。</b>',
        src: 'Claude 依備課用書「六義」表、〈關雎〉批注與補充講義第 1 題整理', by: 'Claude' }
    ]
  }
};

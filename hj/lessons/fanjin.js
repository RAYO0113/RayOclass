/* 課文畫卷設定：〈范進中舉〉。引擎＝hj/index.html；開法 hj/index.html?l=fanjin。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/41.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '范進中舉',
  file: '41',
  maxCol: 13,
  clauseCol: true,
  author: { dynasty: '清代', name: '吳敬梓' },
  leadArt: {},
  folds: { '0-2': ['把個女兒嫁與你'], '0-7': ['若是家門口這些'], '1-0': ['魏好古又約了'], '1-3': ['就『癩蝦蟆'], '1-6': ['你不看見城裡'], '1-8': ['明年在我們行事裡', '每年尋幾兩銀子', '養活你那老不死的老娘'], '1-9': ['我一天殺一個豬'], '2-1': ['我已是餓得'], '2-6': ['只得央及一個鄰居'], '4-3': ['我們而今且派'], '4-4': ['這裡眾人家裡'], '4-9': ['如今只消他怕的這個人'], '4-12': ['他從五更鼓就'], '5-2': ['外邊人一片聲'], '5-6': ['閻王也不知叫判官'], '5-7': ['從地獄裡把你提上'], '6-3': ['不想胡屠戶雖然'], '6-5': ['借廟門口一個'], '6-7': ['「果然天上文曲星'], '7-3': ['一個鄰居早把'], '7-5': ['「胡老爹方才'], '7-7': ['就是城裡頭', '也沒有我女婿'], '7-8': ['我小老這一雙眼睛'], '7-10': ['我自己覺得女兒'], '7-12': ['屠戶見女婿衣裳'], '7-14': ['已是家裡把屠戶送來的'] },
  pans: [
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'fanjin/s01' }   /* 胡屠戶拿著大腸和酒來道賀，教訓女婿 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'fanjin/s02' },   /* 同案的朋友約范進去鄉試 */
        { from: 2, img: 'fanjin/s03' }   /* 胡屠戶啐在范進臉上，大罵一頓 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'fanjin/s04' },   /* 母親把生蛋的母雞交給范進 */
        { from: 2, img: 'fanjin/s05' }   /* 報錄人騎馬來，鄰居擠了一屋子 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'fanjin/s06' },   /* 范進抱著雞，在集上尋人買 */
        { from: 7, img: 'fanjin/s07' }   /* 看見中間掛著報帖，拍手大笑 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'fanjin/s08' }   /* 老太太、娘子哭，鄰居搬來雞蛋、白酒、斗米 */
      ] },
    { bg: '8-booklover', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'fanjin/s09' },   /* 胡屠戶提著肉和錢來，眾人和他商議 */
        { from: 9, img: 'fanjin/s10' }   /* 喝了兩碗酒，捲起衣袖 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'fanjin/s11' }   /* 廟門口，胡屠戶一個嘴巴打下去 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'fanjin/s12' },   /* 眾人圍著范進，鄰居替他穿鞋 */
        { from: 11, img: 'fanjin/s13' }   /* 回家路上，屠戶低著頭替他扯衣襟 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '唯唯諾諾、冷嘲熱諷、喜出望外、錦上添花、雪中送炭、一貧如洗、一頭霧水、色厲內荏、前倨後恭、世態炎涼：課本賞析或教師用書用語；痴心妄想：課本注釋 24；自知之明：教師用書補注；一毛不拔：教師用書文意；十年寒窗、一舉成名：簡報「八股與明清科舉」；山窮水盡、樂極生悲、尖酸刻薄為 Claude 依文意補；解釋與字音：教育部《重編國語辭典修訂本》；泰山、相公的用法、魏好古、燙豬拔毛：教師用書補注；五更：課本「打更巡夜」；解元：課本科舉簡介',
  zy: {
    '0-1': [['丈人', '也叫「泰山」。唐玄宗到泰山祭天，鄭鎰ㄧˋ靠丈人張說ㄩㄝˋ升了官，有人諷刺：「這是泰山的力量。」', '補充']],
    '0-3': [['相公', '「相公」也可以尊稱宰相、讀書人、丈夫。這裡是尊稱秀才。', '補充']],
    '0-4': [['唯唯連聲', '唯ㄨㄟˇ唯諾ㄋㄨㄛˋ諾　順從，不敢違抗。', '成語']],
    '0-10': [['可憐！可憐', '冷嘲ㄔㄠˊ熱諷　尖酸、刻薄的嘲笑和諷刺。', '成語']],
    '1-0': [['魏好古', '他考秀才時說自己「詩詞歌賦都會」，反而被罵是雜學，還被趕出去。作者藉他諷刺科舉太僵化。', '補充']],
    '1-3': [['癩蝦蟆想吃起天鵝肉', '痴心妄想　一直幻想不能實現的事。', '成語']],
    '1-6': [['萬貫家私', '一貧如洗　一無所有，非常窮。和「萬貫家私」意思相反。', '成語']],
    '1-7': [['自己照照', '自知之明　清楚知道自己的能力和優缺點。', '成語']],
    '1-9': [['錢把銀子', '一毛不拔　諷刺人非常吝ㄌㄧㄣˋ嗇ㄙㄜˋ、自私。', '成語']],
    '1-10': [['摸門不著', '一頭霧水　腦袋一片模糊，弄不明白。', '成語']],
    '2-1': [['生蛋的母雞', '山窮水盡　比喻陷入絕境，窮到極點。', '成語']],
    '2-6': [['擠了一屋的人', '一舉成名　以前指一次科舉就考上；現在指做成一件事就出名。', '成語'], ['鄰居都來了', '世態炎涼　人情反覆無常：隨著對方地位高低，有時冷淡，有時親熱。', '成語']],
    '3-8': [['亞元', '鄉試第一名叫「解ㄐㄧㄝˋ元」，第二名才叫「亞元」。', '補充']],
    '3-9': [['我中了', '十年寒窗　長期關起門來苦讀。', '成語']],
    '3-13': [['拍著笑著', '樂極生悲　快樂到極點，反而生出悲愁。', '成語']],
    '4-5': [['有拿雞蛋來的', '錦上添花　比喻美上加美，喜上加喜。', '成語'], ['捉兩隻雞來的', '雪中送炭　在別人最困難的時候，及時幫忙。', '成語']],
    '4-12': [['五更鼓', '從晚上七點開始算，兩小時是一更。五更是清晨三點到五點。', '補充']],
    '5-0': [['燒湯的二漢', '以前殺豬，會用滾燙的水燙過，方便拔毛。', '補充']],
    '5-5': [['尖酸人', '尖酸刻ㄎㄜˋ薄ㄅㄛˊ　待人苛刻，說話銳利。', '成語']],
    '6-3': [['大著膽子', '色厲ㄌㄧˋ內荏ㄖㄣˇ　外表剛強嚴厲，內心軟弱。', '成語']],
    '7-4': [['賢婿老爺', '前倨ㄐㄩˋ後恭　先前傲慢無禮，後來又謙卑恭敬。', '成語']],
    '7-13': [['喜從天降', '喜出望外　因為意想不到的喜事，特別高興。', '成語']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '龍騰 技高國文(2) 補充講義〈范進中舉〉P.15 比較表、P.17～18 寫作手法表、P.19～21 形音義辨析（解答版 T/范進中舉/v_bz.txt）；空格散在好幾張表，照課文出現的地方分到各段，沒有全放（㉖～㉟、㊴㊷㊸ 是課文以外的字，沒放）',
  hbPage: { 0: 'P.19～21', 1: 'P.17、P.19～20', 2: 'P.20', 3: 'P.21', 6: 'P.18', 7: 'P.15、P.17' },
  hb: {
    0: ['「拱」手作揖，音{38|ㄍㄨㄥˇ}',
        '帶「挈」，音{22|ㄑㄧㄝˋ}；「契」約，音{23|ㄑㄧˋ}',
        '「見」教的「見」，指{20|我}'],
    1: ['「啐」在臉上，音{25|ㄘㄨㄟˋ}',
        '奚落范進的外貌，說他{16|尖嘴猴腮}',
        '撒「泡」尿{18|ㄆㄠ}；第二「泡」茶{19|ㄆㄠˋ}'],
    2: ['三匹馬闖「將」來：助詞，就是「{21|了}」'],
    3: ['范進道是「哄」他，音{37|ㄏㄨㄥˇ}',
        '起「鬨」、內「鬨」，音{40|ㄏㄨㄥˋ}'],
    6: ['中舉後，認為范進是天上的「{17|文曲星}」'],
    7: ['敘事觀點：第{13|三}人稱全知',
        '反映當時社會{15|趨炎附勢}的醜態']
  },
  extras: {
    0: [
      { type: 'page', name: '科舉一關一關往上考',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.3em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em} #sheet table.sy td,#sheet table.sy th{padding:.35em .2em} #sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>考試</th><th>考上叫什麼</th><th>第一名叫什麼</th></tr><tr><th>① 童試</th><td class="blk" onclick="this.classList.toggle(\'on\')">秀才（生員）</td><td>——</td></tr><tr><th>② 鄉試</th><td class="blk" onclick="this.classList.toggle(\'on\')">舉人</td><td class="blk" onclick="this.classList.toggle(\'on\')">解ㄐㄧㄝˋ元</td></tr><tr><th>③ 會試</th><td class="blk" onclick="this.classList.toggle(\'on\')">貢士</td><td class="blk" onclick="this.classList.toggle(\'on\')">會元</td></tr><tr><th>④ 殿試</th><td class="blk" onclick="this.classList.toggle(\'on\')">進士</td><td class="blk" onclick="this.classList.toggle(\'on\')">狀元</td></tr></table><p style="text-align:center;margin:.4em 0 0">范進五十四歲考上秀才，同一年又考上舉人</p>',
        noteSrc: '課本 P.26～27「清代科舉制度簡介」' }
    ],
    7: [
      { type: 'page', name: '胡屠戶在中舉前後，差在哪？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.24em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em} #sheet table.sy td,#sheet table.sy th{padding:.35em .2em} #sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>中舉前</th><th>中舉後</th></tr><tr><th>叫范進</th><td class="blk" onclick="this.classList.toggle(\'on\')">現世寶、窮鬼</td><td class="blk" onclick="this.classList.toggle(\'on\')">賢婿老爺</td></tr><tr><th>說長相</th><td class="blk" onclick="this.classList.toggle(\'on\')">尖嘴猴腮</td><td class="blk" onclick="this.classList.toggle(\'on\')">體面的相貌</td></tr><tr><th>說才學</th><td class="blk" onclick="this.classList.toggle(\'on\')">宗師捨與你的</td><td class="blk" onclick="this.classList.toggle(\'on\')">才學又高</td></tr><tr><th>帶什麼來</th><td class="blk" onclick="this.classList.toggle(\'on\')">大腸、一瓶酒</td><td class="blk" onclick="this.classList.toggle(\'on\')">肉和幾千錢</td></tr><tr><th>做什麼</th><td class="blk" onclick="this.classList.toggle(\'on\')">吐他口水</td><td class="blk" onclick="this.classList.toggle(\'on\')">低頭替他扯衣服</td></tr></table>',
        noteSrc: '補充講義 P.17～18 胡屠戶對照表；課文第一、二、六、八段' },
      { type: 'page', name: '鄰居什麼時候才出現？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.3em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em} #sheet table.sy td,#sheet table.sy th{padding:.35em .2em} #sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>范進家的情形</th><th>鄰居做了什麼</th></tr><tr><th>餓了兩、三天</th><td class="blk" onclick="this.classList.toggle(\'on\')">沒有人來幫忙</td></tr><tr><th>報錄人來報喜</th><td class="blk" onclick="this.classList.toggle(\'on\')">都來了，擠著看</td></tr><tr><th>范進歡喜瘋了</th><td class="blk" onclick="this.classList.toggle(\'on\')">拿雞蛋、白酒、斗米、雞來</td></tr><tr><th>范進清醒了</th><td class="blk" onclick="this.classList.toggle(\'on\')">找鞋，替他穿上</td></tr></table>',
        noteSrc: '補充講義 P.18 鄰人對照表；課文第二、三、五、八段' },
      { type: 'page', name: '范進和孔乙己，哪裡不一樣？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.3em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em} #sheet table.sy td,#sheet table.sy th{padding:.35em .2em} #sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>范進</th><th>孔乙己</th></tr><tr><th>考試</th><td class="blk" onclick="this.classList.toggle(\'on\')">考上了舉人</td><td class="blk" onclick="this.classList.toggle(\'on\')">沒考上秀才</td></tr><tr><th>個性</th><td class="blk" onclick="this.classList.toggle(\'on\')">膽小，不回嘴</td><td class="blk" onclick="this.classList.toggle(\'on\')">愛面子，愛逞強</td></tr><tr><th>謀生</th><td class="blk" onclick="this.classList.toggle(\'on\')">賣雞，不會叫賣</td><td class="blk" onclick="this.classList.toggle(\'on\')">替人抄書，偷書</td></tr><tr><th>旁人</th><td class="blk" onclick="this.classList.toggle(\'on\')">先羞辱，後奉承</td><td class="blk" onclick="this.classList.toggle(\'on\')">一直取笑他</td></tr></table>',
        noteSrc: '課本「問題與討論」二＋教師用書參考答案、補充講義 P.15～16 比較表' }
    ]
  },
  asks: {
    0: [
      { at: 12, kind: 'open', q: '胡屠戶用什麼態度來道賀？',
        a: '・罵范進：「現世寶」「窮鬼」「沒用的人」<br>・搶功勞：說范進考得上，是因為自己積德<br>・吃得醉醺醺，賀禮多半進了自己的肚子<br><b>嘴上說道賀，心裡看不起。</b>',
        src: '41.js 第1段第13行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' }
    ],
    1: [
      { at: 9, kind: 'open', q: '范進來借旅費，胡屠戶怎麼反應？為什麼？',
        a: '・口水吐在臉上，罵得很難聽<br>・不肯借錢，還要他死了考試的心<br>・認為范進沒有實力，借錢是浪費<br><b>他不相信范進考得上舉人。</b>',
        src: '41.js 第2段第10行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' },
      { at: 12, kind: 'open', q: '從第一、二段看，范進是什麼樣的人？',
        a: '・被羞辱，只會「唯唯連聲」「千恩萬謝」<br>・被罵得很難聽，也不敢反駁<br>・連去考試，都要瞞著岳父<br><b>他懦弱、卑微，什麼都壓在心裡。</b>',
        src: '41.js 第2段第13行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' }
    ],
    2: [
      { at: 6, kind: 'open', q: '鄰居第一次出場，是在什麼時候？為什麼？',
        a: '・報錄人來報喜，鄰居才第一次出場<br>・之前借旅費、挨餓、賣雞，沒有人來幫忙<br>・用鄰居寫出當時社會的勢利<br><b>窮的時候沒人問，中舉了大家都來。</b>',
        src: '41.js 第3段第7行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' }
    ],
    3: [
      { at: 6, kind: 'open', q: '宗師說他「火候已到」，為什麼他不相信鄰居？',
        a: '・考試失敗很多年，非常沒有自信<br>・胡屠戶長期罵他，鄰居也冷落他<br>・窮到要賣雞救命，覺得別人在嘲笑他<br><b>被看不起太久，好消息也不敢相信。</b>',
        src: '41.js 第4段第7行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' },
      { at: 13, kind: 'open', q: '范進考上了，為什麼反而「歡喜瘋了」？',
        a: '・考了很多年，委屈和壓力一直壓在心裡<br>・在最窮、最苦的時候，突然夢想成真<br>・從極苦一下子變成極樂，承受不住<br><b>是科舉和當時的社會，把他逼成這樣。</b>',
        src: '41.js 第4段第14行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' }
    ],
    4: [
      { at: 9, kind: 'open', q: '報錄人想用什麼方法，讓范進清醒？',
        a: '・找他最怕的人：胡屠戶<br>・說他最怕的事：「你並不曾中」<br>・嚇他一下，讓他把痰吐出來<br><b>太高興才瘋，就用他最怕的事嚇醒他。</b>',
        src: '41.js 第5段第10行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' }
    ],
    5: [
      { at: 11, kind: 'open', q: '明明是去救人，老太太為什麼還交代「不要打傷」？',
        a: '・心疼兒子，怕他受傷<br>・胡屠戶以前常罵范進，一點都不客氣<br>・雖然態度變了，老太太還是會擔心<br><b>大家在意的是老爺，她在意的是兒子。</b>',
        src: '41.js 第6段第12行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' }
    ],
    6: [
      { at: 3, kind: 'open', q: '大家看到這個樣子，為什麼「忍不住的笑」？',
        a: '・最看不起他的人，要喝酒壯膽才敢動手<br>・沒人理的范進，一下子變成大家奉承的人<br>・事情變得太快，太荒謬<br><b>大家在笑，作者在諷刺這個社會。</b>',
        src: '41.js 第7段第4行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' }
    ],
    7: [
      { at: 15, kind: 'open', q: '范進清醒以後，三方各有什麼反應？',
        a: '・鄰居：找鞋、替他穿鞋，跟著奉承<br>・胡屠戶：先解釋為什麼打人，再一直誇他<br>・老太太：急忙出來迎接，喜從天降<br><b>一樣是歡喜，在意的事情不一樣。</b>',
        src: '41.js 第8段第16行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' },
      { at: 15, kind: 'open', q: '鄉試這麼重要，為什麼考試只用幾句話帶過？',
        a: '・考試：只寫「到城裡鄉試」「即便回家」<br>・中舉前後大家的態度：寫得很仔細<br>・作者想寫的，是社會的勢利<br><b>略寫考試，詳寫人情，主題更清楚。</b>',
        src: '41.js 第8段第16行 ask（教師用書「課文引導提問」1～9、11 題，答案縮成口語；「為什麼反而歡喜瘋了」依教師用書第四段段析、第五段文意）' }
    ],
    end: [
      { kind: 'open', q: '從胡屠戶說的話，看得出他是什麼樣的人？',
        a: '・粗暴、刻薄：罵人「現世寶」「窮鬼」<br>・吝嗇：借旅費，就說「丟在水裡」<br>・迷信：相信舉人是「文曲星」<br>・勢利：中舉後，改口叫「賢婿老爺」<br><b>范進沒有變，變的是身分，還有別人的臉。</b>',
        src: '課本「問題與討論」一＋教師用書參考答案（縮成口語）；小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '范進和孔乙己，有哪些地方很像？',
        a: '・都把科舉看得很重，承受很大的壓力<br>・都只會讀書，沒有謀生的能力<br>・大家只用「有沒有考上」來看他們<br><b>兩位作者都在諷刺：科舉困住了讀書人。</b>',
        src: '課本「問題與討論」二＋教師用書參考答案（縮成口語）；小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '「考試」對你來說，有什麼意義？',
        a: '・知道自己哪裡還不會，再把弱的地方補強<br>・上次寫錯的，這次會了，就是進步<br>・分數高低，不能決定一個人有沒有價值<br><b>考試是檢查學習的工具，不是拿來比較的。</b>',
        src: '課本「問題與討論」三＋教師用書參考答案（縮成口語）；第三點依參考答案「不是用來比較或判定成就」改寫，為 Claude 整理', by: 'Claude' }
    ]
  }
};

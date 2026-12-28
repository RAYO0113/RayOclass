/* 課文畫卷設定：〈鴻門宴〉。引擎＝hj/index.html；開法 hj/index.html?l=hongmen。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/18.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '鴻門宴',
  file: '18',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '西漢', name: '司馬遷' },
  leadArt: {},
  pans: [
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'hongmen/s01' },   /* 楚軍夜擊，阬秦卒二十餘萬人 */
        { from: 2, img: 'hongmen/s02' },   /* 項羽大怒，使當陽君等擊函谷關 */
        { from: 4, img: 'hongmen/s03' },   /* 曹無傷使人告密，項羽再次大怒 */
        { from: 7, img: 'hongmen/s04' }   /* 范增說項羽，望氣 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'hongmen/s05' },   /* 項伯夜馳之沛公軍，私見張良 */
        { from: 4, img: 'hongmen/s06' },   /* 沛公大驚，問計於張良 */
        { from: 11, img: 'hongmen/s07' },   /* 沛公奉卮酒為壽，約為婚姻 */
        { from: 16, img: 'hongmen/s08' }   /* 項伯復夜去，具以沛公言報項王 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'hongmen/s09' },   /* 沛公從百餘騎，至鴻門謝罪 */
        { from: 5, img: 'hongmen/s10' },   /* 宴會座次：項王東嚮、亞父南嚮、沛公北嚮、張良西嚮 */
        { from: 7, img: 'hongmen/s11' },   /* 范增舉玉玦示意，項王默然不應 */
        { from: 10, img: 'hongmen/s12' }   /* 項莊舞劍，項伯以身翼蔽沛公 */
      ] },
    { bg: '4-snowpeak', tint: 'rgba(120,140,160,.18)', c: 'var(--rk-pi-zy)',
      scenes: [
        { from: 0, img: 'hongmen/s13' },   /* 張良至軍門，見樊噲 */
        { from: 3, img: 'hongmen/s14' },   /* 樊噲側盾撞倒衛士，披帷而入，瞋目視項王 */
        { from: 6, img: 'hongmen/s15' },   /* 立飲斗卮酒，拔劍切彘肩 */
        { from: 8, img: 'hongmen/s16' }   /* 樊噲責問項王 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'hongmen/s17' },   /* 帳外商議，樊噲勸沛公離開 */
        { from: 2, img: 'hongmen/s18' },   /* 張良留謝，接下白璧與玉斗 */
        { from: 6, img: 'hongmen/s19' }   /* 沛公脫身獨騎，四人持劍盾步走，道芷陽閒行 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'hongmen/s20' },   /* 張良入謝，獻白璧與玉斗 */
        { from: 3, img: 'hongmen/s21' },   /* 亞父拔劍撞破玉斗 */
        { from: 5, img: 'hongmen/s22' }   /* 沛公至軍，誅殺曹無傷 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：出自本課課文，或備課用書、老師 PPT 用過的詞（約法三章：課本題解；劍拔弩張、優柔寡斷：課本賞析；胸無城府、縱虎歸山：老師 PPT；養虎貽患：備課用書第 6 題；秋毫無犯：老師 PPT）；「破釜沉舟」：老師 PPT、課本雷達圖；「秦晉之好」「髮指眥裂」「虎狼之心」「重蹈覆轍」「不拘小節」「不勝酒力」「當機立斷」為 Claude 依文意補（髮指眥裂見備課用書結構表、不勝酒力見語譯）；解釋與字音：教育部《重編國語辭典修訂本》；「意在沛公」全句：漢典；章邯降卒、韓王：備課用書補充注釋；鯫：備課用書形音義、老師 PPT；「同命」另一說：老師 PPT；跽：教育部《重編國語辭典修訂本》；生彘肩四說：備課用書疑難辨析',
  zy: {
    '0-0': [['阬秦卒', '秦將章邯ㄏㄢˊ帶二十多萬人投降。項羽怕他們不是真心順服，就把他們活埋了。', '補充']],
    '0-2': [['已破咸陽', '約法三章　劉邦進入咸陽後，和百姓約定三條法律。後來指事先約好或規定的事。', '成語']],
    '1-3': [['韓王', '張良是韓國貴族。項梁立韓成為韓王，派張良輔佐他。劉邦往西進軍時，韓王留守，張良跟著劉邦入關。', '補充']],
    '1-6': [['鯫生', '「鯫」本來是一種小魚，引申為淺薄。劉邦看不起讀書人，常用這種話罵人。', '補充']],
    '1-11': [['約為婚姻', '秦晉之好　春秋時秦、晉兩國世代聯姻，後來用來指兩家結為親家。', '成語']],
    '1-12': [['秋毫不敢有所近', '秋毫無犯　一點都不侵犯。「秋毫」是鳥獸秋天新長的細毛，比喻極細微的東西。', '成語']],
    '2-1': [['戰河北', '破釜ㄈㄨˇ沉舟　項羽在鉅ㄐㄩˋ鹿和秦軍作戰，渡河後弄沉船、打破鍋子，斷了後退的念頭。比喻做事果決，義無反顧。', '成語']],
    '2-4': [['曹無傷言之', '胸無城府　比喻為人坦率正直，沒有心機。「城府」是城池和倉庫。', '成語']],
    '2-5': [['與飲', '鴻門宴　指不懷好意、居心不良的邀宴。出自本課。', '成語']],
    '2-7': [['默然不應', '優柔寡斷　做事猶豫不決，不能當機立斷。', '成語']],
    '2-11': [['拔劍起舞', '劍拔弩ㄋㄨˇ張　劍拔出來，弓也拉開了。形容情勢緊張，或聲勢逼人。', '成語']],
    '3-1': [['項莊拔劍舞，其意常在沛公', '項莊舞劍　常說「項莊舞劍，意在沛公」。指在表面事物之下，隱藏了另外的意圖。出自本課。', '成語']],
    '3-2': [['與之同命', '另有一說：「之」指項莊，意思是要和項莊拼命。', '補充']],
    '3-4': [['頭髮上指', '髮指眥ㄗˋ裂　頭髮豎起、眼眶裂開，形容極度憤怒。出自本課。「怒髮衝冠ㄍㄨㄢ」意思相近。', '成語']],
    '3-5': [['跽', '古人兩膝著地，坐在腳跟上叫「坐」；挺起腰、直起上身，叫「跽」。這是準備行動的姿勢。', '補充']],
    '3-7': [['生彘肩', '「生」還有別的說法：①預先留下來的　②又肥又香的　③完整一隻的。這裡用「沒有煮熟」。', '補充']],
    '3-9': [['虎狼之心', '虎狼之心　比喻貪婪暴戾ㄌㄧˋ的心。', '成語']],
    '3-12': [['勞苦而功高', '勞苦功高　做事勤苦，功勞很大。多用來慰問或稱讚別人。出自本課。', '成語'], ['亡秦之續', '重蹈ㄉㄠˋ覆轍ㄔㄜˋ　重新走上翻過車的老路。比喻不能吸取教訓，再犯同樣的錯誤。', '成語']],
    '4-1': [['大行不顧細謹', '不拘ㄐㄩ小節　不被生活上的細節所拘束。', '成語'], ['人方為刀俎，我為魚肉', '人為刀俎ㄗㄨˇ，我為魚肉　比喻自己受制於人，處於任人擺弄的境況。出自本課。', '成語']],
    '5-0': [['不勝桮杓', '不勝ㄕㄥ酒力　喝酒超過能承受的界限，喝不下了。常用來形容酒量差。', '成語']],
    '5-4': [['豎子不足與謀', '豎子不足與謀　這小子不能和他謀劃大事。出自本課。', '成語'], ['奪項王天下者', '養虎遺ㄧˊ患　不除去仇敵，給自己留下後患。「縱ㄗㄨㄥˋ虎歸山」意思相近。', '成語']],
    '5-5': [['立誅殺曹無傷', '當機立斷　抓住時機，立刻做出決斷。', '成語']]
  },
  extras: {
    0: [
      { type: 'page', name: '兩邊的人馬',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.14em .5em;text-align:center;vertical-align:middle;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em} #sheet table.sy td,#sheet table.sy th{padding:.3em .2em} #sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>項羽這邊</th><th>劉邦這邊</th></tr><tr><th>主帥</th><td class="blk" onclick="this.classList.toggle(\'on\')"><b style="display:block;line-height:1.15">項羽</b><span style="font-size:.72em;line-height:1.15;display:block">兵四十萬</span></td><td class="blk" onclick="this.classList.toggle(\'on\')"><b style="display:block;line-height:1.15">劉邦</b><span style="font-size:.72em;line-height:1.15;display:block">兵十萬</span></td></tr><tr><th>謀臣</th><td class="blk" onclick="this.classList.toggle(\'on\')"><b style="display:block;line-height:1.15">范增</b><span style="font-size:.72em;line-height:1.15;display:block">項羽尊稱「亞父」</span></td><td class="blk" onclick="this.classList.toggle(\'on\')"><b style="display:block;line-height:1.15">張良</b><span style="font-size:.72em;line-height:1.15;display:block">劉邦的軍師</span></td></tr><tr><th>武將</th><td class="blk" onclick="this.classList.toggle(\'on\')"><b style="display:block;line-height:1.15">項莊</b><span style="font-size:.72em;line-height:1.15;display:block">項羽的堂弟</span></td><td class="blk" onclick="this.classList.toggle(\'on\')"><b style="display:block;line-height:1.15">樊噲</b><span style="font-size:.72em;line-height:1.15;display:block">劉邦妻子的妹夫</span></td></tr><tr><th>告密的人</th><td class="blk" onclick="this.classList.toggle(\'on\')"><b style="display:block;line-height:1.15">項伯</b><span style="font-size:.72em;line-height:1.15;display:block">項羽的叔父</span></td><td class="blk" onclick="this.classList.toggle(\'on\')"><b style="display:block;line-height:1.15">曹無傷</b><span style="font-size:.72em;line-height:1.15;display:block">劉邦的左司馬</span></td></tr></table>',
        noteSrc: '四組人物：課本 P.131 賞析一；身分：課本注釋 11、22、24、51、54、60，兵力：課文第一段' }
    ],
    2: [
      { type: 'page', name: '座位圖',
        body: '<style>#sheet .hmz input{position:absolute;opacity:0;pointer-events:none} #sheet .hmz .rm{display:grid;grid-template-columns:auto 1fr auto;grid-template-rows:auto auto auto;gap:.3em .5em;align-items:center;justify-items:center;border:3px solid var(--rk-line);border-radius:var(--rk-r-m);padding:.45em .5em;position:relative} #sheet .hmz label{font-weight:700;font-size:1.1em;line-height:1.12;text-align:center;white-space:nowrap;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.14em .55em;cursor:pointer} #sheet .hmz label i{display:block;font-style:normal;font-size:.7em;color:var(--rk-mute)} #sheet .hmz .n{grid-area:1/2} #sheet .hmz .w{grid-area:2/1} #sheet .hmz .tb{grid-area:2/2;border:2px dashed var(--rk-line);border-radius:var(--rk-r-s);padding:.35em 1.1em;color:var(--rk-mute)} #sheet .hmz .e{grid-area:2/3} #sheet .hmz .s{grid-area:3/2} #sheet .hmz .d{position:absolute;color:var(--rk-mute);font-size:.9em} @media(max-width:600px){#sheet .hmz .rm{font-size:.62em;gap:.3em .25em;padding:.45em .3em} #sheet .hmz label{padding:.14em .3em} #sheet .hmz .tb{padding:.35em .5em}} #sheet .hmz p{margin:.3em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none} #sheet .hmz .c0{display:block} #sheet .hmz input:checked~.c0{display:none} #hz1:checked~.c1,#hz2:checked~.c2,#hz3:checked~.c3,#hz4:checked~.c4{display:block!important} #hz1:checked~.rm .w,#hz2:checked~.rm .n,#hz3:checked~.rm .s,#hz4:checked~.rm .e{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)} #hz1:checked~.rm .w i,#hz2:checked~.rm .n i,#hz3:checked~.rm .s i,#hz4:checked~.rm .e i{color:inherit}</style><div class="hmz"><input type="radio" name="hz" id="hz1"><input type="radio" name="hz" id="hz2"><input type="radio" name="hz" id="hz3"><input type="radio" name="hz" id="hz4"><div class="rm"><span class="d" style="left:.6em;top:.3em">北 ↑</span><label class="n" for="hz2">范增<i>面向南 ↓</i></label><label class="w" for="hz1">項羽、項伯<i>面向東 →</i></label><span class="tb">酒席</span><label class="e" for="hz4">張良<i>← 面向西</i></label><label class="s" for="hz3">劉邦<i>面向北 ↑</i></label></div><p class="c0">點人名，看他的位子有多尊貴</p><p class="c1">項羽、項伯：坐西邊，面向東。最尊的位子</p><p class="c2">范增：坐北邊，面向南。第二尊的位子</p><p class="c3">劉邦：坐南邊，面向北。排第三，比范增還低</p><p class="c4">張良：坐東邊，面向西。最低的位子，在旁陪侍</p></div>',
        noteSrc: '座位、方位、尊卑：課本 P.122「鴻門宴軍帳內座位圖」、備課用書「教學問題引導」第 3 題' }
    ],
    5: [
      { type: 'page', name: '哪一刻最緊張',
        body: '<style>#sheet .hpk{width:100%;max-height:66vh;font-family:inherit;display:block} #sheet .hpk .hp{cursor:pointer} #sheet .hpk circle{fill:var(--rk-zhu)} #sheet .hpk .hq{fill:var(--rk-seal-ink);font-size:34px;font-weight:700} #sheet .hpk .ha{pointer-events:none;opacity:0;transition:opacity .3s;font-size:38px;font-weight:700;fill:currentColor} #sheet .hpk .on .ha{opacity:1} #sheet .hpk .on .hq{opacity:0}</style><svg class="hpk" viewBox="0 0 1000 520" role="img" aria-label="情節緊張程度的曲線：樊噲闖帳、項羽按劍時最高"><g stroke="var(--rk-line)" stroke-width="3" stroke-dasharray="8 8"><line x1="285" y1="20" x2="285" y2="450"/><line x1="818" y1="20" x2="818" y2="450"/></g><g stroke="var(--rk-mute)" stroke-width="4" fill="none"><path d="M40 450 H980"/><path d="M40 450 V40 M28 60 L40 36 L52 60"/></g><g fill="var(--rk-mute)" font-size="34" text-anchor="middle"><text x="165" y="500">宴前</text><text x="540" y="500">宴中</text><text x="900" y="500">宴後</text></g><text x="60" y="52" font-size="32" fill="var(--rk-mute)">緊張</text><path d="M60 330 C85 270 95 210 120 210 C160 210 185 370 235 370 C300 370 350 200 420 200 C480 200 520 70 590 70 C650 70 670 270 730 270 C770 270 805 330 900 330 C930 330 955 345 975 350" fill="none" stroke="var(--rk-zhu)" stroke-width="7" stroke-linecap="round"/><g class="hp" onclick="this.classList.toggle(\'on\')"><rect x="60" y="150" width="120" height="120" fill="transparent"/><circle cx="120" cy="210" r="24"/><text class="hq" x="120" y="223" text-anchor="middle">？</text><g class="ha"><text x="120" y="120" text-anchor="middle">項羽大怒</text><text x="120" y="166" text-anchor="middle">要開戰</text></g></g><g class="hp" onclick="this.classList.toggle(\'on\')"><rect x="175" y="310" width="120" height="120" fill="transparent"/><circle cx="235" cy="370" r="24"/><text class="hq" x="235" y="383" text-anchor="middle">？</text><g class="ha"><text x="166" y="434" text-anchor="middle">項羽答應罷兵</text></g></g><g class="hp" onclick="this.classList.toggle(\'on\')"><rect x="360" y="140" width="120" height="120" fill="transparent"/><circle cx="420" cy="200" r="24"/><text class="hq" x="420" y="213" text-anchor="middle">？</text><g class="ha"><text x="452" y="246" text-anchor="start">項莊舞劍</text></g></g><g class="hp" onclick="this.classList.toggle(\'on\')"><rect x="530" y="10" width="120" height="120" fill="transparent"/><circle cx="590" cy="70" r="24"/><text class="hq" x="590" y="83" text-anchor="middle">？</text><g class="ha"><text x="655" y="44" text-anchor="start">樊噲闖帳</text><text x="655" y="90" text-anchor="start">項羽按劍</text></g></g><g class="hp" onclick="this.classList.toggle(\'on\')"><rect x="670" y="210" width="120" height="120" fill="transparent"/><circle cx="730" cy="270" r="24"/><text class="hq" x="730" y="283" text-anchor="middle">？</text><g class="ha"><text x="612" y="306" text-anchor="middle">「壯士！」</text><text x="612" y="352" text-anchor="middle">賜酒肉</text></g></g><g class="hp" onclick="this.classList.toggle(\'on\')"><rect x="840" y="270" width="120" height="120" fill="transparent"/><circle cx="900" cy="330" r="24"/><text class="hq" x="900" y="343" text-anchor="middle">？</text><g class="ha"><text x="908" y="400" text-anchor="middle">劉邦脫身</text></g></g></svg>',
        noteSrc: '「緊」「頂點」「弛」：課本 P.131 賞析二、備課用書第四段段析；宴前、宴中、宴後與事件：備課用書結構表 6-20；曲線高低為 Claude 依賞析畫的示意圖' },
      { type: 'page', name: '項羽和劉邦',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.3em .5em;text-align:center;vertical-align:middle;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy{font-size:.8em} #sheet table.sy td,#sheet table.sy th{padding:.3em .2em} #sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>項羽</th><th>劉邦</th></tr><tr><th>聽建議</th><td class="blk" onclick="this.classList.toggle(\'on\')">剛愎ㄅㄧˋ自用：<br>只照自己的意思</td><td class="blk" onclick="this.classList.toggle(\'on\')">從善如流：<br>肯聽好的意見</td></tr><tr><th>個性</th><td class="blk" onclick="this.classList.toggle(\'on\')">暴躁易怒</td><td class="blk" onclick="this.classList.toggle(\'on\')">謙卑忍讓</td></tr><tr><th>在宴會上</th><td class="blk" onclick="this.classList.toggle(\'on\')">高高在上的主人</td><td class="blk" onclick="this.classList.toggle(\'on\')">委曲求全的客人</td></tr><tr><th>眼光</th><td class="blk" onclick="this.classList.toggle(\'on\')">沒有遠見</td><td class="blk" onclick="this.classList.toggle(\'on\')">志在天下</td></tr></table>',
        noteSrc: '四項對照：課本 P.136 應用練習進階題的參考選項（備課用書答案）' }
    ]
  },
  asks: {
    0: [
      { at: 5, kind: 'open', q: '項羽大怒了兩次，各是為了什麼事？',
        a: '・第一次：函谷關有兵守著，進不去；又聽說劉邦已經攻破咸陽<br>・第二次：曹無傷說，劉邦想在關中稱王<br><b>先被搶先，又有人想稱王，項羽決定開戰。</b>',
        src: '18.js 第1段第6行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' },
      { at: 9, kind: 'open', q: '范增憑什麼說劉邦「志不在小」？',
        a: '・前後不同：以前貪財好色，入關以後都不碰<br>・雲氣：派人去看，說是天子的雲氣<br><b>兩個理由，都是要催項羽趕快動手。</b>',
        src: '18.js 第1段第10行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' }
    ],
    1: [
      { at: 3, kind: 'open', q: '項伯為什麼連夜去通報？張良為什麼不跟他走？',
        a: '・項伯：張良以前救過他的命，他來報恩<br>・張良：他奉韓王之命送劉邦，逃走就是不義<br><b>一個為了恩，一個為了義。</b>',
        src: '18.js 第2段第4行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' },
      { at: 14, kind: 'open', q: '劉邦用了哪些方法，讓項伯願意替他說話？',
        a: '・以禮相待：把項伯當哥哥，敬酒祝福<br>・結為親家：約為婚姻<br>・說明理由：守關是防盜賊，一直等項羽來<br><b>先拉近關係，再說明自己沒有野心。</b>',
        src: '18.js 第2段第15行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' }
    ],
    2: [
      { at: 4, kind: 'open', q: '項羽一開口就說出曹無傷。看得出他是什麼樣的人？',
        a: '・直率：心裡沒有心機，有話就說<br>・想得不夠周到：把幫他通報消息的人說出來<br><b>這一句話，讓曹無傷在最後一段丟了命。</b>',
        src: '18.js 第3段第5行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' },
      { at: 6, kind: 'open', q: '這樣安排座位，有什麼意思？',
        a: '・項羽面向東，位子最尊；范增面向南，排第二<br>・劉邦面向北，排第三；張良面向西，位子最低<br>・要讓劉邦失去先入咸陽的銳氣<br><b>從座位就看得出來：這不是一場好宴會。</b>',
        src: '18.js 第3段第7行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' },
      { at: 11, kind: 'open', q: '范增用了哪些辦法要殺劉邦？為什麼沒成功？',
        a: '・使眼色、舉玉玦：項羽默然不應<br>・叫項莊舞劍：項伯用身體擋住劉邦<br><b>主帥猶豫，自己人互相擋，錯過了機會。</b>',
        src: '18.js 第3段第12行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' }
    ],
    3: [
      { at: 7, kind: 'open', q: '司馬遷用哪些方法，寫出樊噲的勇猛？',
        a: '・動作：撞倒衛士、喝酒、切肉<br>・樣子：瞋目、頭髮上指、目眥盡裂<br>・說話：「臣請入，與之同命」<br>・別人的反應：項羽按劍，又連叫兩次「壯士」<br><b>寫他自己，也寫別人看到他的反應。</b>',
        src: '18.js 第4段第8行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' },
      { at: 12, kind: 'open', q: '樊噲這段話，怎麼替劉邦說理？',
        a: '・秦王殘暴，所以天下人背叛他<br>・照約定，劉邦先入咸陽，可以稱王<br>・劉邦不拿財物、守住關口，都在等項羽來<br>・有功不賞，還要殺他，就和秦朝一樣<br><b>先說別人，再說自己，最後責備項羽。</b>',
        src: '18.js 第4段第13行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' }
    ],
    4: [
      { at: 0, kind: 'open', q: '劉邦說了三次「為之奈何」，三次一樣嗎？',
        a: '・第一次：聽說項羽要開戰，驚慌失措<br>・第二次：準備聽張良的計策<br>・第三次：在帳外問部下的意見<br><b>他會緊張，但肯問、肯聽，把問題解決。</b>',
        src: '18.js 第5段第1行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' },
      { at: 8, kind: 'open', q: '劉邦能逃走，每個人各做了什麼？',
        a: '・樊噲：勸劉邦不必告辭，馬上走<br>・張良：留下來道歉、送禮<br>・樊噲等四人：拿著劍和盾，跟在旁邊保護<br>・劉邦：抄小路，算好時間<br><b>聽得進意見，又分工合作，才能脫身。</b>',
        src: '18.js 第5段第9行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' }
    ],
    5: [
      { at: 5, kind: 'open', q: '兩邊都有人洩密。劉邦和項羽的處理有什麼不同？',
        a: '・劉邦：一回到軍營，立刻殺了曹無傷<br>・項羽：項伯去通報、又擋劍，都沒有處罰<br><b>一個果斷，一個不果斷，結局也就不同。</b>',
        src: '18.js 第6段第6行 ask（備課用書「教學問題引導」為主；「范增憑什麼」「項羽說出曹無傷」「兩邊都有人洩密」出自課本頁面旁批；「項伯為什麼連夜通報」「范增用了哪些辦法」「每個人做了什麼」出自老師 PPT；「樊噲怎麼說理」依課文與語譯，條列為 Claude 整理）' }
    ],
    end: [
      { kind: 'open', q: '項羽該不該在宴會上殺了劉邦？',
        a: '・應該：劉邦志不在小，不除掉他，會留下後患<br>・不應該：劉邦已經道歉，殺他沒有正當的理由<br>・不應該：用不光明的手段，會被天下人恥笑<br><b>兩邊都說得通，重點是說出理由。</b>',
        src: '翰林備課用書「教學問題引導」第 6 題；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '讓劉邦平安脫險，最關鍵的人是誰？',
        a: '・劉邦自己：放低姿態，肯聽意見，抓住機會<br>・張良：請項伯幫忙，又找樊噲進帳<br>・樊噲：不怕項羽，替劉邦說話<br>・項伯：替劉邦求情，又擋住項莊的劍<br><b>選哪一個都可以，要拿課文當理由。</b>',
        src: '課本「問題討論」一＋備課用書答案；問法改寫成口語，條列、小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '項羽和劉邦的個性，怎麼影響後來的結局？',
        a: '・項羽：猶豫不決，不聽范增的話，錯過機會<br>・劉邦：能屈能伸，肯聽部下的意見，保住性命<br>・後來：項羽在烏江自刎ㄨㄣˇ，劉邦建立漢朝<br><b>同一場宴會，兩種個性，走向兩種結局。</b>',
        src: '課本「問題討論」二＋備課用書答案、課本 P.115「項羽人生三大轉折」；問法改寫成口語，條列、小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

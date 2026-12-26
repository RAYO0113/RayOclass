/* 課文畫卷設定：〈長干行〉
   引擎＝hj/index.html；開法 hj/index.html?l=changgan。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、句意、修辭、段旨、補充框、課本頁碼一律由引擎讀課檔（data/lessons/30.js 的 textPages），這裡不抄。
   這裡只放課檔沒有的東西，每一筆都要有來源（src）；Claude 自己寫的標 by:'Claude'。
   2026-11-17 試作第一～三段；同日補第四～六段，做滿全課六段。六段的畫都已放進 img/hj/changgan/1～6.webp。 */
window.HJ = {
  lesson: '樂府詩選—長干行',          /* TB_LESSONS 的課名 */
  file: '30',                         /* data/lessons/30.js */
  maxCol: 7,                          /* 一行直書最多幾字（含標點），超過自動折行；詩＝一句一行 */

  /* 分段：課本沒有分段，照補充講義分；每段題簽會出現「請在課本標上」 */
  segNote: { text: '課本沒有分段。請在課本這一句的前面標上段號。', src: '翰林 技高國文(1) 補充講義 L7 三、課文深究（一）文本透視鏡' },

  /* 每段的畫。img＝img/hj/<課>/<檔名>（不含 -light/-dark、.webp）；還沒有新圖時用 bg:現有背景名 */
  pans: [
    { img: 'changgan/1', bg: '2-garden',   tint: 'rgba(150,190,130,.18)', c: '#7fa35f' },
    { img: 'changgan/2', bg: '5-lookback', tint: 'rgba(120,96,104,.22)',  c: '#8b6f78' },
    { img: 'changgan/3', bg: '6-gugong',   tint: 'rgba(226,150,120,.18)', c: '#c2553f' },
    /* 第四～六段：11/17 ChatGPT 產生（一張一個新對話），Claude 對照課文確認；老師還沒看 */
    { img: 'changgan/4', bg: '4-snowpeak', tint: 'rgba(90,110,135,.22)',  c: '#5b6f86' },   /* 第四段 離別憂苦：三峽險灘，冷色 */
    { img: 'changgan/5', bg: '2-garden',   tint: 'rgba(160,125,75,.24)',  c: '#8d7550' },   /* 第五段 別後相思：門前、西園，秋色 */
    { img: 'changgan/6', bg: '3-westlake', tint: 'rgba(240,190,120,.16)', c: '#d9a050' }    /* 第六段 企盼團聚：江水、迎歸，暖色 */
  ],

  /* 字義：課本注釋以外、要學生抄的單字解釋。鍵＝'段-句'（從 0 起算），值＝[[字, 解釋], …] */
  zySrc: '老師自製 PPT〈L7 樂府詩選-長干行 RAY〉（112-1 翰林版，第二～六段投影片）',
  /* 第三格寫類別（'補充'、'字音'）＝紫色補充旁批（引擎 12/8）。
     12/8 老師：「以課本說法為主，PPT 說法以『另有一說：』作為補充」；並要把 PPT 有、畫卷沒有的補進來。
     下面標 12/8 的都照 PPT 原文（_claude/暫存/20261116_長干行畫軸/new_ppt_text.txt），出處寫在每筆後面的註解。
     既有的字義放前面、新的接在後面，舊的旁批代號（例 1-0.z0）不變。 */
  zy: {
    '0-0': [['折花', '另有一說：「折花」與下句「弄青梅」互文，兩人一起折花、一起弄青梅；這四句以白描勾勒兩小無猜的畫面。', '修辭']],   /* 12/8 老師提供的〈長干行〉補充；老師 12/8 決定以「另有一說」補（課本修辭只標示現） */
    '0-1': [['遶', 'ㄖㄠˋ', '字音'],                 /* 12/8 PPT slide53、56 注音；補充講義 P.81 形近字同 */
            ['郎', '女子對丈夫或情人的愛稱，此指兒時的男伴'],   /* 12/8 老師提供的〈長干行〉補充 */
            ['竹馬', '把竹竿當馬騎的兒童遊戲'],   /* 12/8 老師提供的〈長干行〉補充 */
            ['青梅', '成語「青梅竹馬」出自這兩句。', '補充']],   /* 12/8 老師提供的〈長干行〉補充 */
    '1-0': [['開', '展露笑顏'], ['為', '成為'],   /* 「為」：老師 11/17 確認清單加的 */
            ['十四', '第二、三、四段運用「時間軸線」十四、十五、十六，來表達女子心理隨著關係的改變，逐漸增強的堅貞情感。', '補充'],   /* 12/8 PPT slide61 第二段段旨 ◎ */
            ['君', '對丈夫的尊稱']],   /* 12/8 老師提供的〈長干行〉補充 */
    '1-1': [['回', '回頭'],
            ['千', '虛數，極言呼喚次數之多。', '補充']],   /* 12/8 老師提供的〈長干行〉補充 */
    '2-1': [['豈', '哪裡、怎麼'],
            ['豈上望夫臺', '伏筆：此時越自信不會分離，越反襯後文丈夫遠行、獨守空閨的淒涼。', '補充']],   /* 12/8 老師提供的〈長干行〉補充 */
    '3-0': [['十六君遠行', '由新婦轉化為思婦，對遠行丈夫的叮嚀。', '補充'],   /* 12/8 PPT slide69 */
            ['瞿', 'ㄑㄩˊ', '字音'], ['灩澦', 'ㄧㄢˋ　ㄩˋ', '字音'],
            ['遠行', '出遠門經商（長干居民多以行船從商為業）。', '補充']],   /* 12/8 PPT slide69、74、75 注音。灩澦堆、猿聲的長補充放不進直書旁批，改放第四段讀完後的補充頁（extras） */
    '3-1': [['觸', '接近'],            /* 第四段 PPT slide77「五月不可觸」：觸，接近，此指接近灩澦堆 */
            ['天上', '誇飾：極言山高，猿聲彷彿從天上傳來。', '修辭'],
            ['哀', '移情：思婦心中憂懼，聽猿聲也覺得哀。', '修辭']],   /* 12/8 老師提供的〈長干行〉補充；老師 12/8：要標（課本只標示現(懸想)） */
    '4-0': [['遲', '另有一說：「徘徊」、「逗留」，意為：門前有丈夫臨別時，徘徊、逗留所留下的足跡。', '補充'],
            ['一一', '兼有空間蔓延與時間累積的意涵，彷彿相思日日堆疊。', '補充']],   /* 12/8 老師提供的〈長干行〉補充；後半出自老師 PPT 問題與討論1 */   /* 12/8 PPT slide84；課本注釋⑬：遲，久，此處有「舊」的意思 */
    '4-1': [['落葉秋風早', '因淒涼孤寂的相思之情，看到蕭瑟秋景，就感覺秋風提早到來；也因盼君早歸，才對時序、景物特別敏感。', '補充']],   /* 12/8 PPT slide81；後半 12/8 老師要補，照 PPT 問題與討論1（slide121～122）原句 */
    '4-3': [['坐', '另有一說：作「深」解，張相《詩詞曲語辭匯釋》卷四云：「坐，甚辭，猶深也……坐愁，猶云深愁也。」或作「空、徒然」解。', '補充'],   /* 12/8 PPT slide91「坐」另有二說；課本注釋⑭：坐，因為 */
            ['此', '指苔深、葉落、蝴蝶雙飛的景象']],   /* 12/8 老師提供的〈長干行〉補充 */
    '5-0': [['書', '書信在此兼有「報平安」與「探歸期」兩層涵義。', '補充'],
            ['早晚', '另有一說：偏義複詞，偏指「早」。', '補充'],   /* 12/8 老師提供的〈長干行〉補充；老師 12/8 定為另有一說；課本注釋⑮：早晚，何時 */
            ['預', '事先'],   /* 12/8 老師提供的〈長干行〉補充 */
            ['下', '順流而下：長江由西向東流，從上游的三巴回長干是順流。', '補充']],   /* 12/8 老師提供的〈長干行〉補充 */   /* 12/8 PPT slide94 */
    '5-1': [['道', '另有一說：道，說、計較；不道遠，不計較路途遙遠。', '補充']]   /* 12/8 老師提供的〈長干行〉補充；老師 12/8：拿掉 PPT 的「認為」，改這一說；課本注釋⑱：不道，不論 */
  },

  /* 句意框裡的紫色加強說明（引擎 12/8 新增）：鍵＝'段-句'，同 zy；加在這一句最後一個句意框尾端，顏色同補充旁批。12/8 老師定。
     出處：老師提供的〈長干行〉補充（4-1 後一句出自老師 PPT 問題與討論1） */
  my: {
    '1-1': '「向暗壁」是躲開丈夫的目光，羞怯到不敢面對。',
    '2-0': '十四「羞顏未嘗開」→十五「始展眉」：從羞怯轉為歡欣。',
    '3-1': '全詩情感由喜轉悲的轉折點。',
    '4-1': '雙關：也暗含捨不得掃去丈夫留下的足跡。這兩句寓情於景，不直接寫愁，離愁已觸目可見。',
    '5-1': '以七百里遠路相迎，用路遠襯出情深。'
  },

  /* 講義空格：每段讀完時出現的「段落透視」卡。{答案} 是空格（點了才揭曉）。句子照講義原文 */
  hbSrc: '翰林 技高國文(1) 補充講義 L7 三、課文深究（一）文本透視鏡',
  /* 講義空格的寫法（老師 11/18 定稿＝樂府長卷）：{編號|答案}，編號照講義上的圈號（這一節從①算起，①在「寫作背景」沒放進畫卷）；
     頁碼：講義 .doc 轉 PDF 核對（_claude/暫存/20261118_講義空格頁碼/），①～⑩在 P.79、⑪在 P.80 */
  hbPage: { 0: 'P.79', 1: 'P.79', 2: 'P.79', 3: 'P.79', 4: 'P.79', 5: 'P.80' },
  hb: {
    0: ['{2|追述}示現', '「郎騎竹馬來，遶床弄青梅」→呈現{3|青梅竹馬}的純真情感', '「同居長干里，兩小無嫌猜」→聚焦童年時的{4|兩小無猜}'],
    1: ['{5|追述}示現', '透過羞澀情態，表現長干女對愛情的{6|矜持}'],
    2: ['藉莊子 盜跖篇「抱柱信」的典故表達但願{7|同生共死}的信念'],
    3: ['{8|懸想}示現', '思婦{9|惦念}遠行的丈夫，路經長江三峽那條險途，有高浪急流下的暗礁，不由得為之擔驚受怕'],
    4: ['以苔深葉落、{10|蝴蝶雙飛}，暗示內心的傷悲'],
    5: ['{11|預言}示現', '以不辭遠道相迎，凸顯盼君早歸的殷切']
  },

  /* 提問：放在段與段之間的留白。每題都要有回答 a 與來源 src。
     kind：'open' 開放題（a＝參考回答／引導方向）、'choice' 選擇題（opts、ans）。
     回答怎麼出來：題目出現後，再按一次下一步（或點題卡）才翻出回答。
     12/8 老師：「答案太長應該分點列述，或只有講稿顯示」→ a＝投影版（分點、精簡），full＝完整原文（只在手機講稿顯示）；沒有 full 就兩邊都用 a */
  asks: {
    lead: [
      { kind: 'open', q: '人和人的距離，是由空間決定，還是由情感決定？',
        a: '先思考，讀完這首詩再回來想一次。',
        by: 'Claude', src: 'Claude 草擬（11/18 老師定的思辨主軸：等待、自我、距離）' }
    ],
    0: [
      { kind: 'open', q: '她想說的是「我在等你」，為什麼要從小時候講起？',
        a: '<ul><li>「青梅竹馬」、「兩小無猜」：情感深厚的緣由</li><li>「初覆額」：認識的<b>時間</b>久</li><li>「同居長干里」：生活的<b>空間</b>重疊</li></ul>感情的基礎越深，後面的等待越有分量。',
        full: '透過「青梅竹馬」、「兩小無猜」闡明兩人情感深厚的緣由。「初覆額」凸顯認識「時間」之久；「同居長干里」則意味生活「空間」重疊。——感情的基礎越深，後面的等待越有分量。',
        by: '老師 PPT＋Claude', src: '老師自製 PPT〈L7 樂府詩選-長干行 RAY〉第一段段旨 slide57（12/8 補回「同居長干里」半句；破折號後一句為 Claude 補的串場）' }
    ],
    1: [
      { kind: 'choice', q: '下列哪一句話最能表現女子初嫁的嬌羞？', opts: ['折花門前劇', '遶床弄青梅', '千喚不一回'], ans: 2,
        a: '丙。「千喚不一回」用誇飾寫出新婚的含蓄、嬌羞。', src: '老師自製 PPT〈L7 樂府詩選-長干行 RAY〉第二段 問題1；解析依課檔第二段修辭（誇飾）與句意' }
    ],
    2: [
      { kind: 'open', q: '十四歲「千喚不一回」，十五歲「願同塵與灰」。她是長大了，還是為了對方改變自己？',
        a: '判斷一種改變，問三件事：<ul><li>是不是自己願意的？</li><li>雙方都在調整嗎？</li><li>還說得出自己的想法嗎？</li></ul>',
        full: '判斷一種改變，可以問三件事：是不是自己願意的？雙方都在調整嗎？還說得出自己的想法嗎？——詩裡，「願同塵與灰」「常存抱柱信」是她自己說出口的誓言。',
        by: 'Claude', src: 'Claude 草擬（思辨一：關係與自我）；文本依課文第二、三段' }
    ],
    /* 第四～六段：PPT 文本題＋思辨二（承諾與等待）、思辨三（距離與聯絡） */
    3: [
      { kind: 'open', q: '作者如何從「誓言」和「叮嚀」兩層面，來描寫女子對丈夫的用情，請找出相關文句。',
        a: '<ul><li><b>誓言</b>（第三段）「願同塵與灰」、「常存抱柱信」</li><li><b>叮嚀</b>（第四段）「十六君遠行，瞿塘灩澦堆。五月不可觸，猿聲天上哀」</li></ul>',
        full: '第三段以「願同塵與灰」、「常存抱柱信」，描寫期盼長相廝守、永不分離的誓言。第四段「十六君遠行，瞿塘灩澦堆。五月不可觸，猿聲天上哀」，敘述對丈夫遠行的操心與掛念，並寄予叮囑。',
        src: '老師自製 PPT〈L7 樂府詩選-長干行 RAY〉第四段 問題2（slide80），題目與回答照錄' }
    ],
    4: [
      { kind: 'open', q: '哪些文句從「外在環境」來強化思婦的寂寞形象？',
        a: '<ul><li>「門前遲行跡，一一生綠苔」</li><li>「落葉秋風早」</li><li>「八月蝴蝶黃，雙飛西園草」</li></ul>',
        src: '老師自製 PPT〈L7 樂府詩選-長干行 RAY〉第五段 問題3（slide93），12/8 補；PPT 回答寫「八月蝴蝶來」，同一份 PPT 課文頁（slide87）與課本都是「黃」，照課本' },
      { kind: 'open', q: '〈長干行〉中，作者如何藉具體事物表達少婦的相思之情？',
        a: '<ul><li>「一一生綠苔」：相思日日堆疊（以靜寫動）</li><li>「苔深不能掃」：雙關相思也掃不掉</li><li>「落葉秋風早」：盼君早歸，寓情於景</li><li>「雙飛西園草」：對照孤獨，烘托傷感</li></ul>',
        full: '<ul><li><b>「門前遲行跡，一一生綠苔」</b>：丈夫一走，寂寞和孤獨使她失魂落魄，因此翹首門前，凝視著夫妻以往在門前留下的足跡，現在這些足跡上面又長滿了厚厚的綠苔。「一一」包含空間蔓延以及時間累積的意涵，彷彿相思日日堆疊，綿綿不絕。「行跡」、「綠苔」是局部的靜物描寫，實質上卻是以靜寫動，寫不勝思念的「動」態。</li><li><b>「苔深不能掃，落葉秋風早」</b>：「苔深不能掃」，雙關心頭上的相思也不能掃除。「落葉秋風早」，不僅點染秋景，也藉此說明思婦因心中盼君早歸，才對時序、景物特別敏感。這兩句寓情於景，不直接寫愁緒，離愁已觸目可見。</li><li><b>「八月蝴蝶黃，雙飛西園草」</b>：秋風中，蝴蝶雙飛，和她的孤獨恰形成鮮明對照，烘托傷感的情緒。</li></ul>',
        src: '老師自製 PPT〈L7 樂府詩選-長干行 RAY〉問題與討論 問題1（slide121～122），題目與回答照錄（回答三點接起來，只刪去「1.2.3.」編號；12/8 補回第一點最後一句「以靜寫動」）' },
      { kind: 'open', q: '當年她說「豈上望夫臺」，如今門前的足跡長滿綠苔。守住承諾，和被承諾困住，差在哪裡？',
        a: '判斷一種等待，問三件事：<ul><li>對方也還在這個約定裡嗎？</li><li>等待是自己選的嗎？</li><li>代價自己承受得起嗎？</li></ul>',
        full: '判斷一種等待，可以問三件事：<ul><li>對方也還在這個約定裡嗎？</li><li>等待是自己選的嗎？</li><li>代價自己承受得起嗎？</li></ul>詩裡丈夫是因工作遠行，不是離棄；她牽掛的是他的安危。',
        by: 'Claude', src: 'Claude 草擬（思辨二：承諾與等待）；「因工作遠行」依老師 PPT 問題與討論3' }
    ],
    5: [
      { kind: 'open', q: '新婚之初，女子顯得羞澀，但在丈夫遠行後，女子對於情感的態度，有什麼轉變？',
        a: '<ul><li><b>第五段</b>　苔深葉落、蝴蝶雙飛（外在見聞）→ 嘆息青春（內在感觸）：孤寂的思念</li><li><b>第六段</b>　一接到書信，不辭辛勞走到長風沙相迎：積極熱切</li></ul>',
        full: '<ul><li><b>第五段</b>：為本詩「閨怨」主題的重心。從看到苔深葉落、蝴蝶雙飛等外在見聞，轉而帶入嘆息青春的內在感觸，表現出女子孤寂的思念之情。</li><li><b>第六段</b>：以誇飾方式強調只要一接到預報返家的書信，哪怕是要走到幾百里外、有急流的長風沙，自己也會不辭辛勞的動身前往，但求早日相聚，則進一步表現出女子積極熱切的情感。</li></ul>',
        src: '老師自製 PPT〈L7 樂府詩選-長干行 RAY〉第六段 問題4（slide109～110），題目與回答照錄（兩張投影片的回答接起來）' },
      { kind: 'open', q: '請根據〈長干行〉內容，描述女子在「兒時」、「新婚」、「離別」、「相思」四個不同時期的形象，並簡述每一個階段的心境變化。',
        a: '<ul><li><b>兒時</b>　純潔、天真</li><li><b>新婚</b>　嬌羞情怯 → 誓同生死</li><li><b>離別</b>　擔憂安危、叮嚀掛念</li><li><b>相思</b>　孤寂，仍主動相迎</li></ul>',
        full: '<ul><li><b>兒時</b>　以「兩小無猜」表現出女子的純潔、天真，並點出和丈夫從小就有深厚的感情基礎。</li><li><b>新婚</b>　十四歲初嫁時「羞顏未嘗開」的嬌羞姿態，透露雖成眷屬，但仍有些情怯。一年後，愛戀更加堅貞熾熱，誓同生死，顯見夫妻兩人沉浸在幸福美滿的婚姻生活中。</li><li><b>離別</b>　丈夫經商遠行，女子擔憂路途安危的叮嚀與掛念之情，夫妻情感趨於穩定、務實。</li><li><b>相思</b>　以「綠苔」、「落葉」表達女子相思情濃，用「蝴蝶雙飛」映照女子的孤寂，青春年華逐漸消逝，但她仍對未來抱持希望，「相迎不道遠，直至長風沙」深刻展現出主動追求美滿生活的形象。</li></ul>',
        src: '老師自製 PPT〈L7 樂府詩選-長干行 RAY〉問題與討論 問題2（slide123～125），題目與回答照錄，12/8 補' },
      { kind: 'open', q: '她要丈夫「預將書報家」，還說要親自走到長風沙去迎接。如果她有手機，還會想去嗎？',
        a: '先分清聯絡、陪伴、理解三件事。一封信（一則訊息），能做到哪一件？',
        by: 'Claude', src: 'Claude 草擬（思辨三：距離與聯絡）；原候鳥夫妻題（老師 PPT 問題與討論3）回答移到講稿' }
    ],
    /* 卷末收束題：走完「全卷」那一步之後出現（引擎 asks.end，11/18） */
    end: [
      { kind: 'open', q: '回到開頭：人和人的距離，是由空間決定，還是由情感決定？',
        a: '用今天的三個問題回答：她為什麼願意等？她在關係裡改變了什麼？一封信能不能拉近距離？說出你的判斷，並引一句詩當理由。',
        by: 'Claude', src: 'Claude 草擬（收束，呼應卷首）' },
      { kind: 'open', q: '<span style="color:var(--rk-zhu)">寫在課本 P.119「賞析」正上方</span><br>① 讀詩前：距離由（空間／情感）決定（圈一個）<br>② 讀詩後：距離由（空間／情感／兩者都有）決定<br>③ 因為詩中「＿＿＿」（抄原詩，一字不差）<br>④ 這句詩讓我看到：＿＿＿（為何支持你的想法）',
        a: '規則：① 理由只從詩句來　② 不寫感情經驗、不用網路用語　③ 最多兩行',
        full: '規則：理由只能從詩句來；不寫自己的感情經驗、不用網路用語；最多兩行。',
        by: 'Claude', src: 'Claude 草擬（課後寫作，老師 11/18 定：寫在課本 P.119 賞析正上方，12 月底收筆記檢查）' },
      { kind: 'open', q: '第④格要寫「為什麼」，不是把詩句翻譯一遍',
        a: '示範（以第三段的提問「她是長大了，還是為了對方改變自己？」為例）：我覺得她是長大了。因為詩中「十五始展眉，願同塵與灰」。這句詩讓我看到：誓言是她自己說出口的，不是丈夫要求的。',
        by: 'Claude', src: 'Claude 草擬（課後寫作，老師 11/18 定：寫在課本 P.119 賞析正上方，12 月底收筆記檢查）' }
    ]
  },

  /* 12/26 學生手機版（hj/m.html）才用的設定；畫卷不讀。欄位說明見 taohua.js 的 phone。
     shi：詩，一句五言不從中間斷行。corner：卷首花枝，取自第一張圖左上角。
     rd、zi：讀音查過教育部辭典；「將」照課本注釋「把」讀ㄐㄧㄤ，「相」照補充講義 P.81 讀ㄒㄧㄤ。
     cut：寫給老師看的說明，手機版不放（老師 12/26）；每條寫那句話開頭幾個字，畫卷照樣有。
     foot：兩小無猜到新婚是兩個人；君遠行換成船；門前遲行跡剩她一個人；相迎不道遠換成招手的她。 */
  phone: {
    shi: true,
    corner: 'changgan/m/lead',
    rd: { '0-0': { 妾: 'ㄑㄧㄝˋ', 覆: 'ㄈㄨˋ' }, '0-1': { 遶: 'ㄖㄠˋ' }, '0-2': { 嫌: 'ㄒㄧㄢˊ' }, '1-0': { 為: 'ㄨㄟˊ' }, '1-1': { 喚: 'ㄏㄨㄢˋ' },
          '3-1': { 猿: 'ㄩㄢˊ' }, '4-0': { 苔: 'ㄊㄞˊ' }, '5-0': { 將: 'ㄐㄧㄤ' }, '5-1': { 相: 'ㄒㄧㄤ' } },
    zi: { 跖: 'ㄓˊ', 茱萸: 'ㄓㄨ ㄩˊ', 漩渦: 'ㄒㄩㄢˊ ㄨㄛ', 襆: 'ㄆㄨˊ', 窺: 'ㄎㄨㄟ', 鱉: 'ㄅㄧㄝ', 酈: 'ㄌㄧˋ', 沾裳: 'ㄓㄢ ㄔㄤˊ',
          髫: 'ㄊㄧㄠˊ', 鶵: 'ㄔㄨˊ', 喙: 'ㄏㄨㄟˋ', 荳蔻: 'ㄉㄡˋ ㄎㄡˋ', 簪: 'ㄗㄢ', 弱冠: 'ㄖㄨㄛˋ ㄍㄨㄢˋ', 艾: 'ㄞˋ', 期頤: 'ㄑㄧˊ ㄧˊ',
          嫵媚: 'ㄨˇ ㄇㄟˋ', 慟: 'ㄊㄨㄥˋ', 縞: 'ㄍㄠˇ', 冕: 'ㄇㄧㄢˇ', 姍姍: 'ㄕㄢ ㄕㄢ', 氈: 'ㄓㄢ', 孃: 'ㄋㄧㄤˊ', 嚶嚶: 'ㄧㄥ ㄧㄥ' },
    pos: { '1': '50%', '2': '57%', '3': '31%', '4': '62%', '5': '47%', '6': '55%' },
    foot: [['0-0', 'liang'], ['3-0', 'chuan'], ['4-0', 'dan'], ['5-1', 'ying']],
    cut: ['「十六君遠行」四句歷來有兩種說法', '第四段另有一說判為追述示現'],
    go: { 'cj.html': 'cj.html?m=1' }   /* m=1：學生手機版，不放課本注釋和數字的查證出處 */
  },

  /* 補充互動：放在某一段讀完後。type：
     'rhetQuiz' 修辭判斷：先講定義與類型（讀課檔 boxes 的表），再出題（題目＝表裡的例句＋本課有這種修辭的句子），學生選類型
     'tableBlank' 表格挖空：讀課檔 boxes 的表，挖掉某一欄，點了才出現 */
  extras: {
    /* 12/8 老師：「示現的練習題目應該換成其他他們讀過的句子，課文版的應該移到第六段」→ 第一段只出課外句（國中讀過的），課文版在第六段 extras[5] 第一個。
       題目與類型照教材試題：龍騰甲卷／線上題測（背影、賦別、春、得理讓人，詳解有標類型），翰林補充框例句（夜雨寄北、九月九日憶山東兄弟） */
    0: [{ type: 'rhetQuiz', box: '修辭說明：示現', name: '示現', sub: '學過的句子', kinds: ['追述', '預言', '懸想'],
          qs: [
            { t: '讀到此處，在晶瑩的淚光中，又看見那肥胖的青布棉袍，黑布馬褂的背影。（朱自清〈背影〉）', a: '追述', src: '龍騰甲卷／線上題測詳解：追述示現' },
            { t: '念此際你已回到濱河的家居，想你在梳理長髮或是整理溼了的外衣，而我風雨的歸程還正長。（鄭愁予〈賦別〉）', a: '懸想', src: '龍騰甲卷／線上題測詳解：懸想示現' },
            { t: '遙知兄弟登高處，遍插茱萸少一人。（王維〈九月九日憶山東兄弟〉）', a: '懸想', src: '翰林課本補充框〈修辭說明：示現〉例句' },
            { t: '何當共剪西窗燭，卻話巴山夜雨時。（李商隱〈夜雨寄北〉）', a: '預言', src: '翰林課本補充框〈修辭說明：示現〉例句' },
            { t: '紅的像火，粉的像霞，白的像雪。花裡帶著甜味；閉了眼，樹上彷彿已經滿是桃兒、杏兒、梨兒。（朱自清〈春〉）', a: '預言', src: '龍騰甲卷／線上題測詳解：預言示現' },
            { t: '他得遵守交通規則，尊重一切別的車輛；否則，他的車子或許早已四輪朝天，不但病人延誤了急救的機會，他自己也要頭破血流了。（王鼎鈞〈得理讓人〉）', a: '預言', src: '龍騰甲卷／線上題測詳解：預言示現' }],
          noteSrc: '題目照龍騰甲卷、龍騰線上題測（詳解標類型）與翰林補充框例句；12/8 老師要第一段改用學過的句子' }],
    1: [{ type: 'tableBlank', box: '年齡代稱', cols: ['年齡', '詞語', '說明'], blank: 1, hl: ['覆額', '荳蔻年華', '及笄', '二八年華', '破瓜之年'],
          tip: '先遮「詞語」讓學生猜，也可以切成遮「年齡」。詩裡寫到的年齡（覆額、十四、十五、十六）用朱色標出。' }],
    /* 12/8 PPT 有、畫卷原本沒有：灩澦堆、猿聲的補充（PPT slide75、76、78 照錄） */
    3: [{ type: 'page', name: '灩澦堆與猿聲',
          body: '<p><b>灩澦堆</b>　白帝城下瞿塘峽入口處的江中心，有一塊巨石，名叫灩澦堆。冬季灩澦堆出水長約三十米，寬約二十米，高達四十米，夏季水漲時則幾乎沒入水中，石的周圍水勢險急，激成漩渦，形成多股紊亂的水流。古代船工駕船至此，不知順著哪股水流過去才安全，猶豫不決，因此也作「猶豫堆」。</p>'
            + '<p>從晉代起，舟人流傳著這樣的歌謠：<br>「灩澦大如象，瞿塘不可上。<br>　灩澦大如牛，瞿塘不可留。<br>　灩澦大如馬，瞿塘不可下。<br>　灩澦大如襆，瞿塘不可觸。<br>　灩澦大如龜，瞿塘不可窺。<br>　灩澦大如鱉，瞿塘行舟絕。」</p>'
            + '<p><b>猿聲天上哀</b>　北魏 酈道元《水經．江水注》：「巴東三峽巫峽長，猿鳴三聲淚沾裳。」<br>李白〈早發白帝城〉：「朝辭白帝彩雲間，千里江陵一日還。兩岸猿聲啼不住，輕舟已過萬重山。」</p>',
          noteSrc: '老師自製 PPT〈L7 樂府詩選-長干行 RAY〉第四段 slide75、76、78，照錄' }],
    /* 12/8：筆法統整圖（老師 12/8 定）：六段排成時間軸，上方分過去／想像遠方／眼前／未來。出處：課檔修辭、補充講義 L7 文本透視鏡、老師 PPT 問題與討論1（寓情於景） */
    /* 12/9 老師：「接著做代詞性助詞，要有說明、範例以及挑戰題目 10 題」（12/8 定：拉出來特別講，放第六段「相迎不道遠」之後）。
       說明照課檔 A卷第 6 題題幹（單向＝一方對他方；互相＝雙方）；例句照補充講義 P.81「一字多音」與 PPT slide99～101；
       挑戰題：PPT slide95 的 11 題扣掉例句用過的（實不相瞞、相煎何太急、兒童相見）剩 8 題，答案照 slide95 轉圖確認；
       另加 2 題互相：相看兩不厭（課檔 A卷第 6 題 D）、道不同不相為謀（PPT 自我評量 slide152） */
    5: [{ type: 'page', name: '代詞性助詞「相」（一）：觀念',
          body: '<div style="font-size:.62em"><p style="margin:0 0 .4em">「相」讀<b>ㄒㄧㄤ</b>時，先看動作的方向：</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:.6em"><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-nt);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.5em .7em"><div style="font-weight:700;color:var(--rk-pi-nt)">雙向</div><div style="font-size:1.5em;font-weight:700;margin:.1em 0">互相</div><div>雙方彼此對對方做</div><div style="margin-top:.3em;color:var(--rk-mute)">例：守望「相」助</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-zhu);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.5em .7em"><div style="font-weight:700;color:var(--rk-zhu)">單向（代詞性助詞）</div><div style="font-size:1.5em;font-weight:700;margin:.1em 0">你、我、他</div><div>一方對另一方做</div><div style="margin-top:.3em;color:var(--rk-mute)">例：「相」迎不道遠</div></div></div><p style="margin:.6em 0 .2em"><b>判斷兩步</b></p><p style="margin:0">① 是兩邊都在做，還是只有一邊對另一邊做？<br>② 單向的話，把「相」換成你、我、他，放到動作後面讀讀看，讀得通的就是。</p><p style="margin:.6em 0 0;font-size:.85em;color:var(--rk-mute)">小提醒：讀ㄒㄧㄤˋ的不是這一類：「相」夫教子（輔佐）、長「相」、福「相」（容貌、外形）、人不可貌「相」（察看、判斷）。</p></div>',
          noteSrc: '課檔 A卷第 6 題題幹（單向＝一方對他方；互相＝雙方）、老師 PPT slide102（讀ㄒㄧㄤˋ）' },
        { type: 'page', name: '代詞性助詞「相」（二）：例句',
          body: '<div style="font-size:.62em"><table><tr><th>意思</th><th>例句</th><th>換換看</th></tr><tr><td style="white-space:nowrap;font-weight:700">你</td><td>「相」迎不道遠，直至長風沙</td><td>迎接「你」</td></tr><tr><td style="white-space:nowrap;font-weight:700">你</td><td>實不「相」瞞</td><td>不瞞「你」</td></tr><tr><td style="white-space:nowrap;font-weight:700">我</td><td>本是同根生，「相」煎何太急<br><small>曹植〈七步詩〉</small></td><td>煎熬「我」</td></tr><tr><td style="white-space:nowrap;font-weight:700">我</td><td>兒童「相」見不「相」識，笑問客從何處來<br><small>賀知章〈回鄉偶書〉</small></td><td>看見「我」、不認識「我」</td></tr><tr><td style="white-space:nowrap;font-weight:700">互相</td><td>守望「相」助、兩地「相」思<br>好鳥「相」鳴，嚶嚶成韻<small>（吳均〈與宋元思書〉）</small></td><td>彼此</td></tr></table><p style="margin:.3em 0 0;font-size:.8em;color:var(--rk-mute)">例句出自補充講義 P.81「一字多音」與老師 PPT。</p></div>',
          noteSrc: '補充講義 P.81 一字多音、老師 PPT slide99～101' },
        { type: 'pick', name: '代詞性助詞「相」（三）：挑戰 10 題', ask: '這個「相」是指誰？還是互相？', kinds: ['你', '我', '他', '互相'],
          hint: '再想想：是兩邊互相做，還是一方對另一方？單向就把「相」換成你、我、他讀讀看。',
          qs: [
            { t: '學生寫信給老師：「學生有事<em class="hx">相</em>煩，敬請回覆。」', a: '你', why: '單向：學生有事麻煩「你」（收信的老師）' },
            { t: '白居易聽見江上有人彈琵琶：「尋聲暗問彈者誰？琵琶聲停欲語遲。移船<em class="hx">相</em>近邀<em class="hx">相</em>見，添酒回燈重開宴。」（〈琵琶行〉）', a: '他', why: '單向：把船移近「她」（彈琵琶的人），邀「她」出來見面' },
            { t: '李白獨坐山中：「眾鳥高飛盡，孤雲獨去閒。<em class="hx">相</em>看兩不厭，只有敬亭山。」（〈獨坐敬亭山〉）', a: '互相', why: '雙向：詩人看山、山也看詩人，彼此看不厭' },
            { t: '我在巷口被搶，一位路人見狀拔刀<em class="hx">相</em>助，我才保住了錢包。', a: '我', why: '單向：拔刀幫助「我」' },
            { t: '我對救命恩人說：「我素不<em class="hx">相</em>識，您卻冒險救我，這份恩情我會永遠記得。」', a: '你', why: '單向：我向來不認識「您」（恩人）' },
            { t: '敵國派使者來談判，國君仍以禮<em class="hx">相</em>待。', a: '他', why: '單向：用禮貌對待「他」（使者）' },
            { t: '孔子說：「道不同，不<em class="hx">相</em>為謀。」（《論語．衛靈公》）', a: '互相', why: '雙向：彼此志向不同，就無法一起商量共事' },
            { t: '阿明這次段考進步了五十名，同學都對他刮目<em class="hx">相</em>看。', a: '他', why: '單向：擦亮眼睛看「他」（阿明）' },
            { t: '弟弟取笑哥哥，哥哥不甘示弱，立刻反唇<em class="hx">相</em>譏。', a: '他', why: '單向：哥哥回嘴譏諷「他」（弟弟）' },
            { t: '書生救了落難的小姐，小姐為了報恩，決定以身<em class="hx">相</em>許。', a: '他', why: '單向：把自己許配給「他」（書生）' }],
          tip: '答案：1.有事相煩＝你（老師） / 2.移船相近邀相見＝他（彈琵琶的人） / 3.相看兩不厭＝互相 / 4.拔刀相助＝我 / 5.素不相識＝你（恩人） / 6.以禮相待＝他（使者） / 7.不相為謀＝互相 / 8.刮目相看＝他（阿明） / 9.反唇相譏＝他（弟弟） / 10.以身相許＝他（書生）',
          noteSrc: '單向 8 題的答案照老師 PPT slide95（轉圖確認）；互相 2 題：課檔 A卷第 6 題 (D)、PPT 自我評量 slide152。12/11 老師：「單句我怎麼判斷」→ 每題加情境（琵琶行、獨坐敬亭山、論語照原文；其餘情境句自擬，答案不變）' },
        { type: 'rhetQuiz', box: '修辭說明：示現', name: '示現', sub: '課文', kinds: ['追述', '預言', '懸想'], from: 'lesson', pick: 12,
          note: '「十六君遠行」四句歷來有兩種說法：黃慶萱《修辭學》以「想像」為準，判為懸想示現；黃麗貞《實用修辭學》以時間為準（過去＝追述、未來＝預言、現在＝懸想），判為追述示現。本課標「示現（懸想）」。',
          noteSrc: '本課課檔各句修辭標的示現類型；兩說依老師自製 PPT〈L7 樂府詩選-長干行 RAY〉第四段（slide70～72）。12/8 老師要從第一段移到第六段' },
        { type: 'page', name: '筆法統整：時間軸',
          body: '<div style="overflow-x:auto;-webkit-overflow-scrolling:touch"><div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:.4em;min-width:36em;font-size:.64em"><div style="grid-column:1/4;text-align:center;font-weight:700;padding:.2em 0;color:var(--rk-pi-nt);border-bottom:.2em solid var(--rk-pi-nt)">過去</div><div style="grid-column:4/5;text-align:center;font-weight:700;padding:.2em 0;color:var(--rk-pi-yi);border-bottom:.2em solid var(--rk-pi-yi)">想像遠方</div><div style="grid-column:5/6;text-align:center;font-weight:700;padding:.2em 0;color:var(--rk-pi-zy);border-bottom:.2em solid var(--rk-pi-zy)">眼前</div><div style="grid-column:6/7;text-align:center;font-weight:700;padding:.2em 0;color:var(--rk-pi-rh);border-bottom:.2em solid var(--rk-pi-rh)">未來</div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-nt);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.4em .35em;text-align:center"><div style="font-weight:700;color:var(--rk-pi-nt)">第一段</div><div style="font-weight:700;margin:.2em 0">覆額（兒時）</div><div>兩小無猜</div><div style="margin-top:.35em;font-weight:700;color:var(--rk-zhu)">追述示現</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-nt);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.4em .35em;text-align:center"><div style="font-weight:700;color:var(--rk-pi-nt)">第二段</div><div style="font-weight:700;margin:.2em 0">十四（初嫁）</div><div>羞顏未嘗開</div><div style="margin-top:.35em;font-weight:700;color:var(--rk-zhu)">追述示現</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-nt);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.4em .35em;text-align:center"><div style="font-weight:700;color:var(--rk-pi-nt)">第三段</div><div style="font-weight:700;margin:.2em 0">十五（情深）</div><div>願同塵與灰</div><div style="margin-top:.35em;font-weight:700;color:var(--rk-zhu)">追述示現</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-yi);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.4em .35em;text-align:center"><div style="font-weight:700;color:var(--rk-pi-yi)">第四段</div><div style="font-weight:700;margin:.2em 0">十六（遠行）</div><div>懸想三峽險途</div><div style="margin-top:.35em;font-weight:700;color:var(--rk-zhu)">懸想示現</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-zy);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.4em .35em;text-align:center"><div style="font-weight:700;color:var(--rk-pi-zy)">第五段</div><div style="font-weight:700;margin:.2em 0">現在（八月秋）</div><div>苔深、葉落、蝶雙飛</div><div style="margin-top:.35em;font-weight:700;color:var(--rk-zhu)">寓情於景</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-rh);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.4em .35em;text-align:center"><div style="font-weight:700;color:var(--rk-pi-rh)">第六段</div><div style="font-weight:700;margin:.2em 0">未來（盼歸）</div><div>相迎至長風沙</div><div style="margin-top:.35em;font-weight:700;color:var(--rk-zhu)">預言示現</div></div></div></div><p style="font-size:.75em;color:var(--rk-mute);margin:.6em 0 0">第四段另有一說判為追述示現（見「示現・課文」的說明）。</p>',
          noteSrc: '課檔修辭、補充講義 L7 文本透視鏡、老師 PPT 問題與討論1（寓情於景）；12/8 老師定' },
    /* 12/8 課後統整三頁（老師 12/8 要）：每段事物／手法／情感；三張段落卡 grid auto-fit */
    { type: 'page', name: '課後統整（一）：第一～三段',
          body: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(10.8em,1fr));gap:.5em;font-size:.66em"><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-nt);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.6em .7em"><div style="font-weight:700;color:var(--rk-pi-nt);font-size:1.05em">第一段</div><div style="font-weight:700;margin:.15em 0 .4em">兒時歡樂</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-nt);border:1px solid var(--rk-pi-nt);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">事物</span>折花、竹馬、青梅</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-nt);border:1px solid var(--rk-pi-nt);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">手法</span>追述示現；另有一說：互文、白描</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-nt);border:1px solid var(--rk-pi-nt);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">情感</span>青梅竹馬、兩小無猜的純真情感</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-nt);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.6em .7em"><div style="font-weight:700;color:var(--rk-pi-nt);font-size:1.05em">第二段</div><div style="font-weight:700;margin:.15em 0 .4em">初嫁羞態</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-nt);border:1px solid var(--rk-pi-nt);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">事物</span>低頭、暗壁</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-nt);border:1px solid var(--rk-pi-nt);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">手法</span>追述示現；誇飾（千喚不一回）</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-nt);border:1px solid var(--rk-pi-nt);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">情感</span>新婚的含蓄、嬌羞，對愛情的矜持</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-nt);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.6em .7em"><div style="font-weight:700;color:var(--rk-pi-nt);font-size:1.05em">第三段</div><div style="font-weight:700;margin:.15em 0 .4em">情意堅貞</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-nt);border:1px solid var(--rk-pi-nt);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">事物</span>塵與灰、抱柱信、望夫臺</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-nt);border:1px solid var(--rk-pi-nt);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">手法</span>追述示現；用典（抱柱信）；激問（豈上望夫臺）</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-nt);border:1px solid var(--rk-pi-nt);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">情感</span>但願同生共死；伏筆反襯後文的獨守</div></div></div>',
          noteSrc: '課檔段旨與修辭、補充講義 L7 文本透視鏡、老師 PPT（寓情於景）、老師 12/8 定的另有一說與誇飾移情；12/8 老師要課後統整表' },
    { type: 'page', name: '課後統整（二）：第四～六段',
          body: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(10.8em,1fr));gap:.5em;font-size:.66em"><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-yi);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.6em .7em"><div style="font-weight:700;color:var(--rk-pi-yi);font-size:1.05em">第四段</div><div style="font-weight:700;margin:.15em 0 .4em">離別憂苦</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-yi);border:1px solid var(--rk-pi-yi);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">事物</span>瞿塘、灩澦堆、猿聲</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-yi);border:1px solid var(--rk-pi-yi);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">手法</span>懸想示現；誇飾（天上）；移情（哀）</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-yi);border:1px solid var(--rk-pi-yi);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">情感</span>惦念遠行的丈夫，為險途擔驚受怕</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-zy);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.6em .7em"><div style="font-weight:700;color:var(--rk-pi-zy);font-size:1.05em">第五段</div><div style="font-weight:700;margin:.15em 0 .4em">別後相思</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-zy);border:1px solid var(--rk-pi-zy);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">事物</span>足跡、綠苔、落葉、秋風、雙飛蝴蝶</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-zy);border:1px solid var(--rk-pi-zy);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">手法</span>寓情於景；頂真；雙關（苔深不能掃）；映襯（蝴蝶雙飛）；借代（紅顏）</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-zy);border:1px solid var(--rk-pi-zy);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">情感</span>以苔深葉落、蝴蝶雙飛，暗示內心的傷悲</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-rh);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.6em .7em"><div style="font-weight:700;color:var(--rk-pi-rh);font-size:1.05em">第六段</div><div style="font-weight:700;margin:.15em 0 .4em">企盼團聚</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-rh);border:1px solid var(--rk-pi-rh);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">事物</span>書信、長風沙</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-rh);border:1px solid var(--rk-pi-rh);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">手法</span>預言示現；誇飾（相迎不道遠，直至長風沙）</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-rh);border:1px solid var(--rk-pi-rh);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">情感</span>盼君早歸的殷切，積極熱切</div></div></div>',
          noteSrc: '課檔段旨與修辭、補充講義 L7 文本透視鏡、老師 PPT（寓情於景）、老師 12/8 定的另有一說與誇飾移情；12/8 老師要課後統整表' },
    { type: 'page', name: '課後統整（三）：第五段藉具體事物寫相思',
          body: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(10.8em,1fr));gap:.5em;font-size:.66em"><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-zy);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.6em .7em"><div style="font-weight:700;color:var(--rk-pi-zy);font-size:1.05em">「門前遲行跡，一一生綠苔」</div><div style="margin-bottom:.4em"></div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-zy);border:1px solid var(--rk-pi-zy);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">事物</span>足跡、綠苔</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-zy);border:1px solid var(--rk-pi-zy);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">手法與情感</span>足跡長滿厚苔，點出丈夫離去已久；「一一」表空間蔓延＋時間累積，象徵相思日日堆疊</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-zy);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.6em .7em"><div style="font-weight:700;color:var(--rk-pi-zy);font-size:1.05em">「苔深不能掃，落葉秋風早」</div><div style="margin-bottom:.4em"></div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-zy);border:1px solid var(--rk-pi-zy);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">事物</span>深苔、落葉、秋風</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-zy);border:1px solid var(--rk-pi-zy);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">手法與情感</span>寓情於景；「不能掃」雙關相思難除，「秋風早」顯盼歸心切</div></div><div style="border:1px solid var(--rk-line);border-top:.3em solid var(--rk-pi-zy);border-radius:var(--rk-r-s);background:var(--rk-card);padding:.6em .7em"><div style="font-weight:700;color:var(--rk-pi-zy);font-size:1.05em">「八月蝴蝶黃，雙飛西園草」</div><div style="margin-bottom:.4em"></div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-zy);border:1px solid var(--rk-pi-zy);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">事物</span>雙飛蝴蝶、西園草</div><div style="margin-top:.35em;line-height:1.5"><span style="display:inline-block;font-size:.85em;font-weight:700;color:var(--rk-pi-zy);border:1px solid var(--rk-pi-zy);border-radius:var(--rk-r-s);padding:0 .4em;margin-right:.4em">手法與情感</span>以蝴蝶雙飛與自身孤獨作鮮明對照，烘托傷感</div></div></div>',
          noteSrc: '老師 PPT 問題與討論1 的 Gemini 精簡改寫（老師 12/8 貼、要做成課後統整）' },
    /* 12/8 老師要：補充講義 P.81 形音義（形近字、一字多音、一詞多義）。執行時讀課檔 handoutV2，不另抄；頁碼已對 hl_L07.pdf 第 5 頁 */
    { type: 'hv2', name: '補充講義 P.81 形音義比較', page: 'P.81', titles: ['一、形近字', '二、一字多音', '三、一詞多義'] },
    /* 12/8 老師要：Gemini 長江水路互動改成平板橫屏版（hj/cj.html），放畫卷最後。海拔、水位都改成有出處的數字；照片只用可授權的（出處在頁內「資料來源」） */
    { type: 'frame', name: '長江水路互動：一葉扁舟下三巴', src: 'cj.html',
      desc: '跟著商人的船從三巴順流而下：瞿塘峽、灩澦堆、巫峽、西陵峽，出南津關到長風沙、長干里。可切換枯水期／五月洪水期，看灩澦堆露出或淹沒；每站有詩句、課本注釋、地理資料與實景照片。',
      noteSrc: '課本注釋與語譯；三峽長度、灩澦堆尺寸與炸除日期、各站水位（寸灘、宜昌、漢口、南京）都查證有出處；照片為 Wikimedia Commons 公有領域或 CC 授權' }]
  }
};

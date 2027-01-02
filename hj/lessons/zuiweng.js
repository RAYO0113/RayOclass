/* 課文畫卷設定：〈醉翁亭記〉。引擎＝hj/index.html；開法 hj/index.html?l=zuiweng。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/22.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '醉翁亭記',
  file: '22',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '北宋', name: '歐陽脩' },
  leadArt: {},
  pans: [
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'zuiweng/s01' },   /* 環滁皆山，西南諸峰 */
        { from: 1, img: 'zuiweng/s02' },   /* 瑯琊山，蔚然深秀 */
        { from: 2, img: 'zuiweng/s03' },   /* 兩峰之間，讓泉瀉出 */
        { from: 3, img: 'zuiweng/s04' },   /* 峰回路轉，醉翁亭翼然 */
        { from: 5, img: 'zuiweng/s05' }   /* 太守與客飲於亭中 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'zuiweng/s06' },   /* 日出林霏開，雲歸巖穴暝 */
        { from: 1, img: 'zuiweng/s07' }   /* 四時之景 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'zuiweng/s08' },   /* 負者歌於塗，滁人遊山 */
        { from: 2, img: 'zuiweng/s09' },   /* 臨谿而漁，太守宴 */
        { from: 4, img: 'zuiweng/s10' },   /* 射者中，弈者勝，眾賓懽 */
        { from: 6, img: 'zuiweng/s11' }   /* 太守醉 */
      ] },
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'zuiweng/s12' },   /* 夕陽在山，太守歸 */
        { from: 1, img: 'zuiweng/s13' },   /* 樹林陰翳，禽鳥樂 */
        { from: 4, img: 'zuiweng/s14' }   /* 醉能同其樂，醒能述以文 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語名稱：課文用語與課本「自我評量」2；蔚然成風、風雨如晦、扶老攜幼、絡繹不絕、與民同樂為 Claude 依課文字詞或教師用書用語補；解釋與字音：教育部《重編國語辭典修訂本》；開頭幾十字改成五個字（朱熹）、釀泉／讓泉、天下第一亭、知州、四十歲、投壺、陰翳二說、其樂二說、名與字：教師用書補充；暝／瞑、弈／奕：教師用書形音義辨析；「華」「英」代替花：教師用書引《詩經．桃夭》，「落英」見〈桃花源記〉；〈蘭亭集序〉「雖無絲竹管弦之盛」為 Claude 的前後課連結',
  zy: {
    '0-0': [['環滁皆山也', '原稿開頭寫「滁州四面有山」，一共幾十個字。歐陽脩一改再改，最後只留下這五個字。', '補充']],
    '0-1': [['蔚然', '蔚然成風　事情發展成為一股風氣。', '成語']],
    '0-2': [['讓泉', '有的版本寫「釀泉」。蘇軾寫的碑文和泉水邊的碑刻都作「讓泉」。', '補充']],
    '0-3': [['峰回路轉', '峰迴路轉　山路隨著山峰彎來彎去。後來比喻事情有了轉機。', '成語'], ['醉翁亭', '因為這篇文章而出名，被稱為「天下第一亭」，是中國四大名亭之首。', '補充']],
    '0-4': [['太守', '漢代的官名。宋代正式的名稱是「知州」，習慣上還是用舊名，像現在的市長。', '補充']],
    '0-5': [['醉翁', '他寫這篇時才四十歲。自己寫詩說「四十未為老，醉翁偶題篇」：叫「翁」是跟自己開玩笑。', '補充']],
    '0-6': [['醉翁之意不在酒', '醉翁之意不在酒　本來指沉醉在山水裡，後來比喻別有用心。', '成語']],
    '1-0': [['暝', '「暝」是日字旁：天色昏暗。「瞑」是目字旁：閉上眼睛，例如「死不瞑目」。', '補充'], ['晦明', '風雨如晦　風雨交加，天色昏暗得像黑夜。比喻環境險惡，也不改變操守。', '成語']],
    '1-1': [['野芳', '古文常用別的字代替「花」：「灼ㄓㄨㄛˊ灼其華」的「華」，還有「落英」的「英」。', '補充'], ['水落而石出', '水落石出　冬天水位下降，石頭露出來。後來比喻真相大白。', '成語']],
    '2-1': [['傴僂提攜', '扶老攜幼　攙ㄔㄢ扶老人，帶領小孩。形容民眾成群結隊出來。', '成語'], ['往來而不絕', '絡ㄌㄨㄛˋ繹ㄧˋ不絕　接連不斷。', '成語']],
    '2-4': [['非絲非竹', '〈蘭亭集序〉也說「雖無絲竹管弦之盛」：沒有音樂，一樣快樂。', '補充']],
    '2-5': [['射者', '「投壺」的玩法：輪流把箭投進壺裡，投進的人請沒投進的人喝罰酒。', '補充'], ['弈者', '「弈」下面是「廾ㄍㄨㄥˇ」：下棋。「奕」下面是「大」：「神采奕奕」。', '補充'], ['觥籌交錯', '觥籌交錯　酒杯和酒籌交錯在一起。形容大家喝酒喝得很盡興。', '成語']],
    '3-1': [['陰翳', '另有一說：「陰翳」是「陰暗」。課本用「遮蔽」，和下一句「鳴聲上下」一樣有動作。', '補充']],
    '3-3': [['太守之樂其樂', '「其樂」有兩種說法：滁州百姓的快樂，或太守自己的樂趣。課本用第一種，比較合「與民同樂」。', '補充']],
    '3-4': [['同其樂', '與民同樂　和人民一同享樂。', '成語']],
    '3-5': [['歐陽脩', '名「脩」，字「永叔」：「脩」和「永」都有「長」的意思。', '補充']]
  },
  /* 講義空格：{編號|答案}，編號＝講義上印的圈號 */
  hbSrc: '老師「114重補修講義 L2 醉翁亭記」四段的填空表（T/醉翁亭記/ray_講義.txt）。原題大多是選代號，這裡直接寫字；講義檔沒有印答案，答案由 Claude 依課文填。每段的編號照講義，各段重新起算。頁碼：同一個檔在不同電腦排出來的頁數不一樣，先不標',
  hb: {
    0: ['空拍機的視角：全景{1|環滁皆山}→鎖定區域{2|西南諸峰}→縮小範圍{3|瑯琊山}→再縮小範圍{4|讓泉}→聚焦主角「醉翁亭」'],
    1: ['朝景：日出而{1|林霏開}，光線{2|變亮}',
        '暮景：{3|雲歸}而巖穴暝，光線{4|變暗}',
        '春、夏：{5|野芳發而幽香}→{6|佳木秀而繁陰}',
        '秋、冬：{7|風霜高潔}→{8|水落而石出}'],
    2: ['遊山之樂：{1|負者歌於塗，行者休於樹}→{2|前者呼，後者應}→{3|傴僂提攜，往來而不絕}',
        '宴遊之樂：{4|臨谿而漁，谿深而魚肥}→{5|釀泉為酒，泉香而酒洌}→{6|山肴野蔌，雜然而前陳}→{7|射者中，弈者勝}→{8|觥籌交錯，起坐而諠譁}'],
    3: ['禽鳥知{1|山林之樂}，而不知{2|人之樂}',
        '人知{3|從太守遊而樂}，而不知{4|太守之樂其樂}也',
        '太守之樂：醉能同其樂，醒能述以文者']
  },
  extras: {
    0: [
      { type: 'page', name: '鏡頭愈推愈近',
        body: '<style>#sheet .zwt label{display:inline-block;padding:.12em .55em;margin:0 .28em .2em 0;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);font-weight:700;cursor:pointer} #sheet .zwt input{position:absolute;opacity:0;pointer-events:none} #sheet .zwt svg{width:100%;max-height:43vh;font-family:inherit;display:block} #sheet .zwt .cam{transform:translate(0,0) scale(1);transition:transform 1.4s cubic-bezier(.45,0,.2,1)} #sheet .zwt .pv,#sheet .zwt .rd,#sheet .zwt .wt{opacity:0;transition:opacity .5s .7s} #sheet .zwt .cam *{vector-effect:non-scaling-stroke} #sheet .zwt .rd,#sheet .zwt .wt *{vector-effect:none} #sheet .zwt p{margin:.2em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none} #sheet .zwt .c0{display:block} #sheet .zwt input:checked~.c0{display:none} #zw2:checked~svg .cam{transform:translate(167.5px,-272.5px) scale(1.75)}#zw3:checked~svg .cam{transform:translate(109.9px,-472.1px) scale(2.35)}#zw4:checked~svg .cam{transform:translate(-450.4px,-1278.4px) scale(4.4)}#zw5:checked~svg .cam{transform:translate(-1222px,-2166px) scale(7)} #zw4:checked~svg .wt,#zw5:checked~svg .wt,#zw5:checked~svg .rd,#zw5:checked~svg .pv{opacity:1!important} #zw1:checked~.c1,#zw2:checked~.c2,#zw3:checked~.c3,#zw4:checked~.c4,#zw5:checked~.c5{display:block!important} #zw1:checked~label[for=zw1],#zw2:checked~label[for=zw2],#zw3:checked~label[for=zw3],#zw4:checked~label[for=zw4],#zw5:checked~label[for=zw5]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)}</style><div class="zwt"><input type="radio" name="zw" id="zw1"><input type="radio" name="zw" id="zw2"><input type="radio" name="zw" id="zw3"><input type="radio" name="zw" id="zw4"><input type="radio" name="zw" id="zw5"><label for="zw1">群山</label><label for="zw2">西南諸峰</label><label for="zw3">瑯琊山</label><label for="zw4">讓泉</label><label for="zw5">醉翁亭</label><svg viewBox="0 0 1000 400" role="img" aria-label="從滁州四周的群山，一步一步推近到醉翁亭"><defs><linearGradient id="zwf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--rk-yi)" stop-opacity=".5"/><stop offset="1" stop-color="var(--rk-yi)" stop-opacity=".06"/></linearGradient><linearGradient id="zwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--rk-yi)" stop-opacity=".85"/><stop offset="1" stop-color="var(--rk-yi)" stop-opacity=".2"/></linearGradient><clipPath id="zwc"><rect width="1000" height="400" rx="12"/></clipPath></defs><g clip-path="url(#zwc)"><rect width="1000" height="400" fill="var(--rk-pi-yi)" fill-opacity=".1"/><g class="cam" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M220.0 95.0 C244.0 83.4 264.0 75.3 276.0 52.1 C284.8 34.7 306.4 31.8 316.0 53.2 C328.8 76.4 356.0 81.1 380.0 95.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M220.0 95.0 C244.0 83.4 264.0 75.3 276.0 52.1 C284.8 34.7 306.4 31.8 316.0 53.2 C328.8 76.4 356.0 81.1 380.0 95.0 Z" fill="url(#zwf)" stroke="none"/><path d="M220.0 95.0 C244.0 83.4 264.0 75.3 276.0 52.1 C284.8 34.7 306.4 31.8 316.0 53.2 C328.8 76.4 356.0 81.1 380.0 95.0" fill="none"/><path d="M345.0 75.0 C370.5 63.0 391.8 54.6 404.5 30.6 C413.9 12.6 436.8 9.6 447.0 31.8 C460.6 55.8 489.5 60.6 515.0 75.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M345.0 75.0 C370.5 63.0 391.8 54.6 404.5 30.6 C413.9 12.6 436.8 9.6 447.0 31.8 C460.6 55.8 489.5 60.6 515.0 75.0 Z" fill="url(#zwf)" stroke="none"/><path d="M345.0 75.0 C370.5 63.0 391.8 54.6 404.5 30.6 C413.9 12.6 436.8 9.6 447.0 31.8 C460.6 55.8 489.5 60.6 515.0 75.0" fill="none"/><path d="M470.0 70.0 C497.0 58.8 519.5 51.0 533.0 28.6 C542.9 11.8 567.2 9.0 578.0 29.7 C592.4 52.1 623.0 56.6 650.0 70.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M470.0 70.0 C497.0 58.8 519.5 51.0 533.0 28.6 C542.9 11.8 567.2 9.0 578.0 29.7 C592.4 52.1 623.0 56.6 650.0 70.0 Z" fill="url(#zwf)" stroke="none"/><path d="M470.0 70.0 C497.0 58.8 519.5 51.0 533.0 28.6 C542.9 11.8 567.2 9.0 578.0 29.7 C592.4 52.1 623.0 56.6 650.0 70.0" fill="none"/><path d="M605.0 78.0 C630.5 65.6 651.8 56.9 664.5 32.1 C673.9 13.5 696.8 10.4 707.0 33.4 C720.6 58.2 749.5 63.1 775.0 78.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M605.0 78.0 C630.5 65.6 651.8 56.9 664.5 32.1 C673.9 13.5 696.8 10.4 707.0 33.4 C720.6 58.2 749.5 63.1 775.0 78.0 Z" fill="url(#zwf)" stroke="none"/><path d="M605.0 78.0 C630.5 65.6 651.8 56.9 664.5 32.1 C673.9 13.5 696.8 10.4 707.0 33.4 C720.6 58.2 749.5 63.1 775.0 78.0" fill="none"/><path d="M730.0 110.0 C754.0 98.0 774.0 89.6 786.0 65.6 C794.8 47.6 816.4 44.6 826.0 66.8 C838.8 90.8 866.0 95.6 890.0 110.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M730.0 110.0 C754.0 98.0 774.0 89.6 786.0 65.6 C794.8 47.6 816.4 44.6 826.0 66.8 C838.8 90.8 866.0 95.6 890.0 110.0 Z" fill="url(#zwf)" stroke="none"/><path d="M730.0 110.0 C754.0 98.0 774.0 89.6 786.0 65.6 C794.8 47.6 816.4 44.6 826.0 66.8 C838.8 90.8 866.0 95.6 890.0 110.0" fill="none"/><path d="M830.0 175.0 C852.5 162.6 871.2 153.9 882.5 129.1 C890.8 110.5 911.0 107.4 920.0 130.4 C932.0 155.2 957.5 160.1 980.0 175.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M830.0 175.0 C852.5 162.6 871.2 153.9 882.5 129.1 C890.8 110.5 911.0 107.4 920.0 130.4 C932.0 155.2 957.5 160.1 980.0 175.0 Z" fill="url(#zwf)" stroke="none"/><path d="M830.0 175.0 C852.5 162.6 871.2 153.9 882.5 129.1 C890.8 110.5 911.0 107.4 920.0 130.4 C932.0 155.2 957.5 160.1 980.0 175.0" fill="none"/><path d="M855.0 265.0 C876.0 253.0 893.5 244.6 904.0 220.6 C911.7 202.6 930.6 199.6 939.0 221.8 C950.2 245.8 974.0 250.6 995.0 265.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M855.0 265.0 C876.0 253.0 893.5 244.6 904.0 220.6 C911.7 202.6 930.6 199.6 939.0 221.8 C950.2 245.8 974.0 250.6 995.0 265.0 Z" fill="url(#zwf)" stroke="none"/><path d="M855.0 265.0 C876.0 253.0 893.5 244.6 904.0 220.6 C911.7 202.6 930.6 199.6 939.0 221.8 C950.2 245.8 974.0 250.6 995.0 265.0" fill="none"/><path d="M775.0 340.0 C800.5 328.0 821.8 319.6 834.5 295.6 C843.9 277.6 866.8 274.6 877.0 296.8 C890.6 320.8 919.5 325.6 945.0 340.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M775.0 340.0 C800.5 328.0 821.8 319.6 834.5 295.6 C843.9 277.6 866.8 274.6 877.0 296.8 C890.6 320.8 919.5 325.6 945.0 340.0 Z" fill="url(#zwf)" stroke="none"/><path d="M775.0 340.0 C800.5 328.0 821.8 319.6 834.5 295.6 C843.9 277.6 866.8 274.6 877.0 296.8 C890.6 320.8 919.5 325.6 945.0 340.0" fill="none"/><path d="M650.0 372.0 C677.0 360.4 699.5 352.3 713.0 329.1 C722.9 311.7 747.2 308.8 758.0 330.2 C772.4 353.4 803.0 358.1 830.0 372.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M650.0 372.0 C677.0 360.4 699.5 352.3 713.0 329.1 C722.9 311.7 747.2 308.8 758.0 330.2 C772.4 353.4 803.0 358.1 830.0 372.0 Z" fill="url(#zwf)" stroke="none"/><path d="M650.0 372.0 C677.0 360.4 699.5 352.3 713.0 329.1 C722.9 311.7 747.2 308.8 758.0 330.2 C772.4 353.4 803.0 358.1 830.0 372.0" fill="none"/><path d="M525.0 382.0 C550.5 371.6 571.8 364.3 584.5 343.5 C593.9 327.9 616.8 325.3 627.0 344.6 C640.6 365.4 669.5 369.5 695.0 382.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M525.0 382.0 C550.5 371.6 571.8 364.3 584.5 343.5 C593.9 327.9 616.8 325.3 627.0 344.6 C640.6 365.4 669.5 369.5 695.0 382.0 Z" fill="url(#zwf)" stroke="none"/><path d="M525.0 382.0 C550.5 371.6 571.8 364.3 584.5 343.5 C593.9 327.9 616.8 325.3 627.0 344.6 C640.6 365.4 669.5 369.5 695.0 382.0" fill="none"/><path d="M400.0 384.0 C424.0 374.0 444.0 367.0 456.0 347.0 C464.8 332.0 486.4 329.5 496.0 348.0 C508.8 368.0 536.0 372.0 560.0 384.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M400.0 384.0 C424.0 374.0 444.0 367.0 456.0 347.0 C464.8 332.0 486.4 329.5 496.0 348.0 C508.8 368.0 536.0 372.0 560.0 384.0 Z" fill="url(#zwf)" stroke="none"/><path d="M400.0 384.0 C424.0 374.0 444.0 367.0 456.0 347.0 C464.8 332.0 486.4 329.5 496.0 348.0 C508.8 368.0 536.0 372.0 560.0 384.0" fill="none"/><path d="M7.0 215.0 C27.4 197.4 44.4 185.1 54.6 149.9 C62.1 123.5 80.4 119.1 88.6 151.6 C99.5 186.8 122.6 193.9 143.0 215.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M7.0 215.0 C27.4 197.4 44.4 185.1 54.6 149.9 C62.1 123.5 80.4 119.1 88.6 151.6 C99.5 186.8 122.6 193.9 143.0 215.0 Z" fill="url(#zwf)" stroke="none"/><path d="M7.0 215.0 C27.4 197.4 44.4 185.1 54.6 149.9 C62.1 123.5 80.4 119.1 88.6 151.6 C99.5 186.8 122.6 193.9 143.0 215.0" fill="none"/><path d="M93.0 190.0 C114.6 170.8 132.6 157.4 143.4 119.0 C151.3 90.2 170.8 85.4 179.4 120.9 C190.9 159.3 215.4 167.0 237.0 190.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M93.0 190.0 C114.6 170.8 132.6 157.4 143.4 119.0 C151.3 90.2 170.8 85.4 179.4 120.9 C190.9 159.3 215.4 167.0 237.0 190.0 Z" fill="url(#zwf)" stroke="none"/><path d="M93.0 190.0 C114.6 170.8 132.6 157.4 143.4 119.0 C151.3 90.2 170.8 85.4 179.4 120.9 C190.9 159.3 215.4 167.0 237.0 190.0" fill="none"/><path d="M-6.0 330.0 C13.8 311.6 30.3 298.7 40.2 261.9 C47.5 234.3 65.3 229.7 73.2 263.8 C83.8 300.6 106.2 307.9 126.0 330.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M-6.0 330.0 C13.8 311.6 30.3 298.7 40.2 261.9 C47.5 234.3 65.3 229.7 73.2 263.8 C83.8 300.6 106.2 307.9 126.0 330.0 Z" fill="url(#zwf)" stroke="none"/><path d="M-6.0 330.0 C13.8 311.6 30.3 298.7 40.2 261.9 C47.5 234.3 65.3 229.7 73.2 263.8 C83.8 300.6 106.2 307.9 126.0 330.0" fill="none"/><path d="M254.0 345.0 C276.8 325.4 295.8 311.7 307.2 272.5 C315.6 243.1 336.1 238.2 345.2 274.4 C357.4 313.6 383.2 321.5 406.0 345.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M254.0 345.0 C276.8 325.4 295.8 311.7 307.2 272.5 C315.6 243.1 336.1 238.2 345.2 274.4 C357.4 313.6 383.2 321.5 406.0 345.0 Z" fill="url(#zwf)" stroke="none"/><path d="M254.0 345.0 C276.8 325.4 295.8 311.7 307.2 272.5 C315.6 243.1 336.1 238.2 345.2 274.4 C357.4 313.6 383.2 321.5 406.0 345.0" fill="none"/><path d="M70.0 352.0 C98.8 320.4 122.8 298.3 137.2 235.1 C147.8 187.7 173.7 179.8 185.2 238.2 C200.6 301.4 233.2 314.1 262.0 352.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M70.0 352.0 C98.8 320.4 122.8 298.3 137.2 235.1 C147.8 187.7 173.7 179.8 185.2 238.2 C200.6 301.4 233.2 314.1 262.0 352.0 Z" fill="url(#zwg)" stroke="none"/><path d="M70.0 352.0 C98.8 320.4 122.8 298.3 137.2 235.1 C147.8 187.7 173.7 179.8 185.2 238.2 C200.6 301.4 233.2 314.1 262.0 352.0" fill="none"/><path d="M196.0 360.0 C218.8 334.8 237.8 317.2 249.2 266.8 C257.6 229.0 278.1 222.7 287.2 269.3 C299.4 319.7 325.2 329.8 348.0 360.0 Z" style="fill:rgb(var(--rk-paper))" stroke="none"/><path d="M196.0 360.0 C218.8 334.8 237.8 317.2 249.2 266.8 C257.6 229.0 278.1 222.7 287.2 269.3 C299.4 319.7 325.2 329.8 348.0 360.0 Z" fill="url(#zwf)" stroke="none"/><path d="M196.0 360.0 C218.8 334.8 237.8 317.2 249.2 266.8 C257.6 229.0 278.1 222.7 287.2 269.3 C299.4 319.7 325.2 329.8 348.0 360.0" fill="none"/><path d="M152 252 v-7"/><circle cx="152" cy="243" r="5" fill="var(--rk-pi-yi)" stroke="none"/><path d="M168 254 v-7.7"/><circle cx="168" cy="244.1" r="5.5" fill="var(--rk-pi-yi)" stroke="none"/><path d="M143 276 v-8.4"/><circle cx="143" cy="265.2" r="6" fill="var(--rk-pi-yi)" stroke="none"/><path d="M160 278 v-9.1"/><circle cx="160" cy="266.3" r="6.5" fill="var(--rk-pi-yi)" stroke="none"/><path d="M178 276 v-8.4"/><circle cx="178" cy="265.2" r="6" fill="var(--rk-pi-yi)" stroke="none"/><path d="M131 302 v-9.1"/><circle cx="131" cy="290.3" r="6.5" fill="var(--rk-pi-yi)" stroke="none"/><path d="M149 304 v-9.8"/><circle cx="149" cy="291.4" r="7" fill="var(--rk-pi-yi)" stroke="none"/><path d="M168 303 v-9.1"/><circle cx="168" cy="291.3" r="6.5" fill="var(--rk-pi-yi)" stroke="none"/><path d="M187 302 v-8.4"/><circle cx="187" cy="291.2" r="6" fill="var(--rk-pi-yi)" stroke="none"/><path d="M116 328 v-9.1"/><circle cx="116" cy="316.3" r="6.5" fill="var(--rk-pi-yi)" stroke="none"/><path d="M136 330 v-9.8"/><circle cx="136" cy="317.4" r="7" fill="var(--rk-pi-yi)" stroke="none"/><path d="M157 329 v-9.8"/><circle cx="157" cy="316.4" r="7" fill="var(--rk-pi-yi)" stroke="none"/><path d="M178 330 v-9.8"/><circle cx="178" cy="317.4" r="7" fill="var(--rk-pi-yi)" stroke="none"/><path d="M198 327 v-8.4"/><circle cx="198" cy="316.2" r="6" fill="var(--rk-pi-yi)" stroke="none"/><path d="M98 350 v-8.4"/><circle cx="98" cy="339.2" r="6" fill="var(--rk-pi-yi)" stroke="none"/><path d="M121 351 v-9.8"/><circle cx="121" cy="338.4" r="7" fill="var(--rk-pi-yi)" stroke="none"/><path d="M144 352 v-9.8"/><circle cx="144" cy="339.4" r="7" fill="var(--rk-pi-yi)" stroke="none"/><path d="M168 351 v-9.8"/><circle cx="168" cy="338.4" r="7" fill="var(--rk-pi-yi)" stroke="none"/><path d="M190 350 v-9.1"/><circle cx="190" cy="338.3" r="6.5" fill="var(--rk-pi-yi)" stroke="none"/><g class="wt" stroke="none"><path d="M230 316 C224 326 219 332 214 341 C209 350 204 357 196 366 C190 373 222 378 226 369 C223 358 226 350 229 341 C232 332 230 326 234 317 Z" fill="var(--rk-pi-zy)" fill-opacity=".8"/><path d="M230 322 C224 334 221 344 214 360 M231 330 C226 342 223 350 220 364" fill="none" style="stroke:rgb(var(--rk-paper))" stroke-width="1.1"/></g><path class="rd" d="M312 366 C296 352 282 366 274 355 C270 350 260 356 254 349.5" fill="none" stroke="var(--rk-gold)" stroke-width="4" stroke-linecap="round"/><g class="pv"><rect x="239" y="332" width="1.8" height="13" fill="var(--rk-zhu)" stroke="none"/><rect x="255.2" y="332" width="1.8" height="13" fill="var(--rk-zhu)" stroke="none"/><rect x="247.1" y="332" width="1.8" height="13" fill="var(--rk-zhu)" stroke="none"/><path d="M231 326.5 Q243 330.5 248 318 Q253 330.5 265 326.5 Q261 334 255 333.4 L241 333.4 Q235 334 231 326.5 Z" fill="var(--rk-zhu)"/><rect x="236" y="345" width="24" height="2.4" fill="currentColor" stroke="none"/></g><g stroke="none"><rect x="500" y="178" width="170" height="74" rx="8" fill="var(--rk-card)" stroke="currentColor" stroke-width="3"/><text x="585" y="230" font-size="42" font-weight="700" text-anchor="middle" fill="currentColor">滁州城</text></g></g></g></svg><p class="c0">從左到右點一點，看鏡頭怎麼移動</p><p class="c1">環滁皆山也</p><p class="c2">其西南諸峰，林壑尤美</p><p class="c3">望之蔚然而深秀者，瑯琊也</p><p class="c4">瀉出於兩峰之間者，讓泉也</p><p class="c5">有亭翼然臨於泉上者，醉翁亭也</p></div>',
        noteSrc: '由遠到近的順序：課文第一段；「剝筍法」「空拍機的視角」：課本賞析、老師重補修講義；圖為 Claude 畫的示意圖（不是真實地圖）' }
    ],
    2: [
      { type: 'page', name: '四個成語，意思變了嗎？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>成語</th><th>在課文裡</th><th>現在</th></tr><tr><th>峰回路轉</th><td class="blk" onclick="this.classList.toggle(\'on\')">山路跟著轉彎</td><td class="blk" onclick="this.classList.toggle(\'on\')">事情有轉機</td></tr><tr><th>醉翁之意不在酒</th><td class="blk" onclick="this.classList.toggle(\'on\')">為山水而醉</td><td class="blk" onclick="this.classList.toggle(\'on\')">別有用心</td></tr><tr><th>水落石出</th><td class="blk" onclick="this.classList.toggle(\'on\')">石頭露出來</td><td class="blk" onclick="this.classList.toggle(\'on\')">真相大白</td></tr><tr><th>觥籌交錯</th><td class="blk" onclick="this.classList.toggle(\'on\')">喝酒很熱鬧</td><td class="blk" onclick="this.classList.toggle(\'on\')">意思一樣</td></tr></table>',
        noteSrc: '課本「自我評量」2 與教師用書說明；「觥籌交錯」：課文注釋' }
    ],
    3: [
      { type: 'page', name: '「樂」有淺有深',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th rowspan="2">淺</th><th>山水之樂</th><td class="blk" onclick="this.classList.toggle(\'on\')">欣賞早晚和四季的風景</td></tr><tr><th>宴酣之樂</th><td class="blk" onclick="this.classList.toggle(\'on\')">喝酒、投壺、下棋</td></tr><tr><th rowspan="3">深<br>太守<br>之樂</th><th>豐足之樂</th><td class="blk" onclick="this.classList.toggle(\'on\')">百姓過得富足安樂</td></tr><tr><th>自得之樂</th><td class="blk" onclick="this.classList.toggle(\'on\')">被貶官，心裡還是自在</td></tr><tr><th>述作之樂</th><td class="blk" onclick="this.classList.toggle(\'on\')">酒醒後，用文章記下來</td></tr></table>',
        noteSrc: '課本賞析（淺層的山水之樂、宴酣之樂；深層的豐足之樂、自得之樂、述作之樂）；說明為 Claude 依課文整理' },
      { type: 'page', name: '前面寫過，後面有回應',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.4} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>第一段寫</th><th>後面哪裡回應？點開看</th></tr><tr><th>瑯琊山的風景</th><td class="blk" onclick="this.classList.toggle(\'on\')">第二段：四季的景色</td></tr><tr><th>讓泉</th><td class="blk" onclick="this.classList.toggle(\'on\')">第三段：釀泉為酒</td></tr><tr><th>飲少輒醉</th><td class="blk" onclick="this.classList.toggle(\'on\')">第三段：太守醉也</td></tr><tr><th>太守自謂也</th><td class="blk" onclick="this.classList.toggle(\'on\')">第四段：廬陵歐陽脩也</td></tr></table>',
        noteSrc: '教師用書「綜合統整」6（縮短）' }
    ]
  },
  asks: {
    0: [
      { at: 3, kind: 'open', q: '從第一句到「醉翁亭也」，鏡頭怎麼移動？',
        a: '・群山→西南諸峰→瑯琊山→讓泉→醉翁亭<br>・由遠到近，由全景到特寫<br><b>一層一層剝到主角，叫「剝筍法」。</b>',
        src: '22.js 第1段第4行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 4, kind: 'open', q: '直接說「智僊建亭，太守取名」就好，為什麼要自己問、自己答？',
        a: '・先問，讀者就會想知道答案<br>・太守是誰，這裡先不說，留到全文最後一句<br><b>引起興趣，也替結尾的「太守謂誰」鋪路。</b>',
        src: '22.js 第1段第5行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 7, kind: 'open', q: '太守為什麼叫「醉翁」？他真正醉的是什麼？',
        a: '・名字：喝一點就醉，年紀又最大<br>・真正醉的：山水的美，不是酒<br><b>快樂是從山水來的，酒只是用來表達快樂。</b>',
        src: '22.js 第1段第8行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '同一座山，早上和傍晚哪裡不一樣？',
        a: '・早上：太陽出來，霧散了，山變亮<br>・傍晚：雲霧聚攏，山洞變暗<br><b>作者只抓一個重點：光線的明和暗。</b>',
        src: '22.js 第2段第1行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 1, kind: 'open', q: '四個季節，作者各挑了什麼來寫？',
        a: '・春天：花的香氣<br>・夏天：樹的濃蔭<br>・秋天：風和霜<br>・冬天：水少了，石頭露出來<br><b>一季只挑一樣最有特色的，畫面就很清楚。</b>',
        src: '22.js 第2段第2行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    2: [
      { at: 1, kind: 'open', q: '從滁州人出來玩的樣子，看得出他們過得怎麼樣？',
        a: '・有人唱歌，有人休息，前後互相呼喚<br>・老人、小孩都來，一路上人不斷<br><b>生活安定、自在，才能這樣出來玩。</b>',
        src: '22.js 第3段第2行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '太守請客，菜和酒是從哪裡來的？看得出什麼？',
        a: '・溪裡的魚，泉水釀的酒，山裡的野味和野菜<br>・都是當地就有的，不鋪張<br><b>太守很儉樸，滁州的物產也很豐富。</b>',
        src: '22.js 第3段第4行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 5, kind: 'open', q: '宴會沒有音樂，快樂從哪裡來？',
        a: '・有人投壺，有人下棋<br>・一起喝酒，大聲笑鬧<br><b>笑鬧聲代替了音樂，看得出太守很親民。</b>',
        src: '22.js 第3段第6行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    3: [
      { at: 3, kind: 'open', q: '作者怎麼一步一步寫出太守的快樂？',
        a: '・禽鳥之樂：有山林就快樂<br>・眾人之樂：跟太守出遊就快樂<br>・太守之樂：看到大家快樂，他就快樂<br><b>用前兩種快樂，襯托出「與民同樂」。</b>',
        src: '22.js 第4段第4行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 4, kind: 'open', q: '歐陽脩把滁州治理得好不好？他自己有沒有說？',
        a: '・他沒有直接說自己的政績<br>・畫面看得到：老小出遊、魚肥酒香<br><b>不直接說，讓讀者從畫面看出來。</b>',
        src: '22.js 第4段第5行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 5, kind: 'open', q: '作者為什麼到最後一句，才說太守就是自己？',
        a: '・第一段留下問題：名之者誰？太守自謂也<br>・最後一句給答案：廬陵歐陽脩也<br><b>開頭和結尾接起來，前後呼應。</b>',
        src: '22.js 第4段第6行 ask（教師用書「課文引導提問」「教學提問」「段析」為主；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    end: [
      { kind: 'open', q: '歐陽脩被貶官，為什麼文章裡有十個「樂」字？',
        a: '・他沒有一直想著自己的委屈<br>・他把地方治理好，百姓過得安樂<br>・他欣賞山水，也和大家一起玩<br><b>日子不順，他還是能創造快樂。</b>',
        src: '教師用書「綜合統整」7、「教學提問」（卡謬）與課本賞析；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '全文有二十一個「也」、二十五個「而」，唸起來有什麼感覺？',
        a: '・「也」放在句尾，像押韻一樣<br>・「而」把前後連起來，唸起來不急<br>・寫景多用對句，敘事、抒情多用散句<br><b>整齊和自由的句子輪流出現，所以好聽。</b>',
        src: '課本賞析（二十五個「而」、二十一個「也」、駢散相間）與教師用書補充；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '什麼事會讓你快樂？有沒有一種快樂，是因為別人快樂？',
        a: '・自己的快樂：考試進步、作品得獎<br>・因為別人快樂：教會同學、煮東西給家人吃<br>・歐陽脩的快樂，是第二種<br><b>讓別人快樂，自己會更快樂。</b>',
        src: '課本「問題與討論」三；舉例、小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

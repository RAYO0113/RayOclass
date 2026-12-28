/* 課文畫卷設定：〈晚由六橋待月記〉。引擎＝hj/index.html；開法 hj/index.html?l=liuqiao。製作規範：教學系統專案 docs/規格_課文畫卷製作規範.md
   課文、注釋、字義、句意、修辭、段旨、頁碼由引擎讀 data/lessons/29.js。本檔由 _claude/暫存/20261228_必修古文/gen_hj5.py 產生（2026-12-28）；配圖還沒畫，先用網站原有山水底圖。 */
window.HJ = {
  lesson: '晚由六橋待月記',
  file: '29',
  maxCol: 12,
  clauseCol: true,
  author: { dynasty: '明', name: '袁宏道' },
  leadArt: {},
  ttl: '晚遊六橋待月記',
  pans: [
    { bg: '5-lookback', tint: 'rgba(96,110,124,.22)', c: 'var(--rk-bu)',
      scenes: [
        { from: 0, img: 'liuqiao/s01' },   /* 春天的西湖 */
        { from: 1, img: 'liuqiao/s02' }   /* 早晨煙霧，傍晚山嵐 */
      ] },
    { bg: '2-garden', tint: 'rgba(214,190,140,.18)', c: 'var(--rk-gold)',
      scenes: [
        { from: 0, img: 'liuqiao/s03' },   /* 春雪中，梅、杏、桃接連開 */
        { from: 1, img: 'liuqiao/s04' },   /* 石簣催他去看古梅 */
        { from: 2, img: 'liuqiao/s05' }   /* 留在湖邊看桃花 */
      ] },
    { bg: '3-westlake', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'liuqiao/s06' },   /* 斷橋到蘇堤，綠煙紅霧 */
        { from: 1, img: 'liuqiao/s07' }   /* 歌聲如風，遊人如織 */
      ] },
    { bg: '7-dongpo', tint: 'rgba(150,190,180,.18)', c: 'var(--rk-pi-yi)',
      scenes: [
        { from: 0, img: 'liuqiao/s08' },   /* 午、未、申，遊人滿湖 */
        { from: 1, img: 'liuqiao/s09' },   /* 朝日夕陽，湖光山色 */
        { from: 3, img: 'liuqiao/s10' },   /* 月下的花柳湖山 */
        { from: 4, img: 'liuqiao/s11' }   /* 山僧、遊客靜靜賞月 */
      ] }
  ],
  /* 成語、補充：點紫色「補」才打開；難字標注音（老師 12/24） */
  zySrc: '成語解釋與字音：教育部《重編國語辭典修訂本》；成語都是 Claude 依課文字義或投影片用語挑的（投影片原有「桃紅柳綠」「依依不捨」「湖光山色」）；西施、張功甫與玉照堂、梅與桃的印象、蘇堤六橋、時辰、「舂」的字形、張岱論山水手：投影片補充資料與學習單；「金吾」：教育部《重編國語辭典修訂本》',
  zy: {
    '0-0': [['西湖', '蘇軾把西湖比作美女西施ㄕ：「若把西湖比西子，淡妝濃抹總相宜。」', '補充']],
    '1-0': [['相次開發', '爭奇鬥豔　爭著展現新奇、豔麗的樣子。', '成語']],
    '1-1': [['傅金吾', '「金吾」是官名，負責京城的治安。', '補充'], ['張功甫玉照堂', '張功甫是南宋文學家。他種了古梅，月光一照，晶瑩潔白，所以把廳堂叫「玉照」。', '補充']],
    '1-2': [['桃花', '梅花象徵高潔，桃花常被看成美豔、通俗。', '補充'], ['不忍', '依依不捨　非常留戀，捨不得分開。', '成語']],
    '2-0': [['蘇堤', '蘇軾治理西湖時築的。堤上有六座橋，就是題目的「六橋」。', '補充'], ['綠煙紅霧', '桃紅柳綠　桃花紅，柳枝綠。形容春天色彩很美。', '成語']],
    '2-1': [['歌吹為風', '笙ㄕㄥ歌鼎沸ㄈㄟˋ　歌聲、樂聲一起響，非常熱鬧。', '成語'], ['粉汗為雨', '揮汗成雨　汗水流下來像下雨。也可以比喻人很多。', '成語']],
    '2-2': [['多於堤畔之草', '人山人海　形容很多很多人聚在一起。', '成語']],
    '3-0': [['午、未、申三時', '午時 11～13 點，未時 13～15 點，申時 15～17 點。', '補充']],
    '3-1': [['湖光染翠', '湖光山色　湖水的波光，山中的景色。形容風景很美。', '成語']],
    '3-2': [['夕舂', '「舂」下面是「臼ㄐㄧㄡˋ」：用臼搗米。「春」下面是「日」：春天。', '補充']],
    '3-3': [['不可言', '不可言喻　沒有辦法用言語說明。', '成語'], ['別是一種趣味', '只可意會，不可言傳　只能用心體會，說不出來。', '成語']],
    '3-4': [['此樂', '張岱說寫山水的高手：最好的是酈ㄌㄧˋ道元，其次是柳宗元，近代是袁宏道。', '補充']]
  },
  extras: {
    1: [
      { type: 'page', name: '看梅花，還是看桃花？',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>石簣</th><th>袁宏道</th></tr><tr><th>想看</th><td class="blk" onclick="this.classList.toggle(\'on\')">古梅</td><td class="blk" onclick="this.classList.toggle(\'on\')">桃花</td></tr><tr><th>印象</th><td class="blk" onclick="this.classList.toggle(\'on\')">高雅、稀有</td><td class="blk" onclick="this.classList.toggle(\'on\')">美豔、通俗</td></tr><tr><th>理由</th><td class="blk" onclick="this.classList.toggle(\'on\')">珍貴的舊物</td><td class="blk" onclick="this.classList.toggle(\'on\')">被迷住了</td></tr><tr><th>眼光</th><td class="blk" onclick="this.classList.toggle(\'on\')">和一般文人一樣</td><td class="blk" onclick="this.classList.toggle(\'on\')">不跟著別人走</td></tr></table>',
        noteSrc: '學習單第二段（三）（四）題（縮短）' }
    ],
    3: [
      { type: 'page', name: '同一座湖，三種美',
        body: '<style>#sheet .lqv label{display:inline-block;padding:.12em .7em;margin:0 .4em .2em 0;border:2px solid var(--rk-line);border-radius:var(--rk-r-s);font-weight:700;cursor:pointer} #sheet .lqv input{position:absolute;opacity:0;pointer-events:none} #sheet .lqv svg{width:100%;max-height:43vh;font-family:inherit;display:block} #sheet .lqv .v1,#sheet .lqv .v2,#sheet .lqv .v3{opacity:0;transition:opacity .7s} #lq1:checked~svg .v1,#lq2:checked~svg .v2,#lq3:checked~svg .v3{opacity:1!important} #sheet .lqv p{margin:.2em 0 0;text-align:center;font-weight:700;color:var(--rk-pi-yi);display:none} #sheet .lqv .c0{display:block} #sheet .lqv input:checked~.c0{display:none} #lq1:checked~.c1,#lq2:checked~.c2,#lq3:checked~.c3{display:block!important} #lq1:checked~label[for=lq1],#lq2:checked~label[for=lq2],#lq3:checked~label[for=lq3]{background:var(--rk-seal);border-color:var(--rk-seal);color:var(--rk-seal-ink)}</style><div class="lqv"><input type="radio" name="lq" id="lq1"><input type="radio" name="lq" id="lq2"><input type="radio" name="lq" id="lq3"><label for="lq1">午、未、申</label><label for="lq2">朝、夕</label><label for="lq3">月夜</label><svg viewBox="0 0 1000 400" role="img" aria-label="同一座西湖，白天、早晚、月夜的樣子"><defs><clipPath id="lqc"><rect width="1000" height="400" rx="12"/></clipPath></defs><g clip-path="url(#lqc)"><rect width="1000" height="400" fill="var(--rk-pi-yi)" fill-opacity=".1"/><g stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M-30 190 C55.5 178.48 93.5 94 160 94 C226.5 94 264.5 178.48 350 190 Z" fill="var(--rk-yi)" fill-opacity=".45"/><path d="M250 190 C326.5 182.08 360.5 124 420 124 C479.5 124 513.5 182.08 590 190 Z" fill="var(--rk-yi)" fill-opacity=".45"/><path d="M500 190 C590 177.52 630 86 700 86 C770 86 810 177.52 900 190 Z" fill="var(--rk-yi)" fill-opacity=".45"/><path d="M780 190 C847.5 181.6 877.5 120 930 120 C982.5 120 1012.5 181.6 1080 190 Z" fill="var(--rk-yi)" fill-opacity=".45"/><rect x="0" y="190" width="1000" height="150" fill="var(--rk-pi-zy)" fill-opacity=".3" stroke="none"/><path d="M60 226 H230 M330 250 H520 M640 222 H800 M150 288 H300 M560 300 H760 M820 262 H940" stroke-width="2.4" opacity=".4" fill="none"/><path d="M0 340 H1000 V400 H0 Z" fill="var(--rk-yi)" fill-opacity=".38"/><path d="M254 340 Q300 296 346 340 L330 340 Q300 312 270 340 Z" style="fill:rgb(var(--rk-paper))"/><path d="M454 340 Q500 296 546 340 L530 340 Q500 312 470 340 Z" style="fill:rgb(var(--rk-paper))"/><path d="M654 340 Q700 296 746 340 L730 340 Q700 312 670 340 Z" style="fill:rgb(var(--rk-paper))"/><path d="M90 344 q-5 -46 4 -84" stroke-width="5" fill="none"/><path d="M94 262 q-34 -16 -57 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M94 262 q-22 -16 -37 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M94 262 q-10 -16 -17 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M94 262 q10 -16 17 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M94 262 q22 -16 37 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M94 262 q34 -16 57 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M190 344 v-46 m0 14 l-16 -18 m16 8 l17 -18" stroke-width="4" fill="none"/><circle cx="168" cy="286" r="15" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="190" cy="272" r="18" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="212" cy="284" r="15" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="182" cy="298" r="12" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="202" cy="300" r="12" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><path d="M400 344 q-5 -46 4 -84" stroke-width="5" fill="none"/><path d="M404 262 q-34 -16 -57 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M404 262 q-22 -16 -37 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M404 262 q-10 -16 -17 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M404 262 q10 -16 17 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M404 262 q22 -16 37 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M404 262 q34 -16 57 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M600 344 v-46 m0 14 l-16 -18 m16 8 l17 -18" stroke-width="4" fill="none"/><circle cx="578" cy="286" r="15" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="600" cy="272" r="18" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="622" cy="284" r="15" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="592" cy="298" r="12" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="612" cy="300" r="12" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><path d="M800 344 q-5 -46 4 -84" stroke-width="5" fill="none"/><path d="M804 262 q-34 -16 -57 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M804 262 q-22 -16 -37 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M804 262 q-10 -16 -17 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M804 262 q10 -16 17 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M804 262 q22 -16 37 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M804 262 q34 -16 57 58" stroke="var(--rk-pi-yi)" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M905 344 v-46 m0 14 l-16 -18 m16 8 l17 -18" stroke-width="4" fill="none"/><circle cx="883" cy="286" r="15" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="905" cy="272" r="18" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="927" cy="284" r="15" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="897" cy="298" r="12" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><circle cx="917" cy="300" r="12" fill="var(--rk-zhu)" fill-opacity=".6" stroke="none"/><g class="v1"><circle cx="560" cy="48" r="30" fill="var(--rk-gold)"/><path d="M560 48 m44 0 l18 0" stroke="var(--rk-gold)" stroke-width="5" stroke-linecap="round"/><path d="M560 48 m-44 0 l-18 0" stroke="var(--rk-gold)" stroke-width="5" stroke-linecap="round"/><path d="M560 48 m31 31 l13 13" stroke="var(--rk-gold)" stroke-width="5" stroke-linecap="round"/><path d="M560 48 m-31 31 l-13 13" stroke="var(--rk-gold)" stroke-width="5" stroke-linecap="round"/><g fill="var(--rk-zhu)" stroke="none"><circle cx="40" cy="353" r="7"/><path d="M33 364 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-pi-zy)" stroke="none"><circle cx="72" cy="361" r="7"/><path d="M65 372 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-gold)" stroke="none"><circle cx="120" cy="355" r="7"/><path d="M113 366 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-zhu)" stroke="none"><circle cx="152" cy="363" r="7"/><path d="M145 374 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-pi-yi)" stroke="none"><circle cx="214" cy="355" r="7"/><path d="M207 366 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-gold)" stroke="none"><circle cx="246" cy="362" r="7"/><path d="M239 373 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-zhu)" stroke="none"><circle cx="290" cy="353" r="7"/><path d="M283 364 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-pi-zy)" stroke="none"><circle cx="330" cy="361" r="7"/><path d="M323 372 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-zhu)" stroke="none"><circle cx="368" cy="355" r="7"/><path d="M361 366 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-gold)" stroke="none"><circle cx="432" cy="362" r="7"/><path d="M425 373 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-zhu)" stroke="none"><circle cx="470" cy="354" r="7"/><path d="M463 365 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-pi-yi)" stroke="none"><circle cx="512" cy="362" r="7"/><path d="M505 373 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-gold)" stroke="none"><circle cx="548" cy="355" r="7"/><path d="M541 366 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-zhu)" stroke="none"><circle cx="588" cy="363" r="7"/><path d="M581 374 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-pi-zy)" stroke="none"><circle cx="640" cy="354" r="7"/><path d="M633 365 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-zhu)" stroke="none"><circle cx="676" cy="362" r="7"/><path d="M669 373 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-gold)" stroke="none"><circle cx="716" cy="355" r="7"/><path d="M709 366 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-pi-yi)" stroke="none"><circle cx="756" cy="363" r="7"/><path d="M749 374 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-zhu)" stroke="none"><circle cx="836" cy="355" r="7"/><path d="M829 366 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-gold)" stroke="none"><circle cx="868" cy="363" r="7"/><path d="M861 374 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-pi-zy)" stroke="none"><circle cx="934" cy="355" r="7"/><path d="M927 366 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-zhu)" stroke="none"><circle cx="966" cy="362" r="7"/><path d="M959 373 q7 -9 14 0 l5 25 h-24 Z"/></g></g><g class="v2"><circle cx="300" cy="172" r="30" fill="var(--rk-zhu)"/><path d="M278 206 h44 M268 224 h64 M280 244 h40" stroke="var(--rk-zhu)" stroke-width="6" stroke-linecap="round" opacity=".6"/><circle cx="822" cy="172" r="30" fill="var(--rk-zhu)"/><path d="M800 206 h44 M790 224 h64 M802 244 h40" stroke="var(--rk-zhu)" stroke-width="6" stroke-linecap="round" opacity=".6"/><path d="M20 158 q50 -16 100 0 t100 0 t100 0" style="stroke:rgb(var(--rk-paper))" stroke-width="17" stroke-linecap="round" fill="none" opacity=".9"/><path d="M190 132 q50 -16 100 0 t100 0 t100 0" style="stroke:rgb(var(--rk-paper))" stroke-width="17" stroke-linecap="round" fill="none" opacity=".9"/><path d="M330 170 q50 -16 100 0 t100 0 t100 0" style="stroke:rgb(var(--rk-paper))" stroke-width="17" stroke-linecap="round" fill="none" opacity=".9"/><path d="M560 146 q50 -16 100 0 t100 0 t100 0" style="stroke:rgb(var(--rk-paper))" stroke-width="17" stroke-linecap="round" fill="none" opacity=".9"/><path d="M660 176 q50 -16 100 0 t100 0 t100 0" style="stroke:rgb(var(--rk-paper))" stroke-width="17" stroke-linecap="round" fill="none" opacity=".9"/><text x="300" y="70" font-size="36" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">朝日</text><text x="822" y="70" font-size="36" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">夕陽</text></g><g class="v3"><rect width="1000" height="400" fill="var(--rk-pi-zy)" fill-opacity=".6" stroke="none"/><circle cx="500" cy="66" r="36" style="fill:rgb(var(--rk-paper))" stroke="var(--rk-gold)" stroke-width="4"/><path d="M476 212 h48 M462 232 h76 M474 252 h52 M484 272 h32" style="stroke:rgb(var(--rk-paper))" stroke-width="7" stroke-linecap="round"/><g fill="var(--rk-gold)" stroke="none"><circle cx="478" cy="361" r="7"/><path d="M471 372 q7 -9 14 0 l5 25 h-24 Z"/></g><g fill="var(--rk-gold)" stroke="none"><circle cx="512" cy="361" r="7"/><path d="M505 372 q7 -9 14 0 l5 25 h-24 Z"/></g></g></g></g></svg><p class="c0">同一座湖，換個時間來看，點一點</p><p class="c1">豔冶：花多、人多，熱鬧的美</p><p class="c2">濃媚：湖光山色，安靜又華麗的美</p><p class="c3">趣味：說不出來，要用心體會的美</p></div>',
        noteSrc: '時段、「豔冶」「濃媚」「趣味」：課文、投影片隨堂 QA 9、10 與學習單第四段（九）；圖為 Claude 畫的示意圖（不是真實景色）' },
      { type: 'page', name: '「為」字的四種意思',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th>課文</th><th>唸</th><th>意思</th></tr><tr><th>「為」春「為」月</th><td class="blk" onclick="this.classList.toggle(\'on\')">ㄨㄟˊ</td><td class="blk" onclick="this.classList.toggle(\'on\')">是</td></tr><tr><th>梅花「為」寒所勒</th><td class="blk" onclick="this.classList.toggle(\'on\')">ㄨㄟˊ</td><td class="blk" onclick="this.classList.toggle(\'on\')">被</td></tr><tr><th>歌吹「為」風</th><td class="blk" onclick="this.classList.toggle(\'on\')">ㄨㄟˊ</td><td class="blk" onclick="this.classList.toggle(\'on\')">像</td></tr><tr><th>安可「為」俗士道哉</th><td class="blk" onclick="this.classList.toggle(\'on\')">ㄨㄟˋ</td><td class="blk" onclick="this.classList.toggle(\'on\')">向</td></tr></table>',
        noteSrc: '投影片「音辨：為」；最後一列的讀音照投影片' },
      { type: 'page', name: '柳宗元和袁宏道',
        body: '<style>#sheet table.sy{width:100%;border-collapse:collapse;font-size:1em;line-height:1.35} #sheet table.sy td,#sheet table.sy th{padding:.42em .4em;text-align:center;border:1px solid var(--rk-line)} #sheet table.sy th{white-space:nowrap} @media(max-width:600px){#sheet table.sy th{white-space:normal}}</style><table class="sy"><tr><th></th><th>始得西山宴遊記</th><th>晚遊六橋待月記</th></tr><tr><th>作者</th><td class="blk" onclick="this.classList.toggle(\'on\')">柳宗元，被貶官</td><td class="blk" onclick="this.classList.toggle(\'on\')">袁宏道，辭了官</td></tr><tr><th>寫景</th><td class="blk" onclick="this.classList.toggle(\'on\')">把自己寄託在西山</td><td class="blk" onclick="this.classList.toggle(\'on\')">直接寫眼前的美</td></tr><tr><th>體會</th><td class="blk" onclick="this.classList.toggle(\'on\')">用心感悟才算遊</td><td class="blk" onclick="this.classList.toggle(\'on\')">懂的人才看得到</td></tr></table>',
        noteSrc: '103 年統測題組解析（縮短）；「永州」「吳縣」兩格：兩課的投影片題解' }
    ]
  },
  asks: {
    0: [
      { at: 1, kind: 'open', q: '一年裡，西湖什麼時候最美？一天裡呢？',
        a: '・一年裡：春天<br>・一天裡：早晨和傍晚<br>・還有一個「月」，最後一段才寫<br><b>開頭先說重點：春、月、朝煙、夕嵐。</b>',
        src: '29.js 第1段第2行 ask（教學投影片的隨堂 QA、想一想、問題討論與學習單；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    1: [
      { at: 0, kind: 'open', q: '「奇觀」指的是什麼？',
        a: '・梅花本來在冬天開<br>・今年春雪多，梅花晚開了<br>・梅、杏、桃在春天接連開花<br><b>三種花一起爭春，很少見。</b>',
        src: '29.js 第2段第1行 ask（教學投影片的隨堂 QA、想一想、問題討論與學習單；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 1, kind: 'open', q: '石簣為什麼一直催他去看梅花？',
        a: '・那是有來歷的古梅，很珍貴<br>・又難得在春天開花<br><b>在一般人眼裡，不看太可惜。</b>',
        src: '29.js 第2段第2行 ask（教學投影片的隨堂 QA、想一想、問題討論與學習單；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 2, kind: 'open', q: '袁宏道為什麼不去看古梅？',
        a: '・他已經被桃花迷住了<br>・別人都說古梅好，他不想跟著大家走<br>・他只順著自己當下的喜好<br><b>喜歡什麼，由自己決定。</b>',
        src: '29.js 第2段第3行 ask（教學投影片的隨堂 QA、想一想、問題討論與學習單；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    2: [
      { at: 2, kind: 'open', q: '第三段怎麼寫景？怎麼寫人？',
        a: '・寫景：柳綠、桃紅，連綿二十多里<br>・寫人：歌聲像風，汗水像雨，遊客比草還多<br><b>花很盛，人也很盛，非常熱鬧。</b>',
        src: '29.js 第3段第3行 ask（教學投影片的隨堂 QA、想一想、問題討論與學習單；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    3: [
      { at: 0, kind: 'open', q: '杭州人只在這三個時辰來，會錯過什麼？',
        a: '・早晨的煙霧<br>・傍晚的山嵐<br>・晚上的月景<br><b>最美的時候，他們都不在。</b>',
        src: '29.js 第4段第1行 ask（教學投影片的隨堂 QA、想一想、問題討論與學習單；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 2, kind: 'open', q: '「濃媚」和前面的「豔冶」，感覺有什麼不同？',
        a: '・豔冶：桃紅柳綠，遊客很多，很熱鬧<br>・濃媚：朝陽、夕陽照著湖山，很安靜<br><b>一個是熱鬧的美，一個是安靜的美。</b>',
        src: '29.js 第4段第3行 ask（教學投影片的隨堂 QA、想一想、問題討論與學習單；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 3, kind: 'open', q: '題目叫「待月」，月景為什麼只寫這幾句？',
        a: '・前面寫春天、朝煙、夕嵐，讓我們一直等<br>・最後只寫幾句，留給我們自己想像<br><b>等得越久，越想看。</b>',
        src: '29.js 第4段第4行 ask（教學投影片的隨堂 QA、想一想、問題討論與學習單；問法改寫成口語，條列、小結論為 Claude 整理）' },
      { at: 4, kind: 'open', q: '為什麼這種快樂，不能跟「俗士」說？',
        a: '・俗士：跟著大家湊熱鬧的人<br>・月夜的美很難形容，要用心體會<br><b>他認為自己和一般人不一樣。</b>',
        src: '29.js 第4段第5行 ask（教學投影片的隨堂 QA、想一想、問題討論與學習單；問法改寫成口語，條列、小結論為 Claude 整理）' }
    ],
    end: [
      { kind: 'open', q: '從哪裡看得出來，袁宏道不跟別人一樣？',
        a: '・別人看古梅，他看桃花<br>・別人白天來，他說早晚和月夜才美<br>・題目寫「待月」，月亮卻只寫幾句<br><b>看風景、寫文章，他都照自己的意思。</b>',
        src: '投影片問題討論 Q1、學習單「全文統整」；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '出去玩一直拍照，看到了什麼？又錯過了什麼？',
        a: '・看到：有名的風景、自己的樣子<br>・錯過：慢慢看、慢慢感受<br>・和杭州人一樣：看到熱鬧，錯過早晚和月夜<br><b>換個時間、放慢一點，看到的不一樣。</b>',
        src: '投影片問題討論 Q3（林語堂〈論遊覽〉）；問法改寫成口語，小結論為 Claude 整理', by: 'Claude' },
      { kind: 'open', q: '哪些事你想堅持做自己？哪些事跟大家一樣就好？',
        a: '・做自己：興趣、喜歡的音樂、穿衣服的風格<br>・跟大家一樣：排隊、遵守交通規則<br>・袁宏道：大家看重梅花，他照樣喜歡桃花<br><b>喜好可以不同，規則要一起守。</b>',
        src: '投影片「想一想」問題 2；舉例、小結論為 Claude 整理', by: 'Claude' }
    ]
  }
};

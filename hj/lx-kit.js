/* 課後統整長卷的共用寫法（hj/lx/<課>.js 都用這份；理想世界 lx-data.js 自己有一份，不用這個）。2026-12-24
   每一課的內容檔：window.LXK.make({ meta, CH, S, QUIZ })。版面和操作在 hj/lx.html。
   頁 S＝{ ch 第幾章, key 代號（不可重複，不可有 # @ ~）, t 題簽, who 題簽小字, h 標題, html, max 字最大幾倍 }；type:'quiz'＝挑戰十題
   標記：注音直接打在字後面（謫ㄓㄜˊ）；{詞|解釋}＝點了才開的字義、{詞|文：…}＝文法、{詞|補：…}＝成語或補充。class="st"＝一步 */
(function () {
  const zi = a => a && a.length ? `<div class="zi">${a.map(([w, d, c]) => `<span${c ? ` class="${c}"` : ''}><em>${w}</em>${d}</span>`).join('')}</div>` : '';
  /* 原文一句：y 原文、z 字義 [[詞, 解釋, 'wf' 文法｜'bu' 補充]]、t 說明（先看原文，下一步才出字義和說明） */
  const ju = (y, z, t) => `<div class="ju"><div class="yw st">${y}</div><div class="st">${zi(z)}${t ? `<div class="tr">${t}</div>` : ''}</div></div>`;
  const cd = (b, y, t, s) => `<div class="cd st"><b>${b}</b>${y ? `<div class="yw">${y}</div>` : ''}${s ? `<span class="src">${s}</span>` : ''}${t ? `<div class="say">${t}</div>` : ''}</div>`;
  const cards = (n, ...a) => `<div class="cards c${n}">${a.join('')}</div>`;
  const tb = (cols, w, rows) => `<div class="tb" style="grid-template-columns:${w}"><div class="r h">${cols.map(c => `<div>${c}</div>`).join('')}</div>${rows.map(r => `<div class="r">${r.map((c, i) => `<div class="st" data-g="${r.g || ''}" data-h="${i ? cols[i] : ''}">${c}</div>`).join('')}</div>`).join('')}</div>`;
  /* 一列一步的表：cols 欄名、w 欄寬、a 每列 */
  const table = (cols, w, a) => tb(cols, w, a.map((r, i) => Object.assign([...r], { g: 'a' + i })));
  const jl = t => `<div class="jl st">${t}</div>`;
  const bu = t => `<div class="bu1 st">${t}</div>`;
  const ask = (q, a, j) => `<div class="q st">${q}</div><div class="an">${a.map(x => `<div class="cd st">${x}</div>`).join('')}</div>${jl(j)}`;
  /* 外文原句＋翻譯 */
  const en = (o, t, s) => `<div class="ju"><div class="en st">${o}${s ? `<small class="src" style="display:block;font-weight:400">${s}</small>` : ''}</div><div class="tr st">${t}</div></div>`;
  /* 題目代號：和 lx-data.js 同一個算法（手機講稿用它找答案） */
  const qid = q => { let h = 7; for (const c of q.t + q.a) h = (h * 31 + c.charCodeAt(0)) % 46656; return ('00' + h.toString(36)).slice(-3); };
  window.LXK = { zi, ju, cd, cards, tb, table, jl, bu, ask, en, qid, make: o => { window.LX = Object.assign({ TL: [], qid }, o); } };
})();

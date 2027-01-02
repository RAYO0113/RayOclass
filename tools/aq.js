// A卷加密工具（V363，2026-12-25）。A卷答案不能以明文放進這個公開倉庫。
// 用法（在倉庫根目錄；密碼放 dev/aq/pass.txt 或環境變數 AQ_PASS，dev/ 不進倉庫）：
//   node tools/aq.js encrypt  把 data/lessons/*.js 裡的 aQuiz、aHand 抽出來加密成 aq/data.js，課檔拿掉這兩欄；沒有明文的課沿用加密檔原內容
//   node tools/aq.js decrypt  解開到 dev/aq/plain.json（要改題目：改這個檔再跑 pack）
//   node tools/aq.js pack     用 dev/aq/plain.json 重新加密
//   node tools/aq.js verify <舊版本>  解開 aq/data.js，和那個舊版本（例 45cdedb＝加密前的 V374）的明文逐課比對；只印課名和「相同／不同」，不印內容
//   node tools/aq.js reset <舊版本>   舊密碼找不到時用：從那個舊版本的明文把全部的課重新加密，不需要舊密碼。
//                                    dev/aq/pass.txt 沒有就自動產生新密碼寫進去（不印出來）；已有就用它。之後每台裝置要重新輸入
//   node tools/aq.js check    檢查倉庫裡沒有 A卷明文（build.py 會先跑這個）
// 重跑「產生課檔」的腳本之後，一定要先跑 encrypt 再建置、推送。
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib'), C = require('crypto'), cp = require('child_process');
const R = path.join(__dirname, '..'), LD = path.join(R, 'data/lessons'), OUT = path.join(R, 'aq/data.js'), DEV = path.join(R, 'dev/aq'), PLAIN = path.join(DEV, 'plain.json');
const KEYS = ['aQuiz', 'aHand'], MAGIC = 'RAYOAQ1\n', ITER = 300000;
const files = () => fs.readdirSync(LD).filter(f => /^\d+\.js$/.test(f)).sort();
function lesson(src) { const c = { window: {} }; vm.createContext(c); vm.runInContext(src, c); return JSON.parse(JSON.stringify(c.window.TB_LESSONS[0])); }
function enc() { if (!fs.existsSync(OUT)) return null; const c = { window: {} }; vm.createContext(c); vm.runInContext(fs.readFileSync(OUT, 'utf8'), c); return c.window.RAYO_AQ_DATA; }
function pass() {
  const f = path.join(DEV, 'pass.txt'), p = (process.env.AQ_PASS || (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '')).toLowerCase().replace(/[^a-z0-9]/g, '');
  if (p.length < 12) throw new Error('沒有密碼：請放在 dev/aq/pass.txt 或 AQ_PASS（至少 12 個英數字）'); return p;
}
const kdf = salt => C.pbkdf2Sync(pass(), salt, ITER, 32, 'sha256');
function decrypt(E) {
  try {
    const d = C.createDecipheriv('aes-256-ctr', kdf(Buffer.from(E.salt, 'base64')), Buffer.from(E.iv, 'base64'));
    const t = zlib.inflateRawSync(Buffer.concat([d.update(Buffer.from(E.ct, 'base64')), d.final()])).toString('utf8');
    if (t.startsWith(MAGIC)) return JSON.parse(t.slice(MAGIC.length));
  } catch (e) { if (/沒有密碼/.test(e.message)) throw e; }
  throw new Error('密碼和現有的 aq/data.js 不合');
}
function write(data, fresh) {
  const old = fresh ? null : enc(), salt = old ? Buffer.from(old.salt, 'base64') : C.randomBytes(16), iv = C.randomBytes(16);   // salt 不變：已解鎖的裝置不用重新輸入；iv 每次換
  const c = C.createCipheriv('aes-256-ctr', kdf(salt), iv);
  const ct = Buffer.concat([c.update(zlib.deflateRawSync(Buffer.from(MAGIC + JSON.stringify(data)), { level: 9 })), c.final()]);
  const n = {}; Object.keys(data).forEach(k => { n[k] = data[k].aQuiz.length; });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, '/* A卷加密資料：tools/aq.js 產生，請勿手改 */\nwindow.RAYO_AQ_DATA = ' + JSON.stringify({ v: 1, iter: ITER, salt: salt.toString('base64'), iv: iv.toString('base64'), n, ct: ct.toString('base64') }) + ';\n');
  console.log('aq/data.js：' + Object.keys(n).length + ' 課，' + fs.statSync(OUT).size + ' 位元組');
}
// 從課檔原文拿掉最外層的 aQuiz、aHand，其他一個字都不動
function strip(src) {
  const st = src.indexOf('{', src.indexOf('.push(')); let i = st + 1, depth = 1, start = i, cuts = [];
  const seg = end => { const m = src.slice(start, end).replace(/\/\*[\s\S]*?\*\//g, x => ' '.repeat(x.length)).match(/^\s*(["']?)(\w+)\1\s*:/); if (m && KEYS.includes(m[2])) cuts.push([start, src[end] === ',' ? end + 1 : end]); };
  for (; i < src.length && depth; i++) {
    const ch = src[i];
    if (ch === '"' || ch === "'" || ch === '`') { for (i++; src[i] !== ch; i++) if (src[i] === '\\') i++; }
    else if (ch === '/' && src[i + 1] === '*') i = src.indexOf('*/', i) + 1;
    else if (ch === '/' && src[i + 1] === '/') i = src.indexOf('\n', i);
    else if ('{[('.includes(ch)) depth++;
    else if ('}])'.includes(ch)) { if (--depth === 0) seg(i); }
    else if (ch === ',' && depth === 1) { seg(i); start = i + 1; }
  }
  return cuts.reverse().reduce((s, c) => s.slice(0, c[0]) + s.slice(c[1]), src);
}
// 某個舊版本裡的 A卷明文（只在記憶體，不寫檔）
function plainAt(ref) {
  const git = a => cp.execFileSync('git', a, { cwd: R, maxBuffer: 1 << 28 }).toString('utf8'), o = {};
  // 〈師說〉畫面上用的是 056 執行期覆寫的校正版，不是課檔那一份
  const ss = (git(['show', ref + ':src/js/056_v69-answer-color-js.js']).match(/var V69_SHISHUO_AQ = (\[.*\]);/) || [])[1];
  for (const f of git(['ls-tree', '--name-only', ref, 'data/lessons/']).split('\n').filter(f => /\/\d+\.js$/.test(f))) {
    const [k, v] = lesson(git(['show', ref + ':' + f])); if (!KEYS.some(x => x in v)) continue;
    o[k] = {}; KEYS.forEach(x => { if (x in v) o[k][x] = v[x]; });
    if (k === '師說' && ss) o[k].aQuiz = JSON.parse(JSON.stringify(vm.runInNewContext(ss)));
  }
  return o;
}
function encrypt(data, fresh) {
  const todo = [];
  for (const f of files()) {
    const p = path.join(LD, f), src = fs.readFileSync(p, 'utf8'), [k, v] = lesson(src);
    if (!KEYS.some(x => x in v)) continue;
    const o = data[k] = data[k] || {}; KEYS.forEach(x => { if (x in v) o[x] = v[x]; });
    const out = strip(src), w = lesson(out)[1]; KEYS.forEach(x => delete v[x]);
    if (JSON.stringify(w) !== JSON.stringify(v)) throw new Error(f + '：拿掉 A卷後其他內容有變，停止');
    todo.push([p, out]); console.log(f, k, '→ 加密');
  }
  write(data, fresh); todo.forEach(t => fs.writeFileSync(t[0], t[1]));   // 加密檔先寫好才動課檔
}
const cmd = process.argv[2];
if (cmd === 'encrypt') { const old = enc(); encrypt(old ? decrypt(old) : {}); }
else if (cmd === 'reset') {
  const ref = process.argv[3], pf = path.join(DEV, 'pass.txt'); if (!ref) { console.error('用法：node tools/aq.js reset <舊版本>'); process.exit(1); }
  const data = plainAt(ref), lost = Object.keys((enc() || { n: {} }).n).filter(k => !data[k]);
  if (!Object.keys(data).length || lost.length) throw new Error('那個版本的明文不齊，停止：' + lost.join('、'));
  if (!process.env.AQ_PASS && !fs.existsSync(pf)) {
    const A = 'abcdefghjkmnpqrstuvwxyz23456789', p = Array.from({ length: 16 }, () => A[C.randomInt(A.length)]).join('').replace(/(.{4})(?=.)/g, '$1-');   // 不用容易看錯的 i l o 0 1
    fs.mkdirSync(DEV, { recursive: true }); fs.writeFileSync(pf, p + '\n'); console.log('已產生新密碼，存在 dev/aq/pass.txt（請老師自己打開抄下來，不要貼進對話）');
  } else console.log('使用現有的密碼');
  encrypt(data, true);
}
else if (cmd === 'decrypt') { fs.mkdirSync(DEV, { recursive: true }); fs.writeFileSync(PLAIN, JSON.stringify(decrypt(enc()), null, 1)); console.log('已解開到 dev/aq/plain.json（不要放進倉庫）'); }
else if (cmd === 'pack') { if (enc()) decrypt(enc()); write(JSON.parse(fs.readFileSync(PLAIN, 'utf8'))); }
else if (cmd === 'verify') {
  const ref = process.argv[3]; if (!ref) { console.error('用法：node tools/aq.js verify <舊版本>'); process.exit(1); }
  const J = JSON.stringify, d = decrypt(enc()), old = plainAt(ref); let n = 0, bad = 0;
  for (const k of Object.keys(old)) { const v = old[k];
    const diff = KEYS.filter(x => J(v[x]) !== J((d[k] || {})[x])); n++; if (diff.length) bad++;
    console.log((diff.length ? '不同（' + diff.join('、') + '）' : '相同') + '　' + k);
  }
  console.log(n + ' 課比對，' + bad + ' 課不同'); if (bad || !n) process.exit(1);
}
else if (cmd === 'check') {
  const bad = files().filter(f => { const v = lesson(fs.readFileSync(path.join(LD, f), 'utf8'))[1]; return KEYS.some(x => x in v); }).map(f => 'data/lessons/' + f);
  for (const f of fs.readdirSync(path.join(R, 'src/js'))) if (/(_AQ|aQuiz)\s*=\s*\[\s*\{/.test(fs.readFileSync(path.join(R, 'src/js', f), 'utf8'))) bad.push('src/js/' + f);
  if (bad.length) { console.error('有 A卷明文，先跑 node tools/aq.js encrypt：' + bad.join('、')); process.exit(1); }
  console.log('檢查通過：沒有 A卷明文');
} else { console.error('用法：node tools/aq.js encrypt | decrypt | pack | verify <舊版本> | reset <舊版本> | check'); process.exit(1); }

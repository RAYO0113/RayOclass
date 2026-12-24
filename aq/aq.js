/* A卷資料解鎖（V363，2026-12-25 老師：RayOclass 的 A卷答案不能公開）
 * A卷（aQuiz、aHand）不放在 data/lessons/，改放加密檔 aq/data.js（tools/aq.js 產生，請勿手改）。
 * 密碼 → PBKDF2（crypto.subtle）→ 鑰匙，存在這台裝置 localStorage rayo_aq_k_v1；密碼本身不存。
 * 之後每次打開用鑰匙同步解開（純 JS AES＋inflate，與學霸網 STUENC 同一份），主程式讀到的資料和以前一樣。
 * 沒解鎖：放「題數相同」的上鎖頁，頁碼不變（畫筆筆跡是照頁碼存的）。解鎖時直接換掉同一批物件的內容，不必重新整理。
 * 用在：index.html（課檔之後、015 主程式之前）、tn/index.html。 */
(function () {
  'use strict';
  var KEY = 'rayo_aq_k_v1', E = window.RAYO_AQ_DATA, DATA = null, REG = {};
  if (!E) return;   /* 資料檔沒載到：不設 RAYO_AQ，015 主程式會停下來請老師重新整理 */

  /* ── AES-256（只要加密方向；CTR 解密＝加密計數器再 XOR） ── */
  var SB = new Uint8Array(256), T0 = new Uint32Array(256), T1 = new Uint32Array(256), T2 = new Uint32Array(256), T3 = new Uint32Array(256);
  (function () {
    var d = new Uint8Array(256), t = new Uint8Array(256), x, i;
    for (i = 0; i < 256; i++) d[i] = (i << 1) ^ ((i >> 7) * 0x11b);
    for (i = 0, x = 1; i < 256; i++) { t[i] = x; x ^= d[x]; }   /* t[i]＝3^i */
    var lg = new Uint8Array(256); for (i = 0; i < 255; i++) lg[t[i]] = i;
    for (i = 0; i < 256; i++) {
      var inv = i ? t[255 - lg[i]] : 0, s = inv;
      s ^= ((inv << 1) | (inv >> 7)) & 255; s ^= ((inv << 2) | (inv >> 6)) & 255; s ^= ((inv << 3) | (inv >> 5)) & 255; s ^= ((inv << 4) | (inv >> 4)) & 255;
      SB[i] = s ^ 0x63;
    }
    for (i = 0; i < 256; i++) {
      var a = SB[i], a2 = d[a] & 255, a3 = a2 ^ a, w = (a2 << 24) | (a << 16) | (a << 8) | a3;
      T0[i] = w >>> 0; T1[i] = ((w >>> 8) | (w << 24)) >>> 0; T2[i] = ((w >>> 16) | (w << 16)) >>> 0; T3[i] = ((w >>> 24) | (w << 8)) >>> 0;
    }
  })();
  function expand(k) {   /* 32 位元組 → 60 個字 */
    var W = new Uint32Array(60), i, t, rc = 1;
    for (i = 0; i < 8; i++) W[i] = (k[4 * i] << 24 | k[4 * i + 1] << 16 | k[4 * i + 2] << 8 | k[4 * i + 3]) >>> 0;
    for (i = 8; i < 60; i++) {
      t = W[i - 1];
      if (i % 8 === 0) {
        t = (SB[(t >>> 16) & 255] << 24 | SB[(t >>> 8) & 255] << 16 | SB[t & 255] << 8 | SB[t >>> 24]) ^ (rc << 24);
        rc = (rc << 1) ^ ((rc >> 7) * 0x11b);
      } else if (i % 8 === 4) {
        t = SB[t >>> 24] << 24 | SB[(t >>> 16) & 255] << 16 | SB[(t >>> 8) & 255] << 8 | SB[t & 255];
      }
      W[i] = (W[i - 8] ^ t) >>> 0;
    }
    return W;
  }
  function ctr(W, iv, data) {   /* 就地 XOR */
    var c0 = (iv[0] << 24 | iv[1] << 16 | iv[2] << 8 | iv[3]) >>> 0, c1 = (iv[4] << 24 | iv[5] << 16 | iv[6] << 8 | iv[7]) >>> 0,
        c2 = (iv[8] << 24 | iv[9] << 16 | iv[10] << 8 | iv[11]) >>> 0, c3 = (iv[12] << 24 | iv[13] << 16 | iv[14] << 8 | iv[15]) >>> 0;
    var n = data.length, p, r, s0, s1, s2, s3, t0, t1, t2, t3, k;
    for (p = 0; p < n; p += 16) {
      s0 = c0 ^ W[0]; s1 = c1 ^ W[1]; s2 = c2 ^ W[2]; s3 = c3 ^ W[3]; k = 4;
      for (r = 1; r < 14; r++) {
        t0 = T0[s0 >>> 24] ^ T1[(s1 >>> 16) & 255] ^ T2[(s2 >>> 8) & 255] ^ T3[s3 & 255] ^ W[k];
        t1 = T0[s1 >>> 24] ^ T1[(s2 >>> 16) & 255] ^ T2[(s3 >>> 8) & 255] ^ T3[s0 & 255] ^ W[k + 1];
        t2 = T0[s2 >>> 24] ^ T1[(s3 >>> 16) & 255] ^ T2[(s0 >>> 8) & 255] ^ T3[s1 & 255] ^ W[k + 2];
        t3 = T0[s3 >>> 24] ^ T1[(s0 >>> 16) & 255] ^ T2[(s1 >>> 8) & 255] ^ T3[s2 & 255] ^ W[k + 3];
        s0 = t0; s1 = t1; s2 = t2; s3 = t3; k += 4;
      }
      t0 = (SB[s0 >>> 24] << 24 | SB[(s1 >>> 16) & 255] << 16 | SB[(s2 >>> 8) & 255] << 8 | SB[s3 & 255]) ^ W[56];
      t1 = (SB[s1 >>> 24] << 24 | SB[(s2 >>> 16) & 255] << 16 | SB[(s3 >>> 8) & 255] << 8 | SB[s0 & 255]) ^ W[57];
      t2 = (SB[s2 >>> 24] << 24 | SB[(s3 >>> 16) & 255] << 16 | SB[(s0 >>> 8) & 255] << 8 | SB[s1 & 255]) ^ W[58];
      t3 = (SB[s3 >>> 24] << 24 | SB[(s0 >>> 16) & 255] << 16 | SB[(s1 >>> 8) & 255] << 8 | SB[s2 & 255]) ^ W[59];
      var ks = [t0, t1, t2, t3];
      for (var j = 0; j < 16 && p + j < n; j++) data[p + j] ^= (ks[j >> 2] >>> (24 - 8 * (j & 3))) & 255;
      c3 = (c3 + 1) >>> 0;   /* 128 位元大端計數器（同 Node aes-256-ctr） */
      if (c3 === 0) { c2 = (c2 + 1) >>> 0; if (c2 === 0) { c1 = (c1 + 1) >>> 0; if (c1 === 0) c0 = (c0 + 1) >>> 0; } }
    }
  }

  /* ── inflate（raw deflate，RFC 1951） ── */
  function inflate(src) {
    var out = new Uint8Array(src.length * 6 + 1024), op = 0, ip = 0, bb = 0, bc = 0;
    function grow(n) { if (op + n > out.length) { var o = new Uint8Array(Math.max(out.length * 2, op + n)); o.set(out); out = o; } }
    function bits(n) {
      while (bc < n) { if (ip >= src.length) throw 0; bb |= src[ip++] << bc; bc += 8; }
      var v = bb & ((1 << n) - 1); bb >>>= n; bc -= n; return v;
    }
    function build(lens, n) {   /* 回 { c: 每長度幾個, s: 依碼排序的符號 } */
      var c = new Uint16Array(16), s = new Uint16Array(n), off = new Uint16Array(16), i;
      for (i = 0; i < n; i++) c[lens[i]]++;
      c[0] = 0;
      for (i = 1; i < 16; i++) off[i] = off[i - 1] + c[i - 1];
      for (i = 0; i < n; i++) if (lens[i]) s[off[lens[i]]++] = i;
      return { c: c, s: s };
    }
    function sym(h) {
      var code = 0, first = 0, idx = 0;
      for (var l = 1; l < 16; l++) {
        code |= bits(1); var cnt = h.c[l];
        if (code - first < cnt) return h.s[idx + code - first];
        idx += cnt; first = (first + cnt) << 1; code <<= 1;
      }
      throw 0;
    }
    var LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258],
        LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0],
        DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577],
        DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13],
        CL = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
    var fl = new Uint8Array(288), fd = new Uint8Array(30), i;
    for (i = 0; i < 144; i++) fl[i] = 8; for (; i < 256; i++) fl[i] = 9; for (; i < 280; i++) fl[i] = 7; for (; i < 288; i++) fl[i] = 8;
    for (i = 0; i < 30; i++) fd[i] = 5;
    var FL = build(fl, 288), FD = build(fd, 30), last, type;
    do {
      last = bits(1); type = bits(2);
      if (type === 0) {
        bb = 0; bc = 0;
        if (ip + 4 > src.length) throw 0;
        var len = src[ip] | src[ip + 1] << 8; ip += 4;
        if (ip + len > src.length) throw 0;
        grow(len); out.set(src.subarray(ip, ip + len), op); op += len; ip += len;
      } else if (type === 1 || type === 2) {
        var HL = FL, HD = FD;
        if (type === 2) {
          var hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, cl = new Uint8Array(19);
          for (i = 0; i < hc; i++) cl[CL[i]] = bits(3);
          var HC = build(cl, 19), ll = new Uint8Array(hl + hd), k = 0;
          while (k < hl + hd) {
            var s = sym(HC);
            if (s < 16) ll[k++] = s;
            else {
              var rep = 0, val = 0;
              if (s === 16) { if (!k) throw 0; val = ll[k - 1]; rep = 3 + bits(2); }
              else if (s === 17) rep = 3 + bits(3);
              else rep = 11 + bits(7);
              if (k + rep > hl + hd) throw 0;
              while (rep--) ll[k++] = val;
            }
          }
          HL = build(ll.subarray(0, hl), hl); HD = build(ll.subarray(hl), hd);
        }
        for (;;) {
          var s2 = sym(HL);
          if (s2 < 256) { grow(1); out[op++] = s2; }
          else if (s2 === 256) break;
          else {
            s2 -= 257; if (s2 > 28) throw 0;
            var L = LB[s2] + bits(LE[s2]), dsym = sym(HD);
            if (dsym > 29) throw 0;
            var D = DB[dsym] + bits(DE[dsym]);
            if (D > op) throw 0;
            grow(L);
            for (var q = 0; q < L; q++, op++) out[op] = out[op - D];
          }
        }
      } else throw 0;
    } while (!last);
    return out.subarray(0, op);
  }

  function b64(s) { var r = atob(s), u = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; }
  function open(hex) {   /* 鑰匙不對回 null */
    if (!/^[0-9a-f]{64}$/.test(hex || '')) return null;
    var kb = new Uint8Array(32), body = b64(E.ct); for (var i = 0; i < 32; i++) kb[i] = parseInt(hex.substr(2 * i, 2), 16);
    ctr(expand(kb), b64(E.iv), body);
    try { var t = new TextDecoder('utf-8').decode(inflate(body)); return t.slice(0, 8) === 'RAYOAQ1\n' ? JSON.parse(t.slice(8)) : null; } catch (e) { return null; }
  }
  var BTN = '<button type="button" class="aq-lock-btn" onclick="event.stopPropagation();RAYO_AQ.ask()" style="font:inherit;padding:.35em 1em;border-radius:.6em;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer">輸入 A卷密碼</button>';
  function stub(n) {
    var a = []; for (var i = 1; i <= n; i++) a.push({ n: i, ans: '🔒', stem: '🔒 A卷已上鎖　' + BTN, opts: [], exp: '', trans: '', per: {}, psg: '', need_img: false });
    return { aQuiz: a, aHand: { title: '🔒 A卷已上鎖', secs: [{ h: BTN, items: [] }] } };
  }
  function put(o, v) { Object.keys(o).forEach(function (k) { delete o[k]; }); Object.assign(o, v); }
  function fill(L, d) {
    if (d.aQuiz) d.aQuiz.forEach(function (q, i) { if (L.aQuiz[i]) put(L.aQuiz[i], q); else L.aQuiz.push(q); });
    if (d.aHand) put(L.aHand, d.aHand);
  }
  function attach(list) {   /* list＝TB_LESSONS；重複呼叫沒關係（手機一課一課載） */
    (list || []).forEach(function (p) {
      var k = p[0], L = p[1]; if (!E.n[k] || REG[k] === L) return;
      var s = stub(E.n[k]); L.aQuiz = s.aQuiz; L.aHand = s.aHand; REG[k] = L;
      if (DATA && DATA[k]) fill(L, DATA[k]);
    });
  }
  function norm(p) { return String(p || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function unlock(pass) {   /* 回 Promise<true/false> */
    if (!window.crypto || !crypto.subtle) return Promise.reject(new Error('這個瀏覽器不支援解密，請用 Safari 或 Chrome 打開'));
    return crypto.subtle.importKey('raw', new TextEncoder().encode(norm(pass)), 'PBKDF2', false, ['deriveBits']).then(function (b) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: b64(E.salt), iterations: E.iter, hash: 'SHA-256' }, b, 256);
    }).then(function (buf) {
      var hex = [].map.call(new Uint8Array(buf), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''), d = open(hex);
      if (!d) return false;
      DATA = d; try { localStorage.setItem(KEY, hex); } catch (e) {}
      Object.keys(REG).forEach(function (k) { if (d[k]) fill(REG[k], d[k]); });
      window.dispatchEvent(new Event('rayo-aq')); return true;
    });
  }
  function ask() {
    var p = prompt('輸入 A卷密碼（這台裝置只要輸入一次；公用電腦用完請按「鎖上」）'); if (!p || !p.trim()) return;
    unlock(p).then(function (ok) { if (!ok) alert('密碼不對，請再確認一次。'); }, function (e) { alert(e.message || '解不開，請再試一次'); });
  }
  function lock() { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); }

  var saved = ''; try { saved = localStorage.getItem(KEY) || ''; } catch (e) {}
  if (saved) { DATA = open(saved); if (!DATA) try { localStorage.removeItem(KEY); } catch (e) {} }   /* 換過密碼：清掉舊鑰匙，重新輸入 */
  window.RAYO_AQ = { attach: attach, ask: ask, unlock: unlock, lock: lock, on: function () { return !!DATA; } };
  attach(window.TB_LESSONS);
  window.addEventListener('rayo-aq', function () { if (typeof window.wkRenderCurrent === 'function') window.wkRenderCurrent(); });
})();

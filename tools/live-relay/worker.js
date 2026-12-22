/* 講稿同步中繼站（Cloudflare Worker＋Durable Object，2026-12-03 老師：連線要 0.2 秒）
   ・只做兩件事，格式與成績系統 Apps Script 的 liveSet／liveGet（gr-21）完全相同，網頁只要換網址：
       POST {action:'liveSet', pw, pos:{k,i,n,id,h}} → {ok, api, t}
       POST {action:'liveGet'}                       → {ok, api, pos, now}
   ・只存「平板目前在哪一頁」，不存講稿內容、不存學生資料。
   ・liveSet 要登記密碼：中繼站不存密碼，第一次收到某個密碼時拿去問 Apps Script（action 'check'），
     對了就把它的 SHA-256 記 12 小時（之後同一個密碼不用再問，0.1 秒內完成）。10 分鐘錯 20 次就暫停。
   ・手機另開一條 WebSocket（GET /ws）：平板一送位置，中繼站立刻推給手機（不用等手機來問），約 0.1 秒。
     手機每 30 秒送 'ping'，中繼站自動回 'pong'（不會叫醒物件、不算用量）。
   ・V345（老師 12/22「手機遙控器」）relay-2：手機 → 平板。
       平板開 WebSocket（GET /ws?role=pad&cid=<這次開網頁的代號>）等指令；送位置時多帶同一個 cid，中繼站記住「最後送位置的是哪一台」。
       手機 POST {action:'cmd', pw, cmd} → {ok, n}：要登記密碼；只轉給那一台平板（別台開著的網站不會動）；n＝送到幾條連線，0＝平板沒接上。
       指令只當場轉送、不儲存，平板斷線時的指令不會之後才補做。
   ・Apps Script 仍照樣收平板送的位置（平板兩邊都送），中繼站壞了手機會自動改問 Apps Script。 */

const API = 'relay-2';
const GS_URL = 'https://script.google.com/macros/s/AKfycbxfJoT1iS5tIzXtShetthjspMQ-yUwgUkiPfWc2nBEDNwYgs49u87eKvAJo5x73k7K1/exec';
const OK_TTL = 12 * 3600 * 1000, FAIL_WIN = 10 * 60 * 1000, FAIL_MAX = 20;
const ORIGINS = /^https:\/\/rayo0113\.github\.io$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin && ORIGINS.test(origin) ? origin : 'https://rayo0113.github.io',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}
function json(obj, origin) {
  return new Response(JSON.stringify(obj), { headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, cors(origin)) });
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (req.headers.get('Upgrade') === 'websocket') {
      if (!ORIGINS.test(origin)) return new Response('forbidden', { status: 403 });
      return env.LIVE.get(env.LIVE.idFromName('main')).fetch(req);
    }
    if (req.method === 'GET') return json({ ok: true, api: API, msg: '講稿同步中繼站運作中' }, origin);
    if (req.method !== 'POST') return json({ ok: false, error: '不支援' }, origin);
    let body = '';
    try { body = await req.text(); } catch (e) {}
    if (body.length > 4000) return json({ ok: false, error: '太大' }, origin);
    const stub = env.LIVE.get(env.LIVE.idFromName('main'));
    const r = await stub.fetch('https://live/', { method: 'POST', body });
    return json(await r.json(), origin);
  }
};

function cidOf(s) { return String(s || '').replace(/[^\w-]/g, '').slice(0, 24); }

async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

export class LivePos {
  constructor(state, env) {
    this.state = state; this.env = env; this.pos = undefined; this.pad = undefined; this.okPw = new Map(); this.fails = [];
    try { state.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); } catch (e) {}
  }

  async getPos() {
    if (this.pos === undefined) this.pos = (await this.state.storage.get('pos')) || null;
    return this.pos;
  }

  async getPad() {
    if (this.pad === undefined) this.pad = (await this.state.storage.get('pad')) || '';
    return this.pad;
  }

  async pwOk(pw) {
    if (!pw) return false;
    if (this.env.TEST_PW && String(pw) === this.env.TEST_PW) return true;   /* 只有本機測試（wrangler dev --var TEST_PW:…）才有；正式站沒設 */
    const h = await sha('live|' + String(pw)), now = Date.now();
    let exp = this.okPw.get(h);
    if (exp === undefined) { exp = (await this.state.storage.get('ok:' + h)) || 0; this.okPw.set(h, exp); }   /* 物件休眠後記憶體會清空，所以也存一份 */
    if (exp > now) return true;
    this.fails = this.fails.filter(t => now - t < FAIL_WIN);
    if (this.fails.length >= FAIL_MAX) return false;
    let ok = false;
    try {
      const r = await fetch(GS_URL, { method: 'POST', body: JSON.stringify({ action: 'check', pw: String(pw) }), redirect: 'follow' });
      const d = await r.json();
      ok = !!(d && d.admin);
    } catch (e) { return false; }   /* Apps Script 連不上不算錯一次 */
    if (ok) { this.okPw.set(h, now + OK_TTL); this.state.storage.put('ok:' + h, now + OK_TTL); } else this.fails.push(now);
    return ok;
  }

  async fetch(req) {
    if (req.headers.get('Upgrade') === 'websocket') {
      const pair = new WebSocketPair(), u = new URL(req.url), cid = cidOf(u.searchParams.get('cid'));
      if (u.searchParams.get('role') === 'pad' && cid) {   /* 平板只等指令，不收位置 */
        this.state.acceptWebSocket(pair[1], ['pad', 'c:' + cid]);
        return new Response(null, { status: 101, webSocket: pair[0] });
      }
      this.state.acceptWebSocket(pair[1]);
      pair[1].send(JSON.stringify({ ok: true, api: API, pos: await this.getPos(), now: Date.now() }));   /* 一接上就給目前位置 */
      return new Response(null, { status: 101, webSocket: pair[0] });
    }
    let q = {};
    try { q = JSON.parse(await req.text() || '{}'); } catch (e) { return Response.json({ ok: false, error: '格式錯誤' }); }
    if (q.action === 'liveGet') {
      const p = await this.getPos();
      return Response.json({ ok: true, api: API, pos: p, now: Date.now() });
    }
    if (q.action === 'liveSet') {
      if (!(await this.pwOk(q.pw))) return Response.json({ ok: false, error: '密碼錯誤或未登入', auth: false });
      const lp = q.pos || {};
      /* 欄位與長度限制同 Apps Script gr-21 */
      const pos = { k: String(lp.k || '').slice(0, 60), i: +lp.i || 0, n: +lp.n || 0, id: String(lp.id || '').slice(0, 80), h: String(lp.h || '').slice(0, 80), t: Date.now() };
      this.pos = pos;
      this.state.storage.put('pos', pos);   /* 不等寫完就回（同一個物件內寫入順序有保證） */
      const cid = cidOf(q.cid);
      if (cid !== await this.getPad()) { this.pad = cid; this.state.storage.put('pad', cid); }
      const msg = JSON.stringify({ ok: true, api: API, pos: pos, now: pos.t }), pads = new Set(this.state.getWebSockets('pad'));
      for (const ws of this.state.getWebSockets()) { if (pads.has(ws)) continue; try { ws.send(msg); } catch (e) {} }
      return Response.json({ ok: true, api: API, t: pos.t });
    }
    if (q.action === 'cmd') {
      if (!(await this.pwOk(q.pw))) return Response.json({ ok: false, error: '密碼錯誤或未登入', auth: false });
      const c = q.cmd || {}, s = (x, n) => String(x == null ? '' : x).slice(0, n);
      if (!/^(next|prev|tap|go)$/.test(c.c)) return Response.json({ ok: false, error: '不明的指令' });
      const pad = await this.getPad();
      const msg = JSON.stringify({ cmd: { c: c.c, q: s(c.q, 24), k: s(c.k, 60), id: s(c.id, 80), sub: s(c.sub, 40), a: s(c.a, 40), step: +c.step || 0, off: c.off ? 1 : 0 } });
      let n = 0;
      if (pad) for (const ws of this.state.getWebSockets('c:' + pad)) { try { ws.send(msg); n++; } catch (e) {} }
      return Response.json({ ok: true, api: API, n });
    }
    return Response.json({ ok: false, error: '不明的動作：' + q.action });
  }

  async webSocketMessage(ws, m) { if (m === 'ping') ws.send('pong'); }
  async webSocketClose(ws, code) { try { ws.close(code === 1005 ? 1000 : code, 'bye'); } catch (e) {} }
  async webSocketError(ws) { try { ws.close(1011, 'error'); } catch (e) {} }
}

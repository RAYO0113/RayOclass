# 講稿同步中繼站（rayo-live）

2026-12-03 老師要求「連線速度 0.2 秒」。平板換頁 → 手機講稿跟著跳，原本走成績系統 Apps Script（每次 1.2～2.9 秒），
改走 Cloudflare Worker＋Durable Object，平板一送、中繼站立刻用 WebSocket 推給手機（本機實測 0.10～0.16 秒）。

- 只存「平板目前在哪一頁」（k/i/n/id/h，同 Apps Script gr-21），**不存講稿內容、不存學生資料、不存密碼**。
- 送位置要登記密碼：中繼站拿去問 Apps Script `check`，對了記住它的 SHA-256 12 小時。
- Apps Script 照樣收一份（平板兩邊都送）；中繼站連不上時手機自動改問 Apps Script，30 秒後再試中繼站。
- 用 Cloudflare 免費方案就夠（Workers／Durable Objects 每天各 10 萬次；一堂課約幾百次）。

## 檔案
| 檔 | 用途 |
|---|---|
| `worker.js` | 中繼站程式（Worker＋Durable Object `LivePos`） |
| `wrangler.toml` | Cloudflare 設定（名稱 `rayo-live`、Durable Object 綁定） |
| `package.json` | 只裝 wrangler（`npm install`；`node_modules/` 不進倉庫） |

網頁端：`src/js/186_v217-tnote-js.js`（平板送）、`tn/index.html`（手機收）的 `LIVE_URL`。**空白＝還沒架好，照舊只走 Apps Script。**

## 第一次架設（要老師自己做的只有 ①②）
1. 老師註冊 Cloudflare 免費帳號（https://dash.cloudflare.com/sign-up），信箱驗證。
2. 在這個資料夾執行 `npx wrangler login`，瀏覽器跳出 Cloudflare 授權頁 → 老師按 Allow。
3. `npx wrangler deploy` → 印出網址 `https://rayo-live.<帳號子網域>.workers.dev`。
4. 把網址（結尾加 `/`）填進 `186_v217-tnote-js.js` 與 `tn/index.html` 的 `LIVE_URL`，`python tools/build.py`，推暫存分支 → 老師試 → 併 main。
5. 驗收：`curl https://rayo-live.….workers.dev/` 回 `講稿同步中繼站運作中`；平板翻頁、手機講稿「開始上課」看跟不跟得上。

## 本機測試
`.claude/launch.json` 的 `relay`（port 8787，`--var TEST_PW:localtest123`）。網頁在 localhost 會自動改連 `http://127.0.0.1:8787/`，
平板在 localhost 的 `gr_pw_v1` 設成 `"localtest123"` 才會送；本機不送 Apps Script 備援（免得假密碼算進後台錯誤次數）。
`TEST_PW` 只在本機有，正式站沒有設定。

## 改程式後
`npx wrangler deploy` 重新部署（網址不變）。

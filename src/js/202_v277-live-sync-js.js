(function () {
  /* V277（老師 12/2「我今天上冷一忠 上到要講新樂府運動 冷一孝也是 為什麼上課紀錄都沒有跟上」——在電腦的「班級進度」看）
     原因：上課中的那一節只存在 iPad 的 tp_live（不同步），要等下課後 iPad 再打開網站才結算進 tp_hist、才上雲端；
     iPad 下課就鎖螢幕 → 電腦一直看不到今天的課。
     改：上課中每 60 秒（進度有變才寫）、以及 iPad 鎖螢幕／切走／關頁時，呼叫 078 的 V82.flushLive() 把這一節先寫進 tp_hist，
     122 雲端同步就會上傳；鎖螢幕、切走時不等 2.5 秒，直接叫同步上傳。電腦端照舊每 2 分鐘、回到分頁時下載。
     兩台都改過 tp_hist 時，122 改成依每一節的 id 合併（不再整包誰新誰贏）。 */
  var V = window.V82; if (!V || !V.flushLive) return;
  function flush(now) {
    var w = false; try { w = V.flushLive(); } catch (e) {}
    if (w && now && window.V107SYNC && window.V107SYNC.push) { try { window.V107SYNC.push(); } catch (e) {} }
    return w;
  }
  setInterval(function () { if (!document.hidden) flush(false); }, 60000);
  document.addEventListener('visibilitychange', function () { if (document.hidden) flush(true); });
  window.addEventListener('pagehide', function () { flush(true); });
  window.V277LIVE = { flush: flush };
})();

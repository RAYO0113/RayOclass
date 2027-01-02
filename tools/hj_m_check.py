# -*- coding: utf-8 -*-
"""學生手機版課文（hj/m.html）檢查：python tools/hj_m_check.py taohua
課文、語譯、句意、修辭、字義、提問、講義、詩文對照和課檔逐項比對；確認沒有課本注釋、出版社名；五種寬度字級不超寬、注音不疊。"""
import sys, os, re, json, html, subprocess, tempfile, threading, functools, http.server
sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EDGE = next(p for p in (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe', r'C:\Program Files\Microsoft\Edge\Application\msedge.exe') if os.path.exists(p))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer.request_queue_size = 128
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=sv.serve_forever, daemon=True).start()
fail = 0
for k in sys.argv[1:] or ['taohua']:
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
        r = subprocess.run([EDGE, '--headless=new', '--disable-gpu', '--user-data-dir=' + d, '--window-size=900,900', '--virtual-time-budget=40000', '--dump-dom', f'http://127.0.0.1:{sv.server_address[1]}/tools/hj_m_check.html?l={k}'], capture_output=True, timeout=100)
    m = re.search(r'id="out">@@(.*?)@@', r.stdout.decode('utf-8', 'replace'), re.S)
    if not m: print(f'✗ {k}：檢查沒有跑完'); fail = 1; continue
    o = json.loads(html.unescape(m.group(1))); fail |= bool(o['bad'])
    print(('✗' if o['bad'] else '✓'), k, f"錯誤 {len(o['bad'])}"); [print('  錯誤', x) for x in o['bad']]; [print('  ', x) for x in o['info']]
sys.exit(fail)

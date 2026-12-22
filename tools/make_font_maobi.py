# 首頁、封面課名用的毛筆字（莫大毛筆 Bakudai Bold，SIL OFL 1.1，作者 max32002，源自青柳衡山毛筆）。
# 用法：python tools/make_font_maobi.py <Bakudai-Bold.ttf>（教學系統專案 tools/fonts/莫大毛筆/）
# 輸出：fonts/raymaobi.woff2。OFL 規定改作後不能沿用原字型名，所以子集改名 RayMaobi；授權檔 fonts/OFL-Bakudai.txt。
# 新增課文時把課名加進 220_v346-moyun-js.js 的 M 或 src/js 的課名清單，再重跑；缺字會直接停下來。
import io, os, re, sys, glob
from fontTools import subset
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
chars = set('瑞媛的國文教學')
main = io.open(os.path.join(ROOT, 'src/js/015_main.js'), encoding='utf-8').read()
for f in ['src/js/015_main.js', 'src/js/018_main.js'] + sorted(glob.glob(os.path.join(ROOT, 'src/js/*order-cover*.js')) + glob.glob(os.path.join(ROOT, 'src/js/*prose-list*.js')) + glob.glob(os.path.join(ROOT, 'src/js/171_*.js')) + glob.glob(os.path.join(ROOT, 'src/js/220_*.js'))):
    t = io.open(os.path.join(ROOT, f), encoding='utf-8').read()
    for m in re.finditer(r'''(?:WK_14|WK_EXTRA|WK_PROSE)\b[^;]*;''', t): chars.update(c for c in m.group(0) if ord(c) > 0x2E7F)
    if '220_' in f: chars.update(c for c in t if 0x3400 <= ord(c) <= 0x9FFF)
opt = subset.Options(); opt.flavor = 'woff2'; opt.layout_features = []; opt.notdef_outline = True
font = subset.load_font(sys.argv[1], opt)
miss = [c for c in chars if 0x3400 <= ord(c) <= 0x9FFF and ord(c) not in font.getBestCmap()]
if miss: raise SystemExit('毛筆字型缺字：' + ''.join(miss))
s = subset.Subsetter(opt); s.populate(text=''.join(sorted(chars))); s.subset(font)
for r in font['name'].names:
    if r.nameID in (1, 3, 4, 6, 16): r.string = 'RayMaobi'
out = os.path.join(ROOT, 'fonts/raymaobi.woff2'); subset.save_font(font, out, opt)
print(out, os.path.getsize(out) // 1024, 'KB', len(chars), '字')

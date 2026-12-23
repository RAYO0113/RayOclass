# 首頁、封面課名用的毛筆字。V353（老師 12/24：原本的莫大毛筆「有點拙氣、不夠霸氣」）改用正風毛筆 Bold（行書），缺字用莫大毛筆 Bold 補。
#   兩套都是 SIL OFL 1.1，作者 max32002，源自青柳衡山毛筆。字形來自原字型，只做兩件事：瘦的字加重到一致的墨量、小的字放大到差不多的字面。
# 用法：python tools/make_font_maobi.py <正風毛筆字體-Bold.ttf> <莫大毛筆字體-Bold.ttf>（需要 fonttools、brotli、skia-pathops）
# 輸出：fonts/raymaobi.woff2。OFL 規定改作後不能沿用原字型名，所以改名 RayMaobi；授權檔 fonts/OFL-Bakudai.txt、fonts/OFL-Masafont.txt。
# 新增課文時把課名加進 220_v346-moyun-js.js 的 M 或 src/js 的課名清單，再重跑；缺字會直接停下來。
import io, os, re, sys, glob
from fontTools.ttLib import TTFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
import pathops
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
INK, WMAX, FACE, SMAX = .335, .05, .97, 1.2    # 目標墨量（墨／字面框）、最多加粗（字身比例）、目標字面、最多放大
CLEAR = '干漁'    # 正風寫得容易認錯的字（干像牛、漁的水旁不清楚）→ 用莫大的字形加重
chars = set('瑞媛的國文教學')
for f in ['src/js/015_main.js', 'src/js/018_main.js'] + sorted(glob.glob(os.path.join(ROOT, 'src/js/*order-cover*.js')) + glob.glob(os.path.join(ROOT, 'src/js/*prose-list*.js')) + glob.glob(os.path.join(ROOT, 'src/js/171_*.js')) + glob.glob(os.path.join(ROOT, 'src/js/220_*.js'))):
    t = io.open(os.path.join(ROOT, f), encoding='utf-8').read()
    for m in re.finditer(r'''(?:WK_14|WK_EXTRA|WK_PROSE)\b[^;]*;''', t): chars.update(c for c in m.group(0) if ord(c) > 0x2E7F)
    if '220_' in f: chars.update(c for c in t if 0x3400 <= ord(c) <= 0x9FFF)
chars = sorted(c for c in chars if 0x3400 <= ord(c) <= 0x9FFF)
src = [TTFont(p) for p in sys.argv[1:3]]
UPM, out, miss, alt = 1000, {}, [], []
for c in chars:
    f = next((x for x in (src[::-1] if c in CLEAR else src) if ord(c) in x.getBestCmap()), None)
    if not f: miss.append(c); continue
    if f is not src[0]: alt.append(c)
    gs = f.getGlyphSet(); k = UPM / f['head'].unitsPerEm
    p = pathops.Path(); gs[f.getBestCmap()[ord(c)]].draw(TransformPen(p.getPen(glyphSet=gs), (k, 0, 0, k, 0, 0))); p.simplify(fix_winding=True)
    def fat(w):
        q = pathops.Path(p)
        if w < 1: return q
        s = pathops.Path(p); s.stroke(w, pathops.LineCap.ROUND_CAP, pathops.LineJoin.ROUND_JOIN, 4); s.convertConicsToQuads()
        return pathops.op(q, s, pathops.PathOp.UNION)
    def ink(q):
        a, b, x, y = q.bounds; return abs(q.area) / ((x - a) * (y - b))
    w = 0
    while w < WMAX * UPM and ink(fat(w)) < INK: w += 4
    q = fat(w); a, b, x, y = q.bounds; s = max(1, min(SMAX, FACE * UPM / max(x - a, y - b)))
    pen = TTGlyphPen(None); q.draw(TransformPen(Cu2QuPen(pen, 1.0), (s, 0, 0, s, UPM / 2 - s * (a + x) / 2, 380 - s * (b + y) / 2))); out[c] = pen.glyph()
if miss: raise SystemExit('毛筆字型缺字：' + ''.join(miss))
names = ['.notdef'] + ['u%04X' % ord(c) for c in chars]
fb = FontBuilder(UPM, isTTF=True); fb.setupGlyphOrder(names); fb.setupCharacterMap({ord(c): 'u%04X' % ord(c) for c in chars})
fb.setupGlyf(dict({'.notdef': TTGlyphPen(None).glyph()}, **{'u%04X' % ord(c): out[c] for c in chars}))
fb.setupHorizontalMetrics({n: (UPM, fb.font['glyf'][n].xMin if hasattr(fb.font['glyf'][n], 'xMin') else 0) for n in names})
fb.setupHorizontalHeader(ascent=880, descent=-120); fb.setupOS2(sTypoAscender=880, sTypoDescender=-120, usWinAscent=950, usWinDescent=200)
fb.setupNameTable({'familyName': 'RayMaobi', 'styleName': 'Regular', 'copyright': 'Derived from Masafont and Bakudai (max32002; Aoyagi Kouzan). SIL OFL 1.1', 'licenseInfoURL': 'http://scripts.sil.org/OFL'}); fb.setupPost()
fb.font.flavor = 'woff2'; o = os.path.join(ROOT, 'fonts/raymaobi.woff2'); fb.font.save(o)
print(o, os.path.getsize(o) // 1024, 'KB', len(chars), '字；莫大補字：' + ''.join(alt))

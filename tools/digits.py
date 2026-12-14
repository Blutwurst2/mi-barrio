# Erzeugt eine kleine Ziffern-Schrift (0–9 und €) mit eindeutigen Pixel-Formen.
# Sie wird per unicode-range vor „Pixelify Sans“ gelegt, deren 2/5 leicht wie 8/S aussehen.
# Aufruf: python3 tools/digits.py  (braucht fonttools und brotli)
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

G = {
    'zero':  ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
    'one':   ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
    'two':   ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
    'three': ['.###.', '#...#', '....#', '..##.', '....#', '#...#', '.###.'],
    'four':  ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
    'five':  ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
    'six':   ['..##.', '.#...', '#....', '####.', '#...#', '#...#', '.###.'],
    'seven': ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
    'eight': ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
    'nine':  ['.###.', '#...#', '#...#', '.####', '....#', '...#.', '.##..'],
    'Euro':  ['..###', '.#...', '####.', '.#...', '####.', '.#...', '..###'],
}
CODES = {'zero': 0x30, 'one': 0x31, 'two': 0x32, 'three': 0x33, 'four': 0x34, 'five': 0x35, 'six': 0x36, 'seven': 0x37, 'eight': 0x38, 'nine': 0x39, 'Euro': 0x20AC}


def build(weight, adv, px, bold, out):
    top, bottom = 631, -12
    rh = (top - bottom) / 7
    order = ['.notdef'] + list(G)
    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap({v: k for k, v in CODES.items()})
    glyphs, metrics = {}, {}
    pen = TTGlyphPen(None)
    glyphs['.notdef'] = pen.glyph(); metrics['.notdef'] = (adv, 0)
    for name, rows in G.items():
        pen = TTGlyphPen(None)
        for r, row in enumerate(rows):
            y1 = round(top - r * rh); y0 = round(top - (r + 1) * rh) - (10 if r < 6 else 0)
            c = 0
            while c < len(row):
                if row[c] != '#': c += 1; continue
                s = c
                while c < len(row) and row[c] == '#': c += 1
                x0 = round(60 + s * px); x1 = round(60 + c * px + bold)
                pen.moveTo((x0, y0)); pen.lineTo((x0, y1)); pen.lineTo((x1, y1)); pen.lineTo((x1, y0)); pen.closePath()
        glyphs[name] = pen.glyph(); metrics[name] = (adv, 60)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=920, descent=-280)
    fb.setupNameTable({'familyName': 'MB Digits', 'styleName': 'Bold' if weight == 700 else 'Regular'})
    fb.setupOS2(sTypoAscender=920, sTypoDescender=-280, usWinAscent=920, usWinDescent=280, usWeightClass=weight)
    fb.setupPost()
    fb.font.flavor = 'woff2'
    fb.save(out)


build(400, 586, 93, 0, 'src/fonts/mb-digits-400.woff2')
build(700, 603, 93, 26, 'src/fonts/mb-digits-700.woff2')
print('ok')

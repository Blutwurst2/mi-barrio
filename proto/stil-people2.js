'use strict';
// =====================================================================
// Figuren, Variante 2: kantige Kopfform (abgeschrägte Ecken statt rund),
// erwachsenere Proportionen, kräftige dunkle Kontur, klare Innenlinien
// =====================================================================
// Kräftige, dunkle Kontur (auch für Tiere genutzt)
function outlineChar(src) {
  const w = src.width, h = src.height, sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  const P = painter(w + 2, h + 2), base = KA('#24161b');
  const op = (x, y) => x >= 0 && y >= 0 && x < w && y < h && sd[(y * w + x) * 4 + 3] > 110;
  for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) {
    if (op(x, y)) continue;
    let r = 0, g = 0, b = 0, n = 0;
    for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) if (op(x + dx, y + dy)) { const i = ((y + dy) * w + x + dx) * 4; r += sd[i]; g += sd[i + 1]; b += sd[i + 2]; n++; }
    if (n) P.px(x + 1, y + 1, mixC(lit([r / n, g / n, b / n], -0.7), base, 0.62));
  }
  const c = P.done(); c.getContext('2d').drawImage(src, 1, 1);
  return c;
}
const FIG2 = (() => {
  // Zeichen: S/s Haut · m Mund · E Auge · H/h/j Haar · C/c/l Oberteil · o Armlinie
  //          P/p Hose · q Gürtel/Schritt · B/b Schuh · k Sohle
  const FACE = [
    '', '', '', '',
    '....SSSSSSSS....',
    '...SSSSSSSSSS...',
    '...SSSSSSSSSS...',
    '...SSSSSSSSSS...',
    '...SSSSSSSSSs...',
    '...SSSSSSSSSs...',
    '...SSESSSSESs...',
    '...SSESSSSESs...',
    '...SSSSSSSSSs...',
    '...sSSSmmSSSs...',
    '....sSSSSSSs....',
    '......ssss......'
  ];
  const HAIR = {
    short: [
      '................',
      '....hHHHHHHh....',
      '...hHjjjHHHHh...',
      '..hHjHHHjjHHHh..',
      '..HjHHHHHHjHHh..',
      '..HHHHHHHHHHHh..',
      '..HHHHhHHHHHhh..',
      '..HHHh.hHHHhHh..',
      '..HHh...hHh..h..',
      '..Hh.........h..',
      '..h..........h..'
    ],
    side: [
      '................',
      '....hHHHHHHh....',
      '...hHHjjjjHHh...',
      '..hHjjHHHHjjHh..',
      '..HjHHHHHHHHjh..',
      '..HHHHHHHHHHHh..',
      '..HHhHHHHHHHHh..',
      '..HH.hhHHHHHHh..',
      '..Hh...hhHHHhh..',
      '..Hh.....hhHhh..',
      '..h..........h..'
    ],
    curly: [
      '................',
      '....hHHhHHHh....',
      '...hHjjHHjjHh...',
      '..hHjHHjHHHjHh..',
      '..HHHhHHHhHHjHh.',
      '.hHjHHHjHHHhHHh.',
      '.hHHHhHHHHjHHhh.',
      '.hHhHHhHHhHHHHh.',
      '.hHh.hHh..hHhHh.',
      '.hHh........hHh.',
      '.hHh........hHh.',
      '.hHh........hHh.',
      '..hHh......hHh..',
      '..hh........hh..'
    ],
    bald: [
      '', '',
      '.....SSSSSS.....',
      '....SjjSSSSs....',
      '...SjSSSSSSSs...',
      '...SSSSSSSSSs...',
      '..HSSSSSSSSSsh..',
      '..HH........hh..',
      '..HH........hh..',
      '..HH........hh..',
      '..Hh........hh..',
      '...h........h...'
    ]
  };
  const BODY = [ // Zeilen 16–31
    '...lCCCCCCCCc...',
    '..lCCCCCCCCCCc..',
    '..lCoCCCCCCocc..',
    '..lCoCCCCCCocc..',
    '..lCoCCCCCCocc..',
    '..lCoCCCCCCocc..',
    '..lCoCCCCCCocc..',
    '..lCoCCCCCCocc..',
    '..SSoqqqqqqoss..',
    '..SsPPPPPPPPss..',
    '....PPPPqPPp....',
    '....PPp..PPp....',
    '....PPp..PPp....',
    '....PPp..PPp....',
    '...BBBb..BBBb...',
    '...kkkk..kkkk...'
  ];
  const SIDE_HEAD = [ // Profil nach rechts, Zeilen 0–15
    '................',
    '......hHHHh.....',
    '.....hHjjHHh....',
    '....hHjHHjjHh...',
    '....hHHHHHHjHh..',
    '....hHHHHHHHHh..',
    '....hHHHHHHHHh..',
    '....hHHHHHHHhh..',
    '....hHHHHHhSSh..',
    '....hHHHHsSSSS..',
    '....hHHHSsSSES..',
    '....hHHHSsSSESS.',
    '....hHHhSSSSSS..',
    '.....hhsSSSSm...',
    '.......ssSSS....',
    '........sss.....'
  ];
  const SIDE_TORSO = [ // Zeilen 16–23
    '.....lCCCCc.....',
    '....lCCCCCCc....',
    '....lCCCCCCc....',
    '....lCCCCCCc....',
    '....lCCCCCCc....',
    '....lCCCCCCc....',
    '....lCCCCCCc....',
    '....qqqqqqqq....'
  ];
  const SIDE_LEGS = [ // Zeilen 24–31 je Laufbild
    ['....PPPPPPPP....', '....PPPp.PPPp...', '...pPPp...PPPp..', '...pPp.....PPp..', '..pPp......PPp..', '..BBb......BBBB.', '.kkkk......kkkkk', '................'],
    ['....PPPPPPPP....', '.....PPPPPPp....', '.....pPPPPPp....', '......PPPPp.....', '......PPPPp.....', '.....BBBBBBB....', '.....kkkkkkkk...', '................'],
    ['....PPPPPPPP....', '...pPPP..PPPp...', '..pPPp....pPPp..', '..pPp......pPp..', '..pPp......pPp..', '..BBBB....BBBB..', '..kkkkk...kkkkk.', '................'],
    ['....PPPPPPPP....', '.....PPPPPPp....', '.....pPPPPPp....', '......PPPPp.....', '......PPPP.p....', '.....BBBBBBpBb..', '.....kkkkkkk....', '................']
  ];
  const SIDE_ARM = [2, 0, -2, 0];

  function cols(sp) {
    const sk = KA(sp.skin), ha = KA(sp.hair), to = KA(sp.top), pa = KA(sp.pants || '#3a3f52'), sh = KA(sp.shoes || '#3a2a24');
    return {
      S: sk, s: lit(sk, -0.17), m: mixC(lit(sk, -0.24), KA('#9a4a44'), 0.35), E: KA('#22181a'), brow: lit(ha, -0.3),
      H: ha, h: lit(ha, -0.3), j: lit(ha, (ha[0] + ha[1] + ha[2]) < 200 ? 0.5 : 0.22),
      C: to, c: lit(to, -0.2), l: lit(to, 0.15), o: lit(to, -0.46),
      P: pa, p: lit(pa, -0.24), q: lit(pa, -0.5), B: sh, b: lit(sh, 0.22), k: lit(sh, -0.5),
      A: sp.apron ? KA(sp.apron) : null, a: sp.apron ? lit(KA(sp.apron), -0.22) : null,
      V: sp.vest ? KA(sp.vest) : null, v: sp.vest ? lit(KA(sp.vest), -0.28) : null,
      G: KA('#2a1d1a'), L: KA('#b8ccd2'), M: sp.moustache ? KA(sp.moustache) : null
    };
  }
  function layer(P, rows, pal, y0 = 0, x0 = 0) {
    rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch !== '.' && pal[ch]) P.px(x0 + i, y0 + j, pal[ch]); } });
  }
  function head(P, K, sp, blink) {
    const st = sp.hairStyle || 'short', face = FACE.slice();
    if (blink) { face[10] = '...SSSSSSSSSs...'; face[11] = '...SEESSSSEEs...'; }
    layer(P, face, K);
    if (st !== 'bald') { P.rect(4, 9, 2, 1, K.brow); P.rect(10, 9, 2, 1, K.brow); }
    layer(P, HAIR[st] || HAIR.short, K);
    if (st === 'bald') { P.rect(4, 9, 2, 1, lit(K.H, -0.15)); P.rect(10, 9, 2, 1, lit(K.H, -0.15)); }
    if (sp.glasses) {
      P.rect(3, 10, 10, 1, K.G);
      P.px(3, 11, K.G); P.px(4, 11, K.L); P.px(6, 11, K.L); P.px(9, 11, K.L); P.px(11, 11, K.L); P.px(12, 11, K.G);
      P.rect(4, 12, 3, 1, K.G); P.rect(9, 12, 3, 1, K.G);
      if (!blink) { P.px(5, 11, K.E); P.px(10, 11, K.E); }
    }
    if (sp.moustache) { P.rect(5, 13, 6, 1, K.M); P.rect(6, 12, 4, 1, lit(K.M, sp.hairStyle === 'bald' ? 0.08 : 0.25)); P.rect(7, 14, 2, 1, K.m); }
  }
  function body(P, K, sp, rows = BODY) {
    layer(P, rows, K, 16);
    if (sp.jacketOpen) {
      const inn = KA(sp.jacketOpen), id = lit(inn, -0.15);
      for (let y = 16; y < 24; y++) { P.px(7, y, inn); P.px(8, y, id); }
      P.px(6, 16, K.l); P.px(9, 16, K.c); P.px(6, 17, K.c); P.px(9, 17, K.o);
    }
    if (sp.collar) { const cl = KA(sp.collar); P.px(6, 16, cl); P.px(9, 16, lit(cl, -0.15)); P.px(7, 17, cl); P.px(8, 17, lit(cl, -0.15)); }
    if (sp.vest) {
      // Weste deckt den Rumpf, V-Ausschnitt oben, Ärmel bleiben Hemd
      for (let y = 16; y < 24; y++) {
        const open = y < 18 ? 2 : y < 20 ? 1 : 0;
        for (let x = 4; x <= 11; x++) { if (x >= 8 - open && x <= 7 + open) continue; P.px(x, y, x === 4 || x === 11 ? lit(K.V, -0.35) : x > 8 ? K.v : K.V); }
      }
      P.px(5, 16, lit(K.V, 0.2)); P.px(7, 21, KA('#c9a24a')); P.px(7, 23, KA('#c9a24a'));
    }
  }
  function apron(P, K, sp) {
    if (!sp.apron) return;
    if (sp.apronBib) { for (let y = 18; y < 24; y++) { P.rect(5, y, 6, 1, K.A); P.px(10, y, K.a); } P.px(5, 17, K.a); P.px(10, 17, K.a); P.rect(6, 20, 4, 1, K.a); }
    P.rect(4, 24, 8, 1, K.a); P.rect(4, 25, 8, 4, K.A); P.rect(10, 25, 2, 4, K.a); P.rect(4, 29, 8, 1, K.a);
  }
  function paper(P, K, y) {
    const pc = KA('#ece7da'), pt = KA('#8f897c');
    P.rect(1, y, 14, 9, pc); P.rect(1, y, 14, 1, lit(pc, 0.15)); P.rect(7, y, 1, 9, lit(pc, -0.2)); P.rect(1, y + 8, 14, 1, lit(pc, -0.12));
    for (let yy = y + 3; yy < y + 8; yy += 2) { P.rect(2, yy, 4, 1, pt); P.rect(9, yy, 5, 1, pt); }
    P.rect(2, y + 1, 4, 1, KA('#3a3a3a')); P.rect(9, y + 1, 3, 1, KA('#b83a3a')); P.rect(0, y + 3, 1, 2, K.S); P.rect(15, y + 3, 1, 2, K.s);
  }
  function personFront(sp, f = 0) {
    const P = painter(16, 32), K = cols(sp);
    body(P, K, sp); apron(P, K, sp);
    head(P, K, sp, f === 1);
    if (sp.tray) { // Tablett auf Hüfthöhe, Hände greifen von unten
      const t = KA('#c9ccd0'); P.rect(1, 23, 14, 1, lit(t, 0.18)); P.rect(1, 24, 14, 1, lit(t, -0.32));
      P.rect(2, 25, 2, 1, K.S); P.rect(12, 25, 2, 1, K.s);
      const cup = KA('#fbf8f2'); P.rect(4, 21, 3, 2, cup); P.px(7, 21, cup); P.px(4, 22, lit(cup, -0.12)); P.px(5, 21, KA('#5a3524'));
      const gl = KA('#e3b25a'); P.rect(10, 20, 2, 3, gl); P.px(10, 20, KA('#f6e3b0')); P.px(11, 22, lit(gl, -0.25));
    }
    if (sp.paper) paper(P, K, 17);
    return outlineChar(P.done());
  }
  function personSide(sp, f) {
    const P = painter(16, 32), K = cols(sp), bob = (f === 1 || f === 3) ? 1 : 0;
    layer(P, SIDE_LEGS[f], Object.assign({}, K, f === 2 ? { P: lit(K.P, -0.18), p: lit(K.p, -0.18) } : {}), 24);
    if (sp.pack) { const pk = KA(sp.pack); P.rect(2, 16 + bob, 3, 7, pk); P.rect(2, 16 + bob, 1, 7, lit(pk, 0.18)); P.rect(2, 22 + bob, 3, 1, lit(pk, -0.3)); }
    layer(P, SIDE_TORSO, K, 16 + bob);
    layer(P, SIDE_HEAD, K, bob);
    P.px(11, 9 + bob, K.brow); P.px(12, 9 + bob, K.brow);
    if (sp.hairStyle === 'pony') { const y = bob; P.rect(2, 7 + y, 2, 2, K.H); P.rect(2, 9 + y, 2, 4, K.h); P.px(3, 9 + y, K.H); P.px(2, 13 + y, K.h); P.px(4, 7 + y, KA('#b83a3a')); P.px(4, 8 + y, KA('#8a2a2a')); }
    const sw = SIDE_ARM[f], y = 17 + bob;
    for (let i = 0; i < 5; i++) { const ax = 7 + Math.round(sw * i / 5); P.rect(ax, y + i, 2, 1, i ? K.c : K.C); P.px(ax - 1, y + i, K.o); }
    P.rect(7 + sw, y + 5, 2, 2, K.s);
    return outlineChar(P.done());
  }
  function personSit(sp, f = 0) {
    const P = painter(16, 28), K = cols(sp);
    const rows = BODY.slice(0, 8).concat(['..SSPPPPPPPPss..', '..lPPPPqqPPPPp..', '...pPPp..pPPp...', '...BBBb..BBBb...']);
    body(P, Object.assign({}, K, { l: K.l }), sp, rows);
    head(P, K, sp, f === 1);
    if (sp.paper) paper(P, K, 16);
    return outlineChar(P.done());
  }
  function dogSide(f) {
    const top = [
      '..........hHh...',
      '.........hHHHH..',
      '.........HHHEHWW',
      'h........HHHHWWN',
      '.hh......hHHrr..',
      '..hHHHHHHHHHHh..',
      '..HHHWWWWWHHHh..',
      '..hHHHWWWWHHh...'
    ];
    const legs = f ? ['.hH.hH..hH.hH...', '.hH.hH..hH.hH...', '.kk.kk..kk.kk...'] : ['..hHH....hHH....', '..hHH....hHH....', '..kkk....kkk....'];
    const b = KA('#a8743e'), P = painter(16, 11);
    layer(P, top.concat(legs), { H: b, h: lit(b, -0.3), W: KA('#efe6d6'), E: KA('#22181a'), N: KA('#2a1d1a'), r: KA('#b83a3a'), k: lit(b, -0.5) });
    if (f) { P.clear(0, 3); P.px(0, 2, lit(b, -0.3)); }
    return outlineChar(P.done());
  }
  // Rasterprüfung: alle Zeilen 16 Zeichen
  [FACE, BODY, SIDE_HEAD, SIDE_TORSO, ...Object.values(HAIR), ...SIDE_LEGS].forEach(t => t.forEach(r => { if (r && r.length !== 16) console.warn('Rasterzeile', r.length, r); }));
  return { personFront, personSide, personSit, dogSide };
})();

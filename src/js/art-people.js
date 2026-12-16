'use strict';
// =====================================================================
// Figuren 16×32 (Fassung 1): vorn, hinten, seitlich, sitzend, Kinder
// frames[dir][fr] · dir 0 unten, 1 links, 2 oben, 3 rechts
// fr 0 Stand, 1/2 Schritt, 3 Blinzeln, 4/5 Zwischenschritt
// =====================================================================
const SKIN = ['#f3d2b6', '#e6b48e', '#c78a5f', '#8f5b3c', '#62402b'];
const HAIR = { black: '#2b1f1c', brown: '#5a3a26', chestnut: '#86532e', blond: '#cfa65e', red: '#a2462c', gray: '#a9a49c', white: '#e2ddd3' };
const WALK = [1, 4, 2, 5];

function normLook(l) {
  return Object.assign({}, l, {
    hairStyle: l.hairStyle || l.style || 'short',
    top: l.top || l.shirt || '#5a6a8a',
    skirt: l.skirt || (l.dress ? (l.top || l.shirt) : null)
  });
}
function personCols(sp) {
  const sk = KA(sp.skin), ha = KA(sp.hair), to = KA(sp.top), pa = KA(sp.pants || '#3a3f52'), sh = KA(sp.shoes || '#3a2a24');
  return {
    S: sk, s: lit(sk, -0.18), m: mixC(lit(sk, -0.25), KA('#9a4a44'), 0.45), E: KA('#22181a'), brow: lit(ha, -0.25),
    H: ha, h: lit(ha, -0.25), j: lit(ha, 0.2),
    C: to, c: lit(to, -0.2), cc: lit(to, -0.34), l: lit(to, 0.16),
    P: pa, p: lit(pa, -0.25), B: sh, b: lit(sh, 0.25),
    A: sp.apron ? KA(sp.apron) : null, a: sp.apron ? lit(KA(sp.apron), -0.2) : null
  };
}
// Körperraster: Erwachsene und Kinder (großer Kopf, kurzer Körper)
function layout(child) {
  return child ? { hy: 6, t0: 21, t1: 25, a0: 22, a1: 24, hand: 25, l0: 26, jl: 1, shoe: 30 }
    : { hy: 0, t0: 15, t1: 22, a0: 16, a1: 21, hand: 22, l0: 23, jl: 3, shoe: 30 };
}

// ---------- Kopf ----------
function headFront(P, K, sp, y, blink) {
  P.rect(5, 4 + y, 6, 1, K.S); P.rect(4, 5 + y, 8, 7, K.S); P.rect(5, 12 + y, 6, 1, K.S); P.rect(6, 13 + y, 4, 1, K.s);
  P.rect(11, 5 + y, 1, 7, K.s); P.px(10, 12 + y, K.s); P.px(3, 8 + y, K.s); P.px(3, 9 + y, K.s); P.px(12, 8 + y, K.s); P.px(12, 9 + y, lit(K.s, -0.1));
  if (blink) { P.px(6, 9 + y, K.E); P.px(9, 9 + y, K.E); }
  else { P.px(6, 8 + y, K.E); P.px(6, 9 + y, K.E); P.px(9, 8 + y, K.E); P.px(9, 9 + y, K.E); }
  P.px(5, 7 + y, K.brow); P.px(6, 7 + y, K.brow); P.px(9, 7 + y, K.brow); P.px(10, 7 + y, K.brow);
  P.px(8, 10 + y, K.s); P.px(7, 12 + y, K.m); P.px(8, 12 + y, K.m);
  P.rect(7, 14 + y, 2, 1, K.s);
  if (sp.beard) { const bc = KA(sp.beard); P.rect(4, 10 + y, 1, 2, bc); P.rect(11, 10 + y, 1, 2, lit(bc, -0.15)); P.rect(5, 11 + y, 6, 2, bc); P.rect(6, 13 + y, 4, 1, lit(bc, -0.15)); P.px(7, 12 + y, K.m); P.px(8, 12 + y, K.m); }
  if (sp.moustache) P.rect(6, 11 + y, 4, 1, KA(sp.moustache));
  if (sp.glasses) {
    const gc = KA('#3a2c28');
    P.rect(5, 8 + y, 3, 1, gc); P.rect(8, 8 + y, 3, 1, gc); P.px(5, 9 + y, gc); P.px(7, 9 + y, gc); P.px(8, 9 + y, gc); P.px(10, 9 + y, gc);
    P.px(6, 9 + y, blink ? K.E : KA('#a8c0c8')); P.px(9, 9 + y, blink ? K.E : KA('#a8c0c8'));
    if (!blink) { P.px(6, 8 + y, K.E); P.px(9, 8 + y, K.E); }
  }
}
function hairFront(P, K, st, y) {
  const H = K.H, h = K.h, j = K.j;
  if (st === 'bald') { P.rect(3, 6 + y, 2, 4, H); P.rect(11, 6 + y, 2, 4, h); P.px(4, 5 + y, H); P.px(11, 5 + y, h); P.px(6, 5 + y, lit(K.S, 0.25)); P.px(7, 5 + y, lit(K.S, 0.18)); return; }
  if (st === 'curly') {
    for (const [cx, cy, r] of [[5, 4, 2.4], [8, 3, 2.6], [11, 4, 2.4], [3.6, 7, 2], [12.4, 7, 2], [7, 5, 2], [3.5, 10, 1.6], [12.5, 10, 1.6]])
      for (let yy = -3; yy <= 3; yy++) for (let xx = -3; xx <= 3; xx++) if (xx * xx + yy * yy <= r * r) { const X = Math.round(cx + xx), Y = Math.round(cy + yy) + y; P.px(X, Y, (xx + yy < -1) ? j : (xx + yy > 1) ? h : H); }
    return;
  }
  P.rect(5, 2 + y, 6, 1, H); P.rect(4, 3 + y, 8, 1, H); P.rect(3, 4 + y, 10, 3, H);
  P.rect(3, 7 + y, 1, 2, H); P.rect(12, 7 + y, 1, 2, h); P.rect(11, 4 + y, 2, 3, h);
  P.px(5, 3 + y, j); P.px(6, 3 + y, j); P.px(4, 4 + y, j); P.rect(7, 6 + y, 4, 1, h); P.px(4, 7 + y, H);
  if (st === 'side') { P.rect(4, 6 + y, 3, 1, H); P.px(9, 6 + y, K.S); P.px(10, 6 + y, K.S); }
  if (st === 'long' || st === 'bob') {
    const len = st === 'long' ? 20 : 13;
    P.rect(2, 5 + y, 2, len - 4, H); P.rect(12, 5 + y, 2, len - 4, h); P.rect(4, 7 + y, 1, len - 8, H); P.rect(11, 7 + y, 1, len - 8, h);
    P.px(2, 5 + y + len - 4, h); P.px(13, 5 + y + len - 4, h);
  }
  if (st === 'bun') { P.rect(6, 0 + y, 4, 3, H); P.px(6, 0 + y, j); P.px(9, 2 + y, h); }
  if (st === 'pony') P.rect(12, 7 + y, 2, 5, h);
}
function hairBack(P, K, sp, y) {
  const st = sp.hairStyle, H = K.H, h = K.h, j = K.j;
  // Hinterkopf
  P.rect(5, 4 + y, 6, 1, K.S); P.rect(4, 5 + y, 8, 7, K.S); P.rect(5, 12 + y, 6, 1, K.s); P.rect(6, 13 + y, 4, 2, K.s);
  P.px(3, 8 + y, K.S); P.px(3, 9 + y, K.s); P.px(12, 8 + y, K.s); P.px(12, 9 + y, K.s);
  if (st === 'bald') {
    P.px(6, 5 + y, lit(K.S, 0.22)); P.px(7, 5 + y, lit(K.S, 0.15)); P.px(6, 6 + y, lit(K.S, 0.1));
    P.rect(3, 7 + y, 2, 3, H); P.rect(11, 7 + y, 2, 3, h); P.rect(4, 10 + y, 8, 1, H); P.rect(5, 11 + y, 6, 1, h); P.rect(9, 10 + y, 3, 1, h); P.px(3, 7 + y, j);
    return;
  }
  if (st === 'curly') {
    for (const [cx, cy, r] of [[5, 4, 2.4], [8, 3, 2.6], [11, 4, 2.4], [4, 7.5, 2.2], [12, 7.5, 2.2], [8, 7, 2.6], [5, 10.5, 2], [11, 10.5, 2], [8, 11, 1.8]])
      for (let yy = -3; yy <= 3; yy++) for (let xx = -3; xx <= 3; xx++) if (xx * xx + yy * yy <= r * r) { const X = Math.round(cx + xx), Y = Math.round(cy + yy) + y; P.px(X, Y, (xx + yy < -1) ? j : (xx + yy > 1) ? h : H); }
    return;
  }
  P.rect(5, 2 + y, 6, 1, H); P.rect(4, 3 + y, 8, 1, H); P.rect(3, 4 + y, 10, 6, H); P.rect(4, 10 + y, 8, 2, H);
  P.rect(10, 4 + y, 3, 6, h); P.rect(4, 11 + y, 8, 1, h);
  P.px(5, 3 + y, j); P.px(6, 3 + y, j); P.px(4, 4 + y, j); P.px(5, 5 + y, j); P.px(7, 6 + y, lit(H, 0.1)); P.px(8, 8 + y, h);
  if (st === 'long' || st === 'bob') {
    const end = st === 'long' ? 19 : 13;
    P.rect(3, 4 + y, 10, end - 4, H); P.rect(10, 4 + y, 3, end - 4, h); P.rect(4, end + y, 8, 1, H); P.rect(9, end + y, 3, 1, h);
    for (let k = 7; k < end; k++) { P.px(6, k + y, (k & 1) ? h : H); if (k > 9) P.px(8, k + y, h); }
    P.px(4, 5 + y, j); P.px(4, 6 + y, j); P.px(5, 4 + y, j); P.px(4, end + y, h);
  }
  if (st === 'bun') { P.rect(6, 0 + y, 4, 4, H); P.rect(8, 1 + y, 2, 3, h); P.px(6, 0 + y, j); P.rect(5, 11 + y, 6, 1, K.s); }
  if (st === 'pony') { P.px(7, 10 + y, KA('#b83a3a')); P.px(8, 10 + y, KA('#b83a3a')); P.rect(7, 11 + y, 2, 6, H); P.px(8, 12 + y, h); P.px(8, 14 + y, h); P.px(7, 17 + y, h); }
}

// ---------- Körper vorn / hinten ----------
// step: 0 Stand, 1 linkes Bein hoch, 2 rechtes Bein hoch
function legsFront(P, K, sp, L, step) {
  const lu = step === 1 ? 1 : 0, ru = step === 2 ? 1 : 0;
  if (sp.skirt) {
    const sk = KA(sp.skirt), skd = lit(sk, -0.22), sh = L.l0 + (L.jl > 1 ? 3 : 2);
    P.rect(4, L.l0, 8, sh - L.l0, sk); P.rect(3, sh, 10, 1, sk); P.rect(10, L.l0, 2, sh - L.l0, skd); P.rect(3, sh + 1, 10, 1, skd);
    P.rect(5, sh + 2, 2, L.shoe - sh - 2 - lu, K.S); P.rect(9, sh + 2, 2, L.shoe - sh - 2 - ru, K.s);
  } else {
    P.rect(4, L.l0, 8, L.jl, K.P); P.rect(11, L.l0, 1, L.jl, K.p);
    const y1 = L.l0 + L.jl;
    P.rect(4, y1, 3, L.shoe - y1 - lu, K.P); P.rect(9, y1, 3, L.shoe - y1 - ru, K.p); P.rect(6, y1, 1, L.shoe - y1 - lu, K.p);
    if (L.jl > 1) { P.px(7, y1 - 1, K.p); P.px(8, y1 - 1, K.p); }
    if (sp.shorts) { P.rect(4, y1 + 1, 3, L.shoe - y1 - 1 - lu, K.S); P.rect(9, y1 + 1, 3, L.shoe - y1 - 1 - ru, K.s); P.rect(4, y1, 3, 1, K.p); P.rect(9, y1, 3, 1, K.p); }
  }
  P.rect(3, L.shoe - lu, 4, 2, K.B); P.rect(9, L.shoe - ru, 4, 2, K.B); P.px(3, L.shoe - lu, K.b); P.px(9, L.shoe - ru, K.b);
}
function torso(P, K, L) {
  const th = L.t1 - L.t0;
  P.rect(5, L.t0, 6, 1, K.C); P.rect(4, L.t0 + 1, 8, th, K.C);
  P.rect(2, L.a0, 2, L.a1 - L.a0 + 1, K.C); P.rect(12, L.a0, 2, L.a1 - L.a0 + 1, K.c);
  P.px(3, L.t0, K.C); P.px(12, L.t0, K.c); P.rect(2, L.a0, 1, L.a1 - L.a0 + 1, K.l); P.rect(13, L.a0, 1, L.a1 - L.a0 + 1, K.cc);
  P.rect(4, L.t0 + 2, 1, th - 2, K.c); P.rect(11, L.t0 + 2, 1, th - 2, K.c); P.rect(10, L.t0 + 1, 1, th, K.c);
  P.rect(4, L.t1, 8, 1, lit(K.P, -0.15));
  P.rect(2, L.hand, 2, 2, K.S); P.rect(12, L.hand, 2, 2, K.s);
}
function bodyFront(P, K, sp, L, step) {
  legsFront(P, K, sp, L, step);
  torso(P, K, L);
  const t0 = L.t0, t1 = L.t1;
  P.px(5, t0 + 1, K.l); P.px(6, t0 + 1, K.l);
  if (sp.collar) { const cl = KA(sp.collar); P.px(6, t0, cl); P.px(9, t0, cl); P.px(7, t0 + 1, cl); P.px(8, t0 + 1, lit(cl, -0.15)); }
  else { P.px(7, t0, K.s); P.px(8, t0, K.s); }
  if (sp.jacketOpen) { const inn = KA(sp.jacketOpen); P.rect(7, t0, 2, t1 - t0, inn); P.px(8, t0 + 1, lit(inn, -0.1)); P.rect(7, t1 - 1, 2, 1, lit(inn, -0.2)); }
  if (sp.vest) { const v = KA(sp.vest), vd = lit(v, -0.25); P.rect(4, t0 + 1, 3, t1 - t0 - 1, v); P.rect(9, t0 + 1, 3, t1 - t0 - 1, vd); P.px(7, t0 + 3, v); P.px(8, t0 + 3, vd); P.px(7, t0 + 5, KA('#c9a24a')); }
  if (sp.apron) {
    const w = t0 + 4, e = L.l0 + 5;
    P.rect(4, w, 8, 1, K.a); P.rect(4, w + 1, 8, e - w, K.A); P.rect(10, w + 1, 2, e - w, K.a); P.rect(4, e, 8, 1, K.a);
    if (sp.apronBib) { P.rect(5, t0 + 1, 6, 4, K.A); P.rect(9, t0 + 1, 2, 4, K.a); P.px(5, t0, K.a); P.px(10, t0, K.a); }
  }
  if (sp.scarf) { const sc = KA(sp.scarf); P.rect(5, t0, 6, 2, sc); P.rect(6, t0 + 2, 2, 3, lit(sc, -0.15)); }
  if (sp.pack) { const pk = lit(KA(sp.pack), -0.15); P.rect(4, t0 + 1, 1, 5, pk); P.rect(11, t0 + 1, 1, 5, pk); }
  if (sp.bag) { const bg = KA(sp.bag), bd = lit(bg, -0.25), st = lit(bg, -0.4); for (let k = 0; k < 7; k++) P.px(5 + k, t0 + 1 + k, st); P.rect(10, t1 - 3, 5, 5, bg); P.rect(10, t1 - 3, 5, 1, lit(bg, 0.18)); P.rect(14, t1 - 2, 1, 4, bd); P.rect(10, t1 + 1, 5, 1, bd); P.px(12, t1 - 1, st); }
}
function bodyBack(P, K, sp, L, step) {
  legsFront(P, K, sp, L, step === 1 ? 2 : step === 2 ? 1 : 0);
  torso(P, K, L);
  const t0 = L.t0, t1 = L.t1;
  P.rect(7, t0 + 2, 2, t1 - t0 - 3, lit(K.C, -0.06));
  if (sp.vest) { const v = KA(sp.vest), vd = lit(v, -0.25); P.rect(4, t0 + 1, 8, t1 - t0 - 1, v); P.rect(10, t0 + 1, 2, t1 - t0 - 1, vd); }
  if (sp.apron) {
    const w = t0 + 4;
    P.rect(4, w, 8, 1, K.a); P.px(7, w, K.A); P.px(8, w, K.A); P.px(6, w + 1, K.A); P.px(9, w + 1, K.a); P.px(7, w + 1, K.a);
    P.rect(4, L.l0, 1, 5, K.a); P.rect(11, L.l0, 1, 5, lit(K.a, -0.1)); P.rect(4, w + 1, 1, L.l0 - w - 1, K.a); P.rect(11, w + 1, 1, L.l0 - w - 1, lit(K.a, -0.1));
    if (sp.apronBib) { P.px(5, t0 + 1, K.a); P.px(6, t0 + 2, K.a); P.px(10, t0 + 1, K.a); P.px(9, t0 + 2, K.a); }
  }
  if (sp.scarf) { const sc = KA(sp.scarf); P.rect(5, t0, 6, 2, sc); }
  if (sp.pack) { const pk = KA(sp.pack); P.rect(4, t0 + 1, 8, 7, pk); P.rect(4, t0 + 1, 8, 1, lit(pk, 0.18)); P.rect(4, t0 + 4, 8, 1, lit(pk, -0.2)); P.rect(11, t0 + 2, 1, 6, lit(pk, -0.22)); P.px(7, t0 + 5, KA('#e8e4da')); }
  if (sp.bag) { const bg = KA(sp.bag), st = lit(bg, -0.4); for (let k = 0; k < 7; k++) P.px(10 - k, t0 + 1 + k, st); P.rect(1, t1 - 3, 5, 5, bg); P.rect(1, t1 - 3, 5, 1, lit(bg, 0.18)); P.rect(1, t1 + 1, 5, 1, lit(bg, -0.25)); }
}
// Mütze und Stirnband (vorn, hinten, seitlich)
function headwear(P, sp, y, view) {
  if (sp.band) { const bc = KA(sp.band); if (view === 'side') P.rect(4, 5 + y, 8, 1, bc); else P.rect(3, 5 + y, 10, 1, bc); }
  if (sp.cap) {
    const cc = KA(sp.cap), cd = lit(cc, -0.25), cl = lit(cc, 0.18);
    if (view === 'side') { P.rect(5, 1 + y, 6, 1, cc); P.rect(4, 2 + y, 8, 3, cc); P.rect(5, 2 + y, 3, 1, cl); P.rect(4, 5 + y, 7, 1, cd); P.rect(10, 5 + y, 3, 1, lit(cd, -0.15)); return; }
    P.rect(5, 1 + y, 6, 1, cc); P.rect(4, 2 + y, 8, 3, cc); P.rect(3, 3 + y, 1, 3, cd); P.rect(12, 3 + y, 1, 3, cd); P.rect(5, 2 + y, 3, 1, cl);
    if (view === 'front') { P.rect(3, 5 + y, 10, 1, cd); P.rect(4, 6 + y, 8, 1, lit(cd, -0.2)); P.px(7, 3 + y, KA('#f2c23c')); P.px(8, 3 + y, KA('#f2c23c')); }
    else P.rect(4, 5 + y, 8, 1, cd);
  }
}
function personFront(sp, fr) {
  const P = painter(16, 32), K = personCols(sp), L = layout(sp.child), st = sp.hairStyle;
  const step = fr === 1 ? 1 : fr === 2 ? 2 : 0, y = L.hy;
  if (st === 'long' || st === 'bob') P.rect(3, 6 + y, 10, st === 'long' ? 14 : 8, K.h);
  bodyFront(P, K, sp, L, step);
  headFront(P, K, sp, y, fr === 3);
  hairFront(P, K, st, y);
  headwear(P, sp, y, 'front');
  if (sp.tray) {
    for (const [x, yy] of [[2, 22], [3, 22], [2, 23], [3, 23], [12, 22], [13, 22], [12, 23], [13, 23]]) P.clear(x, yy);
    P.rect(2, 19, 2, 2, K.S); P.rect(12, 19, 2, 2, K.s);
    const t = KA('#c9ccd0'); P.rect(1, 19, 14, 1, lit(t, 0.15)); P.rect(1, 20, 14, 1, lit(t, -0.3));
    const cup = KA('#fbf8f2'); P.rect(4, 17, 3, 2, cup); P.px(7, 17, cup); P.px(5, 17, KA('#5a3524'));
  }
  if (sp.paper) {
    const pc = KA('#ece7da'), pt = KA('#8f897c');
    P.rect(1, 15, 14, 9, pc); P.rect(1, 15, 14, 1, lit(pc, 0.15)); P.rect(7, 15, 1, 9, lit(pc, -0.18));
    for (let yy = 17; yy < 23; yy += 2) { P.rect(2, yy, 4, 1, pt); P.rect(9, yy, 5, 1, pt); }
    P.rect(2, 16, 4, 1, KA('#3a3a3a')); P.rect(0, 18, 1, 2, K.S); P.rect(15, 18, 1, 2, K.s);
  }
  if (step) sink(P, L.hand + 2);
  return outlineSel(P.done());
}
// Schrittbild: Oberkörper 1 px tiefer (Hüfte senkt sich bei gespreizten Beinen)
function sink(P, cut) {
  const w = P.w, d = P.d, row = y => y * w * 4;
  for (let x = 0; x < w; x++) { const a = row(cut - 1) + x * 4, b = row(cut) + x * 4; if (d[a + 3]) for (let k = 0; k < 4; k++) d[b + k] = d[a + k]; }
  for (let y = cut - 1; y >= 1; y--) d.copyWithin(row(y), row(y - 1), row(y));
  d.fill(0, 0, w * 4);
}
function personBack(sp, fr) {
  const P = painter(16, 32), K = personCols(sp), L = layout(sp.child);
  const step = fr === 1 ? 1 : fr === 2 ? 2 : 0;
  bodyBack(P, K, sp, L, step);
  hairBack(P, K, sp, L.hy);
  headwear(P, sp, L.hy, 'back');
  if (step) sink(P, L.hand + 2);
  return outlineSel(P.done());
}

// ---------- Seitenansicht (nach rechts) ----------
// mode: 0 Stand, 1 nahes Bein vorn, 2 nahes Bein hinten, 4/5 Zwischenschritte
function personSide(sp, mode, blink) {
  const P = painter(16, 32), K = personCols(sp), L = layout(sp.child);
  const bob = 0, y = 0, hy = L.hy;
  const legL = sp.skirt ? K.S : K.P, legD = sp.skirt ? K.s : K.p;
  const reach = sp.child ? 2 : 3;
  const LEGS = { 0: [[7, 7, 0], [7, 7, 0]], 1: [[7, 7 + reach, 0], [7, 7 - reach, 0]], 2: [[7, 7 - reach, 0], [7, 7 + reach, 0]], 4: [[7, 6, 0], [7, 8, 1]], 5: [[7, 8, 1], [7, 6, 0]] }[mode];
  const near = LEGS[0], far = LEGS[1];
  const hip = L.l0 + bob;
  const leg = (x0, x1, lift, col, colD, shoe) => {
    const rows = L.shoe - hip;
    for (let r = 0; r < rows; r++) {
      const t = rows > 1 ? r / (rows - 1) : 0, x = Math.round(x0 + (x1 - x0) * t), yy = hip + r - (r > rows - 3 ? lift : 0);
      const bare = sp.shorts && r >= 4, c1 = bare ? (col === legL ? K.S : lit(K.S, -0.2)) : col, c2 = bare ? K.s : colD;
      P.rect(x, yy, 2, 1, r === rows - 1 ? c2 : c1); P.px(x + 1, yy, c2);
    }
    P.rect(x1 - 1, L.shoe - lift, 4, 2, shoe); P.px(x1 + 2, L.shoe - lift, lit(shoe, 0.25));
  };
  leg(far[0], far[1], far[2], lit(legL, -0.2), lit(legD, -0.2), lit(K.B, -0.2));
  leg(near[0], near[1], near[2], legL, legD, K.B);
  if (sp.skirt) { const sk = KA(sp.skirt), sh = L.l0 + (sp.child ? 2 : 3) + bob; P.rect(5, L.t1 + y, 6, sh - L.t1 - y, sk); P.rect(4, sh, 8, 2, sk); P.rect(9, L.t1 + y, 2, sh - L.t1 - y + 2, lit(sk, -0.2)); P.rect(4, sh + 1, 8, 1, lit(sk, -0.25)); }
  // Rumpf
  const t0 = L.t0 + y, t1 = L.t1 + y;
  P.rect(6, t0, 5, 1, K.C); P.rect(5, t0 + 1, 6, t1 - t0, K.C); P.rect(5, t0 + 1, 1, t1 - t0, K.l); P.rect(10, t0 + 1, 1, t1 - t0, K.c);
  P.rect(5, t1, 6, 1, lit(K.P, -0.15));
  if (sp.vest) { const v = KA(sp.vest); P.rect(5, t0 + 1, 6, t1 - t0 - 1, v); P.rect(10, t0 + 1, 1, t1 - t0 - 1, lit(v, -0.25)); P.px(10, t0 + 4, KA('#c9a24a')); }
  if (sp.jacketOpen) P.rect(10, t0, 1, t1 - t0, KA(sp.jacketOpen));
  if (sp.collar) { const cl = KA(sp.collar); P.px(9, t0, cl); P.px(10, t0, cl); }
  if (sp.apron) { const w = t0 + 4; P.rect(5, w, 6, 1, K.a); P.rect(9, w + 1, 3, L.l0 + 5 - w - bob, K.A); P.rect(11, w + 1, 1, L.l0 + 5 - w - bob, K.a); P.px(4, w + 1, K.a); P.px(4, w + 2, K.a); if (sp.apronBib) P.rect(9, t0 + 1, 2, 4, K.A); }
  if (sp.scarf) { const sc = KA(sp.scarf); P.rect(6, t0, 5, 2, sc); P.rect(4, t0 + 1, 2, 3, lit(sc, -0.15)); }
  if (sp.pack) { const pk = KA(sp.pack); P.rect(3, t0 + 1, 3, 6, pk); P.rect(3, t0 + 1, 1, 6, lit(pk, 0.15)); P.rect(3, t0 + 6, 3, 1, lit(pk, -0.25)); }
  if (sp.bag) { const bg = KA(sp.bag); P.rect(6, t0 + 1, 1, 6, lit(bg, -0.4)); P.rect(4, t1 - 3, 4, 5, bg); P.rect(4, t1 - 3, 4, 1, lit(bg, 0.18)); P.rect(4, t1 + 1, 4, 1, lit(bg, -0.25)); }
  // Arm schwingt gegenläufig zum nahen Bein
  const sw = mode === 1 ? -1 : mode === 2 ? 1 : 0, ah = L.a1 - L.a0 + 1, up = Math.max(2, ah - 2);
  P.rect(7, L.a0 + y, 2, up, K.c); P.rect(7 + sw, L.a0 + y + up, 2, ah - up, K.c); P.rect(7 + sw * 2, L.hand + y, 2, 1, K.s);
  if (sp.paper) { const pc = KA('#ece7da'); P.rect(8 + sw * 2, L.hand + y - 4, 3, 5, pc); P.px(8 + sw * 2, L.hand + y - 4, lit(pc, -0.2)); }
  // Kopf
  P.rect(6, 4 + hy, 5, 1, K.S); P.rect(5, 5 + hy, 7, 7, K.S); P.rect(6, 12 + hy, 5, 1, K.S); P.rect(7, 13 + hy, 3, 1, K.s); P.rect(7, 14 + hy, 2, 1, K.s);
  P.px(12, 9 + hy, K.S); P.px(12, 10 + hy, K.s);
  if (!blink) P.px(10, 8 + hy, K.E); P.px(10, 9 + hy, K.E);
  P.px(10, 7 + hy, K.brow); P.px(11, 7 + hy, K.brow); P.px(11, 11 + hy, K.m);
  P.px(7, 8 + hy, K.s); P.px(7, 9 + hy, K.s);
  if (sp.beard) { const bc = KA(sp.beard); P.rect(7, 10 + hy, 5, 3, bc); P.rect(8, 13 + hy, 3, 1, lit(bc, -0.15)); P.px(11, 11 + hy, K.m); P.px(6, 9 + hy, bc); }
  if (sp.moustache) P.rect(10, 11 + hy, 2, 1, KA(sp.moustache));
  if (sp.glasses) { const gc = KA('#3a2c28'); P.rect(7, 8 + hy, 5, 1, gc); P.px(11, 9 + hy, gc); P.px(10, 8 + hy, gc); }
  // Haare
  const st = sp.hairStyle, H = K.H, h = K.h, j = K.j;
  if (st === 'bald') { P.rect(4, 7 + hy, 3, 4, H); P.rect(4, 9 + hy, 1, 3, h); P.px(7, 5 + hy, lit(K.S, 0.22)); P.px(8, 5 + hy, lit(K.S, 0.15)); }
  else if (st === 'curly') {
    for (const [cx, cy, r] of [[6, 4, 2.4], [9, 3.4, 2.3], [4.5, 7, 2.2], [4.6, 10.4, 1.8], [7, 6, 1.8], [11, 4.6, 1.5]])
      for (let yy = -3; yy <= 3; yy++) for (let xx = -3; xx <= 3; xx++) if (xx * xx + yy * yy <= r * r) { const X = Math.round(cx + xx), Y = Math.round(cy + yy) + hy; P.px(X, Y, (xx + yy < -1) ? j : (xx + yy > 1) ? h : H); }
    P.px(7, 8 + hy, K.s); P.px(10, 8 + hy, blink ? K.S : K.E);
  } else {
    P.rect(6, 2 + hy, 5, 1, H); P.rect(5, 3 + hy, 7, 1, H); P.rect(4, 4 + hy, 8, 2, H); P.rect(4, 6 + hy, 3, 5, H); P.px(7, 6 + hy, H); P.rect(10, 6 + hy, 2, 1, H);
    P.px(6, 3 + hy, j); P.px(7, 3 + hy, j); P.px(5, 4 + hy, j); P.rect(4, 9 + hy, 1, 3, h);
    if (st === 'side') { P.rect(8, 6 + hy, 2, 1, H); }
    if (st === 'pony') { P.rect(2, 6 + hy, 2, 2, H); P.rect(1, 8 + hy, 2, 5, h); P.px(1, 13 + hy, h); P.px(3, 6 + hy, KA('#b83a3a')); }
    if (st === 'long') { P.rect(3, 6 + hy, 3, 12, H); P.rect(3, 12 + hy, 1, 6, h); P.px(5, 17 + hy, h); }
    if (st === 'bob') { P.rect(3, 6 + hy, 3, 7, H); P.rect(3, 10 + hy, 1, 3, h); P.px(6, 12 + hy, H); }
    if (st === 'bun') { P.rect(2, 3 + hy, 3, 3, H); P.px(2, 3 + hy, j); P.px(4, 5 + hy, h); }
  }
  headwear(P, sp, hy, 'side');
  if (mode === 1 || mode === 2) sink(P, L.hand + 2);
  return outlineSel(P.done());
}

// ---------- Sitzend (frontal, für Bank und Stuhl) ----------
function personSit(sp, blink) {
  const P = painter(16, 28), K = personCols(sp), L = layout(false);
  const st = sp.hairStyle;
  if (st === 'long' || st === 'bob') P.rect(3, 6, 10, st === 'long' ? 14 : 8, K.h);
  torso(P, K, L);
  const t0 = L.t0;
  P.px(5, t0 + 1, K.l); P.px(6, t0 + 1, K.l);
  if (sp.collar) { const cl = KA(sp.collar); P.px(6, t0, cl); P.px(9, t0, cl); } else { P.px(7, t0, K.s); P.px(8, t0, K.s); }
  if (sp.vest) { const v = KA(sp.vest); P.rect(4, t0 + 1, 3, 6, v); P.rect(9, t0 + 1, 3, 6, lit(v, -0.25)); }
  if (sp.scarf) { const sc = KA(sp.scarf); P.rect(5, t0, 6, 2, sc); }
  // Oberschenkel nach vorn, Unterschenkel und Schuhe
  const th = sp.skirt ? KA(sp.skirt) : K.P;
  P.rect(3, 22, 10, 3, th); P.rect(3, 22, 10, 1, lit(th, 0.15)); P.rect(10, 22, 3, 3, lit(th, -0.2));
  if (sp.apron) { P.rect(4, 19, 8, 1, K.a); P.rect(4, 20, 8, 4, K.A); P.rect(10, 20, 2, 4, K.a); }
  const shin = sp.skirt ? K.S : K.p;
  P.rect(4, 25, 3, 1, shin); P.rect(9, 25, 3, 1, shin); P.rect(4, 26, 3, 2, K.B); P.rect(9, 26, 3, 2, K.B);
  P.rect(2, 21, 2, 2, K.S); P.rect(12, 21, 2, 2, K.s);
  headFront(P, K, sp, 0, blink);
  hairFront(P, K, st, 0);
  headwear(P, sp, 0, 'front');
  if (sp.bag) { const bg = KA(sp.bag); P.rect(11, 19, 5, 5, bg); P.rect(11, 19, 5, 1, lit(bg, 0.18)); P.rect(11, 23, 5, 1, lit(bg, -0.25)); }
  if (sp.paper) {
    const pc = KA('#ece7da'), pt = KA('#8f897c');
    P.rect(1, 14, 14, 9, pc); P.rect(1, 14, 14, 1, lit(pc, 0.15)); P.rect(7, 14, 1, 9, lit(pc, -0.18)); P.rect(1, 22, 14, 1, lit(pc, -0.12));
    for (let yy = 16; yy < 22; yy += 2) { P.rect(2, yy, 4, 1, pt); P.rect(9, yy, 5, 1, pt); }
    P.rect(2, 15, 4, 1, KA('#3a3a3a')); P.rect(9, 15, 3, 1, KA('#b83a3a')); P.rect(0, 17, 1, 2, K.S); P.rect(15, 17, 1, 2, K.s);
  }
  return outlineSel(P.done());
}

// Alle Bilder einer Figur
function makeCharacter(look) {
  const sp = normLook(look), F = [[], [], [], []];
  for (const fr of [0, 1, 2, 3]) { F[0][fr] = personFront(sp, fr); F[2][fr] = fr === 3 ? F[2][0] : personBack(sp, fr); }
  F[0][4] = F[0][5] = F[0][0]; F[2][4] = F[2][5] = F[2][0];
  const side = { 0: personSide(sp, 0, false), 1: personSide(sp, 1, false), 2: personSide(sp, 2, false), 3: personSide(sp, 0, true), 4: personSide(sp, 4, false), 5: personSide(sp, 5, false) };
  for (const fr of [0, 1, 2, 3, 4, 5]) { F[3][fr] = side[fr]; F[1][fr] = flipX(side[fr]); }
  F.sit = [personSit(sp, false), personSit(sp, true)];
  return F;
}
function portraitURL(look, scale = 4) {
  const sp = normLook(look), src = personFront(sp, 0), y0 = sp.child ? 6 : 0;
  const { c, g } = mkCanvas(18 * scale, 18 * scale);
  g.imageSmoothingEnabled = false;
  g.drawImage(src, 0, y0, 18, 18, 0, 0, 18 * scale, 18 * scale);
  return c.toDataURL();
}

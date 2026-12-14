'use strict';
// Figuren, Variante 1 (vorherige Fassung): weiche Formen, selektiver Umriss
const FIG1 = (() => {
// =====================================================================
// Figuren 16×32 (erwachsenere Proportionen), selektiver Umriss
// =====================================================================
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
function headFront(P, K, sp, o, blink) {
  const y = o;
  P.rect(5, 4 + y, 6, 1, K.S); P.rect(4, 5 + y, 8, 7, K.S); P.rect(5, 12 + y, 6, 1, K.S); P.rect(6, 13 + y, 4, 1, K.s);
  P.rect(11, 5 + y, 1, 7, K.s); P.px(10, 12 + y, K.s); P.px(3, 8 + y, K.s); P.px(3, 9 + y, K.s); P.px(12, 8 + y, K.s); P.px(12, 9 + y, lit(K.s, -0.1));
  if (blink) { P.px(6, 9 + y, K.E); P.px(9, 9 + y, K.E); }
  else { P.px(6, 8 + y, K.E); P.px(6, 9 + y, K.E); P.px(9, 8 + y, K.E); P.px(9, 9 + y, K.E); }
  P.px(5, 7 + y, K.brow); P.px(6, 7 + y, K.brow); P.px(9, 7 + y, K.brow); P.px(10, 7 + y, K.brow);
  P.px(8, 10 + y, K.s); P.px(7, 12 + y, K.m); P.px(8, 12 + y, K.m);
  P.rect(7, 14 + y, 2, 1, K.s);
  if (sp.beard) { const bc = KA(sp.beard); P.rect(4, 10 + y, 1, 2, bc); P.rect(11, 10 + y, 1, 2, lit(bc, -0.15)); P.rect(5, 11 + y, 6, 2, bc); P.rect(6, 13 + y, 4, 1, lit(bc, -0.15)); P.px(7, 12 + y, K.m); P.px(8, 12 + y, K.m); }
  if (sp.moustache) { const bc = KA(sp.moustache); P.rect(6, 11 + y, 4, 1, bc); }
  if (sp.glasses) { const gc = KA('#3a2c28'); P.rect(5, 8 + y, 3, 1, gc); P.rect(8, 8 + y, 3, 1, gc); P.px(5, 9 + y, gc); P.px(7, 9 + y, gc); P.px(8, 9 + y, gc); P.px(10, 9 + y, gc); P.px(6, 9 + y, KA('#a8c0c8')); P.px(9, 9 + y, KA('#a8c0c8')); P.px(6, 8 + y, K.E); P.px(9, 8 + y, K.E); }
}
function hairFront(P, K, st, o) {
  const y = o, H = K.H, h = K.h, j = K.j;
  if (st === 'bald') { P.rect(3, 6 + y, 2, 4, H); P.rect(11, 6 + y, 2, 4, h); P.px(4, 5 + y, H); P.px(11, 5 + y, h); P.px(6, 5 + y, lit(K.S, 0.25)); P.px(7, 5 + y, lit(K.S, 0.18)); return; }
  if (st === 'curly') {
    for (const [cx, cy, r] of [[5, 4, 2.4], [8, 3, 2.6], [11, 4, 2.4], [3.6, 7, 2], [12.4, 7, 2], [7, 5, 2], [3.5, 10, 1.6], [12.5, 10, 1.6]])
      for (let yy = -3; yy <= 3; yy++) for (let xx = -3; xx <= 3; xx++) if (xx * xx + yy * yy <= r * r) { const X = Math.round(cx + xx), Y = Math.round(cy + yy) + y; P.px(X, Y, (xx + yy < -1) ? j : (xx + yy > 1) ? h : H); }
    return;
  }
  // Grundform kurz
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
  if (st === 'pony') { P.rect(12, 7 + y, 2, 5, h); }
}
function bodyFront(P, K, sp, o, f) {
  const y = o;
  // Beine
  if (sp.skirt) {
    const sk = KA(sp.skirt), skd = lit(sk, -0.22);
    P.rect(4, 23 + y, 8, 4, sk); P.rect(3, 26 + y, 10, 1, sk); P.rect(10, 23 + y, 2, 4, skd); P.rect(3, 27 + y, 10, 1, skd);
    P.rect(5, 28 + y, 2, 2, K.S); P.rect(9, 28 + y, 2, 2, K.s);
  } else {
    P.rect(4, 23, 8, 3, K.P); P.rect(4, 26, 3, 4, K.P); P.rect(9, 26, 3, 4, K.p); P.px(7, 25, K.p); P.px(8, 25, K.p); P.rect(6, 26, 1, 4, K.p); P.rect(11, 23, 1, 3, K.p);
  }
  P.rect(3, 30, 4, 2, K.B); P.rect(9, 30, 4, 2, K.B); P.px(3, 30, K.b); P.px(9, 30, K.b);
  // Oberkörper + Arme
  P.rect(5, 15 + y, 6, 1, K.C); P.rect(4, 16 + y, 8, 7, K.C);
  P.rect(2, 16 + y, 2, 6, K.C); P.rect(12, 16 + y, 2, 6, K.c);
  P.px(3, 15 + y, K.C); P.px(12, 15 + y, K.c); P.rect(2, 16 + y, 1, 6, K.l); P.rect(13, 16 + y, 1, 6, K.cc);
  P.rect(4, 17 + y, 1, 5, K.c); P.rect(11, 17 + y, 1, 5, K.c); P.rect(10, 16 + y, 1, 7, K.c); P.px(5, 16 + y, K.l); P.px(6, 16 + y, K.l);
  P.rect(4, 22 + y, 8, 1, lit(K.P, -0.15));
  // Hände
  P.rect(2, 22 + y, 2, 2, K.S); P.rect(12, 22 + y, 2, 2, K.s);
  // Kragen
  if (sp.collar) { const cl = KA(sp.collar); P.px(6, 15 + y, cl); P.px(9, 15 + y, cl); P.px(7, 16 + y, cl); P.px(8, 16 + y, lit(cl, -0.15)); }
  else { P.px(7, 15 + y, K.s); P.px(8, 15 + y, K.s); }
  if (sp.jacketOpen) { const inn = KA(sp.jacketOpen); P.rect(7, 15 + y, 2, 8, inn); P.px(8, 16 + y, lit(inn, -0.1)); P.rect(7, 22 + y, 2, 1, lit(inn, -0.2)); }
  if (sp.vest) { const v = KA(sp.vest), vd = lit(v, -0.25); P.rect(4, 16 + y, 3, 6, v); P.rect(9, 16 + y, 3, 6, vd); P.px(7, 18 + y, v); P.px(8, 18 + y, vd); P.px(7, 20 + y, KA('#c9a24a')); }
  if (sp.apron) {
    P.rect(4, 19 + y, 8, 1, K.a); P.rect(4, 20 + y, 8, 9, K.A); P.rect(10, 20 + y, 2, 9, K.a); P.rect(4, 28 + y, 8, 1, K.a);
    if (sp.apronBib) { P.rect(5, 16 + y, 6, 4, K.A); P.rect(9, 16 + y, 2, 4, K.a); P.px(5, 15 + y, K.a); P.px(10, 15 + y, K.a); }
  }
  if (sp.scarf) { const sc = KA(sp.scarf); P.rect(5, 15 + y, 6, 2, sc); P.rect(6, 17 + y, 2, 3, lit(sc, -0.15)); }
}
function personFront(sp, f = 0) {
  const P = painter(16, 32), K = personCols(sp), o = 0;
  if (sp.hairStyle === 'long' || sp.hairStyle === 'bob') P.rect(3, 6, 10, sp.hairStyle === 'long' ? 14 : 8, K.h);
  bodyFront(P, K, sp, o, f);
  headFront(P, K, sp, o, f === 1);
  hairFront(P, K, sp.hairStyle || 'short', o);
  if (sp.tray) { // Tablett vor dem Körper
    for (const [x, yy] of [[2, 22], [3, 22], [2, 23], [3, 23], [12, 22], [13, 22], [12, 23], [13, 23]]) P.clear(x, yy);
    P.rect(2, 19, 2, 2, K.S); P.rect(12, 19, 2, 2, K.s);
    const t = KA('#c9ccd0'); P.rect(1, 19, 14, 1, lit(t, 0.15)); P.rect(1, 20, 14, 1, lit(t, -0.3));
    const cup = KA('#fbf8f2'); P.rect(4, 17, 3, 2, cup); P.px(7, 17, cup); P.px(5, 17, KA('#5a3524'));
    P.rect(10, 15, 2, 4, KA('#d9a24a')); P.px(10, 15, KA('#f6e3b0')); P.px(11, 18, lit(KA('#d9a24a'), -0.2));
  }
  if (sp.paper) {
    const pc = KA('#ece7da'), pt = KA('#8f897c');
    P.rect(1, 15, 14, 9, pc); P.rect(1, 15, 14, 1, lit(pc, 0.15)); P.rect(7, 15, 1, 9, lit(pc, -0.18));
    for (let yy = 17; yy < 23; yy += 2) { P.rect(2, yy, 4, 1, pt); P.rect(9, yy, 5, 1, pt); }
    P.rect(2, 16, 4, 1, KA('#3a3a3a')); P.rect(0, 18, 1, 2, K.S); P.rect(15, 18, 1, 2, K.s);
  }
  return outlineSel(P.done());
}
// Seitenansicht (nach rechts), Laufzyklus f = 0..3
function personSide(sp, f) {
  const P = painter(16, 32), K = personCols(sp), bob = (f === 1 || f === 3) ? -1 : 0, y = bob;
  const legLine = (x0, x1, col, colD, lift) => {
    for (let r = 0; r < 7; r++) { const t = r / 6, x = Math.round(x0 + (x1 - x0) * t); P.rect(x, 23 + r + (r > 4 ? -lift : 0), 2, 1, r === 6 ? colD : col); P.px(x + 1, 23 + r + (r > 4 ? -lift : 0), colD); }
  };
  const L = sp.skirt ? K.S : K.P, Ld = sp.skirt ? K.s : K.p;
  const legs = [[[7, 10], [7, 4]], [[7, 8], [7, 6]], [[7, 4], [7, 10]], [[7, 6], [7, 8]]][f];
  const back = f < 2 ? legs[1] : legs[0], front = f < 2 ? legs[0] : legs[1];
  legLine(back[0], back[1], lit(L, -0.2), lit(Ld, -0.2), f === 1 ? 1 : 0);
  P.rect(back[1] - 1, 30 - (f === 1 ? 1 : 0), 4, 2, lit(K.B, -0.2));
  legLine(front[0], front[1], L, Ld, f === 3 ? 1 : 0);
  P.rect(front[1] - 1, 30 - (f === 3 ? 1 : 0), 4, 2, K.B); P.px(front[1] + 2, 30 - (f === 3 ? 1 : 0), K.b);
  if (sp.skirt) { const sk = KA(sp.skirt); P.rect(5, 22 + y, 6, 4, sk); P.rect(4, 25 + y, 8, 2, sk); P.rect(9, 22 + y, 2, 5, lit(sk, -0.2)); P.rect(4, 26 + y, 8, 1, lit(sk, -0.25)); }
  // Torso
  P.rect(6, 15 + y, 5, 1, K.C); P.rect(5, 16 + y, 6, 7, K.C); P.rect(5, 16 + y, 1, 7, K.l); P.rect(10, 16 + y, 1, 7, K.c);
  P.rect(5, 22 + y, 6, 1, lit(K.P, -0.15));
  if (sp.pack) { const pk = KA(sp.pack); P.rect(3, 16 + y, 3, 6, pk); P.rect(3, 16 + y, 1, 6, lit(pk, 0.15)); P.rect(3, 21 + y, 3, 1, lit(pk, -0.25)); }
  // Arm (schwingt)
  const sw = [1, 0, -1, 0][f];
  P.rect(7, 16 + y, 2, 4, K.c); P.rect(7 + sw, 20 + y, 2, 2, K.c); P.rect(7 + sw * 2, 22 + y, 2, 1, K.s);
  // Kopf
  P.rect(6, 4 + y, 5, 1, K.S); P.rect(5, 5 + y, 7, 7, K.S); P.rect(6, 12 + y, 5, 1, K.S); P.rect(7, 13 + y, 3, 1, K.s); P.rect(7, 14 + y, 2, 1, K.s);
  P.px(12, 9 + y, K.S); P.px(12, 10 + y, K.s); P.px(10, 8 + y, K.E); P.px(10, 9 + y, K.E); P.px(10, 7 + y, K.brow); P.px(11, 7 + y, K.brow); P.px(11, 11 + y, K.m);
  P.px(7, 8 + y, K.s); P.px(7, 9 + y, K.s);
  // Haare
  const H = K.H, h = K.h, j = K.j;
  P.rect(6, 2 + y, 5, 1, H); P.rect(5, 3 + y, 7, 1, H); P.rect(4, 4 + y, 8, 2, H); P.rect(4, 6 + y, 3, 5, H); P.rect(7, 6 + y, 1, 1, H); P.rect(10, 6 + y, 2, 1, H);
  P.px(6, 3 + y, j); P.px(7, 3 + y, j); P.px(5, 4 + y, j); P.rect(4, 9 + y, 1, 3, h);
  if (sp.hairStyle === 'pony') { P.rect(2, 6 + y, 2, 2, H); P.rect(1, 8 + y, 2, 5, h); P.px(1, 13 + y, h); P.px(3, 6 + y, KA('#b83a3a')); }
  if (sp.hairStyle === 'long') P.rect(3, 6 + y, 3, 12, h);
  return outlineSel(P.done());
}
// Sitzend (frontal, für Bank)
function personSit(sp, f = 0) {
  const P = painter(16, 28), K = personCols(sp);
  P.rect(3, 22, 10, 3, K.P); P.rect(3, 22, 10, 1, lit(K.P, 0.15)); P.rect(4, 25, 3, 1, K.p); P.rect(9, 25, 3, 1, K.p);
  P.rect(4, 26, 3, 2, K.B); P.rect(9, 26, 3, 2, K.B);
  bodyFront(P, K, Object.assign({}, sp, { skirt: null }), 0, f);
  for (let yy = 23; yy < 32; yy++) for (let xx = 0; xx < 16; xx++) if (yy >= 28) P.clear(xx, yy);
  P.rect(3, 22, 10, 3, K.P); P.rect(3, 22, 10, 1, lit(K.P, 0.15)); P.rect(10, 22, 3, 3, K.p);
  P.rect(4, 25, 3, 1, K.p); P.rect(9, 25, 3, 1, K.p); P.rect(4, 26, 3, 2, K.B); P.rect(9, 26, 3, 2, K.B);
  headFront(P, K, sp, 0, f === 1);
  hairFront(P, K, sp.hairStyle || 'short', 0);
  if (sp.paper) {
    const pc = KA('#ece7da'), pt = KA('#8f897c');
    P.rect(1, 14, 14, 9, pc); P.rect(1, 14, 14, 1, lit(pc, 0.15)); P.rect(7, 14, 1, 9, lit(pc, -0.18)); P.rect(1, 22, 14, 1, lit(pc, -0.12));
    for (let yy = 16; yy < 22; yy += 2) { P.rect(2, yy, 4, 1, pt); P.rect(9, yy, 5, 1, pt); }
    P.rect(2, 15, 4, 1, KA('#3a3a3a')); P.rect(9, 15, 3, 1, KA('#b83a3a')); P.rect(0, 17, 1, 2, K.S); P.rect(15, 17, 1, 2, K.s);
  }
  return outlineSel(P.done());
}
function dogSide(f) {
  const P = painter(16, 11), b = KA('#a8743e'), bd = lit(b, -0.25), w = KA('#efe6d6'), e = KA('#22181a');
  P.rect(3, 4, 9, 4, b); P.rect(3, 7, 9, 1, bd); P.rect(5, 5, 5, 2, w);
  P.rect(11, 1, 4, 4, b); P.rect(14, 3, 2, 2, w); P.px(15, 3, e); P.px(13, 2, e); P.rect(11, 1, 2, 4, bd);
  P.rect(1, 2 + (f & 1), 2, 2, b); P.px(0, 1 + (f & 1), w);
  const lp = f & 1 ? [[3, 8], [5, 8], [9, 8], [11, 8]] : [[2, 8], [6, 8], [8, 8], [12, 8]];
  lp.forEach(([x, y], i) => { P.rect(x, y, 1, 3, i % 2 ? b : bd); });
  P.px(11, 5, KA('#c43a3a')); P.px(12, 5, KA('#c43a3a'));
  return outlineSel(P.done());
}
return { personFront, personSide, personSit, dogSide };
})();

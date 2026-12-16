'use strict';
// =====================================================================
// Stadtkarte: Überblick über das Viertel, Ziele, Hinlaufen
// =====================================================================
const MapUI = {
  sel: null,
  // Ganze Stadt einmal als Bild (Boden, Gebäude, Dinge – ohne Figuren)
  image() {
    return cached('mapimg:town', () => {
      const M = World.get('town'), { c, g } = mkCanvas(M.ground.width, M.ground.height);
      g.imageSmoothingEnabled = false;
      g.drawImage(M.ground, 0, 0);
      const list = M.ents.filter(e => e.kind === 'prop' || e.kind === 'bld').sort((a, b) => a.sy - b.sy);
      for (const e of list) g.drawImage(e.frames[0], Math.round(e.x - e.ax), Math.round(e.y - e.ay));
      return c;
    });
  },
  // Wohin führen Mission und Auftrag gerade? ['ort' | '@figur', 'Misión' | 'Encargo']
  targets() {
    const out = [], met = k => S.mem[k] && S.mem[k].met, q = S.quest, L = S.shop && S.shop.list, act = L && L.state === 'active';
    if (q === 'cafe') out.push(['cafe', 'Misión']);
    if (q === 'vecinos') {
      if (!met('marta') || !met('ernesto')) out.push(['cafe', 'Misión']);
      if (!met('rosa')) out.push(['@rosa', 'Misión']);
      if (!met('leo')) out.push(['@leo', 'Misión']);
    }
    if (q === 'deberes') out.push(['@leo', 'Misión']);
    if (q === 'compra' && !act) out.push(['@rosa', 'Misión']);
    if (q === 'biblio') out.push(['biblioteca', 'Misión']);
    if (act) out.push(Shop.missing().length ? ['super', 'Encargo'] : ['@rosa', 'Encargo']);
    return out;
  },
  townNpcs() { return World.get('town').npcs.filter(n => !n.hide).map(n => ({ id: n.id, x: n.x, y: n.y })); },
  whyDe(w) { return w === 'Misión' ? (QUESTS[S.quest] || QUESTS.libre).de : w === 'Paseo' ? (S.home.walk.job && S.home.walk.job.done ? 'Mit Chispa zurück zu Remedios.' : 'Mit Chispa hierher Gassi gehen.') : Shop.missing().length ? 'Rosas Einkauf im Supermarkt besorgen.' : 'Rosa den Einkauf bringen.'; },
  placePos(P) {
    const M = World.get('town');
    if (P.bld) { const it = M.inter.find(i => i.bld === P.bld); if (it) return [it.x, it.y]; }
    return [P.go[0] * T + 8, P.go[1] * T + 8];
  },
  // Wo bin ich? Drinnen: an der Tür des Gebäudes
  myPos() {
    if (Game.mapId === 'town') return [Game.player.x, Game.player.y];
    const P = PLACES.find(p => p.map === Game.mapId);
    return P ? this.placePos(P) : [26 * T, 22 * T];
  },
  open() {
    if (!S) return;
    const M = World.get('town'), W = M.w * T, H = M.h * T, pct = (x, y) => 'left:' + (x / W * 100).toFixed(2) + '%;top:' + (y / H * 100).toFixed(2) + '%';
    const tg = this.targets(), star = id => tg.find(t => t[0] === id);
    let h = '<div class="sh"><h2>' + Shop.word('El mapa del barrio') + '</h2><span class="tag">Stadtkarte</span><button class="sb" data-close aria-label="Schließen">✕</button></div>';
    h += '<div class="map" style="aspect-ratio:' + W + '/' + H + '"><div class="mimg"></div>';
    for (const [es, de, x, y, v] of STREETS) h += '<span class="mst' + (v ? ' v' : '') + '" style="' + pct(x * T, y * T) + '" data-ctx="' + esc(es) + '" data-de="' + esc(de) + '">' + wordsHTML(es) + '</span>';
    for (const P of PLACES) {
      const [x, y] = this.placePos(P), st = star(P.id);
      h += '<button class="pin k' + P.kind + (st ? ' goal' : '') + '" data-pl="' + P.id + '" style="' + pct(x, y) + '"><i>' + (st ? '★' : '') + '</i><b>' + esc(P.short) + '</b></button>';
    }
    for (const n of this.townNpcs()) {
      const st = star('@' + n.id), known = S_met(n.id);
      if (!known && !st) continue;
      h += '<button class="pin kn' + (st ? ' goal' : '') + '" data-pl="@' + n.id + '" style="' + pct(n.x, n.y) + '"><i>' + (st ? '★' : '') + '</i><b>' + esc(known ? NPCS[n.id].name : '?') + '</b></button>';
    }
    const [mx, my] = this.myPos();
    h += '<span class="me" style="' + pct(mx, my) + '" title="Du bist hier"></span></div>';
    h += '<div class="minfo"></div>';
    const Pn = UI.panel(h); Pn.querySelector('.sheet').classList.add('mapsheet');
    const img = this.image(); img.className = 'mcv'; Pn.querySelector('.mimg').appendChild(img);
    Pn.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => this.info(b.dataset.pl));
    this.info(this.sel || (tg[0] && tg[0][0]) || null);
  },
  // Info unter der Karte: Name (antippbar), wer dort ist, Hingehen
  info(id) {
    const box = $('#panel .minfo'); if (!box) return;
    this.sel = id;
    $('#panel').querySelectorAll('.pin').forEach(b => b.classList.toggle('on', b.dataset.pl === id));
    const here = Game.mapId === 'town' ? null : PLACES.find(p => p.map === Game.mapId);
    const tg = this.targets(), why = id && tg.filter(t => t[0] === id).map(t => t[1]);
    let h = '';
    if (!id) {
      h = '<p class="hint">' + (here ? 'Du bist gerade <b>im Gebäude „' + esc(here.short) + '"</b> (roter Punkt). ' : 'Der rote Punkt bist du. ') + 'Tippe auf einen Ort. Ein Stern ★ zeigt das Ziel deiner Mission oder deines Auftrags.</p>';
    } else if (id[0] === '@') {
      const k = id.slice(1), N = NPCS[k], known = S_met(k);
      h = '<div class="mrow"><div><span class="mn" data-ctx="' + esc(known ? N.name : '¿Quién es?') + '">' + wordsHTML(known ? N.name : '¿Quién es?') + '</span><small>' + esc(known ? N.roleDe + ' · ' + N.place : 'Jemand, den du noch nicht kennst') + '</small></div><button class="btn" data-go>Hingehen ▸</button></div>';
    } else {
      const P = PLACES.find(p => p.id === id), ppl = (PLACE_NPCS[id] || []).map(k => S_met(k) ? NPCS[k].name : null);
      h = '<div class="mrow"><div><span class="mn" data-ctx="' + esc(cap(P.es)) + '" data-de="' + esc(P.de) + '">' + wordsHTML(cap(P.es)) + '</span><small>' + esc(P.de) + (ppl.length ? ' · ' + (ppl.filter(Boolean).length ? 'Hier: ' + ppl.filter(Boolean).join(', ') + (ppl.includes(null) ? ' und jemand Neues' : '') : 'Hier triffst du neue Leute.') : '') + (P.soon ? ' · ' + P.soon : '') + '</small></div>' + (here && here.id === id ? '<span class="tag">Du bist hier</span>' : '<button class="btn" data-go>Hingehen ▸</button>') + '</div>';
    }
    if (why && why.length) h += '<p class="mwhy">★ ' + why.map(w => '<b>' + w + '</b>: ' + esc(this.whyDe(w))).join(' · ') + '</p>';
    box.innerHTML = h;
    const go = box.querySelector('[data-go]');
    if (go) go.onclick = () => { UI.closePanel(); Game.mapGo(id); };
  }
};

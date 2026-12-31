// Small Matter - the build bench: single atoms that share or hand over electrons, plus the shared atom drawing.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
(function (root) {
  'use strict';
  // r: outer shell size, need: empty seats in the outer shell (for a metal, how many electrons it gives away), val: electrons in it,
  // inn: inner shells [radius, count], en: how hard it pulls on electrons (Pauling), more: extra electrons iron can give when pushed
  // ASSUMPTION: r is close to the real size in angstroms (O and H come out 0.96 apart, as in real water), but other bonds can be off by about a tenth or more.
  // ASSUMPTION: electrons in rings are the classic school picture, used because it is easy to count. Real electrons don't travel in circles. cloud.js draws the truer picture.
  var EL = {
    H:  { name: 'Hydrogen',   p: 1,  n: 0,  r: 0.34, need: 1, val: 1, seats: 2, inn: [], col: '#ff9fb0', en: 2.2 },
    O:  { name: 'Oxygen',     p: 8,  n: 8,  r: 0.62, need: 2, val: 6, seats: 8, inn: [[0.3, 2]], col: '#45cfd0', en: 3.4 },
    C:  { name: 'Carbon',     p: 6,  n: 6,  r: 0.75, need: 4, val: 4, seats: 8, inn: [[0.3, 2]], col: '#b4dc6c', en: 2.5 },
    N:  { name: 'Nitrogen',   p: 7,  n: 7,  r: 0.68, need: 3, val: 5, seats: 8, inn: [[0.3, 2]], col: '#6b93ff', en: 3.0 },
    Na: { name: 'Sodium',     p: 11, n: 12, r: 1.0,  need: 1, val: 1, seats: 1, inn: [[0.3, 2], [0.62, 8]], col: '#ffae5c', en: 0.9, metal: 1 },
    Cl: { name: 'Chlorine',   p: 17, n: 18, r: 0.95, need: 1, val: 7, seats: 8, inn: [[0.3, 2], [0.6, 8]], col: '#b08cff', en: 3.2 },
    He: { name: 'Helium',     p: 2,  n: 2,  r: 0.36, need: 0, val: 2, seats: 2, inn: [], col: '#ffe9a8', en: 0, noble: 1 },
    Ne: { name: 'Neon',       p: 10, n: 10, r: 0.6,  need: 0, val: 8, seats: 8, inn: [[0.3, 2]], col: '#ff7f6b', en: 0, noble: 1 },
    F:  { name: 'Fluorine',   p: 9,  n: 10, r: 0.6,  need: 1, val: 7, seats: 8, inn: [[0.3, 2]], col: '#e3f07a', en: 4.0 },
    S:  { name: 'Sulfur',     p: 16, n: 16, r: 0.96, need: 2, val: 6, seats: 8, inn: [[0.3, 2], [0.6, 8]], col: '#f5cf3d', en: 2.6 },
    P:  { name: 'Phosphorus', p: 15, n: 16, r: 0.97, need: 3, val: 5, seats: 8, inn: [[0.3, 2], [0.6, 8]], col: '#ff8fd0', en: 2.2 },
    Si: { name: 'Silicon',    p: 14, n: 14, r: 0.99, need: 4, val: 4, seats: 8, inn: [[0.3, 2], [0.6, 8]], col: '#d9b48c', en: 1.9 },
    Mg: { name: 'Magnesium',  p: 12, n: 12, r: 1.0,  need: 2, val: 2, seats: 2, inn: [[0.3, 2], [0.62, 8]], col: '#c9f2dc', en: 1.3, metal: 1 },
    Al: { name: 'Aluminum',   p: 13, n: 14, r: 1.0,  need: 3, val: 3, seats: 3, inn: [[0.3, 2], [0.6, 8]], col: '#b9c9dc', en: 1.6, metal: 1 },
    K:  { name: 'Potassium',  p: 19, n: 20, r: 1.18, need: 1, val: 1, seats: 1, inn: [[0.28, 2], [0.52, 8], [0.8, 8]], col: '#d59bff', en: 0.8, metal: 1 },
    Ca: { name: 'Calcium',    p: 20, n: 20, r: 1.14, need: 2, val: 2, seats: 2, inn: [[0.28, 2], [0.52, 8], [0.78, 8]], col: '#f3ead2', en: 1.0, metal: 1 },
    Fe: { name: 'Iron',       p: 26, n: 30, r: 1.05, need: 2, val: 2, seats: 2, inn: [[0.26, 2], [0.48, 8], [0.74, 14]], col: '#e0805a', en: 1.8, metal: 1, more: 1 },
    Cu: { name: 'Copper',     p: 29, n: 34, r: 1.05, need: 2, val: 1, seats: 1, inn: [[0.26, 2], [0.48, 8], [0.74, 18]], col: '#f0955a', en: 1.9, metal: 1 } };
  var metal = function (a) { return !!EL[a.el].metal; }, core = function (el) { var I = EL[el].inn; return I.length ? I[I.length - 1][0] : EL[el].r * 0.4; };
  // metals that melt together into an alloy
  var ALLOY = { AlCu: 1, AlMg: 1, AlFe: 1, KNa: 1, CuMg: 1, AlCa: 1, CaMg: 1 };
  // the most pairs two atoms will share. Atoms in the third row are too big to get close enough for a good double bond, apart from a few cases.
  function cap(a, b) { var k = [a, b].sort().join(' '); if (/\b(Si|P|S|Cl|F)\b/.test(k)) return k === 'O S' || k === 'O P' || k === 'C S' ? 2 : 1; return 3; }
  function Bench(w, h) { this.w = w; this.h = h; this.at = []; this.id = 1; this.hot = 0; this.t = 0; this.flash = []; this.on = {}; }
  var P = Bench.prototype;
  P.add = function (el, x, y) { var a = { id: this.id++, el: el, x: x, y: y, vx: 0, vy: 0, need: EL[el].need, b: [], ion: 0, grown: 0, born: this.t }; this.at.push(a); return a; };
  P.can = function (a, b) { if (!a.need || !b.need) return false; if (a.not === b.id && b.not === a.id) { if (!a.drag && !b.drag || a.wait > this.t) return false; } for (var i = 0; i < a.b.length; i++) if (a.b[i].o === b) return false;
    if (this.hot > 0 && (a.goal || b.goal)) return a.goal === b.goal && (a.pure || a.el !== b.el);
    var m = metal(a), q = metal(b); if (m && q) return false; if (m || q) { var M = m ? a.el : b.el, X = m ? b.el : a.el; return /^(O|Cl|F|S)$/.test(X) || X === 'N' && /^(Mg|Ca|Al)$/.test(M); } return true; };
  P.len = function (a, b) { var m = metal(a), q = metal(b); return m && q ? (EL[a.el].r + EL[b.el].r) * 0.96 : m ? core(a.el) + EL[b.el].r + 0.3 : q ? core(b.el) + EL[a.el].r + 0.3 : EL[a.el].r + EL[b.el].r; };
  // ---- metals: neighbors let their outer electrons go into one shared pool that belongs to the whole lump
  P.welds = function (a, b) { if (!metal(a) || !metal(b) || a.ion || b.ion || a.el !== b.el && !ALLOY[[a.el, b.el].sort().join('')]) return false; var i, n = 0; for (i = 0; i < a.b.length; i++) if (a.b[i].o === b) return false; return a.b.length < 6 && b.b.length < 6; };
  P.weld = function (a, b, quiet) { var L = this.len(a, b), t = quiet ? this.t - 9 : this.t; a.b.push({ o: b, n: 0, sea: 1, L: L, t: t }); b.b.push({ o: a, n: 0, sea: 1, L: L, t: t }); if (quiet) return; this.flash.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, t: this.t }); if (this.on.bond) this.on.bond(this.group(a), a, b); };
  P.lump = function (g) { return g.length > 1 && g.every(function (a) { return metal(a) && !a.ion; }); };
  P.freed = function (a) { return a.b.some(function (B) { return B.sea; }); };
  // sulfur and phosphorus can hold extra oxygens or fluorines once their seats are full, and iron can give a third electron
  P.grow = function (a, b) { if (!(a.drag || b.drag) || !a.need || b.need || !b.b.length) return false; var v = 0, all = function (re) { return b.b.every(function (B) { return re.test(B.o.el); }); }; b.b.forEach(function (B) { v += B.n; if (B.o === a) v = 99; });
    if (b.el === 'Fe') { if (b.grown || b.ion !== 2 || !/^(O|F|Cl)$/.test(a.el)) return false; b.grown = 1; b.need = 1; this.bond(a, b); return true; }
    var O = a.el === 'O' && a.need === 2 && !a.b.length, X = a.el === 'F' || a.el === 'Cl'; if (!(b.el === 'S' && v < 6 && (O && all(/^O$/) || a.el === 'F' && all(/^F$/)) || b.el === 'P' && v < 5 && (O && all(/^(O|F|Cl)$/) || X && all(/^(F|Cl)$/)))) return false; b.grown += 2; b.need = 2; this.bond(a, b); return true; };
  P.trim = function (a) { var g = a.el === 'Fe' ? 1 : 2; while (a.grown >= g && a.need >= g) { a.grown -= g; a.need -= g; } };
  P.bond = function (a, b) { var ionic = metal(a) || metal(b), ord = Math.min(a.need, b.need, 3, ionic ? 3 : cap(a.el, b.el)), L = this.len(a, b); if (ionic) { var self = this; [a, b].forEach(function (q) { q.b.filter(function (B) { return B.sea; }).forEach(function (B) { self.cut(q, B); }); }); }
    a.b.push({ o: b, n: ord, ionic: ionic, L: L, t: this.t }); b.b.push({ o: a, n: ord, ionic: ionic, L: L, t: this.t }); a.need -= ord; b.need -= ord;
    if (ionic) { (metal(a) ? a : b).ion += ord; (metal(a) ? b : a).ion -= ord; }
    this.flash.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, t: this.t, big: this.hot > 0 }); var g = this.group(a); if (this.on.bond) this.on.bond(g, a, b); };
  P.join = function (a, b, n) { var io = metal(a) || metal(b), L = this.len(a, b), t = this.t - 9; a.b.push({ o: b, n: n, ionic: io, L: L, t: t }); b.b.push({ o: a, n: n, ionic: io, L: L, t: t }); a.need -= n; b.need -= n; if (io) { (metal(a) ? a : b).ion += n; (metal(a) ? b : a).ion -= n; } };
  P.cut = function (a, B) { var b = B.o; a.b = a.b.filter(function (q) { return q.o !== b; }); b.b = b.b.filter(function (q) { return q.o !== a; }); a.need += B.n; b.need += B.n; if (B.ionic) { (metal(a) ? a : b).ion -= B.n; (metal(a) ? b : a).ion += B.n; } this.trim(a); this.trim(b); };
  // the joined pair whose meeting point is nearest this spot
  P.joint = function (x, y, reach) { var best = null, d = reach; this.at.forEach(function (a) { a.b.forEach(function (B) { var b = B.o; if (b.id < a.id || B.sea) return; var u = (metal(a) ? core(a.el) + 0.15 : metal(b) ? EL[a.el].r + 0.15 : EL[a.el].r) / B.L, q = Math.hypot(a.x + (b.x - a.x) * u - x, a.y + (b.y - a.y) * u - y); if (q < d) { d = q; best = { a: a, B: B }; } }); }); return best; };
  P.joints = function (g) { var o = []; g.forEach(function (a) { a.b.forEach(function (B) { var b = B.o; if (b.id < a.id || B.sea) return; var u = (metal(a) ? core(a.el) + 0.15 : metal(b) ? EL[a.el].r + 0.15 : EL[a.el].r) / B.L; o.push([a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u]); }); }); return o; };
  // pull one bond apart. The two sides drift away and stay apart until one is dragged back.
  P.unjoin = function (a, B) { var b = B.o, t = this.t, dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1; this.cut(a, B); a.not = b.id; b.not = a.id; var A = this.group(a), C = this.group(b); if (A.indexOf(b) >= 0) return;
    A.forEach(function (q) { q.vx -= dx / l * 5; q.vy -= dy / l * 5; q.wait = t + 1; }); C.forEach(function (q) { q.vx += dx / l * 5; q.vy += dy / l * 5; q.wait = t + 1; }); };
  P.group = function (a) { var s = [a], i, j; for (i = 0; i < s.length; i++) for (j = 0; j < s[i].b.length; j++) if (s.indexOf(s[i].b[j].o) < 0) s.push(s[i].b[j].o); return s; };
  P.key = function (g) { var c = {}; g.forEach(function (a) { c[a.el] = (c[a.el] || 0) + 1; }); return Object.keys(c).sort().map(function (k) { return k + (c[k] > 1 ? c[k] : ''); }).join(''); };
  // how lopsided the sharing is: minus where electrons spend more time, plus where they spend less
  P.charge = function (a) { var q = a.ion; a.b.forEach(function (b) { if (b.ionic) return; var d = EL[b.o.el].en - EL[a.el].en; if (Math.abs(d) > 0.35) q += b.n * d * 0.3; }); return q; };
  P.sharing = function (g) { var ion = false, sea = false, d = 0; g.forEach(function (a) { a.b.forEach(function (b) { if (b.sea) sea = true; else if (b.ionic) ion = true; else d = Math.max(d, Math.abs(EL[a.el].en - EL[b.o.el].en)); }); }); return sea ? 'one shared pool' : ion ? 'handed over' : d > 0.35 ? 'shared unevenly' : d > 0.01 ? 'shared almost evenly' : 'shared evenly'; };
  P.whole = function (g) { return g.length > 1 && g.every(function (a) { return !a.need; }); };
  P.breakUp = function (g) { var self = this, cx = 0, cy = 0; g.forEach(function (a) { cx += a.x / g.length; cy += a.y / g.length; }); g.forEach(function (a) { while (a.b.length) self.cut(a, a.b[0]); var dx = a.x - cx, dy = a.y - cy, l = Math.hypot(dx, dy) || 1; a.vx += dx / l * 7; a.vy += dy / l * 7; a.wait = self.t + 3; }); };
  // opening a double or triple bond by one pair, so a newcomer can join (what happens when hydrogen is added to ethylene)
  P.open = function (a, b) { if (!(a.drag || b.drag) || !a.need || b.need || metal(a) || EL[b.el].metal) return false; var k = this.key(this.group(b)); if (k === 'N2' || k === 'CO2') { if (this.on.firm && this.t > (this.firmT || 0)) { this.firmT = this.t + 4; this.on.firm(k); } return false; }
    for (var i = 0; i < b.b.length; i++) { var B = b.b[i], c = B.o; if (B.n < 2 || c === a || B.ionic) continue; B.n--; c.b.forEach(function (q) { if (q.o === b) q.n--; }); b.need++; c.need++; this.bond(a, b); return true; } return false; };
  // neighbours that both still have an empty seat share another pair after a moment
  P.settle = function () { var self = this;
    // iron that still has a partner short of one electron gives its third
    this.at.forEach(function (a) { if (a.el !== 'Fe' || a.grown || a.ion !== 2 || a.need || a.drag) return; a.b.some(function (B) { var c = B.o; if (!B.ionic || c.need !== 1 || c.drag || !/^(O|F|Cl)$/.test(c.el) || self.t - B.t < 2.5) return false; a.grown = 1; a.ion++; c.ion--; c.need--; B.n++; B.t = self.t; c.b.forEach(function (q) { if (q.o === a) { q.n++; q.t = self.t; } }); if (self.on.bond) self.on.bond(self.group(a), a, c); return true; }); });
    this.at.forEach(function (a) { if (!a.need || a.ion) return; a.b.forEach(function (B) { var c = B.o; if (B.ionic || B.sea || !c.need || B.n >= cap(a.el, c.el) || a.id > c.id || !a.need || a.drag || c.drag) return; if (self.t - B.t < 2.5) return; B.n++; c.b.forEach(function (q) { if (q.o === a) { q.n++; q.t = self.t; } }); B.t = self.t; a.need--; c.need--; if (self.on.bond) self.on.bond(self.group(a), a, c); }); }); };
  // burning: loosen everything that can react, then sort the atoms into what they would really become
  // ALTERED: in the build area a spark goes straight to the finished products. The chamber plays out the real steps in between.
  P.spark = function () { var self = this, gs = [], seen = [], keys = {}; this.at.forEach(function (a) { if (seen.indexOf(a) >= 0) return; var g = self.group(a); seen = seen.concat(g); var k = self.key(g); keys[k] = 1; gs.push([k, g]); });
    var fuel = /^(H2|CO|C\d*H\d+O?\d*|H3N|H4N2|CHN|CH4N2O)$/, burn = keys.O2 && gs.some(function (q) { return fuel.test(q[0]); }), chl = !burn && keys.H2 && keys.Cl2; if (!burn && !chl) return keys;
    // use only what comes out even: every atom has to end up in a finished molecule
    var o2 = gs.filter(function (q) { return q[0] === 'O2'; }), fu = gs.filter(function (q) { return burn ? q[0] !== 'O2' && fuel.test(q[0]) : q[0] === 'H2' || q[0] === 'Cl2'; }).slice(0, 14), pool = { C: [], H: [], O: [], N: [], Cl: [] }, id = this.t + 1, best = 0, bn = 0, need = 0, m, i;
    if (burn) { var wants = fu.map(function (q) { var c = 0, h = 0, o = 0, n = 0; q[1].forEach(function (a) { if (a.el === 'C') c++; if (a.el === 'H') h++; if (a.el === 'O') o++; if (a.el === 'N') n++; }); return [2 * c + h / 2 - o, n]; });
      for (m = 1; m < 1 << fu.length; m++) { var w = 0, nn = 0, sz = 0; for (i = 0; i < fu.length; i++) if (m >> i & 1) { w += wants[i][0]; nn += wants[i][1]; sz += fu[i][1].length; } if (w % 2 === 0 && nn % 2 === 0 && w > 0 && w / 2 <= o2.length && sz > bn) { bn = sz; best = m; need = w / 2; } }
      if (!best) return 'uneven'; fu = fu.filter(function (q, i) { return best >> i & 1; }).concat(o2.slice(0, need)); }
    else { var nh = fu.filter(function (q) { return q[0] === 'H2'; }), nc = fu.filter(function (q) { return q[0] === 'Cl2'; }), k2 = Math.min(nh.length, nc.length); fu = nh.slice(0, k2).concat(nc.slice(0, k2)); }
    fu.forEach(function (q) { q[1].forEach(function (a) { pool[a.el].push(a); while (a.b.length) self.cut(a, a.b[0]); a.vx += (Math.random() - 0.5) * 12; a.vy += (Math.random() - 0.5) * 12; }); });
    var team = function (list, pure) { id++; list.forEach(function (a) { a.goal = id; a.pure = pure; }); };
    // hydrogen takes its oxygen first, carbon gets two each if there is enough, one if not
    var nC = pool.C.length, spare = pool.O.length - Math.ceil(pool.H.length / 2), two = Math.max(0, Math.min(nC, spare - nC));
    pool.C.forEach(function (c, i) { var t = [c]; if (pool.O.length) t.push(pool.O.pop()); if (i < two && pool.O.length) t.push(pool.O.pop()); team(t); });
    while (pool.H.length > 1 && pool.O.length) team([pool.O.pop(), pool.H.pop(), pool.H.pop()]); while (pool.H.length && pool.Cl.length) team([pool.H.pop(), pool.Cl.pop()]);
    ['N', 'O', 'H', 'Cl'].forEach(function (e) { while (pool[e].length > 1) team([pool[e].pop(), pool[e].pop()], 1); }); this.hot = 9; return true; };
  // the angle at a middle atom, in the flat view
  // ALTERED: molecules are squashed flat, so angles differ from real ones. Methane shows about 90 degrees and is really 109.5; ammonia shows about 117 and is really 107. Water's 104.5 is right.
  P.angle = function (m) { var n = m.b.length, d = 0, t = false; if (n > 4) return n > 5 ? 59 : 71; if (n === 2 && m.el === 'S' && m.b[0].o.el === 'S' && m.b[1].o.el === 'S') return 133; m.b.forEach(function (q) { if (q.n === 2) d++; if (q.n === 3) t = true; }); if (n > 3) return 89; if (n === 3) return 117; if (m.el === 'C' && (t || d > 1)) return 178; if (m.b.some(function (q) { return q.ionic; })) return 140; return m.el === 'O' ? 104.5 : 116; };
  // a finished molecule, already in shape
  P.make = function (m, x, y, big) { if (m.lump && big) { var G = [], i0; for (i0 = 0; i0 < 7; i0++) { var g0 = i0 * TAU / 6, r0 = i0 < 6 ? EL[m.k].r * 1.92 : 0; G.push(this.add(m.k, x + r0 * Math.cos(g0), y + r0 * Math.sin(g0))); } for (i0 = 0; i0 < 7; i0++) for (var j0 = 0; j0 < i0; j0++) if (Math.hypot(G[i0].x - G[j0].x, G[i0].y - G[j0].y) < EL[m.k].r * 2.3) this.weld(G[i0], G[j0], true); return G; } var q = m.b.split(';'), els = q[0].split(' '), T = new Bench(60, 60), self = this, c = [30, 30], XY = m.xy || (m.cat || m.piece && els.length > 4 && (q[1] || '').split(',').length >= els.length) && root.CAT && root.CAT.lay(els, (q[1] || '').split(',').filter(Boolean).map(function (t) { return t.split(/[-=#]/).map(Number); })); els.forEach(function (e, i) { if (XY) { T.add(e, 30 + XY[i][0], 30 + XY[i][1]).need = 0; return; } if (m.chain) { var C = i < 6 ? i : i < 9 ? 0 : i > 16 ? 5 : 1 + ((i - 9) >> 1), up = C % 2 ? 1 : -1, cx = 30 + (C - 2.5) * 1.45, cy = 30 + up * 0.4; if (i < 6) T.add(e, cx, cy).need = 0; else { var end = i === 8 || i === 19, sd = i < 9 ? i - 6.5 : i > 16 ? i - 17.5 : (i - 9) % 2 - 0.5; T.add(e, cx + (end ? (C ? 1.5 : -1.5) : sd * 1.3), cy + (end ? -up * 0.5 : up * 1.35)).need = 0; } return; } if (m.ring) { var rr = i * TAU / els.length; T.add(e, 30 + 2.5 * Math.cos(rr), 30 + 2.5 * Math.sin(rr)).need = 0; return; } T.add(e, 30 + 1.1 * i * Math.cos(i * 2.4) * 0.6, 30 + 1.1 * i * Math.sin(i * 2.4) * 0.6).need = 0; });
    (q[1] ? q[1].split(',') : []).forEach(function (b) { var z = b.match(/(\d+)([-=#])(\d+)/), A = T.at[+z[1]], B = T.at[+z[3]], n = { '-': 1, '=': 2, '#': 3 }[z[2]]; A.need = B.need = n; T.bond(A, B); A.need = B.need = 0; }); T.at.forEach(function (a) { var v = 0; a.b.forEach(function (B) { v += B.n; }); a.grown = Math.max(0, v - EL[a.el].need); }); T.quiet = true; for (var i = 0; i < (m.xy ? 0 : XY && m.piece ? 200 : 900); i++) T.step(0.008);
    if (m.open) T.at[0].need = m.k === 'CO' ? 2 : 1; c = [0, 0]; T.at.forEach(function (a) { c[0] += a.x / els.length; c[1] += a.y / els.length; }); if (m.cat && !m.xy) m.xy = T.at.map(function (a) { return [a.x - c[0], a.y - c[1]]; }); T.at.forEach(function (a) { a.x += x - c[0]; a.y += y - c[1]; a.vx = a.vy = 0; a.id = self.id++; a.b.forEach(function (b) { b.t = self.t; }); self.at.push(a); }); return T.at; };
  P.step = function (dt) {
    var A = this.at, n = A.length, i, j, k; this.t += dt; this.hot = Math.max(0, this.hot - dt); if (!this.hot) for (i = 0; i < n; i++) A[i].goal = 0; else if (!A.some(function (a) { return a.goal && a.need; })) this.hot = Math.min(this.hot, 0.6); this.settle();
    for (i = 0; i < n; i++) { A[i].fx = this.quiet ? 0 : (Math.random() - 0.5) * 9; A[i].fy = this.quiet ? 0 : (Math.random() - 0.5) * 9; }
    // ALTERED: real atoms with empty seats join the moment they meet. Here they wait for you, so nothing happens that you didn't do.
    // atoms in the build area hold still and join only when someone brings them together
    for (i = 0; i < n; i++) if (A[i].drag) A[i].held = A[i].drag.fast ? 0 : this.t + 1.2;
    var touch = null;
    var push = function (a, b, dx, dy, f) { a.fx -= f * dx; a.fy -= f * dy; b.fx += f * dx; b.fy += f * dy; };
    for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) { var a = A[i], b = A[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01, B = null, mid = null;
      for (k = 0; k < a.b.length; k++) { if (a.b[k].o === b) B = a.b[k]; for (var q = 0; q < b.b.length; q++) if (a.b[k].o === b.b[q].o) mid = a.b[k].o; }
      // something thrown has reached something else
      if (!B && this.meet && (a.fly || b.fly) && a.fly !== b.fly) { if (!touch && d < (EL[a.el].r + EL[b.el].r) * 1.2 + 0.2 && !(a.wait > this.t) && !(b.wait > this.t)) touch = [a, b]; if (d > 1) continue; }
      if (B && B.sea && d > B.L * 1.55) { this.cut(a, B); continue; }
      if (B) { push(a, b, dx / d, dy / d, -120 * (d - B.L)); continue; }
      // metal atoms pack in around each other. Atoms already touching the same neighbor count as one lump and pull together.
      if (!(a.wait > this.t || b.wait > this.t || this.hot > 0) && (mid || a.held > this.t || b.held > this.t) && this.welds(a, b)) { var LW = this.len(a, b); if (d < LW * 1.25) { this.weld(a, b); continue; } if (d < (mid ? LW * 1.6 : 2.9)) { push(a, b, dx / d, dy / d, -14); continue; } }
      // three phosphorus atoms close up into a tight ring, and a fourth makes the little pyramid that real phosphorus is made of
      if (mid && a.el === 'P' && b.el === 'P' && mid.el === 'P' && d < 3.6 && (a.held > this.t || b.held > this.t) && this.can(a, b)) { this.bond(a, b); continue; }
      if (mid && metal(a) && metal(b) && metal(mid)) mid = null;
      if (mid) { var l1 = this.len(a, mid), l2 = this.len(b, mid), want = Math.sqrt(l1 * l1 + l2 * l2 - 2 * l1 * l2 * Math.cos(this.angle(mid) / 57.2958)); if (d < want || mid.b.length < 3) push(a, b, dx / d, dy / d, -60 * (d - want)); continue; }
      var L = this.len(a, b), can = this.can(a, b) && !(a.wait > this.t) && !(b.wait > this.t) && (this.hot > 0 || a.held > this.t || b.held > this.t);
      if (can) { if (d < L * 1.3) { this.bond(a, b); continue; } var hg = this.hot > 0 && a.goal, reach = hg ? 40 : (a.el === b.el ? 1.5 : 1.9); if (d < reach) push(a, b, dx / d, dy / d, -(hg ? 26 : 11)); }
      else { var R = (EL[a.el].r + EL[b.el].r) * 1.25 + 0.25; if (d < R * 0.97 && (this.grow(a, b) || this.grow(b, a) || this.open(a, b) || this.open(b, a))) continue; if (d < R) push(a, b, dx / d, dy / d, (this.hot > 0 ? 9 : 45) * (R - d)); } }
    var c = Math.exp(-(this.hot > 0 ? 1.2 : 2.4) * dt);
    for (i = 0; i < n; i++) { a = A[i]; if (a.drag) { a.fx += 90 * (a.drag.x - a.x) - 8 * a.vx; a.fy += 90 * (a.drag.y - a.y) - 8 * a.vy; }
      var m = a.el === 'H' ? 0.8 : 1.6, pad = 0.9; if (a.x < pad) a.fx += 40 * (pad - a.x); if (a.x > this.w - pad) a.fx -= 40 * (a.x - this.w + pad); if (a.y < pad) a.fy += 40 * (pad - a.y); if (a.y > this.h - pad) a.fy -= 40 * (a.y - this.h + pad);
      var F = a.fly; if (F) { var rx = (a.vx - F.vx + a.fx * dt / m) * c, ry = (a.vy - F.vy + a.fy * dt / m) * c, rv = Math.hypot(rx, ry); if (rv > 14) { rx *= 14 / rv; ry *= 14 / rv; } a.vx = F.vx + rx; a.vy = F.vy + ry; a.x += a.vx * dt; a.y += a.vy * dt; continue; }
      a.vx = (a.vx + a.fx * dt / m) * c; a.vy = (a.vy + a.fy * dt / m) * c; var v = Math.hypot(a.vx, a.vy); if (v > 14) { a.vx *= 14 / v; a.vy *= 14 / v; } a.x += a.vx * dt; a.y += a.vy * dt; }
    if (touch) this.meet(touch[0], touch[1]); if (this.glide) this.glide(dt);
    var t = this.t; this.flash = this.flash.filter(function (f) { return t - f.t < 1; });
  };

  // ---------- drawing: nucleus, shells and electrons ----------
  var OWN = '#cfeeff', SHARE = '#ffd27a', TAU = 6.28318;
  function dot(c, x, y, r, col, al) { c.globalAlpha = al * 0.22; c.fillStyle = col; c.beginPath(); c.arc(x, y, r * 2.3, 0, TAU); c.fill(); c.globalAlpha = al; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function nucleus(c, x, y, z, el, al) { var E = EL[el], N = E.p + E.n, R = 0.05 * z * Math.cbrt(N) * (N === 1 ? 1.5 : 1), r = N === 1 ? R : R / Math.sqrt(N) * 1.25, i;
    if (r < 1.1) { dot(c, x, y, Math.max(2, R), '#ff8a3d', al); } else { c.globalAlpha = al; for (i = N - 1; i >= 0; i--) { var g = i * 2.39996, q = R * Math.sqrt((i + 0.5) / N), pr = Math.floor((i + 1) * E.p / N) > Math.floor(i * E.p / N); if (N === 1) q = 0; c.fillStyle = pr ? '#ff8a3d' : '#8ea6b4'; c.beginPath(); c.arc(x + q * Math.cos(g), y + q * Math.sin(g), r, 0, TAU); c.fill(); c.strokeStyle = 'rgba(5,14,18,.5)'; c.lineWidth = 0.7; c.stroke(); } }
    return R; }
  function ring(c, x, y, r, al, col) { c.globalAlpha = al; c.strokeStyle = col || 'rgba(160,220,225,.55)'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
  // how electrons are shown: rings with dots, clouds, or both
  var view = { ring: 1, dot: 1, cloud: 0 };
  // one atom's own electrons. used: how many of its outer electrons are in shared pairs; ion: +1 lost one, -1 (or -2) gained
  function atom(c, x, y, z, el, used, ion, t, al, seed, sea) {
    var E = EL[el], i, er = Math.max(2.2, Math.min(6.5, z * 0.046)), s = seed || 0; al = al === undefined ? 1 : al;
    var left = Math.max(0, E.val - Math.max(0, ion)), lost = sea || ion > 0 && !left, dug = Math.max(0, ion - E.val), va = view.ring, vd = view.dot; if (view.cloud > 0.01 && root.Cloud) root.Cloud.own(c, x, y, z, el, lost ? 0 : Math.max(0, left - used + Math.max(0, -ion)), Math.max(0, -ion), t, al * view.cloud); c.globalAlpha = al * 0.1; c.globalAlpha *= va; c.fillStyle = E.col; c.beginPath(); c.arc(x, y, (lost ? core(el) : E.r) * z, 0, TAU); c.fill();
    var R = nucleus(c, x, y, z, el, al);
    E.inn.forEach(function (S, q) { ring(c, x, y, S[0] * z, al * 0.7 * va); var ns = S[1] - (q === E.inn.length - 1 ? dug : 0); for (i = 0; i < ns; i++) { var g = i / ns * TAU + t * (1.5 - q * 0.45) + s; dot(c, x + S[0] * z * Math.cos(g), y + S[0] * z * Math.sin(g), er, OWN, al * 0.85 * vd); } });
    if (lost && !sea) { c.setLineDash([3, 7]); ring(c, x, y, E.r * z, al * 0.75 * Math.max(0.5, va), EL[el].col); c.setLineDash([]); }   // the shell it emptied
    if (!lost) { ring(c, x, y, E.r * z, al * va); var own = left - used, extra = -Math.min(0, ion), seats = E.metal ? Math.max(0, own) : Math.max(E.seats - 2 * used, 2 * Math.ceil(own / 2)), tot = Math.max(seats, 1);
      for (i = 0; i < seats; i++) { // lone electrons travel in pairs; empty seats are hollow
        var pr = Math.floor(i / 2), np = Math.ceil(tot / 2), g2 = (tot === 1 ? 0 : pr / np * TAU + (i % 2 ? 0.17 : -0.17) * Math.min(1, 0.62 / E.r)) + t * 0.62 + s, ex = x + E.r * z * Math.cos(g2), ey = y + E.r * z * Math.sin(g2);
        // one electron per pair first, then the second ones
        var rank = i % 2 ? np + (i - 1) / 2 : i / 2;
        if (rank < own) dot(c, ex, ey, er, OWN, al * vd); else if (rank < own + extra) dot(c, ex, ey, er * 1.15, SHARE, al * vd);
        else { c.globalAlpha = al * (0.6 + 0.3 * Math.sin(t * 3)); c.strokeStyle = '#ffd27a'; c.lineWidth = Math.max(1.6, er * 0.38); c.beginPath(); c.arc(ex, ey, er * 1.35, 0, TAU); c.stroke(); c.setLineDash([]); } } }
    c.globalAlpha = 1; return R; }
  // where one outer electron (or empty seat) sits right now
  function seat(x, y, z, el, i, t, seed) { var E = EL[el], n = E.seats, g = (n === 1 ? 0 : Math.floor(i / 2) / Math.ceil(n / 2) * TAU + (i % 2 ? 0.17 : -0.17) * Math.min(1, 0.62 / E.r)) + t * 0.62 + (seed || 0); return [x + E.r * z * Math.cos(g), y + E.r * z * Math.sin(g)]; }
  // a shared pair: each electron loops one atom, crosses where the shells touch, loops the other, and comes back
  function shared(c, ax, ay, bx, by, elA, elB, pairs, z, t, al, seed) {
    var A = EL[elA], B = EL[elB]; if (A.en < B.en) return shared(c, bx, by, ax, ay, elB, elA, pairs, z, t, al, seed);
    var th = Math.atan2(by - ay, bx - ax), d = Math.hypot(bx - ax, by - ay), k = d / (A.r + B.r), ra = A.r * k, rb = B.r * k, uneven = A.en - B.en > 0.5, f = uneven ? 0.68 : 0.5, la = uneven ? 2 : 1, per = uneven ? 7.2 : 2.4 + 5.2 * A.r, er = Math.max(2.5, Math.min(7.5, z * 0.052)), i, j; if (view.cloud > 0.01 && root.Cloud) root.Cloud.pair(c, ax, ay, bx, by, elA, elB, pairs, z, t, al * view.cloud); al *= view.dot; if (al < 0.01) return;
    var at = function (p) { p = p - Math.floor(p); if (p < f) { var g = th + TAU * la * p / f; return [ax + ra * Math.cos(g), ay + ra * Math.sin(g)]; } g = th + Math.PI - TAU * (p - f) / (1 - f); return [bx + rb * Math.cos(g), by + rb * Math.sin(g)]; };
    for (i = 0; i < pairs * 2; i++) { var p = t / per + i / (pairs * 2) + (seed || 0); c.strokeStyle = SHARE; c.lineCap = 'round';
      for (j = 0; j < 7; j++) { var q0 = at(p - j * 0.012), q1 = at(p - (j + 1) * 0.012); c.globalAlpha = al * 0.5 * (1 - j / 7); c.lineWidth = er * (1 - j / 9); c.beginPath(); c.moveTo(q0[0], q0[1]); c.lineTo(q1[0], q1[1]); c.stroke(); }
      var q = at(p); dot(c, q[0], q[1], er, SHARE, al); } c.globalAlpha = 1; }
  root.Bench = Bench; root.EL = EL; root.coreOf = core; root.Draw = { view: view, atom: atom, shared: shared, dot: dot, seat: seat };
})(typeof window === 'undefined' ? module.exports : window);

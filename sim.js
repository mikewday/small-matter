// Small Matter - the drop: water molecules and salt ions moving in a flat slice.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
// Units: distance in angstroms, energy in "room-temperature kT". Water is a rigid O with two H at 104.5 degrees.
// What is simulated: attraction between + and - parts, repulsion on contact, and random heat motion.
// What is guided: the ice pattern (molecules are led to the real six-sided lattice), the rate at which salt comes
// loose, and the temperature scale (lined up by hand so ice, water and steam appear at 0 and 100 C).
(function (root) {
// HOW TO READ THE NOTES IN THIS CODE. Two words mark every place where the site is not simply following measured physics. Search all files for them:
//   ASSUMPTION: something taken to be true, or left out, to keep things simple.
//   ALTERED: real physics that was changed on purpose, with the reason. Usually it is so that something can be seen in seconds, or with 100 molecules.
// ASSUMPTION: the container. Some notes here call it "the glass", but on screen we never say what it is made of. It is perfect: stiff, smooth, never melts,
//   never cracks (only the lid can blow off), never reacts with what is inside, and carries heat evenly. Real glass softens somewhere above 500 C, and hydrogen fluoride eats it.
// ASSUMPTION: the world is a flat slice one molecule thick. Real molecules have neighbors in front and behind too, so counts of neighbors and room taken up are close, not exact.
// ASSUMPTION: molecules are stiff. Their bonds don't stretch or bend while they move, and quantum effects are left out.
// ASSUMPTION: the chamber holds only what was put in. Outside air counts as pressure on the lid and on boiling points, but no air molecules are in there.
// ASSUMPTION: a hundred or so molecules stand in for a drop, which really holds more than a billion trillion, so results wobble far more from run to run than in real life.
  'use strict';
  var WATER = 0, NA = 1, CL = 2, OIL = 3, MAX = 1500, OH = 0.96, HALF = 52.25 * Math.PI / 180, D = 2.8;
  // ROOM: a gas gets 12 times more space each way, which is right for steam (12 x 12 x 12 is about 1,700 times the volume).
  // ASSUMPTION: in this flat slice only two of those directions exist, so the area is 144 times bigger, not 1,700.
  // ALTERED: FLY makes free molecules cover 14 times more ground each step. In real life, liquid and gas molecules at the same temperature have the same average speed;
  //   the liquid ones just keep bumping. Here the liquid's own motion is slowed so it can be watched, and this keeps a gas from crawling.
  // ALTERED: SLOPE tilts the floor of the room so cooled molecules have a natural way back down to the middle.
  var MASS = [18, 23, 35, 45], INERT = [5, 5, 5, 190], ROOM = 12, FLY = 14, SLOPE = 0.36, LIDK = 0.94, KC = 190, QH = 0.42, QO = -0.84, QI = 0.75, RC = 8, SOFT = 0.35;
  // contact distances and stickiness for each pair of kinds
  var SIG = [[3.0, 2.45, 3.25], [2.45, 3.4, 2.65], [3.25, 2.65, 4.0]], EPS = [[0.7, 0.4, 0.4], [0.4, 0.3, 0.3], [0.4, 0.3, 0.3]];

  // the + half of the salt. Each has its own size (contact distances and spacing in the crystal), weight, and the coldest its salt water can get before it all freezes.
  var CAT = { Na: { m: 23, a: 2.8, low: -21, s: SIG }, K: { m: 39, a: 3.13, low: -10.7, s: [[3.0, 2.8, 3.25], [2.8, 3.9, 3.0], [3.25, 3.0, 4.0]] } };

  // a short oil chain: six carbons in a zigzag, stiff, with no + or - side
  var CH = [0, 1, 2, 3, 4, 5].map(function (i) { return [(i - 2.5) * 1.27, i % 2 ? 0.42 : -0.42]; });
  function Sim(w, h, n, seed) {
    this.w = w; this.h = h; this.n = 0; this.T = 22; this.steps = 0; this.s = seed || 7;
    var F = function () { return new Float64Array(MAX); };
    this.k = new Uint8Array(MAX); this.x = F(); this.y = F(); this.a = F(); this.vx = F(); this.vy = F(); this.va = F();
    this.fx = F(); this.fy = F(); this.fa = F(); this.fold = F(); this.site = new Int32Array(MAX).fill(-1); this.cr = new Int32Array(MAX);
    this.nw = new Int32Array(MAX); this.id = new Int32Array(MAX); this.nextId = 1;
    this.hb = []; this.springs = []; this.sites = []; this.nCr = 0; this.freed = 0;
    // lid: 0 open glass, 2 locked on. lidY is where it sits; hits are knocks on the walls. The room around the glass is 12 times wider and taller.
    this.lid = 0; this.lidY = 0; this.hits = []; this.rel = new Float64Array(MAX); this.front = -1; this.force = 1; this.stir = 0; this.press = null; this.on = {}; this.rf = this.rt = ROOM; this.free = new Uint8Array(MAX);
    var cols = Math.floor((w - 2) / 2.9);
    for (var i = 0; i < n; i++) this.add(WATER, 2 + (i % cols) * 2.9 + this.r() * 0.3, h - 2 - Math.floor(i / cols) * 2.9, this.r() * 6.28);
  }
  var P = Sim.prototype;
  P.r = function () { this.s = (this.s * 1664525 + 1013904223) >>> 0; return this.s / 4294967296; };
  P.mass = function (i) { return this.mol && !this.k[i] ? this.mol.mass : this.k[i] === NA ? CAT[this.cat].m : MASS[this.k[i]]; }; P.inert = function (i) { return this.mol && !this.k[i] ? this.mol.I : INERT[this.k[i]]; };
  P.g = function () { return (this.r() + this.r() + this.r() + this.r() - 2) * 1.732; };
  P.add = function (kind, x, y, a) {
    if (this.n >= MAX) return -1; var i = this.n++, v = 0.2;
    this.k[i] = kind; this.x[i] = x; this.y[i] = y; this.a[i] = a || 0; this.vx[i] = this.g() * v; this.vy[i] = this.g() * v; this.va[i] = 0;
    this.site[i] = -1; this.cr[i] = 0; this.fold[i] = 0; this.id[i] = this.nextId++; return i; };
  // degrees C -> strength of the random heat motion
  Object.defineProperty(P, 'tv', { get: function () { return this.mol ? this.toWater(this.T) : this.bp === undefined ? this.T : this.thin(this.T); } });
  // closed off: the lid is locked on, or the press has come down close to the top of the space
  Object.defineProperty(P, 'shut', { get: function () { var p = this.press; return this.lid === 2 || !!(p && p.go > 0 && p.y > -45 && (p.mode !== 'free' || p.dense)); } });
  // water somewhere other than sea level: below its boiling point it moves as usual, above that it is gas
  // ALTERED: the last few degrees before boiling are stretched or squeezed to land on the boiling point for that pressure.
  P.thin = function (T) { var b = this.bp; return T >= b ? 106 + T - b : T <= 95 ? T : 95 + (T - 95) / (b - 95) * 2; };
  // change how hard the surroundings push: new melting and boiling points, and a new size for the space a gas spreads into
  P.setAir = function (q, gap) { if (this.mol) { this.mol.tm = q.tm; this.mol.tb = q.tb; this.mol.sub = q.sub; } else this.bp = q.sea ? undefined : q.tb; this.rt = ROOM; };
  P.resizeRoom = function (dt) { var was = this.rf, k = this.rf = Math.abs(this.rt - was) < 0.02 ? this.rt : was + (this.rt - was) * Math.min(1, dt * 0.09), g = k / was, m = this.w / 2, i, x, y; this.R = this.room();
    for (i = 0; i < this.n; i++) if (!this.home(i)) { x = m + (this.x[i] - m) * g; y = this.h + (this.y[i] - this.h) * g; x = Math.max(this.R.x0 + 1, Math.min(this.R.x1 - 1, x)); this.x[i] = x; this.y[i] = Math.max(this.R.y0 + 1, Math.min(y, this.floor(x) - 1.3)); } };
  P.toWater = function (T) { var m = this.mol; return T >= m.tb ? 100 + (T - m.tb) + 6 : T <= m.tm ? (T + 273.2) / (m.tm + 273.2) * 270 - 270 - 3 : 1 + (T - m.tm) / (m.tb - m.tm) * 95; };
  // ALTERED: this table was set by hand so that this small flat drop freezes, flows and boils at the temperatures real water does.
  //   A plain "motion rises evenly with temperature" rule gives the wrong melting and boiling points at this size. The jump after 95 is boiling.
  P.kT = function (T) { if (this.shut && T > 95) return 0.8 + (T - 95) * 0.0026;   // sealed: trapped steam presses down, so most of it stays liquid
    var A = [[-273, 0], [-40, 0.1], [0, 0.34], [25, 0.46], [60, 0.62], [95, 0.8], [105, 2.0], [140, 3.6], [300, 6]];
    for (var i = 1; i < A.length; i++) if (T <= A[i][0]) { var p = A[i - 1], q = A[i], f = (T - p[0]) / (q[0] - p[0]); return p[1] + (q[1] - p[1]) * Math.max(0, f); } return 6; };
  // a new glass shape of the same size (turning a phone): slide everything across to fit
  P.reshape = function (w, h) { var i, kx = w / this.w, ky = h / this.h; for (i = 0; i < this.n; i++) { this.x[i] *= kx; this.y[i] *= ky; this.site[i] = -1; } this.sites = []; this.R = null; this.lidY *= ky; this.w = w; this.h = h; };
  P.count = function () { var c = { water: 0, na: 0, cl: 0, oil: 0, ice: 0, loose: 0, held: 0 };
    for (var i = 0; i < this.n; i++) { var k = this.k[i]; if (k === WATER) { c.water++; if (this.site[i] >= 0) c.ice++; } else if (k === OIL) c.oil++; else { k === NA ? c.na++ : c.cl++; this.cr[i] ? c.held++ : c.loose++; } } return c; };
  P.chain = function (i, q) { var c = Math.cos(this.a[i]), n = Math.sin(this.a[i]), p = CH[q]; return [p[0] * c - p[1] * n, p[0] * n + p[1] * c]; };
  // is something that is not water in the way of this spot?
  P.block = function (j, x, y, d) { if (!this.k[j]) return false; if (this.k[j] !== OIL) return Math.hypot(this.x[j] - x, this.y[j] - y) < d; for (var q = 0; q < 6; q++) { var p = this.chain(j, q); if (Math.hypot(this.x[j] + p[0] - x, this.y[j] + p[1] - y) < d + 0.5) return true; } return false; };
  P.home = function (i) { return this.y[i] > 0 && this.x[i] >= 0 && this.x[i] <= this.w; };
  P.away = function () { for (var i = 0, c = 0; i < this.n; i++) if (!this.home(i)) c++; return c; };
  // the floor of the room slopes down on both sides to the rim of the glass
  P.floor = function (x) { return x < 0 ? x * SLOPE : x > this.w ? (this.w - x) * SLOPE : 0; };
  P.room = function () { return { x0: this.w / 2 - this.w * this.rf / 2, x1: this.w / 2 + this.w * this.rf / 2, y0: this.h - this.h * this.rf, y1: this.h }; };
  // salt lowers the freezing point: 1.86 C per mole of particles in a kilogram of liquid water, down to -21 C for table salt
  P.freezeAt = function () { var c = this.count(), liq = Math.max(8, c.water - c.ice); return Math.max(CAT[this.cat].low, -1.86 * (c.loose / liq) * 55.5); };

  P.hit = function (x, y, i) { var H = this.hits, c = this.clock2 || 0; if (H.length && H[H.length - 1].i === i && c - H[H.length - 1].t < 2) return; for (var j = Math.max(0, H.length - 12); j < H.length; j++) if (H[j].i === i && c - H[j].t < 2) return; H.push({ x: x, y: y, i: i, t: c }); if (H.length > 90) H.shift(); };
  P.top = function () { var a = []; for (var i = 0; i < this.n; i++) if (this.nw[i] > 2 && this.home(i)) a.push(this.y[i]); a.sort(function (p, q) { return p - q; }); return a.length ? a[Math.floor(a.length * 0.01)] : this.h / 2; };
  // lift one kind of thing out of the glass: 3 is oil, 1 is salt
  P.gone = function (k) { return this.lift && (this.lift === OIL ? k === OIL : k === NA || k === CL); };
  P.takeOut = function (kind) { this.lift = kind; this.liftV = 0; if (kind !== OIL) { this.springs = []; for (var i = 0; i < this.n; i++) this.cr[i] = 0; } };
  P.remove = function (i) { var L = --this.n, self = this; if (this.site[i] >= 0) this.sites[this.site[i]].who = -1; ['k', 'x', 'y', 'a', 'vx', 'vy', 'va', 'fx', 'fy', 'fa', 'fold', 'site', 'cr', 'nw', 'id', 'rel', 'free'].forEach(function (q) { self[q][i] = self[q][L]; }); if (i !== L && this.site[i] >= 0) this.sites[this.site[i]].who = i;
    this.springs = this.springs.filter(function (S) { return S[0] !== i && S[1] !== i; }); this.springs.forEach(function (S) { if (S[0] === L) S[0] = i; if (S[1] === L) S[1] = i; }); this.site[L] = -1; this.cr[L] = 0; this.rel[L] = 0; this.hb.length = 0; };
  // the lid is gone: a release wave runs down through the water and each layer flies out as the wave reaches it
  // ALTERED: how fast the blast travels and how far things fly are set by eye from the measured pressure. A real burst is over in millionths of a second.
  P.burst = function (p) { this.lid = 0; this.front = this.lidY; this.force = Math.max(0.6, Math.min(2.2, 0.5 + Math.log(p) * 0.38)); this.rel.fill(0); };
  // The lid slides like a piston. Outside air pushes it down; molecules flying underneath push it up. It comes to rest where the two match.
  // modes: free (slides by itself), held (someone is dragging it), lock (can't move), up (going back to its parking place at the top)
  P.airP = 1;
  P.dropLid = function (mode) { this.R = this.R || this.room(); if (!this.press) this.press = { y: this.R.y0, v: 0, go: 1, mode: 'free', yt: this.R.y0, inn: 1, hand: this.R.y0 }; this.press.go = 1; this.press.mode = mode || 'free'; return this.press; };
  P.raiseLid = function () { if (this.press) { this.press.mode = 'up'; this.press.go = -1; } };
  P.areaAt = function (y) { if (y >= 0) return this.w * (this.h - y); var d = -y, half = (this.R.x1 - this.R.x0 - this.w) / 2, m = half * SLOPE, A = this.w * this.h; return d < m ? A + this.w * d + d * d / SLOPE : A + this.w * m + m * m / SLOPE + (this.R.x1 - this.R.x0) * (d - m); };
  P.depthFor = function (A) { var a = this.R.y0, b = this.h, m, k; for (k = 0; k < 26; k++) { m = (a + b) / 2; if (this.areaAt(m) > A) a = m; else b = m; } return (a + b) / 2; };
  // the temperature (K) of a molecule that is flying and so holds the lid up, or 0 for one that clings to its neighbors
  P.lifts = function (i) { return !this.k[i] && this.tv > 98 ? this.T + 273 : 0; };
  P.bulk = function (i) { return this.mol && !this.k[i] ? this.mol.hx * this.mol.hy * 1.1 : [10.2, 10, 10, 42][this.k[i]]; };
  P.boilK = function () { return (this.mol ? this.mol.tb : this.bp === undefined ? 100 : this.bp) + 273; }; P.kindAt = function () { return 0; };
  // The push on the lid follows the gas law. ASSUMPTION: 150 molecules at 22 C and normal pressure are taken to fill 42% of the full space, which sets the scale.
  // ALTERED: the lid has no weight and is slowed down so its slide can be followed.
  P.capStep = function (dt) { var p = this.press, i, R = this.R = this.R || this.room(), full = this.areaAt(R.y0), C = 0.42 * full / (150 * 295), gas = {}, tk = {}, liq = 0, all = 0, need = 0, sum = 0, q;
    if (p.go < 0) { p.y -= Math.min(30, 3 + (this.h - p.y) * 0.2) * dt; if (p.y < R.y0) this.press = null; return; }
    for (i = 0; i < this.n; i++) { var L = this.lifts(i), b = this.bulk(i); all += b; if (L) { q = this.kindAt(i); gas[q] = (gas[q] || 0) + L; tk[q] = this.boilK(i); sum += L; need += b; } else liq += b; }
    p.sum = p.sum === undefined ? sum : p.sum + (sum - p.sum) * Math.min(1, dt * 0.25); var low = Math.max(1, this.h - all / this.w - 5), air = Math.max(1e-6, this.airP), want = liq * 1.02 + this.w * 3 + C * p.sum / air;
    p.dense = sum > 0 && C * sum / air < need * 1.7; p.gas = sum > 0; p.liq = liq > 0; p.over = want / full; p.yt = Math.max(R.y0, Math.min(low, this.depthFor(want)));
    // how hard they push: the gas law, but a substance that can still turn liquid never pushes harder than its own steam would
    var left = Math.max(this.w * 1.5, this.areaAt(p.y) - liq), inn = 0; for (q in gas) { var one = C * gas[q] / left; inn += p.y > -45 && this.shut ? Math.min(one, Math.exp(11.5 * (1 - tk[q] / (this.T + 273)))) : one; } p.inn = Math.max(p.mode === 'lock' ? air : 0, inn);
    var old = p.y; if (p.mode === 'held') { var to = Math.max(R.y0, Math.min(low, p.hand)); p.y += Math.max(-40 * dt, Math.min(24 * dt, to - p.y)); } else if (p.mode === 'free') { var d = p.yt - p.y, vv = Math.max(-26, Math.min(15, d * 0.13)); p.v += (vv - p.v) * Math.min(1, dt * 0.6); p.y = Math.max(R.y0, Math.min(low, p.y + p.v * dt)); } p.v2 = (p.y - old) / dt;
    for (i = 0; i < this.n; i++) { if (this.y[i] < p.y + 1.6) { this.y[i] = p.y + 1.6; if (this.vy[i] < 0) { this.vy[i] = Math.min(1.5, -this.vy[i] + 0.05); if (p.mode !== 'up') this.hit(this.x[i], p.y, i); } if (this.y[i] > -0.5) this.x[i] = Math.max(1.7, Math.min(this.w - 1.7, this.x[i])); }
      if (this.y[i] < 0.5 && (this.x[i] < 1.5 || this.x[i] > this.w - 1.5)) { var fl = this.floor(this.x[i]) - 1.2; if (this.y[i] > fl) { var xin = (this.y[i] + 1.2) / SLOPE; if (this.x[i] < this.w / 2) { this.x[i] = Math.min(2, xin); this.vx[i] = Math.abs(this.vx[i]) + 0.05; } else { this.x[i] = Math.max(this.w - 2, this.w - xin); this.vx[i] = -Math.abs(this.vx[i]) - 0.05; } } } } };
  P.setLid = function (m) { this.lid = m; this.hits = []; var c = this.count(); this.lidY = m ? Math.max(0, this.h - (c.water * 10.2 + (c.loose + c.held) * 10 + c.oil * 42) / this.w * LIDK - 2) : 0; };
  // oil against anything: carbons attract weakly and bump, but there is no charge for water to hold
  P.oily = function (i, j) { var a = this.k[i] === OIL ? 6 : 1, b = this.k[j] === OIL ? 6 : 1, both = a + b === 12, deep = !both && this.y[a > 1 ? i : j] > (this.surf || 0) + 9, bub = !both && !this.shut && (this.tv > 98 || deep), sg = both ? 3.7 : bub ? 2.5 : 3.45, ep = both ? 0.42 : bub ? 0.05 : 0.12, p, q, dx = this.x[j] - this.x[i], dy = this.y[j] - this.y[i], O = [0, 0];
    for (p = 0; p < a; p++) { var A = a > 1 ? this.chain(i, p) : O; for (q = 0; q < b; q++) { var B = b > 1 ? this.chain(j, q) : O, ex = dx + B[0] - A[0], ey = dy + B[1] - A[1], r2 = ex * ex + ey * ey; if (r2 > sg * sg * 5) continue; var u = sg * sg / Math.max(r2, sg * sg * 0.6); u = u * u * u; var f = -24 * ep * (2 * u * u - u) / Math.max(r2, 2), X = f * ex, Y = f * ey;
      this.fx[i] += X; this.fy[i] += Y; this.fx[j] -= X; this.fy[j] -= Y; if (a > 1) this.fa[i] += A[0] * Y - A[1] * X; if (b > 1) this.fa[j] -= B[0] * Y - B[1] * X; } } };
  P.oil = function (m) { if (this.n + m > MAX || this.count().oil > 14) return false; for (var i = 0; i < m; i++) { var q = this.add(OIL, this.w / 2 + (i % 3 - 1) * Math.min(9, this.w * 0.24), 3 + Math.floor(i / 3) * 4, (this.r() - 0.5) * 0.5); this.vx[q] = 0; this.vy[q] = 0.5; } return true; };
  P.mpair = function (i, j, dx, dy) { var S = this.mol.sites, N = S.length, X = this.mx, Y = this.my, p, q, touch = false, F = this.mol.f, io = i * N, jo = j * N;
    for (p = 0; p < N; p++) { var A = S[p], ax = X[io + p], ay = Y[io + p]; for (q = 0; q < N; q++) { var B = S[q], bx = X[jo + q], by = Y[jo + q], ex = dx + bx - ax, ey = dy + by - ay, r2 = ex * ex + ey * ey; if (r2 > 64) continue;
      var sg = (A.s + B.s) / 2, g2 = sg * sg, f = 0; if (r2 < g2 * 1.7) touch = true;
      if (r2 < g2 * 6.25) { var u = g2 / Math.max(r2, g2 * 0.6); u = u * u * u; f = -24 * 0.2 * (2 * u * u - u) / Math.max(r2, 1.5); this.U += 4 * 0.2 * (u * u - u); }
      var qq = A.q * B.q; if (qq) { var e2 = r2 + 0.5, er = Math.sqrt(e2); f -= KC * qq * (1 / e2 - 1 / 64) / er; this.U += KC * qq * (1 / er + er / 64 - 0.25); }
      f *= F; var fx = f * ex, fy = f * ey; this.fx[i] += fx; this.fy[i] += fy; this.fx[j] -= fx; this.fy[j] -= fy; this.fa[i] += ax * fy - ay * fx; this.fa[j] -= bx * fy - by * fx; } }
    if (touch) { this.nw[i]++; this.nw[j]++; } };
  // fill an empty glass with some other molecule. Sticking strength is tuned so it holds together about as well as water does at the matching point.
  P.pour = function (mol, seedT) { this.mol = mol; this.n = 0; this.sites = []; this.hb = []; this.mx = new Float64Array(MAX * mol.sites.length); this.my = new Float64Array(MAX * mol.sites.length); mol.f = 1; this.U = 0;
    var N = Math.min(this.w * this.h > 4000 ? 300 : 170, Math.round(0.55 * this.w * this.h / (mol.hx * mol.hy))), sp = mol.sites.length === 1 ? 1.1 : 1.04, cols = Math.max(1, Math.floor((this.w - 2) / (mol.hx * sp))), i; for (i = 0; i < N; i++) { var rw = Math.floor(i / cols); this.add(WATER, 1 + mol.hx * (0.5 + (i % cols) * sp), this.h - 1 - mol.hy * (0.55 + rw * (sp > 1.05 ? 1.27 : 1.06)), 0); }
    this.steps = 0; this.T = mol.tm - 20; this.T = mol.tm + (mol.tb - mol.tm) * 0.1; for (var k = 0; k < 3; k++) { for (i = 0; i < 90; i++) this.step(0.08); this.U = 0; this.forces(); var e = -this.U / N; mol.f = Math.max(0.05, Math.min(N > 1 && mol.sites.length === 1 ? 20 : 12, mol.stick / Math.max(0.1, e))); }
    this.T = seedT; if (this.tv < 0) this.freezeAll(); for (i = 0; i < 350; i++) this.step(); };
  // start as a finished crystal: rows from the bottom up
  P.freezeAll = function () { var i, S, o, self = this; this.lattice(1 + this.mol.hx / 2, this.h - 0.6 - this.mol.hy / 2); S = this.sites; o = S.map(function (q, i) { return i; }).sort(function (p, q) { return S[q].y - S[p].y || S[p].x - S[q].x; }); for (i = 0; i < this.n; i++) { if (i >= o.length) break; S[o[i]].who = i; this.site[i] = o[i]; this.x[i] = S[o[i]].x; this.y[i] = S[o[i]].y; this.a[i] = 0; this.vx[i] = this.vy[i] = this.va[i] = 0; } };
  // molecules flying free in a gas: when two of these meet they bounce off each other at full speed, like billiard balls. Two alone can't stick:
  // with no third molecule there to carry energy away, they have too much speed to hold on.
  P.loose = function () { var hot = this.tv > 98 && !this.shut, F = this.free, i, w; for (i = 0; i < this.n; i++) { if (this.k[i] || this.site[i] >= 0) { F[i] = 0; continue; } if (!this.home(i)) { F[i] = 1; continue; } if (!hot) { F[i] = 0; continue; } w = this.nw[i]; if (F[i]) { if (w > 1) F[i] = 0; } else if (w === 0 || w === 1 && this.r() < 0.12) F[i] = 1; } };
  // ASSUMPTION: free molecules bounce as round balls of one average size, whatever their shape.
  P.bounce = function (i, j, dx, dy, r2) { var d = this.mol ? Math.max(3, (this.mol.hx + this.mol.hy) / 2) : 3.1; if (r2 > d * d) return; var l = Math.sqrt(r2) || 0.1, nx = dx / l, ny = dy / l, v = (this.vx[j] - this.vx[i]) * nx + (this.vy[j] - this.vy[i]) * ny; if (v >= 0) return; this.vx[i] += v * nx; this.vy[i] += v * ny; this.vx[j] -= v * nx; this.vy[j] -= v * ny; this.va[i] = this.va[i] * 0.4 + this.g() * 0.12; this.va[j] = this.va[j] * 0.4 + this.g() * 0.12; };
  P.forces = function () {
    var n = this.n, k = this.k, x = this.x, y = this.y, a = this.a, fx = this.fx, fy = this.fy, fa = this.fa, i, j, p, q;
    var hx = this.hx || (this.hx = new Float64Array(MAX * 2)), hy = this.hy || (this.hy = new Float64Array(MAX * 2)), nw = this.nw; this.hb.length = 0;
    for (i = 0; i < n; i++) { fx[i] = fy[i] = fa[i] = 0; nw[i] = 0;
      if (k[i] === WATER) for (p = 0; p < 2; p++) { var t = a[i] + (p ? HALF : -HALF); hx[2 * i + p] = OH * Math.cos(t); hy[2 * i + p] = OH * Math.sin(t); } }
    if (this.mol) { this.U = 0; var MS = this.mol.sites, MN = MS.length; for (i = 0; i < n; i++) { var mc = Math.cos(a[i]), mn = Math.sin(a[i]); for (p = 0; p < MN; p++) { this.mx[i * MN + p] = MS[p].x * mc - MS[p].y * mn; this.my[i * MN + p] = MS[p].x * mn + MS[p].y * mc; } } }
    var s2 = 1 / (RC * RC), sgs = CAT[this.cat].s;
    for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
      var dx = x[j] - x[i], dy = y[j] - y[i], r2 = dx * dx + dy * dy; if (r2 > 196) continue; var ki = k[i], kj = k[j]; if (this.lift && (this.gone(ki) || this.gone(kj))) continue; if (this.free[i] && this.free[j]) { this.bounce(i, j, dx, dy, r2); continue; }
      if (ki === OIL || kj === OIL) { if (r2 < 40) { if (!ki) nw[j]++; if (!kj) nw[i]++; } this.oily(i, j); continue; }
      if (this.mol) { if (r2 < this.mol.far && !(this.site[i] >= 0 && this.site[j] >= 0)) this.mpair(i, j, dx, dy); else if (r2 < this.mol.near) { nw[i]++; nw[j]++; } continue; }
      if (r2 > RC * RC) continue;
      var wi = ki === WATER, wj = kj === WATER;
      if (r2 < 18) { if (wi) nw[j]++; if (wj) nw[i]++; }
      var bothIce = wi && wj && this.site[i] >= 0 && this.site[j] >= 0;
      if (!bothIce && !(this.cr[i] && this.cr[i] === this.cr[j])) {
        var sg = sgs[ki][kj], ir2 = sg * sg / Math.max(r2, sg * sg * 0.55), ir6 = ir2 * ir2 * ir2, f = r2 < sg * sg * 6.25 ? -24 * EPS[ki][kj] * (2 * ir6 * ir6 - ir6) / Math.max(r2, 1) : 0;
        fx[i] += f * dx; fy[i] += f * dy; fx[j] -= f * dx; fy[j] -= f * dy;
      }
      if (!wi && !wj && r2 < 100 && !(this.cr[i] && this.cr[j])) { var rr = Math.sqrt(r2) || 1, sp = 1.5 * (1 - rr / 10) / rr; fx[i] -= sp * dx; fy[i] -= sp * dy; fx[j] += sp * dx; fy[j] += sp * dy; }
      if (this.cr[i] && this.cr[i] === this.cr[j]) continue;
      var ni = wi ? 3 : 1, nj = wj ? 3 : 1, damp = (!wi && !wj) ? (nw[i] + nw[j] > 2 ? 0.12 : 1) : 1;
      for (p = 0; p < ni; p++) { var ax = p ? hx[2 * i + p - 1] : 0, ay = p ? hy[2 * i + p - 1] : 0, qi = wi ? (p ? QH : QO) : ki === NA ? QI : -QI;
        for (q = 0; q < nj; q++) { var bx = q ? hx[2 * j + q - 1] : 0, by = q ? hy[2 * j + q - 1] : 0, qj = wj ? (q ? QH : QO) : kj === NA ? QI : -QI;
          var ex = dx + bx - ax, ey = dy + by - ay, e2 = ex * ex + ey * ey;
          if (wi && wj && e2 < 5.3 && ((p && !q) || (q && !p))) this.hb.push(p ? i : j, p ? p - 1 : q - 1, p ? j : i);
          if (bothIce || e2 > RC * RC) continue;
          e2 += SOFT; var er = Math.sqrt(e2), c = -KC * qi * qj * damp * (1 / e2 - s2) / er, cx = c * ex, cy = c * ey;
          fx[i] += cx; fy[i] += cy; fx[j] -= cx; fy[j] -= cy; if (p) fa[i] += ax * cy - ay * cx; if (q) fa[j] -= bx * cy - by * cx; } }
    }
    for (i = 0; i < this.springs.length; i++) { var S = this.springs[i], ux = x[S[1]] - x[S[0]], uy = y[S[1]] - y[S[0]], L = Math.sqrt(ux * ux + uy * uy) || 1, m = 26 * (L - S[2]) / L;
      fx[S[0]] += m * ux; fy[S[0]] += m * uy; fx[S[1]] -= m * ux; fy[S[1]] -= m * uy; }
    for (i = 0; i < n; i++) {
      if (this.site[i] >= 0) { var st = this.sites[this.site[i]], gx = st.x - x[i], gy = st.y - y[i], gl = Math.sqrt(gx * gx + gy * gy), gm = Math.min(1, 1.2 / (gl || 1)) * 11, da = Math.atan2(Math.sin(st.a - a[i]), Math.cos(st.a - a[i]));
        fx[i] += gm * gx; fy[i] += gm * gy; fa[i] += 9 * da; } else if (this.home(i)) fy[i] += k[i] === OIL ? (this.stir > 0 ? 0.9 : nw[i] > 2 && this.tv > 98 && !this.shut ? (this.r() - 0.52) * 16 : !(this.tv > 98 && !this.shut) && y[i] > (this.surf || 0) + 9 ? -5 : nw[i] > 3 ? -0.55 : this.tv > 98 && !this.shut ? 2.2 : 0.5) : (this.tv > 98 && !this.shut ? k[i] ? 0.5 : nw[i] < 5 ? -0.2 - (this.tv - 98) * 0.004 : -0.05 : (this.refill > 0 ? 0.7 : this.mol && this.mol.sites.length === 1 ? 0.45 : 0.09) * (this.cr[i] ? 9 : k[i] ? 12 : 1));
      if (!this.home(i)) continue;
      if (this.stir > 0) { var cy = this.h * 0.66, sx = (x[i] - this.w / 2) / this.w, sy = (y[i] - cy) / this.h, wob = Math.sin(this.stir * 0.35); fx[i] += (-sy * 7 + Math.sin(y[i] * 0.5 + this.stir) * 1.3) * wob; fy[i] += (sx * 7 + Math.cos(x[i] * 0.5 + this.stir) * 1.3) * wob; }
      if (this.stir > 12 && k[i] === OIL) { var h1 = (this.id[i] * 0.618) % 1, h2 = (this.id[i] * 0.755) % 1; fx[i] += Math.max(-5, Math.min(5, 0.8 * (this.w * (0.12 + 0.76 * h2) - x[i]))); fy[i] += Math.max(-7, Math.min(7, 0.8 * (this.h * (0.42 + 0.5 * h1) - y[i]))); }
      var wl = 1.9, K = 14, ends = k[i] === OIL ? [0, 5] : this.mol ? this.mol.ends : [-1], e, ex, ey, wx, wy;
      for (e = 0; e < ends.length; e++) { var E = ends[e] < 0 ? [0, 0] : this.mol && !k[i] ? [this.mx[i * this.mol.sites.length + ends[e]], this.my[i * this.mol.sites.length + ends[e]]] : this.chain(i, ends[e]); ex = x[i] + E[0]; ey = y[i] + E[1]; wx = wy = 0;
        if (ex < wl) { wx = K * (wl - ex); if (wl - ex > 0.12 && this.vx[i] < -0.1) this.hit(0, ey, i); } if (ex > this.w - wl) { wx = -K * (ex - this.w + wl); if (ex - this.w + wl > 0.12 && this.vx[i] > 0.1) this.hit(this.w, ey, i); }
        var tY = this.lid === 2 ? this.lidY : this.press && this.press.go > 0 ? this.press.y : -1e9; if (ey < tY + wl) { wy = Math.min(30, K * (tY + wl - ey)); if (this.vy[i] < -0.1) this.hit(ex, tY, i); }
        if (ey > this.h - wl) wy = -K * (ey - this.h + wl); fx[i] += wx; fy[i] += wy; if (ends[e] >= 0) fa[i] += E[0] * wy - E[1] * wx; }
    }
  };
  // cooled steam falls, settles on the slope as dew, and runs downhill into the glass
  // ALTERED: this path is led, not calculated. Left alone, so few molecules would take far too long to find their way back.
  P.lead = function (i, dt) { var f = (this.id[i] * 0.618) % 1, f2 = (this.id[i] * 0.755) % 1, x = this.x[i], y = this.y[i], left = x < this.w / 2, tx = this.w * (left ? 0.08 + 0.4 * f2 : 0.92 - 0.4 * f2), rest = this.floor(x) - 1.6 - 3.2 * Math.floor(f * 2.6), dx = 0, dy = 0, over = x > 1.5 && x < this.w - 1.5;
    if (y < rest - 0.5) { dy = Math.min(rest - y, (9 + 6 * f) * dt); if (!over) dx = 0.12 * dy * Math.sin(y * 0.05 + f * 6); }
    else if (Math.abs(x - tx) > 1 && !(over && f2 > 0.8)) { dx = Math.sign(tx - x) * (3.6 + 2.6 * f2) * dt; if (Math.abs(dx) > Math.abs(tx - x)) dx = tx - x; dy = this.floor(x + dx) - this.floor(x); if (over) dy += 0.12; }
    else dy = 0.45;
    this.x[i] += dx; this.y[i] += dy; this.vx[i] = Math.max(-0.4, Math.min(0.4, dx)); this.vy[i] = Math.max(0, Math.min(0.4, dy)); this.va[i] = 0; };
  P.step = function (dt) {
    dt = dt || 0.11; if (!this.steps) this.forces(); var n = this.n, i, kt = this.kT(this.tv), gm = this.tv > 100 ? 0.02 : 0.06, c1 = Math.exp(-gm * dt * 2), c2 = Math.sqrt(1 - c1 * c1), cap = 1.6;
    for (i = 0; i < n; i++) { if (this.rel[i] > 0) this.fx[i] = this.fy[i] = 0; var m = this.mass(i); this.vx[i] += this.fx[i] * dt / m / 2; this.vy[i] += this.fy[i] * dt / m / 2; this.va[i] += this.fa[i] * dt / this.inert(i) / 2;
      if (this.lift && this.gone(this.k[i])) { this.y[i] -= this.liftV * dt; this.vx[i] = this.vy[i] = this.va[i] = 0; continue; }
      var hot = this.tv > 98 && !this.shut, wasIn = this.home(i), G = !this.k[i] && (this.rel[i] > 0 || this.nw[i] === 0 && (hot || !wasIn)) ? FLY * (this.rel[i] > 0 ? 1 + 1.1 * this.force * this.rel[i] / 9 : 1) : 1;
      if (!wasIn && this.k[i]) { this.lead(i, dt); continue; }
      var ox = this.x[i], oy = this.y[i]; this.x[i] += this.vx[i] * dt * G * (this.rel[i] > 0 && wasIn ? 0.12 : 1); this.y[i] += this.vy[i] * dt * G; this.a[i] += this.va[i] * dt * Math.min(G, 3); this.fly = G;
      if (G > 1 || !wasIn) { if (wasIn) { if (this.y[i] > 0 && (this.x[i] < 0 || this.x[i] > this.w)) { this.x[i] = ox; this.vx[i] *= -1; } if (this.y[i] > this.h) { this.y[i] = oy; this.vy[i] *= -1; } }
        else { var out = this.x[i] < 0 || this.x[i] > this.w; if (out && this.y[i] > this.floor(this.x[i]) - 1.2) { var nx = (this.x[i] < 0 ? 1 : -1) * SLOPE, nl = Math.sqrt(1 + nx * nx), px = nx / nl, py = -1 / nl, vn = this.vx[i] * px + this.vy[i] * py; if (vn < 0) { this.vx[i] -= 2 * vn * px; this.vy[i] -= 2 * vn * py; } this.x[i] = ox; this.y[i] = Math.min(oy, this.floor(ox) - 1.3); } var R = this.R || (this.R = this.room()); if (this.x[i] < R.x0 || this.x[i] > R.x1) { this.x[i] = ox; this.vx[i] *= -1; } if (this.y[i] < R.y0 || this.y[i] > R.y1) { this.y[i] = oy; this.vy[i] *= -1; } } } }
    this.loose(); this.forces();
    var hot2 = this.tv > 98 && !this.shut, base = kt;
    for (i = 0; i < n; i++) { m = this.mass(i); kt = this.k[i] === OIL ? Math.min(base, 0.8 + Math.max(0, this.tv - 98) * 0.0028) : base; var s = c2 * Math.sqrt(kt / m);
      if (this.rel[i] > 0) continue;
      if (!this.k[i] && this.nw[i] === 0 && (hot2 || !this.home(i))) { var sp = Math.hypot(this.vx[i], this.vy[i]) || 0.01, th = Math.sqrt(kt / m) * (0.8 + 0.9 * ((this.id[i] * 0.618) % 1)), g2 = 1 + 0.05 * (th / sp - 1); this.vx[i] *= g2; this.vy[i] *= g2; continue; }
      this.vx[i] = (this.vx[i] + this.fx[i] * dt / m / 2) * c1 + s * this.g(); this.vy[i] = (this.vy[i] + this.fy[i] * dt / m / 2) * c1 + s * this.g();
      this.va[i] = (this.va[i] + this.fa[i] * dt / this.inert(i) / 2) * c1 + c2 * Math.sqrt(kt / this.inert(i)) * this.g();
      this.vx[i] = Math.max(-cap, Math.min(cap, this.vx[i])); this.vy[i] = Math.max(-cap, Math.min(cap, this.vy[i])); this.va[i] = Math.max(-3, Math.min(3, this.va[i]));
      var want = this.site[i] >= 0 && this.sites[this.site[i]].b ? 1 : 0; this.fold[i] += (want - this.fold[i]) * 0.03; }
    this.clock2 = (this.clock2 || 0) + dt;
    // ALTERED: this nudge only changes direction, never speed, so the close view isn't empty for long stretches.
    // about one molecule at a time should be in the glass once steam fills the room: if none is, turn the nearest one towards it
    this.look = (this.look || 0) + dt; if (hot2 && this.look > 3) { this.look = 0; var inN = 0, bi = -1, bd = 1e9, mid = this.w / 2; for (i = 0; i < n; i++) { if (this.k[i]) continue; if (this.home(i)) { inN++; continue; } var ax = this.w * (0.15 + 0.7 * this.r()) - this.x[i], ay = 3 - this.y[i], dd = Math.hypot(ax, ay); if (this.y[i] < -5 && Math.abs(this.x[i] - mid) < -this.y[i] * 2 && dd < bd) { bd = dd; bi = i; } }
      if (inN < 1 && bi >= 0) { var sp2 = Math.hypot(this.vx[bi], this.vy[bi]), tx2 = this.w * (0.2 + 0.6 * this.r()) - this.x[bi], ty2 = 3 - this.y[bi], tl = Math.hypot(tx2, ty2); this.vx[bi] = sp2 * tx2 / tl; this.vy[bi] = sp2 * ty2 / tl; } }
    if (this.lift) { this.liftV += 0.28 * dt; for (i = this.n - 1; i >= 0; i--) if (this.gone(this.k[i]) && this.y[i] < -this.h * 0.7) this.remove(i); n = this.n; var c9 = 0; for (i = 0; i < n; i++) if (this.gone(this.k[i])) c9++; if (!c9) this.lift = 0; }
    if (this.refill > 0) this.refill -= dt;
    if (this.stir > 0) this.stir -= dt; if (this.front >= 0) { this.front += 16 * dt; for (i = 0; i < n; i++) if (!this.k[i] && !this.rel[i] && this.home(i) && this.y[i] < this.front) { var u1 = this.r(), sp3 = 0.42 + 0.5 * u1; this.rel[i] = 9; this.vx[i] = ((this.x[i] / this.w - 0.5) * 1.5 + (this.r() - 0.5) * 0.9) * sp3; this.vy[i] = -sp3; } if (this.front > this.h * 2) this.front = -1; }
    for (i = 0; i < n; i++) if (this.rel[i] > 0) this.rel[i] = Math.max(0, this.rel[i] - dt);
    if (this.rf !== this.rt) this.resizeRoom(dt);
    if (this.press) this.capStep(dt);
    if (this.lid === 2) for (i = 0; i < this.n; i++) { if (this.x[i] < 1.2) { this.x[i] = 1.2; this.vx[i] = Math.abs(this.vx[i]) * 0.5; } else if (this.x[i] > this.w - 1.2) { this.x[i] = this.w - 1.2; this.vx[i] = -Math.abs(this.vx[i]) * 0.5; } if (this.y[i] < this.lidY + 1.2) { this.y[i] = this.lidY + 1.2; this.vy[i] = Math.abs(this.vy[i]) * 0.5; } }
    this.steps++; this.clock = (this.clock || 0) + dt; if (this.clock > 0.88) { this.clock = 0; this.phase(); }
  };
  // ---- ice: a honeycomb of oxygens 2.8 apart, each hydrogen pointing at a neighbour
  P.lattice = function (ox, oy) {
    if (this.mol) { var H = this.mol.hx, V = this.mol.hy, L = [], u, v, g = this; for (v = -60; v <= 60; v++) for (u = -60; u <= 60; u++) { var X = ox + H * (u + (v & 1) / 2), Y = oy + v * V; if (X < H * 0.42 + 0.4 || Y < 1 || X > g.w - H * 0.42 - 0.4 || Y > g.h - V * 0.4) continue; L.push({ x: X, y: Y, b: 0, a: 0, nb: [], who: -1 }); }
      for (u = 0; u < L.length; u++) for (v = u + 1; v < L.length; v++) { var ddx = Math.abs(L[u].x - L[v].x), ddy = Math.abs(L[u].y - L[v].y); if ((ddy < 0.1 && ddx < H * 1.1) || (ddx < H * 0.6 && ddy < V * 1.1)) { L[u].nb.push(v); L[v].nb.push(u); } } this.sites = L; return; }
    var a = D * Math.sqrt(3), S = [], map = {}, i, j, d = this;
    var put = function (x, y, b, key) { if (x < 1 || y < 1 || x > d.w - 1 || y > d.h - 1) return; map[key] = S.length; S.push({ x: x, y: y, b: b, a: 0, nb: [], who: -1, key: key }); };
    for (j = -40; j <= 40; j++) for (i = -40; i <= 40; i++) { var bx = ox + a * (i + (j & 1) / 2), by = oy + j * 1.5 * D; put(bx, by, 0, i + ',' + j + 'A'); put(bx, by - D, 1, i + ',' + j + 'B'); }
    for (i = 0; i < S.length; i++) for (j = i + 1; j < S.length; j++) if (Math.hypot(S[i].x - S[j].x, S[i].y - S[j].y) < D * 1.1) { S[i].nb.push(j); S[j].nb.push(i); }
    // A sites: H at 90+-52 (towards the two lower neighbours). B sites: one H straight down, the other towards the viewer
    for (i = 0; i < S.length; i++) S[i].a = S[i].b ? Math.PI / 2 + HALF : Math.PI / 2;
    this.sites = S; };
  P.phase = function () { this.surf = this.top();
    if (this.T < -268) return;   // no heat left: nothing hops, melts or dissolves
    var i, j, n = this.n, Tf = this.mol ? 0 : this.freezeAt(), T = this.tv, ice = [], self = this; this.Tf = Tf;
    for (i = 0; i < n; i++) if (this.site[i] >= 0) ice.push(i);
    // a seed crystal that nothing has joined lets go and tries another spot
    if (ice.length && ice.length < 4 && this.r() < 0.03) { for (i = 0; i < ice.length; i++) { this.sites[this.site[ice[i]]].who = -1; this.site[ice[i]] = -1; } ice = []; }
    if (T < Tf - 0.5) {
      if (!ice.length) { var cx = this.w / 2, best = -1, bd = 1e9, my = 0, c = 0; for (i = 0; i < n; i++) if (!this.k[i]) { my += this.y[i]; c++; } my = this.h - 3.5;
        for (i = 0; i < n; i++) if (!this.k[i]) { var q = Math.hypot(this.x[i] - cx, this.y[i] - my) + (this.nw[i] < 3 ? 50 : 0); for (j = 0; j < n; j++) if (this.block(j, this.x[i], this.y[i], 6)) q += 30; if (!this.home(i)) q += 900; if (q < bd) { bd = q; best = i; } }
        if (best >= 0) { this.lattice(this.x[best], this.y[best]); for (i = 0; i < this.sites.length; i++) if (Math.hypot(this.sites[i].x - this.x[best], this.sites[i].y - this.y[best]) < 0.1) { this.sites[i].who = best; this.site[best] = i; } } }
      else { var rate = Math.min(0.5, 0.05 + (Tf - T) * 0.012), seen = {};
        for (i = 0; i < ice.length; i++) { var nb = this.sites[this.site[ice[i]]].nb; for (j = 0; j < nb.length; j++) { var s = nb[j]; if (seen[s] || this.sites[s].who >= 0) continue; seen[s] = 1; if (this.r() > rate) continue; this.fill(s); } } }
      this.heal(ice);
      // strays squeezed inside the nearly finished crystal work their way out to the nearest open edge
      if (ice.length > (this.lid === 2 ? 0.8 : 0.6) * this.count().water) for (i = 0; i < n; i++) { if (this.k[i] || this.site[i] >= 0 || this.nw[i] < 3 || this.r() > 0.12) continue; var bs = -1, bq = 1e9;
        for (j = 0; j < this.sites.length; j++) { var Q = this.sites[j]; if (Q.who >= 0 || (this.lid === 2 && Q.y < this.lidY + 1.6) || !Q.nb.some(function (z) { return self.sites[z].who >= 0; })) continue; var dq = Math.hypot(Q.x - this.x[i], Q.y - this.y[i]), clear = true; if (dq >= bq) continue; for (var e = 0; e < n; e++) if (this.block(e, Q.x, Q.y, 2.8)) { clear = false; break; } if (clear) { bq = dq; bs = j; } }
        if (bs >= 0) { this.sites[bs].who = i; this.site[i] = bs; } }
    } else if (T > Tf + 0.5 && ice.length) { var mr = Math.min(0.35, 0.012 + (T - Tf) * 0.004);
      for (i = 0; i < ice.length; i++) { var st = this.sites[this.site[ice[i]]], c3 = 0; for (j = 0; j < st.nb.length; j++) if (this.sites[st.nb[j]].who >= 0) c3++;
        if (c3 < (this.mol ? 5 : 3) && this.r() < mr * (c3 < 2 ? 2 : 1) * (this.mol && T > 98 ? 4 : 1)) { st.who = -1; this.site[ice[i]] = -1; } } }
    // salt: an ion at the edge of the crystal comes loose once enough water has gathered on it
    var low = CAT[this.cat].low; if (this.springs.length && T > low) { var deg = new Int32Array(n), warm = 0.05 + Math.max(0, T - low) * 0.0035;
      this.springs.forEach(function (S) { if (S[2] < 3) { deg[S[0]]++; deg[S[1]]++; } });
      for (i = 0; i < n; i++) if (this.cr[i] && deg[i] <= 3 && this.nw[i] >= 1 && this.r() < warm * (4 - deg[i]) ) { this.cr[i] = 0; this.freed++;
        this.springs = this.springs.filter(function (S) { return S[0] !== i && S[1] !== i; }); if (this.on.free) this.on.free(i); break; }
      if (!this.springs.length) { for (i = 0; i < n; i++) if (this.cr[i]) { this.cr[i] = 0; this.freed++; } if (this.on.dissolved) this.on.dissolved(); } }
  };
  // gaps in the crystal: a molecule just above an empty place hops down into it, so gaps work their way up and out
  P.heal = function (ice) { var i, j, q, S = this.sites; for (i = 0; i < S.length; i++) { if (S[i].who >= 0) continue; var c = 0, up = [];
      for (j = 0; j < S[i].nb.length; j++) { var a = S[i].nb[j]; if (S[a].who >= 0) { c++; if (S[a].y < S[i].y - 0.5) up.push(a); } for (q = 0; q < S[a].nb.length; q++) { var b = S[a].nb[q]; if (b !== i && S[b].who >= 0 && S[b].y < S[i].y - 0.5) up.push(b); } }
      if (!up.length || this.r() > 0.22) continue; var ion = false; for (j = 0; j < this.n; j++) if (this.block(j, S[i].x, S[i].y, 2.6)) ion = true; if (ion) continue;
      var from = up[Math.floor(this.r() * up.length)], w = S[from].who; S[from].who = -1; S[i].who = w; this.site[w] = i; } };
  P.fill = function (s) { if (this.lid === 2 && this.sites[s].y < this.lidY + 1.6) return; var S = this.sites[s], b = -1, bd = this.mol ? this.mol.hx * 0.75 + 1.5 : 3.6, i, d; for (i = 0; i < this.n; i++) { if (this.k[i]) { if (this.block(i, S.x, S.y, 2.6)) return; continue; } if (this.site[i] >= 0 || this.nw[i] < 2) continue; d = Math.hypot(this.x[i] - S.x, this.y[i] - S.y); if (d < bd) { bd = d; b = i; } }
    if (b >= 0) { S.who = b; this.site[b] = s; } };
  P.cat = 'Na'; Object.defineProperty(P, 'low', { get: function () { return CAT[this.cat].low; } });
  P.salt = function (cols, rows) {
    if (this.n + cols * rows > MAX || this.count().na > 20) return false; var c = ++this.nCr, a = CAT[this.cat].a, x0 = this.w / 2 - (cols - 1) * a / 2 + (this.r() - 0.5) * this.w * 0.3, idx = [], i, j, self = this, y0 = 3;
    // clear the way: steam or ice under the crystal is nudged aside by contact forces
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) { var q = this.add((i + j) & 1 ? CL : NA, x0 + i * a, y0 + j * a, 0); this.cr[q] = c; this.vx[q] = 0; this.vy[q] = 0.9; idx.push(q); }
    for (i = 0; i < idx.length; i++) for (j = i + 1; j < idx.length; j++) { var L = Math.hypot(this.x[idx[i]] - this.x[idx[j]], this.y[idx[i]] - this.y[idx[j]]); if (L < a * 1.5) self.springs.push([idx[i], idx[j], L]); }
    return true; };
  root.Sim = Sim; root.SMC = { MAX: MAX, FULL: 440, OH: OH, HALF: HALF, WATER: WATER, NA: NA, CL: CL, OIL: OIL, CH: CH, ROOM: ROOM, SLOPE: SLOPE };
})(typeof window === 'undefined' ? module.exports : window);

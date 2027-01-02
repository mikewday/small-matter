// Small Matter - evaporation: the fastest molecules at the surface of water leave it, even far below boiling, and cool what stays behind.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
(function (root) {
  'use strict';
  var node = typeof window === 'undefined', rq = function (f) { return node ? require('./' + f) : root; }, Rx = (rq('react.js'), rq('one.js'), rq('react.js')), P = Rx.React.prototype, K0 = 273.15;
  // HEAT: kJ to turn a mole of liquid water to vapor. R: the gas constant in kJ. BASE: how often one leaves at 22 C, per unit of our clock (6.6 units is about a second).
  // ALTERED: BASE is set by eye, about one every 10 seconds. A real patch this small would lose molecules far too fast to follow, but almost no time would pass between one frame and the next.
  // How much MORE leaves when it is hotter is real. It follows the measured heat of evaporation (the Clausius-Clapeyron rule): about 8 times as many at 60 C as at 22 C, and nearly 30 times at 90 C.
  var HEAT = 44, R = 0.008314, BASE = 1 / 66;
  // STAY: about how long one floats around before it finds its way back.
  // ASSUMPTION: the air in the room is damp and the room is closed, so in the end as many come back as leave. In a dry or breezy room few would come back, and the water would slowly disappear.
  // ALTERED: the share of water in the air is hundreds of times too high. At 22 C, real air has room for only about one water molecule for every 50,000 in the same space of liquid, and then you would never see one here.
  var STAY = 75;
  // SHARE: how much of the heat comes out of the water itself.
  // ALTERED: in life nearly all of it does, but this is a tiny puddle, so one molecule leaving would chill it by several degrees at once. The rest comes from the walls.
  var SHARE = 0.5;
  // MOST: the water never gets more than about this many degrees cooler than the slider.
  // ALTERED: hot water in an open cup can cool further than that. Holding it here keeps the slider meaning what it says. Coming back gives heat too, but never enough to pass the slider.
  var MOST = 10;
  // ALTERED: when cozy is set (the salt lesson), water that evaporates takes no heat with it. Really it would, but then the warming from the salt would be gone before you could read about it.
  P.isVapor = function (i) { var V = this.vap; return !!V && V[this.id[i]] !== undefined; };
  P.aloft = function () { var c = 0, k; if (this.vap) for (k in this.vap) c++; return c; };
  // one that has evaporated flies like a gas, even though the water it left is nowhere near boiling
  var hot0 = P.hotAt; P.hotAt = function (i) { return this.vap && this.vap[this.id[i]] !== undefined && !(this.shut && this.home(i)) || hot0.call(this, i); };
  // "away" is how the rest of the code asks whether things have boiled off. A few evaporated molecules shouldn't count as that.
  var away0 = P.away; P.away = function () { var c = away0.call(this), V = this.vap, i; if (V) for (i = 0; i < this.n; i++) if (V[this.id[i]] !== undefined && !this.home(i)) c--; return c; };
  // a tight lid leaves no air above the water. ALTERED: any vapor is put straight back, as if the lid had pushed it down.
  var lid0 = P.setLid; P.setLid = function (m) { if (m && this.vap) for (var i = 0; i < this.n; i++) if (this.isVapor(i)) { this.site[i] = -1; this.x[i] = 3 + this.r() * (this.w - 6); this.y[i] = Math.max(1.5, this.top() - 1); this.vx[i] = this.vy[i] = 0; this.free[i] = 0; } this.vap = null; lid0.call(this, m); };
  // nothing evaporates while the chamber is being filled and everything is still finding its place
  var pour0 = P.pour; P.pour = function () { this.filling = 1; try { return pour0.apply(this, arguments); } finally { this.filling = 0; } };
  P.airing = function (dt) { var w = this.water(), V = this.vap, i, j, n = this.n, t; if (this.filling || !this.kd || !this.kd[w]) return; if (this.lid === 2 || this.hotS[w]) { for (i in V || {}) if (!V[i].dry) delete V[i]; return; }
    // the ones in the air: each drifts freely, then heads back, and joins the water when it touches it
    if (V) { var seen = {}, any = 0, top = this.surf || this.h / 2; for (i = 0; i < n; i++) { var v = V[this.id[i]]; if (v === undefined) continue; if (v.dry) { seen[this.id[i]] = v; continue; } if (this.sp[i] !== w || !this.free[i]) continue; v.age += dt; seen[this.id[i]] = v;
        if (v.age > v.stay || this.T < 0) { // ALTERED: it is steered back toward the water. In a real room it would find it, or a cold window, by chance.
          var over = this.y[i] < 0 && Math.abs(this.x[i] - this.w / 2) > this.w * 0.4, gx = this.w / 2 - this.x[i], gy = (over ? -12 : top) - this.y[i], l = Math.hypot(gx, gy) || 1, s = this.speed(i); this.vx[i] += (gx / l * s - this.vx[i]) * 0.06; this.vy[i] += (gy / l * s - this.vy[i]) * 0.06; }
        if (v.age > 8 && this.home(i)) for (j = 0; j < n; j++) if (j !== i && this.sp[j] === w && !this.free[j] && Math.hypot(this.x[j] - this.x[i], this.y[j] - this.y[i]) < 4.4) { delete seen[this.id[i]]; this.free[i] = 0; this.vx[i] *= 0.2; this.vy[i] *= 0.2; this.t[i] = this.t[j]; var short = this.simmer ? this.T - this.wetT() : 0; if (short > 0.2) this.warmBy(this.x[i], this.y[i], v.q * Math.min(1, short / 3), this.airK()); if (this.on.land) this.on.land(this.id[i]); break; } }
      for (i in seen) any++; this.vap = any ? seen : null; }
    if (this.T < 1 || this.glow > 0 || this.icing > 0 || this.stir > 0) return;
    var L = [], c = 0, sum = 0, edge = (this.surf || 0) + 3.2; for (i = 0; i < n; i++) if (this.sp[i] === w && !this.free[i] && this.home(i)) { c++; if (this.site[i] >= 0) continue; t = this.simmer ? this.t[i] : this.T + K0; sum += t; L.push(i); }
    if (c < 30 || L.length < c * 0.5) return; t = Math.max(200, sum / L.length); if (t < K0 + 1) return;
    if (this.r() > dt * BASE * Math.min(1.5, c / 150) * Math.exp(HEAT / R * (1 / 295 - 1 / t))) return;
    // who goes: of the molecules at the very top with nothing over them, the one moving up fastest. That is why the water left behind is cooler: it has lost its quickest.
    var b = -1, bv = 0.02; L.forEach(function (i) { if (this.y[i] > edge || this.x[i] < 3 || this.x[i] > this.w - 3 || -this.vy[i] < bv) return; for (var j = 0; j < n; j++) if (j !== i && !this.free[j] && this.y[j] < this.y[i] - 1 && Math.abs(this.x[j] - this.x[i]) < 2.6) return; bv = -this.vy[i]; b = i; }, this); if (b < 0) return;
    var Q = this.cozy ? 0 : HEAT * SHARE * Math.min(1, c / 150) * Math.max(0, Math.min(1, 1 - (this.T + K0 - t) / MOST)); this.free[b] = 1; this.nw[b] = 0; this.vx[b] = (this.r() - 0.5) * 0.25; this.vy[b] = -this.speed(b); this.y[b] -= 0.6; if (!this.vap) this.vap = {}; this.vap[this.id[b]] = { age: 0, stay: STAY * (0.5 + this.r()), q: Q };
    this.warmBy(this.x[b], this.y[b], -Q, this.airK()); this.left = (this.left || 0) + 1; if (this.on.leave) this.on.leave(this.id[b], this.left); };
  // ---- a solid that goes straight to gas while it is still far from boiling. Iodine is the famous one.
  // p: how hard its vapor pushes where it melts, in kPa. at: that temperature, in kelvin. heat: kJ to pull a mole of it off the crystal. (CRC Handbook)
  // How often one leaves, next to water at 22 C, is the real ratio: almost never at room temperature, about as often at 90 C as water does at 22. The pace is sped up the same way as for water (BASE).
  // ASSUMPTION: the small cooling this causes is left out, since a solid lump here is always as warm as the walls.
  var DRY = { I2: { p: 12.1, at: 386.85, heat: 62.4 } };
  P.fume = function (dt) { var q = -1, i, j, n = this.n, V = this.vap, D; if (this.filling || !this.fl || !this.kd || this.kd.length !== this.fl.length) return; for (i = 0; i < this.fl.length; i++) if (DRY[this.fl[i].k]) q = i; if (q < 0) return; D = DRY[this.fl[q].k]; if (this.lid === 2 || this.hotS[q]) { for (i in V || {}) if (V[i].dry) delete V[i]; return; }
    var top = this.h, L = []; for (i = 0; i < n; i++) if (this.sp[i] === q && !this.free[i] && this.home(i)) { L.push(i); top = Math.min(top, this.y[i]); } if (!L.length) return;
    if (V) for (i = 0; i < n; i++) { var v = V[this.id[i]]; if (!v || !v.dry) continue; if (this.sp[i] !== q || !this.free[i]) { delete V[this.id[i]]; continue; } v.age += dt;
      if (v.age > v.stay || this.T < 30) { var over = this.y[i] < 0 && Math.abs(this.x[i] - this.w / 2) > this.w * 0.4, gx = this.w / 2 - this.x[i], gy = (over ? -12 : top + 3) - this.y[i], l = Math.hypot(gx, gy) || 1, s = Math.max(0.25, this.speed(i)); this.vx[i] += (gx / l * s - this.vx[i]) * 0.06; this.vy[i] += (gy / l * s - this.vy[i]) * 0.06; }
      if (v.age > 12 && this.home(i)) for (j = 0; j < L.length; j++) if (Math.hypot(this.x[L[j]] - this.x[i], this.y[L[j]] - this.y[i]) < 6.5) { delete V[this.id[i]]; this.free[i] = 0; this.site[i] = -1; this.vx[i] *= 0.1; this.vy[i] *= 0.1; break; } }
    var t = this.T + K0, push = D.p * Math.exp(D.heat / R * (1 / D.at - 1 / t)); if (this.r() > dt * BASE * Math.min(1, L.length / 60) * push / 2.64) return;
    // one from the top of the crystal, with nothing over it
    var C = L.filter(function (i) { return this.x[i] > 3 && this.x[i] < this.w - 3 && !L.some(function (j) { return j !== i && this.y[j] < this.y[i] - 1.2 && Math.abs(this.x[j] - this.x[i]) < 3.6; }, this); }, this); if (!C.length) return; i = C[Math.floor(this.r() * C.length)]; if (this.site[i] >= 0) { this.sites[this.site[i]].who = -1; this.site[i] = -1; }
    this.free[i] = 1; this.nw[i] = 0; this.y[i] -= 1; this.vx[i] = (this.r() - 0.5) * 0.3; this.vy[i] = -Math.max(0.3, this.speed(i)); if (!this.vap) this.vap = {}; this.vap[this.id[i]] = { age: 0, stay: STAY * (0.5 + this.r()), q: 0, dry: 1 }; this.fumed = (this.fumed || 0) + 1; if (this.on.fume) this.on.fume(this.id[i], this.fumed); };
  // what to blame for the change in temperature: salt or ice if they are still at work, otherwise this
  P.airK = function () { var k = this.warmK; return this.simmer && k && k !== 'air' && !(k === 'ice' && this.T > 0) ? k : 'air'; };
  var step0 = P.step; P.step = function (dt) { step0.call(this, dt); this.airing(dt || 0.11); this.fume(dt || 0.11); };
})(typeof window === 'undefined' ? module.exports : window);

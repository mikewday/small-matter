// Small Matter - turning a built molecule into something that can fill the glass.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
(function (root) {
  'use strict';
  var SG = { H: 2.3, C: 3.3, O: 3.0, N: 3.15, Cl: 3.5, Na: 2.5, He: 2.6, Ne: 2.75, F: 2.9, S: 3.6, P: 3.7, Si: 3.8, Mg: 2.3, Al: 2.3, K: 2.9, Ca: 2.7, Fe: 2.4, Cu: 2.4 }, BALL = { H: 0.66, C: 1.14, O: 1.12, N: 1.12, Cl: 1.5, Na: 1.02, He: 0.8, Ne: 1.0, F: 1.06, S: 1.5, P: 1.5, Si: 1.5, Mg: 0.95, Al: 0.9, K: 1.35, Ca: 1.15, Fe: 0.95, Cu: 0.98 }, WT = { H: 1, C: 12, O: 16, N: 14, Cl: 35.5, Na: 23, He: 4, Ne: 20.2, F: 19, S: 32.1, P: 31, Si: 28.1, Mg: 24.3, Al: 27, K: 39.1, Ca: 40.1, Fe: 55.8, Cu: 63.5 };
  // how far apart metal atoms sit, center to center, in the solid (measured)
  var GAP = { Na: 3.72, Mg: 3.2, Al: 2.86, K: 4.54, Ca: 3.95, Fe: 2.48, Cu: 2.56 };
  // atoms in their finished shape, longest side along x, with how much + or - each one carries
  // ASSUMPTION: the + and - on each atom are estimated from how hard each element pulls on electrons (Pauling), times a factor that suits water. They are not from a quantum calculation.
  // ALTERED: salts are drawn half again as wide as the build area shows them, since ions sit farther apart in a solid. crystal.js then gives the common ones their measured spacing.
  function shape(m, Bench) {
    var T = new Bench(1, 1), A = T.make(m, 0, 0), ionic = A.length > 1 && A.some(function (a) { return root.EL ? root.EL[a.el].metal : require('./build.js').EL[a.el].metal; }), k = ionic ? 1.5 : 1, sx = 0, sy = 0, sw = 0, xx = 0, yy = 0, xy = 0;
    A.forEach(function (a) { var w = WT[a.el]; sx += a.x * w; sy += a.y * w; sw += w; }); sx /= sw; sy /= sw; A.forEach(function (a) { var X = a.x - sx, Y = a.y - sy; xx += X * X; yy += Y * Y; xy += X * Y; });
    var th = -0.5 * Math.atan2(2 * xy, xx - yy), c = Math.cos(th), s = Math.sin(th), id = {};
    var at = A.map(function (a, i) { id[a.id] = i; var X = (a.x - sx) * k, Y = (a.y - sy) * k, used = 0; a.b.forEach(function (b) { if (!b.ionic) used += b.n; }); var q = a.ion ? a.ion * 0.8 : T.charge(a) * 1.05; return { el: a.el, x: X * c - Y * s, y: X * s + Y * c, q: Math.abs(q) < 0.03 ? 0 : q, ion: a.ion, used: used, r: m.lump ? GAP[a.el] / 2 : BALL[a.el] }; }), bonds = [];
    A.forEach(function (a, i) { a.b.forEach(function (b) { var j = id[b.o.id]; if (j > i) bonds.push([i, j, b.n, b.ionic]); }); });
    return { atoms: at, bonds: bonds, weight: sw }; }
  function fluid(m, Bench) {
    var S = shape(m, Bench), at = S.atoms, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, R = 0, I = 0, ion = S.bonds.some(function (b) { return b[3]; }), size = function (a) { return m.lump ? GAP[a.el] * 0.94 : SG[a.el]; };
    at.forEach(function (a) { var r = size(a) * 0.53; x0 = Math.min(x0, a.x - r); x1 = Math.max(x1, a.x + r); y0 = Math.min(y0, a.y - r); y1 = Math.max(y1, a.y + r); R = Math.max(R, Math.hypot(a.x, a.y)); I += WT[a.el] * (a.x * a.x + a.y * a.y); });
    // ALTERED: for moving around in a liquid or solid, every molecule weighs between 18 and 40. Very light ones would shake too fast for the steps taken here, and very heavy ones
    //   would hardly move. Gas speeds and bounces use the real weight.
    var mass = Math.max(18, Math.min(40, S.weight)), dx = 0, dy = 0, grip, hb = S.bonds.some(function (b) { var p = at[b[0]].el, q = at[b[1]].el; return !b[3] && ((p === 'H' && (q === 'O' || q === 'N')) || (q === 'H' && (p === 'O' || p === 'N'))); });
    at.forEach(function (a) { dx += a.q * a.x; dy += a.q * a.y; }); grip = m.lump ? 'metal' : ion ? 'ion' : hb ? 'hyd' : Math.hypot(dx, dy) > 0.25 ? 'polar' : 'faint';
    return { m: m, k: m.k, atoms: at, bonds: S.bonds, sites: at.map(function (a) { return { x: a.x, y: a.y, s: size(a), q: a.q }; }), ends: at.map(function (a, i) { return i; }), mass: mass, I: Math.max(6, I / S.weight * mass), weight: S.weight, grip: grip, R: R,
      hx: x1 - x0, hy: (y1 - y0) * (at.length === 1 ? 0.87 : at.length === 2 ? 0.92 : 0.95), far: Math.pow(2 * R + 7, 2), near: Math.pow(R + 3.6, 2), tm: m.tm, tb: m.tb, sub: m.tm === m.tb, stick: 7, f: 1,
      col: at.slice().sort(function (a, b) { return b.r - a.r; })[0].el }; }
  root.fluidOf = fluid;
})(typeof window === 'undefined' ? module.exports : window);

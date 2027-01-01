// Small Matter - electron clouds: where each electron is likely to be found.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
// Each speck is one draw from the electron's real probability. The sizes come from Slater's rules (a standard shortcut for how strongly each
// electron feels its nucleus). A shared pair is the two atoms' waves added together, then squared, leaning toward the atom that pulls harder.
(function (root) {
  'use strict';
  var A0 = 0.529, EL = root.EL, N4 = 3.7;
  // Slater's rules: how much of the nucleus an outer electron feels, and which shell it is in. Electrons in its own shell block 0.35 each,
  // those one shell in block 0.85, and deeper ones block fully. (The fourth shell counts as 3.7 and the fifth as 4, which is part of the rules.)
  // ASSUMPTION: Slater's shortcut leaves out the ripples close to the nucleus and treats every outer electron in a shell alike. The overall size is what it gets right.
  function slater(el) { var E = EL[el], I = E.inn, n = I.length + 1, s = (n === 1 ? 0.3 : 0.35) * (E.val - 1); I.forEach(function (S, q) { s += S[1] * (q === I.length - 1 ? 0.85 : 1); }); return { n: n, z: (E.p - s) / (n > 4 ? 4 : n > 3 ? N4 : n) / A0 }; }
  function core(el) { var E = EL[el], Z = E.p, I = E.inn; return I.map(function (S, q) { var s = (q ? 0.35 : 0.3) * (Math.min(S[1], 8) - 1); for (var k = 0; k < q; k++) s += I[k][1] * (k === q - 1 ? 0.85 : 1); return { n: q + 1, z: (Z - s) / (q + 1) / A0, c: S[1] }; }); }
  // the same picture every time: a small seeded random source
  function rnd(s) { return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  // distance from the nucleus follows r^(2n) e^(-2zr): a gamma distribution
  function rad(R, n, z) { var p = 0; for (var i = 0; i < 2 * n + 1; i++) p -= Math.log(1 - R()); return p / (2 * z); }
  function flat(R, r) { var u = 2 * R() - 1, g = R() * 6.28318, q = r * Math.sqrt(1 - u * u); return [q * Math.cos(g), q * Math.sin(g)]; }
  // sodium's one outer electron is really spread over twice the width shown, so very wide clouds are drawn in
  // ALTERED: at full width it would cover its neighbors. The shape is the same, only smaller.
  function fit(el, S) { return Math.min(1, EL[el].r * 1.3 / (S.n / S.z)); }
  // near: fine specks for a close view. far: fewer pixels, so soft light carries the shape instead.
  function sheet(w, h, far, pts, col, soft) { var px = far ? 40 : 105; var c = document.createElement('canvas'); c.width = Math.ceil(w * px); c.height = Math.ceil(h * px); var g = c.getContext('2d'), cx = c.width / 2, cy = c.height / 2; pts.forEach(function (p, i) { var x = cx + p[0] * px, y = cy + p[1] * px, k = p[2] || col; g.fillStyle = k; if (p[3] !== 0 && (far || i % 2 === 0)) { g.globalAlpha = far ? 0.075 : 0.05; g.beginPath(); g.arc(x, y, soft * (far ? 1.5 : 1) * px, 0, 6.2832); g.fill(); } g.globalAlpha = far ? 0.55 : 0.5; g.beginPath(); g.arc(x, y, far ? 0.9 : 1.5, 0, 6.2832); g.fill(); }); return { c: c, w: w, h: h }; }
  var own = {}, pair = {}, N = 170, GOLD = '#ffd27a';
  // one atom's unshared outer electrons (n of them, the last `gold` of them taken from a neighbor), plus its inner shells
  function ownSheet(el, n, gold, v, far) { var k = el + n + ',' + gold + ',' + v + (far ? 'f' : ''); if (own[k]) return own[k]; var S = slater(el), f = fit(el, S), R = rnd(77 + v * 991 + n * 13 + el.charCodeAt(0)), pts = [], i, m = 0; core(el).forEach(function (C) { for (i = 0; i < C.c * 26; i++) { var q = flat(R, rad(R, C.n, C.z)); q[2] = '#dff4ff'; pts.push(q); } });
    for (i = 0; i < n * N; i++) { var q = flat(R, rad(R, S.n, S.z) * f); if (i >= (n - gold) * N) q[2] = GOLD; q[3] = Math.hypot(q[0], q[1]) < 1.5 * S.n / S.z * f ? 1 : 0; pts.push(q); } var lim = 2.7 * S.n / S.z * f + 0.3; pts = pts.filter(function (q) { return Math.hypot(q[0], q[1]) < lim; }); return own[k] = sheet(lim * 2 + 0.4, lim * 2 + 0.4, far, pts, EL[el].col, 0.11); }
  // how far a shared pair leans, from how strongly each atom pulls (Pauling)
  function lean(a, b) { var d = EL[a].en - EL[b].en; return 0.5 + (d < 0 ? -0.5 : 0.5) * (1 - Math.exp(-0.25 * d * d)); }
  function pairSheet(a, b, n, v, far) { var k = a + b + n + ',' + v + (far ? 'f' : ''); if (pair[k]) return pair[k]; var A = slater(a), B = slater(b), d = EL[a].r + EL[b].r, w = lean(a, b), R = rnd(5 + v * 733 + a.charCodeAt(0) * 7 + b.charCodeAt(0) * 3 + n), pts = [], hx = d / 2 + 1.7, hy = 1.6;
    var wave = function (S, el, r, cos) { return Math.pow(r, S.n - 1) * Math.exp(-S.z * r) * (S.n > 1 ? 1 + 1.3 * cos : 1); }, norm = function (S, el) { var s = 0, i, r, u; for (i = 0; i < 40; i++) for (u = -0.95; u < 1; u += 0.1) { r = (i + 0.5) * 0.1; s += Math.pow(wave(S, el, r, u), 2) * r * r; } return 1 / Math.sqrt(s); }, na = norm(A, a) * Math.sqrt(w), nb = norm(B, b) * Math.sqrt(1 - w), top = 0, rho = function (x, y, zz, pi) { var ra = Math.hypot(x + d / 2, y, zz) + 1e-6, rb = Math.hypot(x - d / 2, y, zz) + 1e-6, s; if (pi) { s = na * Math.pow(ra, A.n - 2) * Math.exp(-A.z * ra) + nb * Math.pow(rb, B.n - 2) * Math.exp(-B.z * rb); return s * s * y * y; } s = na * wave(A, a, ra, (x + d / 2) / ra) + nb * wave(B, b, rb, -(x - d / 2) / rb); return s * s; };
    for (var q = 0; q < n; q++) { var pi = q > 0, i, x, y, got = 0; top = 0; for (i = 0; i < 6000; i++) top = Math.max(top, rho((R() * 2 - 1) * hx, (R() * 2 - 1) * hy, pi ? 0 : (R() * 2 - 1) * 0.6, pi)); top *= 0.8; for (i = 0; i < 90000 && got < 2 * N; i++) { x = (R() * 2 - 1) * hx; y = (R() * 2 - 1) * hy; var den = rho(x, y, (R() * 2 - 1) * 1.2, pi); if (den > top * 0.012 && R() * top < den) { pts.push([x, y, '', rho(x, y, 0, pi) > top * 0.13 ? 1 : 0]); got++; } } }
    var S = sheet(2 * hx + 0.4, 2 * hy + 0.4, far, pts, GOLD, 0.11); S.d = d; return pair[k] = S; }
  function lay(c, S, x, y, z, ang, sx, al) { if (al < 0.01) return; c.save(); c.globalAlpha = al; c.translate(x, y); c.rotate(ang); c.scale(sx, 1); c.drawImage(S.c, -S.w * z / 2, -S.h * z / 2, S.w * z, S.h * z); c.restore(); }
  // two sheets fade in and out against each other, so the cloud shimmers instead of spinning
  // ALTERED: the shimmer is only for looks. A real cloud in a resting atom doesn't change with time.
  function both(c, get, x, y, z, ang, sx, al, t) { var u = 0.5 + 0.5 * Math.sin(t * 1.3); lay(c, get(0), x, y, z, ang, sx, al * (0.35 + 0.65 * u)); lay(c, get(1), x, y, z, ang, sx, al * (1 - 0.65 * u)); }
  root.Cloud = { lean: lean, slater: slater,
    own: function (c, x, y, z, el, n, gold, t, al) { if (n <= 0 && !core(el).length) return; both(c, function (v) { return ownSheet(el, n, gold, v, z < 45); }, x, y, z, 0, 1, al, t + x * 0.01); },
    pair: function (c, ax, ay, bx, by, a, b, n, z, t, al) { var far = z < 45, S = pairSheet(a, b, n, 0, far), D = Math.hypot(bx - ax, by - ay) / z, k = Math.max(0.6, Math.min(2.2, D / S.d)); both(c, function (v) { return pairSheet(a, b, n, v, far); }, (ax + bx) / 2, (ay + by) / 2, z, Math.atan2(by - ay, bx - ax), k, al * (k > 1 ? 1 / Math.sqrt(k) : 1), t + ax * 0.01); } };
})(typeof window === 'undefined' ? module.exports : window);

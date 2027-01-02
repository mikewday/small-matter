// Small Matter - air pressure in different places, and what that does to melting and boiling points.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
(function (root) {
  'use strict';
  // p: pressure in atmospheres. w: where water boils there (sub: ice turns straight to gas). t: a usual temperature there.
  var PLACES = [
    { k: 'moon', dots: 0, n: 'The Moon', at: 'No air at all', p: 1e-8, air: 'none', w: -98, t: -170, tn: 'at night', say: 'With nothing pushing down, liquid water can’t exist here. Ice skips being a liquid and drifts off as gas. Only craters that never see the sun are cold enough to keep it.' },
    { k: 'mars', dots: 2, n: 'Mars', at: 'On the surface', p: 0.006, air: '1/170 of normal', w: 0, t: -60, tn: 'on average', say: 'The air is so thin that pure ice skips straight to gas when it warms past 0. That is why Mars has ice but no lakes.' },
    { k: 'suit', dots: 4, n: '12 miles up', at: 'Nearly twice as high as a jet', p: 0.062, air: '1/16 of normal', w: 37, t: -57, tn: 'up there', say: 'Water boils at body temperature here. Pilots who fly this high wear pressure suits for exactly this reason.' },
    { k: 'ever', dots: 7, n: 'Mount Everest', at: '5.5 miles up', p: 0.33, air: '1/3 of normal', w: 71, t: -20, tn: 'in summer', say: 'Less air is pushing down, so molecules escape sooner. Boiling water here is too cool to make good tea or cook pasta well.' },
    { k: 'denv', dots: 10, n: 'Denver', at: '1 mile up', p: 0.83, air: '5/6 of normal', w: 95, t: 10, tn: 'on average', say: 'A mile of air is now below you instead of above. Water boils a little cooler, so noodles need a few extra minutes.' },
    { k: 'sea', dots: 12, n: 'Sea level', at: 'At the beach', p: 1, air: 'normal', w: 100, t: 22, tn: 'in a room', say: 'Miles of air are stacked above you, pressing on every square inch with about 15 pounds. Water has to reach 100 °C to push back that hard and boil.' },
    { k: 'cook', dots: 17, n: 'Pressure cooker', at: 'In a kitchen', p: 2, air: '2 times normal', w: 121, t: 118, tn: 'while cooking', say: 'The pot traps its own steam, and that extra push keeps water liquid past 100. Hotter water cooks beans in minutes instead of hours.' },
    { k: 'venu', dots: 28, n: 'Venus', at: 'On the surface', p: 92, air: '92 times normal', w: 305, t: 465, tn: 'day and night', say: 'The air is so thick that water could stay liquid all the way to 305 °C. Venus is hotter than even that, so there is no water to find.' },
    { k: 'vent', dots: 42, n: 'Deep sea vent', at: '2 miles underwater', p: 300, air: '300 times normal', w: 374, crit: 1, t: 400, tn: 'where it comes out', say: 'So much water is pressing down that boiling can’t happen at all. Past 374 °C, water becomes something in between a liquid and a gas.' },
    { k: 'tita', dots: 14, n: 'Titan', at: 'Saturn’s biggest moon', p: 1.45, air: '1½ times normal', w: 111, t: -179, tn: 'every day', say: 'The push is close to Earth’s, but the cold is extreme. Water ice is as hard as rock here. The rain and lakes are methane, so try filling the space with that.' }
  ];
  // critical point of each substance: [degrees C, atmospheres], then triple point for the two that skip being liquid at sea level
  var CR = { H2: [-240, 12.8], O2: [-118.6, 49.8], N2: [-146.9, 33.5], CO2: [31, 72.8, -56.6, 5.11], CO: [-140.3, 34.5], NO: [-93, 64], Cl2: [143.8, 76], H2O2: [457, 214], H3N: [132.3, 111.3], H4N2: [380, 145], CH4: [-82.6, 45.4], C2H2: [35.2, 60.6, -80.7, 1.26], C2H4: [9.2, 49.7], C2H6: [32.2, 48.1], C3H8: [96.7, 41.9], CH4O: [239.4, 79.8], C2H6O: [240.8, 60.6], CH2O: [135, 65], C2H4O2: [319, 57], CHN: [183.5, 53], CCl3H: [263.2, 54], ClH: [51.5, 82] };
  // where a substance melts and boils under this much pressure: a straight line of log(pressure) against 1/temperature,
  // through the measured sea-level boiling point and the measured critical point
  // ASSUMPTION: the heat it takes to boil something is the same at every temperature, which is what makes that line straight. It really drops a little as things get hotter, so the far ends are less exact.
  // ASSUMPTION: if the critical point isn't listed, boiling is taken to need about 100 joules per mole for each kelvin (close to Trouton's rule).
  // ASSUMPTION: pressure doesn't move melting points, which is nearly true for the places here. Salts and metals keep their sea-level values. Gravity is the same everywhere.
  function points(m, pl) {
    var r = function (v) { return pl.k === 'sea' ? v : Math.round(v); };
    if (!m || m.k === 'H2O') return { tm: pl.w <= 0 ? pl.w : 0, tb: pl.w, sub: pl.w <= 0, crit: !!pl.crit };
    if (m.piece) return { tm: m.tm, tb: m.tb, sub: false, crit: false };
    if (m.tb > 5000) return { tm: m.tm, tb: m.tb, sub: false, crit: false };
    var c = CR[m.k], K = 273.15, tb0 = m.tb + K, A, tp = c && c[2] !== undefined, tm = m.tm, T;
    if (pl.k === 'sea') return { tm: m.tm, tb: m.tb, sub: m.tm === m.tb, crit: false };
    if (tp) { tm = c[2]; if (pl.p < c[3]) { A = Math.log(c[3]) / (1 / tb0 - 1 / (tm + K)); T = 1 / (1 / tb0 - Math.log(pl.p) / A) - K; return { tm: r(T), tb: r(T), sub: true, crit: false }; } A = Math.log(c[1] / c[3]) / (1 / (tm + K) - 1 / (c[0] + K)); T = 1 / (1 / (tm + K) - Math.log(pl.p / c[3]) / A) - K; }
    else { A = c ? Math.log(c[1]) / (1 / tb0 - 1 / (c[0] + K)) : 12 * tb0; T = 1 / (1 / tb0 - Math.log(pl.p) / A) - K; }
    if (c && pl.p >= c[1]) return { tm: tm, tb: c[0], sub: false, crit: true };
    if (T < tm + 2) return { tm: r(T), tb: r(T), sub: true, crit: false };
    return { tm: tm, tb: r(T), sub: false, crit: false }; }
  // gas molecules sit farther apart when less is pushing on them: about 12 widths at sea level
  root.PLACES = PLACES; root.pointsAt = points; root.gapAt = function (p) { return 12 / Math.cbrt(p); };
})(typeof window === 'undefined' ? module.exports : window);

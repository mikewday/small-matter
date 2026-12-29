// Small Matter - the reaction collection. It notices what each mix turns into, works out the overall reaction, and keeps every small step so it can be replayed.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
(function () {
  'use strict';
  const $ = i => document.getElementById(i), M = window.SM, cap = t => t.charAt(0).toUpperCase() + t.slice(1), el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; };
  // steps: one small reaction between two things. made: what a whole mix turned into.
  const steps = new Map(), made = new Map(); let run = null, timer = 0;
  // “O + Fe” and “Fe + O” are the same step
  const names = new Map(), canon = (a, b) => [a, b].map(t => t.split(' + ').sort().join('+')).join('>');
  const molOf = b => kindOf(parseMol(b)).m, atomsOf = m => m.lump ? [m.k] : parseMol(m.b).e;

  // ---- noticing
  function begin(S, from) { return run = { S, from, seen: new Map(), n: 0, key: '', mine: '', since: 0, told: false }; }
  function did(R, e, T) {
    if (!R.n++) { R.spark = R.S.sparked !== undefined; R.T = T; } R.dirty = true;
    if (e.A.lump || e.B.lump) return; const q = M.eq(e); if (e.P.length === 2 && e.P.includes(e.A) && e.P.includes(e.B)) return;
    const same = canon(q[0], q[1]), k = names.get(same) || q[0] + ' → ' + q[1]; names.set(same, k); R.seen.set(k, (R.seen.get(k) || 0) + 1); if (steps.has(k) || steps.size > 600) return;
    const r = v => Math.round(v), s = { k, a: e.A.m.b, b: e.B.m.b, t: e.type, p: e.P.map(p => p.m.b), dH: r(e.dH), T0: r(e.T0), T1: r(e.T1) }; if (e.C && !e.C.lump) { s.c = e.C.m.b; s.Tc0 = r(e.Tc0); s.Tc = r(e.Tc); } steps.set(k, s); later(); }

  // ---- the overall reaction: the smallest whole numbers that leave every atom accounted for
  function balance(I, O) { const n = I.length + O.length, E = [...new Set([...I, ...O].flatMap(atomsOf))], V = E.map(e => [...I, ...O].map((m, i) => (i < I.length ? 1 : -1) * atomsOf(m).filter(a => a === e).length)), top = n < 5 ? 10 : n < 6 ? 6 : 3; let best = null;
    [1, 0].some(low => { const c = []; (function go(i, sum) { if (best && sum >= best.sum) return; if (i === n) { if (sum && c.slice(0, I.length).some(Boolean) && V.every(v => v.reduce((t, x, q) => t + x * c[q], 0) === 0)) best = { sum, c: c.slice() }; return; } for (let q = i < I.length ? low : 1; q <= top; q++) { c[i] = q; go(i + 1, sum + q); } })(0, 0); return best; }); return best && best.c; }
  function look() { const R = run; if (!R || M.sim !== R.S || !R.n || !R.dirty && R.told) return; R.dirty = false; const S = R.S, had = new Set(R.from.map(q => q[0])), I = R.from.map(q => NAMES[q[0]]), all = S.tally().filter(q => q.n && !had.has(q.F.m.k) && !q.F.m.lump).sort((a, b) => b.n - a.n), tot = S.n, whole = all.filter(q => !q.F.m.piece && q.n >= Math.max(3, tot * 0.03)), bits = all.filter(q => q.F.m.piece && q.n >= Math.max(4, tot * 0.05)), C = [...whole, ...bits].slice(0, 6).map(q => q.F.m); if (!whole.length && !(bits.length && bits[0].n >= tot * 0.08)) return settle(R);
    let O = null, c = null; const tryIt = L => { if (c) return; const b = balance(I, L); if (b) { c = b; O = L; } }; tryIt([C[0]]); C.slice(1).forEach(m => tryIt([C[0], m])); if (!c && I.length < 4) for (let i = 1; i < C.length; i++) for (let j = i + 1; j < C.length; j++) tryIt([C[0], C[i], C[j]]); if (!c) return settle(R);
    const used = R.from.filter((q, i) => c[i]).map(q => q[0]), key = used.slice().sort().join('+') + '>' + O.map(m => m.k).sort().join('+');
    if (key !== R.key) { if (R.mine && R.mine !== key) made.delete(R.mine); R.mine = made.has(key) ? '' : key; R.key = key; R.since = performance.now(); R.told = !R.mine; }
    const old = made.get(key), way = R.spark ? 500 : R.T, was = old ? old.spark ? 500 : old.T : 1e9, easier = !old || way < was, main = O[0].b, H = m => kindOf(parseMol(m.lump ? m.k + ';' : m.b)).H, heat = [...I, ...O].reduce((t, m, i) => t + (i < I.length ? -1 : 1) * c[i] * H(m), 0), cold = heat > 15, rate = k => { const s = steps.get(k); return s ? (s.p.includes(main) ? 1000 : 0) + (cold ? (I.some(m => m.b === s.a || m.b === s.b) ? 1500 : 0) + s.dH : -s.dH) : -1e9; }, often = [...R.seen].sort((a, b) => b[1] - a[1]).map(z => z[0]), best = often.concat(old ? old.steps : []).sort((a, b) => rate(b) - rate(a))[0] || '', list = [...new Set([best, ...often, ...(old ? old.steps : [])])].filter(k => steps.has(k)).slice(0, 24);
    made.set(key, { k: key, from: easier ? R.from : old.from, c, i: R.from.map(q => q[0]), o: O.map(m => m.b), T: easier ? R.T : old.T, spark: easier ? !!R.spark : old.spark, heat: heat < -15 ? 1 : heat > 15 ? -1 : 0, steps: list, best }); later(); settle(R); }
  // tell people once, after it has stopped changing its mind
  function settle(R) { if (R.told || !R.mine || performance.now() - R.since < 3500 || M.watch || $('col').open || $('toast').classList.contains('show') || window.TRY && TRY.state[1]) return; R.told = true; M.toast('New in your collection: ' + title(made.get(R.mine))); }
  setInterval(() => { if (!document.hidden) look(); }, 900);

  // ---- words
  const nm = m => M.low(m), title = q => cap(q.i.filter((k, i) => q.c[i]).map(k => nm(NAMES[k])).join(' + ')) + ' → ' + q.o.map(b => nm(molOf(b))).join(' + ');
  const eqOf = q => { const w = (n, m) => (n > 1 ? n + ' ' : '') + m.f, I = q.i.length; return q.i.map((k, i) => q.c[i] ? w(q.c[i], NAMES[k]) : '').filter(Boolean).join(' + ') + ' → ' + q.o.map((b, i) => w(q.c[I + i], molOf(b))).join(' + '); };
  const deg = v => v.toLocaleString('en-US').replace('-', '−') + ' °C', how = q => q.spark ? 'Started with a spark' : q.T > 30 ? 'Heated to ' + deg(q.T) : q.T >= 15 ? 'Started by itself at room temperature' : 'Started by itself, even at ' + deg(q.T);
  const tag = v => el('span', v > 0 ? 'Gave off heat' : v < 0 ? 'Took in heat' : 'Almost no heat', 'tg ' + (v > 0 ? 'warm' : v < 0 ? 'cool' : 'even'));

  // ---- the pages
  let live = [], raf = 0, last = 0;
  function film(box, k) { const s = steps.get(k), P = s && M.stepPlan(s); if (!P) return; const c = document.createElement('canvas'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Replay of ' + k); box.append(c); live.push({ c, P, pt: 1.2 }); }
  function play(now) { raf = 0; if (!$('col').open || $('colT').dataset.t !== 'r') { live = []; return; } const el = Math.min(0.05, (now - last) / 1000 || 0.016), calm = window.SMK.calm; last = now; live.forEach(q => { const r = q.c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !r.width) return; const d = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width), h = Math.round(r.height), g = q.c.getContext('2d'); if (q.c.width !== Math.round(w * d)) { q.c.width = Math.round(w * d); q.c.height = Math.round(h * d); } g.setTransform(d, 0, 0, d, 0, 0); const end = M.stepShow(g, q.P, q.pt, w, h); q.pt += calm ? 0 : el; if (q.pt > end) q.pt = 0; }); raf = requestAnimationFrame(play); }
  function page(head, n) { const G = $('colG'); live = []; $('colT').dataset.t = 'r'; document.querySelector('#col .bar').hidden = true; $('colN').textContent = n; G.replaceChildren(...head); if (!$('col').open) $('col').showModal(); G.scrollTop = 0; last = performance.now(); if (!raf) raf = requestAnimationFrame(play); return G; }
  function list(back) { const L = [...made.values()].reverse(), G = page([], L.length + ' found');
    if (!L.length) { G.append(el('h3', 'Nothing here yet'), el('p', 'Mix some things in the chamber and make them react. Each new reaction you cause lands here by itself, with a replay.', 'gi')); const b = el('button', 'Back to the chamber'); b.onclick = () => $('col').close(); G.append(b); return; }
    const box = el('div', '', 'grid'); G.append(el('h3', 'What you made'), box); L.forEach(q => { const a = el('article', '', 'rx'); film(a, q.best); a.append(el('b', title(q)), el('div', eqOf(q), 'eq')); const l = el('div', '', 'ln'); l.append(tag(q.heat), el('i', how(q))); l.lastChild.style.fontStyle = 'normal'; a.append(l); const idle = q.i.filter((k, i) => !q.c[i]); if (idle.length) a.append(el('p', cap(idle.map(k => nm(NAMES[k])).join(' and ')) + ' didn’t join in.'));
      const r = el('div', '', 'two'), t = el('button', 'Try it again'), s = el('button', 'See the steps'); t.onclick = () => M.redo(q.from, q.T, q.spark); s.onclick = () => one(q, G.scrollTop); r.append(t); if (q.steps.length) r.append(s); a.append(r); box.append(a); }); if (back) G.scrollTop = back; }
  const KINDS = [['join', 'Joined', 'Two became one. A new bond formed, and that gives off heat.'], ['swap', 'Traded partners', 'One bond broke and another formed. If the new bond is stronger, it gives off heat.'], ['snap', 'Broke apart', 'A hard hit snapped a bond. That takes in heat.']];
  function one(q, y) { const b = el('button', '‹ All reactions', 'bk'), S = q.steps.map(k => steps.get(k)).filter(Boolean), G = page([b, el('h3', title(q)), el('p', 'Molecules only meet two at a time, so a reaction happens in small steps. These are the ones that happened most in your chamber.', 'gi')], S.length + (S.length === 1 ? ' step' : ' steps')); b.onclick = () => list(y);
    KINDS.forEach(K => { const L = S.filter(s => s.t.startsWith(K[0])); if (!L.length) return; const box = el('div', '', 'grid'); G.append(el('h3', K[1]), el('p', K[2], 'gi'), box); L.forEach(s => { const a = el('article', '', 'rx'); film(a, s.k); const l = el('div', '', 'ln'); l.append(tag(s.dH < -15 ? 1 : s.dH > 15 ? -1 : 0)); a.append(el('div', s.k, 'eq'), l); box.append(a); }); }); }
  $('ctR').onclick = () => { look(); list(); }; $('sdAll').onclick = () => { look(); list(); };

  // ---- keeping it
  function later() { if (timer) return; timer = setTimeout(() => { timer = 0; try { localStorage.setItem('sm-react', JSON.stringify(pack())); } catch (e) {} }, 1500); }
  function pack() { const use = new Set([...made.values()].flatMap(q => q.steps)); return { made: [...made.values()], steps: [...steps.values()].filter(s => use.has(s.k)) }; }
  // only take in things that make sense: real elements, bonds between atoms that exist, reactions that this chamber can really do
  const num = v => typeof v === 'number' && isFinite(v) ? Math.max(-273, Math.min(20000, Math.round(v))) : 22, mol = b => { if (typeof b !== 'string' || b.length > 160 || !/^[A-Z][a-z]?( [A-Z][a-z]?)*;?(\d+[-=#]\d+(,\d+[-=#]\d+)*)?$/.test(b)) return false; const g = parseMol(b); return g.e.length < 25 && g.e.every(e => Object.hasOwn(EL, e)) && g.b.every(z => z[0] < g.e.length && z[1] < g.e.length && z[0] !== z[1]); };
  function add(d) { if (!d || typeof d !== 'object') return; const A = v => Array.isArray(v) ? v : [];
    A(d.steps).slice(0, 600).forEach(s => { if (!s || typeof s.k !== 'string' || steps.has(s.k) || !mol(s.a) || !mol(s.b) || !A(s.p).length || !s.p.every(mol) || !/^(join|swap|snap0|snap1)$/.test(s.t)) return; const q = { k: s.k.slice(0, 120), a: s.a, b: s.b, t: s.t, p: s.p, dH: num(s.dH), T0: num(s.T0), T1: num(s.T1) }; if (typeof s.dH === 'number' && s.dH < -273) q.dH = Math.max(-5000, Math.round(s.dH)); if (mol(s.c)) { q.c = s.c; q.Tc0 = num(s.Tc0); q.Tc = num(s.Tc); } const z = q.k.split(' → '), c = z.length === 2 && canon(z[0], z[1]); if (!c || names.has(c)) return; names.set(c, q.k); steps.set(q.k, q); });
    A(d.made).slice(0, 300).forEach(q => { if (!q || typeof q.k !== 'string' || made.has(q.k)) return; const ok = k => typeof k === 'string' && Object.hasOwn(NAMES, k) && M.canFill(NAMES[k]), from = A(q.from).filter(z => Array.isArray(z) && ok(z[0])).slice(0, 6).map(z => [z[0], Math.max(1, Math.min(9, Math.round(z[1]) || 1))]), i = A(q.i), o = A(q.o), c = A(q.c); if (!from.length || !i.length || !i.every(ok) || !o.length || !o.every(mol) || c.length !== i.length + o.length || !c.every(n => Number.isInteger(n) && n >= 0 && n < 20)) return; const N = {}; [...i.map(k => NAMES[k]), ...o.map(molOf)].forEach((m, z) => atomsOf(m).forEach(e => { N[e] = (N[e] || 0) + (z < i.length ? c[z] : -c[z]); })); if (Object.values(N).some(Boolean)) return; const L = A(q.steps).filter(k => steps.has(k)).slice(0, 24); made.set(q.k, { k: q.k, from, c, i, o, T: num(q.T), spark: !!q.spark, heat: Math.sign(+q.heat || 0), steps: L, best: L.includes(q.best) ? q.best : L[0] || '' }); }); later(); }
  try { add(JSON.parse(localStorage.getItem('sm-react') || 'null')); } catch (e) {}
  window.LOG = { begin, did, pack, add, list, look, get made() { return [...made.values()]; }, get steps() { return [...steps.values()]; }, title, eqOf };
})();

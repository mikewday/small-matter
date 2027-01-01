// Small Matter - guided reactions: a mix is loaded for you, and each tap of the button does the next step and says what to watch.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
// To add a lesson, add an entry to LESSONS. Nothing else needs to change.
(function () {
  'use strict';
  const $ = i => document.getElementById(i), M = window.SM, CAT = window.CAT, n = k => M.countOf(k), S = () => M.sim;
  // a molecule by its key, or by name for the thousands that only the catalog knows
  const key = k => k[0] === '=' ? CAT.full(CAT.search(k.slice(1)).list[0]).k : k;
  const load = (list, o) => { o = o || {}; M.goPlace('sea', true); M.fillChamber(list.map(q => ({ k: key(q[0]), parts: q[1] })), { T: 22 }); M.setT(o.T === undefined ? 22 : o.T); M.setMode('drop'); if (o.close) M.goLevel(1); };
  // put the spark on the fuel molecule nearest the middle, so it never lands on empty space
  const light = () => { const s = S(), R = s.room(), cx = s.w / 2, cy = (R.y0 + R.y1) / 2; let b = -1, d0 = 1e9; for (let i = 0; i < s.n; i++) { const e = s.kd[s.sp[i]].g.e; if (!s.free[i] || !e.includes('C') && !e.includes('H') || n('H2O') && s.fl[s.sp[i]].k === 'H2O') continue; const d = Math.hypot(s.x[i] - cx, s.y[i] - cy); if (d < d0) { d0 = d; b = i; } } if (b >= 0) M.fireAt(s.x[b], s.y[b]); };
  const ice = () => { const c = S().count(); return c.ice / Math.max(1, c.water); }, wet = () => Math.round(S().wetT()), deg = v => String(v).replace('-', '−') + ' °C';
  // carbon atoms that have clumped into pieces of more than six: the first specks of soot
  const soot = () => { const s = S(); let c = 0; for (let i = 0; i < s.n; i++) { const e = s.kd[s.sp[i]].g.e.filter(x => x === 'C').length; if (e > 6) c += e; } return c; };
  const count = (c, f) => c + ' ' + f;
  // t: title. Each step: b = the button that leads to it, d = what to watch, go = what happens, ok = when there is something to say (s = seconds so far), a = what just happened and why
  const LESSONS = [
    { k: 'g-burn', t: 'Burn butane with plenty of oxygen', steps: [
      { go: () => load([['=butane', 2], ['O2', 17]]), d: 'This is butane (C₄H₁₀), the fuel in a lighter, mixed with oxygen (O₂). At room temperature they only bounce, because their hits are too gentle to break a bond.' },
      { b: 'Add a spark', go: light, d: 'The spark breaks a few bonds. Watch the fire spread by itself.', ok: s => n('CO2') > 8 || s > 20, a: 'The new bonds give off more heat than it took to break the old ones. That heat breaks the next molecule, so the fire keeps itself going.' },
      { b: 'See one up close', go: () => M.startWatch(S().w / 2, S().h / 2), d: 'Looking for the next reaction…', ok: () => !M.watch || M.watch.loop && !M.watch.hold && M.seen(), a: 'That was one small step. Butane doesn’t turn into water in one jump. It comes apart and trades partners many times on the way.' },
      { b: 'Let it finish', go: () => { if (M.watch) M.closeGlass(); M.goLevel(0); }, d: 'Watch what is left as it slows down.', ok: s => s > 5 && S().hottest() < 1900 || s > 18, a: () => `Now it is mostly water (${count(n('H2O'), 'H₂O')}) and carbon dioxide (${count(n('CO2'), 'CO₂')}). ` + M.atomCount() }] },
    { k: 'g-starve', t: 'Burn butane with too little oxygen', steps: [
      { go: () => load([['=butane', 2], ['O2', 4]]), d: 'The same fuel, but with less than a third of the oxygen it needs to burn all the way.' },
      { b: 'Add a spark', go: light, d: 'Watch what the carbon ends up with.', ok: s => s > 14, a: () => `There isn’t enough oxygen to go around. Much of the carbon got only one oxygen, which makes carbon monoxide (${count(n('CO'), 'CO')}). It is poisonous and has no smell, so stoves and heaters need fresh air.` },
      { b: 'Give it more oxygen', go: () => { light0 = n('CO2'); M.addMore([{ k: 'O2', n: 45 }]); M.goLevel(0); setTimeout(() => { if (at >= 0) light(); }, 1500); }, d: 'Fresh oxygen goes in, then one more spark.', ok: s => s > 16, a: () => n('CO2') > light0 + 3 ? `The leftovers burned too. Carbon dioxide (CO₂) went from ${light0} to ${n('CO2')}. With enough oxygen, the fuel can burn all the way.` : 'The leftovers can burn too, once there is oxygen for them. Tap Spark and the chamber to help it along.' },
      { b: 'Where does soot come from?', go: () => { load([['C2H2', 4], ['O2', 1]]); setTimeout(() => { if (at >= 0) light(); }, 1800); }, d: 'This is acetylene (C₂H₂). It has more carbon for each hydrogen than butane, and there is even less oxygen. Here comes the spark.', ok: s => s > 9 && soot() > 11 || s > 22, a: () => soot() ? 'Carbon that finds no oxygen joins up with other carbon instead. Those clumps are the first specks of soot, the black in smoke.' : 'Carbon that finds no oxygen can join up with other carbon and grow into soot, the black in smoke. None grew big this time. It happens by chance, so try it again.' }] },
    { k: 'g-potassium', t: 'Potassium in water: a fire with no spark', steps: [
      { go: () => load([['H2O', 8], ['O2', 3]]), d: 'Just water (H₂O), with oxygen (O₂) in the air above it. Nothing here burns.' },
      { b: 'Drop in potassium', go: () => load([['H2O', 8], ['K', 1], ['O2', 3]]), d: 'Potassium holds its outer electron loosely. Watch what water does to it.', ok: s => S().lit2 || s > 25, a: () => 'Potassium hands electrons to the water. That splits off hydrogen gas (H₂) and gives off a lot of heat.' + (S().lit2 ? ' It got hot enough to melt the metal and light the hydrogen, with no spark.' : '') },
      { b: 'What is left?', go: () => 0, d: 'Potassium ions (K⁺) and hydroxide ions (OH⁻) are now in the water. Hydroxide makes the water able to burn skin. In real life this splashes and can explode, so only trained people do it, behind a shield.' }] },
    { k: 'g-calcium', t: 'Heat with no fire: calcium chloride', steps: [
      { go: () => load([['H2O', 1]], { close: 1 }), d: 'Plain water at 22 °C. Keep an eye on its temperature.' },
      { b: 'Add calcium chloride', go: () => load([['H2O', 12], ['CaCl2', 1]], { close: 1 }), d: 'This salt melts ice on roads. Watch the water’s temperature.', ok: s => wet() > 40 || s > 20, a: () => `The water is at ${deg(wet())}. Pulling the crystal apart uses heat, but water grips these ions so hard that it gives back even more.` },
      { b: 'Stir it', go: () => $('stirB').click(), d: 'The grains lift off the bottom and meet fresh water.', ok: s => s > 9, a: 'Stirring helps the rest dissolve sooner. It doesn’t change how much heat each bit gives off. Some instant hot packs work this way.' },
      { b: 'Now try potassium chloride', go: () => load([['H2O', 8], ['ClK', 1]], { close: 1 }), d: 'A different salt. Watch the temperature again.', ok: s => wet() < 15 || s > 22, a: () => `This time the water cooled to ${deg(wet())}. Pulling this crystal apart uses more heat than the water gives back. Instant cold packs use the same idea with a different salt.` }] },
    { k: 'g-still', t: 'Water below freezing that isn’t ice', steps: [
      { go: () => load([['H2O', 1]], { close: 1 }), d: 'Very clean water, sitting still at 22 °C.' },
      { b: 'Cool it to −6 °C', go: () => M.setT(-6), d: 'Water freezes at 0 °C. Watch what happens when it gets there.', ok: s => s > 5, a: () => ice() > 0.1 ? 'Ice has already started on its own this time. A few molecules happened to line up, and the rest are copying them.' : 'It is below freezing and still liquid. Ice needs a few molecules to line up first, and in still water they haven’t yet.' },
      { b: 'Stir it', go: () => { if (ice() < 0.1) $('stirB').click(); }, d: 'One jolt is enough. Watch the ice spread.', ok: s => ice() > 0.95 || s > 15, a: 'A few lined up and the rest copied the pattern. Locking together gives off heat, so the water jumped back up toward 0 °C as it froze.' },
      { b: 'Warm it up', go: () => M.setT(20), d: 'Back to room temperature.', ok: s => ice() < 0.05 || s > 20, a: 'Above 0 °C the molecules shake too hard to stay in the pattern, so the ice melts. Nothing was used up. You can do this again and again.' }] }];
  let at = -1, st = 0, t0 = 0, told = false, mine = null, light0 = 0;
  const btn = (t, fn, c) => { const b = document.createElement('button'); b.textContent = t; b.onclick = fn; if (c) b.className = c; return b; }, say = v => typeof v === 'function' ? v() : v;
  function draw() { const L = LESSONS[at], q = L.steps[st], last = st === L.steps.length - 1, wait = q.ok && !told; $('qBox').className = 'guide'; $('qX').textContent = 'Leave'; $('qN').textContent = L.t + ' ·\u00a0' + (st + 1) + '\u00a0of\u00a0' + L.steps.length; $('qT').textContent = ''; $('qP').hidden = false; $('qP').textContent = say(told && q.a ? q.a : q.d); $('qA').className = '';
    const B = []; if (wait) { const w = btn('Watch…', () => 0, 'main'); w.disabled = true; B.push(w); } else if (!last) B.push(btn(L.steps[st + 1].b, () => step(st + 1), 'main')); else B.push(btn('Keep playing', stop), btn(at === LESSONS.length - 1 ? 'All lessons' : 'Next lesson', () => { const i = at + 1; stop(); if (i < LESSONS.length) start(i); else $('tryB').click(); }, 'main')); $('qA').replaceChildren(...B); if (last && !wait) window.TRY.mark(L.k); }
  function step(i) { st = i; told = false; t0 = performance.now(); const q = LESSONS[at].steps[i]; if (M.watch) M.closeGlass(); q.go(); mine = S(); draw(); }
  function start(i) { window.TRY.stop(); M.quit(); at = i; document.body.classList.add('asking'); $('qBox').hidden = false; step(0); }
  // leaving keeps whatever is in the chamber
  function stop() { if (at < 0) return; at = -1; document.body.classList.remove('asking'); $('qBox').hidden = true; if (M.watch) M.closeGlass(); M.fresh(); }
  setInterval(() => { if (at < 0 || document.hidden) return; if (S() !== mine || M.mode !== 'drop') return stop(); $('qBox').hidden = !!M.watch; // the close-up needs the room; the text comes back when it is closed
    const q = LESSONS[at].steps[st]; if (told || !q.ok) return; const s = (performance.now() - t0) / 1000; if (s > 4.5 && q.ok(s)) { // long enough to read what to watch for before the answer replaces it
      told = true; if (M.watch) { M.closeGlass(); $('qBox').hidden = false; } draw(); } }, 250);
  function list(done) { $('gL').replaceChildren(...LESSONS.map((L, i) => { const b = btn('', () => { $('qD').close(); start(i); }), m = document.createElement('i'), ok = done.has(L.k); m.textContent = ok ? '✓' : i + 1; if (ok) b.className = 'ok'; b.append(m, L.t); return b; })); }
  window.GUIDE = { list, start, stop, next: () => step(st + 1), get on() { return at >= 0; }, get state() { return [at, st, told]; }, keys: LESSONS.map(L => L.k), LESSONS };
})();

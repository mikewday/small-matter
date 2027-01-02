// Small Matter - shows Fahrenheit, in smaller type, next to every Celsius temperature in the page's text.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
// The cards, lessons and quizzes are written in Celsius only. This watches the page and adds the other number, so nobody has to keep two in step by hand.
// Text drawn inside pictures (canvas) isn't part of the page, so films.js, plasma.js and the close-ups call TEMPF themselves.
(function () {
  'use strict';
  // Round Celsius numbers of 1,000 or more are themselves rounded, so their Fahrenheit is too: 2,000 °C is given as 3,600 °F, not 3,632.
  const F = c => { const f = c * 9 / 5 + 32, big = Math.abs(c) >= 1000 && c % 100 === 0, v = big ? Math.round(f / 100) * 100 : c % 1 && Math.abs(c) < 10 ? Math.round(f * 10) / 10 : Math.round(f); return (v === 0 ? 0 : v).toLocaleString('en-US').replace('-', '−') + ' °F'; };
  window.TEMPF = F;
  // a number, then °C, unless a bracket already follows it. The sliders and the reading in the corner show their own.
  const RE = /([−-]?\d[\d,]*(?:\.\d+)?) °C(?! \()/g, SKIP = '#tOut,#inn,script,style,textarea,.tf';
  function fix(n) { if (n.nodeType === 3) { const s = n.nodeValue; if (!s.includes('°C') || !n.parentElement || n.parentElement.closest(SKIP)) return; let m, at = 0; const out = []; RE.lastIndex = 0; while ((m = RE.exec(s))) { const i = document.createElement('i'), e = m.index + m[0].length; i.className = 'tf'; i.textContent = ' (' + F(+m[1].replace(/,/g, '').replace('−', '-')) + ')'; out.push(s.slice(at, e), i); at = e; } if (out.length) { out.push(s.slice(at)); n.replaceWith(...out); } } else if (n.nodeType === 1 && n.textContent.includes('°C')) [...n.childNodes].forEach(fix); }
  // once a number has its partner, the text that follows starts with something else, so a second pass must not add another
  const done = n => n.nodeType === 3 && n.nextSibling && n.nextSibling.nodeType === 1 && n.nextSibling.classList.contains('tf');
  const run = L => L.forEach(q => { if (q.type === 'characterData') { if (!done(q.target)) fix(q.target); } else q.addedNodes.forEach(n => { if (!done(n)) fix(n); }); });
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true, characterData: true }); fix(document.body);
})();

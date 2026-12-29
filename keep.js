// Small Matter - keeping your work in a file on your own device, and opening it again. Nothing is sent anywhere.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
(function () {
  'use strict';
  const $ = i => document.getElementById(i), say = t => { $('kpM').textContent = t; };
  // on claude.ai a page may only hand over a file through this helper; on an ordinary website the browser does it directly
  let helper = null; if (window.claude && window.claude.use) window.claude.use('downloads').then(d => { helper = d; }).catch(() => {});
  function day() { const d = new Date(), p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  async function save() { const name = ($('kpI').value.trim().replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 40) || 'small-matter') + ' ' + day() + '.json', text = JSON.stringify(Object.assign({ app: 'small-matter', v: 1, saved: day() }, window.SM.pack()), null, 1), blob = new Blob([text], { type: 'application/json' });
    if (helper) { try { await helper.save({ filename: name, data: blob }); say('Saved as ' + name + '. Keep it somewhere you can find it.'); } catch (e) { say('The file was not saved. Press Save a file to try again.'); } return; }
    if (window.claude && window.claude.use) return say('This view can’t save files yet. Wait a few seconds and try again.');
    const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); say('Saved as ' + name + '. Look in your Downloads.'); }
  async function open(f) { if (!f) return; let d; try { if (f.size > 2e6) throw 0; d = JSON.parse(await f.text()); } catch (e) { return say('That file could not be read. Choose one you saved from Small Matter.'); }
    if (!d || d.app !== 'small-matter') return say('That is not a Small Matter file.'); const n = window.SM.unpack(d); $('keep').close(); window.SM.toast('Welcome back. ' + n + (n === 1 ? ' molecule' : ' molecules') + ' in your collection.'); }
  const clr = $('kpC'), CLR = clr.textContent; let sure = 0; clr.onclick = () => { if (!sure) { clr.textContent = 'Tap again to erase everything here'; sure = setTimeout(() => { sure = 0; clr.textContent = CLR; }, 4000); return; } window.SM.forget(); };
  $('keepB').onclick = () => { window.SM.autoKeep(); $('kpA').textContent = window.SM.keptWell() ? 'This browser also keeps a copy by itself as you go, so you can close the page and come back. That copy can disappear if you clear your browsing data, use a private window, or switch devices. Save a file for anything you want to keep.' : 'This view isn’t letting the page keep its own copy, so save a file before you close it.'; say(''); $('keep').showModal(); }; $('kpX').onclick = () => $('keep').close(); $('kpS').onclick = save; $('kpO').onclick = () => $('kpF').click(); $('kpF').onchange = e => { open(e.target.files[0]); e.target.value = ''; };
})();

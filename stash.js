// Small Matter - a second copy of your progress, only when this page is opened inside claude.ai, where the browser's own copy can vanish between visits.
// It goes in the part of the page's storage that belongs to the person looking. On an ordinary website none of this runs and nothing leaves the device.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
(function () {
  'use strict';
  const M = window.SM; let doc = null, last = '', busy = false, ready = false, off = false;
  const grab = () => { const p = M.pack(), d = { found: p.found, tries: p.tries, reactions: p.reactions }; let t = JSON.stringify(d); if (t.length > 150000) t = JSON.stringify({ found: p.found, tries: p.tries }); return t; };
  async function put() { if (!ready || busy || off) return; let t; try { t = grab(); } catch (e) { return; } if (t === last) return; busy = true; try { await doc.set({ v: 1, text: t }); last = t; } catch (e) {} busy = false; }
  async function start() { if (!window.claude || !window.claude.use) return; try { const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; doc = db.doc('data/users/' + id + '/progress'); const s = await doc.get(); if (!s.exists && s.metadata && s.metadata.fromCache) return; if (s.exists) { const q = s.data(); if (q && typeof q.text === 'string') { const n = M.merge(JSON.parse(q.text)); if (n > 1) M.toast('Welcome back. Your collection is here.'); } } ready = true; put(); setInterval(put, 8000); document.addEventListener('visibilitychange', () => { if (document.hidden) put(); }); } catch (e) {} }
  window.STASH = { wipe: async () => { off = true; if (doc) try { await doc.delete(); } catch (e) {} }, put, get on() { return ready; } };
  start();
})();

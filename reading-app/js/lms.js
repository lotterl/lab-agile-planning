/* LMS bridge. Three jobs:
   1. Launch: read who the learner is from the link the LMS opens the app with.
   2. Report: send one small JSON event to the LMS every time something worth tracking happens.
   3. Survive bad connections: events wait in a queue on the device and are re-sent later.
   The contract is documented in docs/lms-integration.md. */
(function () {
  'use strict';
  const RP = window.RP, E = RP.engine;
  const cfg = (window.PEAK_READER_CONFIG && window.PEAK_READER_CONFIG.lms) || {};
  const QKEY = 'peakreader.lmsQueue', SKEY = 'peakreader.lmsSession';
  const lms = (RP.lms = { session: null, enabled: !!(cfg.endpoint || cfg.parentOrigin), lmsOnly: !!cfg.lmsOnly });

  const readQueue = () => { try { return JSON.parse(localStorage.getItem(QKEY)) || []; } catch (e) { return []; } };
  const writeQueue = (q) => { try { localStorage.setItem(QKEY, JSON.stringify(q.slice(-200))); } catch (e) { /* storage full: drop oldest next time */ } };

  // Launch link: index.html?learner_id=123&name=Lerato%20M.&class_id=5B&lang=af&token=...&return_url=...
  lms.launch = function () {
    let s = null;
    const q = new URLSearchParams(location.search);
    if (q.get('learner_id')) {
      s = { learnerId: q.get('learner_id'), name: q.get('name') || 'Learner', classId: q.get('class_id') || null, lang: q.get('lang') === 'af' ? 'af' : q.get('lang') === 'en' ? 'en' : null,
        token: q.get('token') || null, returnUrl: /^https?:\/\//.test(q.get('return_url') || '') ? q.get('return_url') : null };
      try { sessionStorage.setItem(SKEY, JSON.stringify(s)); } catch (e) { /* private mode */ }
      // Remove the token from the address bar so it is not bookmarked or shared.
      history.replaceState(null, '', location.pathname + location.hash);
    } else { try { s = JSON.parse(sessionStorage.getItem(SKEY)); } catch (e) { s = null; } }
    lms.session = s;
    if (!s) return null;
    const store = RP.store;
    let l = store.learners().find((x) => x.extId === s.learnerId);
    if (!l) { l = E.newLearner(s.name, Date.now(), s.lang || store.data.uiLang || 'en'); l.extId = s.learnerId; }
    l.name = s.name; l.classId = s.classId; if (s.lang && !l.placement) l.lang = s.lang;
    store.put(l); store.data.current = l.id; store.save();
    return l;
  };

  lms.flush = function () {
    if (!cfg.endpoint || !navigator.onLine) return;
    const q = readQueue(); if (!q.length || lms._busy) return;
    lms._busy = true;
    const headers = { 'Content-Type': 'application/json' };
    if (lms.session && lms.session.token) headers.Authorization = 'Bearer ' + lms.session.token;
    fetch(cfg.endpoint, { method: 'POST', headers: headers, body: JSON.stringify({ events: q }) })
      .then((r) => { if (r.ok) { const sent = q.map((e) => e.eventId); writeQueue(readQueue().filter((e) => !sent.includes(e.eventId))); } })
      .catch(() => { /* offline or LMS down: keep the queue and try again later */ })
      .then(() => { lms._busy = false; });
  };

  // event: 'baseline_completed' | 'level_completed' | 'words_reviewed'
  lms.report = function (event, learner, data) {
    if (!lms.enabled || learner.demo) return null;
    const now = Date.now();
    const ev = { eventId: now.toString(36) + Math.random().toString(36).slice(2, 8), app: (window.PEAK_READER_CONFIG || {}).appId || 'peak-reader', version: 1,
      event: event, timestamp: new Date(now).toISOString(), learner: E.summary(learner, now), data: data || {} };
    if (cfg.parentOrigin && window.parent !== window) window.parent.postMessage({ source: 'peak-reader', payload: ev }, cfg.parentOrigin);
    if (cfg.endpoint) { const q = readQueue(); q.push(ev); writeQueue(q); lms.flush(); }
    return ev;
  };
  window.addEventListener('online', lms.flush);
})();

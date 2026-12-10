/* Boot: load saved data, pick up an LMS launch if there is one, wire the router. */
(function () {
  'use strict';
  const RP = window.RP;
  RP.store.load();
  RP.useLang(RP.store.data.uiLang || 'en');
  const launched = RP.lms.launch(); // learner arriving from the Immersive Learning LMS
  if (launched) location.hash = launched.placement && !launched.retest ? '#/home' : '#/baseline';
  RP.lms.flush();
  window.addEventListener('hashchange', RP.render);
  RP.render();
})();

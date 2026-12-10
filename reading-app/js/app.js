/* Boot: load saved data, wire the router. */
(function () {
  'use strict';
  const RP = window.RP;
  RP.store.load();
  window.addEventListener('hashchange', RP.render);
  RP.render();
})();

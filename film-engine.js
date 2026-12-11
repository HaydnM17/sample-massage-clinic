/*
  film-engine.js
  Sample website for a fictional massage clinic.

  The original build drove a scroll-scrubbed hero film from a frame
  sequence. This sample ships a placeholder still instead (see
  .hero__poster in styles.css), so there is nothing to scrub. This file
  keeps the public API that site.js reads, as inert no-ops, so the page
  runs with no errors and the layout is unchanged.
*/
(function () {
  'use strict';
  window.filmEngine = {
    heroProgress: function () { return 0; },
    pinToFinalStates: function () {},
    unpinFinalStates: function () {},
    isScrubOn: function () { return false; },
    isHeld: function () { return true; }
  };
})();

/*
 * Princess Amy's Casino — privacy-friendly website visitor counting.
 *
 * STATUS: ENABLED. Amy supplied the GoatCounter site code
 * princessamycasino on 2026-12-19 and approved publishing.
 * Published together with the privacy-page wording.
 *
 * GoatCounter was chosen because it is free for reasonable public use,
 * does not use cookies or persistent visitor identifiers, and gives a
 * private dashboard. The site code is public by design; it is not a
 * password or secret key.
 */
(function () {
  'use strict';

  var CONFIG = {
    enabled: true,
    provider: 'goatcounter',
    goatCounterCode: 'princessamycasino',
    allowedHostnames: ['amy-savage.github.io']
  };

  function isPlaceholder(value) {
    return !value || /PASTE_|YOUR_|EXAMPLE/i.test(value);
  }

  function optedOut() {
    try {
      if (window.localStorage.getItem('princessAmyAnalyticsOptOut') === '1') {
        return true;
      }
    } catch (error) {
      // Storage may be unavailable; counting can still proceed normally.
    }
    return navigator.doNotTrack === '1' || window.doNotTrack === '1';
  }

  if (!CONFIG.enabled || optedOut()) return;
  if (CONFIG.allowedHostnames.indexOf(window.location.hostname) === -1) return;
  if (CONFIG.provider !== 'goatcounter' || isPlaceholder(CONFIG.goatCounterCode)) return;

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.setAttribute(
    'data-goatcounter',
    'https://' + encodeURIComponent(CONFIG.goatCounterCode) + '.goatcounter.com/count'
  );
  document.head.appendChild(script);
})();

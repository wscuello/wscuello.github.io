(() => {
  'use strict';
  // CSS :target handles panel visibility and deep links. This only
  // highlights the active menu item for visual and screen-reader users.
  const destinations = [...document.querySelectorAll('.menu-grid a[href^="#"]')];
  function updateCurrent() {
    for (const link of destinations) {
      if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange', updateCurrent);
  updateCurrent();
})();

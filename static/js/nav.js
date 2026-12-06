/*
 * Phone menu. The markup ships open and unstyled by this script; everything
 * here is an upgrade on top of that, so a blocked or failed load costs the
 * visitor nothing. The collapse itself is CSS - it only applies under
 * data-nav, which nothing but this file sets.
 */
(function () {
  var nav = document.querySelector('.site-nav');
  if (!nav) return;

  // Full size at the top of the page, compact once the page scrolls: the bar
  // is sticky, and at full size it takes a tenth of a laptop screen. Two
  // thresholds, so the bar shrinking (which moves the page) cannot flip it
  // straight back.
  var compact = false;
  function onScroll() {
    var y = window.scrollY;
    var want = compact ? y > 8 : y > 48;
    if (want !== compact) {
      compact = want;
      nav.classList.toggle('is-compact', compact);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = nav.querySelector('.nav-burger');
  var menu = nav.querySelector('#site-nav-menu');
  if (!burger || !menu) return;

  function set(open) {
    nav.setAttribute('data-nav', open ? 'open' : 'closed');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  set(false);
  burger.hidden = false;

  burger.addEventListener('click', function () {
    set(nav.getAttribute('data-nav') !== 'open');
  });

  // Same-page anchors don't reload, so the panel would otherwise stay over the
  // thing it just scrolled to.
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) set(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.getAttribute('data-nav') === 'open') {
      set(false);
      burger.focus();
    }
  });
})();

/**
 * The milestone bar, live.
 *
 * The page ships with the figure it was built with, so the bar is right even
 * with JavaScript off. This asks /api/donations for the current one and moves
 * it: Ko-fi lands in D1 through its webhook the second someone gives, so a
 * donor who comes back to the page sees their own money in the bar.
 *
 * Anything that goes wrong leaves the built-in figure alone.
 */
(function () {
  'use strict';

  var bars = document.querySelectorAll('[data-goal-cents]');
  if (!bars.length || !window.fetch) {
    return;
  }

  fetch('/api/donations', { headers: { accept: 'application/json' } })
    .then(function (res) {
      return res.ok ? res.json() : null;
    })
    .then(function (data) {
      if (!data || typeof data.monthly_cents !== 'number') {
        return;
      }
      for (var i = 0; i < bars.length; i++) {
        paint(bars[i], data);
      }
    })
    .catch(function () {
      /* keep what the page was built with */
    });

  function paint(bar, data) {
    var goal = parseInt(bar.getAttribute('data-goal-cents'), 10);
    if (!goal || goal <= 0) {
      return;
    }
    var now = data.monthly_cents;
    var pct = Math.min(100, (now / goal) * 100);

    var fill = bar.querySelector('.goal-fill');
    if (fill) {
      fill.style.width = pct.toFixed(1) + '%';
    }
    set(bar, '[data-goal-now]', Math.round(now / 100));
    set(bar, '[data-goal-pct]', Math.round(pct));

    var count = bar.querySelector('[data-goal-count]');
    if (count && typeof data.count === 'number') {
      // Hidden while nobody has given yet: "0 supporters" is a sentence that
      // helps nobody.
      // The page carries the wording in its own language, with 1 and 2 as
      // samples of the singular and plural.
      var form = count.getAttribute(data.count === 1 ? 'data-one' : 'data-other') || '';
      count.textContent = form.replace(data.count === 1 ? '1' : '2', String(data.count));
      count.hidden = data.count === 0;
    }
  }

  function set(bar, selector, value) {
    var el = bar.querySelector(selector);
    if (el) {
      el.textContent = String(value);
    }
  }
})();

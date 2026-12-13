/*
 * The store's extras. Both pages work without this file: the screenshots are
 * a row that scrolls sideways and each is a link to its picture, and every
 * app is on the shelf. This adds arrows to the row and a viewer for the
 * pictures, and the search, the filters and the order to the shelf.
 */
(function () {
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── The row of screenshots ──
  document.querySelectorAll('[data-strip]').forEach(function (strip) {
    var track = strip.querySelector('.shop-shots-track');
    var prev = strip.querySelector('.is-prev');
    var next = strip.querySelector('.is-next');
    if (!track || !prev || !next) return;

    // The arrows show only when there is more to the side than fits, and
    // each one is off at its end.
    function mark() {
      var more = track.scrollWidth > track.clientWidth + 2;
      prev.hidden = !more;
      next.hidden = !more;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    }

    function move(direction) {
      track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' });
    }

    prev.addEventListener('click', function () { move(-1); });
    next.addEventListener('click', function () { move(1); });
    track.addEventListener('scroll', mark, { passive: true });
    window.addEventListener('resize', mark);
    window.addEventListener('load', mark);
    mark();
  });

  // ── The viewer: one screenshot at a time, large ──
  var viewer = document.querySelector('[data-viewer]');
  var shots = Array.prototype.slice.call(document.querySelectorAll('[data-shot]'));
  if (viewer && shots.length && typeof viewer.showModal === 'function') {
    var picture = viewer.querySelector('[data-viewer-img]');
    var count = viewer.querySelector('[data-viewer-count]');
    var current = 0;

    function show(index) {
      current = (index + shots.length) % shots.length;
      var image = shots[current].querySelector('img');
      picture.src = shots[current].href;
      picture.alt = image ? image.alt : '';
      picture.className = image && image.classList.contains('is-pixel') ? 'is-pixel' : '';
      if (count) count.textContent = (current + 1) + ' / ' + shots.length;
    }

    shots.forEach(function (shot, index) {
      shot.addEventListener('click', function (event) {
        event.preventDefault();
        show(index);
        viewer.showModal();
      });
    });

    var close = viewer.querySelector('[data-viewer-close]');
    var back = viewer.querySelector('[data-viewer-prev]');
    var forward = viewer.querySelector('[data-viewer-next]');
    if (close) close.addEventListener('click', function () { viewer.close(); });
    if (back) back.addEventListener('click', function () { show(current - 1); });
    if (forward) forward.addEventListener('click', function () { show(current + 1); });
    viewer.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
    });
    // A press on the dark around the picture closes it.
    viewer.addEventListener('click', function (event) {
      if (event.target === viewer) viewer.close();
    });
  }

  // ── The shelf: search, kind, device, price and order ──
  var tools = document.querySelector('[data-store-tools]');
  if (tools) {
    var search = tools.querySelector('[data-store-search]');
    var tabs = tools.querySelectorAll('[data-store-category]');
    var price = tools.querySelector('[data-store-price]');
    var sort = tools.querySelector('[data-store-sort]');
    var found = document.querySelector('[data-store-found]');
    var none = document.querySelector('[data-store-none]');
    var grid = document.querySelector('[data-store-grid]');
    var cards = Array.prototype.slice.call(grid ? grid.querySelectorAll('.shop-card') : []);
    var category = '';
    tools.hidden = false;

    // The devices someone owns, by id. The shelf keeps the apps that run on
    // any of them; with none, every app. Kept in this browser between visits.
    var deviceKey = 'deki-store-devices';
    var mine = document.querySelector('[data-store-mine]');
    var tiles = Array.prototype.slice.call(mine ? mine.querySelectorAll('[data-device]') : []);
    var known = {};
    tiles.forEach(function (tile) {
      known[tile.getAttribute('data-device')] = tile.querySelector('.shop-mine-maker').textContent + ' ' +
        tile.querySelector('.shop-mine-model').textContent;
    });
    var owned = [];
    try {
      var kept = JSON.parse(window.localStorage.getItem(deviceKey) || '[]');
      if (Array.isArray(kept)) owned = kept.filter(function (id) { return typeof id === 'string' && known[id]; });
    } catch (error) { /* Nothing kept: a private window, or something else stored there. */ }

    function keepOwned() {
      try { window.localStorage.setItem(deviceKey, JSON.stringify(owned)); } catch (error) { /* Not kept. */ }
    }

    // "A and B", "A, B and C", in the page's language.
    function listOf(names) {
      try {
        return new Intl.ListFormat(document.documentElement.lang || 'en', { type: 'conjunction' }).format(names);
      } catch (error) {
        return names.join(', ');
      }
    }

    function keep() {
      // Every word typed has to be in the app's name, developer or summary.
      var words = search.value.toLowerCase().split(/\s+/).filter(function (word) { return word !== ''; });
      var paid = price ? price.value : '';
      var template = grid.getAttribute('data-yours') || '%s';
      var shown = 0;
      cards.forEach(function (card) {
        var systems = (card.getAttribute('data-systems') || '').split(' ');
        // Which of the devices someone owns the app runs on, said on the card.
        var theirs = owned.filter(function (id) { return systems.indexOf(id) !== -1; });
        var line = card.querySelector('.shop-yours');
        if (line) {
          line.textContent = theirs.length === 0 ? '' :
            '✓ ' + template.replace('%s', listOf(theirs.map(function (id) { return known[id]; })));
          line.hidden = theirs.length === 0;
        }
        var text = card.getAttribute('data-search') || '';
        var show = words.every(function (word) { return text.indexOf(word) !== -1; }) &&
          (category === '' || card.getAttribute('data-category') === category) &&
          (owned.length === 0 || theirs.length !== 0) &&
          (paid === '' || card.getAttribute('data-paid') === paid);
        card.hidden = !show;
        if (show) shown += 1;
      });
      if (found) found.textContent = (found.getAttribute('data-text') || '').replace('%d', String(shown));
      if (none) none.hidden = shown !== 0;
    }

    function order() {
      if (!grid || !sort) return;
      var by = sort.value;
      cards.slice().sort(function (a, b) {
        if (by === 'price') {
          var difference = Number(a.getAttribute('data-price')) - Number(b.getAttribute('data-price'));
          if (difference !== 0) return difference;
        }
        return (a.getAttribute('data-name') || '').localeCompare(b.getAttribute('data-name') || '');
      }).forEach(function (card) { grid.appendChild(card); });
    }

    function pick(value) {
      category = value;
      tabs.forEach(function (tab) {
        var on = tab.getAttribute('data-store-category') === value;
        tab.classList.toggle('is-on', on);
        tab.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      keep();
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { pick(tab.getAttribute('data-store-category') || ''); });
    });

    // Your devices: tiles in one row that scrolls sideways, with a brand list
    // and a search. A press on a tile adds that device, or takes it off if it
    // is already there, and folds the row to one line of the devices picked,
    // each with a cross; "add another" opens the row again.
    if (mine) {
      var mineSearch = mine.querySelector('[data-mine-search]');
      var brand = mine.querySelector('[data-mine-brand]');
      var find = mine.querySelector('[data-mine-find]');
      var strip = mine.querySelector('[data-mine-grid]');
      var picked = mine.querySelector('[data-mine-picked]');
      var chips = mine.querySelector('[data-mine-chips]');
      var mineNone = mine.querySelector('[data-mine-none]');
      var row = mine.querySelector('.shop-mine-grid');
      var back = mine.querySelector('.shop-mine-arrow.is-prev');
      var ahead = mine.querySelector('.shop-mine-arrow.is-next');
      var removeLabel = chips.getAttribute('data-remove') || '%s';
      var adding = false;

      // The arrows show when the row is wider than its space, and each is
      // off at its end.
      function markArrows() {
        var more = row.scrollWidth > row.clientWidth + 2;
        back.hidden = !more;
        ahead.hidden = !more;
        back.disabled = row.scrollLeft <= 2;
        ahead.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
      }

      function chip(id) {
        var tile = tiles.filter(function (t) { return t.getAttribute('data-device') === id; })[0];
        var item = document.createElement('span');
        item.className = 'shop-mine-chip';
        var image = tile.querySelector('img');
        if (image) {
          var small = document.createElement('img');
          small.src = image.src;
          small.alt = '';
          item.appendChild(small);
        }
        var name = document.createElement('span');
        name.textContent = known[id];
        item.appendChild(name);
        var tag = tile.querySelector('.shop-system-tag');
        if (tag) item.appendChild(tag.cloneNode(true));
        var cross = document.createElement('button');
        cross.type = 'button';
        cross.className = 'shop-mine-chip-x';
        cross.setAttribute('aria-label', removeLabel.replace('%s', known[id]));
        cross.textContent = '×';
        cross.addEventListener('click', function () { toggle(id); });
        item.appendChild(cross);
        return item;
      }

      function draw() {
        var folded = owned.length !== 0 && !adding;
        picked.hidden = !folded;
        strip.hidden = folded;
        find.hidden = folded;
        chips.textContent = '';
        owned.forEach(function (id) { chips.appendChild(chip(id)); });
        var words = mineSearch.value.toLowerCase().split(/\s+/).filter(function (word) { return word !== ''; });
        var maker = brand ? brand.value : '';
        var matches = 0;
        tiles.forEach(function (tile) {
          var text = tile.getAttribute('data-find') || '';
          var match = words.every(function (word) { return text.indexOf(word) !== -1; }) &&
            (maker === '' || tile.getAttribute('data-maker') === maker);
          var on = owned.indexOf(tile.getAttribute('data-device')) !== -1;
          tile.hidden = !match;
          tile.classList.toggle('is-on', on);
          tile.setAttribute('aria-pressed', on ? 'true' : 'false');
          if (match) matches += 1;
        });
        mineNone.hidden = folded || matches !== 0;
        markArrows();
      }

      function toggle(id) {
        var at = owned.indexOf(id);
        if (at === -1) owned.push(id); else owned.splice(at, 1);
        keepOwned();
        adding = false;
        mineSearch.value = '';
        row.scrollLeft = 0;
        draw();
        keep();
      }

      tiles.forEach(function (tile) {
        tile.addEventListener('click', function () { toggle(tile.getAttribute('data-device') || ''); });
      });
      mine.querySelector('[data-mine-add]').addEventListener('click', function () {
        adding = true;
        draw();
        mineSearch.focus();
      });
      mine.querySelector('[data-mine-clear]').addEventListener('click', function () {
        owned = [];
        keepOwned();
        adding = false;
        draw();
        keep();
      });
      back.addEventListener('click', function () { row.scrollBy({ left: -row.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' }); });
      ahead.addEventListener('click', function () { row.scrollBy({ left: row.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' }); });
      row.addEventListener('scroll', markArrows, { passive: true });
      mineSearch.addEventListener('input', function () { row.scrollLeft = 0; draw(); });
      if (brand) brand.addEventListener('change', function () { row.scrollLeft = 0; draw(); });
      window.addEventListener('resize', markArrows);
      mine.hidden = false;
      draw();
    }

    search.addEventListener('input', keep);
    if (price) price.addEventListener('change', keep);
    if (sort) sort.addEventListener('change', order);

    // An app's page links to its kind as /store/#games or /store/#apps.
    var hash = window.location.hash;
    if (tabs.length && (hash === '#games' || hash === '#apps')) {
      pick(hash === '#games' ? 'game' : 'app');
    } else {
      // A browser may bring back the last choices when the page is reopened.
      keep();
    }
    order();
  }

  // ── The boards under a system's download: finding one among many ──
  // Typing opens the rest of the list and keeps only the boards whose name
  // has every word typed; clearing it shows the first six again.
  document.querySelectorAll('[data-boards]').forEach(function (box) {
    var find = box.querySelector('[data-boards-find]');
    if (!find) return;
    var input = find.querySelector('input');
    var more = box.querySelector('.store-file-more');
    var boards = box.querySelectorAll('[data-board]');
    var nothing = box.querySelector('[data-boards-none]');
    var opened = false;
    find.hidden = false;
    input.addEventListener('input', function () {
      var words = input.value.toLowerCase().split(/\s+/).filter(function (word) { return word !== ''; });
      var matches = 0;
      boards.forEach(function (board) {
        var name = board.getAttribute('data-board');
        var hit = words.every(function (word) { return name.indexOf(word) !== -1; });
        board.hidden = !hit;
        if (hit) matches++;
      });
      if (more) {
        if (words.length && !more.open) { more.open = true; opened = true; }
        if (!words.length && opened) { more.open = false; opened = false; }
        more.querySelector('summary').hidden = words.length !== 0;
      }
      nothing.hidden = matches !== 0;
    });
  });
})();

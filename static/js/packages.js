/*
 * The packages page's search and filters. The page ships with every package
 * listed and the bar hidden; this script shows the bar and hides what does
 * not match, so a blocked or failed load costs the visitor nothing.
 *
 * A card matches when every word of the search is in its name, summary, chip
 * or bus, it is of the chosen kind, and it is for the chosen chip. A group
 * with no card left is hidden with its heading.
 */
(function () {
  var tools = document.querySelector('[data-catalog-tools]');
  if (!tools) return;

  var search = tools.querySelector('[data-catalog-search]');
  var kind = tools.querySelector('[data-catalog-category]');
  var chip = tools.querySelector('[data-catalog-chip]');
  var none = document.querySelector('[data-catalog-none]');
  var groups = Array.prototype.slice.call(document.querySelectorAll('[data-catalog-group]'));

  function draw() {
    var words = search.value.toLowerCase().split(/\s+/).filter(function (word) { return word !== ''; });
    var wantKind = kind ? kind.value : '';
    var wantChip = chip ? chip.value : '';
    var shown = 0;

    groups.forEach(function (group) {
      var left = 0;
      var kindOk = !wantKind || group.getAttribute('data-catalog-group') === wantKind;
      group.querySelectorAll('.catalog-card').forEach(function (card) {
        var text = card.getAttribute('data-search') || '';
        var chips = (card.getAttribute('data-chip') || '').split(/[,、]/).map(function (c) { return c.trim(); });
        var ok = kindOk &&
          (!wantChip || chips.indexOf(wantChip) !== -1) &&
          words.every(function (word) { return text.indexOf(word) !== -1; });
        card.hidden = !ok;
        if (ok) left++;
      });
      group.hidden = left === 0;
      shown += left;
    });

    if (none) none.hidden = shown !== 0;
  }

  search.addEventListener('input', draw);
  if (kind) kind.addEventListener('change', draw);
  if (chip) chip.addEventListener('change', draw);

  tools.hidden = false;
  draw();
})();

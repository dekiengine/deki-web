// Plays the hero's device screen from static/img/farm-sheet-NN.webp: Tiny
// Farm, the first-game guide's game, rendered by the engine headless at
// 320x240 and 60 fps (DEKI_RENDER_TICK_MS) while a test component plays it:
// she plants six turnips, picks them when they are ripe and sells the tower
// at the barn. 1380 frames, 23 s; the loop starts again from the first.
// The frames sit in sheets of 8x12 because one strip would be far past the
// image sizes browsers decode; a sheet is 2592x2928, lossless WebP.
//
// It starts as soon as the first sheet is in, and a frame whose sheet has not
// arrived yet waits on the screen rather than being skipped.
//
// Why this is not a CSS animation: animating background-position across the
// sheet makes the browser re-rasterise a fractionally-scaled image every frame,
// and at any display scale that is not a whole number the nearest-neighbour
// sampling ties resolve differently each time. It looked like the whole scene
// shimmering.
//
// The load-bearing detail is the backing store: it stays at the frame's own
// 320x240 so drawImage is a 1:1 copy. Every frame then hands the compositor
// identical pixels and only its fixed DPR transform remains, which cannot vary
// between frames. Sizing the backing store from devicePixelRatio - the usual
// advice for canvas - reintroduces the fractional scale and the shimmer.
(function () {
  'use strict';

  var SHEET_COUNT = 15;
  var PER_SHEET = 96;
  var COLS = 8;
  var FRAMES = 1380;
  var FW = 320, FH = 240;
  var PAD = 2;                    // the gutter round each frame
  var PITCH_X = FW + 2 * PAD;     // 324
  var PITCH_Y = FH + 2 * PAD;     // 244
  var FRAME_MS = 1000 / 60;       // one frame per 60 Hz refresh

  var canvases = document.querySelectorAll('canvas.device');
  if (!canvases.length) { return; }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  var imgs = [];
  var ready = [];
  var targets = null;

  function paint(frame) {
    var img = imgs[Math.floor(frame / PER_SHEET)];
    var cell = frame % PER_SHEET;
    var sx = (cell % COLS) * PITCH_X + PAD;
    var sy = Math.floor(cell / COLS) * PITCH_Y + PAD;
    for (var i = 0; i < targets.length; i++) {
      targets[i].ctx.drawImage(img, sx, sy, FW, FH, 0, 0, FW, FH);
    }
  }

  function start() {
    targets = [];
    for (var i = 0; i < canvases.length; i++) {
      var cv = canvases[i];
      cv.width = FW;
      cv.height = FH;
      var ctx = cv.getContext('2d');
      if (!ctx) { continue; }
      ctx.imageSmoothingEnabled = false;
      targets.push({ cv: cv, ctx: ctx });
    }
    if (!targets.length) { return; }

    paint(0);
    if (reduce && reduce.matches) { return; }   // a still frame, and nothing else

    // Drive off rAF and repaint only when the frame changes, so a 120 Hz
    // display does not draw the same picture twice. The clock only counts
    // time the next frame's sheet was there for.
    var shown = 0;
    var last = null;
    var owed = 0;
    function tick(now) {
      if (last === null) { last = now; }
      owed += now - last;
      last = now;
      var frame = shown;
      while (owed >= FRAME_MS) {
        var next = (frame + 1) % FRAMES;
        if (!ready[Math.floor(next / PER_SHEET)]) { owed = 0; break; }
        frame = next;
        owed -= FRAME_MS;
      }
      if (frame !== shown) { shown = frame; paint(frame); }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // One after another, in the order they play, so the next sheet is the one
  // on its way.
  function load(s) {
    if (s >= SHEET_COUNT) { return; }
    var img = new Image();
    img.decoding = 'async';
    img.onload = function () {
      ready[s] = true;
      if (s === 0) { start(); }
      load(s + 1);
    };
    img.onerror = function () {
      // Leave what is showing: the CSS still, or the frames so far.
    };
    imgs[s] = img;
    img.src = '/img/farm-sheet-' + (s < 10 ? '0' : '') + s + '.webp';
  }
  load(0);
})();

// The homepage tour: a poster until it is clicked, then the YouTube player in
// its place. Nothing from YouTube loads before the click, and the player comes
// from the no-cookie domain. Without this script the poster is a link to the
// video on YouTube, so it still goes somewhere.
(function () {
  document.querySelectorAll('[data-youtube]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var id = el.getAttribute('data-youtube');
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
        '?autoplay=1&rel=0&playsinline=1';
      frame.title = el.getAttribute('data-title') || 'Deki Engine: a tour of the editor';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.className = 'video-frame';
      var box = document.createElement('span');
      box.className = el.className + ' is-playing';
      box.innerHTML = '<span class="ch"></span>';
      box.appendChild(frame);
      el.replaceWith(box);
    }, { once: true });
  });
})();

// د. أحمد حمزة — site interactions
(function () {
  var burger = document.querySelector('.burger');
  var mnav = document.querySelector('.mobile-nav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // reels slider arrows
  document.querySelectorAll('[data-reels]').forEach(function (wrap) {
    var track = wrap.querySelector('.reels-track');
    var prev = wrap.querySelector('[data-reel-prev]');
    var next = wrap.querySelector('[data-reel-next]');
    if (!track) return;
    var step = function () {
      var card = track.querySelector('.reel');
      return card ? card.getBoundingClientRect().width + 18 : 240;
    };
    // RTL: scrollLeft goes negative in most browsers, positive in others
    if (prev) prev.addEventListener('click', function () {
      track.scrollBy({ left: step(), behavior: 'smooth' });
    });
    if (next) next.addEventListener('click', function () {
      track.scrollBy({ left: -step(), behavior: 'smooth' });
    });
  });

  // article filters
  var fbar = document.querySelector('.filters');
  if (fbar) {
    fbar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      fbar.querySelectorAll('button').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      var cat = b.getAttribute('data-cat');
      document.querySelectorAll('.post-row').forEach(function (row) {
        var show = cat === 'all' || row.getAttribute('data-cat') === cat;
        row.style.display = show ? '' : 'none';
      });
    });
  }

  // current year in footer
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

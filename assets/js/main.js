(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Carousel arrows: scroll the target track by one card
  document.querySelectorAll('[data-scroll]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var track = document.querySelector(btn.getAttribute('data-scroll'));
      if (!track) return;
      var card = track.firstElementChild;
      var step = card ? card.getBoundingClientRect().width + 22 : track.clientWidth;
      track.scrollBy({ left: step * Number(btn.getAttribute('data-dir')), behavior: 'smooth' });
    });
  });

  // Arrow state: an arrow at the end of its track rests (aria-disabled)
  var tracks = {};
  document.querySelectorAll('[data-scroll]').forEach(function (btn) {
    var sel = btn.getAttribute('data-scroll');
    (tracks[sel] = tracks[sel] || []).push(btn);
  });
  Object.keys(tracks).forEach(function (sel) {
    var track = document.querySelector(sel);
    if (!track) return;
    var update = function () {
      var max = track.scrollWidth - track.clientWidth - 2;
      tracks[sel].forEach(function (btn) {
        var dir = Number(btn.getAttribute('data-dir'));
        var off = max <= 0 || (dir < 0 ? track.scrollLeft <= 2 : track.scrollLeft >= max);
        btn.setAttribute('aria-disabled', off ? 'true' : 'false');
      });
    };
    track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    update();
  });

  // Placeholder links (no destination yet) should not jump to top
  document.querySelectorAll('a[data-placeholder][href="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

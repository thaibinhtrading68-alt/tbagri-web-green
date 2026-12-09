/* TBAgri – capa de movimiento (ver assets/css/motion.css).
   Basada en las reglas de Taste Skill (github.com/Leonxlnx/taste-skill, MIT).
   Sin librerías. Con movimiento reducido o sin script, la página queda escrita tal cual. */
(function () {
  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (root.dataset.motion === 'off') return;

  /* Divide los nodos de texto de un elemento en palabras envueltas, sin tocar los elementos hijos */
  function splitWords(el, make) {
    var out = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var w = make(p); frag.appendChild(w.outer); out.push(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
      });
    })(el);
    return out;
  }

  /* 1. Entrada del hero: el h1 sube línea a línea desde máscaras de palabra, luego el subtítulo */
  function enterHero() {
    var hero = document.querySelector('.hero[data-enter]');
    if (!hero) return;
    // con movimiento reducido, o si la red llegó tarde y el CSS ya mostró el texto: sin segunda entrada
    if (reduced || root.classList.contains('m-enter-done')) { hero.classList.add('is-entered'); return; }
    var h1 = hero.querySelector('h1');
    var sub = hero.querySelector('.hero-sub');
    var original = h1.innerHTML;
    var words = splitWords(h1, function (txt) {
      var o = document.createElement('span'); o.className = 'm-w';
      var i = document.createElement('span'); i.className = 'm-w__in'; i.textContent = txt;
      o.appendChild(i); return { outer: o, inner: i };
    });
    // agrupa por línea visual
    var lines = [], lastTop = null;
    words.forEach(function (w) {
      var t = w.outer.offsetTop;
      if (lastTop === null || Math.abs(t - lastTop) > 4) { lines.push([]); lastTop = t; }
      lines[lines.length - 1].push(w);
    });
    var gap = lines.length > 1 ? Math.min(80, 240 / (lines.length - 1)) : 0;
    lines.forEach(function (line, li) { line.forEach(function (w) { w.inner.style.setProperty('--d', (li * gap) + 'ms'); }); });
    var lastStart = (lines.length - 1) * gap;
    if (sub) sub.style.setProperty('--d', (lastStart + 350) + 'ms');
    hero.classList.add('is-entering');
    // la foto se asienta de 1.05 a 1 (la transición la hace el CSS al quitar la espera)
    requestAnimationFrame(function () { root.classList.add('m-enter-done'); });
    var total = Math.max(lastStart + 700, lastStart + 350 + 520) + 60;
    setTimeout(function () {
      hero.classList.remove('is-entering');
      hero.classList.add('is-entered');
      h1.innerHTML = original;          // el h1 recupera sus propios nodos
      if (sub) sub.style.removeProperty('--d');
    }, total);
  }

  /* 2a. La declaración se ilumina palabra por palabra al cruzar el centro de la pantalla */
  function wordHighlight(el) {
    var text = el.matches('p, h2, h3') ? el : el.querySelector('p, h2, h3');
    if (!text) return;
    el.classList.add('mo-wh');
    var words = splitWords(text, function (txt) {
      var s = document.createElement('span'); s.className = 'mo-w'; s.textContent = txt;
      return { outer: s };
    }).map(function (w) { return w.outer; });
    if (reduced) { words.forEach(function (w) { w.classList.add('is-on'); }); return; }
    var from = 0.85, to = 0.45, n = -1, ticking = false;
    function update() {
      ticking = false;
      var r = text.getBoundingClientRect(), vh = window.innerHeight;
      var start = vh * from, end = vh * to;
      var t = Math.min(1, Math.max(0, (start - r.top) / Math.max(1, (start - end) + r.height)));
      var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      var k = atEnd ? words.length : Math.round(t * words.length);
      if (k === n) return;
      n = k;
      words.forEach(function (w, i) { w.classList.toggle('is-on', i < k); });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* 2b. La foto se revela una vez, como una copia en la bandeja de revelado (~1.6 s) */
  function pictureDevelops(el) {
    var img = el.querySelector('img');
    if (!img) return;
    el.classList.add('mo-pd');
    if (reduced || !('IntersectionObserver' in window)) { el.classList.add('is-done'); return; }
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) { el.classList.add('is-done'); return; } // ya visible: queda la foto
    el.classList.add('is-armed');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.classList.add('is-developing');
        el.classList.remove('is-armed');
        setTimeout(function () { el.classList.remove('is-developing'); el.classList.add('is-done'); }, 1650);
      });
    }, { threshold: 0.35 });
    io.observe(el);
  }

  function init() {
    enterHero();
    document.querySelectorAll('[data-moment="word-highlight"]').forEach(wordHighlight);
    document.querySelectorAll('[data-moment="picture-develops"]').forEach(pictureDevelops);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

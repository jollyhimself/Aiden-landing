// Live Los Angeles time in the "Me" facts row
(function () {
  var el = document.getElementById('la-time');
  if (!el) return;
  var fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: 'numeric',
    minute: '2-digit'
  });
  function tick() { el.textContent = fmt.format(new Date()); }
  tick();
  setInterval(tick, 15000);
})();

// Copy email button
(function () {
  var btn = document.getElementById('copy-email');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var email = btn.getAttribute('data-email');
    function done(label) {
      btn.textContent = label;
      setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () { done('Copied'); }, fallback);
    } else {
      fallback();
    }
    function fallback() {
      var range = document.createRange();
      range.selectNodeContents(document.querySelector('.email__addr'));
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      done('Selected');
    }
  });
})();

// Scroll motion: drifting headline lines + quote that lights up word by word
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Drift: lines slide sideways as you scroll
  var drifters = Array.prototype.slice.call(document.querySelectorAll('[data-drift]'));
  var homes = drifters.map(function (el) {
    return el.getAttribute('data-home') === 'load'
      ? el.parentElement.getBoundingClientRect().top
      : null;
  });

  // Quote: wrap each word in a span
  var quote = document.querySelector('.quote');
  var text = document.getElementById('quote-text');
  var words = [];
  if (quote && text) {
    var nodes = Array.prototype.slice.call(text.childNodes);
    text.textContent = '';
    nodes.forEach(function (node) {
      var isEm = node.nodeType === 1;
      var parts = node.textContent.split(/(\s+)/);
      var parent = text;
      if (isEm) { parent = document.createElement('em'); text.appendChild(parent); }
      parts.forEach(function (p) {
        if (!p) return;
        if (/^\s+$/.test(p)) { parent.appendChild(document.createTextNode(p)); return; }
        var s = document.createElement('span');
        s.className = 'w';
        s.textContent = p;
        parent.appendChild(s);
        words.push(s);
      });
    });
    quote.classList.add('is-scrub');
  }

  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    var vw = window.innerWidth;
    var max = vw * 0.35;

    drifters.forEach(function (el, i) {
      var top = el.parentElement.getBoundingClientRect().top;
      var home = homes[i] !== null ? homes[i] : vh * 0.35;
      var x = (home - top) * 0.22 * Number(el.getAttribute('data-drift'));
      x = Math.max(-max, Math.min(max, x));
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
    });

    if (words.length) {
      var r = quote.getBoundingClientRect();
      var p = -r.top / Math.max(1, r.height - vh);
      p = Math.max(0, Math.min(1, p));
      var lit = Math.round(p * 1.2 * words.length);
      words.forEach(function (w, i) { w.classList.toggle('on', i < lit); });
    }
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();

// Footer year
(function () {
  var el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();

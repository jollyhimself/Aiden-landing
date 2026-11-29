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

// Footer year
(function () {
  var el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();

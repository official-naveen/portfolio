(function () {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // dark / light
  var themeBtn = document.getElementById('theme');
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  // delhi time
  var clock = document.getElementById('clock');
  function tick() {
    try {
      clock.textContent = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata'
      }).format(new Date()) + ' IST';
    } catch (e) {}
  }
  tick();
  setInterval(tick, 30000);

  // ticker needs a few copies to loop without a gap
  var ticker = document.querySelector('.bt');
  if (ticker) ticker.innerHTML = ticker.innerHTML.repeat(4);

  // copy email
  var copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    var label = copyBtn.textContent;
    copyBtn.addEventListener('click', function () {
      var done = function (ok) {
        copyBtn.textContent = ok ? 'Copied ✓' : 'Copy failed';
        setTimeout(function () { copyBtn.textContent = label; }, 1800);
      };
      if (!navigator.clipboard) return done(false);
      navigator.clipboard.writeText(copyBtn.dataset.email).then(
        function () { done(true); },
        function () { done(false); }
      );
    });
  }

  // progress line under the header
  function progress() {
    var max = root.scrollHeight - window.innerHeight;
    root.style.setProperty('--p', max > 0 ? Math.min(window.scrollY / max, 1) : 0);
  }
  window.addEventListener('scroll', progress, { passive: true });
  progress();

  // fade things in on scroll
  var items = document.querySelectorAll('.rv');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }
})();

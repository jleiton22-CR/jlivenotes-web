// Idioma: la primera visita sigue al sistema; el interruptor EN | ES se recuerda.
(function () {
  var page = document.documentElement.lang;
  var asked = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { if (asked) localStorage.setItem('lang', asked); saved = localStorage.getItem('lang'); } catch (e) {}
  var wanted = asked || saved || (/^es/i.test(navigator.language || '') ? 'es' : 'en');
  if (wanted !== page && !asked) {
    var link = document.querySelector('.lang-toggle a[data-lang="' + wanted + '"]');
    if (link) { location.replace(link.getAttribute('href') + location.hash); return; }
  }
  var nav = document.querySelector('.nav');
  addEventListener('scroll', function () { nav.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); seen.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -40px' });
  document.querySelectorAll('.reveal').forEach(function (el) { seen.observe(el); });
})();

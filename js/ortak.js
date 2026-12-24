// Bütün sayfalarda ortak: tema düğmesi, mobil menü, kaydırma çubuğu, belirme efekti.
(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };

  window.ES = {
    oku: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    yaz: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    sakin: matchMedia('(prefers-reduced-motion: reduce)').matches
  };

  function temaRengi() {
    var m = document.querySelector('meta[name=theme-color]');
    if (m) m.content = root.dataset.theme === 'light' ? '#f7f7f4' : '#050505';
  }
  temaRengi();
  if ($('theme')) $('theme').addEventListener('click', function () {
    if (root.dataset.theme === 'light') delete root.dataset.theme; else root.dataset.theme = 'light';
    ES.yaz('es-tema', root.dataset.theme || 'dark');
    temaRengi();
  });

  var burger = $('burger'), menu = $('menu');
  if (burger && menu) {
    var ayarla = function (acik) {
      menu.classList.toggle('open', acik);
      burger.setAttribute('aria-expanded', String(acik));
    };
    burger.addEventListener('click', function () { ayarla(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) ayarla(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { ayarla(false); burger.focus(); }
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.nav')) ayarla(false); });
  }

  var bar = $('progress'), topBtn = $('top'), bekliyor = false;
  function kaydir() {
    bekliyor = false;
    var max = root.scrollHeight - innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
    if (topBtn) topBtn.classList.toggle('on', scrollY > innerHeight * 0.8);
  }
  addEventListener('scroll', function () {
    if (!bekliyor) { bekliyor = true; requestAnimationFrame(kaydir); }
  }, { passive: true });
  kaydir();

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  if ($('year')) $('year').textContent = new Date().getFullYear();
})();

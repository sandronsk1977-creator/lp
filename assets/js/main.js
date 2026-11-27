/* Projetos Disruptivos: interações básicas (JavaScript puro) */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    /* Ano automático no rodapé */
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    /* Menu mobile */
    var btn = document.getElementById('menuBtn');
    var menu = document.getElementById('mobileMenu');

    if (btn && menu) {
      var iconOpen = document.getElementById('iconOpen');
      var iconClose = document.getElementById('iconClose');

      function setMenu(open) {
        menu.classList.toggle('hidden', !open);
        btn.setAttribute('aria-expanded', String(open));
        if (iconOpen) iconOpen.classList.toggle('hidden', open);
        if (iconClose) iconClose.classList.toggle('hidden', !open);
      }

      btn.addEventListener('click', function () {
        setMenu(menu.classList.contains('hidden'));
      });

      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024) setMenu(false);
      });
    }

    /* Revelação das seções ao rolar */
    var reveals = document.querySelectorAll('.reveal');
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ('IntersectionObserver' in window && !reduceMotion) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

      reveals.forEach(function (el) { observer.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* Sombra leve no cabeçalho ao rolar */
    var header = document.getElementById('mainHeader');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('shadow-md', window.scrollY > 8);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  });
})();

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

    /* Tema claro e noturno */
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      var iconMoon = document.getElementById('themeIconMoon');
      var iconSun = document.getElementById('themeIconSun');
      var themeMeta = document.querySelector('meta[name="theme-color"]');

      function applyTheme(isDark) {
        document.documentElement.classList.toggle('dark', isDark);
        themeBtn.setAttribute('aria-pressed', String(isDark));
        themeBtn.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo noturno');
        if (iconMoon) iconMoon.classList.toggle('hidden', isDark);
        if (iconSun) iconSun.classList.toggle('hidden', !isDark);
        if (themeMeta) themeMeta.setAttribute('content', isDark ? '#0b1220' : '#2563eb');
      }

      applyTheme(document.documentElement.classList.contains('dark'));

      themeBtn.addEventListener('click', function () {
        var isDark = !document.documentElement.classList.contains('dark');
        applyTheme(isDark);
      });
    }

    /* Animação de descriptografia da headline a cada 5 segundos */
    var heroTitle = document.getElementById('heroTitle');
    var skipHeadlineMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (heroTitle && !skipHeadlineMotion) {
      var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*@!<>/';
      var segments = [];
      var totalChars = 0;

      Array.prototype.forEach.call(heroTitle.childNodes, function (node) {
        if (node.nodeType === 3) {
          segments.push({ node: node, text: node.nodeValue, isText: true });
          totalChars += (node.nodeValue.match(/[^\s]/g) || []).length;
        } else if (node.nodeType === 1) {
          segments.push({ node: node, text: node.textContent, isText: false });
          totalChars += (node.textContent.match(/[^\s]/g) || []).length;
        }
      });

      function randomChar() {
        return chars.charAt(Math.floor(Math.random() * chars.length));
      }

      function renderFrame(locked) {
        var index = 0;

        segments.forEach(function (seg) {
          var output = '';

          for (var i = 0; i < seg.text.length; i++) {
            var ch = seg.text.charAt(i);

            if (/\s/.test(ch)) {
              output += ch;
            } else {
              output += index < locked ? ch : randomChar();
              index++;
            }
          }

          if (seg.isText) seg.node.nodeValue = output;
          else seg.node.textContent = output;
        });
      }

      function restoreTitle() {
        segments.forEach(function (seg) {
          if (seg.isText) seg.node.nodeValue = seg.text;
          else seg.node.textContent = seg.text;
        });
      }

      var decryptTimer = null;

      function playDecrypt() {
        if (decryptTimer) window.clearInterval(decryptTimer);

        var start = Date.now();
        var duration = 1100;

        renderFrame(0);

        decryptTimer = window.setInterval(function () {
          var progress = Math.min((Date.now() - start) / duration, 1);
          var locked = Math.floor(totalChars * progress);

          renderFrame(locked);

          if (progress >= 1) {
            window.clearInterval(decryptTimer);
            decryptTimer = null;
            restoreTitle();
          }
        }, 40);
      }

      playDecrypt();
      window.setInterval(playDecrypt, 5000);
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

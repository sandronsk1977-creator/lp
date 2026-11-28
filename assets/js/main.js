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

    /* Embaralha e restaura as letras da headline a cada 5 segundos */
    var heroTitle = document.getElementById('heroTitle');
    if (heroTitle) {
      var segments = [];

      Array.prototype.forEach.call(heroTitle.childNodes, function (node) {
        if (node.nodeType === 3) {
          segments.push({ node: node, text: node.nodeValue, isText: true });
        } else if (node.nodeType === 1) {
          segments.push({ node: node, text: node.textContent, isText: false });
        }
      });

      function shuffleWord(word) {
        var letters = word.split('');
        for (var i = letters.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var temp = letters[i];
          letters[i] = letters[j];
          letters[j] = temp;
        }
        return letters.join('');
      }

      function encryptText(text) {
        var result;
        var attempts = 0;

        do {
          result = text.split(/(\s+)/).map(function (part) {
            return /^\s+$/.test(part) ? part : shuffleWord(part);
          }).join('');
          attempts++;
        } while (result === text && attempts < 10);

        return result;
      }

      function renderEncrypted() {
        segments.forEach(function (seg) {
          if (seg.isText) seg.node.nodeValue = encryptText(seg.text);
          else seg.node.textContent = encryptText(seg.text);
        });
        heroTitle.classList.add('is-encrypted');
      }

      function renderOriginal() {
        segments.forEach(function (seg) {
          if (seg.isText) seg.node.nodeValue = seg.text;
          else seg.node.textContent = seg.text;
        });
        heroTitle.classList.remove('is-encrypted');
      }

      var isEncrypted = false;

      function toggleEncryption() {
        isEncrypted = !isEncrypted;
        if (isEncrypted) renderEncrypted();
        else renderOriginal();
      }

      renderEncrypted();
      isEncrypted = true;
      window.setInterval(toggleEncryption, 5000);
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

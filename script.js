/* =============================================
   LUZIBEAUTY — script.js
   Vanilla JS: Intersection Observer, sticky
   header, mobile menu, back to top, smooth
   scroll, active nav links.
   ============================================= */

(function () {
  'use strict';

  /* ===== DOM REFERENCES ===== */
  const header      = document.getElementById('header');
  const navToggle   = document.getElementById('navToggle');
  const navMenu     = document.getElementById('navMenu');
  const backToTop   = document.getElementById('backToTop');
  const navLinks    = document.querySelectorAll('.nav__link');
  const sections    = document.querySelectorAll('section[id]');

  /* ===== MOBILE MENU OVERLAY ===== */
  const overlay = document.createElement('div');
  overlay.classList.add('nav-overlay');
  document.body.appendChild(overlay);

  /* ===== MOBILE MENU TOGGLE ===== */
  function openMenu() {
    navMenu.classList.add('open');
    navToggle.classList.add('open');
    overlay.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    overlay.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', function () {
    if (navMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  overlay.addEventListener('click', closeMenu);

  /* Close menu on nav link click */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  /* Close menu on escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ===== STICKY HEADER ===== */
  var lastScroll = 0;

  function handleScroll() {
    var scrollY = window.scrollY || window.pageYOffset;

    /* Add scrolled class */
    if (scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    /* Back to top button */
    if (scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); /* Run on load */

  /* ===== BACK TO TOP ===== */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== ACTIVE NAV LINK ON SCROLL ===== */
  function setActiveLink() {
    var scrollY = window.scrollY + 100;

    sections.forEach(function (section) {
      var sectionTop    = section.offsetTop;
      var sectionHeight = section.offsetHeight;
      var sectionId     = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ===== INTERSECTION OBSERVER — Fade Animations ===== */
  var animateElements = document.querySelectorAll('.fade-in, .fade-up');

  if ('IntersectionObserver' in window) {
    var observerOptions = {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animateElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    /* Fallback: show all for browsers without IntersectionObserver */
    animateElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ===== SERVICE CARD STAGGER via IntersectionObserver ===== */
  var serviceCards = document.querySelectorAll('.service-card');

  if ('IntersectionObserver' in window && serviceCards.length) {
    var cardObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = parseInt(entry.target.getAttribute('data-delay') || '0', 10);
          setTimeout(function () {
            entry.target.classList.add('is-visible');
          }, delay * 80);
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    serviceCards.forEach(function (card) {
      cardObserver.observe(card);
    });
  }

  /* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var headerHeight = header.offsetHeight;
        var targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  /* ===== GALLERY IMAGE HOVER PARALLAX (subtle) ===== */
  var galleryItems = document.querySelectorAll('.gallery__item');

  galleryItems.forEach(function (item) {
    item.addEventListener('mousemove', function (e) {
      var rect = item.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      var y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      var img = item.querySelector('.gallery__img');
      if (img) {
        img.style.transform = 'scale(1.07) translate(' + x + 'px, ' + y + 'px)';
      }
    });

    item.addEventListener('mouseleave', function () {
      var img = item.querySelector('.gallery__img');
      if (img) {
        img.style.transform = '';
      }
    });
  });

  /* ===== OPENING BANNER ITEMS: stagger reveal ===== */
  var bannerItems = document.querySelectorAll('.opening-banner__item');

  if ('IntersectionObserver' in window && bannerItems.length) {
    var bannerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var idx = Array.from(bannerItems).indexOf(entry.target);
          setTimeout(function () {
            entry.target.classList.add('is-visible');
          }, idx * 100);
          bannerObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    bannerItems.forEach(function (item) {
      bannerObserver.observe(item);
    });
  }

  /* ===== PHONE NUMBER: click-to-call tracking (console log) ===== */
  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      console.log('[LuziBeauty] Phone tap / click-to-call initiated.');
    });
  });

  /* ===== YEAR UPDATE IN FOOTER ===== */
  var yearEl = document.querySelector('.footer__bottom p');
  if (yearEl) {
    var currentYear = new Date().getFullYear();
    yearEl.textContent = yearEl.textContent.replace('2026', currentYear);
  }

  /* ===== LAZY IMAGE: polyfill for older browsers ===== */
  if ('loading' in HTMLImageElement.prototype === false) {
    var lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
      var lazyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
            }
            lazyObserver.unobserve(img);
          }
        });
      });
      lazyImages.forEach(function (img) {
        lazyObserver.observe(img);
      });
    }
  }

})();

// Advokatska Kancelarija Bilić - demo interactions
(function () {
  'use strict';

  // ---- Mobile menu toggle ----
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const navOverlay = document.querySelector('.nav-overlay');
  function closeMenu() {
    nav.classList.remove('is-open');
    if (navOverlay) navOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  function openMenu() {
    nav.classList.add('is-open');
    if (navOverlay) navOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      nav.classList.contains('is-open') ? closeMenu() : openMenu();
    });
  }
  if (navOverlay) navOverlay.addEventListener('click', closeMenu);
  document.querySelectorAll('.nav__link').forEach(l => l.addEventListener('click', closeMenu));

  // ---- Sticky header shadow + scroll progress bar ----
  const header = document.querySelector('.header');
  const scrollProgress = document.querySelector('.scroll-progress span');
  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollY > 30) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');

    if (scrollProgress) {
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = pct + '%';
    }

    const toTop = document.querySelector('.to-top');
    if (toTop) {
      if (scrollY > 600) toTop.classList.add('is-visible');
      else toTop.classList.remove('is-visible');
    }

    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (scrollY >= top) current = sec.id;
    });
    document.querySelectorAll('.nav__link').forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  // ---- Back to top ----
  const toTop = document.querySelector('.to-top');
  if (toTop) {
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---- Reveal on scroll ----
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // ---- Counter animation ----
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const ioCount = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1800;
        const start = performance.now();
        function tick(now) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(target * eased).toLocaleString('bs-BA') + suffix;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target.toLocaleString('bs-BA') + suffix;
        }
        requestAnimationFrame(tick);
        ioCount.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => ioCount.observe(c));
  }

  // ---- Contact form (demo) ----
  const form = document.querySelector('.contact__form form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const note = form.querySelector('.form-note');
      if (note) {
        note.textContent = 'Hvala! Vaša poruka je poslana (demo). Javit ćemo se u najkraćem roku.';
        note.classList.add('is-success');
      }
      form.reset();
    });
  }

  // ---- FAQ accordion: only one open at a time ----
  const faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(item => {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(other => {
          if (other !== item && other.open) other.open = false;
        });
      }
    });
  });

  // ---- Smooth scroll with sticky header offset ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerH = document.querySelector('.header').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH + 2;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  // ---- Hide mobile CTA when contact form is in view ----
  const mobileCta = document.querySelector('.mobile-cta');
  const contactSection = document.getElementById('contact');
  if (mobileCta && contactSection && 'IntersectionObserver' in window) {
    const ioCta = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) mobileCta.style.transform = 'translateY(100%)';
        else mobileCta.style.transform = '';
      });
    }, { threshold: 0.15 });
    ioCta.observe(contactSection);
  }
})();

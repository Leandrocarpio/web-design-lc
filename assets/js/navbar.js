/* ============================================================
   NAVBAR.JS — Scroll, Hamburguesa, Mobile Menu
   Diseño Web LC
   ============================================================ */
'use strict';

export function initNavbar() {
  const navbar    = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!navbar) return;

  // ── Scroll ───────────────────────────────────────────
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Open / Close ─────────────────────────────────────
  function openMenu() {
    hamburger?.classList.add('is-active');
    mobileMenu?.classList.add('open');
    document.body.style.overflow = 'hidden';
    hamburger?.setAttribute('aria-expanded', 'true');
  }
  function closeMenu() {
    hamburger?.classList.remove('is-active');
    mobileMenu?.classList.remove('open');
    document.body.style.overflow = '';
    hamburger?.setAttribute('aria-expanded', 'false');
  }

  hamburger?.addEventListener('click', () => {
    mobileMenu?.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Botón X dentro del header del menú mobile
  document.getElementById('menuClose')?.addEventListener('click', closeMenu);

  // ── Links del menú móvil ─────────────────────────────
  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        closeMenu();
        setTimeout(() => scrollToHash(href), 420);
      } else {
        closeMenu();
      }
    });
  });

  // ── ESC cierra ───────────────────────────────────────
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  // ── Smooth scroll links navbar desktop ───────────────
  navbar.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      scrollToHash(a.getAttribute('href'));
    });
  });
}

export function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: 'smooth' });
}

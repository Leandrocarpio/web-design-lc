/* ============================================================
   MAIN.JS — Punto de entrada. Importa e inicializa módulos.
   Diseño Web LC
   ============================================================ */
'use strict';

import { initNavbar, scrollToHash } from './navbar.js';
import { initFaq }        from './faq.js';
import { initAnimations } from './animations.js';
import { initContact }    from './contact.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFaq();
  initAnimations();
  initContact();

  // Smooth scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      scrollToHash(a.getAttribute('href'));
    });
  });
});

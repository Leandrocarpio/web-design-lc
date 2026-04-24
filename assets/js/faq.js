/* ============================================================
   FAQ.JS — Accordion accesible
   Diseño Web LC
   ============================================================ */
'use strict';

export function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const btn = item.querySelector('.faq-item__btn');
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Cierra todos
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-item__btn')?.setAttribute('aria-expanded', 'false');
      });
      // Abre el clickeado si estaba cerrado
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Abre el primero por defecto
  items[0]?.classList.add('open');
  items[0]?.querySelector('.faq-item__btn')?.setAttribute('aria-expanded', 'true');
}

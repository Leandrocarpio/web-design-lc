/* ============================================================
   CONTACT.JS — Formulario Formspree async
   Diseño Web LC
   ============================================================ */
'use strict';

export function initContact() {
  const form    = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    // Validación básica
    const nombre  = form.querySelector('#nombre')?.value.trim();
    const email   = form.querySelector('#email')?.value.trim();
    const mensaje = form.querySelector('#mensaje')?.value.trim();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nombre || !email || !mensaje) {
      showMsg('error', 'Por favor completá todos los campos requeridos.');
      return;
    }
    if (!emailRe.test(email)) {
      showMsg('error', 'Por favor ingresá un email válido.');
      return;
    }

    const btn = form.querySelector('.btn--submit');
    btn.disabled = true;
    btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Enviando…';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        showMsg('success', `¡Gracias ${nombre}! Recibí tu mensaje y te respondo en menos de 24 horas. 🚀`);
        form.reset();
      } else {
        throw new Error('server');
      }
    } catch {
      showMsg('error', 'Hubo un problema al enviar. Escribime directo por WhatsApp.');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="bi bi-send"></i> Enviar mensaje';
    }
  });

  function showMsg(type, text) {
    if (!formMsg) return;
    formMsg.className = `form-msg ${type} show`;
    const icon = type === 'success' ? 'check-circle' : 'exclamation-circle';
    formMsg.innerHTML = `<i class="bi bi-${icon}"></i> ${text}`;
    if (type === 'success') {
      setTimeout(() => formMsg.classList.remove('show'), 6000);
    }
  }
}

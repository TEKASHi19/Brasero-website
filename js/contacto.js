/* CONTACTO JS */
const contactoForm = document.getElementById('contactoForm');
if (contactoForm) {
  const btn = contactoForm.querySelector('button[type="submit"]');
  contactoForm.addEventListener('submit', async e => {
    e.preventDefault();
    btn.textContent = 'Enviando...'; btn.disabled = true; btn.style.opacity = '.7';
    try {
      const res = await fetch(contactoForm.action, { method: 'POST', body: new FormData(contactoForm), headers: { 'Accept': 'application/json' } });
      if (res.ok) {
        contactoForm.innerHTML = `<div style="text-align:center;padding:3rem 1rem"><div style="font-size:2.5rem;margin-bottom:1rem">🔥</div><h3 style="font-family:var(--font-display);font-size:2rem;font-weight:700;margin-bottom:1rem">¡Mensaje enviado!</h3><p style="color:var(--muted);line-height:1.8;max-width:380px;margin:0 auto 2rem">Te responderemos lo antes posible. También puedes llamarnos al 444 000 0000.</p><a href="index.html" class="btn btn--fire">Volver al inicio</a></div>`;
      } else throw new Error();
    } catch {
      btn.textContent = 'Enviar mensaje'; btn.disabled = false; btn.style.opacity = '1';
    }
  });
}

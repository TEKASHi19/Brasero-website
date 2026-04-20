/* RESERVACIONES JS */
const reservaForm = document.getElementById('reservaForm');
if (reservaForm) {
  const btn = reservaForm.querySelector('button[type="submit"]');
  // Bloquear fechas pasadas
  const fechaInput = document.getElementById('fecha');
  if (fechaInput) { fechaInput.min = new Date().toISOString().split('T')[0]; }

  reservaForm.addEventListener('submit', async e => {
    e.preventDefault();
    btn.textContent = 'Confirmando...'; btn.disabled = true; btn.style.opacity = '.7';
    try {
      const res = await fetch(reservaForm.action, { method: 'POST', body: new FormData(reservaForm), headers: { 'Accept': 'application/json' } });
      if (res.ok) {
        reservaForm.innerHTML = `<div style="text-align:center;padding:3rem 1rem"><div style="font-size:2.5rem;margin-bottom:1rem">🔥</div><h3 style="font-family:var(--font-display);font-size:2rem;font-weight:700;margin-bottom:1rem">¡Reservación confirmada!</h3><p style="color:var(--muted);line-height:1.8;max-width:400px;margin:0 auto 2rem">Te contactaremos por WhatsApp en menos de 2 horas para confirmar tu reservación.</p><a href="index.html" class="btn btn--fire">Volver al inicio</a></div>`;
      } else throw new Error();
    } catch {
      btn.textContent = 'Confirmar reservación'; btn.disabled = false; btn.style.opacity = '1';
      const err = document.createElement('p');
      err.textContent = 'Error al enviar. Llámanos directamente al 444 000 0000.';
      err.style.cssText = 'color:#ef4444;font-size:.82rem;text-align:center;margin-top:.75rem;';
      btn.insertAdjacentElement('afterend', err);
      setTimeout(() => err.remove(), 5000);
    }
  });
}

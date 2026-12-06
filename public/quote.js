const form = document.querySelector('form');
const spanish = document.documentElement.lang === 'es';
let pendingId;
form.addEventListener('input', () => { pendingId = undefined; });
form.addEventListener('submit', async event => {
  event.preventDefault();
  const status = form.querySelector('[role=status]');
  const button = form.querySelector('button');
  if (button.disabled) return;
  button.disabled = true;
  const data = Object.fromEntries(new FormData(form));
  pendingId ||= crypto.randomUUID();
  status.textContent = spanish ? 'Enviando…' : 'Submitting…';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, language: spanish ? 'es' : 'en', request_id: pendingId })
    });
    if (!response.ok || !(await response.json()).received) throw new Error();
    status.textContent = spanish ? 'JFC ha recibido su presentación para revisión.' : 'JFC has received your introduction for review.';
    form.reset();
    pendingId = undefined;
  } catch {
    status.textContent = spanish ? 'No se pudo confirmar la recepción. Revise sus datos y vuelva a intentarlo.' : 'Receipt could not be confirmed. Please check your details and try again.';
  } finally {
    button.disabled = false;
  }
});

function openLinkedSector() {
  const sector = document.getElementById(window.location.hash.slice(1));
  if (sector instanceof HTMLDetailsElement) sector.open = true;
}
window.addEventListener('hashchange', openLinkedSector);
openLinkedSector();
document.querySelectorAll('.market-photo').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById(link.hash.slice(1)).open = true;
  });
});

document.getElementById('faq').addEventListener('click', (e) => {
  const trigger = e.target.closest('.faq-trigger');
  if (!trigger) return;

  const panel = document.getElementById(trigger.getAttribute('aria-controls'));
  const isOpen = trigger.getAttribute('aria-expanded') === 'true';

  trigger.setAttribute('aria-expanded', String(!isOpen));
  panel.classList.toggle('is-open', !isOpen);
});

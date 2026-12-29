(() => {
  const $ = s => document.querySelector(s);
  // Mobile menu
  const btn = $('.menu-btn'), nav = $('#nav');
  if (btn && nav) {
    const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
    });
  }
  document.querySelectorAll('[data-year]').forEach(n => n.textContent = new Date().getFullYear());

  // Waiting-list form. Success is only shown when a connected service confirms it.
  const form = $('#waiting-list'), status = $('#form-status');
  if (!form) return;
  const show = (html) => { status.hidden = false; status.innerHTML = html; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.company.value) return; // honeypot: bots fill this hidden field
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const d = new FormData(form), endpoint = form.dataset.endpoint.trim();
    const mail = 'mailto:bushwickraku@gmail.com?subject=' + encodeURIComponent('Waiting list') +
      '&body=' + encodeURIComponent('Name: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\nTechnique: ' + d.get('technique'));
    const fallback = ' <a href="' + mail + '">Email your request instead</a>.';
    if (!endpoint) { show('This form is not connected to a service yet, so nothing was sent.' + fallback); return; }
    const submit = form.querySelector('button'); submit.disabled = true;
    try {
      const res = await fetch(endpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } });
      let data = null; try { data = await res.json(); } catch (_) {}
      if (res.ok && !(data && (data.success === false || data.ok === false))) { form.reset(); show('Thank you. You are on the waiting list.'); }
      else show('Your details could not be sent.' + fallback);
    } catch (_) { show('Your details could not be sent.' + fallback); }
    submit.disabled = false;
  });
})();

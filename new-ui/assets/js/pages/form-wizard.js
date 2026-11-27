/* form-wizard.js — auto-extracted from inline <script> blocks of form-wizard.html */
document.addEventListener('DOMContentLoaded', () => {
  let step = 1, totalSteps = 4;
  const panels = document.querySelectorAll('.wizPanel');
  const circles = document.querySelectorAll('.wizCircle');
  const labels = document.querySelectorAll('.wizStep .small');
  const lines = document.querySelectorAll('.wizLine');
  const prev = document.getElementById('wizPrev');
  const next = document.getElementById('wizNext');
  const count = document.getElementById('wizCount');
  const controls = document.querySelector('.wizControls');

  function render() {
    panels.forEach(p => p.style.display = parseInt(p.dataset.step) === step ? '' : 'none');
    circles.forEach((c, i) => {
      const s = i + 1;
      if (s < step) { c.style.background = 'var(--ny-grad-mint)'; c.style.color = '#fff'; c.style.border = '0'; c.innerHTML = '<i class="mdi mdi-check"></i>'; }
      else if (s === step) { c.style.background = 'var(--ny-grad-primary)'; c.style.color = '#fff'; c.style.border = '0'; c.textContent = s; }
      else { c.style.background = 'var(--ny-hover)'; c.style.color = 'var(--ny-muted)'; c.style.border = '2px solid var(--ny-border)'; c.textContent = s; }
      labels[i].className = 'small mt-2 fw-bold ' + (s <= step ? 'text-primary' : 'text-muted');
    });
    lines.forEach((l, i) => { l.style.background = (i + 1) < step ? 'var(--ny-grad-primary)' : 'var(--ny-border)'; });
    prev.disabled = step === 1;
    if (step === totalSteps) { next.innerHTML = '<i class="mdi mdi-check me-1"></i>Confirm &amp; Submit'; }
    else if (step > totalSteps) { controls.style.display = 'none'; }
    else { next.innerHTML = 'Next<i class="mdi mdi-arrow-right ms-1"></i>'; }
    count.textContent = step > totalSteps ? 'Done!' : 'Step ' + step + ' of ' + totalSteps;
  }

  prev.addEventListener('click', () => { if (step > 1) { step--; render(); } });
  next.addEventListener('click', () => { if (step <= totalSteps) { step++; render(); } });

  // Plan selection
  document.querySelectorAll('.wizPlan').forEach(p => p.addEventListener('click', () => {
    document.querySelectorAll('.wizPlan').forEach(x => x.classList.remove('border-primary'));
    p.classList.add('border-primary');
    p.querySelector('input').checked = true;
  }));

  render();
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  // ===== Onboarding 2 =====
  let ob2Step = 1, ob2Done = new Set();
  const ob2Panels = document.querySelectorAll('.ob2-panel');
  const ob2Steps = document.querySelectorAll('.ob2-step');
  const ob2Prev = document.getElementById('ob2Prev'), ob2Next = document.getElementById('ob2Next'), ob2Skip = document.getElementById('ob2Skip');
  const ob2Form = document.getElementById('ob2Form');

  function renderOb2() {
    ob2Panels.forEach(p => p.style.display = +p.dataset.step === ob2Step ? '' : 'none');
    ob2Steps.forEach(s => {
      const n = +s.dataset.step;
      s.classList.toggle('active', n === ob2Step);
      s.classList.toggle('done', ob2Done.has(n));
      const dot = s.querySelector('div:first-child');
      if (ob2Done.has(n)) dot.innerHTML = '<i class="mdi mdi-check"></i>';
      else if (n === ob2Step) { dot.classList.remove('bg-light', 'text-muted'); dot.classList.add('bg-primary', 'text-white'); dot.textContent = n; }
      else { dot.classList.remove('bg-primary', 'text-white'); dot.classList.add('bg-light', 'text-muted'); dot.textContent = n; }
    });
    document.getElementById('ob2Progress').style.width = (ob2Step / 5 * 100) + '%';
    ob2Prev.disabled = ob2Step === 1;
    ob2Skip.style.visibility = (ob2Step === 3 || ob2Step === 4) ? '' : 'hidden';
    ob2Next.innerHTML = ob2Step === 5 ? '<i class="mdi mdi-rocket-launch me-1"></i>Launch' : 'Next<i class="mdi mdi-arrow-right ms-1"></i>';
    if (ob2Step === 5) renderOb2Summary();
  }
  function validateOb2Step() {
    const panel = document.querySelector('.ob2-panel[data-step="' + ob2Step + '"]');
    const required = panel.querySelectorAll('[required]:not([disabled])');
    let ok = true;
    required.forEach(el => {
      if (el.type === 'radio') {
        if (!panel.querySelector('input[name="' + el.name + '"]:checked')) ok = false;
      } else if (!el.checkValidity() || !el.value.trim()) { el.classList.add('is-invalid'); ok = false; }
      else el.classList.remove('is-invalid');
    });
    return ok;
  }
  ob2Next.addEventListener('click', () => {
    if (ob2Step === 5) {
      if (!document.getElementById('ob2Agree').checked) { alert('Please accept the terms first'); return; }
      ob2Next.innerHTML = '<i class="mdi mdi-check me-1"></i>Launched! 🎉';
      ob2Next.disabled = true;
      return;
    }
    if (!validateOb2Step()) { showToast('Please complete required fields', 'danger'); return; }
    ob2Done.add(ob2Step); ob2Step++; renderOb2();
    showToast('✓ Step ' + (ob2Step - 1) + ' saved');
  });
  ob2Prev.addEventListener('click', () => { ob2Step--; renderOb2(); });
  ob2Skip.addEventListener('click', () => { ob2Step++; renderOb2(); });
  ob2Steps.forEach(s => s.addEventListener('click', () => {
    const n = +s.dataset.step;
    if (n <= ob2Step || ob2Done.has(n - 1)) { ob2Step = n; renderOb2(); }
  }));
  document.querySelectorAll('input[name=goal]').forEach(r => r.addEventListener('change', () => {
    document.getElementById('goalOther').style.display = r.value === 'other' ? '' : 'none';
    document.querySelector('[name=goalDesc]').required = r.value === 'other';
  }));
  function showToast(msg, type = 'success') {
    const t = document.getElementById('ob2Toast');
    t.className = 'alert small mt-2 alert-' + type;
    t.textContent = msg;
    t.classList.remove('d-none');
    setTimeout(() => t.classList.add('d-none'), 1800);
  }
  function renderOb2Summary() {
    const data = new FormData(ob2Form);
    const ints = [...document.querySelectorAll('[name=int]:checked')].map(i => i.value);
    const invites = [...document.querySelectorAll('#inviteList input[type=email]')].map(i => i.value).filter(Boolean);
    document.getElementById('ob2Summary').innerHTML =
      '<div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">Workspace</span><strong>' + (data.get('wsName') || '—') + '</strong></div>' +
      '<div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">URL</span><strong class="font-mono">nyvora.io/' + (data.get('wsSlug') || '—') + '</strong></div>' +
      '<div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">Industry</span><strong>' + (data.get('wsIndustry') || '—') + '</strong></div>' +
      '<div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">Goal</span><strong>' + (data.get('goal') || '—') + '</strong></div>' +
      '<div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">Integrations</span><strong>' + (ints.join(', ') || 'None') + '</strong></div>' +
      '<div class="d-flex justify-content-between py-1"><span class="text-muted">Invites</span><strong>' + (invites.length || 'None') + '</strong></div>';
  }
  document.getElementById('addInvite').addEventListener('click', () => {
    const row = document.querySelector('.invite-row').cloneNode(true);
    row.querySelector('input').value = '';
    document.getElementById('inviteList').appendChild(row);
    row.querySelector('.removeInvite').addEventListener('click', () => row.remove());
  });
  document.querySelectorAll('.removeInvite').forEach(b => b.addEventListener('click', e => {
    if (document.querySelectorAll('.invite-row').length > 1) e.target.closest('.invite-row').remove();
  }));
  renderOb2();

  // ===== Compact Stepper =====
  let csStep = 1, csTotal = 4;
  const csSteps = document.querySelectorAll('.cs-step');
  const csLines = document.querySelectorAll('.cs-line');
  const csPanels = document.querySelectorAll('.cs-panel');
  const csPrev = document.getElementById('csPrev'), csNext = document.getElementById('csNext');
  function renderCs() {
    csPanels.forEach(p => p.style.display = +p.dataset.step === csStep ? '' : 'none');
    csSteps.forEach((s, i) => {
      const n = i + 1;
      s.classList.remove('active', 'done');
      if (n < csStep) s.classList.add('done');
      if (n === csStep) s.classList.add('active');
    });
    csLines.forEach((l, i) => { l.classList.toggle('done', i + 1 < csStep); });
    csPrev.disabled = csStep === 1;
    csNext.innerHTML = csStep === csTotal - 1 ? 'Place Order<i class="mdi mdi-check ms-1"></i>' : csStep === csTotal ? 'Done' : 'Continue<i class="mdi mdi-arrow-right ms-1"></i>';
    if (csStep === csTotal) csNext.disabled = true;
  }
  csNext.addEventListener('click', () => { if (csStep < csTotal) { csStep++; renderCs(); } });
  csPrev.addEventListener('click', () => { if (csStep > 1) { csStep--; renderCs(); } });
  renderCs();
});

/* form-validation.js — auto-extracted from inline <script> blocks of form-validation.html */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('vForm');
  const pwd = document.getElementById('vPwd');
  const pwd2 = document.getElementById('vPwd2');
  const success = document.getElementById('vSuccess');

  pwd2.addEventListener('input', () => {
    if (pwd2.value !== pwd.value) pwd2.setCustomValidity('Passwords do not match');
    else pwd2.setCustomValidity('');
  });

  form.addEventListener('submit', e => {
    e.preventDefault(); e.stopPropagation();
    if (form.checkValidity()) {
      success.style.display = 'flex';
      form.classList.remove('was-validated');
      setTimeout(() => { form.reset(); success.style.display = 'none'; }, 3000);
    } else {
      form.classList.add('was-validated');
      success.style.display = 'none';
    }
  });

  // Real-time username
  const ru = document.getElementById('rtUser');
  const rm = document.getElementById('rtMsg');
  const taken = ['admin','root','alex','test','demo'];
  ru.addEventListener('input', () => {
    const v = ru.value.trim().toLowerCase();
    ru.classList.remove('is-valid','is-invalid');
    if (!v) { rm.textContent = ''; return; }
    if (v.length < 3) { ru.classList.add('is-invalid'); rm.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>At least 3 characters</span>'; return; }
    if (!/^[a-z0-9_]+$/.test(v)) { ru.classList.add('is-invalid'); rm.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>Only lowercase letters, numbers and _</span>'; return; }
    if (taken.includes(v)) { ru.classList.add('is-invalid'); rm.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>Username already taken</span>'; return; }
    ru.classList.add('is-valid'); rm.innerHTML = '<span class="text-success"><i class="mdi mdi-check-circle me-1"></i>Available!</span>';
  });
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Password strength
  const pw = document.getElementById('vpPw'), bar = document.getElementById('vpBar'), label = document.getElementById('vpLabel'), checks = document.getElementById('vpChecks');
  document.getElementById('vpToggle').addEventListener('click', () => { pw.type = pw.type === 'password' ? 'text' : 'password'; });
  pw.addEventListener('input', () => {
    const v = pw.value;
    const tests = [v.length >= 8, /[A-Z]/.test(v), /[0-9]/.test(v), /[^A-Za-z0-9]/.test(v)];
    const score = tests.filter(Boolean).length;
    bar.style.width = (score * 25) + '%';
    bar.className = 'progress-bar ' + ['bg-danger','bg-danger','bg-warning','bg-info','bg-success'][score];
    label.textContent = !v ? 'Enter a password' : ['Very weak','Weak','Medium','Strong','Very strong'][score];
    label.className = 'small mt-1 ' + ['text-danger','text-danger','text-warning','text-info','text-success'][score];
    const items = checks.querySelectorAll('li');
    tests.forEach((ok, i) => { items[i].innerHTML = '<i class="mdi ' + (ok ? 'mdi-check-circle text-success' : 'mdi-circle-outline text-muted') + ' me-1"></i>' + items[i].textContent.replace(/^[✓ ]+/, '').replace(/^[•· ]+/, ''); });
  });

  // 2. Live email
  const em = document.getElementById('vEmail'), emM = document.getElementById('vEmailMsg');
  const freeProviders = ['gmail.com','yahoo.com','hotmail.com','outlook.com'];
  em.addEventListener('input', () => {
    const v = em.value.trim();
    em.classList.remove('is-valid','is-invalid');
    if (!v) { emM.innerHTML = '&nbsp;'; return; }
    const re = /^[^\s@]+@([^\s@]+\.[^\s@]+)$/;
    const m = v.match(re);
    if (!m) { em.classList.add('is-invalid'); emM.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>Invalid email format</span>'; return; }
    if (freeProviders.includes(m[1].toLowerCase())) { em.classList.add('is-invalid'); emM.innerHTML = '<span class="text-warning"><i class="mdi mdi-alert me-1"></i>Please use a work email (no ' + m[1] + ')</span>'; return; }
    em.classList.add('is-valid'); emM.innerHTML = '<span class="text-success"><i class="mdi mdi-check-circle me-1"></i>Looks good!</span>';
  });

  // 3. Confirm match
  const m1 = document.getElementById('vMatch1'), m2 = document.getElementById('vMatch2'), mM = document.getElementById('vMatchMsg');
  function chkMatch() {
    m2.classList.remove('is-valid','is-invalid');
    if (!m2.value) { mM.innerHTML = '&nbsp;'; return; }
    if (m1.value === m2.value) { m2.classList.add('is-valid'); mM.innerHTML = '<span class="text-success"><i class="mdi mdi-check-circle me-1"></i>Passwords match</span>'; }
    else { m2.classList.add('is-invalid'); mM.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>Passwords do not match</span>'; }
  }
  m2.addEventListener('input', chkMatch); m1.addEventListener('input', chkMatch);

  // 4. URL
  const ul = document.getElementById('vUrl'), ulM = document.getElementById('vUrlMsg');
  ul.addEventListener('input', () => {
    const v = ul.value.trim();
    ul.classList.remove('is-valid','is-invalid');
    if (!v) { ulM.innerHTML = '&nbsp;'; return; }
    if (/^[a-z0-9][\w\-]*(\.[a-z]{2,})+/i.test(v)) { ul.classList.add('is-valid'); ulM.innerHTML = '<span class="text-success"><i class="mdi mdi-check-circle me-1"></i>Valid URL</span>'; }
    else { ul.classList.add('is-invalid'); ulM.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>Enter a valid domain (e.g. example.com)</span>'; }
  });

  // 5. Phone
  const ph = document.getElementById('vPhone'), phM = document.getElementById('vPhoneMsg');
  ph.addEventListener('input', () => {
    ph.classList.remove('is-valid','is-invalid');
    if (!ph.value) { phM.textContent = 'Format: (555) 010-2026'; phM.className = 'small mt-2 text-muted'; return; }
    if (ph.checkValidity()) { ph.classList.add('is-valid'); phM.innerHTML = '<span class="text-success"><i class="mdi mdi-check-circle me-1"></i>Valid phone</span>'; }
    else { ph.classList.add('is-invalid'); phM.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>Use format (555) 010-2026</span>'; }
  });

  // 6. Credit card Luhn
  const cc = document.getElementById('vCc'), ccM = document.getElementById('vCcMsg'), ccI = document.getElementById('vCcIcon');
  function luhn(num) { const d = num.replace(/\D/g,''); if (d.length < 13) return false; let s = 0, alt = false; for (let i = d.length - 1; i >= 0; i--) { let n = +d[i]; if (alt) { n *= 2; if (n > 9) n -= 9; } s += n; alt = !alt; } return s % 10 === 0; }
  function cardType(num) { const d = num.replace(/\D/g,''); if (/^4/.test(d)) return ['visa','#1a1f71']; if (/^5[1-5]/.test(d)) return ['mastercard','#eb001b']; if (/^3[47]/.test(d)) return ['american-express','#006fcf']; return ['credit-card', null]; }
  cc.addEventListener('input', () => {
    let v = cc.value.replace(/\D/g,'').slice(0,16);
    cc.value = v.match(/.{1,4}/g)?.join(' ') || '';
    const [type, color] = cardType(v);
    ccI.className = 'mdi mdi-' + type; ccI.style.color = color || '';
    cc.classList.remove('is-valid','is-invalid');
    if (!v) { ccM.innerHTML = 'Try a valid Visa: <code>4242 4242 4242 4242</code>'; return; }
    if (v.length < 13) { ccM.innerHTML = '<span class="text-muted small">Keep typing…</span>'; return; }
    if (luhn(v)) { cc.classList.add('is-valid'); ccM.innerHTML = '<span class="text-success"><i class="mdi mdi-check-circle me-1"></i>Valid ' + type.replace('-',' ') + '</span>'; }
    else { cc.classList.add('is-invalid'); ccM.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>Invalid card number (failed Luhn check)</span>'; }
  });

  // 7. DOB / age
  const db = document.getElementById('vDob'), dbM = document.getElementById('vDobMsg');
  db.addEventListener('change', () => {
    db.classList.remove('is-valid','is-invalid');
    if (!db.value) { dbM.textContent = 'You must be 18 or older'; return; }
    const age = (new Date() - new Date(db.value)) / (365.25 * 24 * 60 * 60 * 1000);
    if (age >= 18) { db.classList.add('is-valid'); dbM.innerHTML = '<span class="text-success"><i class="mdi mdi-check-circle me-1"></i>Age verified: ' + Math.floor(age) + ' years</span>'; }
    else { db.classList.add('is-invalid'); dbM.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>Must be 18+ (you are ' + Math.floor(age) + ')</span>'; }
  });

  // 8. Async username
  const au = document.getElementById('vAsync'), auM = document.getElementById('vAsyncMsg'), auS = document.getElementById('vAsyncSpin');
  const takenAsync = ['admin','root','alex','demo'];
  let auTimer;
  au.addEventListener('input', () => {
    clearTimeout(auTimer); au.classList.remove('is-valid','is-invalid');
    const v = au.value.trim().toLowerCase();
    if (!v) { auM.innerHTML = '&nbsp;'; auS.style.display = 'none'; return; }
    auS.style.display = ''; auM.innerHTML = '<span class="text-muted">Checking…</span>';
    auTimer = setTimeout(() => {
      auS.style.display = 'none';
      if (takenAsync.includes(v)) { au.classList.add('is-invalid'); auM.innerHTML = '<span class="text-danger"><i class="mdi mdi-close-circle me-1"></i>Already taken</span>'; }
      else { au.classList.add('is-valid'); auM.innerHTML = '<span class="text-success"><i class="mdi mdi-check-circle me-1"></i>Available!</span>'; }
    }, 600);
  });

  // 9. All-in-one
  const rtForm = document.getElementById('rtForm'), rtSum = document.getElementById('rtSummary');
  rtForm.addEventListener('submit', e => {
    e.preventDefault();
    if (rtForm.checkValidity()) {
      rtForm.classList.remove('was-validated');
      const data = Object.fromEntries(new FormData(rtForm));
      rtSum.style.display = '';
      rtSum.innerHTML = '<div class="alert alert-success"><i class="mdi mdi-check-circle"></i><div><strong>Form submitted!</strong> Received: <code>' + JSON.stringify(data) + '</code></div></div>';
      rtForm.reset();
    } else {
      rtForm.classList.add('was-validated');
      rtSum.style.display = 'none';
    }
  });
});

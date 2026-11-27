/* account-settings.js — auto-extracted from inline <script> blocks of account-settings.html */
document.addEventListener('DOMContentLoaded', () => {
  const pw = document.getElementById('newPw');
  if (pw) {
    pw.addEventListener('input', () => {
      const v = pw.value;
      let score = 0;
      if (v.length >= 8) score++;
      if (/[A-Z]/.test(v)) score++;
      if (/[0-9]/.test(v)) score++;
      if (/[^A-Za-z0-9]/.test(v)) score++;
      const pct = (score / 4) * 100;
      const bar = document.getElementById('pwBar');
      const label = document.getElementById('pwLabel');
      bar.style.width = pct + '%';
      bar.className = 'progress-bar ' + (score < 2 ? 'bg-danger' : score < 3 ? 'bg-warning' : score < 4 ? 'bg-info' : 'bg-success');
      label.textContent = !v ? 'Enter a password' : score < 2 ? 'Weak' : score < 3 ? 'Medium' : score < 4 ? 'Strong' : 'Very strong';
    });
  }
});

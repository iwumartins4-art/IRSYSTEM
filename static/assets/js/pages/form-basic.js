/* form-basic.js — auto-extracted from inline <script> blocks of form-basic.html */
document.addEventListener('DOMContentLoaded', () => {
  // Password show/hide
  const pw = document.getElementById('pwShow1'), pwBtn = document.getElementById('pwShowBtn1');
  pwBtn.addEventListener('click', () => {
    const t = pw.type === 'password' ? 'text' : 'password';
    pw.type = t;
    pwBtn.innerHTML = t === 'password' ? '<i class="mdi mdi-eye"></i>' : '<i class="mdi mdi-eye-off"></i>';
  });
  // Character counter
  const cc = document.getElementById('ccArea'), ccc = document.getElementById('ccCount'), ccb = document.getElementById('ccBar');
  cc.addEventListener('input', () => {
    const v = cc.value.length, max = 160;
    ccc.textContent = v;
    const pct = (v / max) * 100;
    ccb.style.width = pct + '%';
    ccb.className = 'progress-bar ' + (pct > 90 ? 'bg-danger' : pct > 70 ? 'bg-warning' : '');
  });
  // Auto-grow
  const ag = document.getElementById('autoGrow');
  ag.addEventListener('input', () => { ag.style.height = 'auto'; ag.style.height = ag.scrollHeight + 'px'; });
  // Copy
  const ci = document.getElementById('copyInp'), cb = document.getElementById('copyBtn'), cm = document.getElementById('copyMsg');
  cb.addEventListener('click', () => {
    navigator.clipboard.writeText(ci.value).then(() => {
      cm.innerHTML = '<span class="text-success"><i class="mdi mdi-check"></i> Copied!</span>';
      cb.innerHTML = '<i class="mdi mdi-check me-1"></i>Copied';
      setTimeout(() => { cm.innerHTML = '&nbsp;'; cb.innerHTML = '<i class="mdi mdi-content-copy me-1"></i>Copy'; }, 1800);
    });
  });
  // Color picker preview
  const cp = document.getElementById('cpInput'), cph = document.getElementById('cpHex'), cpp = document.getElementById('cpPreview');
  cp.addEventListener('input', () => { cph.textContent = cp.value; cpp.style.background = cp.value; });
  // Number stepper
  const qi = document.getElementById('qtyInp');
  document.getElementById('qtyInc').addEventListener('click', () => { qi.value = Math.min(+qi.max, (+qi.value || 0) + 1); });
  document.getElementById('qtyDec').addEventListener('click', () => { qi.value = Math.max(+qi.min, (+qi.value || 0) - 1); });
  // Pin code
  const pins = document.querySelectorAll('#pinGroup input');
  pins.forEach((p, i) => {
    p.addEventListener('input', e => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '');
      if (e.target.value && i < pins.length - 1) pins[i + 1].focus();
    });
    p.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !p.value && i > 0) pins[i - 1].focus();
    });
    p.addEventListener('paste', e => {
      const data = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
      if (data.length === pins.length) {
        e.preventDefault();
        pins.forEach((pp, idx) => pp.value = data[idx] || '');
        pins[pins.length - 1].focus();
      }
    });
  });
});

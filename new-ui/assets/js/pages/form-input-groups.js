/* form-input-groups.js — auto-extracted from inline <script> blocks of form-input-groups.html */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Search suggestions
  const members = [
    {name:'Alex Morgan',role:'Designer',avatar:'assets/images/avatars/avatar-03.jpg'},
    {name:'Sarah Connor',role:'Engineer',avatar:'assets/images/avatars/avatar-01.jpg'},
    {name:'Mike Ross',role:'Counsel',avatar:'assets/images/avatars/avatar-02.jpg'},
    {name:'Harvey Specter',role:'Partner',avatar:'assets/images/avatars/avatar-04.jpg'},
    {name:'Jenny Wilson',role:'Product Lead',avatar:'assets/images/avatars/avatar-05.jpg'},
    {name:'Robert Wade',role:'Sales Director',avatar:'assets/images/avatars/avatar-06.jpg'},
    {name:'Linda Brooks',role:'Marketing',avatar:'assets/images/avatars/avatar-07.jpg'}
  ];
  const sInp = document.getElementById('suggInp'), sList = document.getElementById('suggList');
  function render(q) {
    const filt = members.filter(m => m.name.toLowerCase().includes(q.toLowerCase()));
    sList.innerHTML = filt.length ? filt.map(m => '<a href="#" class="dropdown-item d-flex align-items-center gap-2 py-2"><img src="' + m.avatar + '" class="avatar-sm"><div><div class="fw-bold small">' + m.name + '</div><small class="text-muted">' + m.role + '</small></div></a>').join('') : '<div class="p-3 text-muted small text-center">No results</div>';
    sList.style.display = '';
  }
  sInp.addEventListener('input', () => sInp.value.trim() ? render(sInp.value) : sList.style.display = 'none');
  sInp.addEventListener('focus', () => sInp.value && render(sInp.value));
  document.getElementById('suggClear').addEventListener('click', () => { sInp.value = ''; sList.style.display = 'none'; });
  document.addEventListener('click', e => { if (!e.target.closest('#suggInp') && !e.target.closest('#suggList')) sList.style.display = 'none'; });

  // 2. Currency
  const cSym = document.getElementById('curSym'), cIc = document.getElementById('curIcon'), cAmt = document.getElementById('curAmt');
  const symbols = { USD: '$', EUR: '€', GBP: '£', JPY: '¥' };
  cSym.addEventListener('change', () => cIc.textContent = symbols[cSym.value]);
  cAmt.addEventListener('blur', () => {
    const n = parseFloat(cAmt.value.replace(/,/g,''));
    if (!isNaN(n)) cAmt.value = n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  });
  document.getElementById('curMax').addEventListener('click', () => cAmt.value = '24,580.42');

  // 3. Tags input
  const tBox = document.getElementById('tagsBox2'), tInp = document.getElementById('tagsInp2');
  ['UI Design','React','Figma'].forEach(t => addTag(t));
  function addTag(text) {
    const span = document.createElement('span');
    span.className = 'badge badge-soft-primary d-inline-flex align-items-center gap-1';
    span.innerHTML = text + ' <i class="mdi mdi-close ny-cursor-pointer"></i>';
    span.querySelector('i').addEventListener('click', () => span.remove());
    tBox.insertBefore(span, tInp);
  }
  tInp.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ',') && tInp.value.trim()) { e.preventDefault(); addTag(tInp.value.trim().replace(/,$/, '')); tInp.value = ''; }
    if (e.key === 'Backspace' && !tInp.value) { const tags = tBox.querySelectorAll('.badge'); if (tags.length) tags[tags.length - 1].remove(); }
  });
  tBox.addEventListener('click', () => tInp.focus());

  // 4. Password gen + strength
  const pw = document.getElementById('igPw'), pwBtn = document.getElementById('igPwBtn'), pwGen = document.getElementById('igPwGen'), pwLabel = document.getElementById('igPwLabel');
  const sBars = ['igPwS1','igPwS2','igPwS3','igPwS4'].map(id => document.getElementById(id));
  pwBtn.addEventListener('click', () => { pw.type = pw.type === 'password' ? 'text' : 'password'; pwBtn.innerHTML = '<i class="mdi mdi-eye' + (pw.type === 'text' ? '-off' : '') + '"></i>'; });
  pwGen.addEventListener('click', () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    pw.value = Array.from({length:16}, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    pw.type = 'text'; pwBtn.innerHTML = '<i class="mdi mdi-eye-off"></i>'; pw.dispatchEvent(new Event('input'));
  });
  pw.addEventListener('input', () => {
    const v = pw.value;
    const t = [v.length >= 8, /[A-Z]/.test(v), /[0-9]/.test(v), /[^A-Za-z0-9]/.test(v)];
    const score = t.filter(Boolean).length;
    const colors = ['var(--ny-danger)','var(--ny-warning)','var(--ny-info)','var(--ny-success)'];
    sBars.forEach((b, i) => b.style.background = i < score ? colors[score - 1] : 'var(--ny-hover)');
    pwLabel.textContent = !v ? 'Enter a password' : ['Weak','Fair','Strong','Very strong'][score - 1];
  });

  // 6. Copy share
  document.getElementById('shareCopy').addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('shareUrl').value).then(() => {
      const m = document.getElementById('shareMsg');
      m.innerHTML = '<i class="mdi mdi-check-circle text-success"></i> Link copied!';
      setTimeout(() => m.innerHTML = '&nbsp;', 1800);
    });
  });

  // 7. Unit toggle
  const dV = document.getElementById('distVal'), dKm = document.getElementById('distKm'), dC = document.getElementById('distConv');
  function updateDist() {
    const v = +dV.value || 0;
    if (dKm.checked) dC.textContent = v + ' km = ' + (v * 0.6214).toFixed(2) + ' mi';
    else dC.textContent = v + ' mi = ' + (v / 0.6214).toFixed(2) + ' km';
  }
  dV.addEventListener('input', updateDist); document.querySelectorAll('input[name="distUnit"]').forEach(r => r.addEventListener('change', updateDist));

  // 8. Slug
  const st = document.getElementById('slugTitle'), so = document.getElementById('slugOut');
  st.addEventListener('input', () => so.value = st.value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-').replace(/-+/g,'-').slice(0,60));
});

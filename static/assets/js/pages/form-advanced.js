/* form-advanced.js — auto-extracted from inline <script> blocks of form-advanced.html */
document.addEventListener('DOMContentLoaded', () => {
  // Tags
  const box = document.getElementById('tagBox');
  const input = document.getElementById('tagInput');
  ['UI Design','Figma','React'].forEach(t => addTag(t));
  function addTag(text) {
    const span = document.createElement('span');
    span.className = 'badge badge-soft-primary d-inline-flex align-items-center gap-1';
    span.style.cursor = 'default';
    span.innerHTML = text + ' <i class="mdi mdi-close ny-cursor-pointer"></i>';
    span.querySelector('i').addEventListener('click', () => span.remove());
    box.insertBefore(span, input);
  }
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && input.value.trim()) {
      e.preventDefault(); addTag(input.value.trim()); input.value = '';
    }
  });
  box.addEventListener('click', () => input.focus());
  document.getElementById('cpVal').addEventListener('input', e => document.getElementById('cpHex').textContent = e.target.value);

  // Multi-select
  const allOpts = ['React','Vue','Angular','Svelte','Next.html','Nuxt','TypeScript','JavaScript','GraphQL','REST','Node.html','Python','Go','Rust','Figma','Sketch','Tailwind','Bootstrap','PostgreSQL','MongoDB'];
  const chosen = new Set();
  const search = document.getElementById('msSearch');
  const drop = document.getElementById('msDrop');
  const chosenBox = document.getElementById('msChosen');

  function renderDrop() {
    const q = search.value.toLowerCase();
    drop.innerHTML = '';
    allOpts.filter(o => !chosen.has(o) && o.toLowerCase().includes(q)).slice(0, 10).forEach(o => {
      const item = document.createElement('a');
      item.href = '#'; item.className = 'dropdown-item';
      item.textContent = o;
      item.addEventListener('click', e => { e.preventDefault(); chosen.add(o); search.value = ''; renderChosen(); drop.style.display = 'none'; });
      drop.appendChild(item);
    });
    drop.style.display = drop.children.length ? '' : 'none';
  }
  function renderChosen() {
    chosenBox.innerHTML = '';
    chosen.forEach(o => {
      const b = document.createElement('span');
      b.className = 'badge badge-soft-primary d-inline-flex align-items-center gap-1';
      b.innerHTML = o + ' <i class="mdi mdi-close ny-cursor-pointer"></i>';
      b.querySelector('i').addEventListener('click', () => { chosen.delete(o); renderChosen(); });
      chosenBox.appendChild(b);
    });
  }
  search.addEventListener('input', renderDrop);
  search.addEventListener('focus', renderDrop);
  document.addEventListener('click', e => { if (!e.target.closest('#msSearch') && !e.target.closest('#msDrop')) drop.style.display = 'none'; });

  // ===== Star Rating =====
  const srp = document.getElementById('starRatingProduct');
  const srpLabel = document.getElementById('srpLabel');
  const labels = ['','Terrible','Poor','Okay','Good','Excellent!'];
  srp.querySelectorAll('i[data-val]').forEach(s => {
    s.addEventListener('mouseenter', () => paintStars(srp, +s.dataset.val, false));
    s.addEventListener('click', () => {
      srp.dataset.rating = s.dataset.val;
      paintStars(srp, +s.dataset.val, true);
      srpLabel.textContent = labels[+s.dataset.val];
    });
  });
  srp.addEventListener('mouseleave', () => paintStars(srp, +srp.dataset.rating, true));
  function paintStars(el, v, persist) {
    el.querySelectorAll('i[data-val]').forEach(s => {
      s.className = (+s.dataset.val <= v ? 'mdi mdi-star' : 'mdi mdi-star-outline');
    });
  }
  // Half-star (display only)
  document.querySelectorAll('.ny-star-half').forEach(el => {
    const r = parseFloat(el.dataset.rating);
    for (let i = 1; i <= 5; i++) {
      const icon = document.createElement('i');
      icon.className = 'hs-star mdi ' + (i <= r ? 'mdi-star' : (i - 0.5 <= r ? 'mdi-star-half-full' : 'mdi-star-outline'));
      el.appendChild(icon);
    }
  });

  // ===== Autocomplete =====
  const countries = [
    {n:'United States',c:'US',f:'🇺🇸'},{n:'United Kingdom',c:'GB',f:'🇬🇧'},
    {n:'Germany',c:'DE',f:'🇩🇪'},{n:'France',c:'FR',f:'🇫🇷'},{n:'Spain',c:'ES',f:'🇪🇸'},
    {n:'Italy',c:'IT',f:'🇮🇹'},{n:'Canada',c:'CA',f:'🇨🇦'},{n:'Mexico',c:'MX',f:'🇲🇽'},
    {n:'Brazil',c:'BR',f:'🇧🇷'},{n:'Argentina',c:'AR',f:'🇦🇷'},{n:'Japan',c:'JP',f:'🇯🇵'},
    {n:'China',c:'CN',f:'🇨🇳'},{n:'India',c:'IN',f:'🇮🇳'},{n:'Australia',c:'AU',f:'🇦🇺'},
    {n:'New Zealand',c:'NZ',f:'🇳🇿'},{n:'South Korea',c:'KR',f:'🇰🇷'},{n:'Singapore',c:'SG',f:'🇸🇬'},
    {n:'Saudi Arabia',c:'SA',f:'🇸🇦'},{n:'United Arab Emirates',c:'AE',f:'🇦🇪'},{n:'Netherlands',c:'NL',f:'🇳🇱'},
    {n:'Belgium',c:'BE',f:'🇧🇪'},{n:'Sweden',c:'SE',f:'🇸🇪'},{n:'Norway',c:'NO',f:'🇳🇴'},
    {n:'Denmark',c:'DK',f:'🇩🇰'},{n:'Finland',c:'FI',f:'🇫🇮'},{n:'Switzerland',c:'CH',f:'🇨🇭'}
  ];
  const acInput = document.getElementById('acInput');
  const acDrop = document.getElementById('acDrop');
  const acResult = document.getElementById('acResult');
  function highlight(text, q) {
    if (!q) return text;
    const i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return text;
    return text.substring(0,i) + '<strong class="text-primary">' + text.substring(i,i+q.length) + '</strong>' + text.substring(i+q.length);
  }
  acInput.addEventListener('input', () => {
    const q = acInput.value.trim().toLowerCase();
    acDrop.innerHTML = '';
    if (!q) { acDrop.style.display = 'none'; return; }
    const matches = countries.filter(c => c.n.toLowerCase().includes(q) || c.c.toLowerCase().includes(q)).slice(0, 8);
    matches.forEach(c => {
      const a = document.createElement('a');
      a.href = '#'; a.className = 'dropdown-item d-flex align-items-center gap-2';
      a.innerHTML = '<span class="ny-fs-12">' + c.f + '</span>' + highlight(c.n, q) + ' <span class="badge badge-soft-secondary ms-auto">' + c.c + '</span>';
      a.addEventListener('click', e => {
        e.preventDefault(); acInput.value = c.n;
        acDrop.style.display = 'none';
        document.getElementById('acFlag').textContent = c.f;
        document.getElementById('acName').textContent = c.n;
        document.getElementById('acCode').textContent = 'Country code: ' + c.c;
        acResult.style.display = '';
      });
      acDrop.appendChild(a);
    });
    acDrop.style.display = matches.length ? '' : 'none';
  });
  document.addEventListener('click', e => { if (!e.target.closest('#acInput') && !e.target.closest('#acDrop')) acDrop.style.display = 'none'; });

  // ===== Image Radio =====
  const imgRadio = document.getElementById('imgRadioGrp');
  if (imgRadio) {
    imgRadio.querySelectorAll('input[type=radio]').forEach(r => {
      r.addEventListener('change', () => {
        document.getElementById('imgRadioSel').textContent = r.value;
      });
    });
  }

  // ===== Quantity Stepper =====
  function updateQS() {
    let grand = 0;
    document.querySelectorAll('.ny-qty-stepper').forEach(stepper => {
      const inp = stepper.querySelector('.qs-val');
      const total = stepper.parentElement.querySelector('.qs-total');
      const price = parseFloat(stepper.dataset.price);
      const min = parseInt(stepper.dataset.min);
      const max = parseInt(stepper.dataset.max);
      let v = parseInt(inp.value) || 0;
      v = Math.max(min, Math.min(max, v));
      inp.value = v;
      const t = v * price;
      total.textContent = '$' + (Number.isInteger(t) ? t : t.toFixed(2));
      grand += t;
    });
    document.getElementById('qsGrandTotal').textContent = '$' + (Number.isInteger(grand) ? grand : grand.toFixed(2));
  }
  document.querySelectorAll('.ny-qty-stepper').forEach(stepper => {
    const inp = stepper.querySelector('.qs-val');
    const step = parseInt(stepper.dataset.step) || 1;
    stepper.querySelector('.qs-inc').addEventListener('click', () => { inp.value = (parseInt(inp.value)||0) + step; updateQS(); });
    stepper.querySelector('.qs-dec').addEventListener('click', () => { inp.value = (parseInt(inp.value)||0) - step; updateQS(); });
    inp.addEventListener('input', updateQS);
  });
  updateQS();

  // ===== Tag Groups =====
  const tgChosen = document.getElementById('tgChosen');
  const tgState = new Set();
  function renderTG() {
    tgChosen.innerHTML = '';
    if (!tgState.size) { tgChosen.innerHTML = '<span class="text-muted small">Click pills above to add...</span>'; return; }
    tgState.forEach(item => {
      const [cat, name] = item.split('|');
      const cls = cat === 'frontend' ? 'badge-soft-primary' : cat === 'backend' ? 'badge-soft-success' : 'badge-soft-warning';
      const span = document.createElement('span');
      span.className = 'badge ' + cls + ' d-inline-flex align-items-center gap-1';
      span.innerHTML = name + ' <i class="mdi mdi-close ny-cursor-pointer"></i>';
      span.querySelector('i').addEventListener('click', () => {
        tgState.delete(item);
        renderTG();
        document.querySelectorAll('.tg-pill').forEach(p => { if (p.textContent === name && p.dataset.cat === cat) p.classList.remove('active'); });
      });
      tgChosen.appendChild(span);
    });
  }
  document.querySelectorAll('[data-tg-cat]').forEach(group => {
    const cat = group.dataset.tgCat;
    group.querySelectorAll('.tg-pill').forEach(pill => {
      pill.dataset.cat = cat;
      pill.addEventListener('click', () => {
        const key = cat + '|' + pill.textContent;
        if (tgState.has(key)) { tgState.delete(key); pill.classList.remove('active'); }
        else { tgState.add(key); pill.classList.add('active'); }
        renderTG();
      });
    });
  });

  // ===== Drop zone =====
  const dz = document.getElementById('dzZone');
  const dzInput = document.getElementById('dzInput');
  const dzPrev = document.getElementById('dzPreviews');
  let dzFiles = [];
  dz.addEventListener('click', () => dzInput.click());
  dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('dragover'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
  dz.addEventListener('drop', e => { e.preventDefault(); dz.classList.remove('dragover'); handleFiles(e.dataTransfer.files); });
  dzInput.addEventListener('change', e => handleFiles(e.target.files));
  function handleFiles(files) {
    [...files].forEach(f => {
      if (dzFiles.length >= 5) return;
      if (!f.type.startsWith('image/index.html')) return;
      if (f.size > 5 * 1024 * 1024) return;
      dzFiles.push(f);
    });
    renderDz();
  }
  function renderDz() {
    dzPrev.innerHTML = '';
    let total = 0;
    dzFiles.forEach((f, i) => {
      total += f.size;
      const url = URL.createObjectURL(f);
      const col = document.createElement('div');
      col.className = 'col-4 col-md-3 position-relative';
      col.innerHTML = '<img src="' + url + '" class="img-fluid rounded sx-364b7878"><button type="button" class="btn btn-sm btn-danger rounded-circle position-absolute sx-065c2b4c"><i class="mdi mdi-close"></i></button><div class="small text-muted mt-1 text-truncate">' + f.name + '</div>';
      col.querySelector('button').addEventListener('click', () => { dzFiles.splice(i, 1); renderDz(); });
      dzPrev.appendChild(col);
    });
    document.getElementById('dzCount').textContent = dzFiles.length;
    document.getElementById('dzSize').textContent = (total / 1024 > 1024) ? (total / 1024 / 1024).toFixed(2) + ' MB' : Math.round(total/1024) + ' KB';
  }

  // ===== Toggle button group =====
  function syncTB() {
    const f = document.querySelector('input[name=freq]:checked');
    if (f) document.getElementById('tbFreq').textContent = f.value;
    const labels = ['Email','SMS','Slack','Push','Webhook'];
    const sel = [];
    ['ch1','ch2','ch3','ch4','ch5'].forEach((id, i) => { if (document.getElementById(id).checked) sel.push(labels[i]); });
    document.getElementById('tbChans').textContent = sel.length ? sel.join(', ') : 'None';
  }
  document.querySelectorAll('input[name=freq]').forEach(r => r.addEventListener('change', syncTB));
  ['ch1','ch2','ch3','ch4','ch5'].forEach(id => document.getElementById(id).addEventListener('change', syncTB));
  syncTB();

  // ===== Dual range =====
  const drMin = document.getElementById('drMin');
  const drMax = document.getElementById('drMax');
  const drFill = document.getElementById('drFill');
  function syncDR() {
    let mn = parseInt(drMin.value), mx = parseInt(drMax.value);
    if (mn > mx - 10) { mn = mx - 10; drMin.value = mn; }
    document.getElementById('drMinV').textContent = mn;
    document.getElementById('drMaxV').textContent = mx;
    const tot = drMin.max - drMin.min;
    drFill.style.left = ((mn - drMin.min) / tot * 100) + '%';
    drFill.style.right = ((drMax.max - mx) / tot * 100) + '%';
  }
  drMin.addEventListener('input', syncDR); drMax.addEventListener('input', syncDR); syncDR();
  const drYMin = document.getElementById('drYMin'), drYMax = document.getElementById('drYMax'), drYFill = document.getElementById('drYFill');
  function syncDRY() {
    let mn = parseInt(drYMin.value), mx = parseInt(drYMax.value);
    if (mn > mx - 1) { mn = mx - 1; drYMin.value = mn; }
    document.getElementById('drYMinV').textContent = mn;
    document.getElementById('drYMaxV').textContent = mx;
    const tot = drYMin.max - drYMin.min;
    drYFill.style.left = ((mn - drYMin.min) / tot * 100) + '%';
    drYFill.style.right = ((drYMax.max - mx) / tot * 100) + '%';
  }
  drYMin.addEventListener('input', syncDRY); drYMax.addEventListener('input', syncDRY); syncDRY();

  // ===== Likert =====
  function syncLikert() {
    let done = 0;
    document.querySelectorAll('#surveyQs [data-q]').forEach(q => {
      if (q.querySelector('input:checked')) done++;
    });
    document.getElementById('lkProg').textContent = done;
  }
  document.querySelectorAll('#surveyQs input[type=radio]').forEach(r => r.addEventListener('change', syncLikert));

  // ===== Card live preview =====
  const lpName = document.getElementById('lpName'), lpNum = document.getElementById('lpNum'), lpExp = document.getElementById('lpExp'), lpCvc = document.getElementById('lpCvc');
  function syncLP() {
    document.getElementById('lpDispName').textContent = (lpName.value || 'YOUR NAME').toUpperCase();
    document.getElementById('lpDispNum').textContent = lpNum.value || '•••• •••• •••• ••••';
    document.getElementById('lpDispExp').textContent = lpExp.value || 'MM/YY';
  }
  lpName.addEventListener('input', syncLP);
  lpNum.addEventListener('input', () => {
    let v = lpNum.value.replace(/\D/g, '').slice(0, 16);
    lpNum.value = v.replace(/(.{4})/g, '$1 ').trim();
    syncLP();
  });
  lpExp.addEventListener('input', () => {
    let v = lpExp.value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 2) v = v.slice(0,2) + '/' + v.slice(2);
    lpExp.value = v;
    syncLP();
  });
  document.querySelectorAll('.lp-color').forEach(b => {
    b.addEventListener('click', () => {
      document.getElementById('lpCard').style.background = b.dataset.grad;
    });
  });
});

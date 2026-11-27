/* form-datepicker.js — auto-extracted from inline <script> blocks of form-datepicker.html */
document.addEventListener('DOMContentLoaded', () => {
  const d1 = document.getElementById('dr1'), d2 = document.getElementById('dr2'), diff = document.getElementById('drDiff');
  function calcDiff() {
    const a = new Date(d1.value), b = new Date(d2.value);
    if (a && b && a <= b) diff.textContent = 'Range: ' + Math.round((b - a) / 86400000) + ' days';
  }
  d1.addEventListener('change', calcDiff); d2.addEventListener('change', calcDiff);

  // Mini calendar
  let cur = new Date(2026, 2, 18); let selected = new Date(2026, 2, 18);
  function render() {
    const y = cur.getFullYear(), m = cur.getMonth();
    document.getElementById('cpTitle').textContent = new Date(y, m, 1).toLocaleString('en', { month: 'long', year: 'numeric' });
    const firstDay = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const today = new Date();
    let html = '<tr>';
    for (let i = 0; i < firstDay; i++) html += '<td class="text-muted"></td>';
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = d === today.getDate() && m === today.getMonth() && y === today.getFullYear();
      const isSel = d === selected.getDate() && m === selected.getMonth() && y === selected.getFullYear();
      html += '<td><button class="btn btn-sm cpDay" data-d="' + d + '" style="width:36px;height:36px;padding:0;background:' + (isSel ? 'var(--ny-grad-primary)' : isToday ? 'var(--ny-hover)' : 'transparent') + ';color:' + (isSel ? '#fff' : 'inherit') + ';border:0;border-radius:8px;font-weight:' + (isSel || isToday ? 700 : 400) + '">' + d + '</button></td>';
      if ((firstDay + d) % 7 === 0 && d < daysInMonth) html += '</tr><tr>';
    }
    document.getElementById('cpBody').innerHTML = html + '</tr>';
    document.querySelectorAll('.cpDay').forEach(b => b.addEventListener('click', () => {
      selected = new Date(y, m, parseInt(b.dataset.d));
      document.getElementById('cpSelected').textContent = selected.toLocaleString('en', { month: 'long', day: 'numeric', year: 'numeric' });
      render();
    }));
  }
  document.getElementById('cpPrev').addEventListener('click', () => { cur.setMonth(cur.getMonth() - 1); render(); });
  document.getElementById('cpNext').addEventListener('click', () => { cur.setMonth(cur.getMonth() + 1); render(); });
  render();

  // ===== Date Presets =====
  const prFrom = document.getElementById('prFrom'), prTo = document.getElementById('prTo'), prInfo = document.getElementById('prInfo');
  const fmt = d => d.toISOString().slice(0, 10);
  const presets = {
    today: () => { const t = new Date(); return [t, t]; },
    yesterday: () => { const t = new Date(); t.setDate(t.getDate() - 1); return [t, t]; },
    last7: () => { const t = new Date(), f = new Date(); f.setDate(f.getDate() - 6); return [f, t]; },
    last30: () => { const t = new Date(), f = new Date(); f.setDate(f.getDate() - 29); return [f, t]; },
    thismonth: () => { const t = new Date(); return [new Date(t.getFullYear(), t.getMonth(), 1), new Date(t.getFullYear(), t.getMonth() + 1, 0)]; },
    lastmonth: () => { const t = new Date(); return [new Date(t.getFullYear(), t.getMonth() - 1, 1), new Date(t.getFullYear(), t.getMonth(), 0)]; },
    thisyear: () => { const t = new Date(); return [new Date(t.getFullYear(), 0, 1), new Date(t.getFullYear(), 11, 31)]; },
    ytd: () => { const t = new Date(); return [new Date(t.getFullYear(), 0, 1), t]; }
  };
  document.querySelectorAll('#presetBtns button').forEach(b => {
    b.addEventListener('click', () => {
      const [f, t] = presets[b.dataset.preset]();
      prFrom.value = fmt(f); prTo.value = fmt(t);
      updatePrInfo();
      document.querySelectorAll('#presetBtns button').forEach(x => x.classList.remove('btn-primary'));
      document.querySelectorAll('#presetBtns button').forEach(x => x.classList.add('btn-outline-secondary'));
      b.classList.remove('btn-outline-secondary'); b.classList.add('btn-primary');
    });
  });
  function updatePrInfo() {
    if (!prFrom.value || !prTo.value) return;
    const days = Math.round((new Date(prTo.value) - new Date(prFrom.value)) / 86400000) + 1;
    prInfo.textContent = prFrom.value + ' → ' + prTo.value + ' (' + days + ' day' + (days !== 1 ? 's' : '') + ')';
  }
  prFrom.addEventListener('change', updatePrInfo);
  prTo.addEventListener('change', updatePrInfo);
  document.querySelector('[data-preset="last7"]').click();

  // ===== Time Slot Picker =====
  const dateChips = document.getElementById('dateChips');
  const slotGrid = document.getElementById('slotGrid');
  const today = new Date('2026-06-25');
  for (let i = 0; i < 6; i++) {
    const d = new Date(today); d.setDate(d.getDate() + i);
    const btn = document.createElement('button');
    btn.className = 'btn btn-sm btn-outline-secondary dateChip text-center';
    btn.style.cssText = 'min-width:60px;flex-direction:column;display:flex;line-height:1.1;padding:6px';
    btn.innerHTML = '<span class="small">' + d.toLocaleString('en', {weekday:'short'}) + '</span><strong>' + d.getDate() + '</strong>';
    if (i === 0) btn.classList.add('active');
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dateChip').forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
    });
    dateChips.appendChild(btn);
  }
  const slots = ['09:00','09:30','10:00','10:30','11:00','11:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00'];
  const taken = ['10:30','13:30','16:00'];
  slots.forEach(t => {
    const col = document.createElement('div');
    col.className = 'col-3';
    const btn = document.createElement('button');
    btn.className = 'btn btn-sm w-100 slotBtn ' + (taken.includes(t) ? 'btn-outline-secondary' : 'btn-outline-primary');
    btn.textContent = t;
    if (taken.includes(t)) { btn.disabled = true; btn.style.textDecoration = 'line-through'; }
    btn.addEventListener('click', () => {
      document.querySelectorAll('.slotBtn').forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      const day = document.querySelector('.dateChip.active strong').textContent;
      document.getElementById('slotResult').style.display = '';
      document.getElementById('slotResultText').textContent = 'June ' + day + ', 2026 at ' + t;
    });
    col.appendChild(btn);
    slotGrid.appendChild(col);
  });

  // ===== Custom Time Picker =====
  const tpHour = document.getElementById('tpHour'), tpMin = document.getElementById('tpMin');
  document.querySelector('[data-tp="hour-up"]').addEventListener('click', () => { let h = +tpHour.textContent; h = h === 12 ? 1 : h + 1; tpHour.textContent = h; });
  document.querySelector('[data-tp="hour-down"]').addEventListener('click', () => { let h = +tpHour.textContent; h = h === 1 ? 12 : h - 1; tpHour.textContent = h; });
  document.querySelector('[data-tp="min-up"]').addEventListener('click', () => { let m = (+tpMin.textContent + 5) % 60; tpMin.textContent = String(m).padStart(2, '0'); });
  document.querySelector('[data-tp="min-down"]').addEventListener('click', () => { let m = (+tpMin.textContent + 55) % 60; tpMin.textContent = String(m).padStart(2, '0'); });
  document.querySelectorAll('.tpAmpm').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tpAmpm').forEach(x => { x.classList.remove('btn-primary', 'active'); x.classList.add('btn-outline-primary'); });
    b.classList.remove('btn-outline-primary'); b.classList.add('btn-primary', 'active');
  }));
  document.querySelectorAll('.tpPreset').forEach(b => b.addEventListener('click', () => {
    tpHour.textContent = b.dataset.h;
    tpMin.textContent = String(b.dataset.m).padStart(2, '0');
    document.querySelectorAll('.tpAmpm').forEach(x => { x.classList.remove('btn-primary', 'active'); x.classList.add('btn-outline-primary'); });
    document.querySelector('.tpAmpm[data-ampm="' + b.dataset.a + '"]').click();
  }));

  // ===== Birthday Picker =====
  const bdDay = document.getElementById('bdDay'), bdMonth = document.getElementById('bdMonth'), bdYear = document.getElementById('bdYear');
  for (let d = 1; d <= 31; d++) bdDay.insertAdjacentHTML('beforeend', '<option>' + d + '</option>');
  ['January','February','March','April','May','June','July','August','September','October','November','December'].forEach((m, i) => bdMonth.insertAdjacentHTML('beforeend', '<option value="' + i + '">' + m + '</option>'));
  for (let y = 2026; y >= 1940; y--) bdYear.insertAdjacentHTML('beforeend', '<option>' + y + '</option>');
  bdDay.value = '15'; bdMonth.value = '5'; bdYear.value = '1995';
  function calcBd() {
    const bd = new Date(+bdYear.value, +bdMonth.value, +bdDay.value);
    if (isNaN(bd)) return;
    const today = new Date('2026-06-25');
    let age = today.getFullYear() - bd.getFullYear();
    if (today.getMonth() < bd.getMonth() || (today.getMonth() === bd.getMonth() && today.getDate() < bd.getDate())) age--;
    const next = new Date(today.getFullYear(), bd.getMonth(), bd.getDate());
    if (next < today) next.setFullYear(next.getFullYear() + 1);
    const days = Math.ceil((next - today) / 86400000);
    const zodiacs = [
      ['Capricorn',[1,1,1,19]],['Aquarius',[1,20,2,18]],['Pisces',[2,19,3,20]],
      ['Aries',[3,21,4,19]],['Taurus',[4,20,5,20]],['Gemini',[5,21,6,20]],
      ['Cancer',[6,21,7,22]],['Leo',[7,23,8,22]],['Virgo',[8,23,9,22]],
      ['Libra',[9,23,10,22]],['Scorpio',[10,23,11,21]],['Sagittarius',[11,22,12,21]],['Capricorn2',[12,22,12,31]]
    ];
    const m = bd.getMonth() + 1, day = bd.getDate();
    let zod = 'Capricorn';
    for (const [name, [m1, d1, m2, d2]] of zodiacs) {
      if ((m === m1 && day >= d1) || (m === m2 && day <= d2)) { zod = name.replace('2', ''); break; }
    }
    document.getElementById('bdAge').textContent = age + ' yrs';
    document.getElementById('bdZodiac').textContent = zod;
    document.getElementById('bdDow').textContent = bd.toLocaleString('en', { weekday: 'long' });
    document.getElementById('bdNext').textContent = days;
    document.getElementById('bdResult').style.display = '';
  }
  bdDay.addEventListener('change', calcBd); bdMonth.addEventListener('change', calcBd); bdYear.addEventListener('change', calcBd);
  calcBd();

  // ===== Schedule =====
  const evStart = document.getElementById('evStart'), evEnd = document.getElementById('evEnd');
  function syncEv() {
    if (!evStart.value || !evEnd.value) return;
    const ms = new Date(evEnd.value) - new Date(evStart.value);
    if (ms < 0) { document.getElementById('evDur').textContent = 'Invalid'; return; }
    const mins = ms / 60000;
    document.getElementById('evDur').textContent = Math.floor(mins / 60) + 'h ' + Math.round(mins % 60) + 'm';
  }
  evStart.addEventListener('change', syncEv); evEnd.addEventListener('change', syncEv); syncEv();
  document.querySelectorAll('#evRepeat button').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('#evRepeat button').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const r = b.dataset.r;
      const days = [...document.querySelectorAll('.evDay.active')].map(x => 'SMTWTFS'[+x.dataset.d]);
      document.getElementById('evRepeatText').textContent = r === 'none' ? 'Once' : r === 'weekly' ? 'Weekly on ' + days.join(', ') : r.charAt(0).toUpperCase() + r.slice(1);
    });
  });
  document.querySelectorAll('.evDay').forEach(b => b.addEventListener('click', () => {
    b.classList.toggle('active');
    document.querySelector('#evRepeat .active').click();
  }));

  // ===== Countdown =====
  function tick() {
    const target = document.getElementById('cdTarget').value;
    if (!target) return;
    const ms = new Date(target) - new Date();
    if (ms <= 0) {
      document.getElementById('cdD').textContent = '000';
      document.getElementById('cdH').textContent = '00';
      document.getElementById('cdM').textContent = '00';
      document.getElementById('cdS').textContent = '00';
      document.getElementById('cdLabel').innerHTML = '<span class="text-success fw-bold">Time\'s up!</span>';
      return;
    }
    const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
    document.getElementById('cdD').textContent = String(d).padStart(3, '0');
    document.getElementById('cdH').textContent = String(h).padStart(2, '0');
    document.getElementById('cdM').textContent = String(m).padStart(2, '0');
    document.getElementById('cdS').textContent = String(s).padStart(2, '0');
  }
  document.getElementById('cdTarget').addEventListener('change', tick);
  setInterval(tick, 1000); tick();

  // ===== Timezone Converter =====
  const tzOffsets = { UTC: 0, EST: -5, PST: -8, CET: 1, IST: 5.5, JST: 9, AEST: 10 };
  function convertTZ() {
    const src = document.getElementById('tzSrc').value;
    const fromZone = document.getElementById('tzSrcZone').value;
    if (!src) return;
    const localDate = new Date(src);
    const utcMs = localDate.getTime() - tzOffsets[fromZone] * 3600000;
    const formatIn = zone => {
      const d = new Date(utcMs + tzOffsets[zone] * 3600000);
      return d.toISOString().slice(0, 16).replace('T', ' ');
    };
    document.getElementById('tzEST').textContent = formatIn('EST');
    document.getElementById('tzUTC').textContent = formatIn('UTC');
    document.getElementById('tzCET').textContent = formatIn('CET');
    document.getElementById('tzIST').textContent = formatIn('IST');
    document.getElementById('tzJST').textContent = formatIn('JST');
    document.getElementById('tzAEST').textContent = formatIn('AEST');
  }
  document.getElementById('tzSrc').addEventListener('change', convertTZ);
  document.getElementById('tzSrcZone').addEventListener('change', convertTZ);
  convertTZ();

  // ===== Duration Picker =====
  const durH = document.getElementById('durH'), durM = document.getElementById('durM'), durS = document.getElementById('durS');
  function syncDur() {
    const h = +durH.value || 0, m = +durM.value || 0, s = +durS.value || 0;
    const sec = h * 3600 + m * 60 + s;
    document.getElementById('durTotal').textContent = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    document.getElementById('durSec').textContent = sec.toLocaleString();
    document.getElementById('durDay').textContent = (sec / 86400).toFixed(2);
  }
  [durH, durM, durS].forEach(i => i.addEventListener('input', syncDur));
  document.querySelectorAll('.durQ').forEach(b => b.addEventListener('click', () => {
    const sec = +b.dataset.s;
    durH.value = Math.floor(sec / 3600);
    durM.value = Math.floor((sec % 3600) / 60);
    durS.value = sec % 60;
    syncDur();
  }));
  syncDur();
});

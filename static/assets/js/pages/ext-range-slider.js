/* ext-range-slider.js — auto-extracted from inline <script> blocks of ext-range-slider.html */
document.addEventListener('DOMContentLoaded', () => {
  // 3. Dual-handle price (also synced with number inputs)
  const a = document.getElementById('prA'), b = document.getElementById('prB');
  const ai = document.getElementById('prAi'), bi = document.getElementById('prBi');
  function syncPrice() {
    const lo = Math.min(+a.value, +b.value), hi = Math.max(+a.value, +b.value);
    document.getElementById('prMin').textContent = lo;
    document.getElementById('prMax').textContent = hi;
    if (document.activeElement !== ai) ai.value = lo;
    if (document.activeElement !== bi) bi.value = hi;
  }
  a.addEventListener('input', syncPrice);
  b.addEventListener('input', syncPrice);
  ai.addEventListener('input', () => { a.value = ai.value; syncPrice(); });
  bi.addEventListener('input', () => { b.value = bi.value; syncPrice(); });
  syncPrice();

  // 5. Multi-control panel
  ['rq','rs','ro'].forEach(id => {
    const e = document.getElementById(id);
    e.addEventListener('input', () => document.getElementById(id+'v').textContent = e.value + (id === 'rs' ? 'px' : '%'));
  });

  // 6. Colored progress fill (linear-gradient background tracks the value)
  function paintFill(el, color) {
    const pct = ((+el.value - +el.min) / (+el.max - +el.min)) * 100;
    el.style.background = 'linear-gradient(90deg,' + color + ' 0%,' + color + ' ' + pct + '%,var(--ny-hover) ' + pct + '%,var(--ny-hover) 100%)';
  }
  const fills = [
    ['cf1','#5b3df0'], ['cf2','#14b8a6'], ['cf3','#f59e0b'], ['cf4','#f43f5e']
  ];
  fills.forEach(([id, color]) => {
    const el = document.getElementById(id);
    paintFill(el, color);
    el.addEventListener('input', () => { paintFill(el, color); document.getElementById(id+'v').textContent = el.value; });
  });

  // 7. Following bubble
  const bubR = document.getElementById('bubR'), bub = document.getElementById('bub1');
  function bubMove() {
    const pct = ((+bubR.value - +bubR.min) / (+bubR.max - +bubR.min)) * 100;
    bub.style.left = pct + '%';
    bub.textContent = '$' + Number(bubR.value).toLocaleString();
  }
  bubR.addEventListener('input', bubMove); bubMove();

  // 8. Rating slider
  const rat = document.getElementById('ratR'), ratLabel = document.getElementById('ratLabel');
  const ratWords = ['','Terrible','Poor','OK','Very good','Amazing'];
  rat.addEventListener('input', () => ratLabel.textContent = ratWords[+rat.value]);

  // 9. Temperature
  const tempR = document.getElementById('tempR'), tempV = document.getElementById('tempV');
  tempR.addEventListener('input', () => {
    tempV.textContent = tempR.value + '°C';
    tempV.className = +tempR.value < 5 ? 'text-info' : +tempR.value < 25 ? 'text-warning' : 'text-danger';
  });

  // 10. Volume with mute
  const vol = document.getElementById('volR'), volV = document.getElementById('volV'), muteBtn = document.getElementById('muteBtn'), muteIc = document.getElementById('muteIc');
  let lastVol = 72, muted = false;
  function updateVol() {
    const v = +vol.value;
    volV.textContent = v + '%';
    muteIc.className = v === 0 ? 'mdi mdi-volume-off' : v < 33 ? 'mdi mdi-volume-low' : v < 66 ? 'mdi mdi-volume-medium' : 'mdi mdi-volume-high';
    muted = v === 0;
  }
  vol.addEventListener('input', updateVol);
  muteBtn.addEventListener('click', () => { if (muted) { vol.value = lastVol; } else { lastVol = +vol.value; vol.value = 0; } updateVol(); });
  updateVol();

  // 12. Currency
  const cur = document.getElementById('curR');
  cur.addEventListener('input', () => {
    const usd = +cur.value;
    document.getElementById('curV').textContent = usd.toLocaleString();
    document.getElementById('curEUR').textContent = '€' + Math.round(usd * 0.925).toLocaleString();
    document.getElementById('curGBP').textContent = '£' + Math.round(usd * 0.792).toLocaleString();
    document.getElementById('curJPY').textContent = '¥' + Math.round(usd * 150.4 / 1000) + 'K';
  });

  // 14. Filter (price dual + rating + discount)
  const fpA = document.getElementById('fpA'), fpB = document.getElementById('fpB');
  function syncFP() {
    const lo = Math.min(+fpA.value, +fpB.value), hi = Math.max(+fpA.value, +fpB.value);
    document.getElementById('fpMin').textContent = lo;
    document.getElementById('fpMax').textContent = hi;
  }
  fpA.addEventListener('input', syncFP); fpB.addEventListener('input', syncFP);
  document.getElementById('frR').addEventListener('input', e => document.getElementById('frV').textContent = (+e.target.value).toFixed(1));
  document.getElementById('fdR').addEventListener('input', e => document.getElementById('fdV').textContent = e.target.value);
});

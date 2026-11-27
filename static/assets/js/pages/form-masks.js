/* form-masks.js — auto-extracted from inline <script> blocks of form-masks.html */
document.addEventListener('DOMContentLoaded', () => {
  function mask(id, fn) {
    const el = document.getElementById(id);
    el.addEventListener('input', () => { const p = el.selectionStart; el.value = fn(el.value); el.setSelectionRange(p,p); });
  }
  mask('mPhone', v => {
    const d = v.replace(/\D/g,'').slice(0,10);
    if (d.length < 4) return d;
    if (d.length < 7) return '(' + d.slice(0,3) + ') ' + d.slice(3);
    return '(' + d.slice(0,3) + ') ' + d.slice(3,6) + '-' + d.slice(6);
  });
  mask('mCard', v => v.replace(/\D/g,'').slice(0,16).match(/.{1,4}/g)?.join(' ') || '');
  mask('mDate', v => {
    const d = v.replace(/\D/g,'').slice(0,8);
    if (d.length < 3) return d;
    if (d.length < 5) return d.slice(0,2) + '/' + d.slice(2);
    return d.slice(0,2) + '/' + d.slice(2,4) + '/' + d.slice(4);
  });
  mask('mSsn', v => {
    const d = v.replace(/\D/g,'').slice(0,9);
    if (d.length < 4) return d;
    if (d.length < 6) return d.slice(0,3) + '-' + d.slice(3);
    return d.slice(0,3) + '-' + d.slice(3,5) + '-' + d.slice(5);
  });
  mask('mTime', v => {
    const d = v.replace(/\D/g,'').slice(0,4);
    if (d.length < 3) return d;
    return d.slice(0,2) + ':' + d.slice(2);
  });
  mask('mUsd', v => {
    const d = v.replace(/[^\d.]/g,'');
    const [whole, dec] = d.split('.');
    const wf = Number(whole || 0).toLocaleString();
    return wf + (d.includes('.') ? '.' + (dec || '').slice(0,2) : '');
  });
  mask('mPct', v => v.replace(/[^\d.]/g,'').slice(0,6));
  mask('mIp', v => v.replace(/[^\d.]/g,'').slice(0,15));
  mask('mZip', v => v.replace(/\D/g,'').slice(0,5));
  mask('mPlate', v => v.toUpperCase().replace(/[^A-Z0-9-]/g,''));

  // ===== International Phone =====
  const countries = [
    {c:'US',f:'🇺🇸',code:'+1',n:'United States',len:10,fmt:d=>'('+d.slice(0,3)+') '+d.slice(3,6)+(d.length>6?'-'+d.slice(6,10):'')},
    {c:'GB',f:'🇬🇧',code:'+44',n:'United Kingdom',len:10,fmt:d=>d.slice(0,2)+' '+d.slice(2,6)+(d.length>6?' '+d.slice(6,10):'')},
    {c:'DE',f:'🇩🇪',code:'+49',n:'Germany',len:11,fmt:d=>d.slice(0,3)+' '+d.slice(3,7)+(d.length>7?' '+d.slice(7,11):'')},
    {c:'FR',f:'🇫🇷',code:'+33',n:'France',len:9,fmt:d=>d.match(/.{1,2}/g)?.join(' ')||''},
    {c:'IN',f:'🇮🇳',code:'+91',n:'India',len:10,fmt:d=>d.slice(0,5)+(d.length>5?' '+d.slice(5,10):'')},
    {c:'JP',f:'🇯🇵',code:'+81',n:'Japan',len:10,fmt:d=>d.slice(0,2)+'-'+d.slice(2,6)+(d.length>6?'-'+d.slice(6,10):'')},
    {c:'BR',f:'🇧🇷',code:'+55',n:'Brazil',len:11,fmt:d=>'('+d.slice(0,2)+') '+d.slice(2,7)+(d.length>7?'-'+d.slice(7,11):'')},
    {c:'AU',f:'🇦🇺',code:'+61',n:'Australia',len:9,fmt:d=>d.slice(0,1)+' '+d.slice(1,5)+(d.length>5?' '+d.slice(5,9):'')}
  ];
  let curCountry = countries[0];
  const intlList = document.getElementById('intlCountries');
  countries.forEach(c => {
    const li = document.createElement('li');
    li.innerHTML = '<a class="dropdown-item" href="#">' + c.f + ' ' + c.n + ' <span class="text-muted small ms-1">' + c.code + '</span></a>';
    li.addEventListener('click', e => {
      e.preventDefault(); curCountry = c;
      document.getElementById('intlFlag').textContent = c.f + ' ' + c.code;
      formatIntl();
    });
    intlList.appendChild(li);
  });
  const mIntl = document.getElementById('mIntl');
  function formatIntl() {
    const d = mIntl.value.replace(/\D/g, '').slice(0, curCountry.len);
    mIntl.value = curCountry.fmt(d);
    document.getElementById('mIntlResult').style.display = d ? '' : 'none';
    document.getElementById('mIntlCountry').textContent = curCountry.n;
    document.getElementById('mIntlFull').textContent = curCountry.code + ' ' + curCountry.fmt(d);
    document.getElementById('mIntlE164').textContent = curCountry.code.replace('+', '+') + d;
  }
  mIntl.addEventListener('input', formatIntl);

  // ===== Credit Card with brand =====
  const ccNum = document.getElementById('ccNum');
  function detectBrand(num) {
    const n = num.replace(/\s/g, '');
    if (/^4/.test(n)) return { name: 'Visa', icon: 'mdi-credit-card-check', color: 'primary', groups: [4,4,4,4], maxLen: 16 };
    if (/^(5[1-5]|22[2-9]|2[3-6]|27[01])/.test(n)) return { name: 'Mastercard', icon: 'mdi-credit-card', color: 'warning', groups: [4,4,4,4], maxLen: 16 };
    if (/^3[47]/.test(n)) return { name: 'Amex', icon: 'mdi-credit-card-outline', color: 'info', groups: [4,6,5], maxLen: 15 };
    if (/^6/.test(n)) return { name: 'Discover', icon: 'mdi-credit-card-multiple', color: 'success', groups: [4,4,4,4], maxLen: 16 };
    if (/^3[0689]/.test(n)) return { name: 'Diners', icon: 'mdi-credit-card-outline', color: 'secondary', groups: [4,6,4], maxLen: 14 };
    return { name: '—', icon: 'mdi-credit-card', color: 'muted', groups: [4,4,4,4], maxLen: 16 };
  }
  function luhn(num) {
    const n = num.replace(/\D/g, ''); if (!n) return false;
    let sum = 0, alt = false;
    for (let i = n.length - 1; i >= 0; i--) {
      let d = +n[i]; if (alt) { d *= 2; if (d > 9) d -= 9; }
      sum += d; alt = !alt;
    }
    return sum % 10 === 0;
  }
  ccNum.addEventListener('input', () => {
    const brand = detectBrand(ccNum.value);
    let n = ccNum.value.replace(/\D/g, '').slice(0, brand.maxLen);
    let out = '', pos = 0;
    brand.groups.forEach((g, i) => {
      if (pos >= n.length) return;
      if (i > 0) out += ' ';
      out += n.substring(pos, pos + g); pos += g;
    });
    ccNum.value = out;
    document.getElementById('ccBrand').textContent = brand.name;
    document.getElementById('ccBrandIc').innerHTML = '<i class="mdi ' + brand.icon + ' text-' + brand.color + ' fs-5"></i>';
    const luhnBadge = document.getElementById('ccLuhn');
    if (n.length < brand.maxLen) { luhnBadge.textContent = 'incomplete'; luhnBadge.className = 'badge badge-soft-secondary'; }
    else if (luhn(n)) { luhnBadge.textContent = '✓ valid'; luhnBadge.className = 'badge badge-soft-success'; }
    else { luhnBadge.textContent = '✗ invalid'; luhnBadge.className = 'badge badge-soft-danger'; }
  });
  document.getElementById('ccExp').addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 2) v = v.slice(0,2) + '/' + v.slice(2);
    e.target.value = v;
  });
  document.getElementById('ccCvv').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); });

  // ===== IBAN =====
  const mIban = document.getElementById('mIban');
  const ibanLens = {GB:22,DE:22,FR:27,ES:24,IT:27,NL:18,CH:21,BE:16,PL:28,SE:24,NO:15,DK:18,AT:20,IE:22,PT:25};
  mIban.addEventListener('input', () => {
    let v = mIban.value.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 34);
    mIban.value = v.match(/.{1,4}/g)?.join(' ') || '';
    const code = v.substring(0, 2);
    document.getElementById('ibanCountry').textContent = code + (ibanLens[code] ? ' (expect ' + ibanLens[code] + ' chars)' : '');
    document.getElementById('ibanLen').textContent = v.length;
  });

  // ===== Postal Code =====
  const pcInput = document.getElementById('pcInput');
  const pcCountry = document.getElementById('pcCountry');
  const pcRules = {
    US: { fmt: v => { const d = v.replace(/\D/g, '').slice(0, 9); return d.length > 5 ? d.slice(0,5) + '-' + d.slice(5) : d; }, valid: v => /^\d{5}(-\d{4})?$/.test(v) },
    CA: { fmt: v => { let s = v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); return s.length > 3 ? s.slice(0,3) + ' ' + s.slice(3) : s; }, valid: v => /^[A-Z]\d[A-Z] \d[A-Z]\d$/.test(v) },
    GB: { fmt: v => { let s = v.toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 8); return s; }, valid: v => /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/.test(v) },
    DE: { fmt: v => v.replace(/\D/g, '').slice(0, 5), valid: v => /^\d{5}$/.test(v) },
    BR: { fmt: v => { const d = v.replace(/\D/g, '').slice(0, 8); return d.length > 5 ? d.slice(0,5) + '-' + d.slice(5) : d; }, valid: v => /^\d{5}-\d{3}$/.test(v) },
    IN: { fmt: v => v.replace(/\D/g, '').slice(0, 6), valid: v => /^\d{6}$/.test(v) },
    JP: { fmt: v => { const d = v.replace(/\D/g, '').slice(0, 7); return d.length > 3 ? d.slice(0,3) + '-' + d.slice(3) : d; }, valid: v => /^\d{3}-\d{4}$/.test(v) },
    NL: { fmt: v => { let s = v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); return s.length > 4 ? s.slice(0,4) + ' ' + s.slice(4) : s; }, valid: v => /^\d{4} [A-Z]{2}$/.test(v) }
  };
  function syncPc() {
    const r = pcRules[pcCountry.value];
    pcInput.value = r.fmt(pcInput.value);
    const status = document.getElementById('pcStatus');
    if (!pcInput.value) { status.className = 'badge badge-soft-secondary'; status.textContent = 'empty'; }
    else if (r.valid(pcInput.value)) { status.className = 'badge badge-soft-success'; status.textContent = '✓ valid'; }
    else { status.className = 'badge badge-soft-warning'; status.textContent = 'partial'; }
  }
  pcInput.addEventListener('input', syncPc);
  pcCountry.addEventListener('change', () => { pcInput.value = ''; syncPc(); });

  // ===== Currency =====
  const curAmt = document.getElementById('curAmt');
  const curSel = document.getElementById('curSel');
  function numToWords(n) {
    if (n === 0) return 'zero';
    const a = ['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
    const b = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
    function inner(n) {
      if (n < 20) return a[n];
      if (n < 100) return b[Math.floor(n/10)] + (n%10 ? '-' + a[n%10] : '');
      if (n < 1000) return a[Math.floor(n/100)] + ' hundred' + (n%100 ? ' ' + inner(n%100) : '');
      if (n < 1000000) return inner(Math.floor(n/1000)) + ' thousand' + (n%1000 ? ' ' + inner(n%1000) : '');
      return inner(Math.floor(n/1000000)) + ' million' + (n%1000000 ? ' ' + inner(n%1000000) : '');
    }
    return inner(Math.floor(n));
  }
  function syncCur() {
    const [code, lang, region] = curSel.value.split('-');
    const v = parseFloat(curAmt.value.replace(/[^\d.]/g, '')) || 0;
    document.getElementById('curOut').textContent = new Intl.NumberFormat(lang + '-' + region, { style: 'currency', currency: code }).format(v);
    document.getElementById('curWords').textContent = numToWords(v);
  }
  curAmt.addEventListener('input', syncCur);
  curSel.addEventListener('change', syncCur);
  syncCur();

  // ===== Numeric formats =====
  document.getElementById('mUkPh').addEventListener('input', e => {
    let d = e.target.value.replace(/\D/g, '').slice(0, 12);
    let r = '+44 ';
    if (d.startsWith('44')) d = d.slice(2);
    if (d.length > 0) r += d.slice(0, 2);
    if (d.length > 2) r += ' ' + d.slice(2, 6);
    if (d.length > 6) r += ' ' + d.slice(6, 10);
    e.target.value = r.trim();
  });
  document.getElementById('mVin').addEventListener('input', e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '').slice(0, 17); });
  document.getElementById('mMac').addEventListener('input', e => {
    let h = e.target.value.replace(/[^A-Fa-f0-9]/g, '').toUpperCase().slice(0, 12);
    e.target.value = h.match(/.{1,2}/g)?.join(':') || '';
  });
  const mHex = document.getElementById('mHex');
  mHex.addEventListener('input', () => {
    mHex.value = mHex.value.toUpperCase().replace(/[^A-F0-9]/g, '').slice(0, 6);
    if (mHex.value.length === 6) document.getElementById('hexSwatch').style.background = '#' + mHex.value;
  });

  // ===== Crypto =====
  document.getElementById('mBtc').addEventListener('input', e => {
    const v = e.target.value;
    const info = document.getElementById('btcInfo');
    if (!v) { info.textContent = '—'; info.className = 'small mt-1'; return; }
    if (/^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/.test(v)) { info.textContent = '✓ Legacy BTC address (P2PKH/P2SH)'; info.className = 'small mt-1 text-success'; }
    else if (/^bc1[a-z0-9]{39,59}$/.test(v)) { info.textContent = '✓ Bech32 / SegWit (bc1...)'; info.className = 'small mt-1 text-success'; }
    else { info.textContent = '✗ Invalid format'; info.className = 'small mt-1 text-danger'; }
  });
  document.getElementById('mEth').addEventListener('input', e => {
    let v = e.target.value;
    if (v && !v.startsWith('0x')) v = '0x' + v.replace(/^0x/i, '');
    v = (v.startsWith('0x') ? '0x' : '') + v.replace(/^0x/i, '').replace(/[^a-fA-F0-9]/g, '').slice(0, 40);
    e.target.value = v;
    const info = document.getElementById('ethInfo');
    if (!v || v === '0x') { info.textContent = '—'; info.className = 'small mt-1'; }
    else if (/^0x[a-fA-F0-9]{40}$/.test(v)) { info.textContent = '✓ Valid ETH address'; info.className = 'small mt-1 text-success'; }
    else { info.textContent = (v.length - 2) + '/40 hex chars'; info.className = 'small mt-1 text-warning'; }
  });
  document.getElementById('mUuid').addEventListener('input', e => {
    let v = e.target.value.toLowerCase().replace(/[^a-f0-9]/g, '').slice(0, 32);
    let out = '';
    [8, 12, 16, 20, 32].forEach((to, i) => {
      const from = [0, 8, 12, 16, 20][i];
      if (v.length > from) { if (i > 0) out += '-'; out += v.substring(from, to); }
    });
    e.target.value = out;
    const info = document.getElementById('uuidInfo');
    if (!v) { info.textContent = '—'; info.className = 'small mt-1'; }
    else if (v.length === 32) { info.textContent = '✓ Complete (' + v.length + '/32)'; info.className = 'small mt-1 text-success'; }
    else { info.textContent = v.length + '/32 hex chars'; info.className = 'small mt-1 text-warning'; }
  });

  // ===== OTP =====
  const otps = [...document.querySelectorAll('.otp')];
  otps.forEach((inp, i) => {
    inp.addEventListener('input', () => {
      inp.value = inp.value.replace(/\D/g, '').slice(0, 1);
      if (inp.value && i < otps.length - 1) otps[i + 1].focus();
      updateOtp();
    });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !inp.value && i > 0) otps[i - 1].focus();
    });
    inp.addEventListener('paste', e => {
      e.preventDefault();
      const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, otps.length);
      d.split('').forEach((c, j) => { if (i + j < otps.length) otps[i + j].value = c; });
      updateOtp();
      otps[Math.min(i + d.length, otps.length - 1)].focus();
    });
  });
  function updateOtp() {
    const v = otps.map(o => o.value || '_').join('');
    document.getElementById('otpVal').textContent = v;
  }
  document.getElementById('mLicense').addEventListener('input', e => {
    let v = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
    e.target.value = v.match(/.{1,4}/g)?.join('-') || '';
  });
});

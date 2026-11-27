/* tables-basic.js — auto-extracted from inline <script> blocks of tables-basic.html */
document.addEventListener('DOMContentLoaded', () => {
  // ===== Bulk select =====
  const bulkAll = document.getElementById('bulkAll'), bulkActions = document.getElementById('bulkActions'), bulkCount = document.getElementById('bulkCount');
  const rowChks = () => document.querySelectorAll('#bulkTable .row-chk');
  function updateBulk() {
    const checked = [...rowChks()].filter(c => c.checked);
    bulkCount.textContent = checked.length;
    bulkActions.style.display = checked.length ? 'flex' : 'none';
    bulkAll.checked = checked.length === rowChks().length && checked.length > 0;
    bulkAll.indeterminate = checked.length > 0 && checked.length < rowChks().length;
    rowChks().forEach(c => c.closest('tr').classList.toggle('table-active', c.checked));
  }
  bulkAll.addEventListener('change', () => { rowChks().forEach(c => c.checked = bulkAll.checked); updateBulk(); });
  rowChks().forEach(c => c.addEventListener('change', updateBulk));
  document.getElementById('bulkDelete').addEventListener('click', () => {
    if (confirm('Delete ' + bulkCount.textContent + ' rows?')) {
      [...rowChks()].filter(c => c.checked).forEach(c => c.closest('tr').remove());
      updateBulk();
    }
  });

  // ===== Sortable =====
  const sortTable = document.getElementById('sortTable');
  sortTable.querySelectorAll('.sortable').forEach((th, idx) => {
    th.addEventListener('click', () => {
      const dir = th.classList.contains('asc') ? 'desc' : 'asc';
      sortTable.querySelectorAll('.sortable').forEach(t => t.classList.remove('asc', 'desc'));
      th.classList.add(dir);
      const type = th.dataset.type;
      const tbody = sortTable.querySelector('tbody');
      const rows = [...tbody.querySelectorAll('tr')];
      rows.sort((a, b) => {
        const av = a.children[idx].textContent.trim();
        const bv = b.children[idx].textContent.trim();
        const cmp = type === 'num' ? parseFloat(av.replace(/[^\d.-]/g, '')) - parseFloat(bv.replace(/[^\d.-]/g, '')) : av.localeCompare(bv);
        return dir === 'asc' ? cmp : -cmp;
      });
      rows.forEach(r => tbody.appendChild(r));
    });
  });

  // ===== Expandable =====
  document.querySelectorAll('.exp-row').forEach(row => {
    row.addEventListener('click', () => {
      const target = document.getElementById(row.dataset.target);
      target.classList.toggle('d-none');
      row.classList.toggle('expanded');
    });
  });

  // ===== Filter table =====
  const fltSearch = document.getElementById('fltSearch'), fltDept = document.getElementById('fltDept');
  function filterTable() {
    const q = fltSearch.value.toLowerCase();
    const dept = fltDept.value;
    let visible = 0;
    document.querySelectorAll('#fltTable tbody tr').forEach(row => {
      const text = row.textContent.toLowerCase();
      const rowDept = row.children[1].textContent.trim();
      const show = text.includes(q) && (!dept || rowDept === dept);
      row.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    document.getElementById('fltCount').textContent = visible;
  }
  fltSearch.addEventListener('input', filterTable);
  fltDept.addEventListener('change', filterTable);

  // ===== Fixed header (large dataset) =====
  const servers = [
    ['srv-eu-01','EU-West','Healthy',23],['srv-eu-02','EU-West','Healthy',45],['srv-eu-03','EU-West','Warning',78],
    ['srv-us-01','US-East','Healthy',34],['srv-us-02','US-East','Healthy',56],['srv-us-03','US-East','Critical',92],
    ['srv-us-04','US-West','Healthy',12],['srv-us-05','US-West','Healthy',28],['srv-us-06','US-West','Warning',73],
    ['srv-ap-01','Asia-Pac','Healthy',41],['srv-ap-02','Asia-Pac','Healthy',38],['srv-ap-03','Asia-Pac','Healthy',52],
    ['srv-sa-01','SA-East','Warning',81],['srv-sa-02','SA-East','Healthy',29],
    ['srv-au-01','AU-Sydney','Healthy',44],['srv-au-02','AU-Sydney','Critical',95],
    ['srv-af-01','Africa','Healthy',31],['srv-af-02','Africa','Healthy',26]
  ];
  const statusBadge = s => s === 'Healthy' ? 'success' : s === 'Warning' ? 'warning' : 'danger';
  document.getElementById('fixedBody').innerHTML = servers.map(s =>
    '<tr><td class="font-mono small">' + s[0] + '</td><td>' + s[1] + '</td><td><span class="badge badge-soft-' + statusBadge(s[2]) + '">' + s[2] + '</span></td><td class="text-end fw-bold">' + s[3] + '%</td></tr>'
  ).join('');

  // ===== Pagination =====
  const txns = [];
  for (let i = 1; i <= 42; i++) {
    txns.push({
      id: 'TX-' + String(10000 + i),
      desc: ['Payment received','Refund issued','Subscription renewal','One-time purchase','Withdrawal','Transfer'][i % 6],
      date: '2026-06-' + String((i % 25) + 1).padStart(2, '0'),
      method: ['Visa','Mastercard','PayPal','Apple Pay','Bank'][i % 5],
      status: ['Completed','Pending','Failed'][i % 3],
      amount: 50 + (i * 37) % 950
    });
  }
  let pgCurrent = 1, pgSize = 5;
  function renderPg() {
    const start = (pgCurrent - 1) * pgSize;
    const slice = txns.slice(start, start + pgSize);
    document.getElementById('pgBody').innerHTML = slice.map((t, i) => {
      const sCls = t.status === 'Completed' ? 'success' : t.status === 'Pending' ? 'warning' : 'danger';
      return '<tr><td class="font-mono small">#' + (start + i + 1) + '</td><td><strong>' + t.id + '</strong><div class="small text-muted">' + t.desc + '</div></td><td>' + t.date + '</td><td><i class="mdi mdi-credit-card text-muted me-1"></i>' + t.method + '</td><td><span class="badge badge-soft-' + sCls + '">' + t.status + '</span></td><td class="text-end fw-bold">$' + t.amount + '</td></tr>';
    }).join('');
    document.getElementById('pgStart').textContent = start + 1;
    document.getElementById('pgEnd').textContent = Math.min(start + pgSize, txns.length);
    document.getElementById('pgTotal').textContent = txns.length;
    const pages = Math.ceil(txns.length / pgSize);
    let html = '<li class="page-item' + (pgCurrent === 1 ? ' disabled' : '') + '"><a class="page-link" href="#" data-pg="' + (pgCurrent - 1) + '"><i class="mdi mdi-chevron-left"></i></a></li>';
    for (let p = 1; p <= pages; p++) {
      if (p === 1 || p === pages || Math.abs(p - pgCurrent) <= 1) html += '<li class="page-item' + (p === pgCurrent ? ' active' : '') + '"><a class="page-link" href="#" data-pg="' + p + '">' + p + '</a></li>';
      else if (Math.abs(p - pgCurrent) === 2) html += '<li class="page-item disabled"><span class="page-link">…</span></li>';
    }
    html += '<li class="page-item' + (pgCurrent === pages ? ' disabled' : '') + '"><a class="page-link" href="#" data-pg="' + (pgCurrent + 1) + '"><i class="mdi mdi-chevron-right"></i></a></li>';
    document.getElementById('pgPages').innerHTML = html;
    document.getElementById('pgPages').querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const p = parseInt(a.dataset.pg);
      if (p >= 1 && p <= pages) { pgCurrent = p; renderPg(); }
    }));
  }
  document.getElementById('pgSize').addEventListener('change', e => { pgSize = +e.target.value; pgCurrent = 1; renderPg(); });
  renderPg();

  // ===== Heatmap =====
  const products = ['Headphones','Smart Watch','Keyboard','Webcam','Mouse','USB Hub'];
  const hmBody = document.getElementById('hmBody');
  products.forEach((p, pi) => {
    let html = '<tr><td class="text-start fw-semibold">' + p + '</td>';
    for (let m = 0; m < 12; m++) {
      const v = Math.floor(20 + (Math.sin(pi * 3 + m) * 0.5 + 0.5) * 80);
      const alpha = v / 100;
      const color = v > 70 ? '#22c55e' : v > 40 ? '#f59e0b' : '#f43f5e';
      html += '<td class="hm-cell" style="background:rgba(' + (v > 70 ? '34,197,94' : v > 40 ? '245,158,11' : '244,63,94') + ',' + alpha + ');color:' + (alpha > 0.6 ? '#fff' : 'var(--bs-body-color)') + '">' + v + '</td>';
    }
    html += '</tr>';
    hmBody.innerHTML += html;
  });
});

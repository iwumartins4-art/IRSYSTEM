/* tables-datatable.js — auto-extracted from inline <script> blocks of tables-datatable.html */
document.addEventListener('DOMContentLoaded', () => {
  const customers = ['Sarah Connor','Mike Ross','Harvey Specter','Jenny Wilson','Robert Wade','Linda Brooks','Olivia King','Tom Nash','Patricia Grey','David Allen','Karen Liu','Alex Morgan'];
  const statuses = [['Delivered','success'],['Pending','warning'],['Shipped','info'],['Cancelled','danger']];
  const data = Array.from({length: 64}, (_, i) => {
    const c = customers[i % customers.length];
    const s = statuses[i % statuses.length];
    const day = (i % 28) + 1;
    return {
      id: 'NYV-' + (2870 - i),
      customer: c,
      cust_avatar: (i % 12) + 1,
      amount: 50 + Math.floor(Math.random() * 1500),
      status: s[0],
      statusColor: s[1],
      date: '2026-03-' + String(day).padStart(2,'0'),
      dateLabel: 'Mar ' + day
    };
  });

  let filtered = [...data], sortKey = '', sortDir = 1, page = 1, pageSize = 10;
  const body = document.getElementById('dtBody'), info = document.getElementById('dtInfo'), pager = document.getElementById('dtPager');

  function render() {
    const start = (page - 1) * pageSize;
    const slice = filtered.slice(start, start + pageSize);
    body.innerHTML = slice.map(r => '<tr><td><input type="checkbox" class="form-check-input"></td><td><strong class="text-primary">#' + r.id + '</strong></td><td><div class="d-flex align-items-center gap-2"><img src="assets/images/avatars/avatar-' + String(((r.cust_avatar - 1) % 12) + 1).padStart(2,"0") + '.jpg" class="avatar-sm">' + r.customer + '</div></td><td class="fw-bold">$' + r.amount.toLocaleString() + '.00</td><td><span class="badge badge-soft-' + r.statusColor + '">' + r.status + '</span></td><td class="small text-muted">' + r.dateLabel + ', 2026</td><td><button class="btn btn-icon btn-sm btn-soft-secondary"><i class="mdi mdi-dots-vertical"></i></button></td></tr>').join('') || '<tr><td colspan="7" class="text-center text-muted py-5">No matching orders</td></tr>';

    info.textContent = filtered.length === 0 ? 'No results' : ('Showing ' + (start + 1) + '–' + Math.min(start + pageSize, filtered.length) + ' of ' + filtered.length + ' orders');

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (page > totalPages) page = totalPages;
    let p = '<li class="page-item ' + (page === 1 ? 'disabled' : '') + '"><a class="page-link pg" data-p="' + (page - 1) + '" href="#">←</a></li>';
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) p += '<li class="page-item ' + (i === page ? 'active' : '') + '"><a class="page-link pg" data-p="' + i + '" href="#">' + i + '</a></li>';
      else if (i === page - 2 || i === page + 2) p += '<li class="page-item disabled"><span class="page-link">…</span></li>';
    }
    p += '<li class="page-item ' + (page === totalPages ? 'disabled' : '') + '"><a class="page-link pg" data-p="' + (page + 1) + '" href="#">→</a></li>';
    pager.innerHTML = p;
    pager.querySelectorAll('.pg').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const n = parseInt(a.dataset.p); if (n >= 1 && n <= totalPages) { page = n; render(); } }));
  }

  function applyFilter() {
    const q = (document.getElementById('dtSearch').value || '').toLowerCase().trim();
    filtered = data.filter(r => !q || r.id.toLowerCase().includes(q) || r.customer.toLowerCase().includes(q) || r.status.toLowerCase().includes(q));
    if (sortKey) filtered.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; return (av > bv ? 1 : av < bv ? -1 : 0) * sortDir; });
    page = 1; render();
  }

  document.getElementById('dtSearch').addEventListener('input', applyFilter);
  document.getElementById('dtSize').addEventListener('change', e => { pageSize = parseInt(e.target.value); render(); });
  document.querySelectorAll('.dtSort').forEach(h => h.addEventListener('click', () => {
    const k = h.dataset.key;
    sortDir = sortKey === k ? -sortDir : 1;
    sortKey = k;
    document.querySelectorAll('.dtSort i').forEach(i => i.className = 'mdi mdi-unfold-more-horizontal text-muted ms-1');
    h.querySelector('i').className = 'mdi mdi-arrow-' + (sortDir === 1 ? 'up' : 'down') + ' text-primary ms-1';
    applyFilter();
  }));
  document.getElementById('dtAll').addEventListener('change', e => body.querySelectorAll('input[type=checkbox]').forEach(c => c.checked = e.target.checked));
  applyFilter();
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  // ===== Advanced Filters =====
  const af = [];
  const firstNames = ['Alex','Sarah','Mike','Harvey','Jenny','Robert','Linda','Olivia','Tom','Patricia','David','Karen','Rachel','Donna','Louis','Katrina','Jessica'];
  const lastNames = ['Morgan','Connor','Ross','Specter','Wilson','Wade','Brooks','King','Nash','Grey','Allen','Liu','Zane','Paulsen','Litt','Bennett','Pearson'];
  const plans = ['Free','Pro','Enterprise'], stats = ['Active','Trial','Cancelled','Past Due'], countries = ['USA','UK','Germany','France','Japan','India'];
  for (let i = 0; i < 28; i++) {
    af.push({
      name: firstNames[i % firstNames.length] + ' ' + lastNames[(i * 3) % lastNames.length],
      email: firstNames[i % firstNames.length].toLowerCase() + '@nyvora.io',
      plan: plans[i % 3],
      mrr: [0, 89, 499][i % 3],
      status: stats[i % 4],
      country: countries[i % 6],
      joined: '2026-0' + ((i % 6) + 1) + '-' + String((i % 28) + 1).padStart(2, '0')
    });
  }
  function renderAf() {
    const q = document.getElementById('afSearch').value.toLowerCase();
    const st = document.getElementById('afStatus').value;
    const pl = document.getElementById('afPlan').value;
    const mr = +document.getElementById('afMrr').value || 0;
    const co = document.getElementById('afCountry').value;
    const filtered = af.filter(r => {
      return (!q || r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q))
        && (!st || r.status === st) && (!pl || r.plan === pl)
        && r.mrr >= mr && (!co || r.country === co);
    });
    document.getElementById('afCount').textContent = filtered.length;
    document.getElementById('afMrrTotal').textContent = '$' + filtered.reduce((s, r) => s + r.mrr, 0).toLocaleString();
    document.getElementById('afBody').innerHTML = filtered.map(r => {
      const stCls = r.status === 'Active' ? 'success' : r.status === 'Trial' ? 'warning' : r.status === 'Cancelled' ? 'danger' : 'secondary';
      return '<tr><td><strong>' + r.name + '</strong><div class="small text-muted">' + r.email + '</div></td><td><span class="badge badge-soft-primary">' + r.plan + '</span></td><td class="fw-bold">$' + r.mrr + '</td><td><span class="badge badge-soft-' + stCls + '">' + r.status + '</span></td><td>' + r.country + '</td><td class="small text-muted">' + r.joined + '</td><td class="text-end"><button class="btn btn-icon btn-sm btn-soft-secondary"><i class="mdi mdi-pencil"></i></button></td></tr>';
    }).join('') || '<tr><td colspan="7" class="text-center text-muted py-4">No results match filters</td></tr>';
    // chips
    const chips = [];
    if (q) chips.push(['Search: ' + q, () => document.getElementById('afSearch').value = '']);
    if (st) chips.push(['Status: ' + st, () => document.getElementById('afStatus').value = '']);
    if (pl) chips.push(['Plan: ' + pl, () => document.getElementById('afPlan').value = '']);
    if (mr > 0) chips.push(['MRR ≥ $' + mr, () => document.getElementById('afMrr').value = 0]);
    if (co) chips.push(['Country: ' + co, () => document.getElementById('afCountry').value = '']);
    const chipBox = document.getElementById('afChips');
    chipBox.innerHTML = '';
    chips.forEach(([t, fn]) => {
      const b = document.createElement('span');
      b.className = 'badge badge-soft-primary d-inline-flex align-items-center gap-1';
      b.innerHTML = t + ' <i class="mdi mdi-close ny-cursor-pointer"></i>';
      b.querySelector('i').addEventListener('click', () => { fn(); renderAf(); });
      chipBox.appendChild(b);
    });
  }
  ['afSearch','afStatus','afPlan','afMrr','afCountry'].forEach(id => document.getElementById(id).addEventListener('input', renderAf));
  document.getElementById('afApply').addEventListener('click', renderAf);
  document.getElementById('afReset').addEventListener('click', () => {
    ['afSearch','afStatus','afPlan','afCountry'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('afMrr').value = 0; renderAf();
  });
  document.getElementById('afExport').addEventListener('click', () => {
    const rows = [['Name','Email','Plan','MRR','Status','Country','Joined']];
    af.forEach(r => rows.push([r.name, r.email, r.plan, r.mrr, r.status, r.country, r.joined]));
    const csv = rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'customers.csv'; a.click();
  });
  renderAf();

  // ===== Column toggle =====
  document.querySelectorAll('.col-toggle').forEach(t => {
    t.addEventListener('change', () => {
      document.querySelectorAll('#colTable [data-c="' + t.dataset.col + '"]').forEach(el => el.classList.toggle('col-hidden', !t.checked));
    });
  });

  // ===== Group by =====
  const emp = [
    {name:'Alex Morgan',dept:'Design',role:'Senior',loc:'SF',salary:128},
    {name:'Linda Brooks',dept:'Design',role:'UX',loc:'SF',salary:108},
    {name:'Donna Paulsen',dept:'Design',role:'Lead',loc:'NY',salary:145},
    {name:'Sarah Connor',dept:'Engineering',role:'Lead',loc:'NY',salary:165},
    {name:'Robert Wade',dept:'Engineering',role:'DevOps',loc:'Remote',salary:125},
    {name:'Louis Litt',dept:'Engineering',role:'Senior',loc:'NY',salary:140},
    {name:'Mike Ross',dept:'Sales',role:'AE',loc:'Chicago',salary:98},
    {name:'Rachel Zane',dept:'Sales',role:'Manager',loc:'Boston',salary:135},
    {name:'Harvey Specter',dept:'Leadership',role:'Owner',loc:'NY',salary:245}
  ];
  function renderGrp() {
    const k = document.getElementById('grpKey').value;
    const groups = {};
    emp.forEach(e => { const key = e[k.substring(0, 4)]; (groups[key] = groups[key] || []).push(e); });
    let html = '';
    Object.entries(groups).forEach(([g, items]) => {
      const total = items.reduce((s, i) => s + i.salary, 0);
      html += '<tr class="grp-header"><td colspan="2"><i class="mdi mdi-chevron-down"></i> ' + g + ' <span class="badge badge-soft-secondary ms-1">' + items.length + '</span> · Total: $' + total + 'k</td></tr>';
      items.forEach(i => html += '<tr><td class="ps-4">' + i.name + '</td><td class="text-end fw-bold">$' + i.salary + 'k</td></tr>');
    });
    document.getElementById('grpBody').innerHTML = html;
  }
  document.getElementById('grpKey').addEventListener('change', renderGrp); renderGrp();

  // ===== Tag filter =====
  const tasks = [
    {id:'T-101',title:'Login redirect loop',tags:['bug','urgent'],assignee:'Alex'},
    {id:'T-102',title:'Add dark mode',tags:['feature'],assignee:'Sarah'},
    {id:'T-103',title:'Update API docs',tags:['docs'],assignee:'Mike'},
    {id:'T-104',title:'Cache invalidation',tags:['perf','bug'],assignee:'Sarah'},
    {id:'T-105',title:'OAuth provider list',tags:['feature','docs'],assignee:'Robert'},
    {id:'T-106',title:'Memory leak in worker',tags:['bug','perf','urgent'],assignee:'Linda'},
    {id:'T-107',title:'Onboarding emails',tags:['feature'],assignee:'Jenny'},
    {id:'T-108',title:'Mobile nav broken',tags:['bug'],assignee:'Alex'},
    {id:'T-109',title:'Image lazy loading',tags:['perf'],assignee:'Mike'},
    {id:'T-110',title:'Refactor auth module',tags:['perf','urgent'],assignee:'Robert'},
    {id:'T-111',title:'Add changelog page',tags:['docs'],assignee:'Linda'},
    {id:'T-112',title:'Sentry integration',tags:['feature'],assignee:'Jenny'}
  ];
  function renderTf(filter = 'all') {
    const f = tasks.filter(t => filter === 'all' || t.tags.includes(filter));
    const tagIcons = { bug: '🐛', feature: '✨', docs: '📚', perf: '⚡', urgent: '🔥' };
    document.getElementById('tfBody').innerHTML = f.map(t => '<tr><td class="font-mono small">' + t.id + '</td><td>' + t.title + '</td><td>' + t.tags.map(tg => '<span class="badge badge-soft-secondary me-1">' + tagIcons[tg] + ' ' + tg + '</span>').join('') + '</td><td>' + t.assignee + '</td></tr>').join('') || '<tr><td colspan="4" class="text-center text-muted py-3">No tasks</td></tr>';
  }
  document.querySelectorAll('.tf-tag').forEach(t => t.addEventListener('click', () => {
    document.querySelectorAll('.tf-tag').forEach(x => { x.classList.remove('active', 'btn-soft-primary'); x.classList.add('btn-soft-secondary'); });
    t.classList.add('active', 'btn-soft-primary'); t.classList.remove('btn-soft-secondary');
    renderTf(t.dataset.tag);
  }));
  renderTf();

  // ===== CSV =====
  let csvData = [
    ['Alex Morgan', 'alex@nyvora.io', 92],
    ['Sarah Connor', 'sarah@nyvora.io', 88],
    ['Mike Ross', 'mike@nyvora.io', 75]
  ];
  function renderCsv() {
    document.getElementById('csvBody').innerHTML = csvData.map((r, i) =>
      '<tr>' + r.map((c, j) => '<td contenteditable="true" data-r="' + i + '" data-c="' + j + '">' + c + '</td>').join('') + '<td><button class="btn btn-sm btn-icon btn-soft-danger csv-rm" data-i="' + i + '"><i class="mdi mdi-close"></i></button></td></tr>'
    ).join('');
    document.getElementById('csvRows').textContent = csvData.length;
    document.querySelectorAll('#csvBody [contenteditable]').forEach(td => td.addEventListener('input', () => {
      csvData[+td.dataset.r][+td.dataset.c] = td.dataset.c === '2' ? +td.textContent || 0 : td.textContent;
    }));
    document.querySelectorAll('.csv-rm').forEach(b => b.addEventListener('click', () => { csvData.splice(+b.dataset.i, 1); renderCsv(); }));
  }
  document.getElementById('csvLoad').addEventListener('click', () => {
    const f = document.getElementById('csvFile').files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = e => {
      csvData = e.target.result.trim().split('\n').slice(1).map(line => {
        const m = line.match(/(".*?"|[^,]+)/g) || [];
        return [m[0]?.replace(/^"|"$/g, '') || '', m[1]?.replace(/^"|"$/g, '') || '', +m[2] || 0];
      });
      renderCsv();
    };
    r.readAsText(f);
  });
  document.getElementById('csvDl').addEventListener('click', () => {
    const csv = 'Name,Email,Score\n' + csvData.map(r => r.map(c => '"' + c + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'export.csv'; a.click();
  });
  renderCsv();

  // ===== Drawer =====
  const drwOrders = [
    {id:'NYV-2901',customer:'Alex Morgan',items:3,status:'Shipped',total:289,details:'Tracking: 1Z999AA10123456784 · Carrier: FedEx · Est. delivery: Jun 28'},
    {id:'NYV-2902',customer:'Sarah Connor',items:1,status:'Delivered',total:549,details:'Delivered Jun 23 at 11:42 AM · Signed by S. Connor'},
    {id:'NYV-2903',customer:'Mike Ross',items:5,status:'Processing',total:412,details:'Payment authorized · Warehouse pick scheduled'},
    {id:'NYV-2904',customer:'Harvey Specter',items:2,status:'Pending',total:189,details:'Awaiting payment confirmation · Invoice sent'}
  ];
  document.getElementById('drwBody').innerHTML = drwOrders.map(o => {
    const sCls = o.status === 'Delivered' ? 'success' : o.status === 'Shipped' ? 'info' : o.status === 'Processing' ? 'primary' : 'warning';
    return '<tr><td><i class="mdi mdi-arrow-right text-muted drw-open" data-id="' + o.id + '" class="ny-cursor-pointer"></i></td><td><strong class="text-primary">#' + o.id + '</strong></td><td>' + o.customer + '</td><td>' + o.items + '</td><td><span class="badge badge-soft-' + sCls + '">' + o.status + '</span></td><td class="text-end fw-bold">$' + o.total + '</td><td><button class="btn btn-sm btn-soft-primary drw-open" data-id="' + o.id + '">View</button></td></tr>';
  }).join('');
  document.querySelectorAll('.drw-open').forEach(b => b.addEventListener('click', () => {
    const o = drwOrders.find(x => x.id === b.dataset.id);
    document.getElementById('drwTitle').textContent = '#' + o.id + ' · ' + o.customer;
    document.getElementById('drwContent').innerHTML = '<div class="mb-3"><span class="badge badge-soft-primary">' + o.status + '</span></div>' +
      '<div class="d-flex justify-content-between py-2 border-bottom"><span class="text-muted">Customer</span><strong>' + o.customer + '</strong></div>' +
      '<div class="d-flex justify-content-between py-2 border-bottom"><span class="text-muted">Items</span><strong>' + o.items + '</strong></div>' +
      '<div class="d-flex justify-content-between py-2 border-bottom"><span class="text-muted">Total</span><strong class="text-primary">$' + o.total + '</strong></div>' +
      '<div class="mt-3 p-3 rounded bg-light-soft small">' + o.details + '</div>' +
      '<div class="d-flex gap-2 mt-3"><button class="btn btn-primary btn-sm flex-grow-1"><i class="mdi mdi-printer me-1"></i>Print Invoice</button><button class="btn btn-soft-danger btn-sm"><i class="mdi mdi-close"></i></button></div>';
    new bootstrap.Offcanvas(document.getElementById('drwPanel')).show();
  }));
});

/* tables-editable.js — auto-extracted from inline <script> blocks of tables-editable.html */
document.addEventListener('DOMContentLoaded', () => {
  const data = [
    {name:'Alex Morgan', email:'alex@nyvora.io', dept:'Design', salary:120000, active:true},
    {name:'Sarah Connor', email:'sarah@nyvora.io', dept:'Engineering', salary:180000, active:true},
    {name:'Mike Ross', email:'mike@nyvora.io', dept:'Legal', salary:95000, active:true},
    {name:'Harvey Specter', email:'harvey@nyvora.io', dept:'Leadership', salary:250000, active:true},
    {name:'Jenny Wilson', email:'jenny@nyvora.io', dept:'Product', salary:140000, active:false},
    {name:'Robert Wade', email:'robert@nyvora.io', dept:'Sales', salary:110000, active:true}
  ];
  let history = [];
  const body = document.getElementById('edBody'), count = document.getElementById('edCount'), undo = document.getElementById('edUndo');
  const depts = ['Design','Engineering','Legal','Leadership','Product','Sales','Marketing'];

  function saveHistory() { history.push(JSON.parse(JSON.stringify(data))); if (history.length > 20) history.shift(); undo.disabled = false; }
  function render() {
    body.innerHTML = data.map((r, i) => '<tr><td><input class="form-control form-control-sm border-0 bg-transparent edC" data-i="' + i + '" data-k="name" value="' + r.name + '"></td><td><input class="form-control form-control-sm border-0 bg-transparent edC" data-i="' + i + '" data-k="email" type="email" value="' + r.email + '"></td><td><select class="form-select form-select-sm border-0 bg-transparent edC" data-i="' + i + '" data-k="dept">' + depts.map(d => '<option ' + (d === r.dept ? 'selected' : '') + '>' + d + '</option>').join('') + '</select></td><td><input class="form-control form-control-sm border-0 bg-transparent edC" data-i="' + i + '" data-k="salary" type="number" value="' + r.salary + '"></td><td><div class="form-check form-switch m-0"><input class="form-check-input edC" type="checkbox" data-i="' + i + '" data-k="active" ' + (r.active ? 'checked' : '') + '></div></td><td><button class="btn btn-icon btn-sm btn-soft-danger edDel" data-i="' + i + '"><i class="mdi mdi-close"></i></button></td></tr>').join('') || '<tr><td colspan="6" class="text-center text-muted py-4">No employees. Click "Add row" to start.</td></tr>';
    count.textContent = data.length;
    body.querySelectorAll('.edC').forEach(el => el.addEventListener('change', () => {
      saveHistory();
      const i = parseInt(el.dataset.i), k = el.dataset.k;
      data[i][k] = el.type === 'checkbox' ? el.checked : el.type === 'number' ? parseInt(el.value) : el.value;
    }));
    body.querySelectorAll('.edDel').forEach(b => b.addEventListener('click', () => { saveHistory(); data.splice(parseInt(b.dataset.i), 1); render(); }));
  }
  document.getElementById('edAdd').addEventListener('click', () => { saveHistory(); data.push({name:'New Person',email:'',dept:'Design',salary:80000,active:true}); render(); });
  undo.addEventListener('click', () => { if (history.length) { const prev = history.pop(); data.length = 0; prev.forEach(r => data.push(r)); render(); undo.disabled = history.length === 0; } });
  render();
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  // ===== Click-to-Edit =====
  const cats = ['Electronics','Apparel','Home','Books','Sports','Beauty'];
  const ceData = [
    { sku: 'NV-001', name: 'Wireless Headphones', cat: 'Electronics', price: 149, stock: 128, active: true },
    { sku: 'NV-002', name: 'Smart Watch Pro', cat: 'Electronics', price: 289, stock: 42, active: true },
    { sku: 'NV-003', name: 'Cotton T-Shirt', cat: 'Apparel', price: 29, stock: 580, active: true },
    { sku: 'NV-004', name: 'Coffee Mug Set', cat: 'Home', price: 35, stock: 0, active: false },
    { sku: 'NV-005', name: 'Yoga Mat Pro', cat: 'Sports', price: 59, stock: 84, active: true }
  ];
  function showSaved() {
    const b = document.getElementById('ceSaved');
    b.style.display = '';
    setTimeout(() => b.style.display = 'none', 1500);
  }
  function renderCe() {
    document.getElementById('ceBody').innerHTML = ceData.map((r, i) => {
      const stockCls = r.stock === 0 ? 'danger' : r.stock < 50 ? 'warning' : 'success';
      return '<tr>' +
        '<td><span class="font-mono small fw-bold">' + r.sku + '</span></td>' +
        '<td><div class="ce-cell" data-i="' + i + '" data-k="name" data-t="text">' + r.name + '</div></td>' +
        '<td><div class="ce-cell" data-i="' + i + '" data-k="cat" data-t="select"><span class="badge badge-soft-secondary">' + r.cat + '</span></div></td>' +
        '<td class="text-end"><div class="ce-cell" data-i="' + i + '" data-k="price" data-t="number">$' + r.price + '</div></td>' +
        '<td class="text-end"><div class="ce-cell" data-i="' + i + '" data-k="stock" data-t="number"><span class="badge badge-soft-' + stockCls + '">' + r.stock + '</span></div></td>' +
        '<td><div class="form-check form-switch m-0"><input class="form-check-input ce-active" type="checkbox" data-i="' + i + '" ' + (r.active ? 'checked' : '') + '></div></td>' +
        '<td class="text-end"><button class="btn btn-icon btn-sm btn-soft-danger ce-rm" data-i="' + i + '"><i class="mdi mdi-delete"></i></button></td>' +
      '</tr>';
    }).join('');
    document.querySelectorAll('.ce-cell').forEach(c => c.addEventListener('dblclick', () => startEdit(c)));
    document.querySelectorAll('.ce-active').forEach(c => c.addEventListener('change', () => { ceData[+c.dataset.i].active = c.checked; showSaved(); }));
    document.querySelectorAll('.ce-rm').forEach(b => b.addEventListener('click', () => { ceData.splice(+b.dataset.i, 1); renderCe(); }));
  }
  function startEdit(c) {
    const i = +c.dataset.i, k = c.dataset.k, t = c.dataset.t;
    const val = ceData[i][k];
    c.classList.add('editing');
    let input;
    if (t === 'select') {
      input = document.createElement('select');
      cats.forEach(o => { const op = document.createElement('option'); op.textContent = o; if (o === val) op.selected = true; input.appendChild(op); });
    } else {
      input = document.createElement('input');
      input.type = t; input.value = val;
    }
    c.innerHTML = ''; c.appendChild(input); input.focus(); if (input.select) input.select();
    function commit() {
      let v = t === 'number' ? +input.value : input.value;
      if (t === 'number' && (isNaN(v) || v < 0)) { input.classList.add('invalid'); return; }
      ceData[i][k] = v;
      c.classList.remove('editing');
      renderCe();
      showSaved();
    }
    function cancel() { c.classList.remove('editing'); renderCe(); }
    input.addEventListener('blur', commit);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); commit(); }
      if (e.key === 'Escape') cancel();
    });
  }
  document.getElementById('ceAdd').addEventListener('click', () => {
    ceData.push({ sku: 'NV-' + String(100 + ceData.length).padStart(3, '0'), name: 'New Product', cat: 'Electronics', price: 0, stock: 0, active: true });
    renderCe();
  });
  renderCe();

  // ===== Spreadsheet =====
  const ssBody = document.getElementById('ssBody');
  function renderSs(rows = 8) {
    let html = '';
    for (let r = 1; r <= rows; r++) {
      html += '<tr><td class="sx-57348080">' + r + '</td>';
      for (let c = 0; c < 5; c++) html += '<td class="ss-cell" data-r="' + r + '" data-c="' + c + '"><input type="text" class="ss-inp" data-r="' + r + '" data-c="' + c + '"></td>';
      html += '</tr>';
    }
    ssBody.innerHTML = html;
    document.querySelectorAll('.ss-cell').forEach(c => c.addEventListener('click', () => {
      document.querySelectorAll('.ss-cell').forEach(x => x.classList.remove('active'));
      c.classList.add('active'); c.querySelector('input').focus();
    }));
    document.querySelectorAll('.ss-inp').forEach(inp => {
      inp.addEventListener('input', updateSums);
      inp.addEventListener('keydown', e => {
        const r = +inp.dataset.r, c = +inp.dataset.c;
        let nr = r, nc = c;
        if (e.key === 'Enter' || e.key === 'ArrowDown') nr = r + 1;
        else if (e.key === 'ArrowUp') nr = r - 1;
        else if (e.key === 'ArrowRight') nc = c + 1;
        else if (e.key === 'ArrowLeft') nc = c - 1;
        else if (e.key === 'Tab') { e.preventDefault(); nc = c + (e.shiftKey ? -1 : 1); if (nc > 4) { nc = 0; nr = r + 1; } if (nc < 0) { nc = 4; nr = r - 1; } }
        else return;
        const next = document.querySelector('.ss-inp[data-r="' + nr + '"][data-c="' + nc + '"]');
        if (next) { e.preventDefault(); next.focus(); next.closest('.ss-cell').click(); }
      });
    });
    updateSums();
  }
  function updateSums() {
    for (let c = 0; c < 5; c++) {
      let sum = 0;
      document.querySelectorAll('.ss-inp[data-c="' + c + '"]').forEach(i => {
        const v = parseFloat(i.value);
        if (!isNaN(v)) sum += v;
      });
      document.querySelectorAll('.ss-sum')[c].textContent = sum ? sum.toLocaleString() : '';
    }
  }
  document.getElementById('ssClear').addEventListener('click', () => { document.querySelectorAll('.ss-inp').forEach(i => i.value = ''); updateSums(); });
  document.getElementById('ssFill').addEventListener('click', () => {
    const demos = [['Q1',100,200,150,300],['Q2',150,250,200,350],['Q3',180,280,220,400],['Q4',220,320,260,450],['Q1',240,340,280,470]];
    document.querySelectorAll('.ss-inp').forEach(i => {
      const r = +i.dataset.r, c = +i.dataset.c;
      if (r <= demos.length) i.value = demos[r - 1][c] || '';
    });
    updateSums();
  });
  renderSs();

  // ===== Workflow =====
  const wfStatuses = [
    { v: 'backlog', l: '📋 Backlog', cls: 'secondary' },
    { v: 'progress', l: '⚡ In Progress', cls: 'info' },
    { v: 'review', l: '👀 Review', cls: 'warning' },
    { v: 'done', l: '✓ Done', cls: 'success' }
  ];
  const wfTasks = [
    { task: 'Design landing page', owner: 'Alex', status: 'progress' },
    { task: 'Implement OAuth flow', owner: 'Sarah', status: 'review' },
    { task: 'Write API docs', owner: 'Mike', status: 'backlog' },
    { task: 'Migrate to TypeScript', owner: 'Linda', status: 'done' },
    { task: 'Deploy to staging', owner: 'Robert', status: 'progress' }
  ];
  function renderWf() {
    document.getElementById('wfBody').innerHTML = wfTasks.map((t, i) => {
      const s = wfStatuses.find(x => x.v === t.status);
      return '<tr><td>' + t.task + '</td><td>' + t.owner + '</td><td><select class="wf-status badge-soft-' + s.cls + '" data-i="' + i + '">' + wfStatuses.map(o => '<option value="' + o.v + '"' + (o.v === t.status ? ' selected' : '') + '>' + o.l + '</option>').join('') + '</select></td></tr>';
    }).join('');
    document.querySelectorAll('.wf-status').forEach(sel => sel.addEventListener('change', () => {
      wfTasks[+sel.dataset.i].status = sel.value;
      renderWf();
    }));
  }
  renderWf();

  // ===== Bulk Inline =====
  const biTasks = [
    { id: 1, task: 'Fix login bug', status: 'open', priority: 'high', assignee: 'Alex' },
    { id: 2, task: 'Update README', status: 'open', priority: 'low', assignee: 'Sarah' },
    { id: 3, task: 'Refactor API client', status: 'progress', priority: 'medium', assignee: 'Mike' },
    { id: 4, task: 'Add dark mode', status: 'open', priority: 'medium', assignee: 'Linda' },
    { id: 5, task: 'Performance audit', status: 'done', priority: 'high', assignee: 'Robert' }
  ];
  const biFieldValues = {
    status: ['open', 'progress', 'done', 'blocked'],
    priority: ['low', 'medium', 'high', 'critical'],
    assignee: ['Alex', 'Sarah', 'Mike', 'Linda', 'Robert']
  };
  function renderBi() {
    document.getElementById('biBody').innerHTML = biTasks.map(t => {
      const sCls = t.status === 'done' ? 'success' : t.status === 'progress' ? 'info' : t.status === 'blocked' ? 'danger' : 'secondary';
      const pCls = t.priority === 'critical' ? 'danger' : t.priority === 'high' ? 'warning' : t.priority === 'medium' ? 'info' : 'secondary';
      return '<tr><td><input type="checkbox" class="form-check-input bi-chk" data-i="' + t.id + '"></td><td>' + t.task + '</td><td><span class="badge badge-soft-' + sCls + '">' + t.status + '</span></td><td><span class="badge badge-soft-' + pCls + '">' + t.priority + '</span></td><td>' + t.assignee + '</td></tr>';
    }).join('');
    document.querySelectorAll('.bi-chk').forEach(c => c.addEventListener('change', updateBi));
  }
  function updateBi() {
    const sel = [...document.querySelectorAll('.bi-chk:checked')];
    document.getElementById('biActions').style.display = sel.length ? 'flex' : 'none';
    document.getElementById('biCount').textContent = sel.length;
  }
  function refreshBiValueSelect() {
    const f = document.getElementById('biField').value;
    document.getElementById('biValue').innerHTML = biFieldValues[f].map(v => '<option>' + v + '</option>').join('');
  }
  document.getElementById('biAll').addEventListener('change', e => {
    document.querySelectorAll('.bi-chk').forEach(c => c.checked = e.target.checked); updateBi();
  });
  document.getElementById('biField').addEventListener('change', refreshBiValueSelect);
  document.getElementById('biApply').addEventListener('click', () => {
    const f = document.getElementById('biField').value, v = document.getElementById('biValue').value;
    [...document.querySelectorAll('.bi-chk:checked')].forEach(c => {
      const t = biTasks.find(x => x.id === +c.dataset.i);
      if (t) t[f] = v;
    });
    renderBi(); updateBi();
  });
  refreshBiValueSelect(); renderBi();

  // ===== Rich Notes =====
  const rnLeads = [
    { name: 'Acme Corp · Jane Doe', stage: 'Qualified', note: 'Interested in **Enterprise** plan. Demo on Jun 28.' },
    { name: 'Globex Inc · John Smith', stage: 'Proposal', note: 'Sent quote $24k. Awaiting response.' },
    { name: 'Initech · Bill Lumbergh', stage: 'Negotiating', note: '' },
    { name: 'Hooli · Gavin Belson', stage: 'New', note: 'Inbound from website.' }
  ];
  function renderRn() {
    document.getElementById('rnBody').innerHTML = rnLeads.map((l, i) => {
      const noteHtml = l.note ? l.note.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>') : '<span class="text-muted">Click to add note...</span>';
      return '<tr><td>' + l.name + '</td><td><span class="badge badge-soft-primary">' + l.stage + '</span></td><td><div class="rn-note small" data-i="' + i + '" class="sx-00d0b7dc">' + noteHtml + '</div></td></tr>';
    }).join('');
    document.querySelectorAll('.rn-note').forEach(n => n.addEventListener('click', () => {
      const i = +n.dataset.i;
      const ta = document.createElement('textarea');
      ta.className = 'form-control form-control-sm'; ta.rows = 2; ta.value = rnLeads[i].note;
      ta.placeholder = 'Use **bold** or *italic* · Enter to save, Esc to cancel';
      n.replaceWith(ta); ta.focus();
      ta.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); rnLeads[i].note = ta.value; renderRn(); }
        if (e.key === 'Escape') renderRn();
      });
      ta.addEventListener('blur', () => { rnLeads[i].note = ta.value; renderRn(); });
    }));
  }
  renderRn();

  // ===== Invoice with totals =====
  const invLines = [
    { desc: 'Pro Subscription (annual)', qty: 1, rate: 1889, tax: 8.5, disc: 0 },
    { desc: 'Extra seats', qty: 5, rate: 80, tax: 8.5, disc: 10 },
    { desc: 'Premium support', qty: 1, rate: 200, tax: 8.5, disc: 0 }
  ];
  function renderInv() {
    let subtotal = 0, taxTotal = 0, discTotal = 0;
    document.getElementById('invBody').innerHTML = invLines.map((l, i) => {
      const lineSub = l.qty * l.rate;
      const lineDisc = lineSub * (l.disc / 100);
      const lineAfterDisc = lineSub - lineDisc;
      const lineTax = lineAfterDisc * (l.tax / 100);
      const lineTotal = lineAfterDisc + lineTax;
      subtotal += lineSub; taxTotal += lineTax; discTotal += lineDisc;
      return '<tr>' +
        '<td><input class="form-control form-control-sm inv-c" data-i="' + i + '" data-k="desc" value="' + l.desc + '"></td>' +
        '<td><input type="number" class="form-control form-control-sm text-end inv-c" data-i="' + i + '" data-k="qty" value="' + l.qty + '" min="0"></td>' +
        '<td><input type="number" class="form-control form-control-sm text-end inv-c" data-i="' + i + '" data-k="rate" value="' + l.rate + '" min="0"></td>' +
        '<td><input type="number" class="form-control form-control-sm text-end inv-c" data-i="' + i + '" data-k="tax" value="' + l.tax + '" min="0" max="100"></td>' +
        '<td><input type="number" class="form-control form-control-sm text-end inv-c" data-i="' + i + '" data-k="disc" value="' + l.disc + '" min="0" max="100"></td>' +
        '<td class="text-end fw-bold">$' + lineTotal.toFixed(2) + '</td>' +
        '<td><button class="btn btn-icon btn-sm btn-soft-danger inv-rm" data-i="' + i + '"><i class="mdi mdi-close"></i></button></td>' +
      '</tr>';
    }).join('');
    const grand = subtotal - discTotal + taxTotal;
    document.getElementById('invSubtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('invTaxTotal').textContent = '$' + taxTotal.toFixed(2);
    document.getElementById('invDiscTotal').textContent = '-$' + discTotal.toFixed(2);
    document.getElementById('invGrand').textContent = '$' + grand.toFixed(2);
    document.querySelectorAll('.inv-c').forEach(inp => inp.addEventListener('input', () => {
      const i = +inp.dataset.i, k = inp.dataset.k;
      invLines[i][k] = inp.type === 'number' ? (+inp.value || 0) : inp.value;
      renderInv();
    }));
    document.querySelectorAll('.inv-rm').forEach(b => b.addEventListener('click', () => { invLines.splice(+b.dataset.i, 1); renderInv(); }));
  }
  document.getElementById('invAdd2').addEventListener('click', () => { invLines.push({ desc: 'New line', qty: 1, rate: 0, tax: 8.5, disc: 0 }); renderInv(); });
  renderInv();
});

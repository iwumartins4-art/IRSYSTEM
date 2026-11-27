/* form-repeater.js — auto-extracted from inline <script> blocks of form-repeater.html */
document.addEventListener('DOMContentLoaded', () => {
  // Team rows
  const repList = document.getElementById('repList');
  const repCount = document.getElementById('repCount');
  let repId = 0;
  function addRep(name = '', email = '', role = 'Member') {
    repId++;
    const id = repId;
    const div = document.createElement('div');
    div.className = 'card mb-2';
    div.style.background = 'var(--ny-hover)';
    div.style.border = '0';
    div.innerHTML = '<div class="card-body py-2"><div class="row g-2 align-items-center"><div class="col-md-4"><input class="form-control form-control-sm" placeholder="Full name" value="' + name + '"></div><div class="col-md-4"><input class="form-control form-control-sm" placeholder="Email" type="email" value="' + email + '"></div><div class="col-md-3"><select class="form-select form-select-sm"><option ' + (role==='Admin'?'selected':'') + '>Admin</option><option ' + (role==='Member'?'selected':'') + '>Member</option><option ' + (role==='Viewer'?'selected':'') + '>Viewer</option></select></div><div class="col-md-1 text-end"><button type="button" class="btn btn-icon btn-sm btn-soft-danger" onclick="this.closest(\'.card\').remove();updateRepCount()"><i class="mdi mdi-close"></i></button></div></div></div>';
    repList.appendChild(div);
    updateRepCount();
  }
  window.updateRepCount = () => { repCount.textContent = repList.querySelectorAll('.card').length; };
  document.getElementById('repAdd').addEventListener('click', () => addRep());
  document.getElementById('repAdd2').addEventListener('click', () => addRep());
  // Seed 2 rows
  addRep('Alex Morgan','alex@nyvora.io','Admin');
  addRep('Sarah Connor','sarah@nyvora.io','Member');

  // Invoice items
  const invList = document.getElementById('invList');
  function calc() {
    let sub = 0;
    invList.querySelectorAll('tr').forEach(row => {
      const inputs = row.querySelectorAll('input');
      if (inputs.length < 3) return;
      const qty = parseFloat(inputs[1].value) || 0;
      const rate = parseFloat(inputs[2].value) || 0;
      const amt = qty * rate;
      row.querySelector('.invAmt').textContent = '$' + amt.toFixed(2);
      sub += amt;
    });
    const tax = sub * 0.085;
    document.getElementById('invSub').textContent = '$' + sub.toFixed(2);
    document.getElementById('invTax').textContent = '$' + tax.toFixed(2);
    document.getElementById('invTotal').textContent = '$' + (sub + tax).toFixed(2);
  }
  function addInv(desc = '', qty = 1, rate = 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td><input class="form-control form-control-sm" value="' + desc + '"></td><td><input class="form-control form-control-sm" type="number" value="' + qty + '"></td><td><input class="form-control form-control-sm" type="number" value="' + rate + '"></td><td class="invAmt fw-bold">$0.00</td><td><button class="btn btn-icon btn-sm btn-soft-danger" onclick="this.closest(\'tr\').remove();window.invCalc()"><i class="mdi mdi-close"></i></button></td>';
    invList.appendChild(tr);
    tr.querySelectorAll('input').forEach(i => i.addEventListener('input', calc));
    calc();
  }
  window.invCalc = calc;
  document.getElementById('invAdd').addEventListener('click', () => addInv());
  document.getElementById('invAdd2').addEventListener('click', () => addInv());
  addInv('Annual Pro Subscription', 1, 1889);
  addInv('Additional Seats', 5, 80);
  addInv('Premium Support', 1, 200);
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  // ===== Drag to reorder =====
  const drList = document.getElementById('drList'), drEmpty = document.getElementById('drEmpty');
  let drId = 0, allExpanded = true;
  const priorities = { high: 'danger', medium: 'warning', low: 'success' };
  function drAdd(data = {}) {
    drId++;
    const id = drId;
    const d = Object.assign({ title: 'New task', desc: '', priority: 'medium', date: '' }, data);
    const row = document.createElement('div');
    row.className = 'dr-row';
    row.draggable = true;
    row.dataset.id = id;
    row.innerHTML = '<i class="mdi mdi-drag-vertical dr-handle fs-4"></i>' +
      '<div class="flex-grow-1">' +
        '<div class="d-flex justify-content-between align-items-center gap-2">' +
          '<input class="form-control form-control-sm dr-title fw-semibold" value="' + d.title + '" class="sx-65eff076">' +
          '<span class="badge badge-soft-' + priorities[d.priority] + ' dr-badge">' + d.priority + '</span>' +
        '</div>' +
        '<div class="dr-details mt-2">' +
          '<textarea class="form-control form-control-sm mb-2" placeholder="Description..." rows="2">' + d.desc + '</textarea>' +
          '<div class="row g-2">' +
            '<div class="col-sm-6"><select class="form-select form-select-sm dr-prio">' +
              '<option value="high"' + (d.priority==='high'?' selected':'') + '>High priority</option>' +
              '<option value="medium"' + (d.priority==='medium'?' selected':'') + '>Medium</option>' +
              '<option value="low"' + (d.priority==='low'?' selected':'') + '>Low</option>' +
            '</select></div>' +
            '<div class="col-sm-6"><input type="date" class="form-control form-control-sm" value="' + d.date + '"></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<button class="btn btn-icon btn-sm btn-soft-secondary dr-toggle"><i class="mdi mdi-chevron-up"></i></button>' +
      '<button class="btn btn-icon btn-sm btn-soft-danger dr-rm"><i class="mdi mdi-close"></i></button>';
    drList.appendChild(row);
    row.querySelector('.dr-rm').addEventListener('click', () => { row.remove(); updateDr(); });
    row.querySelector('.dr-toggle').addEventListener('click', () => {
      row.classList.toggle('collapsed');
      row.querySelector('.dr-toggle i').className = row.classList.contains('collapsed') ? 'mdi mdi-chevron-down' : 'mdi mdi-chevron-up';
    });
    row.querySelector('.dr-prio').addEventListener('change', e => {
      const p = e.target.value, b = row.querySelector('.dr-badge');
      b.className = 'badge badge-soft-' + priorities[p] + ' dr-badge'; b.textContent = p;
    });
    // drag handlers
    row.addEventListener('dragstart', e => { row.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
    row.addEventListener('dragend', () => { row.classList.remove('dragging'); document.querySelectorAll('.dr-row').forEach(r => r.classList.remove('drag-over')); });
    row.addEventListener('dragover', e => { e.preventDefault(); row.classList.add('drag-over'); });
    row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
    row.addEventListener('drop', e => {
      e.preventDefault();
      const dragging = document.querySelector('.dr-row.dragging');
      if (dragging && dragging !== row) {
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        row.parentNode.insertBefore(dragging, after ? row.nextSibling : row);
      }
      row.classList.remove('drag-over');
    });
    updateDr();
  }
  function updateDr() { drEmpty.style.display = drList.children.length ? 'none' : ''; }
  document.getElementById('drAdd').addEventListener('click', () => drAdd());
  document.getElementById('drExpand').addEventListener('click', e => {
    allExpanded = !allExpanded;
    document.querySelectorAll('.dr-row').forEach(r => {
      r.classList.toggle('collapsed', !allExpanded);
      r.querySelector('.dr-toggle i').className = allExpanded ? 'mdi mdi-chevron-up' : 'mdi mdi-chevron-down';
    });
    e.currentTarget.innerHTML = (allExpanded ? '<i class="mdi mdi-arrow-collapse-vertical me-1"></i>Collapse all' : '<i class="mdi mdi-arrow-expand-vertical me-1"></i>Expand all');
  });
  drAdd({ title: 'Design new dashboard widgets', desc: 'Create mockups for the analytics overview', priority: 'high', date: '2026-07-10' });
  drAdd({ title: 'Onboard new team member', desc: '', priority: 'medium', date: '2026-07-05' });
  drAdd({ title: 'Refactor billing service', desc: 'Split out invoice generation logic', priority: 'low', date: '' });

  // ===== Templates =====
  document.querySelectorAll('.tpl-card').forEach(btn => {
    btn.addEventListener('click', () => {
      drList.innerHTML = '';
      const t = btn.dataset.tpl;
      if (t === 'contact') {
        ['Alex Morgan','Sarah Connor','Mike Ross','Harvey Specter','Rachel Zane'].forEach((n, i) => drAdd({ title: n + ' — task #' + (i+1), priority: ['high','medium','low'][i%3] }));
      } else if (t === 'invoice') {
        drAdd({ title: 'Pro Plan · Annual', desc: 'Renews next year', priority: 'high' });
        drAdd({ title: 'Extra seats (5)', desc: '$12/seat/mo', priority: 'medium' });
        drAdd({ title: 'Custom onboarding', desc: 'One-time setup', priority: 'low' });
      } else if (t === 'agenda') {
        drAdd({ title: 'Yesterday\'s work', priority: 'medium' });
        drAdd({ title: 'Today\'s plan', priority: 'high' });
        drAdd({ title: 'Blockers', priority: 'high' });
        drAdd({ title: 'Roundtable updates', priority: 'low' });
      }
      updateDr();
    });
  });

  // ===== Conditional Fields =====
  const cfList = document.getElementById('cfList');
  let cfId = 0;
  function cfAdd() {
    cfId++; const id = cfId;
    const row = document.createElement('div');
    row.className = 'border rounded p-2';
    row.innerHTML = '<div class="row g-2 align-items-center mb-2">' +
      '<div class="col-md-3"><select class="form-select form-select-sm cf-cat">' +
        '<option value="">— Category —</option>' +
        '<option value="text">Text</option>' +
        '<option value="image">Image</option>' +
        '<option value="link">Link</option>' +
        '<option value="poll">Poll</option>' +
      '</select></div>' +
      '<div class="col-md-8 cf-fields"><div class="small text-muted">Pick a category to see relevant fields...</div></div>' +
      '<div class="col-md-1 text-end"><button class="btn btn-icon btn-sm btn-soft-danger cf-rm"><i class="mdi mdi-close"></i></button></div>' +
    '</div>';
    cfList.appendChild(row);
    row.querySelector('.cf-rm').addEventListener('click', () => row.remove());
    row.querySelector('.cf-cat').addEventListener('change', e => {
      const fields = row.querySelector('.cf-fields');
      switch (e.target.value) {
        case 'text': fields.innerHTML = '<textarea class="form-control form-control-sm" rows="2" placeholder="Body text..."></textarea>'; break;
        case 'image': fields.innerHTML = '<input type="file" class="form-control form-control-sm mb-1" accept="image/*"><input type="text" class="form-control form-control-sm" placeholder="Caption">'; break;
        case 'link': fields.innerHTML = '<div class="row g-1"><div class="col-7"><input class="form-control form-control-sm" placeholder="URL"></div><div class="col-5"><input class="form-control form-control-sm" placeholder="Label"></div></div>'; break;
        case 'poll': fields.innerHTML = '<input class="form-control form-control-sm mb-1" placeholder="Question"><div class="d-flex gap-1"><input class="form-control form-control-sm" placeholder="Option 1"><input class="form-control form-control-sm" placeholder="Option 2"><input class="form-control form-control-sm" placeholder="Option 3"></div>'; break;
        default: fields.innerHTML = '<div class="small text-muted">Pick a category to see relevant fields...</div>';
      }
    });
  }
  document.getElementById('cfAdd').addEventListener('click', cfAdd);
  cfAdd(); cfAdd();

  // ===== Nested =====
  const nrList = document.getElementById('nrList');
  let nrId = 0;
  function nrAddSection() {
    nrId++; const id = nrId;
    const sec = document.createElement('div');
    sec.className = 'border rounded p-2';
    sec.innerHTML = '<div class="d-flex gap-2 align-items-center mb-2"><input class="form-control form-control-sm fw-bold" placeholder="Section title" value="Section ' + id + '"><button class="btn btn-icon btn-sm btn-soft-primary nr-add-item"><i class="mdi mdi-plus"></i></button><button class="btn btn-icon btn-sm btn-soft-danger nr-rm"><i class="mdi mdi-close"></i></button></div><div class="nr-items d-flex flex-column gap-1 ps-3 border-start"></div>';
    nrList.appendChild(sec);
    sec.querySelector('.nr-rm').addEventListener('click', () => sec.remove());
    sec.querySelector('.nr-add-item').addEventListener('click', () => nrAddItem(sec.querySelector('.nr-items')));
    nrAddItem(sec.querySelector('.nr-items'));
    nrAddItem(sec.querySelector('.nr-items'));
  }
  function nrAddItem(container) {
    const item = document.createElement('div');
    item.className = 'd-flex gap-1 align-items-center';
    item.innerHTML = '<i class="mdi mdi-circle-small text-muted"></i><input class="form-control form-control-sm" placeholder="Item..."><button class="btn btn-icon btn-sm btn-soft-danger"><i class="mdi mdi-close"></i></button>';
    item.querySelector('button').addEventListener('click', () => item.remove());
    container.appendChild(item);
  }
  document.getElementById('nrAdd').addEventListener('click', nrAddSection);
  nrAddSection(); nrAddSection();

  // ===== Key-Value =====
  const kvList = document.getElementById('kvList');
  let kvId = 0;
  function kvAdd(k = '', v = '') {
    kvId++;
    const row = document.createElement('div');
    row.className = 'd-flex gap-1 kv-row';
    row.innerHTML = '<input class="form-control form-control-sm kv-k font-mono" placeholder="KEY" value="' + k + '" class="ny-uppercase">' +
      '<span class="align-self-center">=</span>' +
      '<input class="form-control form-control-sm kv-v font-mono" placeholder="value" value="' + v + '">' +
      '<button class="btn btn-icon btn-sm btn-soft-danger"><i class="mdi mdi-close"></i></button>';
    row.querySelector('button').addEventListener('click', () => row.remove());
    kvList.appendChild(row);
  }
  document.getElementById('kvAdd').addEventListener('click', () => kvAdd());
  document.getElementById('kvImport').addEventListener('click', () => {
    const area = document.getElementById('kvImportArea');
    if (area.style.display === 'none') { area.style.display = ''; area.focus(); }
    else {
      area.value.split('\n').forEach(line => {
        const m = line.match(/^([A-Z_][A-Z0-9_]*)\s*=\s*(.*)$/i);
        if (m) kvAdd(m[1], m[2].replace(/^"(.*)"$/, '$1'));
      });
      area.value = ''; area.style.display = 'none';
    }
  });
  document.getElementById('kvExport').addEventListener('click', () => {
    const out = document.getElementById('kvOutput');
    const lines = [...document.querySelectorAll('.kv-row')].map(r => {
      const k = r.querySelector('.kv-k').value.trim();
      const v = r.querySelector('.kv-v').value;
      if (!k) return '';
      return k + '=' + (/\s/.test(v) ? '"' + v + '"' : v);
    }).filter(Boolean);
    out.textContent = lines.join('\n');
    out.style.display = '';
  });
  kvAdd('DATABASE_URL', 'postgres://localhost:5432/nyvora');
  kvAdd('API_KEY', 'sk_test_4242');
  kvAdd('NODE_ENV', 'production');
  kvAdd('REDIS_URL', 'redis://localhost:6379');
});

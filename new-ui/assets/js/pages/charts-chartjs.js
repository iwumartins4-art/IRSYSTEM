/* charts-chartjs.js — auto-extracted from inline <script> blocks of charts-chartjs.html */
document.addEventListener('DOMContentLoaded', () => {
  const prim = '#5b3df0', accent = '#22d3ee';
  new Chart(document.getElementById('cjsLine'), { type:'line', data:{ labels:['Jan','Feb','Mar','Apr','May','Jun','Jul'], datasets:[{label:'Sales',data:[65,59,80,81,56,70,90],borderColor:prim,backgroundColor:prim+'33',tension:0.4,fill:true}]}, options:{responsive:true,maintainAspectRatio:false} });
  new Chart(document.getElementById('cjsBar'), { type:'bar', data:{ labels:['Q1','Q2','Q3','Q4'], datasets:[{label:'Revenue',data:[1200,1900,1700,2400],backgroundColor:[prim,accent,'#14b8a6','#f59e0b'],borderRadius:6}]}, options:{responsive:true,maintainAspectRatio:false} });
  new Chart(document.getElementById('cjsDoughnut'), { type:'doughnut', data:{ labels:['Desktop','Mobile','Tablet'], datasets:[{data:[58,34,8],backgroundColor:[prim,'#14b8a6','#f59e0b']}]}, options:{responsive:true,maintainAspectRatio:false,cutout:'70%'} });
  new Chart(document.getElementById('cjsRadar'), { type:'radar', data:{ labels:['Speed','Quality','Design','UX','Support','Price'], datasets:[{label:'You',data:[85,90,75,80,88,72],borderColor:prim,backgroundColor:prim+'33'}]}, options:{responsive:true,maintainAspectRatio:false} });
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  const colors = ['#5b3df0','#22d3ee','#14b8a6','#f59e0b','#f43f5e','#0ea5e9','#8b5cf6','#22c55e'];

  // ===== Multi type =====
  const multiCtx = document.getElementById('cjsMulti').getContext('2d');
  const multiData = {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    datasets: [
      { label: '2025', data: [65,59,80,81,56,70,90,100,110,120,128,138], borderColor: colors[0], backgroundColor: colors[0] + '33', tension: 0.4 },
      { label: '2026', data: [82,75,92,95,73,87,108,118,128,140,155,168], borderColor: colors[1], backgroundColor: colors[1] + '33', tension: 0.4 }
    ]
  };
  let multiChart = new Chart(multiCtx, { type: 'line', data: multiData, options: { responsive: true, maintainAspectRatio: false } });
  document.querySelectorAll('#cjsType button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#cjsType button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    multiChart.destroy();
    const t = b.dataset.t;
    multiChart = new Chart(multiCtx, {
      type: t,
      data: t === 'polarArea' || t === 'radar'
        ? { labels: multiData.labels, datasets: multiData.datasets.map(d => ({ ...d, data: d.data.slice(0, 6), backgroundColor: t === 'polarArea' ? colors.slice(0, 6).map(c => c + '99') : d.backgroundColor })) }
        : multiData,
      options: { responsive: true, maintainAspectRatio: false }
    });
  }));

  // ===== Live =====
  let liveData = Array.from({length: 30}, () => Math.floor(40 + Math.random() * 40));
  const liveLabels = liveData.map((_, i) => i);
  const liveChart = new Chart(document.getElementById('cjsLive').getContext('2d'), {
    type: 'line',
    data: { labels: liveLabels, datasets: [{ label: 'KB/s', data: liveData, borderColor: '#14b8a6', backgroundColor: '#14b8a655', tension: 0.4, fill: true, pointRadius: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, animation: { duration: 400 }, scales: { y: { min: 0, max: 100 } }, plugins: { legend: { display: false } } }
  });
  let liveTimer = null, livePeak = 0;
  document.getElementById('cjsLiveBtn').addEventListener('click', e => {
    if (liveTimer) {
      clearInterval(liveTimer); liveTimer = null;
      e.currentTarget.innerHTML = '<i class="mdi mdi-play me-1"></i>Start';
      e.currentTarget.className = 'btn btn-soft-success btn-sm';
    } else {
      e.currentTarget.innerHTML = '<i class="mdi mdi-pause me-1"></i>Pause';
      e.currentTarget.className = 'btn btn-soft-warning btn-sm';
      liveTimer = setInterval(() => {
        const v = Math.floor(40 + Math.random() * 50);
        liveData.shift(); liveData.push(v);
        liveChart.update();
        document.getElementById('cjsLiveCur').textContent = v;
        if (v > livePeak) { livePeak = v; document.getElementById('cjsLivePeak').textContent = v; }
      }, 800);
    }
  });

  // ===== Stacked =====
  const stkCtx = document.getElementById('cjsStack').getContext('2d');
  const stkData = {
    labels: ['Q1','Q2','Q3','Q4'],
    datasets: [
      { label: 'Product A', data: [120, 145, 168, 198], backgroundColor: colors[0] },
      { label: 'Product B', data: [85, 104, 122, 145], backgroundColor: colors[1] },
      { label: 'Product C', data: [62, 78, 92, 108], backgroundColor: colors[2] }
    ]
  };
  let stkChart;
  function buildStk(mode) {
    if (stkChart) stkChart.destroy();
    const opt = { responsive: true, maintainAspectRatio: false, scales: { x: {}, y: {} } };
    if (mode === 'stack') { opt.scales.x.stacked = true; opt.scales.y.stacked = true; }
    if (mode === 'percent') {
      opt.scales.x.stacked = true; opt.scales.y.stacked = true;
      const cloned = JSON.parse(JSON.stringify(stkData));
      cloned.datasets.forEach((ds, di) => {
        ds.data = ds.data.map((v, i) => {
          const total = stkData.datasets.reduce((s, d) => s + d.data[i], 0);
          return Math.round(v / total * 100);
        });
        ds.backgroundColor = colors[di];
      });
      stkChart = new Chart(stkCtx, { type: 'bar', data: cloned, options: { ...opt, scales: { ...opt.scales, y: { ...opt.scales.y, max: 100, ticks: { callback: v => v + '%' } } } } });
      return;
    }
    stkChart = new Chart(stkCtx, { type: 'bar', data: stkData, options: opt });
  }
  document.getElementById('stkMode').addEventListener('change', e => buildStk(e.target.value));
  buildStk('stack');

  // ===== Mixed =====
  new Chart(document.getElementById('cjsMix').getContext('2d'), {
    data: {
      labels: ['Jan','Feb','Mar','Apr','May','Jun'],
      datasets: [
        { type: 'bar', label: 'Sales', data: [120, 145, 178, 210, 245, 268], backgroundColor: colors[0], borderRadius: 6 },
        { type: 'line', label: 'Target', data: [140, 160, 180, 200, 220, 240], borderColor: colors[3], backgroundColor: 'transparent', borderDash: [6, 4], tension: 0.4 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });

  // ===== Pie drilldown =====
  const pieLevels = {
    top: { labels: ['Electronics','Apparel','Home','Books'], data: [42, 28, 18, 12] },
    Electronics: { labels: ['Laptops','Phones','Watches','Accessories'], data: [40, 30, 20, 10] },
    Apparel: { labels: ['Shirts','Pants','Shoes','Jackets'], data: [35, 25, 25, 15] },
    Home: { labels: ['Kitchen','Bath','Decor','Furniture'], data: [40, 25, 20, 15] },
    Books: { labels: ['Fiction','Tech','Self-help','Kids'], data: [45, 25, 20, 10] }
  };
  const pieCtx = document.getElementById('cjsPie').getContext('2d');
  let pieChart, pieLevel = 'top';
  function buildPie(level) {
    pieLevel = level;
    if (pieChart) pieChart.destroy();
    pieChart = new Chart(pieCtx, {
      type: 'pie', data: { labels: pieLevels[level].labels, datasets: [{ data: pieLevels[level].data, backgroundColor: colors }] },
      options: { responsive: true, maintainAspectRatio: false, onClick: (e, els) => {
        if (level === 'top' && els.length) {
          const label = pieLevels[level].labels[els[0].index];
          if (pieLevels[label]) { buildPie(label); document.getElementById('pieBack').style.display = ''; document.getElementById('pieTitle').textContent = label + ' breakdown'; }
        }
      } }
    });
  }
  document.getElementById('pieBack').addEventListener('click', () => { buildPie('top'); document.getElementById('pieBack').style.display = 'none'; document.getElementById('pieTitle').textContent = 'Click a slice to drill down'; });
  buildPie('top');

  // ===== Goal doughnuts =====
  function makeGoal(id, pct, color) {
    new Chart(document.getElementById(id).getContext('2d'), {
      type: 'doughnut',
      data: { datasets: [{ data: [pct, 100 - pct], backgroundColor: [color, '#e2e8f0'], borderWidth: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '75%', plugins: { legend: { display: false }, tooltip: { enabled: false } } }
    });
  }
  makeGoal('goalA', 78, colors[0]);
  makeGoal('goalB', 92, colors[2]);

  // ===== Bar with custom tooltip =====
  const tipData = [
    { label: 'Jan', val: 120, prev: 110, trend: [110, 115, 112, 120, 125, 118, 120] },
    { label: 'Feb', val: 145, prev: 125, trend: [125, 130, 135, 142, 148, 142, 145] },
    { label: 'Mar', val: 178, prev: 150, trend: [150, 158, 162, 170, 175, 175, 178] },
    { label: 'Apr', val: 210, prev: 180, trend: [180, 188, 195, 200, 205, 208, 210] },
    { label: 'May', val: 245, prev: 215, trend: [215, 222, 228, 235, 240, 242, 245] },
    { label: 'Jun', val: 268, prev: 240, trend: [240, 248, 255, 260, 264, 266, 268] }
  ];
  new Chart(document.getElementById('cjsTip').getContext('2d'), {
    type: 'bar',
    data: { labels: tipData.map(d => d.label), datasets: [{ label: 'Sales', data: tipData.map(d => d.val), backgroundColor: colors[0], borderRadius: 6 }] },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        tooltip: {
          backgroundColor: '#0f172a', padding: 12, displayColors: false,
          callbacks: {
            title: items => tipData[items[0].dataIndex].label + ' 2026',
            label: ctx => {
              const d = tipData[ctx.dataIndex];
              const delta = d.val - d.prev;
              const pct = ((delta / d.prev) * 100).toFixed(1);
              return ['Sales: $' + d.val + 'k', 'vs prev: ' + (delta > 0 ? '+' : '') + delta + 'k (' + (pct >= 0 ? '+' : '') + pct + '%)'];
            }
          }
        },
        legend: { display: false }
      }
    }
  });

  // ===== Bubble =====
  new Chart(document.getElementById('cjsBubble').getContext('2d'), {
    type: 'bubble',
    data: {
      datasets: [
        { label: 'Quick Wins', data: [{x:20,y:80,r:18},{x:30,y:75,r:14}], backgroundColor: colors[2] + 'cc' },
        { label: 'Big Bets', data: [{x:70,y:85,r:25},{x:80,y:90,r:30}], backgroundColor: colors[0] + 'cc' },
        { label: 'Fillers', data: [{x:25,y:30,r:12},{x:35,y:25,r:9}], backgroundColor: colors[3] + 'cc' },
        { label: 'Distractions', data: [{x:75,y:30,r:15},{x:85,y:20,r:11}], backgroundColor: colors[4] + 'cc' }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { x: { title: { display: true, text: 'Effort →' }, min: 0, max: 100 }, y: { title: { display: true, text: 'Impact →' }, min: 0, max: 100 } }
    }
  });

  // ===== Editable =====
  let editRows = [
    { label: 'Product A', q: [120, 145, 168, 198] },
    { label: 'Product B', q: [85, 104, 122, 145] },
    { label: 'Product C', q: [62, 78, 92, 108] }
  ];
  let editChart;
  function renderEdit() {
    document.getElementById('editBody').innerHTML = editRows.map((r, i) =>
      '<tr><td><input class="form-control form-control-sm border-0 p-1 ed-l" data-i="' + i + '" value="' + r.label + '"></td>' +
      r.q.map((v, j) => '<td><input type="number" class="form-control form-control-sm border-0 p-1 text-end ed-v" data-i="' + i + '" data-j="' + j + '" value="' + v + '"></td>').join('') +
      '<td><button class="btn btn-icon btn-sm btn-soft-danger ed-rm" data-i="' + i + '"><i class="mdi mdi-close"></i></button></td></tr>'
    ).join('');
    document.querySelectorAll('.ed-v').forEach(inp => inp.addEventListener('input', () => { editRows[+inp.dataset.i].q[+inp.dataset.j] = +inp.value || 0; updateEditChart(); }));
    document.querySelectorAll('.ed-l').forEach(inp => inp.addEventListener('input', () => { editRows[+inp.dataset.i].label = inp.value; updateEditChart(); }));
    document.querySelectorAll('.ed-rm').forEach(b => b.addEventListener('click', () => { editRows.splice(+b.dataset.i, 1); renderEdit(); updateEditChart(); }));
  }
  function updateEditChart() {
    if (editChart) editChart.destroy();
    editChart = new Chart(document.getElementById('editChart').getContext('2d'), {
      type: 'bar',
      data: { labels: ['Q1','Q2','Q3','Q4'], datasets: editRows.map((r, i) => ({ label: r.label, data: r.q, backgroundColor: colors[i % colors.length], borderRadius: 6 })) },
      options: { responsive: true, maintainAspectRatio: false }
    });
  }
  document.getElementById('editAdd').addEventListener('click', () => { editRows.push({ label: 'Product ' + String.fromCharCode(65 + editRows.length), q: [50, 60, 70, 80] }); renderEdit(); updateEditChart(); });
  document.getElementById('editReset').addEventListener('click', () => {
    editRows = [{ label: 'Product A', q: [120, 145, 168, 198] }, { label: 'Product B', q: [85, 104, 122, 145] }, { label: 'Product C', q: [62, 78, 92, 108] }];
    renderEdit(); updateEditChart();
  });
  renderEdit(); updateEditChart();
});

/* charts-sparklines.js — auto-extracted from inline <script> blocks of charts-sparklines.html */
document.addEventListener('DOMContentLoaded', () => {
  const colors = ['#5b3df0','#22d3ee','#14b8a6','#f59e0b','#f43f5e','#ec4899'];
  [1,2,3,4,5,6].forEach((i, idx) => {
    new ApexCharts(document.querySelector('#sp'+i), { chart:{type:'area',height:50,sparkline:{enabled:true}}, series:[{data:[20+i*5,30+i*3,25+i*2,40+i,35,55,48,60,52,65,58,72]}], stroke:{curve:'smooth',width:2}, fill:{type:'gradient',gradient:{opacityFrom:.4,opacityTo:0}}, colors:[colors[idx]] }).render();
  });
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  const colors = ['#5b3df0','#22d3ee','#14b8a6','#f59e0b','#f43f5e','#ec4899','#0ea5e9','#8b5cf6'];
  const r = (min, max) => Math.floor(min + Math.random() * (max - min));

  // ===== Variants table =====
  const metrics = [
    { name: 'Revenue', val: '$48,320', color: 0, data: [22,28,26,32,30,38,42,40,48,52,55,62] },
    { name: 'Active Users', val: '12,420', color: 2, data: [80,85,82,90,88,95,98,102,108,112,118,124] },
    { name: 'Errors', val: '142', color: 4, data: [180,165,170,158,148,150,142,138,142,140,138,142] },
    { name: 'Avg Session', val: '4m 12s', color: 1, data: [3.4,3.5,3.6,3.7,3.8,3.9,4.0,4.05,4.1,4.15,4.18,4.2] },
    { name: 'Conversions', val: '8.4%', color: 3, data: [5.2,5.8,6.1,6.5,6.8,7.2,7.5,7.8,8.0,8.1,8.3,8.4] }
  ];
  const spBody = document.getElementById('spVariants');
  spBody.innerHTML = metrics.map((m, i) => {
    const delta = ((m.data[m.data.length - 1] / m.data[0] - 1) * 100).toFixed(1);
    const dCls = delta >= 0 ? 'success' : 'danger';
    return '<tr><td><strong>' + m.name + '</strong></td><td class="fw-bold">' + m.val + '</td><td><div class="spark-cell" id="varL' + i + '"></div></td><td><div class="spark-cell" id="varA' + i + '"></div></td><td><div class="spark-cell" id="varB' + i + '"></div></td><td><span class="badge badge-soft-' + dCls + '">' + (delta >= 0 ? '+' : '') + delta + '%</span></td></tr>';
  }).join('');
  metrics.forEach((m, i) => {
    const c = colors[m.color];
    new ApexCharts(document.querySelector('#varL' + i), { chart: { type: 'line', height: 36, sparkline: { enabled: true } }, series: [{ data: m.data }], stroke: { curve: 'smooth', width: 2 }, colors: [c] }).render();
    new ApexCharts(document.querySelector('#varA' + i), { chart: { type: 'area', height: 36, sparkline: { enabled: true } }, series: [{ data: m.data }], stroke: { curve: 'smooth', width: 2 }, fill: { type: 'gradient', gradient: { opacityFrom: .4, opacityTo: 0 } }, colors: [c] }).render();
    new ApexCharts(document.querySelector('#varB' + i), { chart: { type: 'bar', height: 36, sparkline: { enabled: true } }, series: [{ data: m.data }], plotOptions: { bar: { columnWidth: '60%' } }, colors: [c] }).render();
  });

  // ===== Stock ticker =====
  const stocks = [
    { sym: 'AAPL', name: 'Apple', price: 198.42, change: 1.24 },
    { sym: 'MSFT', name: 'Microsoft', price: 425.18, change: 2.84 },
    { sym: 'GOOGL', name: 'Alphabet', price: 178.50, change: -0.92 },
    { sym: 'TSLA', name: 'Tesla', price: 248.96, change: 5.12 },
    { sym: 'AMZN', name: 'Amazon', price: 192.85, change: -1.48 },
    { sym: 'NVDA', name: 'NVIDIA', price: 1142.50, change: 28.4 }
  ];
  const tickerEl = document.getElementById('tickerList');
  stocks.forEach((s, i) => {
    const data = Array.from({length: 24}, (_, j) => s.price + Math.sin(j / 3 + i) * 5 + (Math.random() - 0.5) * 8);
    const row = document.createElement('div');
    row.className = 'ticker-row';
    row.innerHTML = '<span class="ticker-sym">' + s.sym + '</span><span class="small text-muted flex-grow-1">' + s.name + '</span><div class="sx-7e9ec261" id="tkr' + i + '"></div><div class="text-end sx-0b554244"><div class="fw-bold font-mono small">$' + s.price.toFixed(2) + '</div><div class="small ' + (s.change >= 0 ? 'text-success' : 'text-danger') + '">' + (s.change >= 0 ? '▲ +' : '▼ ') + Math.abs(s.change).toFixed(2) + '%</div></div>';
    tickerEl.appendChild(row);
    new ApexCharts(document.querySelector('#tkr' + i), { chart: { type: 'line', height: 30, sparkline: { enabled: true } }, series: [{ data }], stroke: { curve: 'smooth', width: 2 }, colors: [s.change >= 0 ? '#22c55e' : '#f43f5e'] }).render();
  });

  // ===== Server grid =====
  function buildServers() {
    const grid = document.getElementById('serverGrid');
    grid.innerHTML = '';
    const servers = [
      { name: 'web-01', region: 'US', cpu: 34 },
      { name: 'web-02', region: 'US', cpu: 58 },
      { name: 'api-01', region: 'EU', cpu: 78 },
      { name: 'api-02', region: 'EU', cpu: 22 },
      { name: 'db-01', region: 'US', cpu: 45 },
      { name: 'db-02', region: 'AP', cpu: 91 }
    ];
    servers.forEach((s, i) => {
      const status = s.cpu > 80 ? 'danger' : s.cpu > 60 ? 'warning' : 'success';
      const data = Array.from({length: 20}, () => Math.max(5, Math.min(99, s.cpu + (Math.random() - 0.5) * 30)));
      const row = document.createElement('div');
      row.className = 'd-flex align-items-center gap-2 mb-2 p-2 rounded bg-light-soft';
      row.innerHTML = '<div class="rounded-circle bg-' + status + ' ny-size-8"></div><div class="flex-grow-1"><div class="small fw-bold font-mono">' + s.name + '</div><div class="small text-muted">' + s.region + '</div></div><div class="ny-w-80" id="srv' + i + '"></div><div class="text-end ny-w-50"><strong class="text-' + status + '">' + s.cpu + '%</strong></div>';
      grid.appendChild(row);
      new ApexCharts(document.querySelector('#srv' + i), { chart: { type: 'bar', height: 30, sparkline: { enabled: true } }, series: [{ data }], plotOptions: { bar: { columnWidth: '70%' } }, colors: [status === 'danger' ? '#f43f5e' : status === 'warning' ? '#f59e0b' : '#22c55e'] }).render();
    });
  }
  document.getElementById('srvRefresh').addEventListener('click', buildServers);
  buildServers();

  // ===== KPI threshold =====
  new ApexCharts(document.querySelector('#kpiSpark'), {
    chart: { type: 'area', height: 80, sparkline: { enabled: true } },
    series: [{ data: [220, 232, 245, 238, 252, 248, 261, 256, 268, 274, 269, 262, 255, 248, 240] }],
    stroke: { curve: 'smooth', width: 2 },
    fill: { type: 'gradient', gradient: { opacityFrom: .4, opacityTo: 0 } },
    colors: ['#22c55e'],
    annotations: { yaxis: [{ y: 300, borderColor: '#f43f5e', strokeDashArray: 4, label: { borderColor: '#f43f5e', style: { color: '#fff', background: '#f43f5e' }, text: 'Threshold 300ms' } }] }
  }).render();

  // ===== Leaderboard =====
  const products = [
    { name: 'Wireless Headphones', icon: 'mdi-headphones', total: 12450, growth: 18.5, current: 1240, data: [820,840,890,910,950,1020,1080,1120,1180,1240] },
    { name: 'Smart Watch', icon: 'mdi-watch', total: 8920, growth: 24.2, current: 1080, data: [580,620,680,720,780,840,900,960,1020,1080] },
    { name: 'Mechanical Keyboard', icon: 'mdi-keyboard', total: 18450, growth: 8.1, current: 1850, data: [1620,1650,1680,1720,1750,1780,1810,1830,1840,1850] },
    { name: '4K Webcam', icon: 'mdi-camera', total: 6720, growth: -2.4, current: 580, data: [620,615,605,598,595,592,588,584,582,580] },
    { name: 'Gaming Mouse', icon: 'mdi-mouse', total: 14820, growth: 12.8, current: 1620, data: [1100,1180,1250,1320,1380,1450,1510,1560,1590,1620] },
    { name: 'USB Hub', icon: 'mdi-usb', total: 9650, growth: 6.5, current: 980, data: [820,840,860,880,900,920,940,960,970,980] }
  ];
  function renderLb() {
    const sortBy = document.getElementById('lbSort').value;
    const sorted = [...products].sort((a, b) => b[sortBy] - a[sortBy]);
    document.getElementById('lbBody').innerHTML = sorted.map((p, i) =>
      '<tr><td><i class="mdi ' + p.icon + ' fs-4 text-primary me-2"></i><strong>' + p.name + '</strong></td><td><div class="sx-b3a9e581" id="lb' + i + '"></div></td><td class="text-end fw-bold">' + p.total.toLocaleString() + '</td><td class="text-end"><span class="badge badge-soft-' + (p.growth >= 0 ? 'success' : 'danger') + '">' + (p.growth >= 0 ? '+' : '') + p.growth + '%</span></td></tr>'
    ).join('');
    sorted.forEach((p, i) => {
      new ApexCharts(document.querySelector('#lb' + i), { chart: { type: 'area', height: 32, sparkline: { enabled: true } }, series: [{ data: p.data }], stroke: { curve: 'smooth', width: 2 }, fill: { type: 'gradient', gradient: { opacityFrom: .4, opacityTo: 0 } }, colors: [p.growth >= 0 ? '#22c55e' : '#f43f5e'] }).render();
    });
  }
  document.getElementById('lbSort').addEventListener('change', renderLb);
  renderLb();

  // ===== CSS sparklines =====
  const cssMetrics = [
    { name: 'CPU', color: '#5b3df0', data: [30,42,58,52,68,72,84,76,82,90] },
    { name: 'Memory', color: '#22d3ee', data: [45,48,52,55,58,60,62,64,65,66] },
    { name: 'Network', color: '#14b8a6', data: [60,75,82,68,72,85,78,90,85,92] },
    { name: 'Disk IO', color: '#f59e0b', data: [25,28,32,35,40,38,42,45,48,52] },
    { name: 'Errors/s', color: '#f43f5e', data: [12,8,15,10,6,9,4,7,5,3] }
  ];
  document.getElementById('cssSparks').innerHTML = cssMetrics.map(m => {
    const max = Math.max(...m.data);
    return '<div class="d-flex align-items-center gap-3"><div class="small fw-bold ny-w-80">' + m.name + '</div><div class="css-bar flex-grow-1 sx-3b36a7e4">' +
      m.data.map(v => '<span style="height:' + (v / max * 100) + '%;background:' + m.color + '"></span>').join('') +
      '</div><div class="font-mono small fw-bold sx-26ea25b2">' + m.data[m.data.length - 1] + '</div></div>';
  }).join('');

  // ===== Activity stream =====
  const users = [
    { name: 'Alex Morgan', avatar: 'assets/images/avatars/avatar-03.jpg' },
    { name: 'Sarah Connor', avatar: 'assets/images/avatars/avatar-01.jpg' },
    { name: 'Mike Ross', avatar: 'assets/images/avatars/avatar-02.jpg' },
    { name: 'Harvey Specter', avatar: 'assets/images/avatars/avatar-04.jpg' },
    { name: 'Jenny Wilson', avatar: 'assets/images/avatars/avatar-05.jpg' }
  ];
  function actData() { return Array.from({length: 30}, () => r(0, 24)); }
  function renderAct() {
    const body = document.getElementById('actBody');
    body.innerHTML = '';
    users.forEach((u, i) => {
      const data = actData();
      const total = data.reduce((s, v) => s + v, 0);
      const streak = data.slice().reverse().findIndex(v => v === 0);
      const tr = document.createElement('tr');
      tr.innerHTML = '<td><img src="' + u.avatar + '" class="avatar-sm"></td><td><strong>' + u.name + '</strong></td><td><div class="sx-be72dffd" id="act' + i + '"></div></td><td class="fw-bold">' + total + '</td><td>' + r(20, 240) + ' min</td><td><span class="badge badge-soft-success">' + (streak === -1 ? 30 : streak) + '🔥</span></td>';
      body.appendChild(tr);
      new ApexCharts(document.querySelector('#act' + i), { chart: { type: 'bar', height: 32, sparkline: { enabled: true } }, series: [{ data }], plotOptions: { bar: { columnWidth: '70%' } }, colors: [colors[i % colors.length]] }).render();
    });
  }
  document.getElementById('addRow').addEventListener('click', () => {
    users.push({ name: 'New User ' + (users.length + 1), avatar: '1534528741775-53994a69daeb' });
    renderAct();
  });
  renderAct();
});

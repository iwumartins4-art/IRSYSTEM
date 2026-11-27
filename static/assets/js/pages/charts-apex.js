/* charts-apex.js — auto-extracted from inline <script> blocks of charts-apex.html */
document.addEventListener('DOMContentLoaded', () => {
  const prim = '#5b3df0', accent = '#22d3ee', success = '#14b8a6', warning = '#f59e0b', danger = '#f43f5e';
  new ApexCharts(document.querySelector('#apexLine'), { chart: { type:'line', height:300, toolbar:{show:false} }, series: [{ name:'Sales', data: [30,40,35,50,49,60,70,91,125]}], xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep']}, colors:[prim], stroke:{curve:'smooth',width:3}, markers:{size:5} }).render();
  new ApexCharts(document.querySelector('#apexArea'), { chart: { type:'area', height:300, toolbar:{show:false} }, series: [{ name:'Sessions', data:[34,40,28,52,42,68,49,80,72]}], xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep']}, colors:[accent], stroke:{curve:'smooth',width:2.5}, fill:{type:'gradient',gradient:{opacityFrom:.5,opacityTo:0}} }).render();
  new ApexCharts(document.querySelector('#apexBar'), { chart:{type:'bar',height:300,toolbar:{show:false}}, series:[{name:'Revenue',data:[44,55,57,62,78,84,89,95]}], xaxis:{categories:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug']}, colors:[prim], plotOptions:{bar:{borderRadius:6,columnWidth:'55%'}}, dataLabels:{enabled:false} }).render();
  new ApexCharts(document.querySelector('#apexDonut'), { chart:{type:'donut',height:300}, series:[44,28,18,10], labels:['Apple','Samsung','Google','Other'], colors:[prim,accent,success,warning], plotOptions:{pie:{donut:{size:'70%'}}}, dataLabels:{enabled:false}, legend:{position:'bottom'} }).render();
  new ApexCharts(document.querySelector('#apexRadial'), { chart:{type:'radialBar',height:300}, series:[78,62,48], labels:['A','B','C'], colors:[prim,accent,warning], plotOptions:{radialBar:{hollow:{size:'40%'}}}, legend:{show:true,position:'bottom'} }).render();
  new ApexCharts(document.querySelector('#apexMixed'), { chart:{type:'line',height:300,toolbar:{show:false}}, series:[{name:'Sales',type:'column',data:[44,55,57,62,78,84]},{name:'Forecast',type:'line',data:[50,60,65,70,75,85]}], stroke:{width:[0,3]}, xaxis:{categories:['Jan','Feb','Mar','Apr','May','Jun']}, colors:[prim,accent], plotOptions:{bar:{borderRadius:6,columnWidth:'50%'}} }).render();
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  const prim = '#5b3df0', accent = '#22d3ee', success = '#14b8a6', warning = '#f59e0b', danger = '#f43f5e', info = '#0ea5e9';

  // ===== Sales dashboard =====
  function genSeries(days) {
    const dates = [], rev = [], ord = [];
    const now = new Date(); now.setDate(now.getDate() - days);
    for (let i = 0; i < days; i++) {
      now.setDate(now.getDate() + 1);
      dates.push(now.toISOString().split('T')[0]);
      rev.push(Math.round(800 + Math.sin(i / 4) * 400 + Math.random() * 600));
      ord.push(Math.round(20 + Math.sin(i / 4) * 12 + Math.random() * 18));
    }
    return { dates, rev, ord };
  }
  let dashChart;
  function buildDash(days) {
    const d = genSeries(days);
    const totalRev = d.rev.reduce((s, v) => s + v, 0);
    const totalOrd = d.ord.reduce((s, v) => s + v, 0);
    document.getElementById('kpiRev').textContent = '$' + totalRev.toLocaleString();
    document.getElementById('kpiOrd').textContent = totalOrd.toLocaleString();
    document.getElementById('kpiCust').textContent = Math.round(totalOrd * 0.7).toLocaleString();
    document.getElementById('kpiAvg').textContent = '$' + Math.round(totalRev / totalOrd);
    document.getElementById('kpiRevD').textContent = '+' + Math.floor(Math.random() * 18 + 5) + '%';
    document.getElementById('kpiOrdD').textContent = '+' + Math.floor(Math.random() * 14 + 3) + '%';
    document.getElementById('kpiCustD').textContent = '+' + Math.floor(Math.random() * 22 + 6) + '%';
    document.getElementById('kpiAvgD').textContent = '+' + Math.floor(Math.random() * 8 + 1) + '%';
    if (dashChart) dashChart.destroy();
    dashChart = new ApexCharts(document.querySelector('#dashChart'), {
      chart: { type: 'area', height: 340, toolbar: { show: true, tools: { download: true, zoom: true, reset: true } }, zoom: { enabled: true } },
      series: [{ name: 'Revenue', data: d.rev }, { name: 'Orders × 30', data: d.ord.map(v => v * 30) }],
      xaxis: { type: 'datetime', categories: d.dates },
      colors: [prim, info], stroke: { curve: 'smooth', width: 2.5 },
      fill: { type: 'gradient', gradient: { opacityFrom: .5, opacityTo: 0 } },
      legend: { position: 'top', horizontalAlign: 'right' },
      tooltip: { x: { format: 'MMM dd, yyyy' } }
    });
    dashChart.render();
  }
  document.querySelectorAll('#dashRange button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#dashRange button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    buildDash(+b.dataset.r);
  }));
  buildDash(7);

  // ===== Live chart =====
  let liveTimer = null, liveTick = 0, liveData = Array.from({length: 20}, () => Math.round(40 + Math.random() * 30));
  const liveChart = new ApexCharts(document.querySelector('#liveChart'), {
    chart: { type: 'line', height: 300, animations: { enabled: true, easing: 'linear', dynamicAnimation: { speed: 1000 } }, toolbar: { show: false } },
    series: [{ name: 'CPU %', data: liveData }],
    xaxis: { labels: { show: false } },
    yaxis: { min: 0, max: 100 },
    colors: [success], stroke: { curve: 'smooth', width: 3 },
    markers: { size: 0 },
    grid: { borderColor: 'rgba(0,0,0,.05)' }
  });
  liveChart.render();
  document.getElementById('liveToggle').addEventListener('click', e => {
    const dot = document.getElementById('liveDot'); const status = document.getElementById('liveStatus');
    if (liveTimer) {
      clearInterval(liveTimer); liveTimer = null;
      e.currentTarget.innerHTML = '<i class="mdi mdi-play me-1"></i>Start';
      e.currentTarget.className = 'btn btn-soft-success btn-sm';
      dot.classList.remove('live'); status.textContent = 'Paused';
    } else {
      e.currentTarget.innerHTML = '<i class="mdi mdi-pause me-1"></i>Pause';
      e.currentTarget.className = 'btn btn-soft-warning btn-sm';
      dot.classList.add('live'); status.textContent = 'Live streaming';
      liveTimer = setInterval(() => {
        liveTick++;
        liveData.shift();
        liveData.push(Math.round(40 + Math.random() * 50 + Math.sin(liveTick / 4) * 15));
        liveChart.updateSeries([{ data: liveData }]);
        document.getElementById('liveTick').textContent = liveTick;
      }, 1200);
    }
  });

  // ===== Comparison toggle =====
  const cmpData2025 = [120, 145, 178, 210, 245, 268, 285, 312, 348, 380, 410, 445];
  const cmpData2026 = [142, 168, 195, 248, 282, 315, 348, 380, 412, 458, 510, 560];
  let cmpChart;
  function buildCmp(type) {
    if (cmpChart) cmpChart.destroy();
    cmpChart = new ApexCharts(document.querySelector('#cmpChart'), {
      chart: { type, height: 300, toolbar: { show: false }, stacked: false },
      series: [{ name: '2025', data: cmpData2025 }, { name: '2026', data: cmpData2026 }],
      xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] },
      colors: [prim, info],
      stroke: { curve: 'smooth', width: type === 'bar' ? 0 : 3 },
      fill: type === 'area' ? { type: 'gradient', gradient: { opacityFrom: .5, opacityTo: 0 } } : { opacity: 1 },
      plotOptions: { bar: { borderRadius: 6, columnWidth: '55%' } },
      legend: { position: 'top' }, dataLabels: { enabled: false }
    });
    cmpChart.render();
    const t2025 = cmpData2025.reduce((s, v) => s + v, 0), t2026 = cmpData2026.reduce((s, v) => s + v, 0);
    document.getElementById('cmp2025').textContent = '$' + t2025 + 'k';
    document.getElementById('cmp2026').textContent = '$' + t2026 + 'k';
    document.getElementById('cmpGrowth').textContent = '+' + Math.round((t2026 - t2025) / t2025 * 100) + '%';
  }
  document.querySelectorAll('#cmpType button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#cmpType button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    buildCmp(b.dataset.t);
  }));
  buildCmp('bar');

  // ===== Heatmap =====
  let heatChart;
  function buildHeat(yearOffset = 0) {
    const series = []; let total = 0;
    const weekdays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    weekdays.forEach(d => {
      const data = [];
      for (let w = 1; w <= 18; w++) {
        const v = Math.floor(Math.random() * 30);
        total += v;
        data.push({ x: 'W' + w, y: v });
      }
      series.push({ name: d, data });
    });
    document.getElementById('hmTotal').textContent = total;
    if (heatChart) heatChart.destroy();
    heatChart = new ApexCharts(document.querySelector('#apexHeat'), {
      chart: { type: 'heatmap', height: 300, toolbar: { show: false } },
      series, colors: [prim],
      plotOptions: { heatmap: { radius: 4, colorScale: { ranges: [{ from: 0, to: 5, color: '#e0e7ff' }, { from: 6, to: 15, color: '#a5b4fc' }, { from: 16, to: 22, color: '#6366f1' }, { from: 23, to: 30, color: '#4338ca' }] } } },
      dataLabels: { enabled: false }, xaxis: { labels: { show: false } }
    });
    heatChart.render();
  }
  document.getElementById('hmYear').addEventListener('change', buildHeat);
  buildHeat();

  // ===== Radar =====
  const radarData = {
    alex: { name: 'Alex Morgan', data: [88, 92, 78, 95, 70, 82], color: prim },
    sarah: { name: 'Sarah Connor', data: [95, 78, 88, 70, 92, 85], color: info },
    mike: { name: 'Mike Ross', data: [72, 85, 92, 78, 80, 95], color: warning }
  };
  let radarChart;
  function buildRadar(person) {
    const p = radarData[person];
    if (radarChart) radarChart.destroy();
    radarChart = new ApexCharts(document.querySelector('#apexRadar'), {
      chart: { type: 'radar', height: 300, toolbar: { show: false } },
      series: [{ name: p.name, data: p.data }],
      labels: ['Design','Code','Comms','Strategy','Tools','Leadership'],
      colors: [p.color], fill: { opacity: .35 }, stroke: { width: 2 }, markers: { size: 4 }
    });
    radarChart.render();
  }
  document.getElementById('radarPerson').addEventListener('change', e => buildRadar(e.target.value));
  buildRadar('alex');

  // ===== Bubble =====
  new ApexCharts(document.querySelector('#apexBubble'), {
    chart: { type: 'bubble', height: 300, toolbar: { show: false } },
    series: [
      { name: 'Premium', data: [[80, 85, 35], [120, 90, 28], [150, 78, 22]] },
      { name: 'Mid-range', data: [[45, 65, 45], [55, 70, 52], [70, 60, 38]] },
      { name: 'Budget', data: [[15, 40, 60], [25, 50, 68], [30, 45, 55]] }
    ],
    colors: [prim, info, warning], xaxis: { title: { text: 'Price' } }, yaxis: { title: { text: 'Quality' } },
    fill: { opacity: .7 }, dataLabels: { enabled: false }
  }).render();

  // ===== Funnel =====
  new ApexCharts(document.querySelector('#apexFunnel'), {
    chart: { type: 'bar', height: 300, toolbar: { show: false } },
    series: [{ name: 'Conversions', data: [12450, 8920, 4680, 2340, 980, 412] }],
    xaxis: { categories: ['Visitors','Sign-up','Activated','Trial','Paid','Power user'] },
    plotOptions: { bar: { horizontal: true, borderRadius: 6, distributed: true } },
    colors: ['#5b3df0','#7c3aed','#a855f7','#c084fc','#d8b4fe','#e9d5ff'],
    dataLabels: { enabled: true, formatter: v => v.toLocaleString() }, legend: { show: false }
  }).render();

  // ===== Stepline =====
  const stepData = Array.from({length: 18}, (_, i) => Math.round(40 + Math.sin(i / 3) * 25 + Math.random() * 15));
  new ApexCharts(document.querySelector('#apexStep'), {
    chart: { type: 'line', height: 300, toolbar: { show: false } },
    series: [{ name: 'Latency ms', data: stepData }],
    xaxis: { categories: stepData.map((_, i) => i + 1) },
    stroke: { curve: 'stepline', width: 3 }, colors: [danger]
  }).render();
  document.getElementById('stMin').textContent = Math.min(...stepData);
  document.getElementById('stMax').textContent = Math.max(...stepData);
  document.getElementById('stAvg').textContent = Math.round(stepData.reduce((s, v) => s + v, 0) / stepData.length);
  document.getElementById('stNow').textContent = stepData[stepData.length - 1];

  // ===== Multi-series with filters =====
  const allSeries = [
    { name: 'Revenue', data: [120, 145, 178, 210, 245, 268, 285, 312, 348, 380, 410, 445], color: prim },
    { name: 'Profit', data: [45, 58, 72, 88, 102, 115, 124, 138, 152, 168, 184, 198], color: info },
    { name: 'Costs', data: [75, 87, 106, 122, 143, 153, 161, 174, 196, 212, 226, 247], color: warning },
    { name: 'Forecast', data: [125, 152, 185, 218, 254, 278, 295, 322, 358, 392, 422, 458], color: success }
  ];
  let msChart;
  function buildMs() {
    const active = [...document.querySelectorAll('#msFilters button.active')].map(b => +b.dataset.s);
    const visible = allSeries.filter((_, i) => active.includes(i));
    if (msChart) msChart.destroy();
    msChart = new ApexCharts(document.querySelector('#msChart'), {
      chart: { type: 'line', height: 360, toolbar: { show: true } },
      series: visible.map(s => ({ name: s.name, data: s.data })),
      colors: visible.map(s => s.color),
      xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] },
      stroke: { curve: 'smooth', width: 3 }, markers: { size: 5 },
      legend: { position: 'top' }
    });
    msChart.render();
  }
  document.querySelectorAll('#msFilters button').forEach(b => b.addEventListener('click', () => {
    b.classList.toggle('active'); buildMs();
  }));
  buildMs();
});

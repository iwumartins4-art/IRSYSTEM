/* Nyvora — eCommerce Dashboard charts */
(function () {
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  const prim = cssVar('--ny-primary') || '#5b3df0';
  const accent = '#22d3ee', success = '#14b8a6', warning = '#f59e0b', danger = '#f43f5e', info = '#0ea5e9';

  document.addEventListener('DOMContentLoaded', () => {
    // Sales vs Target - combined bar+line
    new ApexCharts(document.querySelector('#ecChartSales'), {
      chart: { height: 340, type: 'line', toolbar: { show: false }, fontFamily: 'Inter' },
      series: [
        { name: 'Sales', type: 'column', data: [44,55,57,62,78,84,89,95,88,92,98,105] },
        { name: 'Target', type: 'line', data: [50,60,65,70,75,80,85,90,92,95,100,105] }
      ],
      stroke: { width: [0, 3], curve: 'smooth' },
      xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] },
      yaxis: { labels: { formatter: v => '$' + v + 'K' } },
      colors: [prim, accent],
      plotOptions: { bar: { borderRadius: 6, columnWidth: '45%' } },
      dataLabels: { enabled: false },
      legend: { position: 'top', horizontalAlign: 'right' },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4 },
      fill: { type: ['solid','solid'] },
      markers: { size: [0, 5] }
    }).render();

    // Channels donut
    new ApexCharts(document.querySelector('#ecChartChannels'), {
      chart: { type: 'donut', height: 200, fontFamily: 'Inter' },
      series: [56.9, 25.8, 12.3, 5.0],
      labels: ['Online','Retail','Marketplace','Social'],
      colors: [prim, info, success, warning],
      legend: { show: false },
      stroke: { width: 3, colors: [cssVar('--ny-card')] },
      dataLabels: { enabled: false },
      plotOptions: { pie: { donut: { size: '70%', labels: { show: true, value: { fontSize: '20px', fontWeight: 800, color: cssVar('--ny-heading') }, total: { show: true, label: 'Channels', color: cssVar('--ny-muted') } } } } }
    }).render();

    // Revenue by category - horizontal bar
    new ApexCharts(document.querySelector('#ecChartCategory'), {
      chart: { type: 'bar', height: 300, toolbar: { show: false }, fontFamily: 'Inter' },
      series: [{ name: 'Revenue', data: [28400, 21200, 18900, 14500, 11800, 9200] }],
      xaxis: { categories: ['Electronics','Apparel','Home','Beauty','Sports','Books'], labels: { formatter: v => '$' + (v/1000) + 'K' } },
      colors: [prim],
      plotOptions: { bar: { borderRadius: 8, horizontal: true, barHeight: '60%', distributed: true } },
      colors: [prim, accent, success, warning, danger, '#8b5cf6'],
      dataLabels: { enabled: true, formatter: v => '$' + (v/1000).toFixed(1) + 'K', style: { fontSize: '11px', fontWeight: 700, colors: ['#fff'] }, offsetX: -20 },
      legend: { show: false },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4 }
    }).render();
  });
})();

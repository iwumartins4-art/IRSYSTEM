/* Nyvora — Finance Dashboard charts */
(function () {
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  const prim = cssVar('--ny-primary') || '#5b3df0';
  const accent = '#22d3ee', success = '#14b8a6', warning = '#f59e0b', danger = '#f43f5e', info = '#0ea5e9';

  document.addEventListener('DOMContentLoaded', () => {
    new ApexCharts(document.querySelector('#finCash'), {
      chart: { type: 'bar', height: 410, toolbar: { show: false }, fontFamily: 'Inter' },
      series: [
        { name: 'Income', data: [4400, 5500, 5700, 6200, 7800, 8400, 8940, 9200, 8800] },
        { name: 'Expense', data: [2800, 3100, 2900, 3400, 3800, 3200, 3210, 3500, 3300] }
      ],
      xaxis: {
        categories: ['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'],
        axisBorder: { show: false }, axisTicks: { show: false },
        labels: { style: { colors: cssVar('--ny-muted'), fontSize: '11px' } }
      },
      yaxis: { labels: { formatter: v => '$' + (v/1000).toFixed(0) + 'K', style: { colors: cssVar('--ny-muted') } } },
      colors: [success, danger],
      plotOptions: { bar: { borderRadius: 5, columnWidth: '55%', borderRadiusApplication: 'end' } },
      dataLabels: { enabled: false },
      legend: { position: 'top', horizontalAlign: 'right' },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4 },
      tooltip: { shared: true, intersect: false, y: { formatter: v => '$' + v.toLocaleString() } }
    }).render();

    // Mini Net Worth — sparkline area
    new ApexCharts(document.querySelector('#finMiniNet'), {
      chart: { type: 'area', height: 80, sparkline: { enabled: true }, fontFamily: 'Inter' },
      series: [{ name: 'Net Worth', data: [62100, 65300, 68800, 71200, 74500, 76900, 79400, 81600, 84210] }],
      stroke: { curve: 'smooth', width: 2.5 },
      fill: { type: 'gradient', gradient: { opacityFrom: .45, opacityTo: 0 } },
      colors: [prim],
      tooltip: { x: { show: false }, y: { formatter: v => '$' + v.toLocaleString() } }
    }).render();

    // Mini Top Categories — horizontal bars
    new ApexCharts(document.querySelector('#finMiniCat'), {
      chart: { type: 'bar', height: 80, sparkline: { enabled: true }, fontFamily: 'Inter' },
      series: [{ data: [1280, 620, 380, 285, 220] }],
      plotOptions: { bar: { horizontal: true, borderRadius: 3, barHeight: '70%', distributed: true } },
      colors: [prim, success, warning, info, danger],
      dataLabels: { enabled: false },
      xaxis: { categories: ['Housing','Food','Transport','Fun','Other'] },
      tooltip: { x: { show: false }, y: { formatter: v => '$' + v } }
    }).render();

    // Mini Weekly Spending — bar
    new ApexCharts(document.querySelector('#finMiniWeek'), {
      chart: { type: 'bar', height: 80, sparkline: { enabled: true }, fontFamily: 'Inter' },
      series: [{ data: [142, 88, 156, 92, 218, 84, 62] }],
      plotOptions: { bar: { borderRadius: 3, columnWidth: '55%' } },
      colors: [success],
      dataLabels: { enabled: false },
      xaxis: { categories: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
      tooltip: { x: { show: false }, y: { formatter: v => '$' + v } }
    }).render();

    new ApexCharts(document.querySelector('#finSpending'), {
      chart: { type: 'donut', height: 230, fontFamily: 'Inter' },
      series: [40, 25, 15, 12, 8],
      labels: ['Housing','Food','Transport','Entertainment','Other'],
      colors: [prim, success, warning, info, danger],
      stroke: { width: 3, colors: [cssVar('--ny-card')] },
      dataLabels: { enabled: false },
      plotOptions: { pie: { donut: { size: '72%', labels: { show: true, value: { fontSize: '20px', fontWeight: 800, color: cssVar('--ny-heading'), formatter: v => v + '%' }, total: { show: true, label: 'Total Spent', color: cssVar('--ny-muted'), formatter: () => '$3,210' } } } } },
      legend: { position: 'bottom', fontSize: '12px' }
    }).render();
  });
})();

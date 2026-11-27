/* Nyvora — SaaS Dashboard charts */
(function () {
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  const prim = cssVar('--ny-primary') || '#5b3df0';
  const accent = '#22d3ee', success = '#14b8a6', warning = '#f59e0b', danger = '#f43f5e';

  document.addEventListener('DOMContentLoaded', () => {
    new ApexCharts(document.querySelector('#saasMrr'), {
      chart: { type: 'area', height: 320, toolbar: { show: false }, fontFamily: 'Inter' },
      series: [{ name: 'MRR', data: [12500, 15200, 18400, 22100, 26800, 31500, 36200, 41800, 48750] }],
      xaxis: { categories: ['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'] },
      yaxis: { labels: { formatter: v => '$' + (v/1000).toFixed(0) + 'K' } },
      colors: [prim],
      stroke: { curve: 'smooth', width: 3 },
      fill: { type: 'gradient', gradient: { opacityFrom: .5, opacityTo: 0 } },
      dataLabels: { enabled: false },
      markers: { size: 5, hover: { size: 7 } },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4 }
    }).render();

    new ApexCharts(document.querySelector('#saasPlans'), {
      chart: { type: 'donut', height: 200, fontFamily: 'Inter' },
      series: [4200, 2840, 1080, 332],
      labels: ['Free','Pro','Business','Enterprise'],
      colors: ['#cbd5e1', prim, success, warning],
      stroke: { width: 3, colors: [cssVar('--ny-card')] },
      dataLabels: { enabled: false },
      plotOptions: { pie: { donut: { size: '70%', labels: { show: true, value: { fontSize: '20px', fontWeight: 800, color: cssVar('--ny-heading') }, total: { show: true, label: 'Total Users', color: cssVar('--ny-muted'), formatter: () => '8,452' } } } } },
      legend: { show: false }
    }).render();

    new ApexCharts(document.querySelector('#saasAudience'), {
      chart: { type: 'line', height: 280, toolbar: { show: false }, fontFamily: 'Inter' },
      series: [
        { name: 'Followers', data: [1200, 1850, 2400, 3100, 3850, 4750] },
        { name: 'Subscribers', data: [800, 1100, 1400, 1820, 2300, 2840] }
      ],
      xaxis: { categories: ['Oct','Nov','Dec','Jan','Feb','Mar'] },
      colors: [prim, accent],
      stroke: { curve: 'smooth', width: 3 },
      markers: { size: 5 },
      legend: { position: 'top', horizontalAlign: 'right' },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4 }
    }).render();

    new ApexCharts(document.querySelector('#saasEmail'), {
      chart: { type: 'bar', height: 280, toolbar: { show: false }, fontFamily: 'Inter' },
      series: [
        { name: 'Opens', data: [42, 48, 52, 58, 62, 65] },
        { name: 'Clicks', data: [18, 22, 25, 28, 32, 35] }
      ],
      xaxis: { categories: ['Oct','Nov','Dec','Jan','Feb','Mar'] },
      yaxis: { labels: { formatter: v => v + '%' } },
      colors: [prim, accent],
      plotOptions: { bar: { borderRadius: 6, columnWidth: '50%' } },
      dataLabels: { enabled: false },
      legend: { position: 'top', horizontalAlign: 'right' },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4 }
    }).render();
  });
})();

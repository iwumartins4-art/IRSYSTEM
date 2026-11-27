/* Nyvora — CRM Dashboard charts */
(function () {
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  const prim = cssVar('--ny-primary') || '#5b3df0';
  const accent = '#22d3ee', success = '#14b8a6', warning = '#f59e0b', danger = '#f43f5e';

  document.addEventListener('DOMContentLoaded', () => {
    new ApexCharts(document.querySelector('#crmPipeline'), {
      chart: { type: 'bar', height: 320, stacked: true, toolbar: { show: false }, fontFamily: 'Inter' },
      series: [
        { name: 'Lead', data: [44, 55, 41, 67, 22, 43] },
        { name: 'Qualified', data: [13, 23, 20, 8, 13, 27] },
        { name: 'Proposal', data: [11, 17, 15, 15, 21, 14] },
        { name: 'Won', data: [21, 7, 25, 13, 22, 8] }
      ],
      xaxis: { categories: ['Oct','Nov','Dec','Jan','Feb','Mar'] },
      colors: ['#cbd5e1', accent, warning, success],
      plotOptions: { bar: { borderRadius: 6, columnWidth: '55%' } },
      legend: { position: 'top', horizontalAlign: 'right' },
      dataLabels: { enabled: false },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4 }
    }).render();

    new ApexCharts(document.querySelector('#crmWinLost'), {
      chart: { type: 'donut', height: 240, fontFamily: 'Inter' },
      series: [68, 32],
      labels: ['Won', 'Lost'],
      colors: [success, danger],
      legend: { show: false },
      stroke: { width: 3, colors: [cssVar('--ny-card')] },
      dataLabels: { enabled: false },
      plotOptions: { pie: { donut: { size: '72%', labels: { show: true, value: { fontSize: '22px', fontWeight: 800, color: cssVar('--ny-heading'), formatter: v => v + '%' }, total: { show: true, label: 'Win Rate', color: cssVar('--ny-muted'), formatter: () => '68%' } } } } }
    }).render();
  });
})();

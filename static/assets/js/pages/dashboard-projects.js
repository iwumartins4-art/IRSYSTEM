/* Nyvora — Projects Dashboard charts */
(function () {
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  const prim = cssVar('--ny-primary') || '#5b3df0';
  const accent = '#22d3ee', success = '#14b8a6', warning = '#f59e0b', danger = '#f43f5e';

  document.addEventListener('DOMContentLoaded', () => {
    new ApexCharts(document.querySelector('#prjWorkload'), {
      chart: { type: 'bar', height: 340, stacked: true, toolbar: { show: false }, fontFamily: 'Inter' },
      series: [
        { name: 'Done', data: [12, 8, 14, 10, 9, 15, 11] },
        { name: 'In Progress', data: [5, 7, 6, 8, 4, 6, 5] },
        { name: 'Backlog', data: [3, 4, 2, 5, 9, 4, 12] }
      ],
      xaxis: { categories: ['Alex','Sarah','Mike','Harvey','Jenny','Robert','Linda'] },
      colors: [success, prim, warning],
      plotOptions: { bar: { borderRadius: 6, columnWidth: '50%' } },
      legend: { position: 'top', horizontalAlign: 'right' },
      dataLabels: { enabled: false },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4 }
    }).render();

    new ApexCharts(document.querySelector('#prjBurn'), {
      chart: { type: 'line', height: 340, toolbar: { show: false }, fontFamily: 'Inter' },
      series: [
        { name: 'Ideal', data: [200, 180, 160, 140, 120, 100, 80, 60, 40, 20, 0] },
        { name: 'Actual', data: [200, 192, 175, 168, 155, 138, 118, 95, 70, 42, 18] }
      ],
      xaxis: { categories: ['D1','D2','D3','D4','D5','D6','D7','D8','D9','D10','D11'] },
      colors: ['#cbd5e1', prim],
      stroke: { curve: 'smooth', width: [2, 3], dashArray: [5, 0] },
      markers: { size: [0, 4] },
      dataLabels: { enabled: false },
      legend: { position: 'top', horizontalAlign: 'right' },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4 }
    }).render();
  });
})();

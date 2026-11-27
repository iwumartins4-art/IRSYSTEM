/* Nyvora — Analytics Dashboard charts */
(function () {
  'use strict';
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  const prim = cssVar('--ny-primary') || '#5b3df0';
  const accent = '#22d3ee', success = '#14b8a6', warning = '#f59e0b', danger = '#f43f5e', info = '#0ea5e9';

  function renderAll() {
    // Hero spark - dual area
    new ApexCharts(document.querySelector('#heroSpark'), {
      chart: { type: 'area', height: 120, sparkline: { enabled: true }, fontFamily: 'Inter' },
      series: [
        { name: 'Visitors', data: [3200,3850,4120,3980,4520,5180,4890,5340,5780,5210,6020,6480,5980,6420,6850] },
        { name: 'Page Views', data: [4800,5320,5890,5640,6580,7200,6890,7620,8120,7480,8420,9020,8650,9180,9650] }
      ],
      stroke: { curve: 'smooth', width: 2.5 },
      colors: ['#ffffff', accent],
      fill: { type: 'gradient', gradient: { shadeIntensity: 0, opacityFrom: .35, opacityTo: 0 } },
      tooltip: { theme: 'dark', x: { show: false } }
    }).render();

    // Traffic chart — bar
    new ApexCharts(document.querySelector('#chartTraffic'), {
      chart: { type: 'bar', height: 340, toolbar: { show: false }, fontFamily: 'Inter', stacked: false },
      series: [
        { name: 'Sessions',   data: [2840, 3120, 3650, 3420, 4150, 4480, 5120, 4980, 5320, 5780, 6240, 6480, 6890, 7120] },
        { name: 'Page Views', data: [4150, 4480, 5320, 5180, 6240, 6890, 7820, 7480, 8120, 8780, 9420, 9890, 10240, 10520] }
      ],
      xaxis: {
        categories: ['Mar 1','Mar 3','Mar 5','Mar 7','Mar 9','Mar 11','Mar 13','Mar 15','Mar 17','Mar 19','Mar 21','Mar 23','Mar 25','Mar 27'],
        axisBorder: { show: false }, axisTicks: { show: false },
        labels: { style: { colors: cssVar('--ny-muted'), fontSize: '11px' } }
      },
      yaxis: { labels: { style: { colors: cssVar('--ny-muted') } } },
      colors: [prim, accent],
      plotOptions: { bar: { borderRadius: 4, columnWidth: '55%', borderRadiusApplication: 'end' } },
      dataLabels: { enabled: false },
      grid: { borderColor: cssVar('--ny-border-soft'), strokeDashArray: 4, padding: { left: 0, right: 0 } },
      legend: { position: 'top', horizontalAlign: 'right', markers: { width: 10, height: 10, radius: 5 } },
      tooltip: { shared: true, intersect: false }
    }).render();

    // Traffic sources donut
    new ApexCharts(document.querySelector('#chartSources'), {
      chart: { type: 'donut', height: 240, fontFamily: 'Inter' },
      series: [42, 28, 18, 12],
      labels: ['Organic','Direct','Social','Referral'],
      colors: [prim, accent, danger, warning],
      legend: { show: false },
      stroke: { width: 3, colors: [cssVar('--ny-card')] },
      dataLabels: { enabled: false },
      plotOptions: { pie: { donut: { size: '72%', labels: { show: true, total: { show: true, label: 'Sources', color: cssVar('--ny-muted'), fontSize: '11px', fontWeight: 600 }, value: { fontSize: '22px', color: cssVar('--ny-heading'), fontWeight: 800, formatter: () => '4 ch.' } } } } }
    }).render();

    // Devices donut
    new ApexCharts(document.querySelector('#chartDevices'), {
      chart: { type: 'donut', height: 200, fontFamily: 'Inter' },
      series: [58, 34, 8],
      labels: ['Desktop','Mobile','Tablet'],
      colors: [prim, success, warning],
      legend: { show: false },
      stroke: { width: 3, colors: [cssVar('--ny-card')] },
      dataLabels: { enabled: false },
      plotOptions: { pie: { donut: { size: '68%' } } }
    }).render();

    // Live spark
    new ApexCharts(document.querySelector('#liveSpark'), {
      chart: { type: 'area', height: 80, sparkline: { enabled: true } },
      series: [{ data: [820, 920, 1050, 1180, 1240, 1300, 1180, 1290, 1247] }],
      stroke: { curve: 'smooth', width: 2.5 },
      colors: ['#ffffff'],
      fill: { type: 'gradient', gradient: { opacityFrom: .45, opacityTo: 0 } },
      tooltip: { theme: 'dark', x: { show: false } }
    }).render();

    // Goals chart - radial bar
    new ApexCharts(document.querySelector('#chartGoals'), {
      chart: { type: 'radialBar', height: 300, fontFamily: 'Inter' },
      series: [88, 64, 72, 42],
      labels: ['Signups','Demo Booked','Email Capture','Purchase'],
      colors: [prim, accent, success, warning],
      plotOptions: {
        radialBar: {
          hollow: { size: '32%' }, track: { background: cssVar('--ny-hover') },
          dataLabels: {
            name: { fontSize: '13px', color: cssVar('--ny-muted'), fontWeight: 600 },
            value: { fontSize: '20px', fontWeight: 800, color: cssVar('--ny-heading') },
            total: { show: true, label: 'Avg', color: cssVar('--ny-muted'), formatter: () => '66.5%' }
          },
          barLabels: { enabled: true, fontSize: '12px', useSeriesColors: false }
        }
      },
      legend: { show: true, position: 'bottom', fontSize: '12px' }
    }).render();
  }

  document.addEventListener('DOMContentLoaded', renderAll);
})();

/* charts-echarts.js — auto-extracted from inline <script> blocks of charts-echarts.html */
document.addEventListener('DOMContentLoaded', () => {
  const prim = '#5b3df0';
  echarts.init(document.getElementById('ecLine')).setOption({ tooltip:{}, xAxis:{type:'category',data:['Mon','Tue','Wed','Thu','Fri','Sat','Sun']}, yAxis:{type:'value'}, series:[{name:'Visits',data:[820,932,901,934,1290,1330,1320],type:'line',smooth:true,itemStyle:{color:prim},areaStyle:{color:prim+'33'}}] });
  echarts.init(document.getElementById('ecBar')).setOption({ tooltip:{}, xAxis:{type:'category',data:['A','B','C','D','E','F']}, yAxis:{type:'value'}, series:[{data:[120,200,150,80,70,110],type:'bar',itemStyle:{color:prim,borderRadius:[4,4,0,0]}}] });
  echarts.init(document.getElementById('ecPie')).setOption({ tooltip:{trigger:'item'}, legend:{bottom:0}, series:[{name:'Access',type:'pie',radius:['40%','70%'],data:[{value:1048,name:'Search'},{value:735,name:'Direct'},{value:580,name:'Email'},{value:484,name:'Social'},{value:300,name:'Video'}],itemStyle:{borderRadius:6}}] });
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  const palette = ['#5b3df0', '#22d3ee', '#14b8a6', '#f59e0b', '#f43f5e', '#0ea5e9', '#8b5cf6'];

  // ===== Stacked area with zoom =====
  const stackEl = document.getElementById('ecStack');
  const stackChart = echarts.init(stackEl);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const baseStack = {
    color: palette,
    tooltip: { trigger: 'axis' },
    legend: { top: 0 },
    grid: { left: 40, right: 20, top: 40, bottom: 60 },
    xAxis: { type: 'category', boundaryGap: false, data: months },
    yAxis: { type: 'value' },
    dataZoom: [{ type: 'slider', height: 22, bottom: 8 }, { type: 'inside' }],
    toolbox: { feature: { dataZoom: { yAxisIndex: 'none' }, restore: {}, saveAsImage: {} } },
    brush: { toolbox: ['rect', 'polygon', 'clear'], xAxisIndex: 0 },
    series: ['Email','Social','Direct','Search','Referral'].map((name, i) => ({
      name, type: 'line', stack: 'all', smooth: true, areaStyle: {}, emphasis: { focus: 'series' },
      data: months.map((_, m) => Math.round(120 + Math.sin(m / 3 + i) * 80 + Math.random() * 60))
    }))
  };
  stackChart.setOption(baseStack);
  document.getElementById('ecMode1').addEventListener('click', () => {
    document.getElementById('ecMode1').classList.add('active'); document.getElementById('ecMode2').classList.remove('active');
    stackChart.setOption({ series: baseStack.series.map(s => ({ ...s, stack: 'all' })) });
  });
  document.getElementById('ecMode2').addEventListener('click', () => {
    document.getElementById('ecMode2').classList.add('active'); document.getElementById('ecMode1').classList.remove('active');
    stackChart.setOption({ series: baseStack.series.map(s => ({ ...s, stack: 'all' })) });
    // Re-render as stream (smooth)
    stackChart.setOption({ series: baseStack.series.map(s => ({ ...s, smooth: true, stack: 'all', areaStyle: { opacity: 0.7 } })) });
  });

  // ===== Gauge cluster =====
  echarts.init(document.getElementById('ecGauge')).setOption({
    series: [
      { type: 'gauge', radius: '95%', startAngle: 220, endAngle: -40,
        progress: { show: true, width: 14, itemStyle: { color: '#5b3df0' } },
        axisLine: { lineStyle: { width: 14 } }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
        pointer: { show: false }, anchor: { show: false },
        title: { offsetCenter: [0, '60%'], fontSize: 12, color: '#94a3b8' },
        detail: { valueAnimation: true, formatter: '{value}%', fontSize: 28, fontWeight: 700, color: '#5b3df0', offsetCenter: [0, '0%'] },
        data: [{ value: 74, name: 'CPU Usage' }]
      },
      { type: 'gauge', radius: '60%', startAngle: 220, endAngle: -40, center: ['25%', '85%'],
        progress: { show: true, width: 8, itemStyle: { color: '#22d3ee' } },
        axisLine: { lineStyle: { width: 8 } }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
        pointer: { show: false }, anchor: { show: false },
        title: { offsetCenter: [0, '75%'], fontSize: 10 },
        detail: { fontSize: 14, fontWeight: 700, color: '#22d3ee', formatter: '{value}%', offsetCenter: [0, '0%'] },
        data: [{ value: 58, name: 'Memory' }]
      },
      { type: 'gauge', radius: '60%', startAngle: 220, endAngle: -40, center: ['75%', '85%'],
        progress: { show: true, width: 8, itemStyle: { color: '#f59e0b' } },
        axisLine: { lineStyle: { width: 8 } }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
        pointer: { show: false }, anchor: { show: false },
        title: { offsetCenter: [0, '75%'], fontSize: 10 },
        detail: { fontSize: 14, fontWeight: 700, color: '#f59e0b', formatter: '{value}%', offsetCenter: [0, '0%'] },
        data: [{ value: 92, name: 'Disk' }]
      }
    ]
  });

  // ===== Sunburst =====
  echarts.init(document.getElementById('ecSunburst')).setOption({
    series: {
      type: 'sunburst', radius: ['15%', '92%'], itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
      label: { rotate: 'tangential' },
      data: [
        { name: 'Sales', value: 100, itemStyle: { color: palette[0] }, children: [
          { name: 'Domestic', value: 70, children: [{ name: 'B2B', value: 40 }, { name: 'B2C', value: 30 }] },
          { name: 'Int\'l', value: 30, children: [{ name: 'Europe', value: 18 }, { name: 'APAC', value: 12 }] }
        ] },
        { name: 'Marketing', value: 60, itemStyle: { color: palette[1] }, children: [
          { name: 'Paid', value: 35, children: [{ name: 'Google', value: 20 }, { name: 'Meta', value: 15 }] },
          { name: 'Organic', value: 25, children: [{ name: 'SEO', value: 15 }, { name: 'Social', value: 10 }] }
        ] },
        { name: 'Product', value: 80, itemStyle: { color: palette[2] }, children: [
          { name: 'Web', value: 50 }, { name: 'Mobile', value: 30 }
        ] }
      ]
    }
  });

  // ===== Sankey =====
  echarts.init(document.getElementById('ecSankey')).setOption({
    tooltip: { trigger: 'item', triggerOn: 'mousemove' },
    series: {
      type: 'sankey',
      data: [{name:'Organic'},{name:'Paid Ads'},{name:'Referral'},{name:'Social'},{name:'Email'},{name:'Sign-up'},{name:'Trial'},{name:'Activated'},{name:'Paid'},{name:'Churned'}],
      links: [
        {source:'Organic',target:'Sign-up',value:120},{source:'Paid Ads',target:'Sign-up',value:80},
        {source:'Referral',target:'Sign-up',value:50},{source:'Social',target:'Sign-up',value:40},{source:'Email',target:'Sign-up',value:30},
        {source:'Sign-up',target:'Trial',value:180},{source:'Sign-up',target:'Churned',value:140},
        {source:'Trial',target:'Activated',value:140},{source:'Trial',target:'Churned',value:40},
        {source:'Activated',target:'Paid',value:90},{source:'Activated',target:'Churned',value:50}
      ],
      lineStyle: { color: 'gradient', curveness: 0.5 },
      label: { color: 'inherit', fontSize: 11 },
      itemStyle: { borderColor: '#fff', borderWidth: 1 },
      emphasis: { focus: 'adjacency' }
    }
  });

  // ===== Treemap =====
  echarts.init(document.getElementById('ecTreemap')).setOption({
    tooltip: {},
    series: [{
      type: 'treemap',
      visibleMin: 300,
      label: { show: true, formatter: '{b}' },
      itemStyle: { borderColor: '#fff' },
      levels: [
        { itemStyle: { borderColor: '#fff', borderWidth: 4, gapWidth: 4 } },
        { itemStyle: { borderColor: '#fff', borderWidth: 2, gapWidth: 2 } }
      ],
      data: [
        { name: 'Engineering', value: 18, itemStyle: { color: palette[0] }, children: [
          { name: 'Backend', value: 8 },{ name: 'Frontend', value: 6 },{ name: 'Mobile', value: 4 }
        ]},
        { name: 'Design', value: 8, itemStyle: { color: palette[1] }, children: [
          { name: 'Product', value: 5 },{ name: 'Brand', value: 3 }
        ]},
        { name: 'Sales', value: 12, itemStyle: { color: palette[2] }, children: [
          { name: 'Enterprise', value: 7 },{ name: 'SMB', value: 5 }
        ]},
        { name: 'Marketing', value: 7, itemStyle: { color: palette[3] }},
        { name: 'Support', value: 5, itemStyle: { color: palette[4] }},
        { name: 'Ops', value: 4, itemStyle: { color: palette[5] }}
      ]
    }]
  });

  // ===== Calendar heatmap =====
  function buildCal(year = 2026) {
    const data = [];
    const start = new Date(year, 0, 1), end = new Date(year, 11, 31);
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      data.push([new Date(d).toISOString().slice(0, 10), Math.floor(Math.random() * 30)]);
    }
    return data;
  }
  const calChart = echarts.init(document.getElementById('ecHmCal'));
  function renderCal(year) {
    calChart.setOption({
      tooltip: { formatter: p => p.value[0] + ': ' + p.value[1] + ' events' },
      visualMap: { min: 0, max: 30, type: 'piecewise', orient: 'horizontal', left: 'center', bottom: 0, inRange: { color: ['#e0e7ff','#a5b4fc','#6366f1','#4338ca','#3730a3'] } },
      calendar: { top: 30, left: 30, right: 30, cellSize: ['auto', 14], range: year, itemStyle: { borderColor: '#fff', borderWidth: 2, color: '#f1f5f9' }, yearLabel: { show: false }, dayLabel: { firstDay: 1 } },
      series: { type: 'heatmap', coordinateSystem: 'calendar', data: buildCal(year) }
    }, true);
  }
  document.getElementById('ecHmYear').addEventListener('change', e => renderCal(+e.target.value));
  renderCal(2026);

  // ===== Network graph =====
  echarts.init(document.getElementById('ecGraph')).setOption({
    tooltip: {},
    series: [{
      type: 'graph', layout: 'force', force: { repulsion: 200, edgeLength: [50, 120] },
      roam: true, draggable: true, label: { show: true, position: 'right' },
      data: [
        { name: 'Nyvora', symbolSize: 60, itemStyle: { color: palette[0] }, category: 0 },
        { name: 'Frontend', symbolSize: 40, itemStyle: { color: palette[1] } },
        { name: 'Backend', symbolSize: 40, itemStyle: { color: palette[2] } },
        { name: 'Mobile', symbolSize: 35, itemStyle: { color: palette[3] } },
        { name: 'React', symbolSize: 28, itemStyle: { color: palette[1] } },
        { name: 'Vue', symbolSize: 22, itemStyle: { color: palette[1] } },
        { name: 'Node', symbolSize: 28, itemStyle: { color: palette[2] } },
        { name: 'Python', symbolSize: 26, itemStyle: { color: palette[2] } },
        { name: 'iOS', symbolSize: 22, itemStyle: { color: palette[3] } },
        { name: 'Android', symbolSize: 22, itemStyle: { color: palette[3] } }
      ],
      links: [
        { source: 'Nyvora', target: 'Frontend' },{ source: 'Nyvora', target: 'Backend' },{ source: 'Nyvora', target: 'Mobile' },
        { source: 'Frontend', target: 'React' },{ source: 'Frontend', target: 'Vue' },
        { source: 'Backend', target: 'Node' },{ source: 'Backend', target: 'Python' },
        { source: 'Mobile', target: 'iOS' },{ source: 'Mobile', target: 'Android' }
      ],
      lineStyle: { color: '#cbd5e1', curveness: 0.1 }
    }]
  });

  // ===== Funnel =====
  echarts.init(document.getElementById('ecFunnel')).setOption({
    tooltip: { trigger: 'item' }, color: palette,
    series: [{
      type: 'funnel', left: '5%', right: '5%', top: 10, bottom: 10,
      label: { show: true, position: 'inside', formatter: '{b}: {c}' },
      labelLine: { show: false },
      data: [
        { value: 100, name: 'Visit' },{ value: 80, name: 'Click' },{ value: 60, name: 'Sign-up' },
        { value: 40, name: 'Trial' },{ value: 25, name: 'Paid' }
      ]
    }]
  });

  // ===== Multi-axis combo =====
  echarts.init(document.getElementById('ecCombo')).setOption({
    color: palette,
    tooltip: { trigger: 'axis' },
    legend: { top: 0 },
    grid: { left: 50, right: 60, top: 40, bottom: 30 },
    xAxis: [{ type: 'category', data: months }],
    yAxis: [
      { type: 'value', name: 'Revenue', position: 'left', axisLabel: { formatter: '${value}k' } },
      { type: 'value', name: 'Margin %', position: 'right', axisLabel: { formatter: '{value}%' } }
    ],
    series: [
      { name: 'Product A', type: 'bar', stack: 'rev', data: months.map((_, i) => 50 + i * 8 + Math.random() * 20 | 0), itemStyle: { borderRadius: [0,0,4,4] } },
      { name: 'Product B', type: 'bar', stack: 'rev', data: months.map((_, i) => 40 + i * 6 + Math.random() * 15 | 0) },
      { name: 'Product C', type: 'bar', stack: 'rev', data: months.map((_, i) => 30 + i * 5 + Math.random() * 10 | 0), itemStyle: { borderRadius: [4,4,0,0] } },
      { name: 'Margin', type: 'line', yAxisIndex: 1, smooth: true, lineStyle: { width: 3 }, data: months.map((_, i) => 18 + Math.sin(i / 2) * 4 + Math.random() * 2 | 0) }
    ]
  });

  window.addEventListener('resize', () => echarts.getInstanceByDom && document.querySelectorAll('[id^=ec]').forEach(el => { const c = echarts.getInstanceByDom(el); if (c) c.resize(); }));
});

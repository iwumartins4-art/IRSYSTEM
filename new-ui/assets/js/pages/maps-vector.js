/* maps-vector.js — auto-extracted from inline <script> blocks of maps-vector.html */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof jsVectorMap === 'undefined') {
    document.getElementById('worldMap').innerHTML = '<div class="text-center py-5 text-muted"><i class="mdi mdi-cloud-off-outline ny-fs-3"></i><div>jsVectorMap library not loaded</div></div>';
    return;
  }

  const countryNames = {
    US:'United States',CA:'Canada',MX:'Mexico',BR:'Brazil',AR:'Argentina',CL:'Chile',CO:'Colombia',
    GB:'United Kingdom',DE:'Germany',FR:'France',IT:'Italy',ES:'Spain',NL:'Netherlands',SE:'Sweden',PL:'Poland',NO:'Norway',FI:'Finland',CH:'Switzerland',BE:'Belgium',AT:'Austria',IE:'Ireland',PT:'Portugal',
    RU:'Russia',CN:'China',JP:'Japan',IN:'India',KR:'South Korea',ID:'Indonesia',TH:'Thailand',VN:'Vietnam',PH:'Philippines',MY:'Malaysia',SG:'Singapore',
    AU:'Australia',NZ:'New Zealand',
    ZA:'South Africa',EG:'Egypt',NG:'Nigeria',KE:'Kenya',MA:'Morocco',
    SA:'Saudi Arabia',AE:'United Arab Emirates',IL:'Israel',TR:'Turkey'
  };
  const flagMap = {US:'🇺🇸',CA:'🇨🇦',MX:'🇲🇽',BR:'🇧🇷',AR:'🇦🇷',CL:'🇨🇱',CO:'🇨🇴',GB:'🇬🇧',DE:'🇩🇪',FR:'🇫🇷',IT:'🇮🇹',ES:'🇪🇸',NL:'🇳🇱',SE:'🇸🇪',PL:'🇵🇱',NO:'🇳🇴',FI:'🇫🇮',CH:'🇨🇭',BE:'🇧🇪',AT:'🇦🇹',IE:'🇮🇪',PT:'🇵🇹',RU:'🇷🇺',CN:'🇨🇳',JP:'🇯🇵',IN:'🇮🇳',KR:'🇰🇷',ID:'🇮🇩',TH:'🇹🇭',VN:'🇻🇳',PH:'🇵🇭',MY:'🇲🇾',SG:'🇸🇬',AU:'🇦🇺',NZ:'🇳🇿',ZA:'🇿🇦',EG:'🇪🇬',NG:'🇳🇬',KE:'🇰🇪',MA:'🇲🇦',SA:'🇸🇦',AE:'🇦🇪',IL:'🇮🇱',TR:'🇹🇷'};

  // Generate metrics for each country (seeded for stability)
  const metrics = {};
  Object.keys(countryNames).forEach((code, i) => {
    const seed = (i * 9301 + 49297) % 233280;
    const r = seed / 233280;
    metrics[code] = {
      visitors: Math.floor(1000 + r * 80000),
      revenue: Math.floor(5000 + r * 450000),
      orders: Math.floor(50 + r * 4000)
    };
  });
  // Boost a few to show heat
  ['US','GB','DE','FR','JP','CN','IN','BR','CA','AU'].forEach(c => {
    metrics[c].visitors = Math.floor(metrics[c].visitors * 2.5);
    metrics[c].revenue = Math.floor(metrics[c].revenue * 2.5);
    metrics[c].orders = Math.floor(metrics[c].orders * 2.5);
  });

  const offices = [
    { coords: [40.71, -74.00], name: 'New York · HQ' },
    { coords: [37.77, -122.41], name: 'San Francisco' },
    { coords: [51.50, -0.12], name: 'London' },
    { coords: [52.52, 13.40], name: 'Berlin' },
    { coords: [35.68, 139.69], name: 'Tokyo' },
    { coords: [1.35, 103.81], name: 'Singapore' },
    { coords: [-33.86, 151.20], name: 'Sydney' },
    { coords: [-23.55, -46.63], name: 'São Paulo' }
  ];

  const themes = {
    light: { region: '#e0e7ff', hover: '#a78bfa', selected: '#5b3df0', bg: 'transparent' },
    dark: { region: '#334155', hover: '#7c3aed', selected: '#a855f7', bg: '#0f172a' },
    ocean: { region: '#cffafe', hover: '#06b6d4', selected: '#0e7490', bg: '#ecfeff' }
  };

  const regions = {
    europe: ['GB','DE','FR','IT','ES','NL','SE','PL','NO','FI','CH','BE','AT','IE','PT','RU'],
    americas: ['US','CA','MX','BR','AR','CL','CO'],
    asia: ['CN','JP','IN','KR','ID','TH','VN','PH','MY','SG','SA','AE','IL','TR'],
    africa: ['ZA','EG','NG','KE','MA'],
    oceania: ['AU','NZ']
  };

  let currentMetric = 'visitors';
  let currentStyle = 'light';
  let map = null;

  function getValues(metric, region) {
    const codes = region === 'world' ? Object.keys(metrics) : regions[region] || [];
    const vals = {};
    codes.forEach(c => { vals[c] = metrics[c][metric] || 0; });
    return vals;
  }

  function buildMap() {
    if (map) { map.destroy(); map = null; document.getElementById('worldMap').innerHTML = ''; }
    const theme = themes[currentStyle];
    const region = document.getElementById('vmRegion').value;
    const values = getValues(currentMetric, region);

    map = new jsVectorMap({
      selector: '#worldMap',
      map: 'world',
      backgroundColor: theme.bg,
      regionStyle: {
        initial: { fill: theme.region, stroke: '#fff', strokeWidth: 0.5 },
        hover: { fill: theme.hover, cursor: 'pointer' },
        selected: { fill: theme.selected }
      },
      series: {
        regions: [{
          attribute: 'fill',
          values,
          scale: currentStyle === 'ocean' ? ['#cffafe','#67e8f9','#06b6d4','#0e7490'] : ['#ddd6fe','#a78bfa','#7c3aed','#5b21b6'],
          normalizeFunction: 'polynomial'
        }]
      },
      onRegionTooltipShow(e, tooltip, code) {
        const m = metrics[code];
        const label = countryNames[code] || code;
        if (m) {
          tooltip.text(`<div class="sx-53ebd905">${label}</div><div class="sx-bc9dc2e8">Visitors: ${m.visitors.toLocaleString()}<br>Revenue: $${m.revenue.toLocaleString()}<br>Orders: ${m.orders.toLocaleString()}</div>`, true);
        } else {
          tooltip.text(label);
        }
      },
      onRegionClick(e, code) {
        showDetail(code);
      },
      markers: document.getElementById('vmMarkers').dataset.on === '1' ? offices : [],
      markerStyle: { initial: { fill: '#f43f5e', stroke: '#fff', strokeWidth: 2, r: 5 }, hover: { fill: '#be123c', cursor: 'pointer' } },
      markersSelectable: true,
      zoomMax: 8, zoomMin: 1, zoomOnScroll: true, zoomButtons: false
    });

    setTimeout(() => { try { map.updateSize(); } catch(_) {} }, 100);
  }

  function showDetail(code) {
    const m = metrics[code];
    const name = countryNames[code];
    const detail = document.getElementById('vmDetail');
    if (!m) {
      detail.innerHTML = `<div class="text-center py-3"><div class="display-6">${flagMap[code] || '🌍'}</div><h6 class="fw-bold mt-2">${name || code}</h6><div class="small text-muted">No data available for this region</div></div>`;
      return;
    }
    const total = Object.values(metrics).reduce((s, x) => s + x[currentMetric], 0);
    const share = ((m[currentMetric] / total) * 100).toFixed(2);
    detail.innerHTML = `
      <div class="text-center mb-3">
        <div class="display-3 mb-2">${flagMap[code] || '🌍'}</div>
        <h6 class="fw-bold mb-0">${name}</h6>
        <small class="text-muted font-mono">${code}</small>
      </div>
      <div class="d-flex justify-content-between py-2 border-bottom"><span class="text-muted small">Visitors</span><strong>${m.visitors.toLocaleString()}</strong></div>
      <div class="d-flex justify-content-between py-2 border-bottom"><span class="text-muted small">Revenue</span><strong class="text-success">$${m.revenue.toLocaleString()}</strong></div>
      <div class="d-flex justify-content-between py-2 border-bottom"><span class="text-muted small">Orders</span><strong>${m.orders.toLocaleString()}</strong></div>
      <div class="d-flex justify-content-between py-2 border-bottom"><span class="text-muted small">Avg Order</span><strong>$${Math.round(m.revenue / m.orders)}</strong></div>
      <div class="d-flex justify-content-between py-2"><span class="text-muted small">Share of ${currentMetric}</span><strong class="text-primary">${share}%</strong></div>
      <div class="progress progress-sm mt-2"><div class="progress-bar bg-primary" style="width:${Math.min(100, share * 4)}%"></div></div>
      <div class="d-flex gap-2 mt-3">
        <button class="btn btn-sm btn-soft-primary flex-grow-1" onclick="alert('Drill into ${name}')"><i class="mdi mdi-eye me-1"></i>Detail</button>
        <button class="btn btn-sm btn-soft-secondary"><i class="mdi mdi-download"></i></button>
      </div>`;
  }

  function renderTop() {
    const sorted = Object.entries(metrics).sort((a, b) => b[1][currentMetric] - a[1][currentMetric]).slice(0, 10);
    const total = Object.values(metrics).reduce((s, m) => s + m[currentMetric], 0);
    document.getElementById('vmTopBody').innerHTML = sorted.map(([code, m], i) => {
      const v = m[currentMetric];
      const share = ((v / total) * 100).toFixed(1);
      const display = currentMetric === 'revenue' ? '$' + v.toLocaleString() : v.toLocaleString();
      return `<tr class="ny-cursor-pointer" onclick="document.dispatchEvent(new CustomEvent('vmFocus',{detail:'${code}'}))"><td>${i + 1}</td><td>${flagMap[code] || '🌍'} ${countryNames[code]}</td><td class="text-end fw-bold">${display}</td><td class="text-end"><span class="badge badge-soft-primary">${share}%</span></td></tr>`;
    }).join('');
    document.getElementById('vmTopBadge').textContent = currentMetric.charAt(0).toUpperCase() + currentMetric.slice(1);
  }

  function updateQuickStats() {
    const codes = Object.keys(metrics);
    const v = codes.reduce((s, c) => s + metrics[c].visitors, 0);
    const r = codes.reduce((s, c) => s + metrics[c].revenue, 0);
    const o = codes.reduce((s, c) => s + metrics[c].orders, 0);
    document.getElementById('qsCountries').textContent = codes.length;
    document.getElementById('qsVisitors').textContent = v.toLocaleString();
    document.getElementById('qsRevenue').textContent = '$' + (r / 1000).toFixed(0) + 'k';
    document.getElementById('qsConv').textContent = ((o / v) * 100).toFixed(1) + '%';
  }

  function renderRegions() {
    const rows = Object.entries(regions).map(([key, codes]) => {
      const visitors = codes.reduce((s, c) => s + (metrics[c]?.visitors || 0), 0);
      const total = Object.values(metrics).reduce((s, m) => s + m.visitors, 0);
      const share = ((visitors / total) * 100).toFixed(1);
      const label = key.charAt(0).toUpperCase() + key.slice(1);
      return `<tr><td><strong>${label}</strong></td><td>${codes.length}</td><td>${visitors.toLocaleString()}</td><td class="text-end"><div class="d-flex align-items-center gap-2"><div class="progress flex-grow-1 sx-339f805b"><div class="progress-bar bg-primary" style="width:${Math.min(100, share * 2)}%"></div></div><span class="small fw-bold">${share}%</span></div></td></tr>`;
    });
    document.getElementById('regionBody').innerHTML = rows.join('');
  }

  // Datalist for search
  document.getElementById('vmCountryList').innerHTML = Object.entries(countryNames).map(([c, n]) => `<option value="${n}" data-code="${c}">`).join('');

  // Wire controls
  document.getElementById('vmMetric').addEventListener('change', e => { currentMetric = e.target.value; buildMap(); renderTop(); });
  document.getElementById('vmStyle').addEventListener('change', e => { currentStyle = e.target.value; buildMap(); });
  document.getElementById('vmRegion').addEventListener('change', buildMap);
  document.getElementById('vmMarkers').addEventListener('click', e => {
    const b = e.currentTarget;
    b.dataset.on = b.dataset.on === '1' ? '0' : '1';
    b.classList.toggle('btn-primary', b.dataset.on === '1');
    b.classList.toggle('btn-soft-secondary', b.dataset.on !== '1');
    buildMap();
  });
  document.getElementById('vmReset').addEventListener('click', () => { if (map) map.setFocus({ scale: 1, x: 0.5, y: 0.5 }); });
  document.getElementById('vmZoomIn').addEventListener('click', () => { if (map) map.setFocus({ scale: map.scale * 1.4 }); });
  document.getElementById('vmZoomOut').addEventListener('click', () => { if (map) map.setFocus({ scale: Math.max(1, map.scale / 1.4) }); });
  document.getElementById('vmSearch').addEventListener('change', e => {
    const v = e.target.value;
    const entry = Object.entries(countryNames).find(([c, n]) => n.toLowerCase() === v.toLowerCase());
    if (entry && map) { map.setSelected('regions', [entry[0]]); map.setFocus({ regions: [entry[0]], animate: true }); showDetail(entry[0]); }
  });
  document.addEventListener('vmFocus', e => {
    if (map) { map.setSelected('regions', [e.detail]); map.setFocus({ regions: [e.detail], animate: true }); showDetail(e.detail); }
  });

  buildMap(); renderTop(); updateQuickStats(); renderRegions();

  // ===== Live Visitor Stream =====
  let liveMap = null;
  function buildLive() {
    if (liveMap) liveMap.destroy();
    liveMap = new jsVectorMap({
      selector: '#liveMap',
      map: 'world',
      regionStyle: { initial: { fill: '#e2e8f0' }, hover: { fill: '#cbd5e1' } },
      markerStyle: { initial: { fill: '#22c55e', stroke: '#fff', strokeWidth: 2, r: 5 }, hover: { fill: '#16a34a' } },
      zoomOnScroll: false, zoomButtons: false
    });
  }
  buildLive();

  let liveTimer = null, liveCount = 0;
  const liveCoords = [
    { coords: [40.71, -74.00], city: 'New York' },{ coords: [51.50, -0.12], city: 'London' },{ coords: [35.68, 139.69], city: 'Tokyo' },
    { coords: [-33.86, 151.20], city: 'Sydney' },{ coords: [19.07, 72.87], city: 'Mumbai' },{ coords: [52.52, 13.40], city: 'Berlin' },
    { coords: [-23.55, -46.63], city: 'São Paulo' },{ coords: [1.35, 103.81], city: 'Singapore' },{ coords: [55.75, 37.61], city: 'Moscow' },
    { coords: [-34.60, -58.38], city: 'Buenos Aires' },{ coords: [25.20, 55.27], city: 'Dubai' },{ coords: [37.77, -122.41], city: 'San Francisco' }
  ];
  document.getElementById('liveStart').addEventListener('click', e => {
    const btn = e.currentTarget;
    const dot = document.getElementById('liveDot');
    if (liveTimer) {
      clearInterval(liveTimer); liveTimer = null;
      btn.innerHTML = '<i class="mdi mdi-play me-1"></i>Start';
      btn.className = 'btn btn-sm btn-success';
      dot.className = 'd-inline-block rounded-circle bg-secondary me-1';
      document.getElementById('liveStatus').textContent = 'Paused';
    } else {
      btn.innerHTML = '<i class="mdi mdi-pause me-1"></i>Pause';
      btn.className = 'btn btn-sm btn-warning';
      dot.className = 'd-inline-block rounded-circle bg-success me-1';
      dot.style.animation = 'pulse 1.4s infinite';
      document.getElementById('liveStatus').textContent = 'Live';
      liveTimer = setInterval(() => {
        const loc = liveCoords[Math.floor(Math.random() * liveCoords.length)];
        liveMap.addMarkers([{ coords: loc.coords, name: loc.city }]);
        liveCount++;
        document.getElementById('liveTotal').textContent = liveCount;
        document.getElementById('liveActive').textContent = Math.floor(Math.random() * 40 + 80);
        const feed = document.getElementById('liveFeed');
        const time = new Date().toLocaleTimeString().slice(0, 8);
        feed.insertAdjacentHTML('afterbegin', `<div><span class="text-muted">${time}</span> · New visitor from <strong>${loc.city}</strong></div>`);
        while (feed.children.length > 8) feed.lastChild.remove();
        // Periodically clean markers
        if (liveCount % 25 === 0) buildLive();
      }, 1200);
    }
  });

  // ===== Sales Comparison =====
  const yearData = {
    2024: { US: 380, GB: 220, DE: 180, FR: 140, JP: 160, CN: 240, IN: 90, BR: 70 },
    2025: { US: 440, GB: 248, DE: 215, FR: 168, JP: 195, CN: 285, IN: 128, BR: 96 },
    2026: { US: 520, GB: 295, DE: 268, FR: 210, JP: 245, CN: 348, IN: 178, BR: 132 }
  };
  let salesMap = null;
  function buildSales(year) {
    if (salesMap) salesMap.destroy();
    const data = yearData[year];
    salesMap = new jsVectorMap({
      selector: '#salesMap',
      map: 'world',
      regionStyle: { initial: { fill: '#f1f5f9' }, hover: { fill: '#cbd5e1' } },
      series: { regions: [{ attribute: 'fill', values: data, scale: ['#dcfce7','#86efac','#22c55e','#15803d'], normalizeFunction: 'polynomial' }] },
      onRegionTooltipShow(e, tip, code) { if (data[code]) tip.text(`<strong>${countryNames[code]}</strong>: $${data[code]}k`, true); },
      zoomOnScroll: false, zoomButtons: false
    });
    const total = Object.values(data).reduce((s, v) => s + v, 0);
    const prev = year === '2026' ? Object.values(yearData[2025]).reduce((s, v) => s + v, 0) : year === '2025' ? Object.values(yearData[2024]).reduce((s, v) => s + v, 0) : total;
    const yoy = ((total - prev) / prev * 100).toFixed(1);
    const top = Object.entries(data).sort((a, b) => b[1] - a[1])[0];
    document.getElementById('salesTotal').textContent = '$' + total + 'k';
    document.getElementById('salesYoy').textContent = (yoy >= 0 ? '+' : '') + yoy + '%';
    document.getElementById('salesTop').textContent = flagMap[top[0]] + ' ' + top[0];
    document.getElementById('salesN').textContent = Object.keys(data).length;
  }
  document.querySelectorAll('#salesYear button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#salesYear button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    buildSales(b.dataset.y);
  }));
  buildSales('2026');

  // ===== Routes Map =====
  const hubs = {
    US: { coords: [40.71, -74.00], name: 'New York' },
    GB: { coords: [51.50, -0.12], name: 'London' },
    SG: { coords: [1.35, 103.81], name: 'Singapore' },
    BR: { coords: [-23.55, -46.63], name: 'São Paulo' }
  };
  const destinations = [
    { coords: [37.77, -122.41], name: 'San Francisco' },
    { coords: [52.52, 13.40], name: 'Berlin' },
    { coords: [35.68, 139.69], name: 'Tokyo' },
    { coords: [-33.86, 151.20], name: 'Sydney' },
    { coords: [19.07, 72.87], name: 'Mumbai' },
    { coords: [55.75, 37.61], name: 'Moscow' },
    { coords: [25.20, 55.27], name: 'Dubai' },
    { coords: [-34.60, -58.38], name: 'Buenos Aires' },
    { coords: [-26.20, 28.04], name: 'Johannesburg' }
  ];
  let routesMap = null;
  function buildRoutes(hubKey) {
    if (routesMap) routesMap.destroy();
    const hub = hubs[hubKey];
    const markers = [{ coords: hub.coords, name: hub.name + ' (Hub)', style: { fill: '#f43f5e', r: 8 } }, ...destinations.map(d => ({ coords: d.coords, name: d.name }))];
    const lines = destinations.map((d, i) => ({ from: hub.name + ' (Hub)', to: d.name }));
    routesMap = new jsVectorMap({
      selector: '#routesMap',
      map: 'world',
      regionStyle: { initial: { fill: '#e2e8f0' }, hover: { fill: '#cbd5e1' } },
      markers,
      markerStyle: { initial: { fill: '#5b3df0', stroke: '#fff', strokeWidth: 2, r: 5 }, hover: { fill: '#4338ca' } },
      lines,
      lineStyle: { stroke: '#5b3df0', strokeWidth: 1.5, strokeOpacity: 0.5, animation: true },
      zoomOnScroll: false, zoomButtons: false
    });
    document.getElementById('routeCount').textContent = destinations.length;
    document.getElementById('routeLat').textContent = (40 + Math.random() * 80).toFixed(0) + ' ms';
    document.getElementById('routeBw').textContent = (5 + Math.random() * 20).toFixed(1) + ' Gbps';
  }
  document.getElementById('hubSelect').addEventListener('change', e => buildRoutes(e.target.value));
  buildRoutes('US');
});

/* icons-feather.js — auto-extracted from inline <script> blocks of icons-feather.html */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof feather === 'undefined') return;
  feather.replace();

  const catalog = [
    {n:'home',c:'ui'},{n:'menu',c:'ui'},{n:'more-vertical',c:'ui'},{n:'more-horizontal',c:'ui'},{n:'grid',c:'ui'},{n:'layout',c:'ui'},{n:'list',c:'ui'},{n:'sidebar',c:'ui'},{n:'search',c:'ui'},{n:'filter',c:'ui'},{n:'sliders',c:'ui'},{n:'settings',c:'ui'},
    {n:'user',c:'social'},{n:'users',c:'social'},{n:'user-plus',c:'social'},{n:'user-check',c:'social'},{n:'user-x',c:'social'},{n:'message-circle',c:'social'},{n:'message-square',c:'social'},{n:'mail',c:'social'},{n:'send',c:'social'},{n:'thumbs-up',c:'social'},{n:'thumbs-down',c:'social'},{n:'share-2',c:'social'},{n:'heart',c:'social'},
    {n:'edit',c:'action'},{n:'edit-2',c:'action'},{n:'edit-3',c:'action'},{n:'trash',c:'action'},{n:'trash-2',c:'action'},{n:'save',c:'action'},{n:'copy',c:'action'},{n:'clipboard',c:'action'},{n:'plus',c:'action'},{n:'plus-circle',c:'action'},{n:'minus',c:'action'},{n:'minus-circle',c:'action'},{n:'x',c:'action'},{n:'x-circle',c:'action'},{n:'check',c:'action'},{n:'check-circle',c:'action'},{n:'refresh-ccw',c:'action'},{n:'refresh-cw',c:'action'},{n:'download',c:'action'},{n:'upload',c:'action'},{n:'printer',c:'action'},
    {n:'shopping-cart',c:'business'},{n:'shopping-bag',c:'business'},{n:'dollar-sign',c:'business'},{n:'credit-card',c:'business'},{n:'briefcase',c:'business'},{n:'trending-up',c:'business'},{n:'trending-down',c:'business'},{n:'bar-chart',c:'business'},{n:'bar-chart-2',c:'business'},{n:'pie-chart',c:'business'},{n:'activity',c:'business'},{n:'percent',c:'business'},
    {n:'smartphone',c:'device'},{n:'tablet',c:'device'},{n:'monitor',c:'device'},{n:'tv',c:'device'},{n:'speaker',c:'device'},{n:'headphones',c:'device'},{n:'mic',c:'device'},{n:'mic-off',c:'device'},{n:'wifi',c:'device'},{n:'wifi-off',c:'device'},{n:'bluetooth',c:'device'},{n:'battery',c:'device'},{n:'battery-charging',c:'device'},{n:'cpu',c:'device'},{n:'hard-drive',c:'device'},
    {n:'camera',c:'media'},{n:'image',c:'media'},{n:'film',c:'media'},{n:'music',c:'media'},{n:'play',c:'media'},{n:'pause',c:'media'},{n:'square',c:'media'},{n:'skip-back',c:'media'},{n:'skip-forward',c:'media'},{n:'fast-forward',c:'media'},{n:'rewind',c:'media'},{n:'volume',c:'media'},{n:'volume-2',c:'media'},{n:'volume-x',c:'media'},
    {n:'bell',c:'ui'},{n:'bell-off',c:'ui'},{n:'alert-circle',c:'ui'},{n:'alert-triangle',c:'ui'},{n:'alert-octagon',c:'ui'},{n:'info',c:'ui'},{n:'help-circle',c:'ui'},{n:'shield',c:'ui'},{n:'lock',c:'ui'},{n:'unlock',c:'ui'},{n:'eye',c:'ui'},{n:'eye-off',c:'ui'},
    {n:'star',c:'social'},{n:'bookmark',c:'social'},{n:'flag',c:'social'},{n:'award',c:'social'},{n:'zap',c:'social'},{n:'gift',c:'social'},
    {n:'calendar',c:'ui'},{n:'clock',c:'ui'},{n:'map-pin',c:'ui'},{n:'map',c:'ui'},{n:'compass',c:'ui'},{n:'navigation',c:'ui'},{n:'globe',c:'ui'},
    {n:'phone',c:'social'},{n:'phone-call',c:'social'},{n:'voicemail',c:'social'},
    {n:'file',c:'ui'},{n:'file-text',c:'ui'},{n:'folder',c:'ui'},{n:'folder-plus',c:'ui'},{n:'tag',c:'ui'},{n:'paperclip',c:'ui'},{n:'link',c:'ui'},{n:'link-2',c:'ui'},{n:'external-link',c:'ui'},
    {n:'sun',c:'media'},{n:'moon',c:'media'},{n:'cloud',c:'media'},{n:'cloud-rain',c:'media'},{n:'cloud-snow',c:'media'},{n:'umbrella',c:'media'},
    {n:'github',c:'social'},{n:'twitter',c:'social'},{n:'facebook',c:'social'},{n:'instagram',c:'social'},{n:'linkedin',c:'social'},{n:'youtube',c:'social'},{n:'slack',c:'social'},
    {n:'arrow-up',c:'action'},{n:'arrow-down',c:'action'},{n:'arrow-left',c:'action'},{n:'arrow-right',c:'action'},{n:'chevron-up',c:'action'},{n:'chevron-down',c:'action'},{n:'chevron-left',c:'action'},{n:'chevron-right',c:'action'},{n:'log-in',c:'action'},{n:'log-out',c:'action'},
    {n:'loader',c:'ui'},{n:'layers',c:'ui'}
  ];

  // Populate datalist
  document.getElementById('featherList').innerHTML = catalog.map(i => '<option value="' + i.n + '">').join('');

  function renderGrid() {
    const q = document.getElementById('fxSearch').value.toLowerCase();
    const cat = document.getElementById('fxCat').value;
    const color = document.getElementById('fxColor').value;
    const size = document.getElementById('fxSize').value;
    const stroke = document.getElementById('fxStr').value;
    document.getElementById('fxSizeV').textContent = size + 'px';
    document.getElementById('fxStrV').textContent = stroke;
    const filtered = catalog.filter(i => (!q || i.n.includes(q)) && (!cat || i.c === cat));
    document.getElementById('fxCount').textContent = filtered.length;
    document.getElementById('fxEmpty').classList.toggle('d-none', filtered.length !== 0);
    document.getElementById('fxGrid').innerHTML = filtered.map(i =>
      '<div class="col-3 col-md-2 col-lg-2 col-xl-1"><div class="fx-card" data-n="' + i.n + '"><i data-feather="' + i.n + '" style="width:' + size + 'px;height:' + size + 'px;color:' + color + ';stroke-width:' + stroke + '"></i><div class="fx-name">' + i.n + '</div></div></div>'
    ).join('');
    feather.replace();
    document.querySelectorAll('.fx-card').forEach(c => c.addEventListener('click', () => {
      const n = c.dataset.n;
      const svg = feather.icons[n].toSvg({ width: size, height: size, color, 'stroke-width': stroke });
      navigator.clipboard.writeText(svg);
      const t = document.createElement('div');
      t.className = 'position-absolute badge bg-success'; t.textContent = '✓ SVG copied!';
      t.style.cssText = 'top:-8px;left:50%;transform:translateX(-50%);z-index:5';
      c.appendChild(t); setTimeout(() => t.remove(), 1200);
    }));
  }
  ['fxSearch','fxCat','fxColor','fxSize','fxStr'].forEach(id => document.getElementById(id).addEventListener('input', renderGrid));
  renderGrid();

  // Code generator
  function buildFg() {
    const name = document.getElementById('fgName').value.trim() || 'zap';
    const size = document.getElementById('fgSize').value;
    const color = document.getElementById('fgColor').value;
    const stroke = document.getElementById('fgStroke').value;
    document.getElementById('fgStrokeV').textContent = stroke;
    if (!feather.icons[name]) {
      document.getElementById('fgPreview').innerHTML = '<div class="text-muted small">Unknown icon</div>';
      document.getElementById('fgOut').textContent = '';
      return;
    }
    const svg = feather.icons[name].toSvg({ width: size, height: size, color, 'stroke-width': stroke });
    document.getElementById('fgPreview').innerHTML = svg;
    const htmlSnippet = '<i data-feather="' + name + '" style="width:' + size + 'px;height:' + size + 'px;color:' + color + ';stroke-width:' + stroke + '"></i>\n<!-- then call: feather.replace() -->';
    document.getElementById('fgOut').dataset.html = htmlSnippet;
    document.getElementById('fgOut').dataset.svg = svg;
    document.getElementById('fgOut').textContent = htmlSnippet;
  }
  ['fgName','fgSize','fgColor','fgStroke'].forEach(id => document.getElementById(id).addEventListener('input', buildFg));
  document.getElementById('fgCopyHtml').addEventListener('click', () => navigator.clipboard.writeText(document.getElementById('fgOut').dataset.html || ''));
  document.getElementById('fgCopySvg').addEventListener('click', () => navigator.clipboard.writeText(document.getElementById('fgOut').dataset.svg || ''));
  buildFg();
});

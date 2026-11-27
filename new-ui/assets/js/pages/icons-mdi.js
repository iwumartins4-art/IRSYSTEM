/* icons-mdi.js — auto-extracted from inline <script> blocks of icons-mdi.html */
document.addEventListener('DOMContentLoaded', () => {
  // Build a curated set of icons with categories
  const allIcons = [
    {n:'home',c:'ui'},{n:'menu',c:'ui'},{n:'dots-vertical',c:'ui'},{n:'view-dashboard',c:'ui'},{n:'view-grid',c:'ui'},{n:'view-list',c:'ui'},{n:'magnify',c:'ui'},{n:'filter',c:'ui'},{n:'sort',c:'ui'},{n:'cog',c:'ui'},{n:'cog-outline',c:'ui'},{n:'tune',c:'ui'},
    {n:'account',c:'social'},{n:'account-outline',c:'social'},{n:'account-circle',c:'social'},{n:'account-group',c:'social'},{n:'account-multiple',c:'social'},{n:'chat',c:'social'},{n:'forum',c:'social'},{n:'comment',c:'social'},{n:'message',c:'social'},{n:'thumb-up',c:'social'},{n:'share',c:'social'},{n:'heart',c:'social'},{n:'heart-outline',c:'social'},
    {n:'pencil',c:'action'},{n:'delete',c:'action'},{n:'content-save',c:'action'},{n:'content-copy',c:'action'},{n:'content-cut',c:'action'},{n:'content-paste',c:'action'},{n:'plus',c:'action'},{n:'minus',c:'action'},{n:'close',c:'action'},{n:'check',c:'action'},{n:'refresh',c:'action'},{n:'download',c:'action'},{n:'upload',c:'action'},{n:'printer',c:'action'},
    {n:'cart',c:'business'},{n:'cart-outline',c:'business'},{n:'cash',c:'business'},{n:'wallet',c:'business'},{n:'credit-card',c:'business'},{n:'bank',c:'business'},{n:'briefcase',c:'business'},{n:'chart-line',c:'business'},{n:'chart-bar',c:'business'},{n:'chart-pie',c:'business'},{n:'chart-areaspline',c:'business'},{n:'receipt-text',c:'business'},{n:'invoice',c:'business'},{n:'currency-usd',c:'business'},
    {n:'cellphone',c:'device'},{n:'laptop',c:'device'},{n:'monitor',c:'device'},{n:'tablet',c:'device'},{n:'watch',c:'device'},{n:'headphones',c:'device'},{n:'speaker',c:'device'},{n:'television',c:'device'},{n:'desktop-tower',c:'device'},{n:'usb',c:'device'},{n:'wifi',c:'device'},{n:'bluetooth',c:'device'},
    {n:'camera',c:'media'},{n:'image',c:'media'},{n:'video',c:'media'},{n:'music',c:'media'},{n:'microphone',c:'media'},{n:'play',c:'media'},{n:'pause',c:'media'},{n:'stop',c:'media'},{n:'skip-next',c:'media'},{n:'skip-previous',c:'media'},{n:'volume-high',c:'media'},{n:'volume-off',c:'media'},
    {n:'bell',c:'status'},{n:'bell-outline',c:'status'},{n:'bell-ring',c:'status'},{n:'alert',c:'status'},{n:'alert-circle',c:'status'},{n:'check-circle',c:'status'},{n:'close-circle',c:'status'},{n:'information',c:'status'},{n:'help-circle',c:'status'},{n:'shield',c:'status'},{n:'shield-check',c:'status'},{n:'lock',c:'status'},{n:'lock-open',c:'status'},{n:'eye',c:'status'},{n:'eye-off',c:'status'},
    {n:'star',c:'social'},{n:'star-outline',c:'social'},{n:'bookmark',c:'social'},{n:'flag',c:'social'},{n:'trophy',c:'social'},{n:'medal',c:'social'},{n:'fire',c:'social'},{n:'lightning-bolt',c:'social'},{n:'rocket',c:'social'},{n:'rocket-launch',c:'social'},{n:'lightbulb',c:'social'},{n:'gift',c:'social'},
    {n:'calendar',c:'ui'},{n:'calendar-month',c:'ui'},{n:'clock',c:'ui'},{n:'timer',c:'ui'},{n:'map-marker',c:'ui'},{n:'map',c:'ui'},{n:'compass',c:'ui'},{n:'navigation',c:'ui'},{n:'earth',c:'ui'},{n:'translate',c:'ui'},
    {n:'email',c:'social'},{n:'email-outline',c:'social'},{n:'phone',c:'social'},{n:'phone-outline',c:'social'},{n:'video-account',c:'social'},{n:'send',c:'action'},
    {n:'file',c:'ui'},{n:'file-document',c:'ui'},{n:'folder',c:'ui'},{n:'folder-open',c:'ui'},{n:'tag',c:'ui'},{n:'paperclip',c:'ui'},{n:'link',c:'ui'},{n:'attachment',c:'ui'},
    {n:'weather-sunny',c:'media'},{n:'weather-cloudy',c:'media'},{n:'weather-rainy',c:'media'},{n:'weather-snowy',c:'media'},{n:'umbrella',c:'media'},{n:'flower',c:'media'},{n:'leaf',c:'media'},{n:'tree',c:'media'},
    {n:'github',c:'social'},{n:'twitter',c:'social'},{n:'facebook',c:'social'},{n:'instagram',c:'social'},{n:'linkedin',c:'social'},{n:'youtube',c:'social'},{n:'whatsapp',c:'social'},{n:'slack',c:'social'},{n:'discord',c:'social'},{n:'google',c:'social'},{n:'apple',c:'social'},{n:'microsoft',c:'social'}
  ];
  let favorites = new Set(), recent = [];

  function renderGrid() {
    const q = document.getElementById('ixSearch').value.toLowerCase();
    const cat = document.getElementById('ixCat').value;
    const color = document.getElementById('ixColor').value;
    const size = document.getElementById('ixSize').value + 'rem';
    document.getElementById('ixSizeV').textContent = size;
    const filtered = allIcons.filter(i => (!q || i.n.includes(q)) && (!cat || i.c === cat));
    document.getElementById('ixCount').textContent = filtered.length;
    document.getElementById('ixEmpty').classList.toggle('d-none', filtered.length !== 0);
    document.getElementById('ixGrid').innerHTML = filtered.map(i => '<div class="col-3 col-md-2 col-lg-2 col-xl-1"><div class="ix-card" data-n="' + i.n + '"><span class="ix-fav ' + (favorites.has(i.n) ? 'active' : '') + '" data-n="' + i.n + '">★</span><i class="mdi mdi-' + i.n + '" style="font-size:' + size + ';color:' + color + '"></i><div class="ix-name">' + i.n + '</div></div></div>').join('');
    document.querySelectorAll('.ix-card').forEach(c => {
      c.addEventListener('click', () => {
        const n = c.dataset.n;
        navigator.clipboard.writeText('<i class="mdi mdi-' + n + '"></i>');
        addRecent(n);
        showTooltip(c, '✓ Copied!');
      });
    });
    document.querySelectorAll('.ix-fav').forEach(f => {
      f.addEventListener('click', e => {
        e.stopPropagation();
        const n = f.dataset.n;
        if (favorites.has(n)) favorites.delete(n); else favorites.add(n);
        renderGrid(); renderFav();
      });
    });
  }
  function addRecent(name) {
    recent = recent.filter(n => n !== name);
    recent.unshift(name);
    if (recent.length > 12) recent.pop();
    renderRecent();
  }
  function renderRecent() {
    const g = document.getElementById('ruGrid');
    if (!recent.length) { g.innerHTML = '<div class="text-muted small">Click any icon above to add it here...</div>'; return; }
    g.innerHTML = recent.map(n => '<div class="d-inline-flex flex-column align-items-center"><div class="rounded p-2 bg-primary-soft ny-cursor-pointer" title="' + n + '" onclick="navigator.clipboard.writeText(\'<i class=&quot;mdi mdi-' + n + '&quot;></i>\')"><i class="mdi mdi-' + n + ' fs-3 text-primary"></i></div><div class="small text-muted ny-fs-65">' + n + '</div></div>').join('');
  }
  function renderFav() {
    const g = document.getElementById('favGrid');
    if (!favorites.size) { g.innerHTML = '<div class="text-muted small">Star ⭐ icons in the explorer to favorite them</div>'; return; }
    g.innerHTML = [...favorites].map(n => '<div class="d-inline-flex flex-column align-items-center"><div class="rounded p-2 bg-warning-subtle ny-cursor-pointer" title="' + n + '"><i class="mdi mdi-' + n + ' fs-3 text-warning"></i></div><div class="small text-muted ny-fs-65">' + n + '</div></div>').join('');
  }
  function showTooltip(el, text) {
    const t = document.createElement('div');
    t.className = 'position-absolute badge bg-success'; t.textContent = text;
    t.style.cssText = 'top:-8px;left:50%;transform:translateX(-50%);z-index:5;animation:fadeup .8s';
    el.style.position = 'relative'; el.appendChild(t);
    setTimeout(() => t.remove(), 1500);
  }
  ['ixSearch','ixCat','ixColor','ixSize'].forEach(id => document.getElementById(id).addEventListener('input', renderGrid));
  document.getElementById('ruClear').addEventListener('click', () => { recent = []; renderRecent(); });
  renderGrid(); renderRecent(); renderFav();

  // ===== Code generator =====
  function buildCg() {
    const name = document.getElementById('cgName').value.trim() || 'help-circle';
    const size = document.getElementById('cgSize').value;
    const color = document.getElementById('cgColor').value;
    const spin = document.getElementById('cgSpin').checked;
    const pulse = document.getElementById('cgPulse').checked;
    const flipH = document.getElementById('cgFlipH').checked;
    const flipV = document.getElementById('cgFlipV').checked;
    const rotate = document.getElementById('cgRotate').value;
    const transforms = [];
    if (flipH) transforms.push('scaleX(-1)');
    if (flipV) transforms.push('scaleY(-1)');
    if (rotate) transforms.push('rotate(' + rotate + 'deg)');
    const classes = ['mdi', 'mdi-' + name];
    if (spin) classes.push('mdi-spin');
    if (pulse) classes.push('anim-pulse');
    const styleParts = ['font-size:' + size + 'px', 'color:' + color];
    if (transforms.length) styleParts.push('transform:' + transforms.join(' '));
    const html = '<i class="' + classes.join(' ') + '" style="' + styleParts.join(';') + '"></i>';
    document.getElementById('cgPreview').className = classes.join(' ');
    document.getElementById('cgPreview').style.cssText = styleParts.join(';');
    document.getElementById('cgOut').textContent = html;
  }
  ['cgName','cgSize','cgColor','cgSpin','cgPulse','cgFlipH','cgFlipV','cgRotate'].forEach(id => document.getElementById(id).addEventListener('input', buildCg));
  document.getElementById('cgCopy').addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('cgOut').textContent);
    const btn = document.getElementById('cgCopy');
    const old = btn.innerHTML;
    btn.innerHTML = '<i class="mdi mdi-check me-1"></i>Copied!';
    btn.className = 'btn btn-success btn-sm mt-2 w-100';
    setTimeout(() => { btn.innerHTML = old; btn.className = 'btn btn-primary btn-sm mt-2 w-100'; }, 1500);
  });
  buildCg();
});

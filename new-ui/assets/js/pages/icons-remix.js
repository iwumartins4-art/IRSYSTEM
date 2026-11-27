/* icons-remix.js — auto-extracted from inline <script> blocks of icons-remix.html */
document.addEventListener('DOMContentLoaded', () => {
  const allIcons = [
    {n:'home-4',c:'ui'},{n:'menu',c:'ui'},{n:'menu-fold',c:'ui'},{n:'menu-unfold',c:'ui'},{n:'more',c:'ui'},{n:'more-2',c:'ui'},{n:'dashboard',c:'ui'},{n:'apps',c:'ui'},{n:'layout',c:'ui'},{n:'layout-grid',c:'ui'},{n:'search',c:'ui'},{n:'filter-3',c:'ui'},{n:'sort-asc',c:'ui'},{n:'settings-3',c:'ui'},{n:'equalizer',c:'ui'},
    {n:'user',c:'social'},{n:'user-add',c:'social'},{n:'user-settings',c:'social'},{n:'team',c:'social'},{n:'group',c:'social'},{n:'chat-3',c:'social'},{n:'chat-smile-3',c:'social'},{n:'discuss',c:'social'},{n:'mail',c:'social'},{n:'mail-send',c:'social'},{n:'thumb-up',c:'social'},{n:'share-forward',c:'social'},{n:'heart-3',c:'social'},
    {n:'edit',c:'action'},{n:'delete-bin-2',c:'action'},{n:'save-3',c:'action'},{n:'file-copy',c:'action'},{n:'scissors',c:'action'},{n:'clipboard',c:'action'},{n:'add-circle',c:'action'},{n:'indeterminate-circle',c:'action'},{n:'close-circle',c:'action'},{n:'check-double',c:'action'},{n:'refresh',c:'action'},{n:'download-cloud-2',c:'action'},{n:'upload-cloud-2',c:'action'},{n:'printer',c:'action'},
    {n:'shopping-cart-2',c:'business'},{n:'shopping-bag-3',c:'business'},{n:'money-dollar-circle',c:'business'},{n:'wallet-3',c:'business'},{n:'bank-card',c:'business'},{n:'bank',c:'business'},{n:'briefcase-4',c:'business'},{n:'line-chart',c:'business'},{n:'bar-chart-grouped',c:'business'},{n:'pie-chart',c:'business'},{n:'donut-chart',c:'business'},{n:'file-list-3',c:'business'},{n:'bill',c:'business'},
    {n:'smartphone',c:'device'},{n:'computer',c:'device'},{n:'macbook',c:'device'},{n:'tablet',c:'device'},{n:'tv-2',c:'device'},{n:'headphone',c:'device'},{n:'speaker-2',c:'device'},{n:'usb',c:'device'},{n:'wifi',c:'device'},{n:'bluetooth',c:'device'},{n:'battery-charge',c:'device'},{n:'mouse',c:'device'},
    {n:'camera-3',c:'media'},{n:'image-2',c:'media'},{n:'video',c:'media'},{n:'music-2',c:'media'},{n:'mic',c:'media'},{n:'play-circle',c:'media'},{n:'pause-circle',c:'media'},{n:'stop-circle',c:'media'},{n:'skip-forward',c:'media'},{n:'skip-back',c:'media'},{n:'volume-up',c:'media'},{n:'volume-mute',c:'media'},
    {n:'notification-3',c:'status'},{n:'alarm',c:'status'},{n:'alert',c:'status'},{n:'error-warning',c:'status'},{n:'check',c:'status'},{n:'information',c:'status'},{n:'question',c:'status'},{n:'shield',c:'status'},{n:'shield-check',c:'status'},{n:'lock',c:'status'},{n:'lock-unlock',c:'status'},{n:'eye',c:'status'},{n:'eye-off',c:'status'},
    {n:'star',c:'social'},{n:'bookmark-3',c:'social'},{n:'flag-2',c:'social'},{n:'trophy',c:'social'},{n:'medal-2',c:'social'},{n:'fire',c:'social'},{n:'flashlight',c:'social'},{n:'rocket-2',c:'social'},{n:'lightbulb',c:'social'},{n:'gift-2',c:'social'},{n:'magic',c:'social'},
    {n:'calendar-2',c:'ui'},{n:'time',c:'ui'},{n:'timer',c:'ui'},{n:'map-pin-2',c:'ui'},{n:'map-2',c:'ui'},{n:'compass-3',c:'ui'},{n:'earth',c:'ui'},{n:'translate-2',c:'ui'},
    {n:'phone',c:'social'},{n:'send-plane-2',c:'action'},
    {n:'file-3',c:'ui'},{n:'file-text',c:'ui'},{n:'folder-3',c:'ui'},{n:'folder-open',c:'ui'},{n:'price-tag-3',c:'ui'},{n:'attachment-2',c:'ui'},{n:'link',c:'ui'},
    {n:'sun',c:'media'},{n:'cloud',c:'media'},{n:'moon-clear',c:'media'},{n:'rainy',c:'media'},{n:'snowy',c:'media'},{n:'umbrella',c:'media'},
    {n:'github',c:'social'},{n:'twitter-x',c:'social'},{n:'facebook',c:'social'},{n:'instagram',c:'social'},{n:'linkedin',c:'social'},{n:'youtube',c:'social'},{n:'whatsapp',c:'social'},{n:'slack',c:'social'},{n:'discord',c:'social'},{n:'google',c:'social'},{n:'apple',c:'social'},{n:'microsoft',c:'social'}
  ];

  function renderGrid() {
    const q = document.getElementById('rxSearch').value.toLowerCase();
    const variant = document.getElementById('rxVariant').value;
    const cat = document.getElementById('rxCat').value;
    const color = document.getElementById('rxColor').value;
    const size = document.getElementById('rxSize').value + 'rem';
    document.getElementById('rxSizeV').textContent = size;
    let filtered = allIcons.filter(i => (!q || i.n.includes(q)) && (!cat || i.c === cat));
    document.getElementById('rxCount').textContent = filtered.length * (variant ? 1 : 2);
    document.getElementById('rxEmpty').classList.toggle('d-none', filtered.length !== 0);
    const styles = variant ? [variant] : ['-line', '-fill'];
    let html = '';
    filtered.forEach(i => styles.forEach(s => {
      const cls = 'ri-' + i.n + s;
      html += '<div class="col-3 col-md-2 col-lg-2 col-xl-1"><div class="rx-card" data-cls="' + cls + '"><i class="' + cls + '" style="font-size:' + size + ';color:' + color + '"></i><div class="rx-name">' + i.n + s + '</div></div></div>';
    }));
    document.getElementById('rxGrid').innerHTML = html;
    document.querySelectorAll('.rx-card').forEach(c => c.addEventListener('click', () => {
      const cls = c.dataset.cls;
      navigator.clipboard.writeText('<i class="' + cls + '"></i>');
      const t = document.createElement('div');
      t.className = 'position-absolute badge bg-success'; t.textContent = '✓ Copied!';
      t.style.cssText = 'top:-8px;left:50%;transform:translateX(-50%);z-index:5';
      c.style.position = 'relative'; c.appendChild(t);
      setTimeout(() => t.remove(), 1200);
    }));
  }
  ['rxSearch','rxVariant','rxCat','rxColor','rxSize'].forEach(id => document.getElementById(id).addEventListener('input', renderGrid));
  renderGrid();

  // Compare
  const pairs = ['home-4','user','heart-3','star','notification-3','settings-3','search','shopping-cart-2'];
  document.getElementById('rxCompare').innerHTML = pairs.map(p => '<div class="col-6 col-md-3 mb-3"><div class="d-flex justify-content-around align-items-center p-2"><div><i class="ri-' + p + '-line fs-1 text-primary"></i><div class="small font-mono mt-1">' + p + '-line</div></div><div><i class="ri-' + p + '-fill fs-1 text-primary"></i><div class="small font-mono mt-1">' + p + '-fill</div></div></div></div>').join('');

  // Code gen
  function buildRg() {
    const name = document.getElementById('rgName').value.trim() || 'home-4';
    const style = document.getElementById('rgStyle').value;
    const size = document.getElementById('rgSize').value;
    const color = document.getElementById('rgColor').value;
    const cls = 'ri-' + name + style;
    const html = '<i class="' + cls + '" style="font-size:' + size + 'px;color:' + color + '"></i>';
    document.getElementById('rgPreview').className = cls;
    document.getElementById('rgPreview').style.cssText = 'font-size:' + size + 'px;color:' + color;
    document.getElementById('rgOut').textContent = html;
  }
  ['rgName','rgStyle','rgSize','rgColor'].forEach(id => document.getElementById(id).addEventListener('input', buildRg));
  document.getElementById('rgCopy').addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('rgOut').textContent);
    const b = document.getElementById('rgCopy'); const old = b.innerHTML;
    b.innerHTML = '<i class="ri-check-line me-1"></i>Copied!'; b.className = 'btn btn-success btn-sm mt-2 w-100';
    setTimeout(() => { b.innerHTML = old; b.className = 'btn btn-primary btn-sm mt-2 w-100'; }, 1500);
  });
  buildRg();
});

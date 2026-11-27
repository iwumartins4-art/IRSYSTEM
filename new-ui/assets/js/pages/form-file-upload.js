/* form-file-upload.js — auto-extracted from inline <script> blocks of form-file-upload.html */
document.addEventListener('DOMContentLoaded', () => {
  const dz = document.getElementById('dz'), dzInput = document.getElementById('dzInput');
  const list = document.getElementById('dzList'), empty = document.getElementById('dzEmpty'), count = document.getElementById('dzCount');
  let files = [];

  dz.addEventListener('click', () => dzInput.click());
  dz.addEventListener('dragover', e => { e.preventDefault(); dz.style.borderColor = 'var(--ny-primary)'; dz.style.background = 'rgba(91,61,240,.08)'; });
  dz.addEventListener('dragleave', () => { dz.style.borderColor = 'var(--ny-border)'; dz.style.background = 'var(--ny-hover)'; });
  dz.addEventListener('drop', e => { e.preventDefault(); dz.style.borderColor = 'var(--ny-border)'; dz.style.background = 'var(--ny-hover)'; addFiles(Array.from(e.dataTransfer.files)); });
  dzInput.addEventListener('change', e => addFiles(Array.from(e.target.files)));

  function addFiles(arr) {
    arr.forEach(f => {
      const item = { name: f.name, size: f.size, type: f.type, progress: 0, id: Date.now() + Math.random() };
      files.push(item); render();
      // Simulate upload progress
      const interval = setInterval(() => {
        item.progress += Math.random() * 15;
        if (item.progress >= 100) { item.progress = 100; clearInterval(interval); }
        render();
      }, 200);
    });
  }
  function fmtSize(b) { return b < 1024 ? b + ' B' : b < 1048576 ? (b/1024).toFixed(1) + ' KB' : (b/1048576).toFixed(1) + ' MB'; }
  function iconFor(type) {
    if (type.startsWith('image/index.html')) return ['file-image','success'];
    if (type === 'application/pdf') return ['file-pdf-box','danger'];
    if (type.includes('word')) return ['file-word','info'];
    if (type.includes('sheet') || type.includes('excel')) return ['file-excel','success'];
    if (type.includes('zip')) return ['folder-zip','warning'];
    return ['file','primary'];
  }
  function render() {
    if (!files.length) { list.innerHTML = ''; list.appendChild(empty); count.textContent = 0; return; }
    list.innerHTML = '';
    files.forEach(f => {
      const [ic, c] = iconFor(f.type);
      const div = document.createElement('div');
      div.className = 'd-flex align-items-center gap-3 p-3 border-bottom';
      div.innerHTML = '<i class="mdi mdi-' + ic + ' text-' + c + ' ny-fs-18"></i><div class="flex-grow-1"><div class="d-flex justify-content-between mb-1"><span class="fw-semibold small">' + f.name + '</span><small class="text-muted">' + fmtSize(f.size) + '</small></div><div class="progress progress-sm"><div class="progress-bar bg-' + c + '" style="width:' + Math.min(100, f.progress) + '%"></div></div></div><button class="btn btn-icon btn-sm btn-soft-danger" data-id="' + f.id + '"><i class="mdi mdi-close"></i></button>';
      div.querySelector('button').addEventListener('click', () => { files = files.filter(x => x.id !== f.id); render(); });
      list.appendChild(div);
    });
    count.textContent = files.length;
  }
  document.getElementById('dzClear').addEventListener('click', () => { files = []; render(); });

  // ===== Image Gallery Upload with preview =====
  const igZone = document.getElementById('igZone'), igInput = document.getElementById('igInput'), igGrid = document.getElementById('igGrid');
  let igFiles = [];
  igZone.addEventListener('click', () => igInput.click());
  igZone.addEventListener('dragover', e => { e.preventDefault(); igZone.classList.add('dragover'); });
  igZone.addEventListener('dragleave', () => igZone.classList.remove('dragover'));
  igZone.addEventListener('drop', e => { e.preventDefault(); igZone.classList.remove('dragover'); igAdd([...e.dataTransfer.files]); });
  igInput.addEventListener('change', e => igAdd([...e.target.files]));
  document.addEventListener('paste', e => {
    const items = [...(e.clipboardData?.items || [])].filter(i => i.type.startsWith('image/index.html'));
    if (items.length) { igAdd(items.map(i => i.getAsFile())); }
  });
  function igAdd(arr) {
    arr.filter(f => f.type.startsWith('image/index.html') && f.size < 5 * 1024 * 1024).forEach(f => {
      igFiles.push({ file: f, url: URL.createObjectURL(f), id: Date.now() + Math.random() });
    });
    igRender();
  }
  function igRender() {
    igGrid.innerHTML = '';
    igFiles.forEach(it => {
      const col = document.createElement('div'); col.className = 'col-6 col-md-4 col-lg-3';
      col.innerHTML = '<div class="position-relative rounded overflow-hidden bg-light-soft sx-2344d62e"><img src="' + it.url + '" class="w-100 h-100 ny-obj-cover"><div class="position-absolute top-0 end-0 m-1"><button class="btn btn-sm btn-danger rounded-circle p-0 sx-026cc124"><i class="mdi mdi-close"></i></button></div><div class="position-absolute bottom-0 start-0 end-0 p-2 small text-white text-truncate sx-8ed2e0dc">' + it.file.name + '</div></div>';
      col.querySelector('button').addEventListener('click', e => { e.stopPropagation(); igFiles = igFiles.filter(x => x.id !== it.id); igRender(); });
      col.querySelector('img').addEventListener('click', () => {
        const m = new bootstrap.Modal(document.getElementById('igModal'));
        document.getElementById('igModalImg').src = it.url;
        document.getElementById('igModalName').textContent = it.file.name + ' · ' + fmtSize(it.file.size);
        m.show();
      });
      igGrid.appendChild(col);
    });
    document.getElementById('igStatus').textContent = igFiles.length + ' image' + (igFiles.length !== 1 ? 's' : '');
  }

  // ===== Avatar Cropper =====
  const avInput = document.getElementById('avInput'), avPrev = document.getElementById('avPrev'), avSize = document.getElementById('avSize'), avFit = document.getElementById('avFit'), avShape = document.getElementById('avShape');
  avInput.addEventListener('change', e => { const f = e.target.files[0]; if (f) { avPrev.src = URL.createObjectURL(f); document.getElementById('avMeta').textContent = f.name; }});
  function syncAv() {
    avPrev.style.width = avSize.value + 'px';
    avPrev.style.height = avSize.value + 'px';
    avPrev.style.objectFit = avFit.value;
    avPrev.style.borderRadius = avShape.value === 'circle' ? '50%' : (avShape.value === 'rounded' ? '12px' : '0');
    document.getElementById('avSizeV').textContent = avSize.value + 'px';
  }
  [avSize, avFit, avShape].forEach(i => i.addEventListener('input', syncAv)); syncAv();

  // ===== File restrictions / validation =====
  const vrInput = document.getElementById('vrInput'), vrList = document.getElementById('vrList');
  const vrMaxFiles = document.getElementById('vrMaxFiles'), vrMaxSize = document.getElementById('vrMaxSize'), vrTypes = document.getElementById('vrTypes');
  let vrFiles = [];
  vrInput.addEventListener('change', e => {
    const arr = [...e.target.files];
    const max = +vrMaxFiles.value, maxBytes = +vrMaxSize.value * 1024 * 1024;
    const allowed = vrTypes.value.split(',').map(s => s.trim().toLowerCase());
    const results = arr.map(f => {
      const ext = '.' + f.name.split('.').pop().toLowerCase();
      const errs = [];
      if (!allowed.includes(ext)) errs.push('Type not allowed (need ' + vrTypes.value + ')');
      if (f.size > maxBytes) errs.push('Too large (max ' + vrMaxSize.value + ' MB)');
      return { file: f, errs };
    });
    if (results.length > max) results.slice(max).forEach(r => r.errs.push('Exceeds max files (' + max + ')'));
    vrFiles = results;
    vrRender();
  });
  function vrRender() {
    vrList.innerHTML = '';
    let okCount = 0, errCount = 0;
    vrFiles.forEach(r => {
      const ok = !r.errs.length;
      if (ok) okCount++; else errCount++;
      const row = document.createElement('div');
      row.className = 'd-flex align-items-center gap-2 p-2 border-bottom';
      row.innerHTML = '<i class="mdi ' + (ok ? 'mdi-check-circle text-success' : 'mdi-alert-circle text-danger') + ' fs-5"></i><div class="flex-grow-1"><div class="fw-semibold small">' + r.file.name + '</div><div class="small text-muted">' + fmtSize(r.file.size) + (r.errs.length ? ' · <span class="text-danger">' + r.errs.join(', ') + '</span>' : '') + '</div></div>';
      vrList.appendChild(row);
    });
    document.getElementById('vrSummary').innerHTML = '<span class="badge badge-soft-success">' + okCount + ' valid</span> <span class="badge badge-soft-danger">' + errCount + ' invalid</span>';
  }

  // ===== Camera capture =====
  const camBtn = document.getElementById('camBtn'), camVideo = document.getElementById('camVideo'), camCanvas = document.getElementById('camCanvas'), camShot = document.getElementById('camShot'), camStop = document.getElementById('camStop'), camOut = document.getElementById('camOut');
  let camStream = null;
  camBtn.addEventListener('click', async () => {
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ video: true });
      camVideo.srcObject = camStream;
      camVideo.style.display = ''; camShot.style.display = ''; camStop.style.display = ''; camBtn.style.display = 'none';
    } catch (err) { camOut.innerHTML = '<div class="alert alert-warning small mb-0"><i class="mdi mdi-camera-off me-1"></i>Camera not available: ' + err.message + '</div>'; }
  });
  camShot.addEventListener('click', () => {
    camCanvas.width = camVideo.videoWidth; camCanvas.height = camVideo.videoHeight;
    camCanvas.getContext('2d').drawImage(camVideo, 0, 0);
    const img = document.createElement('img');
    img.src = camCanvas.toDataURL('image/png');
    img.className = 'img-fluid rounded mb-2';
    camOut.prepend(img);
  });
  camStop.addEventListener('click', () => {
    if (camStream) camStream.getTracks().forEach(t => t.stop());
    camVideo.style.display = 'none'; camShot.style.display = 'none'; camStop.style.display = 'none'; camBtn.style.display = '';
  });

  // ===== URL Import =====
  document.getElementById('urlImport').addEventListener('click', () => {
    const url = document.getElementById('urlInput').value.trim();
    if (!url) return;
    const out = document.getElementById('urlOut');
    const img = document.createElement('img');
    img.src = url;
    img.className = 'img-fluid rounded';
    img.style.maxHeight = '200px';
    img.onerror = () => { out.innerHTML = '<div class="alert alert-danger small mb-0">Failed to load image from URL</div>'; };
    img.onload = () => { out.innerHTML = ''; out.appendChild(img); };
    out.innerHTML = '<div class="small text-muted">Loading...</div>';
    setTimeout(() => out.appendChild(img), 50);
  });

  // ===== Bulk Action Mock Upload =====
  document.getElementById('startUpload').addEventListener('click', () => {
    const items = document.querySelectorAll('#queueList .queue-item');
    items.forEach((row, i) => {
      const bar = row.querySelector('.progress-bar');
      const stat = row.querySelector('.queue-status');
      stat.textContent = 'Uploading...';
      stat.className = 'queue-status badge badge-soft-info';
      let p = 0;
      const interval = setInterval(() => {
        p += Math.random() * 12;
        if (p >= 100) { p = 100; clearInterval(interval); stat.textContent = '✓ Done'; stat.className = 'queue-status badge badge-soft-success'; }
        bar.style.width = p + '%';
      }, 150 + i * 50);
    });
  });
  document.getElementById('pauseUpload').addEventListener('click', () => {
    document.querySelectorAll('#queueList .queue-status').forEach(s => { s.textContent = '⏸ Paused'; s.className = 'queue-status badge badge-soft-warning'; });
  });
});

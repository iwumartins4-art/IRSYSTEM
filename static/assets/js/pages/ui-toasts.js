/* ui-toasts.js — auto-extracted from inline <script> blocks of ui-toasts.html */
// Toast container map (one per position)
function getCont(pos) {
  pos = pos || 'top-0 end-0';
  const id = 'tCont-' + pos.replace(/\s/g, '-');
  let c = document.getElementById(id);
  if (!c) {
    c = document.createElement('div');
    c.id = id;
    c.className = 'toast-container position-fixed p-3 ' + pos;
    c.style.zIndex = 2000;
    document.body.appendChild(c);
  }
  return c;
}

function bsToast(html, opts, pos) {
  const el = document.createElement('div');
  el.innerHTML = html.trim();
  const node = el.firstChild;
  getCont(pos).appendChild(node);
  const t = new bootstrap.Toast(node, opts || { delay: 3500 });
  t.show();
  node.addEventListener('hidden.bs.toast', () => node.remove());
  return node;
}

// 1) Basic colored toast with title + message
function showT(type, title, msg, icon, pos) {
  const bg = type === 'dark' ? 'bg-dark' : 'text-bg-' + type;
  const ic = icon ? '<i class="mdi mdi-' + icon + ' me-2"></i>' : '';
  bsToast('<div class="toast ' + bg + ' border-0"><div class="d-flex"><div class="toast-body">' + ic + '<strong>' + title + '</strong>' + (msg ? '<br><small>' + msg + '</small>' : '') + '</div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>', null, pos);
}

// 2) Soft icon variant (white card, colored icon)
function showTSoft(type, title, msg, icon) {
  bsToast('<div class="toast border-0 shadow-lg"><div class="toast-body d-flex gap-3 align-items-start p-3"><span class="nyt-icon-wrap nyt-soft bg-' + type + '-soft"><i class="mdi mdi-' + icon + '"></i></span><div class="flex-grow-1"><div class="fw-bold small">' + title + '</div><div class="small text-muted">' + msg + '</div></div><button class="btn-close" data-bs-dismiss="toast"></button></div></div>');
}

// 3) Gradient variant
function showTGrad(type, title, msg, icon) {
  bsToast('<div class="toast nyt-gradient-' + type + ' border-0"><div class="toast-body d-flex gap-3 align-items-center"><i class="mdi mdi-' + icon + ' sx-342031af"></i><div class="flex-grow-1"><div class="fw-bold">' + title + '</div><div class="small ny-op-9">' + msg + '</div></div><button class="btn-close btn-close-white" data-bs-dismiss="toast"></button></div></div>', { delay: 5000 });
}

// 4) With action button
function showTAction(type, title, msg, icon, action) {
  bsToast('<div class="toast border-0 shadow-lg"><div class="toast-body d-flex gap-3 align-items-center p-3"><span class="nyt-icon-wrap nyt-soft bg-' + type + '-soft"><i class="mdi mdi-' + icon + '"></i></span><div class="flex-grow-1"><div class="fw-bold small">' + title + '</div><div class="small text-muted">' + msg + '</div></div><button class="btn btn-soft-' + type + ' btn-sm" data-bs-dismiss="toast">' + action + '</button></div></div>', { delay: 5000 });
}

// 5) Undo pattern
function showTUndo(title, msg) {
  bsToast('<div class="toast border-0 shadow-lg"><div class="toast-body d-flex gap-3 align-items-center p-3"><span class="nyt-icon-wrap nyt-soft bg-danger-soft"><i class="mdi mdi-delete"></i></span><div class="flex-grow-1"><div class="fw-bold small">' + title + '</div><div class="small text-muted">' + msg + '</div></div><button class="btn btn-soft-primary btn-sm" data-bs-dismiss="toast"><i class="mdi mdi-undo me-1"></i>Undo</button></div></div>', { delay: 5000 });
}

// 6) Progress bar
function showTProg(type, title, msg) {
  bsToast('<div class="toast nyt-progress-bar border-0 shadow-lg"><div class="toast-body d-flex gap-3 align-items-center p-3"><span class="nyt-icon-wrap nyt-soft bg-' + type + '-soft"><i class="mdi mdi-content-save"></i></span><div class="flex-grow-1"><div class="fw-bold small">' + title + '</div><div class="small text-muted">' + msg + '</div></div></div></div>', { delay: 4000 });
}

// 7) User/social toast
function showTUser(name, action, msg, n) {
  const avatars = ['', 'assets/images/avatars/avatar-03.jpg', 'assets/images/avatars/avatar-01.jpg', 'assets/images/avatars/avatar-02.jpg'];
  bsToast('<div class="toast border-0 shadow-lg"><div class="toast-header"><img src="' + avatars[n] + '" class="avatar-sm me-2"><strong class="me-auto">' + name + '</strong><small class="text-muted">just now</small><button class="btn-close" data-bs-dismiss="toast"></button></div><div class="toast-body"><div class="small mb-2">' + action + '</div><div class="small fst-italic text-muted">' + msg + '</div><div class="mt-2 d-flex gap-1"><button class="btn btn-sm btn-primary" data-bs-dismiss="toast">View</button><button class="btn btn-sm btn-soft-secondary" data-bs-dismiss="toast">Dismiss</button></div></div></div>', { delay: 8000 });
}

// 8) Multiple stacked
function showTMulti() {
  ['success','info','warning'].forEach((type, i) => {
    setTimeout(() => showT(type, ['Saved','Heads up','Watch out'][i], 'Toast #' + (i + 1)), i * 250);
  });
}

// 9) Persistent
function showTPersistent() {
  bsToast('<div class="toast text-bg-danger border-0"><div class="d-flex"><div class="toast-body"><div class="fw-bold"><i class="mdi mdi-alert-octagon me-1"></i>Critical: server is down</div><div class="small mt-1 ny-op-9">prod-eu-1 unreachable. Engineers paged.</div></div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>', { autohide: false });
}

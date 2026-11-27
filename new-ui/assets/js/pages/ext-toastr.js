/* ext-toastr.js — auto-extracted from inline <script> blocks of ext-toastr.html */
function nyT(type, title, msg, icon, pos) {
  const bgMap = { primary:'bg-primary', success:'bg-success', info:'bg-info', warning:'bg-warning', danger:'bg-danger' };
  let cont = document.getElementById('toastCont-' + (pos || 'top-0 end-0').replace(/\s/g,'-'));
  if (!cont) {
    cont = document.createElement('div');
    cont.id = 'toastCont-' + (pos || 'top-0 end-0').replace(/\s/g,'-');
    cont.className = 'toast-container position-fixed p-3 ' + (pos || 'top-0 end-0');
    cont.style.zIndex = 2000;
    document.body.appendChild(cont);
  }
  const el = document.createElement('div');
  el.className = 'toast align-items-center text-white border-0 ' + bgMap[type];
  el.innerHTML = '<div class="d-flex"><div class="toast-body">' + (icon ? '<i class="mdi mdi-' + icon + ' me-2"></i>' : '') + '<strong>' + title + '</strong><br><small>' + msg + '</small></div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>';
  cont.appendChild(el);
  const t = new bootstrap.Toast(el, { delay: 3500 }); t.show();
  el.addEventListener('hidden.bs.toast', () => el.remove());
}

/* ui-placeholders.js — auto-extracted from inline <script> blocks of ui-placeholders.html */
document.addEventListener('DOMContentLoaded', () => {
  const demo = document.getElementById('loadDemo');
  const btn = document.getElementById('loadToggle');
  const real = demo.innerHTML;
  const skel =
    '<div class="d-flex gap-3 align-items-center placeholder-glow">' +
      '<span class="skel skel-circle placeholder ny-size-56"></span>' +
      '<div class="flex-grow-1">' +
        '<span class="skel skel-line placeholder sx-daa9f782"></span>' +
        '<span class="skel skel-line placeholder sx-5ec75fef"></span>' +
      '</div>' +
      '<span class="skel placeholder ny-pill-80"></span>' +
    '</div>';
  let loading = false;
  btn.addEventListener('click', () => {
    loading = !loading;
    demo.innerHTML = loading ? skel : real;
    btn.innerHTML = loading
      ? '<i class="mdi mdi-check me-1"></i>Show loaded'
      : '<i class="mdi mdi-refresh me-1"></i>Show loading';
  });
});

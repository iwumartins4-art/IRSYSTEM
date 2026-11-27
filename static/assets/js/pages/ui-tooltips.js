/* ui-tooltips.js — auto-extracted from inline <script> blocks of ui-tooltips.html */
// Re-init any tooltips inserted after page load
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
    if (bootstrap.Tooltip.getInstance(el)) return;
    new bootstrap.Tooltip(el);
  });
});

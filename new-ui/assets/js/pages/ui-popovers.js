/* ui-popovers.js — auto-extracted from inline <script> blocks of ui-popovers.html */
// Re-init popovers AFTER the page-injected HTML appears (app.js already does this on load)
document.addEventListener('DOMContentLoaded', () => {
  // Allow click anywhere outside to dismiss focus-triggered popovers — Bootstrap default behavior
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach(el => {
    if (bootstrap.Popover.getInstance(el)) return; // already initialized by app.js
    new bootstrap.Popover(el);
  });
});

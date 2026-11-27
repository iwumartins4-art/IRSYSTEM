/* timeline.js — auto-extracted from inline <script> blocks of timeline.html */
document.addEventListener('DOMContentLoaded', () => {
  const filters = document.querySelectorAll('.tlFilter');
  const items = document.querySelectorAll('.tlItem');
  filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => { x.classList.remove('btn-primary'); x.classList.add('btn-soft-secondary'); });
    f.classList.remove('btn-soft-secondary'); f.classList.add('btn-primary');
    const t = f.dataset.type;
    items.forEach(it => { it.style.display = (t === 'all' || it.dataset.type === t) ? '' : 'none'; });
  }));
});

/* search.js — auto-extracted from inline <script> blocks of search.html */
document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('bigSearch');
  const items = document.querySelectorAll('.srItem');
  const empty = document.getElementById('srEmpty');
  const vis = document.getElementById('visCount');
  const types = document.querySelectorAll('.srType');
  let currentType = 'all';

  function apply() {
    const q = (search.value || '').toLowerCase().trim();
    let visible = 0;
    items.forEach(it => {
      const text = it.textContent.toLowerCase();
      const matchType = currentType === 'all' || it.dataset.type === currentType;
      const matchSearch = !q || text.includes(q);
      it.style.display = (matchType && matchSearch) ? '' : 'none';
      if (matchType && matchSearch) visible++;
    });
    vis.textContent = visible;
    empty.style.display = visible === 0 ? '' : 'none';
  }
  search.addEventListener('input', apply);
  types.forEach(t => t.addEventListener('click', () => {
    types.forEach(x => { x.classList.remove('btn-soft-primary','active'); x.classList.add('btn-soft-secondary'); });
    t.classList.remove('btn-soft-secondary'); t.classList.add('btn-soft-primary','active');
    currentType = t.dataset.type;
    apply();
  }));
});

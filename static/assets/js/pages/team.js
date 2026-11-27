/* team.js — auto-extracted from inline <script> blocks of team.html */
document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('teamSearch');
  const filters = document.querySelectorAll('.teamFilter');
  const cards = document.querySelectorAll('.teamCard');
  const empty = document.getElementById('teamEmpty');
  let currentDept = 'all';

  function apply() {
    const q = (search.value || '').toLowerCase().trim();
    let visible = 0;
    cards.forEach(c => {
      const matchDept = currentDept === 'all' || c.dataset.dept === currentDept;
      const matchSearch = !q || c.dataset.name.includes(q) || c.dataset.role.includes(q) || c.dataset.loc.includes(q);
      c.style.display = (matchDept && matchSearch) ? '' : 'none';
      if (matchDept && matchSearch) visible++;
    });
    empty.style.display = visible === 0 ? '' : 'none';
  }

  search.addEventListener('input', apply);
  filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => { x.classList.remove('btn-primary'); x.classList.add('btn-soft-secondary'); });
    f.classList.remove('btn-soft-secondary'); f.classList.add('btn-primary');
    currentDept = f.dataset.dept;
    apply();
  }));
});

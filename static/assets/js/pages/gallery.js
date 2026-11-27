/* gallery.js — auto-extracted from inline <script> blocks of gallery.html */
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.galCard');
  const filters = document.querySelectorAll('.galFilter');
  const search = document.getElementById('galSearch');
  const empty = document.getElementById('galEmpty');
  let currentCat = 'all';

  function apply() {
    const q = (search.value || '').toLowerCase().trim();
    let visible = 0;
    cards.forEach(c => {
      const matchCat = currentCat === 'all' || c.dataset.cat === currentCat;
      const matchSearch = !q || c.dataset.name.includes(q);
      c.style.display = (matchCat && matchSearch) ? '' : 'none';
      if (matchCat && matchSearch) visible++;
    });
    empty.style.display = visible === 0 ? '' : 'none';
  }
  filters.forEach(f => f.addEventListener('click', e => {
    e.preventDefault();
    filters.forEach(x => x.classList.remove('active'));
    f.classList.add('active');
    currentCat = f.dataset.cat;
    apply();
  }));
  search.addEventListener('input', apply);

  // Lightbox
  document.querySelectorAll('.galOpen').forEach(a => a.addEventListener('click', e => {
    document.getElementById('galModalImg').src = a.dataset.src;
    document.getElementById('galModalTitle').textContent = a.dataset.title;
    document.getElementById('galModalSize').textContent = 'Size: ' + a.dataset.size;
  }));
});

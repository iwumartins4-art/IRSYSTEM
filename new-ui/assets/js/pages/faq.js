/* faq.js — auto-extracted from inline <script> blocks of faq.html */
document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('faqSearch');
  const noResults = document.getElementById('faqNoResults');
  const items = Array.from(document.querySelectorAll('.faqItem'));
  const sections = Array.from(document.querySelectorAll('.faqSection'));
  const cats = Array.from(document.querySelectorAll('.faqCat'));

  function filter(query) {
    query = (query || '').toLowerCase().trim();
    let total = 0;
    items.forEach(it => {
      const match = !query || it.dataset.q.includes(query) || it.dataset.a.includes(query);
      it.style.display = match ? '' : 'none';
      if (match) total++;
    });
    sections.forEach(s => {
      const anyVisible = s.querySelectorAll('.faqItem:not([style*="display: none"])').length > 0;
      s.style.display = anyVisible ? '' : 'none';
    });
    noResults.style.display = total === 0 ? '' : 'none';
  }

  search.addEventListener('input', e => filter(e.target.value));
  document.querySelectorAll('.faqQuick').forEach(b => b.addEventListener('click', () => { search.value = b.dataset.q; filter(b.dataset.q); }));

  cats.forEach(c => c.addEventListener('click', e => {
    e.preventDefault();
    cats.forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    const target = c.dataset.cat;
    sections.forEach(s => s.style.display = s.dataset.cat === target ? '' : 'none');
    search.value = '';
    noResults.style.display = 'none';
  }));
});

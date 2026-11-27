/* pricing.js — auto-extracted from inline <script> blocks of pricing.html */
document.addEventListener('DOMContentLoaded', () => {
  const m = document.getElementById('pBillMonthly');
  const a = document.getElementById('pBillAnnual');
  function setBilling(annual) {
    document.querySelectorAll('.p-monthly').forEach(el => el.style.display = annual ? 'none' : '');
    document.querySelectorAll('.p-annual').forEach(el => el.style.display = annual ? '' : 'none');
    m.classList.toggle('btn-primary', !annual);
    m.style.background = !annual ? '' : 'transparent';
    m.style.color = !annual ? '' : 'var(--ny-body)';
    a.classList.toggle('btn-primary', annual);
    a.style.background = annual ? '' : 'transparent';
    a.style.color = annual ? '' : 'var(--ny-body)';
  }
  m.addEventListener('click', () => setBilling(false));
  a.addEventListener('click', () => setBilling(true));
});

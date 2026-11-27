/* ext-ratings.js — auto-extracted from inline <script> blocks of ext-ratings.html */
document.addEventListener('DOMContentLoaded', () => {
  let rating = 0;
  const stars = document.querySelectorAll('.iStar');
  const label = document.getElementById('iRateLabel');
  const sub = document.getElementById('iSubmit');
  const labels = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
  function paint(v) { stars.forEach((s, i) => { if (i < v) { s.classList.remove('mdi-star-outline'); s.classList.add('mdi-star'); s.style.color = '#fbbf24'; } else { s.classList.remove('mdi-star'); s.classList.add('mdi-star-outline'); s.style.color = '#cbd5e1'; } }); }
  stars.forEach((s, i) => {
    s.addEventListener('mouseenter', () => paint(i + 1));
    s.addEventListener('click', () => { rating = i + 1; paint(rating); label.textContent = 'You rated: ' + labels[rating]; sub.disabled = false; });
  });
  document.getElementById('iRate').addEventListener('mouseleave', () => paint(rating));
  sub.addEventListener('click', () => { label.textContent = 'Thanks for your ' + rating + '-star rating!'; sub.disabled = true; });
});

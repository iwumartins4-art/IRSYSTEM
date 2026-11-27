/* ext-session.js — auto-extracted from inline <script> blocks of ext-session.html */
document.addEventListener('DOMContentLoaded', () => {
  let seconds = 300; let interval;
  function fmt(s) { return String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0'); }
  function tick() {
    seconds--;
    document.getElementById('sCountdown').textContent = fmt(seconds);
    document.getElementById('sBar').style.width = (seconds/300*100) + '%';
    if (seconds <= 0) { clearInterval(interval); document.getElementById('sCountdown').textContent = 'EXPIRED'; document.getElementById('sBar').classList.remove('bg-warning'); document.getElementById('sBar').classList.add('bg-danger'); }
  }
  interval = setInterval(tick, 1000);
  document.getElementById('sExtend').addEventListener('click', () => { seconds = 300; document.getElementById('sBar').classList.remove('bg-danger'); document.getElementById('sBar').classList.add('bg-warning'); });
});

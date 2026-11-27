/* ext-tour.js — auto-extracted from inline <script> blocks of ext-tour.html */
document.addEventListener('DOMContentLoaded', () => {
  const steps = [
    {title:'Welcome to Nyvora', desc:'Get a quick tour of what Nyvora can do for you and your team.', icon:'rocket-launch'},
    {title:'Navigation', desc:'Use the sidebar to navigate between dashboards, apps and components.', icon:'view-dashboard'},
    {title:'Customizer', desc:'Click the settings icon top-right to change theme, layout and colors.', icon:'palette'},
    {title:'Profile', desc:'Manage your account from the avatar menu in the topbar.', icon:'account-circle'},
    {title:'Get help', desc:'Visit the FAQ page or contact support anytime.', icon:'lifebuoy'}
  ];
  let cur = 0;
  const m = new bootstrap.Modal(document.getElementById('tourModal'));
  function render() {
    const s = steps[cur];
    document.getElementById('tourTitle').textContent = s.title;
    document.getElementById('tourDesc').textContent = s.desc;
    document.getElementById('tourIcon').className = 'mdi mdi-' + s.icon;
    document.getElementById('tourBack').disabled = cur === 0;
    document.getElementById('tourNext').textContent = cur === steps.length - 1 ? '✓ Finish' : 'Next →';
    document.getElementById('tourDots').innerHTML = steps.map((_, i) => '<span style="width:10px;height:10px;border-radius:50%;background:' + (i === cur ? 'var(--ny-primary)' : 'var(--ny-border)') + '"></span>').join('');
  }
  document.getElementById('tourStart').addEventListener('click', () => { cur = 0; render(); m.show(); });
  document.getElementById('tourSkip').addEventListener('click', () => m.hide());
  document.getElementById('tourBack').addEventListener('click', () => { if (cur > 0) cur--; render(); });
  document.getElementById('tourNext').addEventListener('click', () => { if (cur < steps.length - 1) { cur++; render(); } else { m.hide(); } });
});

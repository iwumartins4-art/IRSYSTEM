/* form-layouts.js — auto-extracted from inline <script> blocks of form-layouts.html */
document.addEventListener('DOMContentLoaded', () => {
  // Conditional fields
  const acct = document.getElementById('acctType');
  const map = { personal: 'condPersonal', business: 'condBusiness', 'non-profit': 'condNonprofit' };
  acct.addEventListener('change', () => {
    Object.values(map).forEach(id => document.getElementById(id).style.display = 'none');
    document.getElementById(map[acct.value]).style.display = '';
  });
});

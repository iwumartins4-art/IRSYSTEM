/* tables-responsive.js — auto-extracted from inline <script> blocks of tables-responsive.html */
document.addEventListener('DOMContentLoaded', () => {
  // ===== Mobile cards toggle =====
  const orders = [
    { customer: 'Alex Morgan', email: 'alex@nyvora.io', order: '#NYV-2901', status: 'Paid', cls: 'success', amount: 289, date: 'Jun 25, 2026' },
    { customer: 'Sarah Connor', email: 'sarah@nyvora.io', order: '#NYV-2902', status: 'Pending', cls: 'warning', amount: 549, date: 'Jun 25, 2026' },
    { customer: 'Mike Ross', email: 'mike@nyvora.io', order: '#NYV-2903', status: 'Paid', cls: 'success', amount: 412, date: 'Jun 24, 2026' },
    { customer: 'Harvey Specter', email: 'harvey@nyvora.io', order: '#NYV-2904', status: 'Refunded', cls: 'danger', amount: 189, date: 'Jun 24, 2026' },
    { customer: 'Jenny Wilson', email: 'jenny@nyvora.io', order: '#NYV-2905', status: 'Paid', cls: 'success', amount: 789, date: 'Jun 23, 2026' }
  ];
  document.getElementById('mvCards').innerHTML = orders.map(o => '<div class="col-md-6 col-lg-4"><div class="p-3 rounded border h-100"><div class="d-flex justify-content-between mb-2"><strong>' + o.order + '</strong><span class="badge badge-soft-' + o.cls + '">' + o.status + '</span></div><div class="fw-semibold">' + o.customer + '</div><div class="small text-muted mb-2">' + o.email + '</div><div class="d-flex justify-content-between"><span class="small text-muted">' + o.date + '</span><strong class="text-primary">$' + o.amount + '</strong></div></div></div>').join('');
  document.getElementById('mvTable').addEventListener('click', () => {
    document.getElementById('mvTableView').style.display = ''; document.getElementById('mvCardView').style.display = 'none';
    document.getElementById('mvTable').classList.add('active'); document.getElementById('mvCard').classList.remove('active');
  });
  document.getElementById('mvCard').addEventListener('click', () => {
    document.getElementById('mvTableView').style.display = 'none'; document.getElementById('mvCardView').style.display = '';
    document.getElementById('mvCard').classList.add('active'); document.getElementById('mvTable').classList.remove('active');
  });

  // ===== Sticky first column wide table =====
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const regions = ['North America','South America','Europe','Asia Pacific','Middle East','Africa','Australia'];
  let head = '<th>Region</th>';
  months.forEach(m => head += '<th class="text-end sx-ec46ce82">' + m + '</th>');
  head += '<th class="text-end sx-4569e1e3">Total</th>';
  document.getElementById('stickyHead').innerHTML = head;
  let bodyHtml = '';
  regions.forEach((r, ri) => {
    bodyHtml += '<tr><td><strong>' + r + '</strong></td>';
    let total = 0;
    months.forEach((m, mi) => {
      const v = Math.floor(20000 + (Math.sin(ri * 3 + mi) * 0.5 + 0.5) * 80000);
      total += v;
      bodyHtml += '<td class="text-end font-mono small">$' + (v / 1000).toFixed(1) + 'k</td>';
    });
    bodyHtml += '<td class="text-end fw-bold sx-3a78925f">$' + (total / 1000).toFixed(0) + 'k</td></tr>';
  });
  document.getElementById('stickyBody').innerHTML = bodyHtml;

  // ===== Collapsible columns =====
  document.getElementById('ccBreak').addEventListener('change', e => {
    const level = +e.target.value;
    document.querySelectorAll('#ccBody tr').forEach((tr, ri) => {
      tr.querySelectorAll('td').forEach((td, ci) => {
        const prio = +document.querySelectorAll('th[data-prio]')[ci].dataset.prio;
        if (level === 0) td.classList.remove('cc-hide');
        else if (level === 1) td.classList.toggle('cc-hide', prio === 3);
        else td.classList.toggle('cc-hide', prio !== 1);
      });
    });
    document.querySelectorAll('th[data-prio]').forEach(th => {
      const prio = +th.dataset.prio;
      if (level === 0) th.classList.remove('cc-hide');
      else if (level === 1) th.classList.toggle('cc-hide', prio === 3);
      else th.classList.toggle('cc-hide', prio !== 1);
    });
  });

  // ===== Master/Detail =====
  const items = [
    { id: 1, title: 'Q2 Performance Review', date: '2026-06-25', author: 'Alex Morgan', body: 'Strong quarter — revenue +18% YoY. Acquired 142 new customers, churn at 2.1%. Notable wins: Acme Corp ($240k ARR), Globex Inc ($180k ARR). Top focus next quarter: international expansion and onboarding velocity.' },
    { id: 2, title: 'Pricing Strategy Update', date: '2026-06-24', author: 'Sarah Connor', body: 'Implementing usage-based tier for Enterprise. New "team" tier at $99/mo for 10 seats. A/B test showed 23% lift in conversion on annual checkout.' },
    { id: 3, title: 'Engineering Roadmap Q3', date: '2026-06-23', author: 'Mike Ross', body: 'Priority initiatives: real-time collaboration v2, mobile app launch, AI assist beta. Tech debt: migrate remaining services to TypeScript, sunset legacy auth.' },
    { id: 4, title: 'Customer Advisory Board', date: '2026-06-22', author: 'Harvey Specter', body: 'CAB meets quarterly. Members: 8 enterprise customers + 4 mid-market. Topics this quarter: AI features, compliance (SOC2 Type 2), API improvements.' },
    { id: 5, title: 'Brand Refresh Update', date: '2026-06-20', author: 'Jenny Wilson', body: 'New logo and color palette rolling out. Marketing site relaunching July 1. App UI refresh aligned with new brand will follow in Q4.' }
  ];
  const mdList = document.getElementById('mdList'), mdDetail = document.getElementById('mdDetail');
  mdList.innerHTML = items.map(i => '<li class="md-item" data-id="' + i.id + '"><div class="fw-bold small">' + i.title + '</div><div class="small text-muted">' + i.author + ' · ' + i.date + '</div></li>').join('');
  document.querySelectorAll('.md-item').forEach(li => {
    li.addEventListener('click', () => {
      document.querySelectorAll('.md-item').forEach(x => x.classList.remove('active'));
      li.classList.add('active');
      const it = items.find(x => x.id === +li.dataset.id);
      mdDetail.innerHTML = '<div class="p-3"><h6 class="fw-bold">' + it.title + '</h6><div class="small text-muted mb-3">' + it.author + ' · ' + it.date + '</div><p class="small">' + it.body + '</p><div class="d-flex gap-2 mt-3"><button class="btn btn-primary btn-sm"><i class="mdi mdi-share me-1"></i>Share</button><button class="btn btn-soft-secondary btn-sm"><i class="mdi mdi-bookmark me-1"></i>Save</button></div></div>';
    });
  });
  document.querySelector('.md-item').click();

  // ===== Resizable columns =====
  const rcTable = document.getElementById('rcTable');
  let originalWidths = [];
  rcTable.querySelectorAll('th').forEach(th => originalWidths.push(th.style.width));
  document.querySelectorAll('.rc-handle').forEach(handle => {
    let startX, startWidth, th;
    handle.addEventListener('mousedown', e => {
      th = handle.parentElement;
      startX = e.clientX;
      startWidth = th.offsetWidth;
      e.preventDefault();
      const onMove = e2 => {
        const newW = Math.max(60, startWidth + (e2.clientX - startX));
        th.style.width = newW + 'px';
      };
      const onUp = () => { document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onUp); };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });
  });
  document.getElementById('rcReset').addEventListener('click', () => {
    rcTable.querySelectorAll('th').forEach((th, i) => th.style.width = originalWidths[i]);
  });
});

/* form-editor.js — auto-extracted from inline <script> blocks of form-editor.html */
document.addEventListener('DOMContentLoaded', () => {
  const ed = document.getElementById('editor');
  document.querySelectorAll('.edCmd').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); document.execCommand(b.dataset.cmd, false, null); ed.focus();
  }));
  document.getElementById('edBlock').addEventListener('change', e => {
    document.execCommand('formatBlock', false, e.target.value); ed.focus();
  });
  document.getElementById('edLink').addEventListener('click', () => {
    const url = prompt('Link URL', 'https:///');
    if (url) document.execCommand('createLink', false, url);
  });
  document.getElementById('edImage').addEventListener('click', () => {
    const url = prompt('Image URL', 'assets/images/covers/cover-01.jpg');
    if (url) document.execCommand('insertImage', false, url);
  });
  document.getElementById('edColor').addEventListener('input', e => document.execCommand('foreColor', false, e.target.value));

  function updateStats() {
    const text = ed.textContent.trim();
    document.getElementById('edChars').textContent = text.length;
    document.getElementById('edWords').textContent = text ? text.split(/\s+/).length : 0;
  }
  ed.addEventListener('input', updateStats); updateStats();

  document.getElementById('edPreview').addEventListener('click', () => {
    document.getElementById('edPreviewBody').innerHTML = ed.innerHTML;
    new bootstrap.Modal(document.getElementById('edPreviewModal')).show();
  });
});

/* ---- next block ---- */

document.addEventListener('DOMContentLoaded', () => {
  // ===== Markdown =====
  const mdInput = document.getElementById('mdInput'), mdOutput = document.getElementById('mdOutput'), mdPanels = document.getElementById('mdPanels');
  function md2html(md) {
    let h = md;
    // Code blocks
    h = h.replace(/```([\s\S]*?)```/g, (_, c) => '<pre><code>' + escapeHtml(c.trim()) + '</code></pre>');
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Headings
    h = h.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    h = h.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    h = h.replace(/^# (.+)$/gm, '<h1>$1</h1>');
    // Bold/italic/strike
    h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');
    h = h.replace(/~~([^~]+)~~/g, '<s>$1</s>');
    // Images / Links
    h = h.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="img-fluid rounded">');
    h = h.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    // Blockquote
    h = h.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>');
    h = h.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
    // HR
    h = h.replace(/^---$/gm, '<hr>');
    // Task lists
    h = h.replace(/^- \[x\] (.+)$/gm, '<div><input type="checkbox" checked disabled> $1</div>');
    h = h.replace(/^- \[ \] (.+)$/gm, '<div><input type="checkbox" disabled> $1</div>');
    // Lists
    h = h.replace(/(?:^- (.+)(\n|$))+/gm, m => '<ul>' + m.trim().split('\n').map(l => '<li>' + l.replace(/^- /, '') + '</li>').join('') + '</ul>');
    h = h.replace(/(?:^\d+\. (.+)(\n|$))+/gm, m => '<ol>' + m.trim().split('\n').map(l => '<li>' + l.replace(/^\d+\. /, '') + '</li>').join('') + '</ol>');
    // Paragraphs
    h = h.split(/\n\n+/).map(p => p.startsWith('<') ? p : '<p>' + p.replace(/\n/g, '<br>') + '</p>').join('\n');
    return h;
  }
  function escapeHtml(s) { return s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }
  function renderMd() {
    mdOutput.innerHTML = md2html(mdInput.value);
    const words = mdInput.value.trim().split(/\s+/).filter(Boolean).length;
    document.getElementById('mdWords').textContent = words;
    document.getElementById('mdChars').textContent = mdInput.value.length;
    document.getElementById('mdReadTime').textContent = Math.max(1, Math.round(words / 200));
  }
  mdInput.addEventListener('input', renderMd);
  document.querySelectorAll('.mdCmd').forEach(b => b.addEventListener('click', () => {
    const tpl = b.dataset.md.replace(/\\n/g, '\n');
    const [pre, post] = tpl.split('|');
    const s = mdInput.selectionStart, e = mdInput.selectionEnd;
    const sel = mdInput.value.substring(s, e);
    mdInput.value = mdInput.value.substring(0, s) + pre + sel + post + mdInput.value.substring(e);
    mdInput.focus();
    mdInput.setSelectionRange(s + pre.length, s + pre.length + sel.length);
    renderMd();
  }));
  function setMdMode(mode) {
    mdPanels.className = 'row g-0 ' + mode;
    document.querySelectorAll('#mdEdit, #mdSplit, #mdView').forEach(b => b.classList.remove('active'));
    document.getElementById('md' + mode.charAt(0).toUpperCase() + mode.slice(1)).classList.add('active');
  }
  document.getElementById('mdEdit').addEventListener('click', () => setMdMode('edit'));
  document.getElementById('mdSplit').addEventListener('click', () => setMdMode('split'));
  document.getElementById('mdView').addEventListener('click', () => setMdMode('view'));
  setMdMode('split');
  document.getElementById('mdExport').addEventListener('click', () => {
    const blob = new Blob([md2html(mdInput.value)], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'export.html'; a.click();
  });
  renderMd();

  // ===== Comments with mentions/emoji =====
  const cmtInput = document.getElementById('cmtInput'), cmtSuggest = document.getElementById('cmtSuggest'), cmtList = document.getElementById('cmtList');
  const users = [
    {h:'alex',n:'Alex Morgan',av:'assets/images/avatars/avatar-03.jpg'},
    {h:'sarah',n:'Sarah Connor',av:'assets/images/avatars/avatar-02.jpg'},
    {h:'mike',n:'Mike Ross',av:'assets/images/avatars/avatar-01.jpg'},
    {h:'harvey',n:'Harvey Specter',av:'assets/images/avatars/avatar-08.jpg'},
    {h:'rachel',n:'Rachel Zane',av:'assets/images/avatars/avatar-13.jpg'}
  ];
  const emojis = ['😀','😂','🥰','😎','🤔','👍','👏','🎉','🔥','❤️','💯','✨','🚀','💡','📌','✅','❌','⚡','🌟','🎯'];
  cmtInput.addEventListener('input', () => {
    const v = cmtInput.value, pos = cmtInput.selectionStart;
    const before = v.substring(0, pos);
    const atMatch = before.match(/@(\w*)$/);
    const colMatch = before.match(/:(\w*)$/);
    cmtSuggest.innerHTML = '';
    if (atMatch) {
      const q = atMatch[1].toLowerCase();
      users.filter(u => u.h.includes(q) || u.n.toLowerCase().includes(q)).forEach(u => {
        const a = document.createElement('a');
        a.className = 'dropdown-item d-flex align-items-center gap-2'; a.href = '#';
        a.innerHTML = '<img src="' + u.av + '" class="rounded-circle sx-28e5a32f">' + u.n + ' <span class="text-muted small ms-1">@' + u.h + '</span>';
        a.addEventListener('click', e => { e.preventDefault(); insertCmt('@' + u.h + ' ', atMatch[0]); });
        cmtSuggest.appendChild(a);
      });
      cmtSuggest.style.display = cmtSuggest.children.length ? '' : 'none';
    } else if (colMatch) {
      emojis.forEach(em => {
        const a = document.createElement('a');
        a.className = 'dropdown-item d-inline-block'; a.href = '#'; a.style.width = 'auto';
        a.style.fontSize = '1.4rem'; a.textContent = em;
        a.addEventListener('click', e => { e.preventDefault(); insertCmt(em, colMatch[0]); });
        cmtSuggest.appendChild(a);
      });
      cmtSuggest.style.display = '';
      cmtSuggest.style.display = 'flex'; cmtSuggest.style.flexWrap = 'wrap';
    } else { cmtSuggest.style.display = 'none'; }
  });
  function insertCmt(text, replace) {
    cmtInput.value = cmtInput.value.replace(replace, text);
    cmtSuggest.style.display = 'none';
    cmtInput.focus();
  }
  document.getElementById('cmtSend').addEventListener('click', () => {
    if (!cmtInput.value.trim()) return;
    const row = document.createElement('div'); row.className = 'cmt-item';
    let html = '<div class="d-flex gap-2"><img src="assets/images/avatars/avatar-14.jpg" class="rounded-circle sx-5244eab7"><div class="flex-grow-1"><div class="d-flex justify-content-between"><strong class="small">You</strong><small class="text-muted">just now</small></div><div class="small">' + cmtInput.value.replace(/@(\w+)/g, '<span class="mention">@$1</span>') + '</div></div></div>';
    row.innerHTML = html;
    cmtList.prepend(row);
    cmtInput.value = '';
  });

  // ===== Code highlighter =====
  const codeInput = document.getElementById('codeInput'), codeHl = document.getElementById('codeHl'), codeLang = document.getElementById('codeLang');
  const tokenizers = {
    javascript: src => {
      let h = escapeHtml(src);
      h = h.replace(/(\/\/[^\n]*)/g, '<span class="tok-comment">$1</span>');
      h = h.replace(/(["'`])((?:\\.|(?!\1).)*)\1/g, '<span class="tok-string">$1$2$1</span>');
      h = h.replace(/\b(\d+(\.\d+)?)\b/g, '<span class="tok-number">$1</span>');
      h = h.replace(/\b(const|let|var|function|return|if|else|for|while|class|new|true|false|null|undefined|async|await|=&gt;)\b/g, '<span class="tok-keyword">$1</span>');
      h = h.replace(/\b([a-zA-Z_$][\w$]*)(?=\s*\()/g, '<span class="tok-fn">$1</span>');
      return h;
    },
    html: src => escapeHtml(src).replace(/(&lt;[^&]*&gt;)/g, '<span class="tok-keyword">$1</span>').replace(/(["'])([^"']*)\1/g, '<span class="tok-string">$1$2$1</span>'),
    css: src => escapeHtml(src).replace(/([\w-]+)(?=\s*:)/g, '<span class="tok-fn">$1</span>').replace(/:\s*([^;{]+)/g, ': <span class="tok-string">$1</span>'),
    python: src => escapeHtml(src).replace(/(#[^\n]*)/g, '<span class="tok-comment">$1</span>').replace(/\b(def|class|return|if|else|elif|for|while|import|from|as|True|False|None|lambda)\b/g, '<span class="tok-keyword">$1</span>').replace(/(["'])((?:\\.|(?!\1).)*)\1/g, '<span class="tok-string">$1$2$1</span>'),
    sql: src => escapeHtml(src).replace(/\b(SELECT|FROM|WHERE|INSERT|UPDATE|DELETE|JOIN|LEFT|RIGHT|ORDER|GROUP|BY|HAVING|AS|AND|OR|NOT|NULL|TRUE|FALSE|CREATE|TABLE|INDEX|PRIMARY|KEY)\b/gi, '<span class="tok-keyword">$1</span>')
  };
  function renderCode() {
    const fn = tokenizers[codeLang.value] || tokenizers.javascript;
    codeHl.innerHTML = fn(codeInput.value);
    document.getElementById('codeLines').textContent = codeInput.value.split('\n').length;
  }
  codeInput.addEventListener('input', renderCode);
  codeInput.addEventListener('scroll', () => { codeHl.scrollTop = codeInput.scrollTop; codeHl.scrollLeft = codeInput.scrollLeft; });
  codeLang.addEventListener('change', renderCode);
  document.getElementById('codeCopy').addEventListener('click', () => { navigator.clipboard.writeText(codeInput.value); });
  renderCode();

  // ===== Slash commands =====
  const slashEd = document.getElementById('slashEd'), slashMenu = document.getElementById('slashMenu');
  const slashCommands = [
    { name: 'Heading 1', icon: 'mdi-format-header-1', do: () => insertBlock('<h2>Heading</h2>') },
    { name: 'Heading 2', icon: 'mdi-format-header-2', do: () => insertBlock('<h3>Subheading</h3>') },
    { name: 'Bullet list', icon: 'mdi-format-list-bulleted', do: () => insertBlock('<ul><li>Item one</li><li>Item two</li></ul>') },
    { name: 'Numbered list', icon: 'mdi-format-list-numbered', do: () => insertBlock('<ol><li>First</li><li>Second</li></ol>') },
    { name: 'Quote', icon: 'mdi-format-quote-open', do: () => insertBlock('<blockquote class="border-start border-3 border-primary ps-3 my-2 fst-italic">Quoted text</blockquote>') },
    { name: 'Divider', icon: 'mdi-minus', do: () => insertBlock('<hr>') },
    { name: 'Callout', icon: 'mdi-information', do: () => insertBlock('<div class="p-2 rounded bg-info-subtle border-start border-3 border-info my-2">💡 Helpful tip here</div>') },
    { name: 'Code block', icon: 'mdi-code-tags', do: () => insertBlock('<pre class="bg-dark text-white p-2 rounded">code here</pre>') },
    { name: 'Embed video', icon: 'mdi-youtube', do: () => insertBlock('<div class="ratio ratio-16x9 my-2 bg-dark rounded d-flex align-items-center justify-content-center text-white"><i class="mdi mdi-play-circle fs-1"></i></div>') },
    { name: 'Table', icon: 'mdi-table', do: () => insertBlock('<table class="table table-bordered"><tr><th>Col 1</th><th>Col 2</th></tr><tr><td>A</td><td>B</td></tr></table>') }
  ];
  function insertBlock(html) {
    const sel = window.getSelection();
    if (sel.rangeCount) {
      const range = sel.getRangeAt(0);
      // remove the leading slash
      const node = range.startContainer;
      if (node.nodeType === 3) {
        const text = node.textContent;
        const idx = text.lastIndexOf('/');
        if (idx >= 0) node.textContent = text.substring(0, idx);
      }
    }
    document.execCommand('insertHTML', false, html + '<p><br></p>');
    slashMenu.style.display = 'none';
    slashEd.focus();
  }
  slashEd.addEventListener('input', e => {
    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    const node = range.startContainer;
    if (node.nodeType !== 3) { slashMenu.style.display = 'none'; return; }
    const before = node.textContent.substring(0, range.startOffset);
    const m = before.match(/\/(\w*)$/);
    if (m) {
      const q = m[1].toLowerCase();
      const matches = slashCommands.filter(c => c.name.toLowerCase().includes(q));
      slashMenu.innerHTML = '';
      matches.forEach(c => {
        const a = document.createElement('a');
        a.className = 'dropdown-item d-flex align-items-center gap-2'; a.href = '#';
        a.innerHTML = '<i class="mdi ' + c.icon + ' fs-5"></i>' + c.name;
        a.addEventListener('mousedown', ev => { ev.preventDefault(); c.do(); });
        slashMenu.appendChild(a);
      });
      const r = range.getBoundingClientRect();
      const edR = slashEd.getBoundingClientRect();
      slashMenu.style.display = matches.length ? '' : 'none';
      slashMenu.style.top = (r.bottom - edR.top + 6) + 'px';
      slashMenu.style.left = (r.left - edR.left) + 'px';
    } else { slashMenu.style.display = 'none'; }
  });
  slashEd.parentElement.style.position = 'relative';
  slashEd.parentElement.appendChild(slashMenu);
});

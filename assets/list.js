(() => {
  const T = window.TERMS || [],
    $ = (i) => document.getElementById(i),
    q = $('q'),
    field = $('field');
  const esc = (s) => s.replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  T.forEach((t, i) => {
    t.id = t.field + '/' + t.term;
    t.i = i;
  });
  const search = (text) => window.searchTerms(text, field.value);
  let picked = [],
    shown = 40;
  try {
    picked = JSON.parse(localStorage.getItem('build-vocab') || '[]');
  } catch {}
  picked = picked.filter((id) => T.some((t) => t.id === id));
  const keep = () => {
    try {
      localStorage.setItem('build-vocab', JSON.stringify(picked));
    } catch {}
  };
  function draw() {
    const r = search(q.value);
    $('count').textContent = r.length
      ? r.length + (r.length === 1 ? ' term' : ' terms')
      : 'No match. Try other everyday words.';
    $('list').innerHTML = r
      .slice(0, shown)
      .map((t) => {
        const src = t.source
          ? ` · Source: <a href="${esc(t.source.url)}" target="_blank" rel="noopener noreferrer">${esc(t.source.title)}</a>`
          : '';
        return `<article><div><h2>${esc(t.term)}</h2><p>${esc(t.means)}</p><p class="dim">You might say “${esc(t.said)}”</p><p class="dim">${esc(t.title)}${src}</p><div class="demo" data-demo="${t.i}"></div></div><div class="ask"><p>${esc(t.ask)}</p><button data-copy="${t.i}">Copy</button><button data-pick="${t.i}" aria-pressed="${picked.includes(t.id)}">${picked.includes(t.id) ? 'Remove from brief' : 'Add to brief'}</button></div></article>`;
      })
      .join('');
    for (const host of document.querySelectorAll('[data-demo]'))
      window.showDemo(host, T[host.dataset.demo]);
    $('more').hidden = r.length <= shown;
    $('brief').hidden = !picked.length;
    $('n').textContent =
      picked.length + (picked.length === 1 ? ' term in your brief' : ' terms in your brief');
  }
  async function copy(b, text) {
    const old = b.textContent;
    try {
      await navigator.clipboard.writeText(text);
      b.textContent = 'Copied';
    } catch {
      b.textContent = 'Copy was blocked';
    }
    setTimeout(() => (b.textContent = old), 1400);
  }
  field.innerHTML =
    '<option value="">All fields</option>' +
    [...new Map(T.map((t) => [t.field, t.title]))]
      .map(([k, v]) => `<option value="${esc(k)}">${esc(v)}</option>`)
      .join('');
  $('try').innerHTML = [
    'dropdown I can type in',
    'hits feel weak',
    'it charged twice',
    'sell if it drops',
    'blurry background',
  ]
    .map((s) => `<button>${s}</button>`)
    .join('');
  const route = () => {
    const h = location.hash.slice(1);
    field.value = [...field.options].some((o) => o.value === h) ? h : '';
    shown = 40;
    draw();
  };
  q.oninput = () => {
    shown = 40;
    draw();
  };
  field.onchange = () => {
    location.hash = field.value;
    shown = 40;
    draw();
  };
  addEventListener('hashchange', route);
  $('try').onclick = (e) => {
    if (e.target.matches('button')) {
      q.value = e.target.textContent;
      field.value = '';
      shown = 40;
      draw();
    }
  };
  $('more').onclick = () => {
    shown += 40;
    draw();
  };
  $('list').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.copy) return copy(b, T[b.dataset.copy].ask);
    const i = b.dataset.pick,
      id = T[i].id;
    picked = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id];
    keep();
    draw();
    document.querySelector(`[data-pick="${i}"]`)?.focus();
  };
  $('copyall').onclick = (e) =>
    copy(
      e.target,
      [
        'My idea: <describe it in a sentence>',
        '',
        'Below is a private checklist of ideas I want you to keep in mind while building. Use it to make better decisions, not as a list of features. The examples show how each idea is used, so adapt them to my project.',
        '',
        '- Start from what the person using it came to do, and put that first.',
        '- Use only the items that change the result here. Skip the rest without mentioning them.',
        '- Never show these terms or your planning to the people who will use it. Everything they see is in everyday words.',
        '- Think about what usually goes wrong for real people and handle it.',
        '- Keep the first version small and finished. Suggest a default for each choice, and ask me only when a wrong guess would be costly.',
        '',
        picked
          .map((id) => T.find((t) => t.id === id))
          .map((t) => `- ${t.term}: ${t.means}. Example: ${t.ask}`)
          .join('\n'),
      ].join('\n'),
    );
  $('clear').onclick = () => {
    picked = [];
    keep();
    draw();
  };
  window.claude?.hot?.snapshot?.(() => ({ q: q.value }));
  const start = (d) => {
    if (d?.q) q.value = d.q;
    route();
  };
  window.claude?.hot?.ready ? window.claude.hot.ready(start) : start();
})();

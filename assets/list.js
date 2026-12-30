(() => {
  const T = window.TERMS || [],
    $ = (i) => document.getElementById(i),
    q = $('q'),
    field = $('field'),
    hasDemo = $('hasdemo'),
    hasSource = $('hassource');
  const esc = (s) => s.replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  T.forEach((t, i) => {
    t.id = t.field + '/' + t.term;
    t.i = i;
  });
  const search = (text) => {
    const res = window.searchTerms.rank
      ? window.searchTerms.rank(text, field.value)
      : { terms: window.searchTerms(text, field.value), weak: false };
    const filtered = res.terms.filter(
      (t) => (!hasDemo.checked || window.DEMOS?.[t.id]) && (!hasSource.checked || t.source),
    );
    return { terms: filtered, weak: res.weak };
  };
  // Brackets and quotes are encoded too, because chat apps often cut a link short at them.
  const linkTo = (t) =>
    location.href.split('#')[0] +
    '#term=' +
    encodeURIComponent(t.id)
      .replace(/%2F/g, '/')
      .replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
  let picked = [],
    shown = 40,
    only = null, // the single term a link points to
    badLink = false;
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
    const found = only ? { terms: [only], weak: false } : search(q.value);
    const r = found.terms;
    const filtered = hasDemo.checked || hasSource.checked;
    const weakEl = $('weak');
    if (weakEl) {
      const showWeak = !only && found.weak && r.length > 0 && q.value.trim().length > 0;
      weakEl.hidden = !showWeak;
      weakEl.textContent = showWeak ? window.searchTerms.weakMessage : '';
    }
    $('count').textContent = only
      ? 'Showing one term from a link'
      : (badLink ? 'That link points to a term that is not here. ' : '') +
        (r.length
          ? r.length + (r.length === 1 ? ' term' : ' terms')
          : filtered
            ? `No matching terms have ${hasDemo.checked && hasSource.checked ? 'both a demo and a source' : hasDemo.checked ? 'a demo' : 'a source'}. Untick a filter or try other words.`
            : 'No match. Try other everyday words.');
    $('all').hidden = !only;
    $('list').innerHTML = r
      .slice(0, shown)
      .map((t) => {
        const src = t.source
          ? ` · Source: <a href="${esc(t.source.url)}" target="_blank" rel="noopener noreferrer">${esc(t.source.title)}</a>`
          : '';
        return `<article><div><h2>${esc(t.term)}</h2><p>${esc(t.means)}</p><p class="dim">You might say “${esc(t.said)}”</p><p class="dim">${esc(t.title)}${src}</p><div class="demo" data-demo="${t.i}"></div></div><div class="ask"><p>${esc(t.ask)}</p><button data-copy="${t.i}">Copy</button><button data-pick="${t.i}" aria-pressed="${picked.includes(t.id)}">${picked.includes(t.id) ? 'Remove from brief' : 'Add to brief'}</button><button data-link="${t.i}" aria-label="Copy link to ${esc(t.term)}">Copy link</button></div></article>`;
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
    only = null;
    badLink = false;
    if (h.startsWith('term=')) {
      try {
        const id = decodeURIComponent(h.slice(5));
        only = T.find((t) => t.id === id) || null;
      } catch {}
      badLink = !only;
      q.value = '';
      hasDemo.checked = hasSource.checked = false;
    }
    field.value = [...field.options].some((o) => o.value === h) ? h : '';
    shown = 40;
    draw();
  };
  // Any new search or filter goes back to the full list, so the term link no longer applies.
  const refresh = () => {
    if (location.hash.startsWith('#term='))
      history.replaceState(history.state, '', location.href.split('#')[0]);
    only = null;
    badLink = false;
    shown = 40;
    draw();
  };
  q.oninput = hasDemo.onchange = hasSource.onchange = refresh;
  $('all').onclick = () => {
    refresh();
    q.focus();
  };
  addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key !== '/' && e.key !== 'Escape') return;
    const path = e.composedPath(), // sees inside the demos, which event.target does not
      at = path[0];
    const typing =
      at !== q &&
      (at.isContentEditable || at.matches?.('input:not([type="checkbox"]), textarea, select'));
    const demos = [...document.querySelectorAll('.demo')];
    if (typing || demos.some((d) => d.shadowRoot?.querySelector('dialog[open]'))) return;
    if (e.key === '/') {
      if (at === q) return;
      e.preventDefault();
      q.focus();
      q.select();
    } else if (q.value && !demos.some((d) => path.includes(d))) {
      e.preventDefault();
      q.value = '';
      refresh();
    }
  });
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
      refresh();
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
    if (b.dataset.link) return copy(b, linkTo(T[b.dataset.link]));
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
        '- Finish everything you include, and don’t make the project smaller than I asked for. Suggest a default for each choice, and ask me only when a wrong guess would be costly.',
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

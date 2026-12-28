(() => {
  const TERMS = window.TERMS || [];
  const $ = (id) => document.getElementById(id);
  const RETRY_AFTER = 4; // questions to wait before a missed term comes back
  const CHOICES = 4;

  const missed = []; // [question number when due, term]
  let asked = 0;
  let right = 0;
  let current = null;

  const random = (list) => list[Math.floor(Math.random() * list.length)];

  function el(tag, text, props = {}) {
    return Object.assign(document.createElement(tag), { textContent: text, ...props });
  }

  function pool() {
    return TERMS.filter((term) => !$('field').value || term.field === $('field').value);
  }

  function nextTerm() {
    const due = missed.findIndex(([when, term]) => when <= asked && pool().includes(term));
    if (due >= 0) return missed.splice(due, 1)[0][1];
    return random(pool().filter((term) => term !== current));
  }

  // Wrong answers come from the same section first, so they're believable.
  function choicesFor(term) {
    const near = TERMS.filter((t) => t.field === term.field && t.section === term.section);
    const rest = TERMS.filter((t) => t.field === term.field && t.section !== term.section);
    const names = new Set([term.term]);
    const shuffle = (list) => list.map((t) => [Math.random(), t]).sort((a, b) => a[0] - b[0]);
    for (const [, other] of [...shuffle(near), ...shuffle(rest)]) {
      if (names.size === CHOICES) break;
      names.add(other.term);
    }
    return shuffle([...names]).map(([, name]) => name);
  }

  function showScore() {
    $('score').textContent = asked ? `${right} of ${asked} right` : 'Pick the exact term';
  }

  function answer(button) {
    const correct = button.textContent === current.term;
    asked += 1;
    if (correct) right += 1;
    else missed.push([asked + RETRY_AFTER, current]);
    showScore();
    for (const other of $('card').querySelectorAll('.choices button')) {
      other.disabled = true;
      if (other.textContent === current.term) other.classList.add('right');
    }
    if (!correct) button.classList.add('wrong');

    const result = el('div', '', { className: 'answer' });
    const demo = el('div', '', { className: 'demo' });
    const next = el('button', 'Next question', { className: 'next', onclick: ask });
    result.append(
      el('h2', correct ? 'Right' : `It's ${current.term}`),
      el('p', current.means),
      el('p', `Say to Claude: ${current.ask}`, { className: 'dim' }),
    );
    if (window.showDemo(demo, current)) result.append(demo);
    result.append(next);
    $('card').append(result);
    next.focus();
  }

  function ask() {
    current = nextTerm();
    const choices = el('div', '', { className: 'choices' });
    for (const name of choicesFor(current)) {
      choices.append(el('button', name, { onclick: (event) => answer(event.currentTarget) }));
    }
    $('card').replaceChildren(el('p', `“${current.said}”`, { className: 'said' }), choices);
  }

  $('field').append(new Option('All fields', ''));
  for (const [id, title] of new Map(TERMS.map((term) => [term.field, term.title]))) {
    $('field').append(new Option(title, id));
  }
  $('field').onchange = ask;
  showScore();
  ask();
})();

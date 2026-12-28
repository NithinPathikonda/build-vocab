(() => {
  const TERMS = window.TERMS || [];
  const $ = (id) => document.getElementById(id);
  const RETRY_AFTER = 4; // questions to wait before a missed term comes back
  const CHOICES = 4;

  const STORE = 'vocab-quiz';

  const byKey = new Map(TERMS.map((term) => [keyOf(term), term]));
  const retry = []; // [question number when due, term], for this visit only
  let progress = load();
  let onlyMisses = false;
  let current = null;

  // Positions in TERMS change with every content edit, so save names instead.
  function keyOf(term) {
    return `${term.field}/${term.term}`;
  }

  function load() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORE)) || {};
    } catch {
      // Storage is blocked or damaged: start fresh.
    }
    const count = (value) => (Number.isInteger(value) && value > 0 ? value : 0);
    return {
      asked: count(saved.asked),
      right: count(saved.right),
      streak: count(saved.streak),
      best: count(saved.best),
      mode: saved.mode === 'meaning' ? 'meaning' : 'word',
      misses: Array.isArray(saved.misses) ? saved.misses.filter((key) => byKey.has(key)) : [],
    };
  }

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(progress));
    } catch {
      // Storage is blocked: progress lasts until the page closes.
    }
  }

  const random = (list) => list[Math.floor(Math.random() * list.length)];

  function el(tag, text, props = {}) {
    return Object.assign(document.createElement(tag), { textContent: text, ...props });
  }

  function pool() {
    return TERMS.filter((term) => !$('field').value || term.field === $('field').value);
  }

  function missedTerms() {
    const inField = new Set(pool());
    return progress.misses.map((key) => byKey.get(key)).filter((term) => inField.has(term));
  }

  function nextTerm() {
    if (onlyMisses) {
      const left = missedTerms();
      return random(left.length > 1 ? left.filter((term) => term !== current) : left);
    }
    const terms = pool();
    const due = retry.findIndex(([when, term]) => when <= progress.asked && terms.includes(term));
    if (due >= 0) return retry.splice(due, 1)[0][1];
    return random(terms.filter((term) => term !== current));
  }

  function label(term) {
    return progress.mode === 'meaning' ? term.means : term.term;
  }

  // Wrong answers come from the same section first, so they're believable.
  function choicesFor(term) {
    const near = TERMS.filter((t) => t.field === term.field && t.section === term.section);
    const rest = TERMS.filter((t) => t.field === term.field && t.section !== term.section);
    const picked = new Map([[label(term), term]]);
    const shuffle = (list) =>
      list
        .map((t) => [Math.random(), t])
        .sort((a, b) => a[0] - b[0])
        .map(([, t]) => t);
    for (const other of [...shuffle(near), ...shuffle(rest)]) {
      if (picked.size === CHOICES) break;
      if (other.term !== term.term && !picked.has(label(other))) picked.set(label(other), other);
    }
    return shuffle([...picked.values()]);
  }

  function showScore() {
    const { asked, right, streak, best } = progress;
    $('score').textContent = asked
      ? `${right} of ${asked} right. Streak ${streak}, best ${best}`
      : 'Pick the right answer';
    $('misses').textContent = onlyMisses
      ? 'Back to all terms'
      : `Practice my misses (${missedTerms().length})`;
    $('clear').hidden = !asked;
  }

  function keyHint(text) {
    const hint = el('kbd', text);
    hint.setAttribute('aria-hidden', 'true');
    return hint;
  }

  function record(correct) {
    const key = keyOf(current);
    progress.asked += 1;
    progress.misses = progress.misses.filter((other) => other !== key);
    const waiting = retry.findIndex(([, term]) => term === current);
    if (waiting >= 0) retry.splice(waiting, 1);
    if (correct) {
      progress.right += 1;
      progress.streak += 1;
      progress.best = Math.max(progress.best, progress.streak);
    } else {
      progress.streak = 0;
      progress.misses.push(key);
      retry.push([progress.asked + RETRY_AFTER, current]);
    }
    save();
    showScore();
  }

  function answer(button, picked) {
    const correct = picked === current;
    record(correct);
    for (const other of $('card').querySelectorAll('.choices button')) {
      other.disabled = true;
      if (other.dataset.key === keyOf(current)) other.classList.add('right');
    }
    if (!correct) button.classList.add('wrong');

    const result = el('div', '', { className: 'answer' });
    const demo = el('div', '', { className: 'demo' });
    const next = el('button', 'Next question', { className: 'next', onclick: goNext });
    next.append(keyHint('Enter'));
    const fix = progress.mode === 'meaning' ? 'Not quite' : `It's ${current.term}`;
    result.append(
      el('h2', correct ? 'Right' : fix),
      el('p', current.means),
      el('p', `Say to Claude: ${current.ask}`, { className: 'dim' }),
    );
    if (window.showDemo(demo, current)) result.append(demo);
    result.append(next);
    $('card').append(result);
    next.focus();
  }

  function showEmpty() {
    const elsewhere = progress.misses.length > 0;
    $('card').replaceChildren(
      el('p', elsewhere ? 'No missed terms in this field' : 'No missed terms', {
        className: 'said',
        tabIndex: -1,
      }),
      el(
        'p',
        elsewhere
          ? 'Pick another field to practice the rest.'
          : 'When you get a term wrong, it shows up here until you get it right.',
      ),
    );
  }

  function ask() {
    const meaning = progress.mode === 'meaning';
    $('title').textContent = meaning ? 'What does this mean?' : "What's the word for this?";
    showScore();
    current = nextTerm();
    if (!current) return showEmpty();
    const choices = el('div', '', { className: 'choices' });
    choicesFor(current).forEach((term, index) => {
      const button = el('button', '', { onclick: () => answer(button, term) });
      button.dataset.key = keyOf(term);
      button.append(keyHint(index + 1), el('span', label(term)));
      choices.append(button);
    });
    const question = meaning ? current.term : `“${current.said}”`;
    $('card').replaceChildren(el('p', question, { className: 'said', tabIndex: -1 }), choices);
  }

  // The button that had focus is gone, so move focus to the new question.
  function goNext() {
    ask();
    $('card').querySelector('.said').focus();
  }

  document.addEventListener('keydown', (event) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest('select, input, textarea')) return;
    if (/^[1-4]$/.test(event.key)) {
      $('card').querySelectorAll('.choices button')[event.key - 1]?.click();
    } else if (event.key === 'Enter' && !event.target.closest('button, a')) {
      const next = $('card').querySelector('.next');
      if (!next) return;
      event.preventDefault();
      next.click();
    }
  });

  $('field').append(new Option('All fields', ''));
  for (const [id, title] of new Map(TERMS.map((term) => [term.field, term.title]))) {
    $('field').append(new Option(title, id));
  }
  $('field').onchange = ask;
  $('mode').value = progress.mode;
  $('mode').onchange = () => {
    progress.mode = $('mode').value;
    save();
    ask();
  };
  $('misses').onclick = () => {
    onlyMisses = !onlyMisses;
    ask();
  };
  $('clear').onclick = () => {
    if (!confirm('Clear your score, streaks and missed terms on this device?')) return;
    const { mode } = progress;
    progress = { asked: 0, right: 0, streak: 0, best: 0, mode, misses: [] };
    retry.length = 0;
    onlyMisses = false;
    save();
    goNext();
  };
  ask();
})();

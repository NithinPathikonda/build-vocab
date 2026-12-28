// Shared by index.html and list.html. Same scoring as find() in vocab.py: keep the two in step.
window.searchTerms = (() => {
  const T = window.TERMS || [];
  const STOP = new Set(
    'a an and are as at be but by can do for from how i in is it its me my of on or so that the then there this to up want was what when with you your thing something make need get over too many people'.split(
      ' ',
    ),
  );
  // Drafting a blueprint: the same words, numbers and stages as in vocab.py.
  const GENERIC = new Set(
    'app application website web site page online digital tool platform software system service program project idea build create new simple small good best about where who people person user find finder help helper let make run start own local'.split(
      ' ',
    ),
  );
  const STAGES = ['Decide', 'Design', 'Build', 'Launch', 'Grow'];
  const FIELD_STAGES = {
    '3d-motion-graphics': 'Design',
    'ai-ml': 'Build',
    'automation-integration': 'Build',
    'backend-api': 'Build',
    'business-startup': 'Decide',
    'business-startup/Metrics': 'Grow',
    'business-startup/Operations': 'Launch',
    'crypto-web3': 'Build',
    'data-analytics': 'Build',
    'data-analytics/Presenting': 'Design',
    databases: 'Build',
    'design-ui-ux': 'Design',
    'devops-cloud': 'Launch',
    'devops-cloud/Git and code flow': 'Build',
    'ecommerce-payments': 'Build',
    'ecommerce-payments/Store': 'Design',
    'education-learning': 'Build',
    'education-learning/Designing a course': 'Design',
    'finance-accounting': 'Build',
    'finance-accounting/Planning': 'Decide',
    'food-cooking': 'Build',
    'food-cooking/Restaurants': 'Launch',
    gaming: 'Build',
    'gaming/Business and player terms': 'Grow',
    'gaming/Design': 'Design',
    'gaming/Genres': 'Decide',
    'hardware-iot-robotics': 'Build',
    'health-fitness': 'Build',
    'hr-hiring-careers': 'Launch',
    'law-contracts': 'Decide',
    'marketing-growth': 'Grow',
    mobile: 'Build',
    'mobile/Interface': 'Design',
    'mobile/Releasing': 'Launch',
    'product-project': 'Decide',
    'real-estate': 'Decide',
    'science-research': 'Decide',
    'security-privacy': 'Launch',
    'stocks-investing': 'Build',
    'stocks-investing/Risk and performance': 'Decide',
    'testing-debugging': 'Launch',
    'travel-hospitality': 'Build',
    'travel-hospitality/Planning a trip': 'Design',
    'travel-hospitality/Running a stay or tour': 'Grow',
    vibecoding: 'Build',
    'vibecoding/Describing what you want': 'Decide',
    'video-audio-photo': 'Build',
    'video-audio-photo/Camera and photo': 'Design',
    'web-frontend': 'Build',
    'web-frontend/Page parts': 'Design',
    'writing-content': 'Design',
  };
  const DRAFT_WEIGHTS = [6, 4, 1];
  const KEYS = [
    ['term', 6],
    ['said', 5],
    ['means', 3],
    ['ask', 1],
  ];
  const words = (s) =>
    (s.toLowerCase().match(/[a-z0-9]+/g) || []).map((w) => w.replace(/(?<=[a-z]{2}[^su\W])s$/, ''));
  const match = (q, w) =>
    w === q || (q.length > 2 && w.startsWith(q)) || (w.length > 3 && q.startsWith(w));
  const index = T.map((t) => KEYS.map(([k]) => words(t[k])));
  const keep = (text) => {
    const all = words(text),
      kept = all.filter((w) => !STOP.has(w));
    return kept.length ? kept : all;
  };

  function searchTerms(text, field) {
    const phrase = text.toLowerCase().trim(),
      score = T.map(() => 0);
    const inField = (t) => !field || t.field === field;
    if (!phrase) return T.filter(inField);
    for (const q of keep(text)) {
      const found = index.map((cols) =>
        Math.max(...KEYS.map(([, n], k) => (cols[k].some((w) => match(q, w)) ? n : 0))),
      );
      const rarity = Math.log(1 + T.length / (1 + found.filter(Boolean).length));
      found.forEach((n, i) => (score[i] += n * rarity));
    }
    return T.map((t, i) => {
      const name = t.term.toLowerCase();
      return [
        score[i] +
          (name.includes(phrase) ? 30 : 0) +
          (name === phrase ? 60 : 0) +
          (t.said.toLowerCase().includes(phrase) ? 20 : 0),
        t,
        score[i],
      ];
    })
      .filter((x) => x[2] && inField(x[1]))
      .sort((a, b) => b[0] - a[0])
      .map((x) => x[1]);
  }
  const ideaWords = (text) => {
    const kept = words(text).filter((w) => !STOP.has(w)),
      telling = kept.filter((w) => !GENERIC.has(w));
    return [...new Set(telling.length ? telling : kept)];
  };
  // A blueprint fits when it shares at least half of the idea's words.
  searchTerms.blueprints = (text) => {
    const wanted = ideaWords(text);
    return (window.BLUEPRINTS || [])
      .map((b) => {
        const have = words(b.name + ' ' + b.also);
        return [wanted.filter((q) => have.some((w) => match(q, w))).length, b];
      })
      .filter((x) => x[0] && x[0] * 2 >= wanted.length)
      .sort((a, b) => b[0] - a[0])
      .map((x) => x[1]);
  };

  // The same word, or one with a short ending added, such as rent and rental.
  const close = (a, b) => {
    const [short, long] = a.length <= b.length ? [a, b] : [b, a];
    return (
      short === long ||
      (short.length >= 4 && long.length - short.length <= 3 && long.startsWith(short))
    );
  };
  function draftScores(wanted) {
    const score = T.map(() => 0);
    for (const q of wanted) {
      const found = index.map((cols) =>
        Math.max(...DRAFT_WEIGHTS.map((n, k) => (cols[k].some((w) => close(q, w)) ? n : 0))),
      );
      const rarity = Math.log(1 + T.length / (1 + found.filter(Boolean).length));
      found.forEach((n, i) => (score[i] += n * rarity));
    }
    return score.map((n) => Math.floor(n * 1000 + 0.5));
  }
  function draftSeeds(score) {
    const ranked = T.map((_, i) => i)
      .filter((i) => score[i])
      .sort((a, b) => score[b] - score[a]);
    const byField = {};
    for (const i of ranked) (byField[T[i].field] ||= []).push(score[i]);
    const strength = Object.fromEntries(
      Object.entries(byField).map(([f, n]) => [f, n.slice(0, 3).reduce((a, b) => a + b, 0)]),
    );
    const strongest = Math.max(0, ...Object.values(strength));
    return ranked
      .filter((i) => score[i] >= score[ranked[0]] * 0.45 && strength[T[i].field] >= strongest * 0.6)
      .slice(0, 12);
  }
  const stageOf = (t) =>
    FIELD_STAGES[t.field + '/' + t.section] || FIELD_STAGES[t.field] || 'Build';
  // Same result as draft_blueprint() in vocab.py: the best matches, then what they link to.
  searchTerms.draft = (text) => {
    const score = draftScores(ideaWords(text)),
      total = new Map(draftSeeds(score).map((i) => [i, score[i]]));
    let reached = new Map(total);
    for (let k = 0; k < 3; k++) {
      const step = new Map();
      for (const [a, , b] of window.LINKS || [])
        for (const [near, far] of [
          [a, b],
          [b, a],
        ])
          if (reached.has(near) && !total.has(far))
            step.set(far, (step.get(far) || 0) + reached.get(near) * 0.5);
      for (const [i, n] of step) total.set(i, n);
      reached = step;
    }
    const order = [...total.keys()].sort((a, b) => total.get(b) - total.get(a) || a - b);
    const stages = STAGES.map((name) => ({
      name,
      terms: order.filter((i) => stageOf(T[i]) === name).slice(0, 4),
    })).filter((s) => s.terms.length);
    if (stages.reduce((n, s) => n + s.terms.length, 0) < 4) return null;
    const idea = text.trim().split(/\s+/).join(' ');
    return { name: 'Draft: ' + idea, also: '', stages, idea };
  };
  return searchTerms;
})();

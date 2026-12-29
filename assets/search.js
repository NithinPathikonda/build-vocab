// Shared by index.html and list.html. Same scoring as find() in vocab.py: keep the two in step.
window.searchTerms = (() => {
  const T = window.TERMS || [];
  const STOP = new Set(
    'a about across after again against all also always an and another any are around as at away be because been before being between both but by can could did do does doing done down during each either else ever every for from get had has have having here him his how i if in into is it its just let like make many me more most much must my need never no not now of off on once only or other our out own over people should since so some something still such than that the their them then there these they thing this those through to too under until up very want was we well were what when where which while who whom whose why will with within without would yet you your yours yourself'.split(
      ' ',
    ),
  );
  const KEYS = [
    ['term', 5],
    ['said', 5],
    ['means', 4],
    ['phrases', 1],
    ['ask', 1],
  ];
  const PREFIX_FACTOR = 0.5;
  const SPELLING_FACTOR = 0.6;
  const COVERAGE_FLOOR = 0.5;
  const WEAK_LOW_MARGIN = 0.35;
  const WEAK_TIE_MARGIN = 0.1;
  const SPELLING_GROUPS = [
    ['color', 'colour'],
    ['behavior', 'behaviour'],
    ['favor', 'favour'],
    ['center', 'centre'],
    ['analyze', 'analyse'],
    ['organize', 'organise'],
    ['customize', 'customise'],
    ['optimize', 'optimise'],
    ['summarize', 'summarise'],
    ['recognize', 'recognise'],
    ['visualize', 'visualise'],
    ['synchronize', 'synchronise'],
    ['normalize', 'normalise'],
    ['catalog', 'catalogue'],
    ['defense', 'defence'],
    ['license', 'licence'],
    ['gray', 'grey'],
    ['dialog', 'dialogue'],
    ['canceled', 'cancelled'],
    ['labeled', 'labelled'],
  ];
  const words = (s) =>
    (s.toLowerCase().match(/[a-z0-9]+/g) || []).map((w) => w.replace(/(?<=[a-z]{2}[^su\W])s$/, ''));
  const SPELLINGS = new Map();
  for (const group of SPELLING_GROUPS) {
    const norm = group.map((item) => words(item)[0]);
    for (const w of norm) {
      if (!SPELLINGS.has(w)) SPELLINGS.set(w, new Set());
      for (const other of norm) if (other !== w) SPELLINGS.get(w).add(other);
    }
  }
  const match = (q, w) =>
    w === q || (q.length > 2 && w.startsWith(q)) || (w.length > 3 && q.startsWith(w));
  const matchScore = (q, w) => {
    if (w === q) return 1;
    let best = 0;
    if (q.length > 2 && w.startsWith(q)) best = PREFIX_FACTOR * (q.length / w.length);
    else if (w.length > 3 && q.startsWith(w)) best = PREFIX_FACTOR * (w.length / q.length);
    const others = SPELLINGS.get(q);
    if (others && others.has(w) && SPELLING_FACTOR > best) best = SPELLING_FACTOR;
    return best;
  };
  const index = T.map((t) => KEYS.map(([k]) => words(t[k] || '')));
  const keep = (text) => {
    const all = words(text),
      kept = all.filter((w) => !STOP.has(w));
    return kept.length ? kept : all;
  };

  function rankTerms(text, field) {
    const phrase = text.toLowerCase().trim(),
      score = T.map(() => 0),
      matched = T.map(() => 0);
    const inField = (t) => !field || t.field === field;
    if (!phrase) return T.filter(inField).map((t) => ({ score: 0, term: t }));
    const wanted = keep(text);
    for (const q of wanted) {
      const found = index.map((cols) =>
        Math.max(
          ...KEYS.map(([, n], k) =>
            cols[k].reduce((best, w) => Math.max(best, n * matchScore(q, w)), 0),
          ),
        ),
      );
      const rarity = Math.log(1 + T.length / (1 + found.filter(Boolean).length));
      found.forEach((n, i) => {
        if (n) {
          score[i] += n * rarity;
          matched[i] += 1;
        }
      });
    }
    return T.map((t, i) => {
      const name = t.term.toLowerCase();
      const base =
        wanted.length > 1
          ? score[i] * (COVERAGE_FLOOR + (1 - COVERAGE_FLOOR) * (matched[i] / wanted.length))
          : score[i];
      return {
        score:
          base +
          (name.includes(phrase) ? 30 : 0) +
          (name === phrase ? 60 : 0) +
          (t.said.toLowerCase().includes(phrase) ? 20 : 0),
        term: t,
        hit: score[i],
        matched: matched[i],
      };
    })
      .filter((x) => x.hit && inField(x.term))
      .sort((a, b) => b.score - a.score);
  }

  function isWeakMatch(text, term, score, runnerUp, matchedCount) {
    let total, hits;
    if (typeof matchedCount === 'number') {
      total = words(text).filter((w) => !STOP.has(w)).length;
      hits = matchedCount;
    } else {
      const meaningful = new Set(words(text).filter((w) => !STOP.has(w)));
      total = meaningful.size;
      const haystack = new Set(KEYS.flatMap(([k]) => words(term[k] || '')));
      hits = 0;
      for (const q of meaningful) {
        for (const w of haystack) {
          if (matchScore(q, w) > 0) {
            hits += 1;
            break;
          }
        }
      }
    }
    if (total < 2) return false;
    const lowCov = hits * 3 <= total;
    if (typeof score === 'number' && score > 0 && typeof runnerUp === 'number') {
      const margin = (score - runnerUp) / score;
      return (
        (lowCov && margin < WEAK_LOW_MARGIN) || (hits * 2 <= total && margin < WEAK_TIE_MARGIN)
      );
    }
    return lowCov;
  }

  function searchTerms(text, field) {
    return rankTerms(text, field).map((x) => x.term);
  }
  searchTerms.isWeakMatch = isWeakMatch;
  searchTerms.rank = (text, field) => {
    const ranked = rankTerms(text, field);
    const weak =
      !!text.trim() &&
      ranked.length > 0 &&
      isWeakMatch(
        text,
        ranked[0].term,
        ranked[0].score,
        ranked[1] ? ranked[1].score : 0,
        ranked[0].matched,
      );
    return { terms: ranked.map((x) => x.term), weak };
  };
  searchTerms.weakMessage =
    'Weak match. This may not be in the vocabulary. Read the matching file in fields/, or follow docs/finding-words.md.';
  // Words that say nothing about which project someone means. Same list as in vocab.py.
  const GENERAL = new Set(
    'app application website web site online tool software platform page product project service system digital simple new build ai generated generator design plan planner local small public internal'.split(
      ' ',
    ),
  );
  searchTerms.blueprints = (text) =>
    (window.BLUEPRINTS || [])
      .map((b) => {
        const have = words(b.name + ' ' + b.also);
        const shared = new Set(
          words(text).filter((q) => !STOP.has(q) && have.some((w) => match(q, w))),
        );
        return [[...shared].filter((q) => !GENERAL.has(q)).length, b];
      })
      .filter((x) => x[0])
      .sort((a, b) => b[0] - a[0])
      .map((x) => x[1]);
  return searchTerms;
})();

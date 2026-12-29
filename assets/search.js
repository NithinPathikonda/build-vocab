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
    ['ask', 1],
  ];
  const PREFIX_FACTOR = 0.5;
  const COVERAGE_FLOOR = 0.5;
  const words = (s) =>
    (s.toLowerCase().match(/[a-z0-9]+/g) || []).map((w) => w.replace(/(?<=[a-z]{2}[^su\W])s$/, ''));
  const match = (q, w) =>
    w === q || (q.length > 2 && w.startsWith(q)) || (w.length > 3 && q.startsWith(w));
  const matchScore = (q, w) => {
    if (w === q) return 1;
    if (q.length > 2 && w.startsWith(q)) return PREFIX_FACTOR * (q.length / w.length);
    if (w.length > 3 && q.startsWith(w)) return PREFIX_FACTOR * (w.length / q.length);
    return 0;
  };
  const index = T.map((t) => KEYS.map(([k]) => words(t[k])));
  const keep = (text) => {
    const all = words(text),
      kept = all.filter((w) => !STOP.has(w));
    return kept.length ? kept : all;
  };

  function searchTerms(text, field) {
    const phrase = text.toLowerCase().trim(),
      score = T.map(() => 0),
      matched = T.map(() => 0);
    const inField = (t) => !field || t.field === field;
    if (!phrase) return T.filter(inField);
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
      return [
        base +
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

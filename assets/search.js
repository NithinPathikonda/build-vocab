// Shared by index.html and list.html. Same scoring as find() in vocab.py: keep the two in step.
window.searchTerms = (() => {
  const T = window.TERMS || [];
  const STOP = new Set(
    'a an and are as at be but by can do for from how i in is it its me my of on or so that the then there this to up want was what when with you your thing something make need get over too many people'.split(
      ' ',
    ),
  );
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

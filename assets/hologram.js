(() => {
  const T = window.TERMS || [],
    L = window.LINKS || [],
    B = window.BLUEPRINTS || [],
    $ = (i) => document.getElementById(i);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const slug = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  const cv = $('c'),
    g = cv.getContext('2d'),
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  T.forEach((t, i) => {
    t.i = i;
    t.slug = 't-' + t.field + '-' + slug(t.term);
  });

  // Which light a field gets. A field missing here falls back to the first group.
  const GROUPS = [
    [
      '#57dcff',
      'vibecoding web-frontend backend-api databases devops-cloud security-privacy mobile testing-debugging ai-ml automation-integration hardware-iot-robotics data-analytics',
    ],
    ['#ff8fb1', 'design-ui-ux 3d-motion-graphics gaming writing-content video-audio-photo'],
    [
      '#ffd166',
      'business-startup marketing-growth stocks-investing finance-accounting crypto-web3 ecommerce-payments product-project real-estate hr-hiring-careers law-contracts',
    ],
    [
      '#7df0b2',
      'health-fitness education-learning food-cooking travel-hospitality science-research',
    ],
  ];
  const groupOf = (f) =>
    Math.max(
      0,
      GROUPS.findIndex((x) => x[1].split(' ').includes(f)),
    );

  // ---- Shape of the resting hologram: fields on a sphere, linked fields moved next to each other
  const ball = (n, r) =>
    Array.from({ length: n }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / n,
        a = i * 2.39996,
        s = Math.sqrt(1 - y * y);
      return [Math.cos(a) * s * r, y * r, Math.sin(a) * s * r];
    });
  const F = [...new Map(T.map((t) => [t.field, t.title]))].map(([id, title], k) => ({
    id,
    title: title.split(/,| and /)[0],
    k,
    g: groupOf(id),
  }));
  const fi = Object.fromEntries(F.map((f, k) => [f.id, k]));
  const pull = F.map((a) => F.map((b) => (a.g === b.g ? 1.2 : 0)));
  for (const [a, , b] of L) {
    const x = fi[T[a].field],
      y = fi[T[b].field];
    if (x !== y) {
      pull[x][y]++;
      pull[y][x]++;
    }
  }
  const seat = ball(F.length, 1),
    at = F.map((_, k) => k);
  const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const cost = (k) => at.reduce((s, p, j) => s + pull[k][j] * d3(seat[at[k]], seat[p]), 0);
  for (let pass = 0; pass < 12; pass++)
    for (let a = 0; a < F.length; a++)
      for (let b = a + 1; b < F.length; b++) {
        const was = cost(a) + cost(b);
        [at[a], at[b]] = [at[b], at[a]];
        if (cost(a) + cost(b) > was - 1e-9) [at[a], at[b]] = [at[b], at[a]];
      }
  const N = T.length,
    home = [],
    cur = [],
    glow = new Float32Array(N).fill(0.8),
    aim = [],
    want = new Float32Array(N).fill(0.8);
  F.forEach((f, k) => {
    f.p = seat[at[k]];
    const mine = T.filter((t) => t.field === f.id);
    ball(mine.length, 0.185).forEach(
      (o, j) => (home[mine[j].i] = f.p.map((v, x) => v + o[x] * (1 + 0.25 * Math.sin(j * 7 + x)))),
    );
  });
  for (let i = 0; i < N; i++) {
    const s = still ? 1 : 2.6;
    cur.push(home[i].map((v) => v * s));
    aim.push(home[i]);
  }

  // ---- Relations
  const near = T.map(() => []);
  L.forEach(([a, how, b], k) => {
    near[a].push([b, k]);
    near[b].push([a, k]);
  });
  const say = (k) => {
    const [a, how, b] = L[k];
    return [T[a].term, how, T[b].term];
  };
  // Shortest chain between two terms. Real links are cheap; "same section" and "same field" steps are a fallback.
  function trace(from, to) {
    const secs = new Map(),
      fld = new Map(),
      id = (m, k, o) => (m.has(k) ? m.get(k) : (m.set(k, o), o));
    let n = N;
    const adj = T.map((t, i) => near[i].map(([j, k]) => [j, 1, k]));
    const add = (a, b, w) => {
      (adj[a] ??= []).push([b, w, -1]);
      (adj[b] ??= []).push([a, w, -1]);
    };
    T.forEach((t, i) => {
      const sk = t.field + '|' + t.section;
      let s = secs.get(sk);
      if (s === undefined) {
        s = n++;
        secs.set(sk, s);
        let f = fld.get(t.field);
        if (f === undefined) {
          f = n++;
          fld.set(t.field, f);
        }
        add(s, f, 0.9);
      }
      add(i, s, 0.9);
    });
    const dist = Array(n).fill(1e9),
      prev = Array(n),
      done = new Set();
    dist[from] = 0;
    for (;;) {
      let u = -1;
      for (let i = 0; i < n; i++)
        if (!done.has(i) && dist[i] < 1e9 && (u < 0 || dist[i] < dist[u])) u = i;
      if (u < 0 || u === to) break;
      done.add(u);
      for (const [v, w, k] of adj[u])
        if (dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          prev[v] = [u, k];
        }
    }
    if (dist[to] >= 1e9) return null;
    const steps = [];
    let v = to,
      end = to;
    while (v !== from) {
      const [u, k] = prev[v];
      if (u < N) {
        steps.unshift({ a: u, b: end, k: v === end && k >= 0 ? k : -1 });
        end = u;
      }
      v = u;
    }
    return steps;
  }

  // ---- State
  let mode = 'all',
    focus = -1,
    plan = null,
    from = -1,
    lit = [],
    labels = new Set(),
    rings = [],
    yaw = 0.5,
    pitch = -0.22,
    zoom = 1,
    spin = 1,
    yawTo = null,
    shift = [0, 0],
    W = 0,
    H = 0,
    dpr = 1,
    scr = [];
  const narrow = () => W <= 860;
  function rest() {
    for (let i = 0; i < N; i++) {
      aim[i] = home[i];
      want[i] = 0.8;
    }
    lit = [];
    labels = new Set();
    rings = [];
    zoomTo = 1;
  }
  let zoomTo = 1;
  function stand(keep) {
    rest();
    for (let i = 0; i < N; i++)
      if (!keep.has(i)) {
        aim[i] = home[i].map((v) => v * 1.75);
        want[i] = 0.16;
      } else want[i] = 1.6;
    labels = keep;
    yawTo = 0;
  }
  function open(i, push = true) {
    if (from >= 0 && from !== i) {
      const a = from;
      from = -1;
      return showPath(a, i);
    }
    mode = 'term';
    focus = i;
    plan = null;
    const ns = near[i].slice(0, 14),
      keep = new Set([i, ...ns.map((x) => x[0])]);
    stand(keep);
    aim[i] = [0, 0, 0];
    want[i] = 2.6;
    ns.forEach(([j], k) => {
      const a = (k / ns.length) * 6.2832 - 1.2,
        r = 0.62 + (ns.length > 7 && k % 2 ? 0.2 : 0);
      aim[j] = [Math.cos(a) * r, Math.sin(a) * r * 0.95, Math.sin(a * 2) * 0.16];
    });
    lit = ns.map(([j, k]) => (L[k][0] === i ? [i, j] : [j, i]));
    rings = [[0, 0.62, 1]];
    const t = T[i];
    const src = t.source
      ? `<br>Source: <a href="${esc(t.source.url)}" target="_blank" rel="noopener noreferrer">${esc(t.source.title)}</a>`
      : '';
    panel(`<h2>${esc(t.term)}</h2><p>${esc(t.means)}</p><p class="dim">You might say “${esc(t.said)}”<br>${esc(t.title)}${src}</p><div id="demo"></div><p class="ask">${esc(t.ask)}</p>
<div class="act"><button class="main" data-copy="ask">Copy sentence</button><button data-act="from">Trace to another term</button></div>
${
  ns.length
    ? '<h3>How it connects</h3>' +
      near[i]
        .map(([j, k]) => {
          const [a, h, b] = say(k);
          return `<button class="row" data-go="${j}">${j === L[k][2] ? `${esc(a)} ${esc(h)} <b>${esc(b)}</b>` : `<b>${esc(a)}</b> ${esc(h)} ${esc(b)}`}</button>`;
        })
        .join('')
    : ''
}
<h3>Also in ${esc(t.section)}</h3>${T.filter(
      (x) => x.field === t.field && x.section === t.section && x !== t,
    )
      .slice(0, 6)
      .map(
        (x) =>
          `<button class="row" data-go="${x.i}"><b>${esc(x.term)}</b><small>${esc(x.means)}</small></button>`,
      )
      .join('')}`);
    window.showDemo($('demo'), t);
    if (push) go(t.slug);
  }
  function build(b, push = true) {
    mode = 'build';
    plan = b;
    focus = -1;
    from = -1;
    const ids = b.stages.flatMap((s) => s.terms);
    stand(new Set(ids));
    lit = [];
    const n = b.stages.length;
    b.stages.forEach((s, k) => {
      const y = -0.72 + (1.44 * k) / Math.max(1, n - 1),
        r = 0.4 + 0.2 * Math.sin((Math.PI * (k + 0.5)) / n);
      rings.push([y, r, 0, s.name]);
      s.terms.forEach((i, j) => {
        const a = (j / s.terms.length) * 6.2832 + k * 0.7;
        aim[i] = [Math.cos(a) * r, y, Math.sin(a) * r];
        const nx = b.stages[k + 1];
        if (nx) lit.push([i, nx.terms[j % nx.terms.length]]);
      });
    });
    L.forEach(([x, , y]) => {
      if (ids.includes(x) && ids.includes(y)) lit.push([x, y]);
    });
    panel(`<h2>${esc(b.name)}</h2><p>${ids.length} terms in ${n} ${n === 1 ? 'stage' : 'stages'}, in the order you'll need them.${b.idea ? " This is a rough draft made from your words, so skip what doesn't apply." : ''}</p><div class="act"><button class="main" data-copy="plan">Copy the full brief</button></div>
${b.stages.map((s) => `<h3>${esc(s.name)}</h3>${s.terms.map((i) => `<button class="row" data-go="${i}"><b>${esc(T[i].term)}</b><small>${esc(T[i].means)}</small></button>`).join('')}`).join('')}`);
    if (push) go('build-' + slug(b.name));
  }
  function showPath(a, b) {
    const steps = trace(a, b);
    mode = 'path';
    plan = null;
    focus = -1;
    if (!steps) return open(b);
    const ids = [a, ...steps.map((s) => s.b)];
    stand(new Set(ids));
    const n = ids.length - 1;
    ids.forEach((i, k) => {
      const u = (k / n) * 2 - 1,
        z = k % 2 ? 0.13 : -0.13;
      aim[i] = narrow() ? [z * 2, u * 0.62, 0] : [u * 0.8, z, 0];
      want[i] = 2.2;
    });
    lit = steps.map((s) => [s.a, s.b]);
    panel(`<h2>${esc(T[a].term)} to ${esc(T[b].term)}</h2><p>${steps.length} ${steps.length === 1 ? 'step' : 'steps'} apart.</p>
${steps
  .map((s) => {
    if (s.k >= 0) {
      const [x, h, y] = say(s.k);
      return `<button class="row" data-go="${s.b}"><b>${esc(x)}</b> ${esc(h)} <b>${esc(y)}</b></button>`;
    }
    const same = T[s.a].section === T[s.b].section;
    return `<button class="row" data-go="${s.b}"><b>${esc(T[s.a].term)}</b> and <b>${esc(T[s.b].term)}</b><small>Both in ${esc(same ? T[s.a].section : T[s.a].title)}</small></button>`;
  })
  .join('')}
<div class="act"><button data-act="back" data-to="${a}">Back to ${esc(T[a].term)}</button></div>`);
  }
  function close() {
    mode = 'all';
    focus = -1;
    plan = null;
    from = -1;
    rest();
    yawTo = null;
    $('panel').hidden = true;
    marks();
    go('');
  }
  function panel(html) {
    $('panel').innerHTML = '<button id="x" aria-label="Close" data-act="close">×</button>' + html;
    $('panel').hidden = false;
    $('panel').scrollTop = 0;
    marks();
  }
  function marks() {
    for (const b of document.querySelectorAll('#builds button'))
      b.setAttribute('aria-pressed', plan === B[b.dataset.b]);
  }
  let lastHash = null;
  function go(h) {
    lastHash = h;
    if (location.hash.slice(1) !== h) location.hash = h;
  }
  function route() {
    const h = location.hash.slice(1);
    if (h === lastHash) return;
    lastHash = h;
    const b = [...B, plan, draft].find((x) => x && 'build-' + slug(x.name) === h),
      t = T.find((x) => x.slug === h);
    b ? build(b, false) : t ? open(t.i, false) : mode !== 'all' && close();
  }

  // ---- Drawing. Everything is projected by hand on a 2D canvas, so it needs no library and works offline.
  const lamp = (c) => {
    const s = document.createElement('canvas');
    s.width = s.height = 64;
    const x = s.getContext('2d'),
      r = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, '#fff');
    r.addColorStop(0.14, c);
    r.addColorStop(0.3, c + '66');
    r.addColorStop(1, c + '00');
    x.fillStyle = r;
    x.fillRect(0, 0, 64, 64);
    return s;
  };
  const lamps = [...GROUPS.map((x) => lamp(x[0])), lamp('#ff9a3d')];
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
  }
  let mid = [0, 0],
    R = 300;
  function project(p, sy, cy, sx, cx) {
    const x = p[0] * cy + p[2] * sy,
      z = -p[0] * sy + p[2] * cy,
      y = p[1] * cx - z * sx,
      z2 = p[1] * sx + z * cx,
      k = 3 / (3 + z2);
    return k <= 0 || z2 < -2.7
      ? [-1e4, -1e4, 0, z2]
      : [mid[0] + x * k * R * zoom, mid[1] + y * k * R * zoom, k, z2];
  }
  let last = 0,
    clock = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    clock += still ? 0 : dt;
    const e = still ? 1 : 1 - Math.exp(-dt * 4.2);
    zoom += (zoomTo - zoom) * e;
    if (!drag) {
      if (mode === 'all') {
        if (!still) yaw += dt * 0.07 * spin;
      } else if (mode === 'build') {
        if (!still) yaw += dt * 0.16 * spin;
        pitch += (-0.2 - pitch) * e;
      } else {
        const s = still ? 0 : Math.sin(clock * 0.5) * 0.16;
        if (yawTo !== null) {
          let d = (s - yaw) % 6.2832;
          if (d > 3.1416) d -= 6.2832;
          if (d < -3.1416) d += 6.2832;
          yaw += d * e;
          pitch += (-0.04 - pitch) * e;
        }
      }
    }
    const shown = !$('panel').hidden,
      nar = narrow();
    const l = nar ? 0 : 330,
      r = shown && !nar ? 390 : 0,
      t = nar ? 190 : 0,
      b = shown && nar ? H * 0.44 : nar ? 50 : 0;
    const mx = l + (W - l - r) / 2,
      my = t + (H - t - b) / 2;
    if (!mid[0]) mid = [mx, my];
    mid[0] += (mx - mid[0]) * e;
    mid[1] += (my - mid[1]) * e;
    const rr = Math.max(90, Math.min(W - l - r, H - t - b) * (mode === 'all' ? 0.34 : 0.5));
    R += (rr - R) * e;
    const sy = Math.sin(yaw),
      cy = Math.cos(yaw),
      sx = Math.sin(pitch),
      cx = Math.cos(pitch),
      P = (p) => project(p, sy, cy, sx, cx);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < N; i++) {
      const c = cur[i],
        a = aim[i];
      c[0] += (a[0] - c[0]) * e;
      c[1] += (a[1] - c[1]) * e;
      c[2] += (a[2] - c[2]) * e;
      glow[i] += (want[i] - glow[i]) * e;
      scr[i] = P(c);
    }
    hud(P);
    // resting links
    g.lineWidth = 0.7;
    g.strokeStyle = '#57dcff';
    g.globalAlpha = mode === 'all' ? 0.2 : 0.035;
    g.beginPath();
    for (const [a, , b] of L) {
      const p = scr[a],
        q = scr[b];
      if (p[2] && q[2]) {
        g.moveTo(p[0], p[1]);
        g.lineTo(q[0], q[1]);
      }
    }
    g.stroke();
    // live links, with pulses running along them
    for (let k = 0; k < lit.length; k++) {
      const p = scr[lit[k][0]],
        q = scr[lit[k][1]];
      if (!p[2] || !q[2]) continue;
      const dx = q[0] - p[0],
        dy = q[1] - p[1],
        bx = (p[0] + q[0]) / 2 - dy * 0.12,
        by = (p[1] + q[1]) / 2 + dx * 0.12,
        dep = Math.min(1, Math.max(0.25, (p[2] + q[2]) / 2 - 0.2));
      g.globalAlpha = 0.55 * dep;
      g.strokeStyle = '#ff9a3d';
      g.lineWidth = 1.3;
      g.beginPath();
      g.moveTo(p[0], p[1]);
      g.quadraticCurveTo(bx, by, q[0], q[1]);
      g.stroke();
      const u = (clock * 0.45 + k * 0.37) % 1,
        v = 1 - u;
      if (!still) {
        g.globalAlpha = 0.9 * dep;
        g.drawImage(
          lamps[4],
          v * v * p[0] + 2 * v * u * bx + u * u * q[0] - 7,
          v * v * p[1] + 2 * v * u * by + u * u * q[1] - 7,
          14,
          14,
        );
      }
    }
    for (let i = 0; i < N; i++) {
      const p = scr[i];
      if (!p[2]) continue;
      const hot = labels.has(i),
        s =
          (hot ? 17 : 9) *
          (hot || mode === 'all' ? p[2] * p[2] : Math.min(1.1, p[2])) *
          (0.6 + glow[i] * 0.45) *
          Math.sqrt(zoom) *
          (nar ? 0.8 : 1);
      g.globalAlpha = Math.min(1, glow[i] * Math.max(0.25, p[2] * 1.2 - 0.45));
      g.drawImage(lamps[hot ? 4 : groupOfT[i]], p[0] - s, p[1] - s, s * 2, s * 2);
    }
    g.globalCompositeOperation = 'source-over';
    words();
    requestAnimationFrame(frame);
  }
  const groupOfT = T.map((t) => groupOf(t.field));
  function ring(P, y, r, flat) {
    g.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * 6.2832,
        p = P(flat ? [Math.cos(a) * r, Math.sin(a) * r, 0] : [Math.cos(a) * r, y, Math.sin(a) * r]);
      i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]);
    }
    g.stroke();
  }
  function hud(P) {
    const [x, y] = mid,
      z = R * Math.sqrt(zoom),
      arc = (r, a, b, w, al) => {
        g.lineWidth = w;
        g.globalAlpha = al;
        g.beginPath();
        g.arc(x, y, r, a, b);
        g.stroke();
      };
    g.strokeStyle = '#57dcff';
    const o = z * 1.3;
    arc(o, 0, 6.2832, 0.7, 0.22);
    for (let k = 0; k < 3; k++)
      arc(o + 9, clock * 0.12 + k * 2.0944, clock * 0.12 + k * 2.0944 + 1.1, 3, 0.3);
    for (let k = 0; k < 2; k++)
      arc(o - 12, -clock * 0.2 + k * 3.1416, -clock * 0.2 + k * 3.1416 + 0.6, 1.5, 0.5);
    g.lineWidth = 1;
    g.globalAlpha = 0.28;
    g.beginPath();
    for (let k = 0; k < 120; k++) {
      const a = (k / 120) * 6.2832 - clock * 0.03,
        q = k % 10 ? 6 : 13;
      g.moveTo(x + Math.cos(a) * (o + 18), y + Math.sin(a) * (o + 18));
      g.lineTo(x + Math.cos(a) * (o + 18 + q), y + Math.sin(a) * (o + 18 + q));
    }
    g.stroke();
    if (mode === 'all') {
      // the core
      const c = R * 0.2 * (1 + 0.03 * Math.sin(clock * 2));
      g.globalAlpha = 0.5;
      g.drawImage(lamps[0], x - c * 2, y - c * 2, c * 4, c * 4);
      g.lineWidth = 1.2;
      for (let k = 0; k < 3; k++) {
        g.globalAlpha = 0.5;
        const a = clock * (0.5 + k * 0.2) + k * 2,
          m = (p) => {
            const u = p[0] * Math.cos(a) - p[1] * Math.sin(a),
              v = p[0] * Math.sin(a) + p[1] * Math.cos(a);
            return P([u, v * Math.cos(k + 1), p[2] + v * Math.sin(k + 1)]);
          };
        ring(m, 0, 0.2 + k * 0.045, false);
      }
    } else {
      g.strokeStyle = '#ff9a3d';
      g.lineWidth = 1;
      for (const [yy, r, flat] of rings) {
        g.globalAlpha = 0.32;
        ring(P, yy, r, flat);
        g.globalAlpha = 0.12;
        ring(P, yy, r * 1.08, flat);
      }
      if (mode === 'build' && rings.length) {
        const p = P([0, -0.95, 0]),
          q = P([0, 0.95, 0]);
        g.strokeStyle = '#57dcff';
        g.globalAlpha = 0.4;
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(p[0], p[1]);
        g.lineTo(q[0], q[1]);
        g.stroke();
      }
    }
  }
  function words() {
    const used = [],
      nar = narrow(),
      lo = nar ? 0 : 320,
      hi = W - (!$('panel').hidden && !nar ? 376 : 0);
    const put = (s, x, y, f, c, al, force, off) => {
      g.font = f;
      const w = g.measureText(s).width;
      let X = x - w / 2;
      X = Math.max(lo + 8, Math.min(hi - w - 8, X));
      const Y = y + off,
        b = [X - 5, Y - 15, X + w + 5, Y + 5];
      if (!force && used.some((u) => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]))
        return false;
      used.push(b);
      g.globalAlpha = al;
      g.lineWidth = 4;
      g.strokeStyle = '#030b10';
      g.lineJoin = 'round';
      g.strokeText(s, X, Y);
      g.fillStyle = c;
      g.fillText(s, X, Y);
      return true;
    };
    const face = '"Saira Semi Condensed",Saira,system-ui,sans-serif';
    if (mode === 'all') {
      const sy = Math.sin(yaw),
        cy = Math.cos(yaw),
        sx = Math.sin(pitch),
        cx = Math.cos(pitch);
      if (zoom > 1.7) {
        const c = scr
          .map((p, i) => [p, i])
          .filter(([p]) => p[3] < -0.5 && p[0] > lo && p[0] < hi && p[1] > 0 && p[1] < H)
          .sort((a, b) => a[0][3] - b[0][3])
          .slice(0, 90);
        for (const [p, i] of c)
          put(T[i].term, p[0], p[1], `500 13px ${face}`, '#dff6fb', 0.9, false, -9);
      }
      F.map((f) => [f, project(f.p, sy, cy, sx, cx)])
        .sort((a, b) => a[1][3] - b[1][3])
        .forEach(([f, p]) => {
          if (p[3] < 0.3)
            put(
              f.title,
              p[0],
              p[1],
              `600 ${nar ? 13 : 17}px ${face}`,
              GROUPS[f.g][0],
              Math.min(1, 0.75 - p[3]),
              false,
              5,
            );
        });
    } else {
      const ids = [...labels].sort(
        (a, b) => (b === focus) - (a === focus) || scr[a][3] - scr[b][3],
      );
      for (const i of ids) {
        const p = scr[i],
          big = i === focus;
        const o = big ? -26 : -13,
          f = `${big ? 600 : 500} ${big ? 22 : nar ? 14 : 16}px ${face}`,
          al = mode === 'build' ? Math.max(0.35, Math.min(1, 0.85 - p[3] * 0.9)) : 1;
        put(T[i].term, p[0], p[1], f, big ? '#ffb877' : '#eefbff', al, big, o) ||
          put(T[i].term, p[0], p[1], f, '#eefbff', al, false, 24);
      }
      if (mode === 'build' && !nar)
        for (const [yy, , , name] of rings) {
          const p = project([0, yy, 0], 0, 1, Math.sin(pitch), Math.cos(pitch));
          g.font = `600 16px ${face}`;
          g.globalAlpha = 1;
          g.textAlign = 'start';
          g.fillStyle = '#ff9a3d';
          g.fillText(name, Math.max(lo + 14, mid[0] - R * 1.02), p[1] + 5);
        }
    }
  }

  // ---- Input
  let drag = null,
    moved = 0,
    pinch = 0;
  const pts = new Map();
  const pick = (x, y) => {
    let best = -1,
      bd = narrow() ? 26 : 16;
    for (let i = 0; i < N; i++) {
      const p = scr[i];
      if (!p || !p[2] || (mode !== 'all' && !labels.has(i)) || (mode === 'all' && p[3] > 0.35))
        continue;
      const d = Math.hypot(p[0] - x, p[1] - y) + (p[3] > 0 ? 4 : 0);
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  };
  cv.onpointerdown = (e) => {
    cv.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) moved = 0;
    drag = [e.clientX, e.clientY];
    pinch = 0;
    $('hits').innerHTML = '';
  };
  const zoomBy = (f) => {
    zoomTo = Math.max(0.6, Math.min(5, zoomTo * f));
    if (still) zoom = zoomTo;
  };
  cv.onpointermove = (e) => {
    if (!pts.has(e.pointerId)) {
      cv.style.cursor = pick(e.clientX, e.clientY) >= 0 ? 'pointer' : '';
      return;
    }
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) {
      const [a, b] = [...pts.values()],
        d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pinch) zoomBy(d / pinch);
      pinch = d;
      moved = 99;
      return;
    }
    const dx = e.clientX - drag[0],
      dy = e.clientY - drag[1];
    moved += Math.abs(dx) + Math.abs(dy);
    yaw -= (dx * 0.005) / Math.sqrt(zoom);
    pitch = Math.max(-1.3, Math.min(1.3, pitch + (dy * 0.005) / Math.sqrt(zoom)));
    drag = [e.clientX, e.clientY];
    yawTo = null;
  };
  const up = (e) => {
    const one = pts.size === 1;
    pts.delete(e.pointerId);
    if (!pts.size) drag = null;
    else drag = [...pts.values()][0];
    if (one && moved < 8 && e.type === 'pointerup') {
      const i = pick(e.clientX, e.clientY);
      if (i >= 0) open(i);
    }
  };
  cv.onpointerup = up;
  cv.onpointercancel = up;
  cv.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      zoomBy(Math.exp(-e.deltaY * 0.0015));
    },
    { passive: false },
  );
  const q = $('q');
  let draft = null;
  q.oninput = () => {
    const s = q.value.trim();
    if (!s) {
      $('hits').innerHTML = '';
      return;
    }
    const bs = from >= 0 ? [] : searchTerms.blueprints(s).slice(0, 2),
      ts = searchTerms(s)
        .filter((t) => t.i !== from)
        .slice(0, 6);
    draft = from >= 0 || bs.length ? null : searchTerms.draft(s);
    $('hits').innerHTML =
      bs
        .map(
          (b) =>
            `<button data-b="${B.indexOf(b)}"><span class="bp">Build: ${esc(b.name)}</span></button>`,
        )
        .join('') +
        ts
          .map(
            (t) => `<button data-t="${t.i}">${esc(t.term)}<small>${esc(t.means)}</small></button>`,
          )
          .join('') +
        (draft
          ? `<button data-d><span class="bp">${esc(draft.name)}</span><small>No ready blueprint fits. Start from a rough one.</small></button>`
          : '') || '<button disabled>No match. Try other everyday words.</button>';
  };
  q.onkeydown = (e) => {
    const b = $('hits').querySelector('button:not(:disabled)');
    if (e.key === 'Enter') b?.click();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      b?.focus();
    }
  };
  $('hits').onkeydown = (e) => {
    const s = { ArrowDown: 'nextElementSibling', ArrowUp: 'previousElementSibling' }[e.key];
    if (s) {
      e.preventDefault();
      (document.activeElement[s] || q).focus();
    }
  };
  $('hits').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    q.value = '';
    $('hits').innerHTML = '';
    if ('d' in b.dataset) build(draft);
    else if (b.dataset.b) build(B[b.dataset.b]);
    else if (b.dataset.t) open(+b.dataset.t);
    status();
  };
  $('builds').insertAdjacentHTML(
    'beforeend',
    B.map((b, k) => `<button data-b="${k}">${esc(b.name)}</button>`).join(''),
  );
  $('builds').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) build(B[b.dataset.b]);
  };
  const tip = $('status').innerHTML;
  function status() {
    $('status').innerHTML =
      from >= 0 ? `Now search for or tap a second term to trace from ${esc(T[from].term)}.` : tip;
    q.placeholder = from >= 0 ? 'Trace to which term?' : 'Describe a word or a project';
  }
  const brief = (b) =>
    [
      `Help me build: ${b.idea || b.name}`,
      `My idea: ${b.idea || '<describe it in a sentence>'}`,
      '',
      'Below is a private checklist of what professionals think about for this kind of project. Use it to make better decisions, not as a list of features.',
      ...(b.idea ? ['It is a rough draft matched by keywords, so some items may not belong.'] : []),
      '',
      '- Start from what the person using it came to do, and put that first.',
      '- Use only the items that change the result here. Skip the rest without mentioning them.',
      '- Never show these terms, the stages or your planning to the people who will use it. Everything they see is in everyday words.',
      '- Think about what usually goes wrong for real people and handle it.',
      '- Keep the first version small and finished. Suggest a default for each choice, and ask me only when a wrong guess would be costly.',
      '',
      b.stages
        .map((s) => s.name + '\n' + s.terms.map((i) => `- ${T[i].term}: ${T[i].means}`).join('\n'))
        .join('\n\n'),
    ].join('\n');
  $('panel').onclick = async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.go) {
      from = -1;
      open(+d.go);
      status();
    } else if (d.act === 'close') {
      close();
      status();
    } else if (d.act === 'back') open(+d.to);
    else if (d.act === 'from') {
      from = focus;
      mode = 'all';
      rest();
      $('panel').hidden = true;
      status();
      q.focus();
    } else if (d.copy) {
      const old = b.textContent;
      try {
        await navigator.clipboard.writeText(d.copy === 'plan' ? brief(plan) : T[focus].ask);
        b.textContent = 'Copied';
      } catch {
        b.textContent = 'Copy was blocked';
      }
      setTimeout(() => (b.textContent = old), 1400);
    }
  };
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      $('hits').innerHTML = '';
      close();
      status();
    }
    if (e.key === '/' && document.activeElement !== q) {
      e.preventDefault();
      q.focus();
    }
  });
  addEventListener('hashchange', route);
  addEventListener('resize', size);
  $('sum').textContent =
    `${N.toLocaleString('en')} terms in ${F.length} fields, and how they connect.`;
  size();
  route();
  requestAnimationFrame(frame);
  window.claude?.hot?.snapshot?.(() => ({ q: q.value }));
  window.claude?.hot?.ready?.((d) => {
    if (d?.q) {
      q.value = d.q;
      q.oninput();
    }
  });
})();

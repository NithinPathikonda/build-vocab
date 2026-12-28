// More live demos: motion, photo, data, games and stocks. Same rules as demos.js, which must load first.
Object.assign(
  window.DEMOS,
  (() => {
    const blue = '#3a8fc9';
    const green = '#2a9d5c';
    // A drawing 240 units wide that never grows past its natural size.
    const svg = (height, body, css = '') =>
      `<style>svg{display:block;width:100%;max-width:240px}text{font-size:13px;fill:currentColor}${css}</style>
      <svg viewBox="0 0 240 ${height}">${body}</svg>`;
    const line = (points, look) => `<polyline points="${points.join(' ')}" fill="none" ${look}/>`;
    const axis = (y) => `<path d="M0 ${y}H240" stroke="currentColor" opacity=".5"/>`;

    const spark = (n) => {
      const angle = (n / 14) * 2 * Math.PI;
      const reach = 34 + (n % 3) * 10;
      return `<i style="--x:${Math.round(Math.cos(angle) * reach)}px;--y:${Math.round(Math.sin(angle) * reach)}px;animation-delay:-${(n % 5) * 0.3}s"></i>`;
    };
    // Ten corners each, so every corner of one shape has a partner in the other.
    const shape = (inner) =>
      Array.from({ length: 10 }, (_, n) => {
        const angle = (n * Math.PI) / 5 - Math.PI / 2;
        const reach = n % 2 ? inner : 50;
        return `${(50 + Math.cos(angle) * reach).toFixed(1)}% ${(50 + Math.sin(angle) * reach).toFixed(1)}%`;
      }).join();

    const photo = (label, style) => `<figure><div style="${style}"><i></i></div>${label}</figure>`;
    const head = (x, look) =>
      `<path d="M${x - 34} 110c0-26 14-32 26-34v-8a20 24 0 1 1 16 0v8c12 2 26 8 26 34" ${look}/>`;

    const hills = (y, high, color, seconds) => {
      const wave = `q30 ${-high} 60 0t60 0t60 0t60 0`;
      return `<path d="M0 ${y}${wave}${wave}V110H0z" fill="${color}" style="animation-duration:${seconds}s"/>`;
    };
    const level = ['........', '...##...', '.......#', '##..~~##'];
    const tile = { '.': '#9fd3ee', '#': '#8a5a34', '~': '#2f6fb5' };
    const square = (kind, x, y) =>
      `<rect x="${x}" y="${y}" width="22" height="22" fill="${tile[kind]}" stroke="#fff"/>`;

    const prices = [40, 62, 38, 70, 52, 88, 60, 96, 74];
    const average = prices.slice(2).map((p, n) => (p + prices[n] + prices[n + 1]) / 3);
    const plot = (values, first) =>
      values.map((v, n) => `${(n + first) * 28 + 8},${(110 - v).toFixed(1)}`);

    return {
      '3d-motion-graphics/Mesh': svg(
        120,
        `<g stroke="var(--a)" stroke-width="2" stroke-linejoin="round" fill="var(--a)" fill-opacity=".15">
        <path d="M120 8L50 48L100 62zM120 8L100 62L160 56zM120 8L160 56L190 44zM50 48L100 62L112 112zM100 62L160 56L112 112zM160 56L190 44L112 112z"/></g>
        <g fill="currentColor"><circle cx="120" cy="8" r="4"/><circle cx="50" cy="48" r="4"/><circle cx="100" cy="62" r="4"/>
        <circle cx="160" cy="56" r="4"/><circle cx="190" cy="44" r="4"/><circle cx="112" cy="112" r="4"/></g>`,
      ),
      '3d-motion-graphics/Anticipation': `<style>i{display:block;width:34px;height:34px;margin:12px 0 12px 32px;border-radius:8px;background:var(--a);
        transform-origin:bottom;animation:m 2.4s infinite}@keyframes m{0%,10%{transform:none}35%,42%{transform:translateX(-20px) skewX(12deg)}
        60%,90%{transform:translateX(160px)}100%{transform:none}}</style><i></i>`,
      '3d-motion-graphics/Morphing': `<style>i{display:block;width:100px;height:100px;background:var(--a);clip-path:polygon(${shape(20)});
        animation:m 1.6s infinite alternate ease-in-out}@keyframes m{0%,15%{clip-path:polygon(${shape(20)})}85%,100%{clip-path:polygon(${shape(50)})}}</style><i></i>`,
      '3d-motion-graphics/Particle system': `<style>div{position:relative;height:120px;max-width:240px}i{position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;
        border-radius:50%;background:var(--a);transform:translate(var(--x),var(--y));animation:m 1.5s infinite ease-out}
        @keyframes m{0%{transform:none}100%{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}</style>
        <div>${Array.from({ length: 14 }, (_, n) => spark(n)).join('')}</div>`,

      'video-audio-photo/Dutch angle': `<style>div{width:180px;height:110px;overflow:hidden;border-radius:6px;background:#a9cfe3}
        svg{display:block;transform:rotate(-14deg) scale(1.35)}</style><div><svg viewBox="0 0 180 110">
        <path d="M-40 82H220V160H-40z" fill="#5b6b57"/><path d="M30 82V34H62V82zM118 82V22H150V82z" fill="#54465e"/>
        <circle cx="90" cy="50" r="8" fill="var(--a)"/><path d="M80 88V68a10 10 0 0 1 20 0V88z" fill="var(--a)"/></svg></div>`,
      'video-audio-photo/Depth of field': svg(
        112,
        ['Shallow', 'Deep']
          .map(
            (
              label,
              n,
            ) => `<svg x="${n * 124}" width="116" height="90" viewBox="0 0 116 90"><rect width="116" height="90" fill="#cfe3d4"/>
          <g ${n ? '' : 'style="filter:blur(4px)"'} fill="#2f7a4f"><path d="M22 16L40 62H4zM58 10L76 62H40zM96 18L112 62H80z"/><path d="M0 62H116V90H0z" fill="#8fb58a"/></g>
          <circle cx="58" cy="44" r="13" fill="var(--a)"/><path d="M34 90a24 28 0 0 1 48 0z" fill="var(--a)"/></svg>
          <text x="${n * 124}" y="107">${label}</text>`,
          )
          .join(''),
      ),
      'video-audio-photo/Exposure': `<style>section>div{display:flex;gap:8px;max-width:270px}figure{flex:1;margin:0;font-size:14px}
        figure div{height:80px;margin-bottom:4px;border-radius:6px;background:linear-gradient(#7fb2d6 60%,#5d8a55 60%);display:grid;place-items:center}
        i{width:28px;height:28px;border-radius:50%;background:#c9704a}</style>
        <div>${photo('Too dark', 'filter:brightness(.3)')}${photo('Just right', '')}${photo('Too bright', 'filter:brightness(2)')}</div>`,
      'video-audio-photo/Rim light': svg(
        128,
        `<rect width="240" height="110" rx="6" fill="#17181f"/>${head(62, 'fill="#0a0a0d"')}
        ${head(178, 'fill="#0a0a0d" stroke="#ffd9a0" stroke-width="3"')}<text y="125">Without</text><text x="124" y="125">With</text>`,
      ),
      'video-audio-photo/Lower third': `<style>div{position:relative;width:200px;height:112px;overflow:hidden;border-radius:6px;background:#b9c7cf}
        svg{position:absolute;left:100px;bottom:0;width:90px}p{position:absolute;left:0;bottom:12px;margin:0;padding:4px 12px;background:var(--a);color:#fff;
        font-size:13px;line-height:1.3;animation:m 4s infinite}@keyframes m{0%,100%{transform:translateX(-100%)}15%,85%{transform:none}}</style>
        <div><svg viewBox="0 0 90 100"><circle cx="45" cy="36" r="20" fill="#54465e"/><path d="M8 100a37 40 0 0 1 74 0z" fill="#54465e"/></svg>
        <p><b>Maya Rao</b><br>Baker</p></div>`,

      'data-analytics/Histogram': svg(
        134,
        `${[14, 38, 76, 92, 56, 24].map((h, n) => `<rect x="${n * 40 + 1}" y="${100 - h}" width="38" height="${h}" fill="var(--a)"/>`).join('')}
        ${axis(100)}<g text-anchor="middle">${[10, 20, 30, 40, 50].map((age, n) => `<text x="${n * 40 + 40}" y="114">${age}</text>`).join('')}
        <text x="120" y="129">Age</text></g>`,
      ),
      'data-analytics/Scatter plot': svg(
        128,
        `<path d="M20 4V106H240" fill="none" stroke="currentColor" opacity=".5"/><g fill="var(--a)">${[
          [36, 92],
          [54, 80],
          [70, 86],
          [84, 66],
          [102, 72],
          [118, 52],
          [134, 60],
          [150, 40],
          [168, 46],
          [186, 26],
          [204, 32],
          [222, 14],
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`)
          .join('')}</g>
        <text x="130" y="123" text-anchor="middle">Temperature</text><text transform="translate(12 56) rotate(-90)" text-anchor="middle">Ice cream</text>`,
      ),
      'data-analytics/Box plot': svg(
        104,
        `<path d="M14 50H70M150 50H226M14 36V64M226 36V64" stroke="currentColor" stroke-width="2"/>
        <rect x="70" y="26" width="80" height="48" fill="var(--a)" fill-opacity=".25" stroke="var(--a)" stroke-width="2"/>
        <path d="M102 26V74" stroke="var(--a)" stroke-width="4"/><g text-anchor="middle"><text x="16" y="84">Low</text>
        <text x="102" y="18">Middle value</text><text x="110" y="92">Middle half</text><text x="222" y="84">High</text></g>`,
      ),
      'data-analytics/Sankey diagram': svg(
        118,
        `<g fill="none"><path d="M62 38C115 38 115 34 168 34" stroke="var(--a)" stroke-width="60" opacity=".45"/>
        <path d="M62 88C115 88 115 96 168 96" stroke="${blue}" stroke-width="40" opacity=".45"/></g>
        <path d="M56 8H62V108H56z" fill="currentColor"/><path d="M168 4H174V64H168z" fill="var(--a)"/><path d="M168 76H174V116H168z" fill="${blue}"/>
        <text y="54">Visits</text><text y="70">100</text><text x="180" y="32">Buy</text><text x="180" y="48">60</text>
        <text x="180" y="94">Leave</text><text x="180" y="110">40</text>`,
      ),

      'gaming/Parallax': svg(
        110,
        `<rect width="240" height="110" fill="#bfe0ee"/>${hills(50, 40, '#8fb3cf', 16)}${hills(72, 30, '#5f86ad', 8)}${hills(94, 20, '#2f4d74', 4)}`,
        'svg{border-radius:6px}path{animation:m linear infinite}@keyframes m{to{transform:translateX(-240px)}}',
      ),
      'gaming/Hitbox / hurtbox': svg(
        124,
        `<g stroke="currentColor" stroke-width="8" stroke-linecap="round" fill="none"><path d="M70 46V78L54 112M70 78L88 112M70 54H142"/></g>
        <circle cx="70" cy="26" r="12" fill="currentColor"/>
        <rect x="42" y="8" width="58" height="112" fill="${blue}" fill-opacity=".25" stroke="${blue}" stroke-width="2"/>
        <rect x="126" y="40" width="28" height="28" fill="var(--a)" fill-opacity=".35" stroke="var(--a)" stroke-width="2"/>
        <text x="126" y="30">Hits others</text><text x="108" y="104">Can be hit</text>`,
      ),
      'gaming/Tilemap': svg(
        128,
        `${[...level].map((row, y) => [...row].map((kind, x) => square(kind, x * 22, y * 22)).join('')).join('')}
        <text y="117">Made from</text>${['.', '#', '~'].map((kind, n) => square(kind, 72 + n * 28, 101)).join('')}`,
      ),

      'stocks-investing/Candlestick chart': svg(
        124,
        `<g stroke-width="2"><path d="M84 8V112" stroke="${green}"/><rect x="72" y="34" width="24" height="56" fill="${green}"/>
        <path d="M156 8V112" stroke="var(--a)"/><rect x="144" y="34" width="24" height="56" fill="var(--a)"/></g>
        <g text-anchor="end"><text x="66" y="16">High</text><text x="66" y="40">Close</text><text x="66" y="94">Open</text><text x="66" y="116">Low</text></g>
        <text x="174" y="16">High</text><text x="174" y="40">Open</text><text x="174" y="94">Close</text><text x="174" y="116">Low</text>
        <g text-anchor="middle"><text x="110" y="66">Up</text><text x="194" y="66">Down</text></g>`,
      ),
      'stocks-investing/Moving average': svg(
        126,
        `${line(plot(prices, 0), 'stroke="currentColor" stroke-width="2" opacity=".5"')}${line(plot(average, 2), 'stroke="var(--a)" stroke-width="4"')}
        <path d="M0 118H16" stroke="currentColor" stroke-width="2" opacity=".5"/><text x="22" y="122">Price</text>
        <path d="M80 118H96" stroke="var(--a)" stroke-width="4"/><text x="102" y="122">3-day average</text>`,
      ),
      'stocks-investing/Support / resistance': svg(
        120,
        `<path d="M0 24H240M0 96H240" stroke="var(--a)" stroke-width="2" stroke-dasharray="6 5"/>
        ${line(['4,70', '34,26', '58,58', '86,94', '112,60', '136,25', '162,64', '188,94', '212,50', '236,62'], 'stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"')}
        <text y="15">Resistance</text><text y="114">Support</text>`,
      ),
      'stocks-investing/Drawdown': svg(
        122,
        `${line(['4,92', '40,66', '62,74', '100,20', '124,52', '142,44', '170,95', '200,72', '236,60'], 'stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"')}
        <path d="M100 20H176M170 26V88M164 80L170 89L176 80" fill="none" stroke="var(--a)" stroke-width="2.5"/>
        <text x="100" y="13" text-anchor="middle">Peak $120</text><text x="180" y="50">−25%</text><text x="170" y="114" text-anchor="middle">Low $90</text>`,
      ),
    };
  })(),
);

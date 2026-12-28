// Small live demos for terms that are easier to see than to read about.
// Each one is keyed by "field/Term" and drawn in its own shadow root, so its styles stay inside.
window.DEMOS = (() => {
  const box = 'padding:10px 14px;border:1px solid currentColor;border-radius:8px';
  const dots = (n) => '<i></i>'.repeat(n);
  const move = (name, rule, extra = '') =>
    `<style>i{display:block;width:34px;height:34px;border-radius:8px;background:var(--a);${rule}}
     ${extra}</style>${name}`;

  return {
    'web-frontend/Modal': `<button data-open>Delete photo</button>
      <dialog><p>Delete this photo?</p><button data-close>Keep it</button> <button data-close>Delete</button></dialog>`,
    'web-frontend/Drawer': `<style>div{position:relative;height:110px;overflow:hidden;${box}}
      aside{position:absolute;inset:0 0 0 45%;background:var(--a);color:#fff;padding:10px;transform:translateX(100%);transition:.25s}
      .on aside{transform:none}</style><div><button data-toggle>Open cart</button><aside>Your cart</aside></div>`,
    'web-frontend/Toast': `<style>p{opacity:0;transform:translateY(8px);transition:.25s;margin:10px 0 0;${box}}
      .on p{opacity:1;transform:none}</style><div><button data-flash>Save</button><p role="status">Saved</p></div>`,
    'web-frontend/Tooltip': `<style>span{position:relative}b{position:absolute;left:0;top:130%;white-space:nowrap;
      background:var(--a);color:#fff;padding:4px 8px;border-radius:5px;opacity:0;font-weight:400}
      button:hover+b,button:focus+b{opacity:1}div{padding-bottom:34px}</style>
      <div><span><button>Point at me</button><b role="tooltip">I explain things</b></span></div>`,
    'web-frontend/Accordion': `<details open><summary>Do you ship abroad?</summary><p>Yes, to 40 countries.</p></details>
      <details><summary>Can I return it?</summary><p>Within 30 days.</p></details>`,
    'web-frontend/Tabs': `<style>label{padding:6px 10px;cursor:pointer}input{position:absolute;opacity:0}
      input:checked+label{border-bottom:3px solid var(--a)}input:focus-visible+label{outline:2px solid var(--a)}
      p{display:none}#a:checked~.a,#b:checked~.b{display:block}</style>
      <input type="radio" name="t" id="a" checked><label for="a">Details</label>
      <input type="radio" name="t" id="b"><label for="b">Reviews</label>
      <p class="a">Hand-made, 200 g.</p><p class="b">Rated by 12 people.</p>`,
    'web-frontend/Carousel': `<style>div{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory}
      i{flex:0 0 70%;height:80px;border-radius:8px;background:var(--a);scroll-snap-align:start;opacity:.8}</style>
      <div tabindex="0" aria-label="Scroll sideways">${dots(4)}</div>`,
    'web-frontend/Breadcrumbs': '<span>Home › Shoes › Running</span>',
    'web-frontend/Badge': `<style>b{background:var(--a);color:#fff;border-radius:99px;padding:1px 8px;font-size:13px}</style>
      Messages <b>3</b>`,
    'web-frontend/Combobox': `<input list="c" aria-label="Country" placeholder="Type a country">
      <datalist id="c"><option>India<option>Indonesia<option>Ireland<option>Italy<option>Japan</datalist>`,
    'web-frontend/Skeleton screen': `<style>i{display:block;height:14px;margin:8px 0;border-radius:4px;background:#8885;
      animation:p 1.2s infinite alternate}i:last-child{width:60%}@keyframes p{to{opacity:.4}}</style>${dots(3)}`,
    'web-frontend/Flexbox': `<style>div{display:flex;gap:8px;justify-content:space-between}
      i{width:34px;height:34px;background:var(--a);border-radius:6px}</style><div>${dots(3)}</div>`,
    'web-frontend/CSS Grid': `<style>div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      i{height:30px;background:var(--a);border-radius:6px}</style><div>${dots(6)}</div>`,
    'web-frontend/Hamburger menu': `<style>nav{display:none;margin-top:8px;${box}}.on nav{display:grid;gap:8px}</style>
      <div><button data-toggle aria-label="Menu">☰</button><nav><span>Home</span><span>Shop</span><span>Contact</span></nav></div>`,
    'web-frontend/Popover': `<style>div{position:relative;min-height:125px}p{display:none;position:absolute;top:48px;left:0;margin:0;
      background:#fff;color:#222;border:1px solid #888;border-radius:8px;padding:10px 14px;box-shadow:0 6px 16px #0004}.on p{display:grid;gap:4px}</style>
      <div><button data-toggle>Filter</button><p><label><input type="checkbox" style="min-height:0"> In stock</label>
      <label><input type="checkbox" style="min-height:0"> On sale</label></p></div>`,
    'web-frontend/Sticky positioning': `<style>div{height:120px;overflow-y:auto;border:1px solid #888;border-radius:8px}
      b{position:sticky;top:0;display:block;background:var(--a);color:#fff;padding:6px 12px}p{margin:0;padding:8px 12px}</style>
      <div tabindex="0" aria-label="Scroll down"><b>I stay on top</b><p>Scroll me</p><p>Apples</p><p>Bread</p><p>Cheese</p><p>Dates</p><p>Eggs</p></div>`,
    'web-frontend/Breakpoint': `<style>section{container-type:inline-size;margin-top:10px;max-width:260px}.on section{max-width:120px}
      p{display:grid;gap:8px;margin:0}i{height:26px;background:var(--a);border-radius:6px}
      @container (min-width:180px){p{grid-template-columns:repeat(3,1fr)}}</style>
      <div><button data-toggle>Change width</button><section><p>${dots(3)}</p></section></div>`,
    'web-frontend/Overflow': `<style>p{width:130px;margin:0 0 12px;white-space:nowrap;border:2px solid var(--a);border-radius:6px;padding:4px 8px}</style>
      <p>This text is too long</p><p style="white-space:normal">This text wraps to fit</p>`,
    'web-frontend/Z-index': `<style>div{position:relative;height:135px}p{position:absolute;margin:0;width:110px;height:56px;padding:8px;border-radius:8px;box-sizing:border-box}
      .r{top:50px;left:0;background:var(--a);color:#fff;z-index:1}.w{top:76px;left:70px;background:#ffe14d;color:#222;z-index:2;text-align:right}
      .on .r{z-index:3}</style><div><button data-toggle>Swap order</button><p class="r">Red</p><p class="w">Yellow</p></div>`,
    'web-frontend/Layout shift': `<style>i{display:block;height:0;border-radius:8px;background:var(--a)}.on i{height:60px;margin-top:10px}
      p{margin:10px 0 0}div{min-height:150px}</style>
      <div><button data-flash>Load the image</button><i></i><p>This line jumps when the image arrives late.</p></div>`,
    'web-frontend/Form validation': `<style>label{display:block;margin-bottom:4px}p{visibility:hidden;margin:6px 0 0}
      input:user-invalid{outline:2px solid var(--a)}input:user-invalid+p{visibility:visible}</style>
      <label for="e">Email</label><input id="e" type="email" placeholder="Type “sam”, then leave" aria-describedby="m">
      <p id="m">Add the part after your name, like @mail.com</p>`,
    'web-frontend/Dark mode': `<style>div{padding:14px;border-radius:10px;border:1px solid #888;background:#fff;color:#222}
      .on{background:#17181c;color:#eee}p{margin:0 0 10px}</style><div><p>Same page, other colors.</p><button data-toggle>Switch theme</button></div>`,
    'design-ui-ux/Bento grid': `<style>div{display:grid;grid-template-columns:2fr 1fr 1fr;grid-auto-rows:38px;gap:8px}
      i{background:var(--a);border-radius:10px;opacity:.8}i:first-child{grid-row:span 2}i:last-child{grid-column:span 2}</style>
      <div>${dots(4)}</div>`,
    'design-ui-ux/Glassmorphism': `<style>div{padding:22px;border-radius:10px;background:linear-gradient(120deg,var(--a),#f7b84b,#3aa0c9)}
      p{margin:0;padding:14px;border-radius:10px;background:#ffffff40;backdrop-filter:blur(8px);border:1px solid #fff8;color:#111}</style>
      <div><p>Frosted panel</p></div>`,
    'design-ui-ux/Brutalism': `<style>p{margin:0 8px 8px 0;padding:14px;background:#ffe14d;color:#000;border:3px solid #000;box-shadow:6px 6px 0 #000;font-weight:700}</style>
      <p>Loud on purpose</p>`,
    'design-ui-ux/Contrast ratio': `<style>p{margin:0;padding:8px 12px;background:#fff}</style>
      <p style="color:#c4c4c4">1.7:1, hard to read</p><p style="color:#333">12.6:1, easy to read</p>`,
    'design-ui-ux/Line height': `<style>p{margin:0 0 12px;max-width:30ch}</style>
      <p style="line-height:1">Tight lines are tiring to read when text runs on.</p>
      <p style="line-height:1.6">Open lines are easier to follow when text runs on.</p>`,
    'design-ui-ux/Tracking': `<p style="margin:0">Normal</p><p style="margin:0;letter-spacing:.2em">Spread out</p>`,
    'design-ui-ux/Elevation': `<style>p{display:inline-block;margin:6px 14px 14px 0;padding:14px;border-radius:8px;background:#fff;color:#222}</style>
      <p style="border:1px solid #ccc">Flat</p><p style="box-shadow:0 8px 20px #0006">Raised</p>`,
    'design-ui-ux/Visual hierarchy': `<style>p{margin:0}</style><p style="font-size:30px;font-weight:800;line-height:1.2">Read first</p>
      <p style="font-size:18px;font-weight:600">Read second</p><p style="font-size:13px">Read last</p>`,
    'design-ui-ux/White space': `<style>div{display:flex;gap:12px;align-items:start}p{flex:1;margin:0;border:1px solid #888;border-radius:8px}b{display:block}</style>
      <div><p style="padding:2px;line-height:1.05"><b>Crowded</b>Tea<br>Coffee<br>Juice</p>
      <p style="padding:18px;line-height:1.7"><b>Roomy</b>Tea<br>Coffee<br>Juice</p></div>`,
    'design-ui-ux/Type scale': `<style>p{margin:0;line-height:1.3}</style>${[14, 16, 20, 28, 40]
      .map((n) => `<p style="font-size:${n}px">Size ${n}</p>`)
      .join('')}`,
    'design-ui-ux/Kerning': `<style>p{margin:0;font:700 34px/1.2 Arial,sans-serif;font-kerning:none}s{text-decoration:none;letter-spacing:-.09em}small{font-size:14px}</style>
      <small>Gaps look uneven</small><p>AVATAR</p><small>Each pair adjusted</small><p><s>AVAT</s>AR</p>`,
    'design-ui-ux/Accent color': `<style>span{display:inline-block;margin:0 6px 6px 0;padding:8px 14px;border-radius:6px;background:#8883}
      </style><span>Back</span><span>Save draft</span><span style="background:var(--a);color:#fff">Publish</span>`,
    'design-ui-ux/Saturation': `<style>div{display:flex;gap:8px;text-align:center}p{flex:1;margin:0;font-size:14px}i{display:block;height:48px;border-radius:8px;margin-bottom:4px}</style>
      <div>${[0, 35, 70, 100].map((n) => `<p><i style="background:hsl(350 ${n}% 45%)"></i>${n}%</p>`).join('')}</div>`,
    'design-ui-ux/Alignment': `<style>i{display:block;height:14px;margin:8px 0;border-radius:4px;background:var(--a);transition:.3s}
      i:nth-of-type(1){width:50%;margin-left:14px}i:nth-of-type(2){width:70%;margin-left:3px}i:nth-of-type(3){width:40%;margin-left:26px}
      .on i{margin-left:0}</style><div><button data-toggle>Line them up</button>${dots(3)}</div>`,
    'design-ui-ux/Corner radius': `<style>div{display:flex;gap:10px}p{flex:0 0 62px;height:62px;margin:0;display:grid;place-items:center;background:var(--a);color:#fff}</style>
      <div><p>0</p><p style="border-radius:12px">12px</p><p style="border-radius:50%">50%</p></div>`,
    'design-ui-ux/Negative space': `<style>svg{display:block;width:150px;border-radius:8px}</style>
      <svg viewBox="0 0 150 100" role="img" aria-label="Two faces whose gap forms a vase"><path fill="#fff" d="M0 0h150v100H0z"/>
      <path fill="#c4122f" d="M0 0h44c0 14 6 20 6 28 0 7 12 14 14 20 0 3-6 3-6 6s4 4 3 7-4 3-3 6 2 9-6 11-12 8-14 22H0z"/>
      <path fill="#c4122f" transform="matrix(-1 0 0 1 150 0)" d="M0 0h44c0 14 6 20 6 28 0 7 12 14 14 20 0 3-6 3-6 6s4 4 3 7-4 3-3 6 2 9-6 11-12 8-14 22H0z"/></svg>
      <p style="margin:6px 0 0">Two faces, or one vase?</p>`,
    'design-ui-ux/Skeuomorphism': `<style>i{display:block;position:relative;width:84px;height:84px;border-radius:50%;margin:4px 0 12px;
      background:conic-gradient(#ddd,#888,#eee,#777,#ddd);border:5px solid #333;box-shadow:0 8px 14px #0007,inset 0 2px 4px #fff;transform:rotate(-40deg);transition:.4s}
      i:after{content:"";position:absolute;left:39px;top:6px;width:6px;height:24px;border-radius:3px;background:var(--a)}.on i{transform:rotate(60deg)}</style>
      <div><i></i><button data-toggle>Turn the knob</button></div>`,
    'design-ui-ux/Affordance': `<style>button{margin-right:12px}.n{border:0;background:none;color:inherit;padding:0;cursor:default}
      .y{border:0;background:var(--a);color:#fff;box-shadow:0 3px 0 #7d0a1d}.y:active{transform:translateY(3px);box-shadow:none}</style>
      <button class="n">Send</button><button class="y">Send</button><p style="margin:10px 0 0">Both are buttons. Only one looks like it.</p>`,
    '3d-motion-graphics/Easing': move(
      '<i></i><br><i class="e"></i>',
      'animation:m 1.8s linear infinite alternate',
      '.e{animation-timing-function:cubic-bezier(.2,.8,.2,1)}@keyframes m{to{transform:translateX(180px)}}',
    ),
    '3d-motion-graphics/Spring animation': move(
      '<i></i>',
      'animation:m 1.6s infinite',
      '@keyframes m{0%{transform:scale(.3)}35%{transform:scale(1.25)}55%{transform:scale(.92)}75%,100%{transform:none}}',
    ),
    '3d-motion-graphics/Stagger': move(
      `<div>${dots(4)}</div>`,
      'animation:m 2s infinite backwards',
      `div{display:flex;gap:8px}i:nth-child(2){animation-delay:.12s}i:nth-child(3){animation-delay:.24s}
       i:nth-child(4){animation-delay:.36s}@keyframes m{0%{opacity:0;transform:translateY(16px)}25%,100%{opacity:1;transform:none}}`,
    ),
    '3d-motion-graphics/Squash and stretch': move(
      '<i></i>',
      'border-radius:50%;margin-top:60px;animation:m .7s infinite alternate cubic-bezier(.3,0,.7,.4)',
      '@keyframes m{0%{transform:translateY(-55px) scale(.9,1.12)}80%{transform:none}100%{transform:scale(1.25,.75) translateY(6px)}}',
    ),
    'video-audio-photo/Aspect ratio': `<style>i{display:inline-grid;place-items:center;height:90px;margin-right:10px;border:2px solid var(--a);border-radius:6px;font-style:normal}</style>
      <i style="aspect-ratio:16/9">16:9</i><i style="aspect-ratio:1">1:1</i><i style="aspect-ratio:9/16">9:16</i>`,
    'video-audio-photo/Rule of thirds': `<style>div{position:relative;width:180px;height:110px;border-radius:6px;
      background:linear-gradient(90deg,#0000 33%,#8889 33% 34%,#0000 34% 66%,#8889 66% 67%,#0000 67%),linear-gradient(#0000 33%,#8889 33% 34%,#0000 34% 66%,#8889 66% 67%,#0000 67%),#8882}
      i{position:absolute;left:66.5%;top:33.5%;width:26px;height:26px;margin:-13px;border-radius:50%;background:var(--a)}</style><div><i></i></div>`,
  };
})();

// Start a shadow root that handles the buttons of whichever demo it holds.
function openRoot(host) {
  const root = host.attachShadow({ mode: 'open' });
  root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const dialog = root.querySelector('dialog');
    if ('open' in button.dataset) dialog.showModal();
    if ('close' in button.dataset) dialog.close();
    if ('toggle' in button.dataset) button.parentElement.classList.toggle('on');
    if ('flash' in button.dataset) {
      button.parentElement.classList.add('on');
      setTimeout(() => button.parentElement.classList.remove('on'), 1600);
    }
  });
  return root;
}

// Fill an element with the demo for a term. Returns false if the term has none.
window.showDemo = (host, term) => {
  const html = window.DEMOS[`${term.field}/${term.term}`];
  if (!html) return false;
  const root = host.shadowRoot || openRoot(host);
  root.innerHTML = `<style>
    :host{display:block;color:inherit;font:16px/1.45 system-ui,sans-serif}
    button,input{font:inherit;min-height:40px;padding:0 14px;border-radius:6px;border:1px solid #888;background:#fff;color:#222}
    input{max-width:100%;box-sizing:border-box}button{cursor:pointer}dialog{border:0;border-radius:10px;padding:20px;color:#222;background:#fff}
    summary{cursor:pointer;padding:6px 0}details p{margin:4px 0 8px}
    @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
    </style><section style="--a:#c4122f">${html}</section>`;
  return true;
};

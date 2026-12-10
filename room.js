'use strict';

/* Whose GitHub to raid for projects (topic: "room"). */
const USERNAME = 'Nedesblade';

/* Guestbook backend (Supabase). The key is the public one · row level
   security is what actually protects the table. */
const GUESTBOOK = {
  url: 'https://abnkenlfuoyyqswchiht.supabase.co',
  key: 'sb_publishable_uETWJu-eaUKVQxYnGBwkJg_1MfV_r7-',
};

const listEl = document.getElementById('project-list');
const statusEl = document.getElementById('status');
const params = new URLSearchParams(location.search);

const titleCase = s => s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
const isNew = iso => iso && (Date.now() - new Date(iso).getTime()) < 14 * 86400e3;

function timeAgo(iso) {
  if (!iso) return 'an example project';
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const steps = [[31536000, 'year'], [2592000, 'month'], [604800, 'week'], [86400, 'day'], [3600, 'hour'], [60, 'minute']];
  for (const [len, word] of steps) {
    const n = Math.floor(s / len);
    if (n >= 1) return `updated ${n} ${word}${n > 1 ? 's' : ''} ago`;
  }
  return 'updated just now';
}

function ib(x, y, w, d, h, top, left, right, sw = 1.4) {
  const P = (px, py) => `${px.toFixed(1)},${py.toFixed(1)}`;
  const A = [x, y], B = [x + w * 10, y + w * 5], C = [x + w * 10 - d * 10, y + w * 5 + d * 5], D = [x - d * 10, y + d * 5];
  const s = `stroke="#4a3527" stroke-width="${sw}" stroke-linejoin="round"`;
  return `<polygon points="${P(...D)} ${P(...C)} ${P(C[0], C[1] + h)} ${P(D[0], D[1] + h)}" fill="${left}" ${s}/>` +
         `<polygon points="${P(...B)} ${P(...C)} ${P(C[0], C[1] + h)} ${P(B[0], B[1] + h)}" fill="${right}" ${s}/>` +
         `<polygon points="${P(...A)} ${P(...B)} ${P(...C)} ${P(...D)}" fill="${top}" ${s}/>`;
}
/* a little cube-cluster plant in a terracotta pot */
function plantCubes(x, y, s = 1) {
  return ib(x, y + 14 * s, 1.4 * s, 1.4 * s, 9 * s, '#d8905e', '#b05c42', '#96482f') +
         ib(x - 4 * s, y + 2 * s, 1.5 * s, 1.5 * s, 9 * s, '#8fae72', '#6f8f55', '#587343') +
         ib(x + 7 * s, y, 1.6 * s, 1.6 * s, 10 * s, '#9fbe80', '#7fa063', '#65824d') +
         ib(x + 1 * s, y - 6 * s, 1.5 * s, 1.5 * s, 9 * s, '#aece8e', '#8fae72', '#71905b');
}
const WOOD = ['#c08a48', '#9d6b32', '#7f5426'];
const DWOOD = ['#a06e36', '#7f5426', '#66421e'];
const BLUE = ['#b3cfe0', '#8fb0c8', '#7092ab'];

const ART = {
  mirror: { wall: 'left', vb: '0 0 110 110', inner: `
    <circle cx="55" cy="55" r="48" fill="#c08a48" stroke="#4a3527" stroke-width="3"/>
    <circle cx="55" cy="55" r="38" fill="#b8d0d4" stroke="#4a3527" stroke-width="2"/>
    <path d="M34 66 L64 30 M44 76 L74 40" stroke="#e6f2f2" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
  ` },
  prints: { wall: 'left', vb: '0 0 150 140', inner: `
    <rect x="8" y="8" width="80" height="96" fill="#c08a48" stroke="#4a3527" stroke-width="3"/>
    <rect x="17" y="17" width="62" height="78" fill="#e8b271" stroke="#4a3527" stroke-width="1.8"/>
    <circle cx="48" cy="44" r="12" fill="#f2d38a" stroke="#4a3527" stroke-width="1.4"/>
    <path d="M17 72 q16 -14 32 -3 q17 11 30 -6 v32 h-62 Z" fill="#a06e5a" stroke="#4a3527" stroke-width="1.4"/>
    <rect x="100" y="28" width="42" height="56" fill="#c08a48" stroke="#4a3527" stroke-width="2.6"/>
    <rect x="107" y="35" width="28" height="42" fill="#6fa08c" stroke="#4a3527" stroke-width="1.5"/>
    <path d="M107 64 l9 -12 l7 8 l5 -7 l7 11 v13 h-28 Z" fill="#4d7a68" stroke="#4a3527" stroke-width="1.3"/>
  ` },
  shelves: { wall: 'right', vb: '0 0 140 210', inner: `
    <rect x="4" y="4" width="132" height="202" fill="#9d6b32" stroke="#4a3527" stroke-width="4"/>
    <rect x="14" y="14" width="112" height="182" fill="#7f5426" stroke="#4a3527" stroke-width="2"/>
    <rect x="14" y="70" width="112" height="8" fill="#c08a48" stroke="#4a3527" stroke-width="1.8"/>
    <rect x="14" y="132" width="112" height="8" fill="#c08a48" stroke="#4a3527" stroke-width="1.8"/>
    <g stroke="#4a3527" stroke-width="1.6">
      <rect x="20" y="30" width="12" height="40" fill="#c96a55"/>
      <rect x="33" y="36" width="10" height="34" fill="#6fa08c"/>
      <rect x="44" y="26" width="13" height="44" fill="#f2d38a"/>
      <rect x="58" y="34" width="10" height="36" fill="#d98a80"/>
      <rect id="leanbook" x="70" y="30" width="12" height="40" fill="#8a5a6e" transform="rotate(7 76 70)"/>
      <ellipse cx="103" cy="58" rx="13" ry="11" fill="#8fae72"/>
      <rect x="94" y="60" width="18" height="10" fill="#d8905e"/>
      <rect x="20" y="92" width="13" height="40" fill="#7092ab"/>
      <rect x="35" y="98" width="10" height="34" fill="#e8b271"/>
      <rect x="46" y="88" width="12" height="44" fill="#587343"/>
      <rect x="62" y="104" width="26" height="28" fill="#eadfc8"/>
      <line x1="62" y1="118" x2="88" y2="118"/>
      <rect x="94" y="96" width="22" height="36" fill="#c96a55"/>
      <rect x="99" y="104" width="12" height="6" fill="#f2d38a"/>
      <rect x="22" y="150" width="30" height="30" fill="#b8874f"/>
      <rect x="58" y="156" width="14" height="24" fill="#6fa08c"/>
      <rect x="74" y="150" width="12" height="30" fill="#d98a80"/>
      <ellipse cx="104" cy="172" rx="12" ry="9" fill="#9fbe80"/>
    </g>
  ` },
  fireplace: { vb: '0 0 170 150', inner: `
    ${ib(88, 24, 6.8, 5.8, 8, '#d8a672', '#b8874f', '#9d6b32')}
    ${plantCubes(96, 2, 0.9)}
    ${ib(86, 32, 6, 5, 56, '#d0806a', '#b05c48', '#96483a')}
    <polygon points="46,76 78,92 78,132 46,116" fill="#2c1f16" stroke="#4a3527" stroke-width="2"/>
    <g class="flame"><path d="M62 122 C52 112 55 100 62 93 C63 102 68 103 69 97 C75 105 72 116 62 122 Z" fill="#ff9d54"/></g>
    <g class="flame f2"><path d="M55 124 C50 118 51 110 56 106 C57 112 60 113 60 109 C64 114 61 121 55 124 Z" fill="#ffc072"/></g>
    <g class="flame f3"><path d="M70 121 C66 117 66 110 70 106 C70 111 73 112 74 109 C76 114 74 118 70 121 Z" fill="#ffe09a"/></g>
    <g stroke="#8a3a30" stroke-width="1" opacity="0.7">
      <line x1="30" y1="52" x2="86" y2="80"/><line x1="30" y1="68" x2="86" y2="96"/>
      <line x1="30" y1="84" x2="86" y2="112"/><line x1="86" y1="66" x2="146" y2="36"/>
      <line x1="86" y1="82" x2="146" y2="52"/><line x1="86" y1="98" x2="146" y2="68"/>
    </g>
  ` },
  sideboard: { vb: '0 0 150 125', inner: `
    ${ib(58, 20, 1.8, 1.4, 6, '#c96a55', '#a84f3f', '#8a3f33')}
    ${ib(62, 14, 1.6, 1.2, 6, '#6fa08c', '#578472', '#456a5b')}
    ${ib(76, 26, 6, 4.6, 36, '#d8a672', '#b8874f', '#9d6b32')}
    <g stroke="#7f5426" stroke-width="1.6">
      <line x1="32" y1="62" x2="76" y2="84"/>
      <line x1="32" y1="74" x2="76" y2="96"/>
    </g>
    <circle cx="52" cy="66" r="2.6" fill="#f2d38a" stroke="#4a3527" stroke-width="1.2"/>
    <circle cx="52" cy="78" r="2.6" fill="#f2d38a" stroke="#4a3527" stroke-width="1.2"/>
    <line x1="94" y1="70" x2="128" y2="53" stroke="#f2d38a" stroke-width="3" stroke-linecap="round"/>
  ` },
  couch: { vb: '0 0 180 170', inner: `
    ${ib(90, 42, 7, 1.5, 44, '#8fb0c8', '#7092ab', '#5a7a93')}
    ${ib(90, 42, 1.5, 6, 44, '#9cbcd4', '#7d9db6', '#638099')}
    ${ib(90, 74, 7, 6, 26, '#c08a48', '#9d6b32', '#7f5426')}
    ${ib(91, 68, 5.6, 4.8, 11, '#c2d8e8', '#a3c2d8', '#8aabc4')}
    <g stroke="#4a3527" stroke-width="1.6">
      <rect x="84" y="84" width="8" height="12" rx="2" fill="#5a4a6e"/>
      <rect x="98" y="84" width="8" height="12" rx="2" fill="#5a4a6e"/>
      <rect x="82" y="93" width="11" height="6" rx="2" fill="#6b4a2e"/>
      <rect x="97" y="93" width="11" height="6" rx="2" fill="#6b4a2e"/>
      <rect x="80" y="62" width="30" height="25" rx="4" fill="#c9584a"/>
      <rect x="80" y="68" width="30" height="4" fill="#eadfc8" stroke="none"/>
      <rect x="80" y="77" width="30" height="4" fill="#eadfc8" stroke="none"/>
      <rect x="84" y="42" width="22" height="20" rx="4" fill="#e8c49a"/>
      <path d="M84 48 q0 -8 11 -8 q11 0 11 8 l0 -1 q-4 -4 -8 -1 q-7 -3 -14 1 Z" fill="#57402a" stroke="none"/>
      <rect x="83" y="40" width="24" height="7" rx="3" fill="#57402a" stroke="none"/>
    </g>
    <circle cx="90.5" cy="52" r="1.7" fill="#3a2c22"/><circle cx="99.5" cy="52" r="1.7" fill="#3a2c22"/>
    <path d="M92 57 q3 2.4 6 0" fill="none" stroke="#3a2c22" stroke-width="1.4" stroke-linecap="round"/>
  ` },
  tv: { vb: '0 0 180 155', inner: `
    ${ib(88, 62, 8, 5, 28, '#d8a672', '#b8874f', '#9d6b32')}
    <g stroke="#7f5426" stroke-width="1.4"><line x1="38" y1="94" x2="88" y2="119"/><line x1="63" y1="81" x2="63" y2="106"/></g>
    ${ib(94, 20, 5.4, 3.6, 36, '#6b625a', '#544d46', '#423c37')}
    <polygon points="60,49 94,66 94,98 60,81" fill="#5cc2d8" stroke="#4a3527" stroke-width="2"/>
    <polygon points="64,55 90,68 90,80 64,67" fill="#a3e8f2" opacity="0.5" class="static-shimmer"/>
    <circle cx="77" cy="76" r="4" fill="#2e6f8f" opacity="0.8"/>
    <line x1="112" y1="18" x2="126" y2="2" stroke="#4a3527" stroke-width="2" stroke-linecap="round"/>
    <line x1="112" y1="18" x2="100" y2="4" stroke="#4a3527" stroke-width="2" stroke-linecap="round"/>
  ` },
  desk: { vb: '0 0 170 150', inner: `
    ${ib(84, 30, 4.4, 3, 26, '#6b625a', '#544d46', '#423c37')}
    ${ib(84, 56, 7.5, 5.5, 10, '#d8a672', '#b8874f', '#9d6b32')}
    ${ib(88, 92, 1.1, 1.1, 26, '#9d6b32', '#7f5426', '#66421e')}
    ${ib(146, 62, 1.1, 1.1, 26, '#9d6b32', '#7f5426', '#66421e')}
    ${ib(36, 68, 1.1, 1.1, 26, '#9d6b32', '#7f5426', '#66421e')}
    <polygon points="54,45 84,60 84,80 54,65" fill="#1d2620" stroke="#4a3527" stroke-width="1.6"/>
    <polygon points="58,51 76,60 76,64 58,55" fill="#9dc98a"/>
    <polygon points="58,58 68,63 68,66 58,61" fill="#9dc98a" opacity="0.7"/>
    <polygon class="cursorblink" points="70,64 74,66 74,69 70,67" fill="#9dc98a"/>
    ${ib(116, 54, 1.7, 1.5, 7, '#f2d38a', '#dab86a', '#c2a052')}
  ` },
  rug: { vb: '0 0 190 115', inner: `
    <polygon points="95,18 178,60 95,102 12,60" fill="#8fb0c8" stroke="#4a3527" stroke-width="2.6"/>
    <polygon points="95,30 154,60 95,90 36,60" fill="#b3cfe0" stroke="#7092ab" stroke-width="2"/>
    <polygon points="95,44 126,60 95,76 64,60" fill="#c2d8e8" stroke="#7092ab" stroke-width="1.6"/>
    <g stroke="#638099" stroke-width="1.6"><line x1="20" y1="56" x2="12" y2="52"/><line x1="16" y1="62" x2="7" y2="62"/><line x1="170" y1="56" x2="178" y2="52"/><line x1="174" y1="62" x2="183" y2="62"/></g>
  ` },
  suitcase: { vb: '0 0 115 105', inner: `
    <ellipse cx="55" cy="92" rx="34" ry="6" fill="#000" opacity="0.25"/>
    ${ib(56, 26, 4.6, 2.8, 34, '#b8764a', '#96562f', '#7a4525')}
    <polygon points="40,44 56,52 56,86 40,78" fill="none" stroke="#66421e" stroke-width="2.4"/>
    <polygon points="70,52 88,43 88,77 70,86" fill="none" stroke="#66421e" stroke-width="0"/>
    <line x1="28" y1="46" x2="102" y2="46" stroke="#66421e" stroke-width="0"/>
    <path d="M52 24 v-5 a4 4 0 0 1 4 -4 h6 a4 4 0 0 1 4 4 v3" fill="none" stroke="#e8b271" stroke-width="3.2" stroke-linecap="round"/>
    <g transform="rotate(-6 46 66)">
      <circle cx="46" cy="66" r="8" fill="#eadfc8" stroke="#c9584a" stroke-width="1.6"/>
      <text x="46" y="68.4" text-anchor="middle" font-size="4.4" font-weight="bold" font-family="Spline Sans Mono, monospace" fill="#c9584a">ITALIA</text>
    </g>
    <rect x="74" y="52" width="12" height="8" fill="#9db7a5" stroke="#eadfc8" stroke-width="1.2" stroke-dasharray="1.4 1" transform="rotate(14 80 56)"/>
  ` },
};

function openInventory() {
  const inv = document.getElementById('inventory');
  if (inv && !inv.open) inv.showModal();
}

const examine = document.createElement('div');
examine.className = 'examine';
examine.hidden = true;
examine.setAttribute('role', 'dialog');
examine.setAttribute('aria-modal', 'true');
examine.setAttribute('aria-label', 'Look at a project');
examine.innerHTML = `
  <div class="backdrop"></div>
  <div class="exam-box">
    <div class="held" aria-hidden="true"></div>
    <div class="exam-paper">
      <div class="exam-text">
        <span class="lead"></span>
        <span class="blurb"></span>
        <span class="meta"></span>
      </div>
      <div class="exam-actions"></div>
    </div>
  </div>`;
document.body.appendChild(examine);
const blackout = document.createElement('div');
blackout.className = 'blackout';
blackout.setAttribute('aria-hidden', 'true');
document.body.appendChild(blackout);
const held = examine.querySelector('.held');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
let heldFrom = null;  /* the spot to fly back to and refocus */
let settleTimer = null;

function pickUp(p, spot, room, opts = {}) {
  /* hold the drawn object itself · or, when the thing was found inside
     a piece of furniture, the smaller thing it turned out to be */
  if (!examine.hidden) return;
  if (!opts.fromInterior) interiorReturn = null;
  const art = opts.art || ART[spot.art || spot.id];
  if (!art) return;
  held.innerHTML = '';
  held.classList.add('art');
  const W = Math.min(window.innerWidth * 0.72, window.innerHeight * 0.37, 290);
  const vb = art.vb.split(/\s+/);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', art.vb);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = art.inner;
  svg.style.width = '100%';
  svg.style.height = '100%';
  held.style.width = W + 'px';
  held.style.height = (W * vb[3] / vb[2]) + 'px';
  held.style.backgroundImage = 'none';
  held.appendChild(svg);

  const lead = examine.querySelector('.lead');
  lead.textContent = opts.lead || 'You pick up ';
  const nm = document.createElement('strong');
  nm.textContent = p.name;
  lead.append(nm, '.');
  if (isNew(p.pushed)) {
    const chip = document.createElement('span');
    chip.className = 'newchip'; chip.textContent = 'new';
    lead.append(' ', chip);
  }
  examine.querySelector('.blurb').textContent = p.blurb;
  const bits = [];
  if (p.pushed) bits.push(timeAgo(p.pushed));
  if (!p.url && p.priv) bits.push('Private project');
  examine.querySelector('.meta').textContent = bits.join(' · ');

  const actions = examine.querySelector('.exam-actions');
  actions.innerHTML = '';
  if (p.url) {
    const go = document.createElement('a');
    go.className = 'enter';
    go.href = p.url;
    go.textContent = 'Open project ↗';
    /* leaving a room turns the lights out behind you */
    go.addEventListener('click', e => {
      if (reducedMotion || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      document.querySelector('.blackout').classList.add('on');
      setTimeout(() => { location.href = go.href; }, 400);
    });
    actions.append(go);
  }
  const back = document.createElement('button');
  back.className = 'putback';
  back.type = 'button';
  back.textContent = 'put it back';
  back.addEventListener('click', putBack);
  actions.append(back);

  heldFrom = document.getElementById(`spot-${spot.id}`);
  examine.hidden = false;
  examine.classList.remove('settled');
  clearTimeout(settleTimer);

  /* lift it out of the scene (skipped for reduced motion) */
  if (!REDUCED.matches && (opts.fromRect || heldFrom)) {
    const to = held.getBoundingClientRect();
    const from = opts.fromRect || heldFrom.getBoundingClientRect();
    const dx = (from.left + from.width / 2) - (to.left + to.width / 2);
    const dy = (from.top + from.height / 2) - (to.top + to.height / 2);
    held.style.transition = 'none';
    held.style.transform = `translate(${dx}px, ${dy}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    held.style.opacity = '0.4';
    requestAnimationFrame(() => {
      held.style.transition = 'transform 0.38s cubic-bezier(0.2, 0.8, 0.3, 1), opacity 0.38s';
      held.style.transform = 'translate(0, 0)';
      held.style.opacity = '1';
    });
    settleTimer = setTimeout(() => {
      held.style.transition = '';
      held.style.transform = '';
      examine.classList.add('settled');
    }, 400);
  } else {
    held.style.transform = '';
    held.style.opacity = '1';
    examine.classList.add('settled');
  }
  examine.querySelector('.putback').focus({ preventScroll: true });
}

function putBack() {
  if (examine.hidden || examine.dataset.closing) return;
  examine.dataset.closing = 'true';
  clearTimeout(settleTimer);
  examine.classList.remove('settled');
  const done = () => {
    examine.hidden = true;
    delete examine.dataset.closing;
    held.style.transition = '';
    held.style.transform = '';
    held.style.opacity = '';
    /* a thing found inside furniture goes back into the open furniture */
    if (interiorReturn) {
      const r = interiorReturn;
      interiorReturn = null;
      openInterior(r.spot, r.p, r.room, true);
    } else if (heldFrom) heldFrom.focus({ preventScroll: true });
  };
  if (!REDUCED.matches && heldFrom) {
    const to = held.getBoundingClientRect();
    const from = heldFrom.getBoundingClientRect();
    const dx = (from.left + from.width / 2) - (to.left + to.width / 2);
    const dy = (from.top + from.height / 2) - (to.top + to.height / 2);
    held.style.transition = 'transform 0.3s ease-in, opacity 0.3s';
    held.style.transform = `translate(${dx}px, ${dy}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    held.style.opacity = '0.3';
    setTimeout(done, 300);
  } else {
    done();
  }
}

examine.querySelector('.backdrop').addEventListener('click', putBack);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!examine.hidden) putBack();
  else closeInterior();
});

/* ---- things within things --------------------------------------------
   Some furniture opens. Click the sideboard and instead of lifting the
   whole thing, the view leans in: doors wide, drawers slid out, and
   every item inside is its own small thing to touch. A project that
   lives in a piece of furniture is FOUND inside it, not printed on it. */
const INTERIORS = {
  sideboard: {
    open: 'You open the sideboard.',
    vb: '0 0 320 250',
    inner: `
      <rect x="30" y="14" width="260" height="206" rx="10" fill="#b8874f" stroke="#4a3527" stroke-width="4"/>
      <rect x="22" y="8" width="276" height="14" rx="6" fill="#d8a672" stroke="#4a3527" stroke-width="3"/>
      <rect x="46" y="34" width="228" height="44" rx="4" fill="#5e4224" stroke="#4a3527" stroke-width="2.4"/>
      <g opacity="0.85">
        <ellipse cx="92" cy="70" rx="24" ry="5" fill="#7a5a34"/>
        <ellipse cx="92" cy="64" rx="24" ry="5" fill="#8a6a40" stroke="#4a3527" stroke-width="1.6"/>
        <ellipse cx="92" cy="58" rx="24" ry="5" fill="#9a7a4c" stroke="#4a3527" stroke-width="1.6"/>
        <rect x="156" y="52" width="42" height="20" rx="3" fill="#8a6a40" stroke="#4a3527" stroke-width="1.6"/>
        <path d="M156 62 h42" stroke="#4a3527" stroke-width="1.2" opacity="0.6"/>
        <rect x="222" y="46" width="13" height="28" rx="3" fill="#6f8a68" stroke="#4a3527" stroke-width="1.6"/>
        <rect x="226" y="40" width="5" height="8" fill="#6f8a68" stroke="#4a3527" stroke-width="1.4"/>
        <rect x="242" y="50" width="12" height="24" rx="3" fill="#9a6a4c" stroke="#4a3527" stroke-width="1.6"/>
        <rect x="245.5" y="44" width="5" height="8" fill="#9a6a4c" stroke="#4a3527" stroke-width="1.4"/>
      </g>
      <rect x="52" y="88" width="216" height="66" rx="6" fill="#9d6b32" stroke="#4a3527" stroke-width="3"/>
      <rect x="58" y="94" width="204" height="54" rx="4" fill="#c9a06a" stroke="#4a3527" stroke-width="2"/>
      <circle cx="160" cy="146" r="4" fill="#f2d38a" stroke="#4a3527" stroke-width="1.6"/>
      <g>
        <rect x="72" y="100" width="66" height="42" rx="3" fill="#eadfc8" stroke="#4a3527" stroke-width="2.4"/>
        <rect x="72" y="100" width="10" height="42" fill="#c9584a" stroke="#4a3527" stroke-width="2"/>
        <text x="108" y="125" text-anchor="middle" font-size="11" font-family="Spline Sans Mono, monospace" fill="#6d5b47">recipes</text>
      </g>
      <g stroke="#4a3527" stroke-width="2" fill="none">
        <line x1="168" y1="138" x2="168" y2="116"/>
        <ellipse cx="168" cy="106" rx="9" ry="12" />
        <ellipse cx="168" cy="106" rx="4.5" ry="12"/>
      </g>
      <g>
        <rect x="210" y="104" width="30" height="36" rx="6" fill="#e8b25e" stroke="#4a3527" stroke-width="2.4"/>
        <rect x="214" y="98" width="22" height="10" rx="3" fill="#8a5a2e" stroke="#4a3527" stroke-width="2"/>
        <line x1="216" y1="118" x2="234" y2="118" stroke="#c98a3e" stroke-width="3"/>
      </g>
      <rect x="52" y="164" width="216" height="44" rx="6" fill="#a87c42" stroke="#4a3527" stroke-width="3"/>
      <rect x="58" y="170" width="204" height="32" rx="4" fill="#8a5f30" stroke="#4a3527" stroke-width="2"/>
      <circle cx="160" cy="212" r="4" fill="#f2d38a" stroke="#4a3527" stroke-width="1.6"/>
      <g>
        <circle cx="96" cy="186" r="14" fill="#6fa08c" stroke="#4a3527" stroke-width="2.4"/>
        <path d="M85 182 q11 -6 22 0 M84 190 q12 6 24 0" fill="none" stroke="#578472" stroke-width="2"/>
      </g>
      <g stroke="#4a3527" stroke-width="2.6" fill="none">
        <circle cx="182" cy="184" r="6"/>
        <line x1="188" y1="184" x2="206" y2="184"/>
        <line x1="199" y1="184" x2="199" y2="190"/>
        <line x1="206" y1="184" x2="206" y2="191"/>
      </g>`,
    items: [
      { id: 'recipes', carries: true, label: 'a well-fed notebook', at: [68, 96, 76, 50],
        line: 'the recipe notebook. floury.', vb: '0 0 130 96', art: `
          <rect x="14" y="10" width="100" height="74" rx="6" fill="#eadfc8" stroke="#4a3527" stroke-width="3.4"/>
          <rect x="14" y="10" width="16" height="74" fill="#c9584a" stroke="#4a3527" stroke-width="2.6"/>
          <text x="70" y="46" text-anchor="middle" font-size="15" font-family="Spline Sans Mono, monospace" fill="#6d5b47">recipes</text>
          <path d="M40 60 h56 M40 68 h44" stroke="#b3a894" stroke-width="2.4"/>` },
      { id: 'whisk', label: 'a whisk', at: [152, 96, 34, 48], line: 'a whisk. optimistic.' },
      { id: 'honey', label: 'a jar of honey', at: [204, 92, 42, 52], line: 'for the fires within.' },
      { id: 'yarn', label: 'a ball of yarn', at: [76, 168, 42, 36], line: 'the cat pretends not to know it.' },
      { id: 'oldkey', label: 'an old key', at: [170, 172, 44, 26], secret: 'oldkey',
        line: 'nobody remembers what it opens.' },
    ],
  },
  suitcase: {
    open: 'You open the suitcase.',
    vb: '0 0 340 250',
    inner: `
      <rect x="36" y="16" width="268" height="100" rx="12" fill="#96562f" stroke="#4a3527" stroke-width="4"/>
      <rect x="48" y="28" width="244" height="76" rx="8" fill="#c9a06a" stroke="#4a3527" stroke-width="2.6"/>
      <path d="M48 66 h244" stroke="#b8874f" stroke-width="3"/>
      <g transform="rotate(-2 170 62)">
        <rect x="96" y="40" width="148" height="50" rx="4" fill="#e8dcc0" stroke="#4a3527" stroke-width="2.4"/>
        <path d="M110 82 q20 -28 42 -10 q22 16 36 -12 q12 -18 30 -8" fill="none" stroke="#c9584a" stroke-width="2.4" stroke-dasharray="5 4"/>
        <circle cx="110" cy="82" r="3.4" fill="#c9584a"/>
        <circle cx="220" cy="52" r="3.4" fill="#6fa08c"/>
      </g>
      <rect x="36" y="122" width="268" height="106" rx="12" fill="#b8764a" stroke="#4a3527" stroke-width="4"/>
      <rect x="48" y="132" width="244" height="86" rx="8" fill="#d8b088" stroke="#4a3527" stroke-width="2.6"/>
      <g>
        <rect x="58" y="142" width="70" height="26" rx="6" fill="#8fb0c8" stroke="#4a3527" stroke-width="2.4"/>
        <rect x="58" y="170" width="70" height="26" rx="6" fill="#d98a80" stroke="#4a3527" stroke-width="2.4"/>
        <rect x="58" y="198" width="70" height="16" rx="6" fill="#9fbe80" stroke="#4a3527" stroke-width="2.4"/>
      </g>
      <g transform="rotate(3 190 176)">
        <rect x="146" y="146" width="88" height="60" rx="5" fill="#eadfc8" stroke="#4a3527" stroke-width="3"/>
        <rect x="146" y="146" width="12" height="60" fill="#6fa08c" stroke="#4a3527" stroke-width="2.4"/>
        <circle cx="196" cy="170" r="12" fill="none" stroke="#c9584a" stroke-width="2"/>
        <text x="196" y="174" text-anchor="middle" font-size="8" font-family="Spline Sans Mono, monospace" fill="#c9584a">ITALIA</text>
        <path d="M166 192 h52" stroke="#b3a894" stroke-width="2"/>
      </g>
      <g transform="rotate(-8 262 154)">
        <circle cx="252" cy="152" r="9" fill="none" stroke="#4a3527" stroke-width="3"/>
        <circle cx="274" cy="152" r="9" fill="none" stroke="#4a3527" stroke-width="3"/>
        <path d="M261 152 h4" stroke="#4a3527" stroke-width="3"/>
      </g>
      <g transform="rotate(6 262 196)">
        <rect x="240" y="186" width="46" height="20" rx="3" fill="#f2d38a" stroke="#4a3527" stroke-width="2.2"/>
        <path d="M248 190 v12 M256 190 v12 M264 190 v12" stroke="#c9a052" stroke-width="2"/>
      </g>`,
    items: [
      { id: 'journal', carries: true, label: 'a travel journal', at: [140, 140, 100, 72],
        line: 'the travel journal. sand in the spine.', vb: '0 0 130 96', art: `
          <rect x="16" y="10" width="98" height="76" rx="6" fill="#eadfc8" stroke="#4a3527" stroke-width="3.4"/>
          <rect x="16" y="10" width="16" height="76" fill="#6fa08c" stroke="#4a3527" stroke-width="2.6"/>
          <circle cx="72" cy="40" r="16" fill="none" stroke="#c9584a" stroke-width="2.4"/>
          <text x="72" y="45" text-anchor="middle" font-size="10" font-family="Spline Sans Mono, monospace" fill="#c9584a">ITALIA</text>
          <path d="M46 66 h52 M46 74 h38" stroke="#b3a894" stroke-width="2.4"/>` },
      { id: 'map', label: 'a pencilled map', at: [92, 36, 154, 56], line: 'the route. mostly trains.' },
      { id: 'clothes', label: 'folded clothes', at: [54, 138, 78, 80], line: 'still folded. a personal record.' },
      { id: 'shades', label: 'sunglasses', at: [238, 138, 54, 28], line: 'the sun there was serious.' },
      { id: 'ticket', label: 'a ticket stub', at: [234, 180, 58, 30], line: 'binario 9. the normal kind.' },
    ],
  },
  desk: {
    open: 'You look through the desk.',
    vb: '0 0 320 240',
    inner: `
      <rect x="24" y="86" width="272" height="16" rx="5" fill="#d8a672" stroke="#4a3527" stroke-width="3.4"/>
      <g>
        <rect x="52" y="26" width="88" height="62" rx="6" fill="#43362a" stroke="#4a3527" stroke-width="3.4"/>
        <rect x="60" y="34" width="72" height="46" rx="3" fill="#1d2620"/>
        <text x="66" y="52" font-size="11" font-family="Spline Sans Mono, monospace" fill="#9dc98a">&gt; hello_</text>
        <path d="M86 88 h20 l4 8 h-28 Z" fill="#43362a" stroke="#4a3527" stroke-width="2"/>
      </g>
      <g>
        <rect x="220" y="56" width="34" height="32" rx="5" fill="#f2d38a" stroke="#4a3527" stroke-width="2.8"/>
        <path d="M254 62 q12 3 0 16" fill="none" stroke="#4a3527" stroke-width="2.8"/>
        <path d="M226 52 q4 -6 8 0 M236 50 q4 -6 8 0" fill="none" stroke="#b3a894" stroke-width="2"/>
      </g>
      <g>
        <rect x="160" y="66" width="44" height="22" rx="3" fill="#eadfc8" stroke="#4a3527" stroke-width="2.4"/>
        <path d="M166 74 h30 M166 80 h22" stroke="#d0666a" stroke-width="2"/>
      </g>
      <rect x="60" y="118" width="200" height="86" rx="8" fill="#9d6b32" stroke="#4a3527" stroke-width="3.4"/>
      <rect x="68" y="126" width="184" height="70" rx="5" fill="#c9a06a" stroke="#4a3527" stroke-width="2.4"/>
      <circle cx="160" cy="208" r="4" fill="#f2d38a" stroke="#4a3527" stroke-width="1.6"/>
      <g transform="rotate(-3 116 158)">
        <rect x="80" y="136" width="72" height="44" rx="5" fill="#6b625a" stroke="#4a3527" stroke-width="3"/>
        <rect x="88" y="144" width="56" height="22" rx="2" fill="#c9584a" stroke="#4a3527" stroke-width="2"/>
        <text x="116" y="159" text-anchor="middle" font-size="9" font-family="Spline Sans Mono, monospace" fill="#eadfc8">STAY HIRED</text>
        <path d="M88 172 h56" stroke="#544d46" stroke-width="3"/>
      </g>
      <g stroke="#4a3527" stroke-width="2.4">
        <line x1="170" y1="140" x2="206" y2="148" stroke="#d99a5c" stroke-width="4"/>
        <line x1="172" y1="150" x2="208" y2="156" stroke="#6fa08c" stroke-width="4"/>
        <path d="M206 148 l8 2 -7 3 Z" fill="#3a2c22" stroke="none"/>
      </g>
      <g transform="rotate(12 220 180)">
        <rect x="210" y="170" width="20" height="20" rx="4" fill="#eadfc8" stroke="#4a3527" stroke-width="2.4"/>
        <circle cx="216" cy="176" r="1.8" fill="#4a3527"/><circle cx="224" cy="184" r="1.8" fill="#4a3527"/><circle cx="220" cy="180" r="1.8" fill="#4a3527"/>
      </g>
      <g>
        <rect x="236" y="132" width="26" height="26" rx="2" fill="#3d4a6b" stroke="#4a3527" stroke-width="2.4"/>
        <rect x="242" y="132" width="14" height="9" fill="#c9c2ae"/>
        <rect x="240" y="146" width="18" height="10" fill="#eadfc8"/>
      </g>`,
    items: [
      { id: 'cartridge', carries: true, label: 'a game cartridge', at: [74, 130, 84, 54],
        line: 'a cartridge, blown on recently.', vb: '0 0 130 96', art: `
          <rect x="20" y="14" width="90" height="62" rx="7" fill="#6b625a" stroke="#4a3527" stroke-width="3.4"/>
          <rect x="30" y="26" width="70" height="28" rx="3" fill="#c9584a" stroke="#4a3527" stroke-width="2.4"/>
          <text x="65" y="45" text-anchor="middle" font-size="11" font-family="Spline Sans Mono, monospace" fill="#eadfc8">STAY HIRED</text>
          <path d="M30 62 h70" stroke="#544d46" stroke-width="4"/>` },
      { id: 'terminal', label: 'the little terminal', at: [48, 22, 96, 72], line: 'it says hello. it means it.' },
      { id: 'mug', label: 'the mug', at: [214, 48, 46, 44], line: 'emotionally load-bearing.' },
      { id: 'stickies', label: 'sticky notes', at: [156, 62, 52, 30], line: 'do not read the sticky notes.' },
      { id: 'pencils', label: 'two pencils', at: [164, 132, 52, 30], line: 'sharpened. once. in spring.' },
      { id: 'dice', label: 'a die', at: [204, 164, 34, 32], line: 'rolled a 3. always a 3.' },
      { id: 'floppy', label: 'a floppy disk', at: [232, 128, 36, 34], line: '1.44 MB of pure mystery.' },
    ],
  },
};

const interior = document.createElement('div');
interior.className = 'interior';
interior.hidden = true;
interior.setAttribute('role', 'dialog');
interior.setAttribute('aria-modal', 'true');
interior.setAttribute('aria-label', 'Look inside the furniture');
interior.innerHTML = `
  <div class="backdrop"></div>
  <div class="int-box">
    <div class="int-scene"></div>
    <div class="exam-paper int-paper">
      <div class="exam-text">
        <span class="lead"></span>
        <span class="blurb int-line"></span>
      </div>
      <div class="exam-actions">
        <button type="button" class="putback int-close">close it up</button>
      </div>
    </div>
  </div>`;
document.body.appendChild(interior);
let interiorFrom = null;   /* the furniture spot to refocus on close */
let interiorReturn = null; /* set while holding a thing found inside */

function openInterior(spot, p, room, quiet) {
  const def = INTERIORS[spot.id];
  if (!def) return;
  const box = interior.querySelector('.int-scene');
  box.innerHTML = '';
  const vb = def.vb.split(/\s+/).map(Number);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', def.vb);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = def.inner;
  box.appendChild(svg);

  const lineEl = interior.querySelector('.int-line');
  interior.querySelector('.lead').textContent = def.open;
  lineEl.textContent = 'everything in here can be touched.';

  for (const item of def.items) {
    const carried = item.carries && p; /* the project living in this furniture */
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'int-item' + (carried ? ' carries' : '');
    const [x, y, w, h] = item.at;
    btn.style.cssText = `left:${(x / vb[2]) * 100}%;top:${(y / vb[3]) * 100}%;` +
      `width:${(w / vb[2]) * 100}%;height:${(h / vb[3]) * 100}%`;
    btn.setAttribute('aria-label', carried ? `${item.label} · ${p.name}` : item.label);
    if (carried) {
      const dot = document.createElement('span');
      dot.className = 'dot';
      /* corner of the hotspot, so it never sits on the drawing itself */
      dot.style.cssText = 'left:92%;top:10%';
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.style.cssText = 'left:50%;top:0';
      tag.textContent = p.name;
      btn.append(dot, tag);
      btn.addEventListener('click', () => {
        const fromRect = btn.getBoundingClientRect();
        interiorReturn = { spot, p, room };
        interior.hidden = true;
        pickUp(p, spot, room, {
          art: { vb: item.vb, inner: item.art },
          lead: 'You find ', fromRect, fromInterior: true,
        });
      });
    } else {
      btn.addEventListener('click', () => {
        clickSnd();
        lineEl.textContent = item.line || item.label;
        btn.classList.remove('touched');
        void btn.offsetWidth;
        btn.classList.add('touched');
        if (item.secret) foundSecret(item.secret);
      });
    }
    box.appendChild(btn);
  }
  interiorFrom = document.getElementById(`spot-${spot.id}`);
  interior.hidden = false;
  if (!quiet) flipSnd();
  interior.querySelector('.int-close').focus({ preventScroll: true });
}

function closeInterior() {
  if (interior.hidden) return;
  interior.hidden = true;
  thud();
  if (interiorFrom) interiorFrom.focus({ preventScroll: true });
}
interior.querySelector('.backdrop').addEventListener('click', closeInterior);
interior.querySelector('.int-close').addEventListener('click', closeInterior);

const reducedMotion = REDUCED.matches;

function realHour() {
  return params.has('t') ? +params.get('t') : new Date().getHours();
}
function bandOf(h) {
  return (h >= 21 || h < 6) ? 'night' : (h >= 17 || h < 8) ? 'dusk' : 'day';
}

/* ---- toys ----------------------------------------------------------- */
let radioHandle = null;

function playRadio(btn, room) {
  if (radioHandle) { radioHandle.stop(); return; }
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const master = ctx.createGain(); master.gain.value = 0.0001;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500;
  master.connect(lp); lp.connect(ctx.destination);
  master.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.4);

  /* vinyl crackle */
  const len = ctx.sampleRate * 9;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() < 0.0012 ? (Math.random() * 2 - 1) * 0.4 : 0;
  const noise = ctx.createBufferSource(); noise.buffer = buf;
  const ng = ctx.createGain(); ng.gain.value = 0.5;
  noise.connect(ng); ng.connect(master); noise.start();

  /* four soft chords, two seconds each */
  const chords = [
    [174.61, 220.00, 261.63, 329.63],   /* Fmaj7 */
    [164.81, 196.00, 246.94, 293.66],   /* Em7   */
    [146.83, 174.61, 220.00, 261.63],   /* Dm7   */
    [130.81, 164.81, 196.00, 246.94],   /* Cmaj7 */
  ];
  chords.forEach((chord, ci) => {
    const t0 = ctx.currentTime + ci * 2.1;
    chord.forEach(f => {
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.05, t0 + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.05);
      o.connect(g); g.connect(master);
      o.start(t0); o.stop(t0 + 2.1);
    });
  });

  const notesEl = document.createElement('span');
  notesEl.className = 'notes';
  notesEl.textContent = '♪';
  notesEl.style.cssText = `left:${btn.style.left};top:${btn.style.top}`;
  room.appendChild(notesEl);

  const finish = () => {
    if (!radioHandle) return;
    radioHandle = null;
    btn.setAttribute('aria-pressed', 'false');
    notesEl.remove();
    ctx.close().catch(() => {});
  };
  const timer = setTimeout(finish, 9000);
  radioHandle = { stop: () => { clearTimeout(timer); finish(); } };
  btn.setAttribute('aria-pressed', 'true');
}

/* ---- tiny sounds -----------------------------------------------------
   All procedural, all quiet. One shared context, created only after a
   user gesture; the little bell on the wall silences everything. */
const sound = {
  muted: readStored('room-muted', '0') === '1',
  ctx: null,
  ensure() {
    if (this.muted) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!this.ctx) this.ctx = new Ctx();
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  },
};
function blip(freqs, dur = 0.09, type = 'square', gain = 0.05) {
  const ctx = sound.ensure(); if (!ctx) return;
  freqs.forEach((f, i) => {
    const t0 = ctx.currentTime + i * (dur + 0.03);
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  });
}
function noiseBurst(dur, filterType, freq, gain) {
  const ctx = sound.ensure(); if (!ctx) return;
  const buf = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * dur), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.value = freq;
  const g = ctx.createGain(); g.gain.value = gain;
  src.connect(f); f.connect(g); g.connect(ctx.destination);
  src.start();
}
const thud = () => noiseBurst(0.09, 'lowpass', 320, 0.22);
const flipSnd = () => noiseBurst(0.13, 'highpass', 1400, 0.09);
const clickSnd = () => blip([1250], 0.035, 'triangle', 0.04);
const arf = () => blip([310, 470], 0.07, 'square', 0.045);
const whoosh = () => blip([620, 470, 340], 0.11, 'sine', 0.04);
function crackle() {
  const ctx = sound.ensure(); if (!ctx) return;
  const dur = 0.7;
  const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 1; i < d.length; i++) {
    d[i] = Math.random() < 0.015 ? (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.4) : d[i - 1] * 0.86;
  }
  const src = ctx.createBufferSource(); src.buffer = buf;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
  const g = ctx.createGain(); g.gain.value = 0.5;
  src.connect(lp); lp.connect(g); g.connect(ctx.destination);
  src.start();
}

/* ---- secrets ledger -------------------------------------------------- */
const SECRETS = readIds('room-secrets');
function foundSecret(id) {
  if (SECRETS.has(id)) return;
  SECRETS.add(id);
  try { localStorage.setItem('room-secrets', JSON.stringify([...SECRETS])); } catch {}
}

/* variable poke lines: never the same answer twice in a row */
const lastLine = {};
function nextLine(id, lines) {
  let i = Math.floor(Math.random() * lines.length);
  if (lines.length > 1 && i === lastLine[id]) i = (i + 1) % lines.length;
  lastLine[id] = i;
  return lines[i];
}


// All positions are relative to the artwork, in percent. Using both compositions
// keeps the hit areas on the actual objects when the phone turns.
const viewport = document.getElementById('room-viewport');
const room = document.getElementById('room-living-room');
const portrait = matchMedia('(max-aspect-ratio: 4/5)');
const places = document.getElementById('places');
const fixtures = [
  // id, label, landscape and portrait [center x, center y, width, height]
  ['mirror','Mirror', [17.7,18.5,11.4,20], [17.8,21,22,13]],
  ['prints','Paintings', [84.8,23.4,13,19], [87.4,24.9,22,10]],
  ['fireplace','Fireplace', [21,49,19,25], [16.4,48,30,16]],
  ['sideboard','Red cabinet', [72.5,52.3,14.9,16.8], [70,48.2,18,11]],
  ['couch','Armchair', [8,60,16,23], [12,62,24,14]],
  ['shelves','Bookshelf', [43.2,34,18.8,31], [48.4,30.4,27,20.3]],
  ['tv','Television', [58.6,42.6,10.5,14], [51,45.4,17.5,7.2]],
  ['desk','Writing desk', [90.5,54.2,16.7,18], [90,46.5,18,11]],
  ['rug','Look under the rug', [51,87,56,17], [51,82,55,13.4]],
  ['suitcase','Travel case', [7.3,79,12,15], [11.4,76.7,21,13.6]],
];
const toys = [
  ['lamp','Pendant light', [50.6,10.5,14,12], [54.5,12.7,30,8]],
  ['radio','Play the radio', [74.7,40.2,8,7], [68.7,40,10.5,4.2]],
  ['corgi','Pet the corgi for a surprise', [39.9,68,13,24], [42.2,64.4,25,15]],
  ['notebook','Guestbook', [67.7,78.6,12,8], [80,71.8,21.2,5]],
  ['plane','Model plane', [73.3,10.6,10.5,8], [84,11.7,20,6.5]],
];
const toPlace = ([id, label, wide, tall]) => ({id, kind: id, label, wide, tall});
const living = {
  id: 'living-room', spots: fixtures.map(toPlace), toys: toys.map(toPlace),
  cat: {x: 8, y: 57, w: 8}
};
const ROOMS = [living];
let current = [];
let lastView = '';

function placeTargets() {
  const width = viewport.clientWidth;
  const height = viewport.clientHeight;
  const view = `${width}x${height}`;
  if (!width || !height || view === lastView) return;
  lastView = view;
  const tall = portrait.matches;
  const ratio = tall ? 862 / 1824 : 1586 / 992;
  // Fill the screen. Extra space on unusual screen shapes can be explored by swiping.
  const sceneWidth = Math.max(width, Math.round(height * ratio));
  const sceneHeight = Math.max(height, Math.round(width / ratio));
  room.style.width = `${sceneWidth}px`;
  room.style.height = `${sceneHeight}px`;
  viewport.scrollLeft = (sceneWidth - width) / 2;
  viewport.scrollTop = (sceneHeight - height) * (tall ? 0.52 : 0.55);
  for (const item of [...living.spots, ...living.toys]) {
    const [x,y,w,h] = tall ? item.tall : item.wide;
    Object.assign(item, {x, y, w, h});
    const button = document.getElementById('spot-' + item.id);
    if (button) button.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
  }
  const [x,y,w] = tall ? [2,56,17] : [5,56,8.4];
  Object.assign(living.cat, {x, y, w});
  const cat = room.querySelector('.cat');
  if (cat) cat.style.cssText = `left:${x}%;top:${y}%;width:${w}%`;
  const lights = document.getElementById('lights');
  lights.replaceChildren();
  for (const [id,wide,small] of [
    ['fire',[22,55,24],[15,49,50]],
    ['pendant',[50.5,13,28],[54.4,14,60]],
    ['reading',[91,40.5,17],[91,37.2,40]]
  ]) {
    const [x,y,size] = tall ? small : wide;
    const glow = document.createElement('span');
    glow.className = `glow ${id}`;
    glow.style.cssText = `left:${x}%;top:${y}%;width:${size}%`;
    lights.append(glow);
  }
  for (let n=0;n<18;n++) {
    const dust = document.createElement('span');
    dust.className = 'mote';
    dust.style.cssText = `left:${4+Math.random()*45}%;top:${9+Math.random()*55}%;animation-delay:${-Math.random()*9}s`;
    lights.append(dust);
  }
  applyClock();
  room.dispatchEvent(new Event('roomresize'));
}
const modeButton = document.getElementById('mode-toggle');
let clockOverride = null;
function applyClock() {
  const band = clockOverride || bandOf(realHour());
  const night = band === 'night';
  document.documentElement.style.setProperty('--night', night ? .86 : band === 'dusk' ? .34 : 0);
  modeButton.setAttribute('aria-pressed', String(night));
  modeButton.setAttribute('aria-label', night ? 'Switch to daylight' : 'Switch to night');
  document.querySelectorAll('.glow').forEach(g => g.classList.toggle('on', band !== 'day'));
  document.getElementById('spot-lamp')?.setAttribute('aria-pressed', String(night));
}
function changeLight() {
  clockOverride = (clockOverride || bandOf(realHour())) === 'night' ? 'day' : 'night';
  clickSnd();
  applyClock();
}
modeButton.addEventListener('click', changeLight);
const soundButton = document.getElementById('sound');
function reflectSound() {
  soundButton.setAttribute('aria-pressed',String(sound.muted));
  soundButton.setAttribute('aria-label',sound.muted ? 'Turn on sounds' : 'Mute sounds');
}
soundButton.addEventListener('click', () => {
  sound.muted = !sound.muted;
  if (sound.muted) radioHandle?.stop();
  try { localStorage.setItem('room-muted', sound.muted ? '1' : '0'); } catch {}
  reflectSound();
  clickSnd();
});
document.getElementById('directory').addEventListener('click', openInventory);

function speak(parent, x, y, words) {
  parent.querySelector('.bubble')?.remove();
  const bubble = document.createElement('span');
  bubble.className = 'bubble';
  bubble.setAttribute('role','status');
  bubble.textContent = words;
  bubble.style.cssText = `left:${x}%;top:${y}%`;
  parent.appendChild(bubble);
  const rect = bubble.getBoundingClientRect();
  const correction = Math.max(12 - rect.left,0) + Math.min(innerWidth - 12 - rect.right,0);
  bubble.style.marginLeft = correction + 'px';
  if (rect.top < 10) bubble.style.marginTop = (rect.height + 60) + 'px';
  setTimeout(() => bubble.remove(), 2450);
}
let rugTaps = [];
function interact(item, button) {
  const say = words => speak(room,item.x,item.y - item.h*.37,words);
  const id = item.id;
  if (id === 'lamp') return changeLight();
  if (id === 'notebook') return openNotebook();
  if (id === 'radio') {
    if (sound.muted) soundButton.click();
    return playRadio(button, room);
  }
  if (id === 'corgi') {
    arf();
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.textContent = '♥';
    heart.style.cssText = `left:${item.x}%;top:${item.y - item.h/2}%`;
    room.append(heart);
    setTimeout(() => heart.remove(),1500);
    room.dispatchEvent(new CustomEvent('fetch-treasure', {detail:button}));
    return;
  }
  if (id === 'plane') { whoosh(); say('Cleared for takeoff!'); return; }
  if (id === 'rug') {
    const now = Date.now();
    rugTaps = rugTaps.filter(t => now-t < 1500);
    rugTaps.push(now);
    if (rugTaps.length === 3) {
      rugTaps = [];
      foundSecret('key');
      flipSnd();
      room.dispatchEvent(new CustomEvent('fetch-treasure',{detail:button}));
      return;
    }
  }
  if (id === 'tv') {
    button.classList.toggle('tuned');
    clickSnd();
    return say(button.classList.contains('tuned') ? 'Channel 9. All corgis, all day.' : 'Goodnight, television.');
  }
  if (id === 'fireplace') crackle();
  else thud();
  if (id === 'couch' && !room.querySelector('.cat')) {
    spawnCat(living, room);
    say('Somebody beat you to this seat.');
    return;
  }
  const lines = {
    couch: ['The cat has claimed the chair.', 'Still warm.'],
    rug: ['A corner lifts a little.', 'Something under here? Tap three times.'],
    mirror: ['Oh, hello.', 'There you are.'],
    prints: ['A postcard from a long walk.', 'A little crooked, on purpose.'],
    fireplace: ['One more log on the fire.', 'A good place to dry your socks.'],
    shelves: ['The little books are the oldest.', 'One of these is hollow.']
  };
  say(nextLine(id, lines[id] || ['Nothing in here today.']));
}

function createPlace(item) {
  const toy = living.toys.includes(item);
  const button = document.createElement('button');
  button.type='button';
  button.className='place';
  button.id='spot-'+item.id;
  button.dataset.kind=item.id;
  const label = document.createElement('span');
  label.className='tag';
  label.textContent=item.label;
  button.append(label);
  button.setAttribute('aria-label',item.label);
  button.addEventListener('click', () => {
    if (!toy && INTERIORS[item.id]) return openInterior(item, item.project, room);
    if (item.project) return pickUp(item.project, item, room);
    interact(item,button);
  });
  places.append(button);
}
function render(projects) {
  current = projects;
  const taken = new Map();
  for (const p of projects) {
    if (p.pin && living.spots.some(s => s.id === p.pin) && !taken.has(p.pin)) taken.set(p.pin,p);
  }
  const rest = projects.filter(p=>taken.get(p.pin)!==p);
  for (const item of living.spots) {
    const p = taken.get(item.id) || rest.shift();
    const btn = document.getElementById('spot-'+item.id);
    item.project = p;
    if (p) p._spot = item.id;
    btn.classList.toggle('spot',!!p);
    btn.querySelector('.dot')?.remove();
    if (p) {
      const dot = document.createElement('span');
      dot.className = 'dot';
      btn.append(dot);
    }
    const text = p ? `${item.label} · ${p.name}` : item.label;
    btn.setAttribute('aria-label',text);
    btn.querySelector('.tag').textContent = text;
  }
  renderList(projects);
  applyHash();
}
function readStored(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
}
function readIds(key) {
  try {
    const list = JSON.parse(readStored(key,'[]'));
    return new Set(Array.isArray(list) ? list : []);
  } catch { return new Set(); }
}


/* the dog dozes off if nobody's around */
(function sleepyDog() {
  const idleMs = (params.has('idle') ? +params.get('idle') : 45) * 1000;
  let timer = null, zzz = null;
  const doze = () => {
    if (zzz) return;
    const room = document.getElementById(`room-${ROOMS[0].id}`);
    const dog = ROOMS[0].toys.find(t => t.kind === 'corgi');
    if (!room || !dog) return;
    zzz = document.createElement('span');
    zzz.className = 'zzz';
    zzz.setAttribute('aria-hidden', 'true');
    zzz.textContent = 'z z z';
    zzz.style.cssText = `left:${dog.x + 3}%;top:${dog.y - 6}%`;
    room.appendChild(zzz);
  };
  const wake = () => {
    if (zzz) { zzz.remove(); zzz = null; }
    clearTimeout(timer);
    timer = setTimeout(doze, idleMs);
  };
  ['pointermove', 'pointerdown', 'keydown', 'scroll'].forEach(ev =>
    addEventListener(ev, wake, { passive: true }));
  wake();
})();

function maybeCat(roomData, room) {
  const visiting = params.has('cat') || Math.random() < 0.25;
  if (!visiting || !roomData.cat) return;
  spawnCat(roomData, room);
}

function spawnCat(roomData, room) {
  const { x, y, w } = roomData.cat;
  const cat = document.createElement('button');
  cat.className = 'cat';
  cat.type = 'button';
  cat.setAttribute('aria-label', 'a cat is visiting today');
  cat.title = 'the cat is visiting today';
  cat.style.cssText = `left:${x}%;top:${y}%;width:${w}%`;
  cat.innerHTML = `<svg viewBox="0 0 100 56" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 44 C6 40 4 30 10 24 C16 18 26 16 36 17 C40 10 46 8 50 12 L52 8 L56 13 L61 9 L62 15 C70 17 76 24 76 31 C76 41 66 47 52 48 C36 49 22 48 14 44 Z" fill="#3a3230"/>
    <path d="M76 31 C84 29 90 33 89 39 C88 44 82 46 76 44" fill="none" stroke="#3a3230" stroke-width="5" stroke-linecap="round"/>
    <path d="M46 20 C50 22 54 22 58 20" stroke="#57493f" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;
  cat.addEventListener('click', () => {
    cat.classList.remove('stretch'); void cat.offsetWidth; cat.classList.add('stretch');
  });
  room.appendChild(cat);

}

/* whispered words the room listens for */
let typedBuf = '';
document.addEventListener('keydown', e => {
  if (e.key.length !== 1 || e.ctrlKey || e.metaKey ||
      /input|textarea/i.test(document.activeElement?.tagName || '')) return;
  typedBuf = (typedBuf + e.key.toLowerCase()).slice(-6);
  const room = document.getElementById(`room-${ROOMS[0].id}`);
  if (!room) return;
  if (typedBuf.endsWith('woof')) {
    typedBuf = '';
    foundSecret('woof');
    const dog = ROOMS[0].toys.find(t => t.kind === 'corgi');
    arf();
    if (dog) speak(room, dog.x + 1, dog.y - 10, '!!');
  } else if (typedBuf.endsWith('meow')) {
    typedBuf = '';
    foundSecret('meow');
    if (!room.querySelector('.cat')) spawnCat(ROOMS[0], room);
    const c = ROOMS[0].cat;
    speak(room, c.x + c.w / 2, c.y - 3, 'mrrp.');
  }
});

/* ---- guestbook ------------------------------------------------------ */
let notes = [];
const noteHeaders = {
  'apikey': GUESTBOOK.key,
  'Authorization': `Bearer ${GUESTBOOK.key}`,
  'Content-Type': 'application/json',
};


function renderNoteList() {
  const ul = document.getElementById('note-list');
  ul.innerHTML = '';
  if (!notes.length) {
    const li = document.createElement('li');
    li.textContent = 'The first page is yours.';
    ul.appendChild(li);
    return;
  }
  for (const n of notes) {
    const li = document.createElement('li');
    const msg = document.createElement('span');
    msg.textContent = n.message;
    const who = document.createElement('span');
    who.className = 'who';
    who.textContent = ` · ${n.name || 'someone'}`;
    li.append(msg, who);
    ul.appendChild(li);
  }
}

async function loadNotes() {
  try {
    const r = await fetch(
      `${GUESTBOOK.url}/rest/v1/guestbook_notes?select=name,message,created_at&order=created_at.desc&limit=24`,
      { headers: noteHeaders });
    if (!r.ok) throw new Error();
    notes = await r.json();
    if (document.getElementById('notebook').open) renderNoteList();
  } catch { /* scraps just don't render; the dialog explains on open */ }
}

const notebook = document.getElementById('notebook');
const noteForm = document.getElementById('note-form');
const noteText = document.getElementById('note-text');
const noteName = document.getElementById('note-name');
const noteCount = document.getElementById('note-count');
const noteStatus = document.getElementById('note-status');

function openNotebook() {
  renderNoteList();
  noteStatus.textContent = '';
  flipSnd();
  const secretLine = document.getElementById('secret-line');
  if (secretLine) {
    secretLine.textContent = SECRETS.size >= 3 ? `${SECRETS.size} secrets found.` : '';
  }
  notebook.showModal();
  document.getElementById('note-close').focus();
}

document.getElementById('note-close').addEventListener('click', () => notebook.close());
document.getElementById('inventory-close').addEventListener('click', () => document.getElementById('inventory').close());
noteText.addEventListener('input', () => {
  noteCount.textContent = `${130 - noteText.value.length} left`;
});

/* optional stamp for a note · one at a time, click again to clear */
let stamp = null;
const stampBtns = [...document.querySelectorAll('#notebook .stamp')];
stampBtns.forEach(b => b.addEventListener('click', () => {
  stamp = stamp === b.dataset.stamp ? null : b.dataset.stamp;
  stampBtns.forEach(x => x.setAttribute('aria-pressed', String(x.dataset.stamp === stamp)));
}));

noteForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  let message = noteText.value.trim();
  if (!message) return;
  if (stamp) message = `${stamp} ${message}`;
  const name = noteName.value.trim() || null;
  noteStatus.textContent = 'pinning…';
  try {
    const r = await fetch(`${GUESTBOOK.url}/rest/v1/guestbook_notes`, {
      method: 'POST',
      headers: { ...noteHeaders, 'Prefer': 'return=minimal' },
      body: JSON.stringify({ name, message }),
    });
    if (!r.ok) throw new Error();
    notes.unshift({ name, message, created_at: new Date().toISOString() });
    renderNoteList();
    noteForm.reset();
    stamp = null;
    stampBtns.forEach(x => x.setAttribute('aria-pressed', 'false'));
    noteCount.textContent = '130 left';
    noteStatus.textContent = 'pinned. thanks for stopping by ✨';
  } catch {
    noteStatus.textContent = "Your note didn’t save. Please try again in a bit.";
  }
});

function renderList(projects) {
  listEl.innerHTML = '';
  for (const p of projects) {
    const li = document.createElement('li');
    const a = document.createElement(p.url ? 'a' : 'span');
    if (p.url) a.href = p.url; else a.className = 'privname';
    a.textContent = p.name;
    li.appendChild(a);
    if (isNew(p.pushed)) {
      const chip = document.createElement('span');
      chip.className = 'newchip'; chip.textContent = 'new';
      li.appendChild(chip);
    }
    const blurb = document.createElement('span');
    blurb.className = 'blurb'; blurb.textContent = ` · ${p.blurb}`;
    li.append(blurb);
    const bits = [];
    if (p.pushed) bits.push(timeAgo(p.pushed));
    if (!p.url && p.priv) bits.push('Private project');
    if (bits.length) {
      const meta = document.createElement('p');
      meta.className = 'meta'; meta.textContent = bits.join(' · ');
      li.append(meta);
    }
    /* the list and the room know about each other */
    const dotOf = () => document.getElementById(`spot-${p._spot}`);
    const light = on => { const el = dotOf(); if (el) el.classList.toggle('lit', on); };
    li.addEventListener('mouseenter', () => light(true));
    li.addEventListener('mouseleave', () => light(false));
    a.addEventListener('focus', () => light(true));
    a.addEventListener('blur', () => light(false));
    listEl.appendChild(li);
  }
}

/* ---- deep links: #couch opens the page pointing at the couch -------- */
function applyHash() {
  const id = location.hash.slice(1);
  document.querySelectorAll('.spot.lit').forEach(el => el.classList.remove('lit'));
  if (!id) return;
  if (id === 'guestbook' && !notebook.open) { openNotebook(); return; }
  if (id === 'projects') { openInventory(); return; }
  const spotEl = document.getElementById(`spot-${id}`);
  if (!spotEl) return;
  spotEl.classList.add('lit');
  const proj = current.find(x => x._spot === id);
  const spotData = ROOMS[0].spots.find(s => s.id === id);
  if (proj && spotData) {
    if (INTERIORS[spotData.id]) openInterior(spotData, proj, spotEl.closest('.room'), true);
    else pickUp(proj, spotData, spotEl.closest('.room'));
  }
  spotEl.scrollIntoView({ block: 'center', behavior: 'auto' });
}
window.addEventListener('hashchange', applyHash);

/* ---- projects from GitHub ------------------------------------------- */
/* projects.json (next to this file) is the one place to manage which
   repo sits on which object. It beats topics; see the notes inside it. */
async function loadPins() {
  try {
    const r = await fetch('projects.json', { cache: 'no-cache' });
    if (!r.ok) return {};
    const data = await r.json();
    const pins = {};
    for (const [repo, v] of Object.entries(data.pins || {})) {
      if (typeof v === 'string') pins[repo.toLowerCase()] = { spot: v.toLowerCase() };
      else if (v && typeof v === 'object') pins[repo.toLowerCase()] = { ...v, spot: String(v.spot || '').toLowerCase() };
    }
    return pins;
  } catch { return {}; }
}

/* projects-data.json is a build-time snapshot written by the deploy
   workflow with a private token, so private repos can appear too. When
   it's absent the page falls back to github's live public api. */
async function fetchSnapshot() {
  try {
    const r = await fetch('projects-data.json', { cache: 'no-cache', signal: AbortSignal.timeout(4500) });
    if (!r.ok) return null;
    const data = await r.json();
    return Array.isArray(data.repos) && data.repos.length ? data.repos : null;
  } catch { return null; }
}



async function load() {
  let [pins, repos] = await Promise.all([loadPins(),fetchSnapshot()]);
  if (!repos) {
    try {
      const response = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated&type=owner`,
        { signal: AbortSignal.timeout(4500) });
      if (response.ok) repos = await response.json();
    } catch { /* The pinned projects are still available. */ }
  }
  const validSpot = id => living.spots.some(s=>s.id===id);
  const catalog = new Map();
  for(const item of Array.isArray(repos)?repos:[]) {
    const name = item.name.toLowerCase();
    if (item.archived || pins[name]?.spot==='hide') continue;
    if ((item.topics || []).includes('room') || Object.hasOwn(pins,name)) catalog.set(name,item);
  }
  for(const [name,pin] of Object.entries(pins)) {
    if(pin.spot==='hide' || catalog.has(name)) continue;
    if (name==='room') catalog.set(name,{name:'Room',private:false,html_url:'https://github.com/Nedesblade/Room'});
    else catalog.set(name,{name, private:true});
  }
  const projects = Array.from(catalog,([name,x])=>{
    const pin = pins[name] || {};
    const target = pin.url || x.homepage || (x.hosted ? `projects/${encodeURIComponent(x.name)}/` : !x.private && x.html_url);
    let url = null;
    if (target) {
      try {
        const checked = new URL(target,location.href);
        if (checked.protocol==='https:' || (checked.protocol==='http:' && checked.origin===location.origin)) url=checked.href;
      } catch { /* An invalid link is displayed as a caption. */ }
    }
    return {
      name: pin.name || titleCase(x.name),
      blurb: pin.blurb || x.description || (name==='room' ? 'The code behind this room.' : 'A project on my shelf.'),
      url, priv:!!x.private, pushed:x.pushed_at, _repo:x.name,
      pin:validSpot(pin.spot)?pin.spot:(x.topics || []).map(t=>t.match(/^on-(.+)$/)?.[1]).find(validSpot)
    };
  });
  if (!projects.length) {
    statusEl.textContent='The project list could not load. Try again when you’re online.';
    return;
  }
  // Render immediately. A link is added only for a project that is actually hosted.
  render(projects);
  statusEl.textContent='';
}
function lockBackground() {
  const show = !interior.hidden || !examine.hidden;
  for(const el of [viewport, document.getElementById('tools'),document.getElementById('pocket-btn')]) el.inert=show;
}
const modalWatcher=new MutationObserver(lockBackground);
for (const layer of [interior,examine]) modalWatcher.observe(layer,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('pageshow',()=>blackout.classList.remove('on'));
for(const dialog of document.querySelectorAll('dialog')){
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog) return;
    const box=dialog.getBoundingClientRect();
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) dialog.close();
  });
}
for (const item of [...living.spots,...living.toys]) createPlace(item);
placeTargets();
reflectSound();
maybeCat(living,room);
window.addEventListener('resize',placeTargets);
new ResizeObserver(placeTargets).observe(viewport);
document.addEventListener('visibilitychange',() => {
  if (document.hidden) radioHandle?.stop();
  else applyClock();
});
statusEl.textContent='Finding projects…';
load();
loadNotes();

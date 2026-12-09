// Per-slide animations and interactive widgets.
// Each key matches a slide's data-id in index.html. Optional hooks (all receive the slide element):
//   init(el)     runs once at page load (build DOM, wire up buttons)
//   enter(el)    runs every time the slide is shown; may return a cleanup function
//   step(n, el)  runs on the nth press of → (in addition to revealing [data-step="n"] elements)
//   steps        number of steps, if the slide has more steps than [data-step] elements
// Every tween created in enter/step is automatically reset when the slide is left (gsap.context in deck.js).

const SLIDES = {};

/* ───────────────────────── Helpers ───────────────────────── */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function modPow(base, exp, mod) {
  let b = BigInt(base) % BigInt(mod), e = BigInt(exp), m = BigInt(mod), r = 1n;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return r;
}

const isPrime = (n) => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};

const factorial = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };

const randDigits = (len) => Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join('');

// Rapidly shows random digits, then settles on the final text.
function scramble(el, final, duration = 1) {
  return gsap.to({}, {
    duration,
    onUpdate: () => { el.textContent = randDigits(final.length); },
    onComplete: () => { el.textContent = final; },
  });
}

function countUp(el, to, duration = 2) {
  const o = { v: 0 };
  return gsap.to(o, {
    v: to, duration, ease: 'power2.out',
    onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-US'); },
  });
}

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = (n) => String(n).split('').map((d) => SUP[d]).join('');

function fmtNum(x) {
  if (x < 1e6) return Math.round(x).toLocaleString('en-US');
  const e = Math.floor(Math.log10(x));
  return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`;
}

function fmtTime(s) {
  const YEAR = 3.156e7, UNIVERSE = 1.38e10; // universe age in years
  if (s < 1e-3) return 'instant';
  if (s < 1) return `${Math.round(s * 1000)} ms`;
  if (s < 60) return `${s.toFixed(1)} seconds`;
  if (s < 3600) return `${(s / 60).toFixed(1)} minutes`;
  if (s < 86400) return `${(s / 3600).toFixed(1)} hours`;
  if (s < YEAR) return `${(s / 86400).toFixed(1)} days`;
  const years = s / YEAR;
  if (years < UNIVERSE) return `${fmtNum(years)} years`;
  return `${fmtNum(years / UNIVERSE)} × age of universe`;
}

/* ───────────────────────── Cold open ───────────────────────── */

SLIDES.title = {
  enter(el) {
    const vs = $('.vs', el);
    vs.textContent = 'vs';
    gsap.timeline()
      .from($$('.mega span', el), { y: 160, autoAlpha: 0, stagger: 0.15, duration: 1.2, ease: 'expo.out' })
      .from($('.kicker', el), { autoAlpha: 0, y: -20, duration: 0.6 }, '-=0.7')
      .from($('.subtitle', el), { autoAlpha: 0, y: 20, duration: 0.8 }, '-=0.5')
      .from($('.hint', el), { autoAlpha: 0, duration: 0.6 });

    // "vs" glitches between = and ≠ forever: nobody knows which one is true.
    const symbols = ['=', '≠', 'vs'];
    const colors = { '=': '#ff4d5e', '≠': '#3dffa2', vs: '#e9edff' };
    let i = 0;
    const glitch = gsap.timeline({ repeat: -1, delay: 2.5, repeatDelay: 1.4 });
    glitch
      .to(vs, { skewX: 40, autoAlpha: 0.15, duration: 0.07 })
      .call(() => { const t = symbols[i++ % 3]; vs.textContent = t; vs.style.color = colors[t]; })
      .to(vs, { skewX: -20, autoAlpha: 1, duration: 0.07 })
      .to(vs, { skewX: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' });
    return () => { vs.style.color = ''; };
  },
};

SLIDES.padlock = {
  steps: 3,
  enter(el) {
    const crack = $('.crack', el);
    const len = crack.getTotalLength();
    gsap.set(crack, { strokeDasharray: len, strokeDashoffset: len });
    gsap.from($('.lock', el), { scale: 0.3, autoAlpha: 0, duration: 1.2, ease: 'back.out(1.6)' });
    gsap.from($('.url', el), { y: -30, autoAlpha: 0, duration: 0.8, delay: 0.3 });
  },
  step(n, el) {
    if (n !== 3) return;
    gsap.timeline()
      .to($('.crack', el), { strokeDashoffset: 0, duration: 0.45, ease: 'power2.in' })
      .to($('.lock', el), { x: '+=14', duration: 0.05, repeat: 9, yoyo: true }, '-=0.1')
      .to($('.lock-body', el), { attr: { fill: '#3a0d16', stroke: '#ff4d5e' }, duration: 0.3 }, '<')
      .to($('.shackle', el), { y: -34, rotation: -20, svgOrigin: '145 110', attr: { stroke: '#ff4d5e' }, duration: 0.6, ease: 'back.out(3)' }, '<')
      .to($('.lock', el), { filter: 'drop-shadow(0 0 40px rgba(255,77,94,.8))', duration: 0.4 }, '<')
      .to($('.url', el), { color: '#ff4d5e', borderColor: '#ff4d5e', duration: 0.3 }, '<');
  },
};

SLIDES.prince = {
  enter(el) {
    gsap.from($('.shot', el), { x: -100, autoAlpha: 0, rotation: -4, duration: 1, ease: 'power3.out' });
    gsap.from($$('.split-text > :not([data-step])', el), { x: 60, autoAlpha: 0, stagger: 0.2, duration: 0.8, delay: 0.3 });
  },
};

SLIDES.hook = {
  enter(el) {
    gsap.from($('.statement', el), { y: 40, autoAlpha: 0, duration: 1, ease: 'power3.out' });
  },
};

// Shared by all act title slides.
SLIDES.act = {
  enter(el) {
    gsap.timeline()
      .from($('.act-num', el), { scale: 3, autoAlpha: 0, filter: 'blur(20px)', duration: 1.1, ease: 'expo.out' })
      .from($('.act-line', el), { scaleX: 0, duration: 0.8, ease: 'power3.inOut' }, '-=0.6')
      .from($('h2', el), { y: 40, autoAlpha: 0, duration: 0.7 }, '-=0.4')
      .from($('.act-q', el), { autoAlpha: 0, duration: 0.6 }, '-=0.2');
  },
};

/* ───────────────────────── Act I ───────────────────────── */

SLIDES.timeline = {
  enter(el) {
    gsap.from($('.tl-line', el), { scaleX: 0, duration: 1.4, ease: 'power3.inOut' });
    gsap.from($$('.tl-tick', el), { autoAlpha: 0, duration: 0.6, delay: 0.8 });
  },
  step(n, el) {
    if (n === 4) gsap.from($$('.zpt, .zgap', el), { autoAlpha: 0, y: 20, stagger: 0.25, duration: 0.5, delay: 0.3 });
  },
};

SLIDES.primes = {
  init(el) {
    const grid = $('.prime-grid', el);
    for (let i = 1; i <= 200; i++) {
      grid.insertAdjacentHTML('beforeend', `<div class="${isPrime(i) ? 'p' : ''}">${i}</div>`);
    }
  },
  enter(el) {
    gsap.from($$('.prime-grid div', el), { autoAlpha: 0, scale: 0.4, duration: 0.3, stagger: { each: 0.003, from: 'random' } });
    gsap.to($$('.prime-grid .p', el), {
      backgroundColor: 'rgba(77,226,255,.22)', color: '#4de2ff', boxShadow: '0 0 14px rgba(77,226,255,.6)',
      duration: 0.25, stagger: 0.05, delay: 0.9,
    });
    gsap.from($$('.split-text > :not([data-step])', el), { x: 50, autoAlpha: 0, stagger: 0.15, duration: 0.7 });
  },
};

SLIDES.rhclaim = {
  enter(el) {
    countUp($('.count', el), 175187, 2.5);
    gsap.from($$('.center > :not([data-step])', el), { y: 30, autoAlpha: 0, stagger: 0.15, duration: 0.7 });
  },
};

/* ───────────────────────── Act II ───────────────────────── */

SLIDES.statement = {
  enter(el) {
    gsap.from($$('.agencies span', el), { scale: 0, autoAlpha: 0, stagger: 0.15, duration: 0.6, ease: 'back.out(2)' });
  },
};

const yearX = (y) => `${((y - 2024) / 12) * 100}%`; // axis spans 2024 → 2036

SLIDES.deadline = {
  steps: 3,
  init(el) {
    const ticks = $('.axis-ticks', el);
    for (let y = 2024; y <= 2036; y += 2) ticks.insertAdjacentHTML('beforeend', `<span style="left:${yearX(y)}">${y}</span>`);
  },
  enter(el) {
    $('.m-main .m-label', el).textContent = 'Old target ≈ 2035';
    gsap.set($('.m-main', el), { left: yearX(2035) });
    gsap.set($('.m-sig', el), { left: yearX(2031) });
    gsap.set($('.m-now', el), { left: yearX(2026.92) });
    gsap.from($('.axis-line', el), { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'power3.inOut' });
    gsap.from($$('.axis-ticks span', el), { autoAlpha: 0, y: 10, stagger: 0.06, delay: 0.5 });
  },
  step(n, el) {
    const main = $('.m-main', el);
    if (n === 1) {
      gsap.fromTo(main, { autoAlpha: 0, y: -80 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'bounce.out' });
    }
    if (n === 2) {
      gsap.timeline()
        .to(main, { left: yearX(2030), duration: 1.6, ease: 'power4.inOut' })
        .call(() => { $('.m-label', main).innerHTML = 'Dec 31, 2030<br>PQ key exchange'; }, null, 0.8)
        .fromTo($('.m-sig', el), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' });
    }
    if (n === 3) {
      const now = $('.m-now', el);
      gsap.fromTo(now, { autoAlpha: 0, scale: 3 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'expo.out' });
      gsap.to($('.m-dot', now), { scale: 1.5, repeat: -1, yoyo: true, duration: 0.5, ease: 'sine.inOut' });
    }
  },
};

SLIDES.wall = {
  enter(el) {
    const imgs = $$('.wall img', el);
    const rest = [-3, 2, -2, 3, -1];
    imgs.forEach((img, i) => gsap.set(img, { rotation: rest[i] }));
    gsap.from(imgs, {
      autoAlpha: 0, y: 220, scale: 0.6, rotation: () => gsap.utils.random(-25, 25),
      stagger: 0.25, duration: 0.9, ease: 'back.out(1.4)',
    });
  },
  step(n, el) {
    if (n === 1) gsap.to($$('.wall img', el), { filter: 'blur(4px) brightness(0.35)', duration: 0.6 });
  },
};

/* ───────────────────────── Act III ───────────────────────── */

// ── "A day in your life" data: shared by the Act III day slide and the Act V morning-after slide ──
const DAY = [
  { t: '07:00', e: '📱', what: 'Phone backs up your photos to the cloud', tag: 'TLS · ECC', after: 'Backups decrypted: photos & chats exposed' },
  { t: '08:30', e: '💬', what: 'WhatsApp "good morning" to family', tag: 'Signal protocol · ECC', after: 'Recorded chats readable; someone can pose as you' },
  { t: '09:15', e: '☕', what: 'UPI payment at the chai stall', tag: 'TLS + signed requests', after: 'Payment requests forged in your name' },
  { t: '10:00', e: '🪪', what: 'Aadhaar e-KYC / DigiLocker', tag: 'Digital signatures', after: 'Fake "signed" documents look genuine' },
  { t: '13:00', e: '🚆', what: 'IRCTC booking & net-banking', tag: 'HTTPS · RSA/ECC', after: 'Look-alike bank site with a valid 🔒' },
  { t: '16:00', e: '⬇️', what: 'Phone installs an OS update', tag: 'Code signing', after: 'Malware signed as a genuine update' },
  { t: '19:00', e: '💳', what: 'Tap your card at the store', tag: 'EMV chip · RSA', after: 'Cloned cards pass the chip check' },
  { t: '21:30', e: '📺', what: 'Stream a movie', tag: 'HTTPS + DRM', after: 'Honestly, the least of your worries 🙂' },
];
const dayPos = (i) => 10 + i * (80 / (DAY.length - 1)); // % along the line

// Builds the day timeline, then sweeps a clock marker across it.
// broken = false: cards pop in one by one.  broken = true: cards flip from normal to red.
function playDay(el, broken) {
  $('.day-events', el).innerHTML = DAY.map((d, i) => `
    <div class="ev ${i % 2 ? 'down' : 'up'}" style="left:${dayPos(i)}%">
      <div class="ev-dot"></div>
      <div class="ev-card"><b class="ev-time">${d.t}</b><p class="ev-what">${d.e} ${d.what}</p><span class="ev-tag">${d.tag}</span></div>
    </div>`).join('');
  const evs = $$('.ev', el), clock = $('.day-clock', el);
  clock.textContent = '06:00';
  const SWEEP = 7, START = 2, END = 98;
  const tl = gsap.timeline({ delay: 0.4 });
  tl.from($('.day-line', el), { scaleX: 0, transformOrigin: 'left', duration: 0.8, ease: 'power3.inOut' })
    .fromTo($('.day-marker', el), { left: `${START}%`, autoAlpha: 0 }, { left: `${END}%`, autoAlpha: 1, duration: SWEEP, ease: 'none' });
  evs.forEach((ev, i) => {
    const at = 0.8 + (SWEEP * (dayPos(i) - START)) / (END - START);
    const card = $('.ev-card', ev);
    if (!broken) {
      gsap.set(card, { autoAlpha: 0 });
      tl.fromTo(card, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, at);
    } else {
      tl.to(card, { rotationX: 90, transformPerspective: 600, duration: 0.18, ease: 'power1.in' }, at)
        .call(() => { ev.classList.add('broken'); $('.ev-tag', ev).textContent = `✗ ${DAY[i].after}`; }, null, at + 0.18)
        .to(card, { rotationX: 0, duration: 0.25, ease: 'power1.out' }, at + 0.18);
    }
    tl.call(() => { clock.textContent = DAY[i].t; }, null, at)
      .fromTo($('.ev-dot', ev), { scale: 2.5 }, { scale: 1, duration: 0.5, immediateRender: false }, at);
  });
  tl.call(() => { clock.textContent = '23:00'; });
}

SLIDES.day = { enter(el) { playDay(el, false); } };
SLIDES.dayafter = { enter(el) { playDay(el, true); } };

SLIDES.trapdoor = {
  divisors: [2, 3, 5, 7, 11, 13, 17],
  enter(el) {
    const q1 = $('.q1', el), q2 = $('.q2', el), count = $('.tries-count', el);
    const setSlot = (slot, text, cls) => { slot.textContent = text; slot.className = `slot ${slot === q1 ? 'q1' : 'q2'} ${cls}`; };
    setSlot(q1, '?', 'c-dim');
    setSlot(q2, '?', 'c-dim');
    count.innerHTML = '&nbsp;';
    $('.tries', el).innerHTML = this.divisors.map((d) => `<span class="try">÷ ${d}</span>`).join('');
    const chips = $$('.try', el);
    gsap.set(chips, { autoAlpha: 0, scale: 0.6 });

    // Easy side: the answer just appears.
    const tl = gsap.timeline({ delay: 0.4 });
    tl.from($('.eq-res', el), { autoAlpha: 0, scale: 2, duration: 0.5, ease: 'back.out(2)' });

    // Hard side: try each divisor; every failure stays visible as a red chip.
    this.divisors.forEach((d, i) => {
      const ok = d === 17;
      tl.call(() => { setSlot(q1, d, 'c-amber'); count.textContent = `attempt ${i + 1}…`; }, null, i === 0 ? '+=0.4' : '+=0.15')
        .to(chips[i], { autoAlpha: 1, scale: 1, duration: 0.2 })
        .to(chips[i], ok
          ? { color: '#3dffa2', borderColor: '#3dffa2', backgroundColor: 'rgba(61,255,162,.15)', duration: 0.25 }
          : { color: '#ff4d5e', borderColor: 'rgba(255,77,94,.6)', backgroundColor: 'rgba(255,77,94,.1)', duration: 0.2 }, '+=0.25');
      if (!ok) tl.to(q1, { x: 6, duration: 0.05, repeat: 3, yoyo: true }, '<');
    });

    // Found it: both slots snap to the answer.
    tl.call(() => { setSlot(q1, 17, 'c-green'); setSlot(q2, 23, 'c-green'); count.textContent = `found after ${this.divisors.length} tries`; }, null, '+=0.2')
      .from([q1, q2], { scale: 1.8, duration: 0.6, ease: 'back.out(3)', stagger: 0.1 });
  },
};

SLIDES.toyrsa = {
  init(el) {
    const input = $('.rsa-input', el);
    $('.rsa-go', el).addEventListener('click', () => this.run(el));
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { input.blur(); this.run(el); } });
  },
  run(el) {
    const input = $('.rsa-input', el);
    const m = Math.max(0, Math.min(3232, parseInt(input.value, 10) || 0));
    input.value = m;
    const c = modPow(m, 17, 3233);
    const back = modPow(c, 2753, 3233);
    const [, cBox, mBox] = $$('.rsa-box', el);
    const [op1, op2] = $$('.rsa-op', el);
    gsap.timeline()
      .fromTo(op1, { autoAlpha: 0.3 }, { autoAlpha: 1, duration: 0.3 })
      .add(scramble($('.rsa-c', el), String(c), 1))
      .fromTo(cBox, { scale: 1.15 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
      .fromTo(op2, { autoAlpha: 0.3 }, { autoAlpha: 1, duration: 0.3 })
      .add(scramble($('.rsa-m', el), String(back), 1))
      .fromTo(mBox, { scale: 1.15, borderColor: '#3dffa2' }, { scale: 1, borderColor: 'rgba(140,160,255,.18)', duration: 1.2, ease: 'back.out(3)' });
  },
  enter(el) {
    $('.rsa-input', el).value = 65;
    $('.rsa-c', el).textContent = '—';
    $('.rsa-m', el).textContent = '—';
    gsap.from($$('.key', el), { y: 30, autoAlpha: 0, stagger: 0.15, duration: 0.6 });
    gsap.delayedCall(1.2, () => this.run(el));
  },
};

// A real 2048-bit modulus from a throwaway key generated for this talk (openssl genrsa 2048).
const RSA_2048 = '19350762814161033198385200086345249747268921859705527592826345470193241177783856040955479896464989913479190472092247206757157593051988398738735450336671666303978049963921121184762462186506249023468903213184885608098443856050180016949471563514127931103888657293635118530045530300598692649798470680508489255320559768876330483609001586793522127189441098304242572260735448894124994500893785265053261230647461790330813271497968005700334507462611358524049911978408835210755231305166923645402714134873545261748757828182582631972110921632510354042813214252399554136400590286896198379723892647857642866372382254352286725238271';

SLIDES.bigkey = {
  enter(el) {
    const box = $('.digits', el), count = $('.dc', el);
    box.textContent = '';
    count.textContent = '0';
    const o = { n: 0 };
    gsap.to(o, {
      n: RSA_2048.length, duration: 4, ease: 'power1.in', delay: 0.4,
      onUpdate: () => { const k = Math.round(o.n); box.textContent = RSA_2048.slice(0, k); count.textContent = k; },
    });
  },
  step(n, el) {
    if (n === 1) gsap.from($$('.bars .bar-fill', el), { width: 0, duration: 1.4, stagger: 0.4, ease: 'power3.out' });
  },
};

/* ───────────────────────── Act IV ───────────────────────── */

const SUDOKU = '534678912672195348198342567859761423426853791713924856961537284287419635345286179';
const GIVENS = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';

SLIDES.findcheck = {
  init(el) {
    $('.sudoku', el).innerHTML = '<div></div>'.repeat(81);
  },
  enter(el) {
    const cells = $$('.sudoku div', el);
    cells.forEach((c, i) => { c.textContent = SUDOKU[i]; c.className = GIVENS[i] !== '0' ? 'given' : ''; });
    gsap.from(cells, { autoAlpha: 0, scale: 0.4, duration: 0.3, stagger: { each: 0.006, from: 'random' } });
  },
  step(n, el) {
    const cells = $$('.sudoku div', el);
    if (n === 1) {
      // Verify: sweep every row, column and 3×3 box. Fast.
      const groups = [];
      for (let k = 0; k < 9; k++) groups.push(cells.filter((_, i) => Math.floor(i / 9) === k));
      for (let k = 0; k < 9; k++) groups.push(cells.filter((_, i) => i % 9 === k));
      for (let k = 0; k < 9; k++) groups.push(cells.filter((_, i) => Math.floor(i / 27) * 3 + Math.floor((i % 9) / 3) === k));
      const tl = gsap.timeline();
      groups.forEach((g) => tl.to(g, { backgroundColor: 'rgba(61,255,162,.5)', duration: 0.05 })
        .to(g, { backgroundColor: 'rgba(61,255,162,.1)', duration: 0.1 }));
    }
    if (n === 2) {
      // Find: blank the grid and show a frantic brute-force search.
      const blanks = cells.filter((_, i) => GIVENS[i] === '0');
      gsap.set(cells, { backgroundColor: 'rgba(255,255,255,.02)' });
      gsap.to(blanks, { color: '#ff4d5e', duration: 0.3 });
      gsap.to({}, {
        duration: 0.07, repeat: -1,
        onRepeat: () => blanks.forEach((c) => { c.textContent = Math.random() < 0.6 ? 1 + Math.floor(Math.random() * 9) : ''; }),
      });
    }
  },
};

SLIDES.pnp = {
  enter(el) {
    gsap.from($$('.duo .card', el), { y: 60, autoAlpha: 0, stagger: 0.2, duration: 0.8, ease: 'power3.out' });
    gsap.from($$('.class-name', el), { scale: 0.3, duration: 1, stagger: 0.2, ease: 'elastic.out(1, 0.5)' });
  },
};

SLIDES.complexity = {
  speed: 1,
  init(el) {
    // Fixed city positions (seeded random) so the map looks the same every time.
    let seed = 42;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    this.cities = Array.from({ length: 60 }, () => [20 + rand() * 360, 20 + rand() * 220]);
    $('.slider', el).addEventListener('input', () => { this.update(el); this.resetTsp(el); });
    $('.faster', el).addEventListener('click', () => {
      this.speed = this.speed === 1 ? 1000 : 1;
      this.update(el);
    });
  },
  update(el) {
    const n = +$('.slider', el).value;
    $('.n-out', el).textContent = n;
    const btn = $('.faster', el);
    btn.classList.toggle('on', this.speed > 1);
    btn.textContent = this.speed > 1 ? '⚡ 1000× faster computer: ON' : '⚡ Use a 1000× faster computer';
    const values = { poly: n * n, exp: 2 ** n, fact: factorial(n - 1) / 2 };
    for (const row of $$('.cx-row', el)) {
      const v = values[row.dataset.k];
      const secs = v / (1e9 * this.speed);
      $('.bar-fill', row).style.width = `${Math.max(1.5, Math.min(100, (Math.log10(v) / 80) * 100))}%`;
      $('.cx-v', row).textContent = fmtNum(v);
      const t = $('.cx-t', row);
      t.textContent = fmtTime(secs);
      t.classList.toggle('slow', secs > 3.156e7);
    }
  },
  // ── TSP map: brute-force "search" animation ──
  resetTsp(el) {
    const n = +$('.slider', el).value;
    this.tries = 0;
    this.best = null;
    this.total = fmtNum(factorial(n - 1) / 2);
    $('.tsp-best', el).setAttribute('points', '');
    $('.tsp-cities', el).innerHTML = this.cities.slice(0, n).map(([x, y], i) => (i === 0
      ? `<circle cx="${x}" cy="${y}" r="9" class="tsp-home"/>`
      : `<circle cx="${x}" cy="${y}" r="5" class="tsp-city"/>`)).join('');
  },
  tryRoute(el) {
    const n = +$('.slider', el).value;
    const order = gsap.utils.shuffle([...Array(n - 1).keys()].map((i) => i + 1));
    const route = [0, ...order, 0].map((i) => this.cities[i]);
    let len = 0;
    for (let i = 1; i < route.length; i++) len += Math.hypot(route[i][0] - route[i - 1][0], route[i][1] - route[i - 1][1]);
    const pts = route.map((p) => p.join(',')).join(' ');
    const cur = $('.tsp-cur', el);
    cur.setAttribute('points', pts);
    gsap.fromTo(cur, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.35, ease: 'none' });
    if (!this.best || len < this.best) {
      this.best = len;
      $('.tsp-best', el).setAttribute('points', pts);
    }
    this.tries++;
    $('.tsp-count', el).textContent = `route ${this.tries.toLocaleString('en-US')} of ${this.total}`;
  },
  enter(el) {
    this.speed = 1;
    $('.slider', el).value = 10;
    this.update(el);
    this.resetTsp(el);
    gsap.from($('.tsp', el), { x: -60, autoAlpha: 0, duration: 0.7, ease: 'power3.out' });
    gsap.from($$('.cx-row', el), { x: 50, autoAlpha: 0, stagger: 0.15, duration: 0.6 });
    gsap.to({}, { duration: 0.5, repeat: -1, delay: 0.8, onRepeat: () => this.tryRoute(el) });
  },
};

SLIDES.euler = {
  enter(el) {
    $('.p-label', el).textContent = 'P';
  },
  step(n, el) {
    if (n === 4) gsap.fromTo($('.e-dot', el), { attr: { r: 30 } }, { attr: { r: 11 }, duration: 0.8, ease: 'bounce.out' });
    if (n === 6) {
      // If P = NP: the P circle swallows NP.
      gsap.timeline()
        .to($$('g[data-step="1"] .e-ex, g[data-step="2"] text', el), { autoAlpha: 0, duration: 0.4 })
        .to($('.e-p', el), { attr: { cx: 520, r: 270 }, duration: 1.8, ease: 'power3.inOut' }, '<')
        .to($('.p-label', el), { attr: { x: 520, y: 100 }, duration: 1.8, ease: 'power3.inOut' }, '<')
        .to($('.e-npc', el), { autoAlpha: 0.25, duration: 0.8 }, '<0.6')
        .call(() => { $('.p-label', el).textContent = 'P = NP'; }, null, 1)
        .fromTo($('.e-p', el), { attr: { 'stroke-width': 3 } }, { attr: { 'stroke-width': 10 }, repeat: 3, yoyo: true, duration: 0.25 });
    }
  },
};

/* ───────────────────────── Act V ───────────────────────── */

SLIDES.futures = {
  enter(el) {
    gsap.from($('.future.bad', el), { x: -80, autoAlpha: 0, duration: 0.8, ease: 'power3.out' });
    gsap.from($('.future.good', el), { x: 80, autoAlpha: 0, duration: 0.8, ease: 'power3.out', delay: 0.15 });
  },
};

// Severity ladder: each click reveals a worse discovery; meter, glow and shake escalate.
SLIDES.ladder = {
  levels: [
    { label: 'LOW', color: '#3dffa2', glow: 0 },
    { label: 'MODERATE', color: '#ffc542', glow: 0.12 },
    { label: 'HIGH', color: '#ff8a3d', glow: 0.3 },
    { label: 'SEVERE', color: '#ff4d5e', glow: 0.65 },
  ],
  enter(el) {
    $('.threat-lvl', el).textContent = '—';
    gsap.set($('.threat-lvl', el), { color: '#8891b6' });
    gsap.set($('.threat-bar i', el), { width: '0%' });
    gsap.set($('.lad-vignette', el), { opacity: 0 });
    gsap.from($('.threat', el), { autoAlpha: 0, y: -20, duration: 0.6, delay: 0.3 });
  },
  step(n, el) {
    const lv = this.levels[n - 1];
    const row = $(`.lad-row.l${n}`, el);
    const lvl = $('.threat-lvl', el);
    lvl.textContent = lv.label;
    gsap.fromTo(lvl, { scale: 1.6 }, { scale: 1, color: lv.color, duration: 0.5, ease: 'back.out(3)' });
    gsap.to($('.threat-bar i', el), { width: `${n * 25}%`, backgroundColor: lv.color, boxShadow: `0 0 ${n * 8}px ${lv.color}`, duration: 0.6, ease: 'power3.out' });
    gsap.to($('.lad-vignette', el), { opacity: lv.glow, duration: 0.8 });
    gsap.fromTo($$('.pips i', row).slice(0, n), { scaleY: 0 }, { scaleY: 1, stagger: 0.08, duration: 0.3, delay: 0.3, transformOrigin: 'bottom' });
    if (n === 4) {
      gsap.fromTo($('.ladder', el), { x: -14 }, { x: 0, duration: 0.8, ease: 'elastic.out(1, 0.2)', delay: 0.15 });
      gsap.to(row, { boxShadow: '0 0 60px rgba(255,77,94,.6)', repeat: -1, yoyo: true, duration: 0.8, ease: 'sine.inOut', delay: 0.8 });
      gsap.to($('.lad-vignette', el), { opacity: 0.4, repeat: -1, yoyo: true, duration: 1.2, ease: 'sine.inOut', delay: 0.8 });
    }
  },
};

/* ───────────────────────── Act VI ───────────────────────── */

SLIDES.shor = {
  init(el) {
    $('.seq', el).innerHTML = Array.from({ length: 12 }, (_, x) => `<div><small>x=${x}</small>${2 ** x % 15}</div>`).join('');
  },
  enter(el) {
    const nodes = $$('.cyc-node', el);
    const arm = $('.cyc-arm', el);
    const hop = gsap.timeline({ repeat: -1, delay: 0.6 });
    [90, 180, 270, 360].forEach((r, k) => {
      hop.to(arm, { rotation: r, duration: 0.35, ease: 'power2.inOut' })
        .fromTo(nodes[(k + 1) % 4], { boxShadow: '0 0 50px #ff4d9a' }, { boxShadow: '0 0 0px rgba(0,0,0,0)', duration: 0.45 });
    });
    gsap.from($$('.seq div', el), { autoAlpha: 0, y: 20, stagger: 0.8, duration: 0.3, delay: 0.6 });
  },
};

SLIDES.shelf = {
  init(el) {
    $('.s-axis', el).innerHTML = [0, 10, 20, 30, 40, 50, 60].map((y) => `<span style="left:${(y / 60) * 100}%${y === 60 ? ';transform:translateX(-100%)' : ''}">${y}y</span>`).join('');
    $('.brk', el).addEventListener('input', () => this.update(el));
  },
  update(el) {
    const n = +$('.brk', el).value;
    $('.brk-out', el).textContent = n;
    $('.shelf', el).style.setProperty('--n', n);
    for (const row of $$('.srow[data-y]', el)) {
      const y = +row.dataset.y;
      const risk = y > n;
      $('.s-bar', row).style.width = `${Math.max(0.6, (y / 60) * 100)}%`;
      $('.s-safe', row).style.width = `${risk ? (n / y) * 100 : 100}%`;
      row.classList.toggle('at-risk', risk);
      $('.s-status', row).textContent = risk ? 'AT RISK' : 'safe';
    }
  },
  enter(el) {
    $('.brk', el).value = 10;
    this.update(el);
    gsap.from($$('.s-bar', el), { width: 0, duration: 1.2, stagger: 0.12, ease: 'power3.out', delay: 0.3 });
    gsap.from($('.brk-line', el), { autoAlpha: 0, scaleY: 0, duration: 0.6, delay: 1.2 });
  },
};

SLIDES.pqc = {
  enter(el) {
    gsap.from($$('.pqc', el), { y: 80, autoAlpha: 0, rotationX: -40, stagger: 0.12, duration: 0.8, ease: 'power3.out' });
  },
};

SLIDES.lattice = {
  steps: 3,
  enter(el) {
    const canvas = $('canvas', el), g = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const S = this.S = { mode: '2d', appear: 0, line: 0, rot: 0, chaos: 0 };
    const caps = $$('.cap', el);
    gsap.to(caps[0], { autoAlpha: 1, duration: 0.6, delay: 0.8 });
    gsap.to(S, { appear: 1, duration: 1.6, ease: 'power2.out' });

    // 2D lattice: integer combinations of two skewed basis vectors.
    const b1 = [78, 18], b2 = [30, 70], pts = [];
    for (let i = -30; i <= 30; i++) for (let j = -30; j <= 30; j++) {
      const x = W / 2 + i * b1[0] + j * b2[0], y = H / 2 + i * b1[1] + j * b2[1];
      if (x > -10 && x < W + 10 && y > -10 && y < H + 10) pts.push([x, y, Math.random()]);
    }
    const target = [W / 2 + 41, H / 2 - 29];
    const d2 = (p) => (p[0] - target[0]) ** 2 + (p[1] - target[1]) ** 2;
    const near = pts.reduce((a, p) => (d2(p) < d2(a) ? p : a));

    // 3D lattice: a skewed 7×7×7 block of points.
    const cube = [];
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) for (let k = -3; k <= 3; k++) {
      cube.push([i + 0.35 * j, j + 0.2 * k, k + 0.25 * i]);
    }

    const dot = (x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };

    function draw() {
      g.clearRect(0, 0, W, H);
      if (S.mode === '2d') {
        for (const p of pts) if (p[2] <= S.appear) dot(p[0], p[1], 4, 'rgba(77,226,255,.85)');
        const s = 12 + Math.sin(performance.now() / 180) * 3;
        g.strokeStyle = '#ff4d9a'; g.lineWidth = 4;
        g.beginPath();
        g.moveTo(target[0] - s, target[1]); g.lineTo(target[0] + s, target[1]);
        g.moveTo(target[0], target[1] - s); g.lineTo(target[0], target[1] + s);
        g.stroke();
        if (S.line > 0) {
          g.strokeStyle = '#3dffa2'; g.lineWidth = 3;
          g.beginPath();
          g.moveTo(target[0], target[1]);
          g.lineTo(target[0] + (near[0] - target[0]) * S.line, target[1] + (near[1] - target[1]) * S.line);
          g.stroke();
          dot(near[0], near[1], 9 * S.line, '#3dffa2');
        }
      } else {
        S.rot += 0.006;
        const a = S.rot, b = S.rot * 0.6, scale = 82;
        const proj = cube.map(([x, y, z]) => {
          let X = x * Math.cos(a) - z * Math.sin(a);
          let Z = x * Math.sin(a) + z * Math.cos(a);
          const Y = y * Math.cos(b) - Z * Math.sin(b);
          Z = y * Math.sin(b) + Z * Math.cos(b);
          const jx = (Math.random() - 0.5) * S.chaos * 5, jy = (Math.random() - 0.5) * S.chaos * 5;
          const k = 700 / (700 + Z * scale);
          return [W / 2 + (X + jx) * scale * k, H / 2 + (Y + jy) * scale * k, k, Z];
        }).sort((p, q) => q[3] - p[3]);
        for (const [x, y, k] of proj) dot(x, y, 4.5 * k, `rgba(77,226,255,${Math.min(1, 0.2 + 0.7 * (k - 0.6))})`);
      }
    }
    gsap.ticker.add(draw);
    return () => gsap.ticker.remove(draw);
  },
  step(n, el) {
    const S = this.S, caps = $$('.cap', el);
    const showCap = (i) => {
      gsap.to(caps, { autoAlpha: 0, duration: 0.3 });
      gsap.to(caps[i], { autoAlpha: 1, duration: 0.5, delay: 0.3 });
    };
    if (n === 1) { gsap.to(S, { line: 1, duration: 1, ease: 'power2.out' }); showCap(1); }
    if (n === 2) { S.mode = '3d'; showCap(2); }
    if (n === 3) { gsap.to(S, { chaos: 1, duration: 3, ease: 'power2.in' }); showCap(3); }
  },
};

/* ───────────────────────── Close ───────────────────────── */

SLIDES.closing = {
  init(el) {
    let dots = '';
    for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) {
      dots += `<circle cx="${20 + i * 15 + j * 5}" cy="${112 + j * 15}" r="2.6" fill="#3dffa2" opacity=".8"/>`;
    }
    $('.lat-dots', el).innerHTML = dots;
  },
  enter(el) {
    gsap.timeline()
      .from($('.lock-new', el), { scale: 0.3, rotation: -15, autoAlpha: 0, duration: 1, ease: 'back.out(1.7)' })
      .from($$('.lat-dots circle', el), { scale: 0, transformOrigin: '50% 50%', stagger: { each: 0.008, from: 'random' }, duration: 0.3 }, '-=0.4')
      .from($('.statement', el), { y: 40, autoAlpha: 0, duration: 0.9 }, '-=0.5');
  },
};

/* ───────────────────────── Appendix ───────────────────────── */

SLIDES.appendix = {
  enter(el) {
    gsap.from($$('.appx-card', el), { y: 50, autoAlpha: 0, stagger: 0.07, duration: 0.6, ease: 'power3.out' });
  },
};

SLIDES['appx-symmetric'] = {
  enter(el) {
    gsap.from($$('.tr:not(.th)', el), { x: -40, autoAlpha: 0, stagger: 0.1, duration: 0.5 });
  },
};

// Elliptic-curve point addition on y² = x³ − 2x + 2, drawn on a canvas.
SLIDES['appx-ecc'] = {
  steps: 4,
  enter(el) {
    const canvas = $('canvas', el), g = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const X0 = -2.4, X1 = 2.6, YS = 3.3;                       // visible window
    const sx = (x) => ((x - X0) / (X1 - X0)) * W;
    const sy = (y) => H / 2 - (y * (H / 2)) / YS;
    const f = (x) => x ** 3 - 2 * x + 2;
    const ROOT = -1.7693;                                       // where the curve crosses y = 0

    const P = [-1.5, Math.sqrt(f(-1.5))], Q = [0, Math.sqrt(f(0))];
    const lam = (Q[1] - P[1]) / (Q[0] - P[0]);
    const x3 = lam ** 2 - P[0] - Q[0];
    const R1 = [x3, P[1] + lam * (x3 - P[0])];                 // third intersection
    const R = [x3, -R1[1]];                                     // P + Q (reflected)

    const S = this.S = { curve: 0, pts: 0, line: 0, flip: 0 };
    gsap.to(S, { curve: 1, duration: 1.5, ease: 'power2.inOut', delay: 0.3 });

    // Curve outline: upper branch right→root, then lower branch root→right.
    const pts = [];
    for (let x = X1; x >= ROOT; x -= 0.01) pts.push([x, Math.sqrt(Math.max(0, f(x)))]);
    pts.push([ROOT, 0]);
    for (let x = ROOT; x <= X1; x += 0.01) pts.push([x, -Math.sqrt(Math.max(0, f(x)))]);

    const dot = (p, color, label, a = 1) => {
      g.globalAlpha = a;
      g.fillStyle = color; g.beginPath(); g.arc(sx(p[0]), sy(p[1]), 10, 0, Math.PI * 2); g.fill();
      g.font = '700 26px "Space Grotesk", sans-serif'; g.fillText(label, sx(p[0]) + 16, sy(p[1]) - 14);
      g.globalAlpha = 1;
    };

    function draw() {
      g.clearRect(0, 0, W, H);
      g.strokeStyle = 'rgba(140,160,255,.25)'; g.lineWidth = 1.5;          // axes
      g.beginPath(); g.moveTo(0, sy(0)); g.lineTo(W, sy(0)); g.moveTo(sx(0), 0); g.lineTo(sx(0), H); g.stroke();
      g.strokeStyle = '#a68bff'; g.lineWidth = 4; g.shadowColor = '#a68bff'; g.shadowBlur = 14;
      g.beginPath();
      pts.slice(0, Math.floor(pts.length * S.curve)).forEach(([x, y], i) => (i ? g.lineTo(sx(x), sy(y)) : g.moveTo(sx(x), sy(y))));
      g.stroke(); g.shadowBlur = 0;
      if (S.line > 0) {                                                     // chord through P, Q, R'
        const xa = P[0] - 0.4, xb = P[0] + (R1[0] + 0.4 - P[0]) * S.line;
        g.strokeStyle = '#ffc542'; g.lineWidth = 2.5; g.setLineDash([10, 8]);
        g.beginPath(); g.moveTo(sx(xa), sy(P[1] + lam * (xa - P[0]))); g.lineTo(sx(xb), sy(P[1] + lam * (xb - P[0]))); g.stroke();
        g.setLineDash([]);
        if (S.line > 0.95) dot(R1, '#ffc542', '', 1);
      }
      if (S.flip > 0) {                                                     // reflect R' down to P + Q
        g.strokeStyle = '#3dffa2'; g.lineWidth = 2; g.setLineDash([4, 6]);
        g.beginPath(); g.moveTo(sx(R1[0]), sy(R1[1])); g.lineTo(sx(R[0]), sy(R1[1] + (R[1] - R1[1]) * S.flip)); g.stroke();
        g.setLineDash([]);
        dot([R[0], R1[1] + (R[1] - R1[1]) * S.flip], '#3dffa2', S.flip > 0.95 ? 'P + Q' : '');
      }
      if (S.pts > 0) { dot(P, '#4de2ff', 'P', S.pts); dot(Q, '#4de2ff', 'Q', S.pts); }
    }
    gsap.ticker.add(draw);
    return () => gsap.ticker.remove(draw);
  },
  step(n) {
    const S = this.S;
    if (n === 1) gsap.to(S, { pts: 1, duration: 0.6 });
    if (n === 2) gsap.to(S, { line: 1, duration: 1, ease: 'power2.out' });
    if (n === 3) gsap.to(S, { flip: 1, duration: 0.9, ease: 'power2.inOut' });
  },
};

SLIDES.thanks = {
  enter(el) {
    $('.sources', el).open = false; // sources start collapsed
    gsap.from($$('.center > *', el), { y: 40, autoAlpha: 0, stagger: 0.2, duration: 0.8 });
  },
};

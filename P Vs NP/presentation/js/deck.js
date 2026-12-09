// Slide engine: navigation, step reveals, scaling, HUD and speaker notes.
// Slide-specific animations live in slides.js (the SLIDES object).
(() => {
  const deck = document.getElementById('deck');
  const slides = [...deck.querySelectorAll('.slide')];
  const actLabel = document.getElementById('act-label');
  const counter = document.getElementById('counter');
  const bar = document.getElementById('progress-bar');
  const notes = document.getElementById('notes-panel');
  const indexPanel = document.getElementById('index-panel');
  const indexToggle = document.getElementById('index-toggle');

  // Background glow color per act (first word(s) of data-act before " · ").
  const GLOW = {
    'Cold open': '--red', 'Act I': '--cyan', 'Act II': '--amber', 'Act III': '--violet',
    'Act IV': '--cyan', 'Act V': '--mag', 'Act VI': '--green', 'Close': '--cyan', 'Appendix': '--violet',
  };

  // How each data-anim value enters.
  const REVEAL = {
    up: { y: 40 }, left: { x: -60 }, right: { x: 60 }, pop: { scale: 0.7 }, fade: {},
  };

  let cur = -1;          // current slide index
  let step = 0;          // how many steps revealed on current slide
  let ctx = null;        // gsap.context for the current slide (reverted on leave = clean reset)
  let cleanup = null;    // optional cleanup returned by a slide's enter()

  const mod = (s) => SLIDES[s.dataset.id] || {};
  const totalSteps = (s) => Math.max(
    mod(s).steps || 0,
    ...[...s.querySelectorAll('[data-step]')].map((e) => +e.dataset.step),
  );

  function reveal(el) {
    const from = REVEAL[el.dataset.anim || 'up'] || {};
    const to = { autoAlpha: 1, duration: 0.7, ease: 'power3.out' };
    for (const k in from) to[k] = k === 'scale' ? 1 : 0;
    gsap.fromTo(el, { autoAlpha: 0, ...from }, to);
  }

  function show(i) {
    if (i < 0 || i >= slides.length) return;
    if (cur >= 0) {
      cleanup?.();
      ctx?.revert();
      slides[cur].classList.remove('active');
    }
    cur = i;
    step = 0;
    cleanup = null;
    const s = slides[cur];
    s.classList.add('active');
    ctx = gsap.context(() => {
      gsap.set(s.querySelectorAll('[data-step]'), { autoAlpha: 0 });
      gsap.fromTo(s, { autoAlpha: 0, scale: 0.985 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power2.out' });
      cleanup = mod(s).enter?.(s) || null;
    }, s);
    updateHud();
    history.replaceState(null, '', '#' + (cur + 1));
  }

  function next() {
    const s = slides[cur];
    if (step < totalSteps(s)) {
      step++;
      ctx.add(() => {
        s.querySelectorAll(`[data-step="${step}"]`).forEach(reveal);
        mod(s).step?.(step, s);
      });
    } else {
      show(cur + 1);
    }
  }

  // ← restarts the current slide if it has progressed, otherwise goes to the previous slide.
  function prev() {
    if (step > 0) show(cur);
    else show(cur - 1);
  }

  function updateHud() {
    const s = slides[cur];
    const act = s.dataset.act || '';
    actLabel.textContent = act;
    const glow = GLOW[act.split(' · ')[0]] || '--cyan';
    document.body.style.setProperty('--glow', `var(${glow})`);
    counter.textContent = `${cur + 1} / ${slides.length}`;
    bar.style.width = `${((cur + 1) / slides.length) * 100}%`;
    notes.innerHTML = s.querySelector('.notes')?.innerHTML || '<i>No notes for this slide.</i>';
    indexPanel.querySelectorAll('[data-i]').forEach((b) => b.classList.toggle('current', +b.dataset.i === cur));
  }

  // ── Slide index: right-side sidebar, acts as collapsible groups, with search ──
  const ixList = indexPanel.querySelector('.ix-list');
  const ixSearch = indexPanel.querySelector('.ix-search');
  const titleOf = (s) => s.dataset.title
    || (s.querySelector('h2, h1')?.textContent || s.dataset.id).replace(/\s+/g, ' ').trim();

  function buildIndex() {
    const groups = [];
    slides.forEach((s, i) => {
      const act = s.dataset.act || (i === 0 ? 'Start' : 'End');
      if (!groups.length || groups.at(-1).act !== act) groups.push({ act, items: [] });
      groups.at(-1).items.push(i);
    });
    ixList.innerHTML = groups.map((g) => {
      const [tag, name] = g.act.includes(' · ') ? g.act.split(' · ') : ['', g.act];
      const color = GLOW[g.act.split(' · ')[0]] || '--dim';
      return `<section class="ix-group collapsed" style="--c: var(${color})">
        <button class="ix-act"><i>▸</i>${tag ? `<b>${tag}</b>` : ''}<span>${name}</span><em>${g.items.length}</em></button>
        <div class="ix-items">${g.items.map((i) => `<button data-i="${i}"><em>${i + 1}</em><span>${titleOf(slides[i])}</span></button>`).join('')}</div>
      </section>`;
    }).join('');
    indexPanel.querySelector('.ix-count').textContent = `${slides.length} slides`;
  }

  // Open only the act that holds the current slide.
  function focusCurrentGroup() {
    ixList.querySelectorAll('.ix-group').forEach((g) => g.classList.toggle('collapsed', !g.querySelector('.current')));
    ixList.querySelector('.current')?.scrollIntoView({ block: 'center' });
  }

  // Search by title, slide number or act name; matches show across all acts.
  function filterIndex() {
    const q = ixSearch.value.trim().toLowerCase();
    ixList.querySelectorAll('.ix-group').forEach((g) => {
      const actHit = q && g.querySelector('.ix-act').textContent.toLowerCase().includes(q);
      let any = false;
      g.querySelectorAll('[data-i]').forEach((b) => {
        const hit = !q || actHit || b.textContent.toLowerCase().includes(q);
        b.hidden = !hit;
        any = any || hit;
      });
      g.hidden = !any;
      if (q) g.classList.remove('collapsed');
    });
    if (!q) focusCurrentGroup();
  }

  const isOpen = () => indexPanel.classList.contains('open');
  function toggleIndex(open = !isOpen(), withSearch = false) {
    indexPanel.classList.toggle('open', open);
    indexToggle.classList.toggle('on', open);
    if (open) {
      ixSearch.value = '';
      filterIndex();
      if (withSearch) setTimeout(() => ixSearch.focus(), 60);
    } else {
      ixSearch.blur();
    }
  }
  const jumpTo = (i) => { show(i); toggleIndex(false); };

  // Hover the edge tab to open; leaving the tab and sidebar closes it (unless you're typing a search).
  let hideTimer = null;
  const cancelHide = () => clearTimeout(hideTimer);
  const scheduleHide = () => {
    cancelHide();
    hideTimer = setTimeout(() => { if (document.activeElement !== ixSearch) toggleIndex(false); }, 350);
  };
  indexToggle.addEventListener('mouseenter', () => { cancelHide(); if (!isOpen()) toggleIndex(true); });
  indexToggle.addEventListener('mouseleave', scheduleHide);
  indexPanel.addEventListener('mouseenter', cancelHide);
  indexPanel.addEventListener('mouseleave', scheduleHide);
  indexToggle.addEventListener('click', () => { toggleIndex(true); indexToggle.blur(); }); // touch screens

  indexPanel.addEventListener('click', (e) => {
    const item = e.target.closest('[data-i]');
    if (item) return jumpTo(+item.dataset.i);
    const head = e.target.closest('.ix-act');
    if (head) { head.parentElement.classList.toggle('collapsed'); head.blur(); }
  });
  ixSearch.addEventListener('input', filterIndex);
  ixSearch.addEventListener('keydown', (e) => {
    e.stopPropagation();                                   // don't let typing drive the slides
    if (e.key === 'Escape') toggleIndex(false);
    if (e.key === 'Enter') {
      const first = ixList.querySelector('.ix-group:not([hidden]) [data-i]:not([hidden])');
      if (first) jumpTo(+first.dataset.i);
    }
  });
  document.addEventListener('click', (e) => {             // click outside closes it
    if (isOpen() && !indexPanel.contains(e.target) && !indexToggle.contains(e.target)) toggleIndex(false);
  });

  function fit() {
    const k = Math.min(innerWidth / 1600, innerHeight / 900);
    deck.style.transform = `translate(-50%, -50%) scale(${k})`;
  }

  addEventListener('keydown', (e) => {
    if (e.target.matches?.('input')) {            // typing in a widget: only Escape leaves it
      if (e.key === 'Escape') e.target.blur();
      return;
    }
    const k = e.key;
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1);
    else if (k === 's' || k === 'S') notes.hidden = !notes.hidden;
    else if (k === 'i' || k === 'I') toggleIndex(undefined, true);
    else if (k === 'Escape') toggleIndex(false);
    else if (k === 'f' || k === 'F') {
      document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    }
  });

  // Buttons should not keep focus (Space/Enter would re-click them instead of advancing).
  deck.addEventListener('click', (e) => { e.target.closest('button, summary')?.blur(); });

  // Jump links: <button data-goto="slide-id"> jumps to the slide with that data-id (used by the appendix).
  deck.addEventListener('click', (e) => {
    const link = e.target.closest('[data-goto]');
    if (!link) return;
    const i = slides.findIndex((s) => s.dataset.id === link.dataset.goto);
    if (i >= 0) show(i);
  });

  addEventListener('resize', fit);
  fit();
  slides.forEach((s) => mod(s).init?.(s));
  buildIndex();
  const start = parseInt(location.hash.slice(1), 10);
  show(Number.isFinite(start) ? Math.min(Math.max(start - 1, 0), slides.length - 1) : 0);
})();

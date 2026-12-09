# P vs NP: animated presentation

An animated HTML slide deck built with [GSAP](https://gsap.com). No build step, no install.

## Run it

Open `index.html` in Chrome (or Edge, Safari or Firefox). That's it.

- It works offline: GSAP is bundled in `vendor/`. The fonts load from Google Fonts when online and fall back to system fonts when offline.
- The tweet screenshots come from `../images/`, so keep this folder inside `P Vs NP/`.

## Presenting

| Key | Action |
|---|---|
| `→` `Space` `PageDown` `Enter` | Next step / next slide |
| `←` `PageUp` | Restart current slide (press again for the previous slide) |
| `S` | Toggle speaker notes |
| `I` | Slide index with the search box focused: type a title, act or number, then `Enter`. Or hover the faint tab on the right edge; it hides when the mouse leaves |
| `F` | Fullscreen |
| `Home` / `End` | First / last slide |

- Presentation clickers work, because they send `PageDown`/`PageUp`.
- The URL shows the slide number (`index.html#16`). Reloading keeps your place.
- The deck is designed at 1600×900 and scales to any screen.

**Interactive slides:**
- **Build RSA live:** type any number from 0 to 3232, then press the button or `Enter`. Press `Esc` to leave the input box.
- **Feel the explosion:** drag the slider and toggle the "1000× faster computer" button.

## Appendix (Q&A backup)

Slides 41–49 come after "Thank you" and aren't part of the timed talk.

- **Index (slide 41):** press `→` after "Thank you" to reach it. Each card is a question; click one to jump straight to its answer.
- **Getting back:** "↩ Appendix" (top-right of every appendix slide) returns to the index.
- **Your own jump links:** add `data-goto="<slide data-id>"` to any button.

## Files

```
index.html          all slides (one <section class="slide"> each) + speaker notes
style.css           all styling (theme colors at the top)
js/deck.js          slide engine: keys, steps, scaling, HUD, notes
js/slides.js        per-slide animations and widgets (RSA calculator, slider, lattice…)
js/background.js    drifting prime numbers in the background
vendor/gsap.min.js  GSAP 3.12.5
```

## Editing

**Change text:** edit `index.html`.

**Reveal something on a click:** add `data-step="N"` to any element. It stays hidden until the Nth press of `→`. Choose the entrance with `data-anim="up | left | right | pop | fade"` (default `up`).

```html
<p class="body" data-step="1" data-anim="pop">Appears on the first click</p>
```

**Speaker notes:** put them in `<aside class="notes">…</aside>` inside the slide.

**Add a slide:** copy any `<section class="slide">` and give it a `data-id`. If it needs custom animation, add a matching entry in `js/slides.js`:

```js
SLIDES.myslide = {
  enter(el) { gsap.from($('h2', el), { y: 50, autoAlpha: 0 }); }, // runs when the slide appears
  step(n, el) { /* optional: extra animation on click n */ },
};
```

Animations reset automatically when you leave a slide, so you don't need to undo them.

## Before the talk

- Check the Riemann Hypothesis status again (slide "November 20, 2026"). It is a claim still under review.
- Test on the venue projector at its real resolution, and press `F` for fullscreen.

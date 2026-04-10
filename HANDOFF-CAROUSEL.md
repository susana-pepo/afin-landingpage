# Handoff — Promise section 9:16 carousel

Paste the section below (everything between the `--- START PROMPT ---` lines) into Claude Code from the `/Mamahood` project root. It's self-contained.

---

--- START PROMPT ---

I'm adding a 9:16 editorial photo carousel to the **left column of the `.promise` section** on the landing page. The carousel is meant to inject instant human warmth to the landing page via real photos of mothers / women / cafés / hands. Auto-advancing, with manual control, Spanish kickers overlaid on each slide.

## Read these first, in order — they are not optional

1. `/Mamahood/CLAUDE.md` — project context + key decisions log
2. `/Mamahood/.impeccable.md` — **locked design + motion vocabulary**. Pay particular attention to the "Motion & interaction rules (Emil Kowalski design-engineering pass — LOCKED)" section. Every new button, animation, transition, and interactive state you add below MUST respect those rules. They are not style suggestions.
3. `/Mamahood/landing/AUDIT-STATUS.md` — audit history, skim for context

## What's already been done

I added the carousel config to `landing/js/config.js` in a previous session. Do **not** re-add it — verify it's there with the key `PROMISE_CAROUSEL_SLIDES` (an array of 5 slides) and `PROMISE_CAROUSEL_INTERVAL: 5000`. Each slide has `src` (Unsplash hotlink), `alt`, `kicker` (untranslated Spanish, stays Spanish in all locales), and optional `credit`.

Everything else is untouched.

## What you need to build

### 1. HTML — restructure the promise section in `landing/index.html`

Current structure (around line 219):

```html
<section class="section promise" id="promise">
  <div class="container">
    <p class="section__kicker section__kicker--light ...">la respuesta</p>
    <h2 class="section__title promise__title ...">This is not another Facebook Group.</h2>
    <div class="promise__rows">
      <div class="promise__row ...">...</div>
      <div class="promise__row promise__row--reverse ...">...</div>
      <div class="promise__row ...">...</div>
    </div>
  </div>
</section>
```

Target structure: wrap the existing rows in a new two-column layout. Left column is the carousel, right column is the existing rows.

```html
<section class="section promise" id="promise">
  <div class="container">
    <p class="section__kicker section__kicker--light ...">la respuesta</p>
    <h2 class="section__title promise__title ...">...</h2>

    <div class="promise__layout">
      <!-- LEFT: 9:16 editorial carousel. Slides are injected by JS from CONFIG.PROMISE_CAROUSEL_SLIDES. -->
      <div class="promise__media js-animate">
        <div
          class="promise__carousel"
          id="promise-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Warm editorial moments"
        >
          <div class="promise__carousel-viewport" aria-live="off">
            <!-- Slides injected here by main.js initPromiseCarousel() -->
          </div>
          <div class="promise__carousel-dots" role="tablist" aria-label="Select slide">
            <!-- Dots injected here by main.js -->
          </div>
        </div>
      </div>

      <!-- RIGHT: existing promise rows, unchanged -->
      <div class="promise__content">
        <div class="promise__rows">
          <!-- keep the three existing .promise__row elements exactly as they are -->
        </div>
      </div>
    </div>
  </div>
</section>
```

**Important:**
- Do NOT change the copy inside the rows, the icon iframes, or the i18n keys. They were locked in the 2026-04-09 copy rewrite.
- The carousel viewport + dots are empty in the HTML; main.js will inject them from the config. If JS fails to load, the carousel is silently empty (acceptable fallback — the rows on the right still tell the story).
- Keep the `.promise__row--reverse` class on the middle row. The JS alternating layout still applies inside the right column.

### 2. CSS — append to `landing/css/styles.css`

Add a new block right after the existing `/* ---------- Promise — Full-width Rows ---------- */` block (ends around line 1192). Also add matching desktop + mobile overrides in the existing `@media (min-width: 1024px)` and `@media (max-width: 639px)` blocks near the bottom of the file.

Requirements — these are NON-NEGOTIABLE because they come from `.impeccable.md`:

- **Layout**: Mobile = single column (carousel stacks above content). Desktop (≥ 1024px) = two-column CSS grid, roughly `minmax(280px, 1fr) minmax(0, 1.25fr)` with `gap: clamp(var(--space-xl), 5vw, 80px)`. On desktop, `.promise__media` uses `position: sticky; top: calc(var(--navbar-height) + var(--space-xl)); align-self: start;` so the photos stay in view while the user scrolls the rows.
- **Aspect ratio**: `.promise__carousel` uses `aspect-ratio: 9 / 16;` with `max-width: 380px` on desktop (don't let it dominate the section) and `max-width: min(320px, 78vw)` centred on mobile.
- **Slide crossfade**: each `.promise__slide` is `position: absolute; inset: 0;` with `opacity: 0; transform: scale(1.02); transition: opacity var(--transition-med) var(--ease-out-expo), transform 1.6s var(--ease-out-expo);`. Active slide: `opacity: 1; transform: scale(1);`. The subtle scale is a slow Ken-Burns drift ON the active slide only — ambient warmth, no infinite loop.
- **Image**: `object-fit: cover; width: 100%; height: 100%;` inside `<figure>`.
- **Kicker caption**: absolute-positioned over the photo, bottom-left, `font-family: var(--font-heading); font-style: italic; font-size: clamp(0.95rem, 1.2vw, 1.125rem); color: var(--paper-on-dark); letter-spacing: 0.01em;`. Behind it, a dark-to-transparent gradient overlay (`linear-gradient(to top, oklch(18% 0.018 55 / 0.55), transparent 55%)`) so the caption stays readable on any photo. Wrap the caption in `<figcaption lang="es">`.
- **Dots**: below the carousel, horizontal row, 8px circles. Inactive = `var(--ink-soft)`; active = `var(--clay)` with a gentle `scale(1.15)`. Hit area at least 32×32 via padding. **Focus ring**: `outline: 2px solid var(--clay); outline-offset: 6px; border-radius: 4px;` on `:focus-visible` (matches the existing scroll-indicator pattern). **Press state**: `transform: scale(0.94); transition-duration: 80ms;` on `:active` (small-icon-button rule from `.impeccable.md`).
- **Entry**: the `.promise__media.js-animate` entry is handled by the existing scroll observer in main.js. Use origin `opacity: 0; transform: scale(0.92) translateY(24px);` → peak `opacity: 1; transform: none;`. NEVER `scale(0)` — that's explicitly banned in `.impeccable.md`.
- **Transitions**: NEVER use `transition: all`. Always list explicit properties.
- **Reduced motion**: inside the existing `@media (prefers-reduced-motion: reduce)` block (around line 1995), add rules to kill auto-advance (handled in JS) AND force all slides to `transition: none;` AND kill the Ken-Burns scale. The slides should snap, not crossfade, when reduced motion is on.

### 3. JS — append to `landing/js/main.js`

Add a new `initPromiseCarousel()` function. Call it from `init()`. Requirements:

- **Bail if no carousel or no slides config**: `if (!carousel || !CONFIG.PROMISE_CAROUSEL_SLIDES || CONFIG.PROMISE_CAROUSEL_SLIDES.length === 0) return;`
- **Render from config**: build the slides and dots from `CONFIG.PROMISE_CAROUSEL_SLIDES` into the empty `.promise__carousel-viewport` and `.promise__carousel-dots`. Each slide is a `<figure class="promise__slide" role="group" aria-roledescription="slide" aria-label="N of M">` containing an `<img loading="lazy" decoding="async">` and a `<figcaption class="promise__slide-caption" lang="es">`. First slide gets `is-active`. All others get `aria-hidden="true"`.
- **`goTo(index)`** sets `is-active` on the target slide + dot, updates `aria-selected` + `tabindex` on dots, updates `aria-hidden` on slides. Wrap-around with modulo.
- **`start()` / `stop()`**: auto-advance with `CONFIG.PROMISE_CAROUSEL_INTERVAL` (default 5000ms). NEVER start if `prefers-reduced-motion: reduce` is true. Use `setInterval` stored in a closure variable so `stop()` can clear it.
- **Pause on hover** (`mouseenter` → stop; `mouseleave` → start). **Pause on focus** (`focusin` → stop; `focusout` → start).
- **Pause off-viewport** — mandatory per `.impeccable.md` motion rules: use `IntersectionObserver` with threshold `0.25`. Start when intersecting, stop when not. This is non-negotiable — infinite animations are banned by default in this codebase unless paused off-screen or iteration-capped.
- **Keyboard**: on `keydown` on a dot, `ArrowLeft` → `goTo(current - 1)`, `ArrowRight` → `goTo(current + 1)`, `Home` → `goTo(0)`, `End` → `goTo(last)`. After any key nav, focus the new active dot.
- **Touch swipe**: `touchstart` records `clientX`, `touchend` compares delta. If `Math.abs(dx) > 40`, advance. On touch, stop then restart the timer.
- **Restart timer on manual interaction**: any dot click, keyboard nav, or swipe should `stop()` then `start()` so the user gets a full interval before the next auto-advance.
- Initialize `initPromiseCarousel()` from inside the existing `init()` function, AFTER `initScrollAnimations()` so the entry animation still runs.

### 4. Verification — before finishing

Grep the final code and confirm ALL of these. If any fail, fix and re-check:

1. `grep -n "transition: all" landing/css/styles.css` — MUST return nothing new in the carousel block. (There may be unrelated legacy hits elsewhere, but you MUST NOT add new ones.)
2. `grep -n "scale(0)" landing/css/styles.css` — MUST NOT appear in anything you added. `scale(0.92)` is fine; `scale(0)` is banned.
3. `grep -n "infinite" landing/css/styles.css` — any new `infinite` you add MUST be paired with an IntersectionObserver pause or iteration cap. For the carousel specifically, there should be ZERO new `infinite` declarations — the slide rotation is driven by `setInterval` in JS, not CSS animation.
4. `grep -n "aria-live" landing/index.html` — the carousel viewport uses `aria-live="off"` (not `polite`) because auto-advancing slides would announce constantly and trash the AT experience. The dot group uses `role="tablist"`, not a live region.
5. The `@media (prefers-reduced-motion: reduce)` block explicitly handles the new carousel slides.
6. No hand-rolled inline SVG for icons — if you need any icon (e.g. prev/next arrows), use Phosphor classes like `<i class="ph ph-arrow-left" aria-hidden="true"></i>`. Phosphor is already loaded at `index.html:56`.
7. Open `landing/index.html` in a browser. Verify:
   - Images load from Unsplash
   - Auto-advance works and pauses on hover / off-viewport / reduced-motion
   - Dots are focusable, arrow keys navigate, focus ring is visible
   - Desktop layout is two-column with sticky carousel on the left
   - Mobile layout stacks carousel above rows
   - Lighthouse accessibility still ≥ 95

## Final step: update CLAUDE.md

Add an entry to the **Key Decisions Log** in `/Mamahood/CLAUDE.md` dated `2026-04-09`:

> **Promise section: 9:16 editorial carousel added** — Two-column layout on desktop (carousel left, rows right). 5 Unsplash slides wired via `CONFIG.PROMISE_CAROUSEL_SLIDES` in `config.js` for easy swap. Spanish kicker captions overlaid on each slide (*un martes cualquiera / el café después / el paseo compartido / la primera vez / la risa que no sabías*), untranslated across all locales — matches existing editorial-chrome pattern. Auto-advance 5s with IntersectionObserver pause off-viewport + hover/focus pause + reduced-motion kill. Manual control via dots (focusable + arrow-key nav) and touch swipe. Sticky positioning on desktop so photos stay in view while scrolling the rows. All motion rules from `.impeccable.md` respected (no `transition: all`, no `scale(0)` entry, asymmetric press timing, double-outline focus rings, `aria-live="off"` on auto-advancing viewport, Phosphor icons only).

Also update the **Project Status** table row for "Development" to note the carousel addition.

## Constraints

- Do not touch i18n.js — the kickers stay Spanish via hardcoded `lang="es"` attributes, no new i18n keys needed
- Do not touch the promise rows copy, icons, or iframe animations
- Do not swap or add fonts — Literata + Figtree are locked
- Do not add new CSS color tokens — use existing `--clay`, `--paper`, `--ink`, `--paper-on-dark`, `--moss`
- Do not introduce a carousel library — vanilla JS only, same as the rest of the page
- Keep the two-file copy pattern (HTML + i18n.js) consistent — though since we're not adding new copy strings, this is a non-issue for the carousel itself

--- END PROMPT ---

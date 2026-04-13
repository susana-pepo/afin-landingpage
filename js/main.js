/**
 * Mamahood Landing Page — Main JavaScript
 * Handles: i18n, scroll animations, form submissions, navbar, analytics
 */

(function () {
  'use strict';

  // ---------- State ----------

  let currentLang = CONFIG.DEFAULT_LANGUAGE;

  // Hero SVG is now inlined in the HTML

  // ---------- Analytics ----------

  function track(event, data) {
    const payload = { event, ...data, timestamp: Date.now(), language: currentLang };
    if (CONFIG.ANALYTICS_ENDPOINT) {
      navigator.sendBeacon(CONFIG.ANALYTICS_ENDPOINT, JSON.stringify(payload));
    }
    if (typeof umami !== 'undefined') {
      umami.track(event, data);
    }
    console.log('[Analytics]', event, payload);
  }

  // ---------- i18n ----------

  function detectLanguage() {
    // Check URL hash first
    const hash = window.location.hash.replace('#', '');
    if (CONFIG.SUPPORTED_LANGUAGES.includes(hash)) return hash;

    // Check localStorage
    const stored = localStorage.getItem('mamahood-lang');
    if (stored && CONFIG.SUPPORTED_LANGUAGES.includes(stored)) return stored;

    // Detect from browser
    const browserLang = (navigator.language || '').slice(0, 2).toLowerCase();
    if (CONFIG.SUPPORTED_LANGUAGES.includes(browserLang)) return browserLang;

    return CONFIG.DEFAULT_LANGUAGE;
  }

  function switchLanguage(lang) {
    if (!I18N[lang]) return;

    const prevLang = currentLang;
    currentLang = lang;

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update all data-i18n elements (textContent)
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (I18N[lang][key] !== undefined) {
        el.textContent = I18N[lang][key];
      }
    });

    // Update all data-i18n-placeholder elements
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (I18N[lang][key] !== undefined) {
        el.placeholder = I18N[lang][key];
      } else if (I18N[lang]['hero_input_placeholder']) {
        el.placeholder = I18N[lang]['hero_input_placeholder'];
      }
    });

    // Update language toggle buttons (both navbar and footer)
    document.querySelectorAll('.lang-toggle__btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });

    // Update hero animation iframe (delay to sync with entrance animation)
    var heroAnim = document.getElementById('hero-animation');
    if (heroAnim) {
      var newSrc = 'animations/hero-sequence-' + lang + '.html';
      if (!heroAnim.src || heroAnim.src === 'about:blank' || heroAnim.src === window.location.href) {
        // First load — delay so iframe animations play after container fades in
        setTimeout(function() { heroAnim.src = newSrc; }, 1600);
      } else {
        heroAnim.src = newSrc;
      }
    }

    // Update waitlist counter
    updateWaitlistCounter();

    // (hero-right figure removed — new hero illustrations use pure CSS positioning)

    // Persist
    localStorage.setItem('mamahood-lang', lang);
    window.location.hash = lang === CONFIG.DEFAULT_LANGUAGE ? '' : lang;

    // Track
    if (prevLang !== lang) {
      track('language_switch', { from: prevLang, to: lang });
    }
  }

  // ---------- Navbar Scroll ----------

  function initNavbar() {
    var navbar = document.querySelector('.navbar');
    var scrollThreshold = 50;
    var ticking = false;

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          if (window.scrollY > scrollThreshold) {
            navbar.classList.add('scrolled');
          } else {
            navbar.classList.remove('scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ---------- Scroll Animations ----------

  function initScrollAnimations() {
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');

          // Count-up animation for stat numbers
          if (entry.target.classList.contains('stat')) {
            var numEl = entry.target.querySelector('.stat__number');
            var targetVal = numEl ? numEl.getAttribute('data-stat') : null;
            if (targetVal !== null) {
              animateCounter(numEl, parseInt(targetVal, 10), numEl.getAttribute('data-stat-suffix') || '');
            } else if (numEl) {
              // Text-only stat (e.g. "1 in 5") — fade-in-scale animation
              numEl.classList.add('stat__number--animate-in');
            }
          }

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '-40px' });

    document.querySelectorAll('.js-animate').forEach(function (el) {
      observer.observe(el);
    });

    // How It Works illustration — repeating entrance on scroll
    var illustrationEl = document.querySelector('.how-it-works__illustration');
    if (illustrationEl) {
      var illustObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      }, { threshold: 0.2, rootMargin: '0px 0px -60px 0px' });
      illustObserver.observe(illustrationEl);
    }

    // (Removed 2026-04-09: the .promise__row-icon-wrap repeating-entrance
    //  IntersectionObserver. The Promise section no longer has iframe icon
    //  animations — they were retired in the editorial pass and replaced
    //  with lowercase italic Roman numerals. The .js-animate observer
    //  above already handles the row entry fade-up via .is-visible.)

    // Hero SVG — pause sway + breathe animations when scrolled off-viewport so
    // the composite thread doesn't burn cycles rotating things nobody can see.
    // Reduced-motion already kills the animations via !important in the
    // prefers-reduced-motion block, so this observer is a no-op in that case.
    var heroSvgEl = document.querySelector('.hero-svg');
    if (heroSvgEl) {
      var heroSvgObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            heroSvgEl.classList.remove('is-offscreen');
          } else {
            heroSvgEl.classList.add('is-offscreen');
          }
        });
      }, { threshold: 0 });
      heroSvgObserver.observe(heroSvgEl);
    }

    // Hero device mockup — pause deviceFloat animation off-viewport so the
    // compositor thread doesn't burn cycles translating an invisible device.
    // Same pattern as heroSvgObserver: toggles .is-offscreen on .hero__animation,
    // which pauses .device-frame's deviceFloat via CSS descendant selector.
    var heroAnimationEl = document.querySelector('.hero__animation');
    if (heroAnimationEl) {
      var heroAnimObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            heroAnimationEl.classList.remove('is-offscreen');
          } else {
            heroAnimationEl.classList.add('is-offscreen');
          }
        });
      }, { threshold: 0 });
      heroAnimObserver.observe(heroAnimationEl);
    }

    // Social proof Matisse figures — pause ambient matisseSway/matisseWeightShift off-viewport
    // so the compositor thread doesn't burn cycles translating things nobody sees.
    // Same pattern as heroSvgObserver: toggles .is-offscreen on each figure.
    var spFigures = document.querySelectorAll('.social-proof__figure');
    if (spFigures.length) {
      var spFigureObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-offscreen');
          } else {
            entry.target.classList.add('is-offscreen');
          }
        });
      }, { threshold: 0 });
      spFigures.forEach(function (el) {
        spFigureObserver.observe(el);
      });
    }

    // Recognition Matisse figures — same IO-pause pattern as social proof.
    var recFigures = document.querySelectorAll('.recognition__figure');
    if (recFigures.length) {
      var recFigureObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-offscreen');
          } else {
            entry.target.classList.add('is-offscreen');
          }
        });
      }, { threshold: 0 });
      recFigures.forEach(function (el) {
        recFigureObserver.observe(el);
      });
    }

    // Hero flanking figures (la-que-abraza, la-ronda) — visible only >=1280px.
    // CSS starts them with animation; this observer toggles .is-offscreen to
    // pause the matisseSway/matisseBreathe when scrolled away.
    var heroFlanking = document.querySelectorAll('.hero__figure');
    if (heroFlanking.length) {
      var heroFigureObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-offscreen');
          } else {
            entry.target.classList.add('is-offscreen');
          }
        });
      }, { threshold: 0 });
      heroFlanking.forEach(function (el) {
        heroFigureObserver.observe(el);
      });
    }

    // How It Works figure (la-que-mira) — same .is-offscreen toggle pattern.
    var hiwFigure = document.querySelector('.how-it-works__figure');
    if (hiwFigure) {
      var hiwFigureObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-offscreen');
          } else {
            entry.target.classList.add('is-offscreen');
          }
        });
      }, { threshold: 0 });
      hiwFigureObserver.observe(hiwFigure);
    }

    // Footer figures (la-caminante left + la-que-mira right) — sizing calibrated for this pair. CSS starts
    // animation-play-state: paused; observer switches to running when visible.
    var footerFigures = document.querySelectorAll('.footer__figure');
    if (footerFigures.length) {
      var footerFigureObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
          } else {
            entry.target.style.animationPlayState = 'paused';
          }
        });
      }, { threshold: 0 });
      footerFigures.forEach(function (fig) { footerFigureObserver.observe(fig); });
    }
  }

  // ---------- Navbar Mark Scroll Rotation ----------
  // Micro-interaction: the Afín mark in the navbar rotates slowly as the
  // user scrolls. One full page scroll = 120° rotation (one figure position).
  // Uses requestAnimationFrame-gated passive scroll listener for zero jank.
  // Reduced-motion: skipped entirely.

  function initNavbarMarkScroll() {
    var mark = document.querySelector('.navbar__mark');
    if (!mark) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          var scrollMax = document.documentElement.scrollHeight - window.innerHeight;
          var progress = scrollMax > 0 ? window.scrollY / scrollMax : 0;
          mark.style.setProperty('--scroll-progress', progress);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ---------- Promise Carousel ----------
  //
  // 3:4 editorial photo+video carousel injected into the left column of the
  // .promise section. Slides + dots are rendered from CONFIG.PROMISE_CAROUSEL_SLIDES.
  // Transition: Instagram-style horizontal slide via left + translateX(shift)
  // (see goTo() below for the two-property split that makes wrap-around work).
  // Auto-advance: image slides use setInterval; video slides use a duration-
  // aware setTimeout that fires ~0.4s before the clip's natural end.
  // Paused on: hover, focus, off-viewport, reduced-motion.
  // Keyboard nav (ArrowLeft/Right/Home/End) + touch swipe supported.
  // See .impeccable.md for the motion-rule constraints honored here.

  function initPromiseCarousel() {
    var carousel = document.getElementById('promise-carousel');
    if (!carousel) return;
    if (!CONFIG.PROMISE_CAROUSEL_SLIDES || CONFIG.PROMISE_CAROUSEL_SLIDES.length === 0) return;

    var viewport = carousel.querySelector('.promise__carousel-viewport');
    var dotsEl = carousel.querySelector('.promise__carousel-dots');
    if (!viewport || !dotsEl) return;

    // Create the filmstrip wrapper. Slides live INSIDE this strip; the
    // strip is the only element with `transform` + `transition` in the
    // carousel. Splitting the animated transform onto its own element
    // (instead of putting it on each slide) is what makes wrap-around
    // work — see goTo() for the full reasoning.
    var strip = document.createElement('div');
    strip.className = 'promise__carousel-strip';
    viewport.appendChild(strip);

    // Tiny Roman-numeral helper — used only for pagination labels (max 5
    // slides in config, so this never goes above v). Kept simple on purpose:
    // no lookup tables, no recursion, just the editorial-magazine
    // "i / ii / iii / iv / v" that matches the .promise__dot italic
    // typography. If you ever configure >10 slides, upgrade to a full table.
    function toRoman(n) {
      var map = ['', 'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];
      return map[n] || String(n);
    }

    var slidesConfig = CONFIG.PROMISE_CAROUSEL_SLIDES;
    var interval = CONFIG.PROMISE_CAROUSEL_INTERVAL || 5000;
    var total = slidesConfig.length;
    var current = 0;
    var timer = null;
    var isVisible = false;
    var isHovered = false;
    // --- Filmstrip state ---
    // Each slide is positioned via `left + transform`. The `left` is the
    // slide's base filmstrip position, tracked in slideBases[] and set
    // instantly via inline style (no transition). The `transform` is the
    // shared filmstrip shift applied to every slide in unison, tracked
    // in filmstripShift and set inline via style.transform (transitioned
    // at 1200ms per the CSS rule). Visible position for slide i =
    // slideBases[i] + filmstripShift. See goTo() for the wrap-around
    // trick that uses the two-property split.
    var slideBases = [];
    var filmstripShift = 0;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Render slides ---
    var slideEls = [];
    slidesConfig.forEach(function (slide, index) {
      var fig = document.createElement('figure');
      fig.className = 'promise__slide';
      fig.setAttribute('role', 'group');
      fig.setAttribute('aria-roledescription', 'slide');
      fig.setAttribute('aria-label', (index + 1) + ' of ' + total);
      if (index === 0) {
        fig.classList.add('is-active');
      } else {
        fig.setAttribute('aria-hidden', 'true');
      }

      // Media: <img> OR <video>. Config decides via slide.type === 'video'
      // (default 'image' if absent). Videos must be muted + playsinline to
      // autoplay on iOS/Chrome mobile. They do NOT loop — advance is
      // driven by scheduleVideoAdvance() in start(), which computes the
      // remaining runway from the video's live duration and currentTime
      // and fires a single setTimeout to goTo the next slide ~0.4s before
      // the natural end. Reduced-motion users get the poster frame only
      // — no autoplay, no advance; the carousel stays on the first slide
      // until manual nav.
      var mediaEl;
      if (slide.type === 'video') {
        mediaEl = document.createElement('video');
        mediaEl.src = slide.src;
        mediaEl.muted = true;
        mediaEl.defaultMuted = true;
        mediaEl.playsInline = true;
        mediaEl.setAttribute('playsinline', ''); // iOS Safari legacy attr
        mediaEl.setAttribute('webkit-playsinline', ''); // older iOS
        mediaEl.loop = true;
        mediaEl.controls = false;
        mediaEl.disablePictureInPicture = true;
        // loop=true: the video restarts seamlessly at its natural end
        // instead of freezing on the last frame.  Advance timing is
        // still controlled by scheduleVideoAdvance() — if the timer is
        // late the user sees the video loop (smooth) rather than a
        // frozen still.  preload='auto' on every video so the next
        // slide is ready to play with zero buffering stall.
        mediaEl.preload = 'auto';
        if (slide.poster) mediaEl.poster = slide.poster;
        // Accessible name — <video> has no alt. Use aria-label.
        if (slide.alt) mediaEl.setAttribute('aria-label', slide.alt);

        // No per-video listeners here. Advance scheduling for video slides
        // lives in start() via a single setTimeout based on the video's
        // actual duration + currentTime — simpler to reason about than
        // dispatching on 'ended' or 'timeupdate', and works even when
        // those events are flaky (which they can be with ProRes-sourced
        // re-encodes like ours).
      } else {
        mediaEl = document.createElement('img');
        mediaEl.src = slide.src;
        mediaEl.alt = slide.alt || '';
        // First slide eager-loads so scroll-into-Promise never shows an
        // empty placeholder frame. We intentionally do NOT set
        // fetchpriority="high" — that would compete with the hero SVG /
        // hero LCP for bandwidth, and the Promise section is the *second*
        // screen, not the first. Eager without priority = preloads after
        // the hero wins its race.
        if (index === 0) {
          mediaEl.loading = 'eager';
        } else {
          mediaEl.loading = 'lazy';
        }
        mediaEl.decoding = 'async';
      }
      fig.appendChild(mediaEl);

      // Photographer credit — editorial convention, borrows no visual weight.
      // Rendered as a real anchor when we have a URL (so readers can follow
      // the photographer), else plain span. Only shown if config supplies
      // slide.credit.name — slides 3-5 currently have credit: null.
      if (slide.credit && slide.credit.name) {
        var creditEl;
        if (slide.credit.url) {
          creditEl = document.createElement('a');
          creditEl.href = slide.credit.url;
          creditEl.target = '_blank';
          creditEl.rel = 'noopener noreferrer';
        } else {
          creditEl = document.createElement('span');
        }
        creditEl.className = 'promise__slide-credit';
        creditEl.textContent = slide.credit.name;
        creditEl.setAttribute('aria-label', 'Photograph by ' + slide.credit.name);
        fig.appendChild(creditEl);
      }

      if (slide.kicker) {
        var cap = document.createElement('figcaption');
        cap.className = 'promise__slide-caption';
        cap.setAttribute('lang', 'es'); // Spanish forever — no i18n auto-translate
        cap.textContent = slide.kicker;
        fig.appendChild(cap);
      }

      // Set the initial filmstrip base position on the figure BEFORE
      // appendChild so the first paint already has the slide at the
      // right place — no visible cascade from the CSS defaults. Slide 0
      // lands at left:0, slide 1 at left:100%, etc. The strip's
      // transform stays at 0% initially; visible position = left + 0.
      // No transform is set on the slide itself — all motion lives on
      // .promise__carousel-strip via its CSS transition.
      var baseLeft = index * 100;
      slideBases.push(baseLeft);
      fig.style.left = baseLeft + '%';

      strip.appendChild(fig);
      slideEls.push(fig);
    });

    // --- Render pagination (italic Roman numerals, not circles) ---
    // WAI-ARIA tablist with horizontal orientation so AT announces the
    // correct arrow-key direction (← →, not ↑ ↓).
    dotsEl.setAttribute('aria-orientation', 'horizontal');
    var dotEls = [];
    slidesConfig.forEach(function (slide, index) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'promise__dot';
      dot.setAttribute('role', 'tab');
      // aria-label uses Arabic digits for screen-reader clarity — "i / ii"
      // read aloud by AT as "eye" or "two-eye" which is useless.
      dot.setAttribute('aria-label', 'Slide ' + (index + 1) + ' of ' + total);
      dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      dot.setAttribute('tabindex', index === 0 ? '0' : '-1');
      // Visible label: italic lowercase Roman numeral. Marked aria-hidden on
      // an inner span so AT reads the button's aria-label ("Slide 3 of 5"),
      // not the numeral text.
      var numeral = document.createElement('span');
      numeral.setAttribute('aria-hidden', 'true');
      numeral.textContent = toRoman(index + 1);
      dot.appendChild(numeral);
      if (index === 0) dot.classList.add('is-active');

      dot.addEventListener('click', function (e) {
        viewport.setAttribute('aria-live', 'polite');
        goTo(index);
        setTimeout(function () { viewport.setAttribute('aria-live', 'off'); }, 1500);
        // Mouse clicks: the user deliberately navigated — resume
        // auto-advance.  Two things block canAdvance() at this point:
        //   1. Focus is on the dot → blur() releases it.
        //   2. Mouse is inside the carousel → isHovered is true.
        // Clear both, then call start() to set the timer.  Hover-
        // pause re-engages on the next mouseenter (leave + re-enter).
        // Keyboard clicks (Enter/Space, e.detail===0) keep focus for
        // continued arrow-key navigation — auto-advance stays paused
        // until the user tabs away.
        if (e.detail > 0) {
          this.blur();
          isHovered = false;
          start();
        }
      });

      dot.addEventListener('keydown', function (e) {
        var handled = true;
        if (e.key === 'ArrowLeft') goTo(current - 1);
        else if (e.key === 'ArrowRight') goTo(current + 1);
        else if (e.key === 'Home') goTo(0);
        else if (e.key === 'End') goTo(total - 1);
        else handled = false;
        if (handled) {
          viewport.setAttribute('aria-live', 'polite');
          setTimeout(function () { viewport.setAttribute('aria-live', 'off'); }, 1500);
          e.preventDefault();
          dotEls[current].focus();
        }
      });

      dotsEl.appendChild(dot);
      dotEls.push(dot);
    });

    // --- Video lifecycle helpers ---
    // Keep inactive videos paused (GPU / battery savings) and only the
    // active slide's video playing — and only when we're on-viewport and
    // not in reduced-motion mode. play() returns a Promise that can reject
    // (interrupted by pause/load), so we swallow rejections silently.
    function pauseVideoOn(slideEl) {
      var v = slideEl && slideEl.querySelector('video');
      if (v && !v.paused) v.pause();
    }

    function playVideoOn(slideEl) {
      if (reducedMotion) return;
      if (!isVisible) return;
      var v = slideEl && slideEl.querySelector('video');
      if (!v) return;
      // Rewind to 0 for a fresh impression on slide entry.  With
      // loop=true the video never reaches 'ended', but it may be
      // mid-loop from a previous visit.  try/catch because some
      // browsers throw if the video hasn't loaded any data yet.
      // Call play() synchronously — waiting for 'seeked' can hang
      // if the event never fires (network stall, decode lag).
      try { v.currentTime = 0; } catch (e) {}
      var p = v.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }

    // --- Navigate ---
    // Uses a TWO-ELEMENT positioning split to handle wrap-around
    // reliably. See CSS .promise__carousel-strip block for the full doc.
    //
    // BACKGROUND — why the earlier fixes failed:
    //
    //   (attempt 1) Filmstrip formula `(i - current) * 100%` on every
    //   slide. Works for 0→1→2→3→4 but breaks 4→0: every slide travels
    //   +400% and slides 1–3 flash across the viewport during the
    //   1200ms settle. Looks like "freeze after the last slide".
    //
    //   (attempt 2) Imperative offsets via --slide-offset + same-tick
    //   `transition: 'none'` reset. Chrome coalesces same-tick style
    //   changes and the transition often doesn't fire. Slide sticks
    //   at the entry side, video "freezes".
    //
    //   (attempt 3) Same imperative approach but defer the transition
    //   trigger into rAF. Also unreliable — rAF runs during the
    //   frame's render step AFTER CSS transitions have been processed.
    //
    //   (attempt 4) Two CSS properties (`left` instant + `transform`
    //   transitioned) on the SAME slide element in the same tick.
    //   Produced "blank then frozen 1": Chrome's style-change
    //   processing for transform transitions appears to coalesce
    //   with the simultaneous `left` change on the same element,
    //   skipping the transition entirely. The slide jumps to the
    //   end state without animating, and if its video isn't ready,
    //   the user sees nothing.
    //
    // CURRENT APPROACH — split the two properties across two ELEMENTS:
    //
    //   .promise__carousel-strip — wraps all slides. The ONLY element
    //     in the carousel with a CSS `transition` (transform 1200ms).
    //     JS sets style.transform = translateX(filmstripShift%) on
    //     this element on every navigation. The transition fires
    //     reliably because nothing else changes on the strip.
    //
    //   .promise__slide — each slide has its own style.left controlling
    //     its position INSIDE the strip. JS sets style.left only when
    //     a wrap requires it (slide 0 jumps from left:0 to left:500%
    //     on a forward wrap so it's adjacent to slide 4 in the
    //     filmstrip). The slide has NO transform and NO transition;
    //     left changes are instant.
    //
    //   Because the transform and the left change happen on TWO
    //   DIFFERENT elements, the browser's style-change processing
    //   for each is fully independent. The transform transition on
    //   the strip is never affected by the slide's left teleport.
    //
    //   For the wrap 4→0:
    //     • Before: strip transform=-400%, slide 0 left=0%, slide 4 left=400%
    //     • Tick: strip transform → -500% (animated 1200ms)
    //              slide 0 left → 500% (instant teleport, no animation)
    //     • Strip's transition starts from -400% (before-change value)
    //       and animates to -500%
    //     • At t=0 of transition: visible(slide 0) = 500 + (-400) = 100%
    //     • At t=1200:           visible(slide 0) = 500 + (-500) = 0%
    //     • Slide 0 animates from +100% → 0% (enters from right) ✓
    //     • Slide 4: visible 0 → -100, exits left ✓
    //     • Slides 1–3: left unchanged, visible stays offscreen left
    //
    //   For non-wrap adjacent moves (e.g., 0→1 from initial state),
    //   no left teleport is needed. The strip animates by -100% and
    //   all slides slide left together via the strip's transform.
    //
    // Direction is computed from the RAW (pre-modulo) index so the
    // auto-advance wrap goTo(current + 1) with current = total-1 gives
    // raw = total > current → forward:
    //
    //   goTo(current + 1) with current=4 → raw=5  > 4 → forward  (4→0 wrap)
    //   goTo(current - 1) with current=0 → raw=-1 < 0 → backward (0→4 wrap)
    //   goTo(3) from current=0 → raw=3 > 0 → forward (dot click)
    //   goTo(0) from current=3 → raw=0 < 3 → backward
    function goTo(index) {
      var rawIndex = index; // preserve sign for direction detection
      var next = ((rawIndex % total) + total) % total; // safe modulo
      if (next === current) return;

      // --- Normalize filmstrip after a previous wrap ---
      // Wraps (4→0 or 0→4) teleport one slide's `left` and shift the
      // strip far from canonical.  Without a reset the accumulated shift
      // means non-teleported slides land hundreds-of-percent off-screen
      // → blank viewport + frozen videos.  Snap every slide back to its
      // canonical position (strip at −current×100%, slides at i×100%)
      // without transition, force a reflow to commit the snap, then
      // re-enable the transition so the real animation below fires
      // cleanly from the committed "before" value.
      var canonicalShift = -(current * 100);
      if (filmstripShift !== canonicalShift) {
        strip.style.transition = 'none';
        filmstripShift = canonicalShift;
        strip.style.transform = 'translateX(' + filmstripShift + '%)';
        for (var i = 0; i < total; i++) {
          slideBases[i] = i * 100;
          slideEls[i].style.left = (i * 100) + '%';
        }
        // Double reflow: first commits the snap with transition=none,
        // second commits the re-enabled transition BEFORE the new
        // transform value is set later in this function.  Without the
        // second reflow, Safari can coalesce the transition re-enable
        // with the upcoming transform change and skip the animation.
        void strip.offsetHeight;
        strip.style.transition = '';
        void strip.offsetHeight;
      }

      pauseVideoOn(slideEls[current]);

      // --- State updates (classes, aria, tabindex) ---
      slideEls[current].classList.remove('is-active');
      slideEls[current].setAttribute('aria-hidden', 'true');
      dotEls[current].classList.remove('is-active');
      dotEls[current].setAttribute('aria-selected', 'false');
      dotEls[current].setAttribute('tabindex', '-1');

      var nextEl = slideEls[next];
      nextEl.classList.add('is-active');
      nextEl.removeAttribute('aria-hidden');
      dotEls[next].classList.add('is-active');
      dotEls[next].setAttribute('aria-selected', 'true');
      dotEls[next].setAttribute('tabindex', '0');

      // --- Compute the filmstrip shift delta ---
      // Three cases, each with a different shift rule:
      //
      //   (a) Adjacent or wrap: rawIndex === current ± 1. Shift the
      //       strip by 1 step (±100%). This covers auto-advance, touch
      //       swipe, keyboard arrows, clicking the dot immediately
      //       next to the current one, and the wrap cases (4→0
      //       auto-advance gives rawIndex=5=current+1; 0→4 ArrowLeft
      //       gives rawIndex=-1=current-1). For wraps we also need the
      //       slide-`left` teleport below so the incoming slide enters
      //       from the correct side instead of sweeping back across
      //       four viewport widths.
      //
      //   (b) Manual non-adjacent dot click / Home / End: shift the
      //       strip by `(next - current) * -100%` — multiple viewport
      //       widths. This preserves the original carousel's "sweep
      //       through" behavior for jumps that span intermediate
      //       slides. The incoming slide does NOT need a `left`
      //       teleport because its existing base + new shift already
      //       evaluates to 0 visible.
      //
      //   (c) Degenerate next===current case is handled by the early
      //       return at the top of goTo().
      //
      // Why the split matters: in case (b), teleporting the incoming
      // slide to `-shiftNew` would collide with another slide's stale
      // `left` (e.g., 0→3 on a freshly-loaded carousel would teleport
      // slide 3 to left:100, stacking it on top of slide 1 which is
      // already at left:100). The multi-step shift avoids the
      // collision because each slide's unique base + same shift
      // produces unique visible positions.
      var delta;
      if (rawIndex === current + 1) {
        delta = -100; // forward 1 step (adjacent or wrap forward)
      } else if (rawIndex === current - 1) {
        delta = 100;  // backward 1 step (adjacent or wrap backward)
      } else {
        delta = -(next - current) * 100; // manual multi-step jump
      }
      var shiftNew = filmstripShift + delta;
      var isWrap = (rawIndex === current + 1 && current === total - 1) ||
                   (rawIndex === current - 1 && current === 0);

      // --- Teleport the incoming slide's `left` (wrap case only) ---
      // For wraps, the natural `left` of the incoming slide is on the
      // wrong side of the strip — slide 0 is at left:0 but the strip
      // is shifted -400% (just before the 4→0 wrap), so visible would
      // be -400% (far off left) instead of +100% (just off right). We
      // teleport slide 0's left to -shiftNew (e.g. 500% for a forward
      // wrap), which after the strip's transition settles at
      // visible = newLeft + shiftNew = 0%.
      //
      // Crucially, the slide's `left` change happens on the SLIDE
      // element while the animated `transform` change happens on the
      // STRIP element (below). They are TWO DIFFERENT elements, so
      // the browser's style-change processing for the strip's
      // transform transition is completely independent of the slide's
      // instant `left` update. This is why this version works where
      // earlier same-element same-tick attempts failed.
      //
      // For non-wrap moves the incoming slide's existing base already
      // satisfies `base + shiftNew = 0`, and this assignment is a
      // no-op (newLeft equals slideBases[next]).
      if (isWrap) {
        var newLeft = -shiftNew;
        slideBases[next] = newLeft;
        nextEl.style.left = newLeft + '%';
      }

      // --- Animate the strip ---
      // The strip is the only element with a CSS `transition` rule.
      // Setting its inline transform here triggers a smooth animation
      // from the previous shift value to the new one. All slides move
      // with the strip, so each slide's visible position interpolates
      // from `slide.left + oldShift` to `slide.left + newShift`.
      filmstripShift = shiftNew;
      strip.style.transform = 'translateX(' + shiftNew + '%)';

      current = next;
      // start() schedules the next auto-advance (interval for image
      // slides, duration-aware setTimeout for video slides). A lingering
      // timer from the previous slide is cleared by stop() inside start().
      start();
    }

    // --- Auto-advance ---
    // Single "can we advance right now?" predicate shared by start() and the
    // video 'ended' handler. Keeps the pause rules (reduced-motion, off-
    // viewport, hover, focus) in one place.
    function canAdvance() {
      if (reducedMotion) return false;
      if (!isVisible) return false;
      if (isHovered) return false;
      if (carousel.contains(document.activeElement)) return false;
      return true;
    }

    function start() {
      stop();
      // (Re)start playback on the active slide's video.  With loop=true,
      // videos never reach 'ended' — they loop seamlessly, so the old
      // "detect ended while paused" fast-path is gone.
      playVideoOn(slideEls[current]);
      if (!canAdvance()) return;
      if (slidesConfig[current].type !== 'video') {
        timer = setInterval(function () {
          goTo(current + 1);
        }, interval);
      } else {
        scheduleVideoAdvance();
      }
    }

    // Schedule the auto-advance for the current video slide. Reads the
    // video's live duration + currentTime to compute the remaining
    // runway, sets a setTimeout, and handles the case where metadata
    // isn't loaded yet by waiting for loadedmetadata then rescheduling.
    // A hard 12s safety timer is installed in the meantime so a stalled
    // metadata fetch can never hang the carousel forever.
    function scheduleVideoAdvance() {
      var slideIndexAtSchedule = current;
      var v = slideEls[current] && slideEls[current].querySelector('video');
      if (!v) {
        // Shouldn't happen on a video slide, but fall back to the image
        // interval so we always advance.
        timer = setTimeout(function () { goTo(current + 1); }, interval);
        return;
      }

      function armTimer() {
        // Guard: if we've navigated away since this was scheduled (manual
        // dot click during metadata load), bail out.
        if (current !== slideIndexAtSchedule) return;
        stop();
        var d = v.duration;
        if (!isFinite(d) || d <= 0) {
          // Metadata still not available — use a conservative 10s default
          // and let the user see whatever the video renders.
          d = 10;
        }
        var remaining = d - v.currentTime - 0.4;
        // Never schedule less than 500ms out — handles the edge case
        // where we entered the slide with a video already near its end.
        if (remaining < 0.5) remaining = 0.5;
        timer = setTimeout(function () {
          goTo(current + 1);
        }, remaining * 1000);
      }

      if (isFinite(v.duration) && v.duration > 0) {
        armTimer();
      } else {
        // Metadata not loaded yet. Install a 12s safety while we wait
        // for the metadata event, then replace the safety with a real
        // duration-aware timer once we know the video's length.
        timer = setTimeout(function () { goTo(current + 1); }, 12000);
        v.addEventListener('loadedmetadata', armTimer, { once: true });
      }
    }

    // (Removed 2026-04-10: the old updateSlideOffsets() function used the
    // filmstrip formula `(index - current) * 100%` on every slide. It
    // worked for adjacent moves but broke wrap-around — going 4→0 made
    // every slide travel four viewport widths and slides 1–3 flashed
    // across the viewport. Two attempts at fixing it with same-tick
    // transition resets and rAF-deferred transition triggers also
    // failed due to style-change coalescing. The current goTo() uses a
    // two-property split instead: `left` (not transitioned, used for
    // instantaneous teleports) and `transform` (transitioned, used for
    // the shared filmstrip shift). See the long comment on goTo() for
    // the full story.)

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    // --- Post-transition cleanup ---
    // After every completed slide transition, snap all positions back to
    // canonical so the filmstrip never accumulates drift.  This runs
    // AFTER the animation is visually done, so it's invisible.  The
    // goTo() normalization is the safety net for interrupted transitions
    // (where transitionend never fires).
    strip.addEventListener('transitionend', function (e) {
      if (e.target !== strip || e.propertyName !== 'transform') return;
      var canonicalShift = -(current * 100);
      if (filmstripShift === canonicalShift) return;
      strip.style.transition = 'none';
      filmstripShift = canonicalShift;
      strip.style.transform = 'translateX(' + filmstripShift + '%)';
      for (var i = 0; i < total; i++) {
        slideBases[i] = i * 100;
        slideEls[i].style.left = (i * 100) + '%';
      }
      void strip.offsetHeight;
      strip.style.transition = '';
    });

    function restart() {
      stop();
      start();
    }

    // --- Pause on hover ---
    // Track isHovered so canAdvance() (used by the video 'ended' handler) can
    // hold an auto-advance until mouseleave, mirroring the timer pause
    // behavior for image slides.
    carousel.addEventListener('mouseenter', function () {
      isHovered = true;
      stop();
    });
    carousel.addEventListener('mouseleave', function () {
      isHovered = false;
      start();
    });

    // --- Pause on focus ---
    // Use relatedTarget on focusout so tab-between-dots doesn't flicker
    // stop/start on every keystroke — we only resume when focus actually
    // leaves the carousel region.
    carousel.addEventListener('focusin', stop);
    carousel.addEventListener('focusout', function (e) {
      if (!carousel.contains(e.relatedTarget)) start();
    });

    // --- Touch swipe (40px threshold) ---
    var touchStartX = null;
    carousel.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
      }
    }, { passive: true });
    carousel.addEventListener('touchend', function (e) {
      if (touchStartX === null) return;
      var endX = e.changedTouches[0].clientX;
      var dx = endX - touchStartX;
      if (Math.abs(dx) > 40) {
        goTo(dx < 0 ? current + 1 : current - 1);
      }
      touchStartX = null;
    }, { passive: true });

    // --- Off-viewport pause (mandatory per .impeccable.md motion rules) ---
    // Standalone observer — NOT inside initScrollAnimations() because that
    // function early-returns on reduced motion, but we still need pause/resume
    // for non-reduced-motion users regardless of entry-animation state.
    // Off-viewport also pauses the active-slide video (GPU + battery); hover
    // and focus do NOT, because a user lingering on the carousel still
    // wants video motion, just not the auto-advance snatching it away.
    if ('IntersectionObserver' in window) {
      var vizObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            start();
          } else {
            stop();
            pauseVideoOn(slideEls[current]);
          }
        });
      }, { threshold: 0.25 });
      vizObserver.observe(carousel);
    } else {
      // Fallback: assume visible
      isVisible = true;
      start();
    }
  }

  function animateCounter(el, target, suffix) {
    var duration = 850;
    var startTime = null;
    var startVal = 0;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = current + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  // ---------- Scroll Depth Tracking ----------

  function initScrollDepthTracking() {
    var milestones = [25, 50, 75, 100];
    var reached = {};
    // Cache scrollHeight outside the scroll handler so we don't force a layout
    // recalc on every scroll event. Recompute on resize and after full load
    // (fonts/images may shift layout after DOMContentLoaded).
    var scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

    function updateScrollHeight() {
      scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    }

    window.addEventListener('resize', updateScrollHeight, { passive: true });
    window.addEventListener('load', updateScrollHeight);

    window.addEventListener('scroll', function () {
      if (scrollHeight <= 0) return;
      var percent = Math.round((window.scrollY / scrollHeight) * 100);

      milestones.forEach(function (m) {
        if (percent >= m && !reached[m]) {
          reached[m] = true;
          track('scroll_depth', { depth: m });
        }
      });
    }, { passive: true });
  }

  // ---------- Form Handling ----------

  function initForms() {
    var forms = document.querySelectorAll('.waitlist-form');
    forms.forEach(function (form) {
      form.addEventListener('submit', handleFormSubmit);
    });

    // Track form focus
    document.querySelectorAll('.waitlist-form__input[type="email"]').forEach(function (input) {
      input.addEventListener('focus', function () {
        var section = input.closest('.hero') ? 'hero' : 'cta';
        track('form_focus', { section: section });
      }, { once: true });
    });
  }

  function handleFormSubmit(e) {
    e.preventDefault();

    var form = e.target;
    var emailInput = form.querySelector('input[type="email"]');
    var errorEl = form.querySelector('.waitlist-form__error');
    var submitBtn = form.querySelector('.btn--primary');
    var section = form.closest('.hero') ? 'hero' : 'cta';
    var email = emailInput.value.trim();

    // Honeypot check — bots fill the hidden "website" field, real users don't.
    // Silently show success so the bot thinks it worked.
    var honeypot = form.querySelector('input[name="website"]');
    if (honeypot && honeypot.value) {
      showFormSuccess(form, section, 'new');
      return;
    }

    // Clear previous errors
    emailInput.classList.remove('has-error', 'shake');
    if (errorEl) errorEl.textContent = '';

    // Validate
    if (!email) {
      showFormError(emailInput, errorEl, I18N[currentLang].form_error_empty);
      track('form_error', { section: section, error: 'empty' });
      return;
    }

    if (!isValidEmail(email)) {
      showFormError(emailInput, errorEl, I18N[currentLang].form_error_invalid);
      track('form_error', { section: section, error: 'invalid' });
      return;
    }

    // Collect optional field (only in CTA form)
    var optionalAnswer = '';
    var textarea = form.querySelector('.waitlist-form__textarea');
    if (textarea) {
      optionalAnswer = textarea.value.trim().slice(0, 1000);
    }

    // Submit
    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;

    var submissionData = {
      email: email,
      language: currentLang,
      optional_answer: optionalAnswer,
      section: section,
    };

    if (CONFIG.FORM_ENDPOINT) {
      fetch(CONFIG.FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData),
      })
        .then(function (res) {
          if (res.status === 429) {
            submitBtn.classList.remove('is-loading');
            submitBtn.disabled = false;
            showFormError(emailInput, errorEl, I18N[currentLang].form_error_rate_limit);
            track('form_error', { section: section, error: 'rate_limit' });
            return;
          }
          if (!res.ok) throw new Error('Network response was not ok');
          return res.json();
        })
        .then(function (data) {
          if (!data) return; // 429 already handled above
          var status = data.status || 'new';
          showFormSuccess(form, section, status);
          track('form_submit', {
            section: section,
            status: status,
            has_optional_answer: optionalAnswer.length > 0,
          });
        })
        .catch(function () {
          submitBtn.classList.remove('is-loading');
          submitBtn.disabled = false;
          showFormError(emailInput, errorEl, I18N[currentLang].form_error_network);
        });
    } else {
      // Console-only mode (no backend configured)
      console.log('[Waitlist Signup]', submissionData);
      setTimeout(function () {
        showFormSuccess(form, section, 'new');
      }, 400);
      track('form_submit', {
        section: section,
        status: 'new',
        has_optional_answer: optionalAnswer.length > 0,
      });
    }
  }

  function showFormError(input, errorEl, message) {
    input.classList.add('has-error');
    if (errorEl) errorEl.textContent = message;

    // Trigger shake animation
    void input.offsetWidth; // force reflow
    input.classList.add('shake');
    input.addEventListener('animationend', function () {
      input.classList.remove('shake');
    }, { once: true });
  }

  function showFormSuccess(form, section, status) {
    var successEl = document.getElementById(section === 'hero' ? 'hero-form-success' : 'cta-form-success');

    // Set the correct message: new signup vs. already on the list
    if (successEl) {
      var messageEl = successEl.querySelector('.form-success__message');
      if (messageEl) {
        var messageKey = status === 'existing' ? 'form_already' : 'form_success';
        messageEl.textContent = I18N[currentLang][messageKey];
      }
    }

    // Hide the sticky CTA bar on success
    var stickyCta = document.getElementById('sticky-cta');
    if (stickyCta) {
      stickyCta.style.transition = 'opacity 240ms cubic-bezier(0.16, 1, 0.3, 1), transform 240ms cubic-bezier(0.16, 1, 0.3, 1)';
      stickyCta.style.opacity = '0';
      stickyCta.style.transform = 'translateY(8px)';
      stickyCta.style.pointerEvents = 'none';
      setTimeout(function () { stickyCta.style.display = 'none'; }, 240);
    }

    // Exit the form fast (240ms) so the celebratory success state lands sooner.
    // Per Emil: "exit should be snappier than entry" — entry is 320ms + 160ms stagger.
    form.style.transition = 'opacity 240ms cubic-bezier(0.16, 1, 0.3, 1), transform 240ms cubic-bezier(0.16, 1, 0.3, 1)';
    form.style.opacity = '0';
    form.style.transform = 'translateY(-4px)';
    form.style.pointerEvents = 'none';

    setTimeout(function () {
      form.style.display = 'none';
      if (successEl) {
        successEl.classList.add('is-visible');

        // Redirect to the post-signup survey after a brief pause
        // so the user sees the success confirmation before navigating.
        if (status !== 'existing') {
          setTimeout(function () {
            window.location.href = 'https://form.jotform.com/261026207448049';
          }, 1800);
        }

        // "Add another email" — reset form so a second signup can happen
        var addBtn = successEl.querySelector('.form-success__add-another');
        if (addBtn) {
          addBtn.addEventListener('click', function () {
            successEl.classList.remove('is-visible');
            form.reset();
            form.style.display = '';
            form.style.opacity = '';
            form.style.transform = '';
            form.style.pointerEvents = '';
            var submitBtn = form.querySelector('.btn--primary');
            if (submitBtn) { submitBtn.classList.remove('is-loading'); submitBtn.disabled = false; }
            form.querySelector('input[type="email"]').focus();
          }, { once: true });
        }
      }
    }, 240);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
  }


  // ---------- Language Toggle ----------

  function initLanguageToggle() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.lang-toggle__btn');
      if (!btn) return;
      var lang = btn.dataset.lang;
      if (lang && lang !== currentLang) {
        switchLanguage(lang);
      }
    });
  }

  // ---------- Waitlist Counter ----------

  function updateWaitlistCounter() {
    var counterEl = document.getElementById('waitlist-counter');
    if (!counterEl) return;

    var count = CONFIG.WAITLIST_COUNT;

    if (count === 0) {
      counterEl.style.display = 'none';
      return;
    }

    counterEl.style.display = '';

    var text = '';
    if (count >= 1 && count < 20) {
      text = I18N[currentLang].cta_counter_joining;
    } else if (count >= 20 && count < 1000) {
      text = I18N[currentLang].cta_counter_waiting.replace('{count}', count);
    } else if (count >= 1000) {
      var rounded = Math.floor(count / 1000) * 1000;
      text = I18N[currentLang].cta_counter_over.replace('{count}', rounded.toLocaleString());
    }

    counterEl.innerHTML = text.replace(/(\d[\d,.]*)/, '<span class="waitlist-counter__number">$1</span>');
  }

  // ---------- Smooth Scroll for Anchor Links ----------

  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // ---------- Sticky CTA (mobile) ----------

  function initStickyCTA() {
    var stickyCTA = document.getElementById('sticky-cta');
    var heroForm = document.getElementById('hero-form');
    var ctaSection = document.getElementById('cta');
    var footer = document.querySelector('.footer');
    if (!stickyCTA || !heroForm || !ctaSection) return;

    var heroFormVisible = true;
    var ctaSectionVisible = false;
    var footerVisible = false;

    function updateStickyVisibility() {
      if (!heroFormVisible && !ctaSectionVisible && !footerVisible) {
        stickyCTA.classList.add('is-visible');
      } else {
        stickyCTA.classList.remove('is-visible');
      }
    }

    var heroObserver = new IntersectionObserver(function (entries) {
      heroFormVisible = entries[0].isIntersecting;
      updateStickyVisibility();
    }, { threshold: 0 });

    var ctaObserver = new IntersectionObserver(function (entries) {
      ctaSectionVisible = entries[0].isIntersecting;
      updateStickyVisibility();
    }, { threshold: 0 });

    heroObserver.observe(heroForm);
    ctaObserver.observe(ctaSection);

    if (footer) {
      var footerObserver = new IntersectionObserver(function (entries) {
        footerVisible = entries[0].isIntersecting;
        updateStickyVisibility();
      }, { threshold: 0 });
      footerObserver.observe(footer);
    }

    // Handle sticky form submission — delegate to main form logic
    var stickyForm = document.getElementById('sticky-form');
    if (stickyForm) {
      stickyForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var stickyEmail = stickyForm.querySelector('input[type="email"]');
        var heroEmail = heroForm.querySelector('input[type="email"]');
        if (stickyEmail && heroEmail) {
          heroEmail.value = stickyEmail.value;
          heroForm.dispatchEvent(new Event('submit', { cancelable: true }));
        }
      });
    }
  }

  // ---------- Hero Illustration Figures ----------
  // Three editorial margin illustrations (la-ronda, las-caminantes,
  // la-que-abraza) placed via pure CSS positioning. Staggered entry
  // after all hero content has settled (~2s post-load).

  function initHeroFigures() {
    var heroFigures = document.querySelectorAll('.hero__figure');
    if (!heroFigures.length) return;

    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      // Instant visibility, no stagger
      heroFigures.forEach(function(el) { el.classList.add('is-visible'); });
      return;
    }

    // Staggered fade-in: 2.0s base + 200ms per figure
    setTimeout(function() {
      heroFigures.forEach(function(el, i) {
        setTimeout(function() {
          el.classList.add('is-visible');
        }, i * 200);
      });
    }, 2000);
  }

  // ---------- Legal Dialogs ----------

  function closeDialog(dialog) {
    if (!dialog || !dialog.open) return;

    // Reduced-motion: close instantly
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      dialog.close();
      document.body.classList.remove('dialog-open');
      return;
    }

    dialog.classList.add('is-closing');
    dialog.addEventListener('animationend', function handler() {
      dialog.classList.remove('is-closing');
      dialog.close();
      document.body.classList.remove('dialog-open');
      dialog.removeEventListener('animationend', handler);
    }, { once: true });
  }

  function initLegalDialogs() {
    var dialogMap = {
      'footer-link-privacy': 'dialog-privacy',
      'footer-link-impressum': 'dialog-impressum',
      'footer-link-contact': 'dialog-contact'
    };

    // Open: delegate from footer links
    document.addEventListener('click', function (e) {
      var link = e.target.closest('.footer__link');
      if (!link) return;
      var dialogId = dialogMap[link.id];
      if (!dialogId) return;
      e.preventDefault();
      var dialog = document.getElementById(dialogId);
      if (dialog && !dialog.open) {
        dialog.showModal();
        document.body.classList.add('dialog-open');
      }
    });

    // Close: X button
    document.querySelectorAll('.legal-dialog__close').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeDialog(btn.closest('.legal-dialog'));
      });
    });

    // Close: backdrop click (click on <dialog> itself, not inner content)
    document.querySelectorAll('.legal-dialog').forEach(function (dialog) {
      dialog.addEventListener('click', function (e) {
        if (e.target === dialog) {
          closeDialog(dialog);
        }
      });
    });

    // Close: Esc key — intercept for animated exit
    document.querySelectorAll('.legal-dialog').forEach(function (dialog) {
      dialog.addEventListener('cancel', function (e) {
        e.preventDefault();
        closeDialog(dialog);
      });
    });

    // Copy email button
    var copyBtn = document.querySelector('.contact-email-block__copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText('info@afin-app.com').then(function () {
          copyBtn.classList.add('is-copied');
          copyBtn.textContent = I18N[currentLang]['contact_copied'] || 'Copied!';
          var feedback = document.getElementById('copy-feedback');
          if (feedback) feedback.textContent = I18N[currentLang]['contact_copied_feedback'] || '';

          setTimeout(function () {
            copyBtn.classList.remove('is-copied');
            copyBtn.textContent = I18N[currentLang]['contact_copy_btn'] || 'Copy email';
            if (feedback) feedback.textContent = '';
          }, 2000);
        }).catch(function () {
          // Fallback: open mail client
          window.location.href = 'mailto:info@afin-app.com';
        });
      });
    }
  }

  // ---------- Init ----------

  function init() {
    // Mark JS as loaded (enables animations via CSS)
    document.body.classList.add('js-loaded');

    // Animate hero app name — split into staggered characters
    var appName = document.querySelector('.hero__app-name');
    if (appName) {
      var text = appName.textContent;
      appName.textContent = '';
      for (var i = 0; i < text.length; i++) {
        var span = document.createElement('span');
        span.className = 'char';
        span.textContent = text[i] === ' ' ? '\u00A0' : text[i];
        span.style.animationDelay = (0.3 + i * 0.06) + 's';
        appName.appendChild(span);
      }
    }

    // Load hero SVG illustration (replaces placeholder)
    // Hero SVG inlined — no fetch needed

    // Detect and set language
    currentLang = detectLanguage();
    switchLanguage(currentLang);

    // Initialize all modules
    initNavbar();
    initScrollAnimations();
    initPromiseCarousel();
    initScrollDepthTracking();
    initForms();
    initLanguageToggle();
    initSmoothScroll();
    initStickyCTA();
    initHeroFigures();
    initNavbarMarkScroll();
    initLegalDialogs();
    updateWaitlistCounter();

    // Track page view
    track('page_view', {
      viewport: window.innerWidth + 'x' + window.innerHeight,
      referrer: document.referrer || 'direct',
    });
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

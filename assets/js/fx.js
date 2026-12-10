/* CareerTiQ motion layer.
   GSAP + ScrollTrigger + SplitText drive everything tied to scrolling (heading reveals, parallax, bars, timelines,
   partner reels, progress bar); Lenis smooths wheel and trackpad scrolling; Motion (the engine behind Framer Motion)
   supplies spring physics for card entrances, counting numbers, magnetic buttons and 3D card tilt.
   Progressive enhancement only: if a library fails to load, the site stays complete and static. Reduced-motion devices get a gentle version. */
(function () {
  'use strict';
  var root = document.documentElement;
  var mq = function (q) { return window.matchMedia && window.matchMedia(q).matches; };
  var gsap = window.gsap, ST = window.ScrollTrigger, Split = window.SplitText, LenisLib = window.Lenis, M = window.Motion;
  if (!gsap || !ST || !M) return;
  // devices that ask for reduced motion get a gentle version: fades and small shifts, counters and reels,
  // but no smooth-scroll hijacking, parallax, tilt, magnetic pull or page transitions
  var reduced = mq('(prefers-reduced-motion: reduce)');

  try {
    gsap.registerPlugin(ST);
    if (Split) gsap.registerPlugin(Split);
    root.classList.add('fx-on');
    var fine = mq('(hover: hover) and (pointer: fine)');
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var free = function (el) { return !el.closest('.dialog, .drawer, .mega, .dropdown, .site-header, .suggest'); };
    var hasArt = function (el) { return !!el.querySelector('img, svg, bi-t, bi-w'); };
    // content inside a closed tab panel (e.g. the second IPP partner track) has no layout yet: it is shown as is when opened
    var shown = function (el) { return !el.closest('[hidden]'); };

    /* ---------------------------------------------------------- smooth scrolling (wheel / trackpad only) */
    var lenis = null;
    if (LenisLib && fine && !reduced) {
      var pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      lenis = new LenisLib({
        duration: 1.15,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        anchors: { offset: -pad },
        autoRaf: false,
        prevent: function (node) { return !!(node.closest && node.closest('.drawer, .dialog, .mega, .dropdown, .suggest, [data-lenis-prevent]')); }
      });
      window.ctqLenis = lenis;
      lenis.on('scroll', ST.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
      // the mobile drawer locks the page by setting overflow on <html>; pause smoothing while it is open
      new MutationObserver(function () {
        if (root.style.overflow === 'hidden') lenis.stop(); else lenis.start();
      }).observe(root, { attributes: true, attributeFilter: ['style'] });
    }

    /* ---------------------------------------------------------- reading progress */
    var bar = document.createElement('div');
    bar.className = 'fx-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    /* ---------------------------------------------------------- banner: the entrance is CSS (it plays from the first paint, see
       html.fx-intro in site.css); here the visual drifts a little slower than the page as the banner scrolls away */
    var hero = document.querySelector('main .hero, main .banner');
    var visual = hero && !reduced ? hero.querySelector('.hero__art, .hero__visual, .banner__visual, .lp-hero, .intl-panel') : null;
    if (visual) {
      var art = visual.classList.contains('hero__art') ? visual.querySelector('img') : null;
      if (art) {
        // full-bleed photo: pan inside its frame (oversized so no edge ever shows); CSS holds the same start pose until now
        gsap.set(art, { scale: 1.1, transformOrigin: '50% 50%' });
        gsap.fromTo(art, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      } else {
        gsap.to(visual, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      }
    }

    /* ---------------------------------------------------------- floating hero cards (home), with pointer depth */
    var hv = document.querySelector('.hv');
    if (hv) {
      var floaters = $$('.hv-card, .hv-pill', hv);
      floaters.forEach(function (el, i) {
        gsap.to(el, { y: (i % 2 ? -1 : 1) * 9, duration: 2.6 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * 0.25 });
      });
      if (fine) {
        var depth = [14, -10, 18, -12, 8, -8];
        hv.addEventListener('pointermove', function (e) {
          var r = hv.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
          floaters.forEach(function (el, i) { M.animate(el, { x: px * depth[i % depth.length], rotate: px * (i % 2 ? -2 : 2) }, { type: 'spring', stiffness: 120, damping: 16 }); });
          M.animate(hv.querySelector('.hv__mark') || hv, { x: -px * 10, y: -py * 10 }, { type: 'spring', stiffness: 90, damping: 18 });
        });
        hv.addEventListener('pointerleave', function () {
          floaters.forEach(function (el) { M.animate(el, { x: 0, rotate: 0 }, { type: 'spring', stiffness: 90, damping: 14 }); });
          var mark = hv.querySelector('.hv__mark');
          if (mark) M.animate(mark, { x: 0, y: 0 }, { type: 'spring', stiffness: 90, damping: 14 });
        });
      }
    }

    /* ---------------------------------------------------------- section headings: line-by-line reveal */
    var headSel = '.sec-head .h2, .sec-head .h3, .lp-split__copy .h2, .lp-pay__copy .h2, .lp-badges__copy .h2, .lp-feature__copy .h2, ' +
                  '.lp-about__col .h2, .intl-dates .h2, .formpanel h2, .founder .h2, .two-col > div > .h2, .ipp-cert__copy .h2, .lp-video__copy .h2';
    var revealHeading = function (h) {
      var trig = { trigger: h, start: 'top 88%', once: true };
      if (Split && !hasArt(h) && !reduced) {
        new Split(h, {
          type: 'lines', mask: 'lines', linesClass: 'fx-line', autoSplit: true,
          onSplit: function (self) { return gsap.from(self.lines, { yPercent: 115, duration: 0.95, ease: 'power4.out', stagger: 0.08, scrollTrigger: trig }); }
        });
      } else {
        gsap.from(h, { y: 26, autoAlpha: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: trig });
      }
    };
    var heads = $$(headSel).filter(free).filter(shown);
    if ('IntersectionObserver' in window) {
      var headIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { headIO.unobserve(en.target); revealHeading(en.target); } });
      }, { rootMargin: '0px 0px 35% 0px' });
      heads.forEach(function (h) { headIO.observe(h); });
    } else {
      heads.forEach(revealHeading);
    }
    $$('.sec-head > div > p:not(.kicker), .sec-head .kicker, .lp-split__copy > p, .lp-pay__copy > p, .lp-badges__copy > p, .lp-feature__copy > p, ' +
       '.ipp-cert__copy > p, .lp-video__copy > p').filter(free).filter(shown).forEach(function (p) {
      gsap.from(p, { y: 18, autoAlpha: 0, duration: 0.8, ease: 'power3.out', delay: 0.12, scrollTrigger: { trigger: p, start: 'top 92%', once: true } });
    });

    /* ---------------------------------------------------------- cards: spring entrances, staggered per group */
    var cardSel = '.pcard, .offer, .lp-card, .step, .lp-phase, .lp-mod, .mentor, .person, .lp-metric, .spot, .lp-vert, .lp-fee, ' +
                  '.lp-hire__tile, .lp-hire__more, .lp-prog, .bcard, .lp-elig__card, .lp-learn__col, .ccard, .career, .stile, .lp-shot, ' +
                  '.intl-card, .lp-badge-card, .lp-network li, .stat, .lp-funnel > div, .checks li, .founder__card, .lp-names li, ' +
                  '.lp-minifacts li, .adv__item, .timeline li, .lp-rules li, .lp-tags--line li, .promo, .lp-hfacts > div, .lp-ladder, .lp-roles li, ' +
                  '.lp-score li, .lp-band, .acc details, .lp-orgs__band, .ptiles:not([hidden]) > .ptile, .quote, ' +
                  '.ipp-domain, .ipp-col, .ipp-unique li, .ipp-coe, .ipp-cert__media, .yt-card, .nse-step, .nse-map, .sbadge, .lpath, .ecard';
    // each card is watched on its own (tall stacks on phones never reach a group threshold); cards that arrive
    // in the same frame are animated together with a stagger, so rows still cascade
    var FROM = reduced ? 'translateY(12px) scale(1)' : 'translateY(34px) scale(.98)';
    var queue = [], queued = false;
    var flush = function () {
      var batch = queue.splice(0, queue.length);
      queued = false;
      if (!batch.length) return;
      var ctl = M.animate(batch, { opacity: [0, 1], transform: [FROM, 'translateY(0px) scale(1)'] },
        { type: 'spring', duration: 0.9, bounce: 0.22, delay: M.stagger(0.07) });
      var clear = function () { batch.forEach(function (el) { el.style.opacity = ''; el.style.transform = ''; }); };
      if (ctl && ctl.then) ctl.then(clear); else setTimeout(clear, 1600);
      setTimeout(clear, 1600 + batch.length * 70);   // belt and braces if a spring is interrupted
    };
    var enqueue = function (els) {
      Array.prototype.push.apply(queue, els);
      if (!queued) { queued = true; requestAnimationFrame(flush); }
    };
    var rows = new Map();   // cards inside sideways-scrolling rows (mentors, stories on phones) enter together
    var cards = $$(cardSel).filter(function (el) { return free(el) && !el.closest('.marquee, [hidden]'); });
    var sideways = new Map();
    cards.forEach(function (el) {
      var parent = el.parentElement;
      if (!sideways.has(parent)) sideways.set(parent, /(auto|scroll)/.test(getComputedStyle(parent).overflowX));
    });
    cards.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = FROM;
      var parent = el.parentElement;
      if (sideways.get(parent)) {
        if (!rows.has(parent)) rows.set(parent, []);
        rows.get(parent).push(el);
        return;
      }
      M.inView(el, function () { enqueue([el]); }, { margin: '0px 0px -6% 0px' });
    });
    rows.forEach(function (els, row) { M.inView(row, function () { enqueue(els); }, { margin: '0px 0px -6% 0px' }); });

    /* ---------------------------------------------------------- numbers count up when they come into view */
    var parseNum = function (text) {
      var m = text.match(/^([^\d]*?)(\d[\d,]*(?:\.\d+)?)([^\d]*)$/);
      if (!m) return null;
      var raw = m[2], val = parseFloat(raw.replace(/,/g, ''));
      if (!isFinite(val) || val === 0) return null;
      var dec = (raw.split('.')[1] || '').length;
      var indian = /\d,\d\d,\d{3}/.test(raw);
      var fmt = new Intl.NumberFormat(indian ? 'en-IN' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: raw.indexOf(',') > -1 });
      return { pre: m[1], suf: m[3], val: val, fmt: fmt };
    };
    $$('.stat strong, .hb__stats strong, .lp-metric strong, .lp-hfacts strong, .lp-funnel__fig strong, .spot__facts b, .lp-minifacts strong, .lp-fee__amt, ' +
       '.factstrip strong, .iv__donut strong, .hv-num, .lp-rung__meta strong, .lp-roles strong, .lp-score__meta strong').filter(free).filter(shown)
      // banner figures are on screen from the first paint (CSS entrance), so they keep their value instead of restarting at 0
      .filter(function (el) { return !el.closest('main .hero, main .banner'); }).forEach(function (el) {
      if (el.children.length) return;
      var final = el.textContent;
      var p = parseNum(final.trim());
      if (!p) return;
      el.setAttribute('aria-label', final.trim());
      el.textContent = p.pre + p.fmt.format(0) + p.suf;
      M.inView(el, function () {
        M.animate(0, p.val, {
          duration: 1.8, ease: [0.16, 1, 0.3, 1],
          onUpdate: function (v) { el.textContent = p.pre + p.fmt.format(v) + p.suf; },
          onComplete: function () { el.textContent = final; }
        });
      }, { amount: 0.6 });
    });

    /* ---------------------------------------------------------- bars fill, timelines draw */
    $$('.lp-rung__bar i, .lp-score__bar i, .iv__bar i, .hv-bar span').forEach(function (b) {
      gsap.from(b, { scaleX: 0, transformOrigin: '0% 50%', duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 92%', once: true } });
    });
    $$('.timeline').forEach(function (line) {
      line.classList.add('fx-tl');
      gsap.fromTo(line, { '--tl': 0 }, { '--tl': 1, ease: 'none', scrollTrigger: { trigger: line, start: 'top 78%', end: 'bottom 55%', scrub: 0.6 } });
    });

    /* ---------------------------------------------------------- photo parallax (pans inside its frame) */
    if (!reduced && fine) $$('.lp-hero img, .lp-feature__media img, .spot__media img, .lp-prog__media img, .lp-shot img, .ipp-coe__media img').forEach(function (img) {
      if (img.closest('.spot__media--logo')) return;
      gsap.fromTo(img, { objectPosition: '50% 30%' }, { objectPosition: '50% 70%', ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* ---------------------------------------------------------- partner reels: GSAP loop that speeds up while you scroll
       and glides to a stop on hover (replaces the CSS keyframe loop) */
    var reels = [];
    $$('.marquee__track').forEach(function (track) {
      var box = track.parentElement;
      var dur = parseFloat(getComputedStyle(track).animationDuration) || 60;
      var rev = box.classList.contains('marquee--rev');
      track.style.animation = 'none';
      var r = { tween: null, held: false, on: false };
      var build = function () {
        var prog = r.tween ? r.tween.progress() : 0;
        if (r.tween) r.tween.kill();
        var gap = parseFloat(getComputedStyle(track).columnGap) || 16;
        var half = (track.offsetWidth + gap) / 2;
        r.tween = gsap.fromTo(track, { x: rev ? -half : 0 }, { x: rev ? 0 : -half, duration: dur, ease: 'none', repeat: -1 });
        r.tween.progress(prog);
        if (r.held) r.tween.timeScale(0);
      };
      build();
      var t;
      new ResizeObserver(function () { clearTimeout(t); t = setTimeout(build, 150); }).observe(box);
      var hold = function () { r.held = true; gsap.to(r.tween, { timeScale: 0, duration: 0.6, ease: 'power2.out', overwrite: true }); };
      var go = function () { r.held = false; gsap.to(r.tween, { timeScale: 1, duration: 0.9, ease: 'power2.inOut', overwrite: true }); };
      box.addEventListener('mouseenter', hold);
      box.addEventListener('mouseleave', go);
      box.addEventListener('focusin', hold);
      box.addEventListener('focusout', go);
      ST.create({ trigger: box, start: 'top bottom', end: 'bottom top', onToggle: function (self) { r.on = self.isActive; if (self.isActive) r.tween.play(); else r.tween.pause(); } });
      reels.push(r);
    });
    if (reels.length) {
      var settle = gsap.delayedCall(0.18, function () {
        reels.forEach(function (r) { if (r.on && !r.held) gsap.to(r.tween, { timeScale: 1, duration: 1.1, ease: 'power2.out', overwrite: true }); });
      }).pause();
      ST.create({
        start: 0, end: 'max',
        onUpdate: function (self) {
          var boost = 1 + Math.min(Math.abs(self.getVelocity()) / 1200, 3);
          reels.forEach(function (r) { if (r.on && !r.held) gsap.to(r.tween, { timeScale: boost, duration: 0.25, overwrite: true }); });
          settle.restart(true);
        }
      });
    }

    /* ---------------------------------------------------------- pointer interactions (mouse / trackpad only) */
    if (fine && !reduced) {
      // magnetic call-to-action buttons
      $$('.btn--orange, .btn--primary, .header-cta').filter(function (b) { return !b.closest('.dialog, .drawer'); }).forEach(function (btn) {
        btn.addEventListener('pointermove', function (e) {
          var r = btn.getBoundingClientRect();
          M.animate(btn, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.32 }, { type: 'spring', stiffness: 320, damping: 20, mass: 0.6 });
        });
        btn.addEventListener('pointerleave', function () { M.animate(btn, { x: 0, y: 0 }, { type: 'spring', stiffness: 260, damping: 12 }); });
      });
      // 3D tilt that follows the cursor
      $$('.spot, .pcard, .lp-card, .offer, .lp-fee, .lp-prog, .intl-card, .lp-mod, .mentor, .person, .promo, .lp-learn__col, .lp-elig__card')
        .filter(function (el) { return free(el) && !el.closest('.marquee'); })
        .forEach(function (card) {
          card.classList.add('fx-tilt');
          card.addEventListener('pointermove', function (e) {
            var r = card.getBoundingClientRect();
            var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
            M.animate(card, { transformPerspective: 1000, rotateX: -py * 5, rotateY: px * 6, y: -4 }, { type: 'spring', stiffness: 220, damping: 22 });
          });
          card.addEventListener('pointerleave', function () {
            M.animate(card, { rotateX: 0, rotateY: 0, y: 0 }, { type: 'spring', stiffness: 170, damping: 16 });
          });
        });
    }

    /* page-to-page transitions are a CSS cross-fade (@view-transition in site.css), so a click is never held back */


    // layout settles once web fonts arrive; re-measure scroll positions
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
    window.addEventListener('load', function () { ST.refresh(); });
  } catch (err) {
    if (window.console) console.warn('CareerTiQ motion layer disabled:', err);
  }
})();

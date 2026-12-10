/* CareerTiQ site behaviour: menus, search, catalogue filters, carousels, tabs and forms. */
(function () {
  'use strict';

  var CONFIG = Object.assign({ formEndpoint: '' }, window.CTQ_CONFIG || {});
  var PROGRAMS = [{"n":"GenAI Nexus Fellowship","u":"index.html","s":"DeepTech","t":"Fellowship","k":"genai nexus fellowship deeptech fellowship careertiq's flagship genai fellowship: an elite genai talent pipeline built on gcc practitioner leadership and anchored by an academic immersion at iiit hyderabad. 14 weeks and 240 hours; 50 fellows were selected from 4,000+ applications for the first cohort. 14 weeks · 240 hours online + iiit-h + gcc genai fellowship · gcc hiring partners iiit hyderabad"},{"n":"Google Gen AI College Partnership Program","u":"https://ctiq.vercel.app/google-gen-ai.html","s":"DeepTech","t":"Campus Program","k":"google gen ai college partnership program deeptech campus program a 100% free, 50-hour gen ai program for students of partner institutions, built on google cloud: beginner, advanced and generative ai leader (gail) levels, careertiq masterclasses and google skill badges. 55 college mous signed and 9,240 students registered. 50 hours · 3 levels 55 college mous google skill badges google"},{"n":"Google Cloud Engineering Track","u":"https://ctiq.vercel.app/google-cloud-engineering-track.html","s":"DeepTech","t":"Campus Program","k":"google cloud engineering track deeptech campus program the cloud engineering certificate track on google cloud, instructor-led on your campus over 10 days, 4 hours a day: six google cloud courses from core infrastructure to kubernetes, and four hands-on google cloud skill badges. part of careertiq's industry certification & career readiness program. 40 hours 6 courses · 4 skill badges 4 google cloud skill badges google cloud"},{"n":"Fortinet Cybersecurity Track","u":"https://ctiq.vercel.app/fortinet-cybersecurity-track.html","s":"DeepTech","t":"Campus Program","k":"fortinet cybersecurity track deeptech campus program an instructor-led cybersecurity track in the fortinet ecosystem, delivered on campus over 10 days, 4 hours a day. part of careertiq's industry certification & career readiness program. 40 hours 10 days · on campus industry certification & career readiness fortinet"},{"n":"Cybersecurity Program","u":"https://ctiq.vercel.app/cybersecurity-program.html","s":"DeepTech","t":"Certification Program","k":"cybersecurity program deeptech certification program an industry-aligned cybersecurity program that runs from the basics of cryptography to advanced incident handling: 80 hours of instructor-led training and a 30-hour capstone project, assessed through two mid-program exams and a final exam. 110 hours instructor-led + capstone 2 mid assessments · 1 final exam careertiq"},{"n":"AI & Data Science Program","u":"https://ctiq.vercel.app/ai-data-science-program.html","s":"DeepTech","t":"Certification Program","k":"ai & data science program deeptech certification program a practical path from sql and statistics to machine learning, deep learning and nlp, including word embeddings, transformers and conversational ai. designed by industry experts for students and early-career professionals. offline & online industry-designed curriculum digital certificate careertiq"},{"n":"Data Analytics Program","u":"https://ctiq.vercel.app/data-analytics-program.html","s":"DeepTech","t":"Certification Program","k":"data analytics program deeptech certification program transform data into strategic business value. learn sql, data cleaning, exploratory analysis with pandas, statistics, forecasting and dashboarding with plotly and dash. offline & online sql · python · dashboards digital certificate careertiq"},{"n":"Elite Coding Bootcamp","u":"https://ctiq.vercel.app/elite-coding-bootcamp.html","s":"DeepTech","t":"Bootcamp","k":"elite coding bootcamp deeptech bootcamp accelerated learning for software development mastery. an intensive bootcamp that sharpens programming, data structures and problem solving, and prepares students for company hiring tests such as tcs nqt. bootcamp intensive, instructor-led hiring-test readiness careertiq"},{"n":"Integrated Pracademic Program (IPP) Powered by IBM","u":"https://ctiq.vercel.app/ipp.html#ibm","s":"Integrated Pracademic Program","t":"Campus Program","k":"integrated pracademic program (ipp) powered by ibm integrated pracademic program campus program ibm career education content, labs and certification embedded in b.tech and mba curricula from semester one: specialisations in data science, ai, full stack development and more, delivered by ibm-approved trainers with careertiq. b.tech & mba from semester 1 ibm certification & joint certificate ibm"},{"n":"Integrated Pracademic Program (IPP) Powered by Fortinet","u":"https://ctiq.vercel.app/ipp.html#fortinet","s":"Integrated Pracademic Program","t":"Campus Program","k":"integrated pracademic program (ipp) powered by fortinet integrated pracademic program campus program a semester-wise cybersecurity pathway from network security to cloud security, threat intelligence and vapt: six 60-hour, 4-credit courses with fortinet certifications, in-person faculty delivery and a capstone project. b.tech cyber security semesters 3–8 fortinet nse 1–7 certifications fortinet"}];
  var CONTACT = {"phone": "+91 93452 28030", "email": "info@careertiq.com"};

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var on = function (el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts || false); };
  var slugify = function (s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); };
  var escapeHtml = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var setHash = function (h) { try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) { /* sandboxed frames may refuse */ } };
  var onCatalogPage = function () { return !!$('[data-catalog]'); };

  /* ------------------------------------------------------------ desktop menus */
  var menus = $$('[data-menu]');
  var closeTimer = null;
  function setMenu(item, open) {
    var btn = $('.nav__link', item);
    item.classList.toggle('is-open', open);
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function closeMenus(except) { menus.forEach(function (m) { if (m !== except) setMenu(m, false); }); }
  menus.forEach(function (item) {
    var btn = $('.nav__link', item);
    on(btn, 'click', function (e) {
      e.preventDefault();
      var open = !item.classList.contains('is-open');
      closeMenus(item);
      setMenu(item, open);
    });
    on(item, 'pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(closeTimer);
      closeMenus(item);
      setMenu(item, true);
    });
    on(item, 'pointerleave', function (e) {
      if (e.pointerType !== 'mouse') return;
      closeTimer = setTimeout(function () { setMenu(item, false); }, 160);
    });
  });
  on(document, 'click', function (e) { if (!e.target.closest('[data-menu]')) closeMenus(); });
  on(document, 'keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openItem = menus.filter(function (m) { return m.classList.contains('is-open'); })[0];
    if (openItem) { setMenu(openItem, false); var b = $('.nav__link', openItem); if (b) b.focus(); }
  });
  $$('[data-pane]').forEach(function (b) {
    var activate = function () {
      var panel = b.closest('.mega__panel');
      $$('.mega__school', panel).forEach(function (x) { x.classList.toggle('is-active', x === b); });
      $$('.mega__pane', panel).forEach(function (p) { p.classList.toggle('is-active', p.id === b.getAttribute('data-pane')); });
    };
    on(b, 'mouseenter', activate); on(b, 'focus', activate); on(b, 'click', activate);
  });

  /* ------------------------------------------------------------ mobile drawer */
  var drawer = $('[data-drawer]');
  var menuBtn = $('.menu-btn');
  function openDrawer(focusSearch) {
    if (!drawer) return;
    drawer.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    var target = focusSearch ? $('#q-drawer') : $('[data-close-drawer]', drawer);
    if (target) setTimeout(function () { target.focus(); }, 30);
  }
  function closeDrawer() {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    document.documentElement.style.overflow = '';
    if (menuBtn) { menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); }
  }
  $$('[data-open-drawer]').forEach(function (b) { on(b, 'click', function () { openDrawer(b.getAttribute('data-open-drawer') === 'search'); }); });
  $$('[data-close-drawer]').forEach(function (b) { on(b, 'click', closeDrawer); });
  on(drawer, 'click', function (e) { if (e.target === drawer) closeDrawer(); });
  on(document, 'keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });
  $$('a', drawer || document.createElement('div')).forEach(function (a) { on(a, 'click', function () { if ((a.getAttribute('href') || '').charAt(0) === '#') closeDrawer(); }); });

  /* ------------------------------------------------------------ header search panel (opened by the search button) */
  (function () {
    var btn = $('[data-search-toggle]'), panel = $('[data-search-panel]');
    if (!btn || !panel) return;
    var input = $('input', panel);
    function set(open) {
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { closeMenus(); setTimeout(function () { if (input) input.focus(); }, 30); }
    }
    on(btn, 'click', function (e) { e.stopPropagation(); set(panel.hidden); });
    on(document, 'click', function (e) { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) set(false); });
    on(document, 'keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { set(false); btn.focus(); } });
  })();

  /* ------------------------------------------------------------ search with suggestions */
  function matchPrograms(q) {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return PROGRAMS.map(function (p) {
      var hay = (p.n + ' ' + p.s + ' ' + p.t + ' ' + p.k).toLowerCase();
      if (!terms.every(function (t) { return hay.indexOf(t) !== -1; })) return null;
      var name = p.n.toLowerCase();
      var score = name.indexOf(terms[0]) === 0 ? 3 : name.indexOf(terms[0]) !== -1 ? 2 : 1;
      return { p: p, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 6).map(function (x) { return x.p; });
  }
  function goSearch(q) {
    var h = q ? 'q-' + slugify(q) : '';
    if (onCatalogPage()) { location.hash = h || 'catalog'; }
    else { location.href = 'https://ctiq.vercel.app/programs.html' + (h ? '#' + h : ''); }
  }
  $$('[data-search]').forEach(function (form) {
    var input = $('[data-search-input]', form);
    var box = $('[data-suggest]', form);
    var active = -1;
    function render() {
      var q = input.value.trim();
      var hits = matchPrograms(q);
      active = -1;
      if (!q) { box.hidden = true; box.innerHTML = ''; return; }
      var html = hits.map(function (p) {
        return '<a href="' + p.u + '"><span>' + escapeHtml(p.s + ' · ' + p.t) + '</span><strong>' + escapeHtml(p.n) + '</strong></a>';
      }).join('');
      html += '<a class="suggest__all" href="https://ctiq.vercel.app/programs.html#q-' + slugify(q) + '">' + (hits.length ? 'See all results for' : 'Search programs for') + ' “' + escapeHtml(q) + '”</a>';
      box.innerHTML = html;
      box.hidden = false;
    }
    function move(d) {
      var links = $$('a', box);
      if (!links.length) return;
      active = (active + d + links.length) % links.length;
      links.forEach(function (l, i) { l.classList.toggle('is-active', i === active); });
    }
    on(input, 'input', render);
    on(input, 'focus', render);
    on(input, 'keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Escape') { box.hidden = true; }
      else if (e.key === 'Enter' && active > -1) { e.preventDefault(); var l = $$('a', box)[active]; if (l) location.href = l.getAttribute('href'); }
    });
    on(form, 'submit', function (e) { e.preventDefault(); box.hidden = true; closeDrawer(); goSearch(input.value.trim()); });
    on(document, 'click', function (e) { if (!form.contains(e.target)) box.hidden = true; });
    on(box, 'click', function (e) {
      var a = e.target.closest('a');
      if (a && onCatalogPage() && (a.getAttribute('href') || '').indexOf('https://ctiq.vercel.app/programs.html#') === 0) {
        e.preventDefault(); box.hidden = true; closeDrawer();
        location.hash = a.getAttribute('href').split('#')[1];
      }
    });
  });

  /* ------------------------------------------------------------ hero finder */
  on($('[data-finder]'), 'submit', function (e) {
    e.preventDefault();
    var f = e.currentTarget;
    var v = function (n) { return (f.elements[n] && f.elements[n].value) || 'any'; };
    location.href = 'https://ctiq.vercel.app/programs.html#filter-' + v('school') + '-' + v('partner') + '-' + v('type');
  });

  /* ------------------------------------------------------------ catalogue filters */
  (function catalog() {
    var root = $('[data-catalog]');
    if (!root) return;
    var cards = $$('.pcard', $('[data-cat-grid]', root));
    var q = $('[data-cat-q]', root), typeSel = $('[data-cat-type]', root), partnerSel = $('[data-cat-partner]', root);
    var schoolBtns = $$('[data-cat-school]', root);
    var count = $('[data-cat-count]', root), empty = $('[data-cat-empty]', root);
    var state = { school: 'all', type: 'all', partner: 'all', q: '' };

    function apply(updateHash) {
      var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (state.school === 'all' || c.dataset.school === state.school) &&
          (state.type === 'all' || c.dataset.type === state.type) &&
          (state.partner === 'all' || c.dataset.partner === state.partner) &&
          terms.every(function (t) { return (c.dataset.text || '').indexOf(t) !== -1; });
        c.hidden = !ok;
        if (ok) shown++;
      });
      count.innerHTML = 'Showing <strong>' + shown + '</strong> of ' + cards.length + ' programs';
      empty.hidden = shown !== 0;
      schoolBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.catSchool === state.school ? 'true' : 'false'); });
      typeSel.value = state.type; partnerSel.value = state.partner;
      if (document.activeElement !== q) q.value = state.q;
      if (updateHash) {
        var any = function (v) { return v === 'all' ? 'any' : v; };
        var filtered = state.school !== 'all' || state.type !== 'all' || state.partner !== 'all';
        setHash(state.q && !filtered ? 'q-' + slugify(state.q) : filtered ? 'filter-' + any(state.school) + '-' + any(state.partner) + '-' + any(state.type) : '');
      }
    }
    function fromHash() {
      var h = decodeURIComponent((location.hash || '').slice(1));
      var valid = function (v, list) { return list.indexOf(v) !== -1 ? v : 'all'; };
      var schools = schoolBtns.map(function (b) { return b.dataset.catSchool; });
      var types = $$('option', typeSel).map(function (o) { return o.value; });
      var partners = $$('option', partnerSel).map(function (o) { return o.value; });
      var scroll = false;
      if (h.indexOf('filter-') === 0) {
        var parts = h.slice(7).split('-');
        state = { school: valid(parts[0], schools), partner: valid(parts[1], partners), type: valid(parts[2], types), q: '' };
        scroll = true;
      } else if (h.indexOf('q-') === 0) {
        state = { school: 'all', type: 'all', partner: 'all', q: h.slice(2).replace(/-/g, ' ') };
        scroll = true;
      } else if (h.indexOf('type-') === 0) {
        state = { school: 'all', partner: 'all', q: '', type: valid(h.slice(5), types) }; scroll = true;
      } else if (h.indexOf('school-') === 0) {
        state = { type: 'all', partner: 'all', q: '', school: valid(h.slice(7), schools) }; scroll = true;
      } else if (h.indexOf('partner-') === 0) {
        state = { school: 'all', type: 'all', q: '', partner: valid(h.slice(8), partners) }; scroll = true;
      }
      apply(false);
      if (scroll) { var target = $('#catalog'); if (target) setTimeout(function () { target.scrollIntoView({ block: 'start' }); }, 40); }
    }
    on(q, 'input', function () { state.q = q.value.trim(); apply(true); });
    on(typeSel, 'change', function () { state.type = typeSel.value; apply(true); });
    on(partnerSel, 'change', function () { state.partner = partnerSel.value; apply(true); });
    schoolBtns.forEach(function (b) { on(b, 'click', function () { state.school = b.dataset.catSchool; apply(true); }); });
    $$('[data-cat-clear]', root).forEach(function (b) { on(b, 'click', function () { state = { school: 'all', type: 'all', partner: 'all', q: '' }; q.value = ''; apply(true); }); });
    on(window, 'hashchange', fromHash);
    fromHash();
  })();

  /* ------------------------------------------------------------ tabs, views and chips */
  function selectTab(tabs, panels, chosen, attr) {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t === chosen ? 'true' : 'false'); });
    panels.forEach(function (p) { p.hidden = p.id !== chosen.getAttribute(attr); });
    // a panel that was hidden has no layout until now: let the motion layer re-measure its scroll triggers
    if (window.ScrollTrigger) requestAnimationFrame(function () { window.ScrollTrigger.refresh(); });
  }
  (function views() {
    var tabs = $$('[data-view]');
    if (!tabs.length) return;
    var panels = $$('[data-viewpanel]');
    tabs.forEach(function (t) { on(t, 'click', function () { selectTab(tabs, panels, t, 'data-view'); }); });
  })();
  $$('[data-chiprow]').forEach(function (row) {
    var chips = $$('[data-chip]', row);
    var scope = row.parentElement;
    var panels = $$('[data-chippanel]', scope).filter(function (p) { return p.parentElement === scope; });
    chips.forEach(function (c) { on(c, 'click', function () { selectTab(chips, panels, c, 'data-chip'); }); });
    var strip = $('.chips', row);
    on($('[data-chips-prev]', row), 'click', function () { strip.scrollBy({ left: -240, behavior: 'smooth' }); });
    on($('[data-chips-next]', row), 'click', function () { strip.scrollBy({ left: 240, behavior: 'smooth' }); });
  });
  // tab sets can nest (the IPP page's partner tracks hold IBM's specialisation tabs): each set only owns its own tabs
  var tabOwner = {};   // panel id -> { tab, tabs, panels } so links can open the right tab
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[data-tab]', box).filter(function (t) { return t.closest('[data-tabs]') === box; });
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('data-tab')); }).filter(Boolean);
    tabs.forEach(function (t) {
      tabOwner[t.getAttribute('data-tab')] = { tab: t, tabs: tabs, panels: panels };
      on(t, 'click', function () { selectTab(tabs, panels, t, 'data-tab'); });
    });
  });
  // open every hidden tab panel that contains the element, outermost first; true if anything changed
  function revealInTabs(el) {
    var chain = [], node = el;
    while (node && node !== document.body) {
      if (node.id && tabOwner[node.id]) chain.unshift(tabOwner[node.id]);
      node = node.parentElement;
    }
    var changed = false;
    chain.forEach(function (o) {
      if (o.tab.getAttribute('aria-selected') !== 'true') { selectTab(o.tabs, o.panels, o.tab, 'data-tab'); changed = true; }
    });
    return changed;
  }
  function hashTarget(hash) {
    if (!hash || hash.length < 2) return null;
    try { return document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return null; }
  }
  if (Object.keys(tabOwner).length) {
    // links to a track (ipp.html#fortinet) or to something inside one (#case-study) open it first, then scroll as usual
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a) return;
      var url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname) return;
      var target = hashTarget(url.hash);
      if (target) revealInTabs(target);
    }, true);
    var openFromHash = function () {
      var target = hashTarget(location.hash);
      if (target && revealInTabs(target)) {
        requestAnimationFrame(function () { target.scrollIntoView({ block: 'start' }); });
      }
    };
    openFromHash();
    on(window, 'hashchange', openFromHash);
  }

  /* ------------------------------------------------------------ carousels */
  $$('[data-carousel]').forEach(function (c) {
    var track = $('[data-track]', c);
    var prev = $('[data-prev]', c), next = $('[data-next]', c);
    if (!track) return;
    var step = function () { return Math.max(track.clientWidth * 0.9, 200); };
    var sync = function () {
      if (prev) prev.disabled = track.scrollLeft <= 4;
      if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    on(prev, 'click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    on(next, 'click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    on(track, 'scroll', function () { window.requestAnimationFrame(sync); }, { passive: true });
    on(window, 'resize', sync);
    sync();
  });

  /* ------------------------------------------------------------ click-to-play videos (poster first, player on demand) */
  $$('[data-yt]').forEach(function (b) {
    on(b, 'click', function () {
      var id = b.getAttribute('data-yt');
      var f = document.createElement('iframe');
      f.className = 'yt__frame';
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
      f.title = b.getAttribute('data-yt-title') || 'Video';
      f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen; web-share');
      f.setAttribute('allowfullscreen', '');
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      b.parentNode.replaceChild(f, b);
      f.focus();
    });
  });

  /* ------------------------------------------------------------ banner film: its player is added once the page has
     finished loading (the poster shows until then), so the page itself loads and responds first */
  var deferred = $$('[data-yt-defer]');
  if (deferred.length) {
    var addPlayers = function () {
      deferred.forEach(function (box) {
        var tpl = $('template', box);
        if (!tpl) return;
        var frag = tpl.content.cloneNode(true);
        var frame = $('iframe', frag);
        if (frame) on(frame, 'load', function () { box.classList.add('is-ready'); });
        box.appendChild(frag);
        tpl.parentNode.removeChild(tpl);
      });
    };
    var whenIdle = function () { if (window.requestIdleCallback) window.requestIdleCallback(addPlayers, { timeout: 2000 }); else setTimeout(addPlayers, 200); };
    if (document.readyState === 'complete') whenIdle(); else on(window, 'load', whenIdle);
  }

  /* ------------------------------------------------------------ always-playing video: on wide screens it keeps
     playing in a corner once the reader scrolls past it (CSS moves the same player, so it never restarts) */
  $$('[data-float-video]').forEach(function (box) {
    if (!window.matchMedia) return;
    var wide = window.matchMedia('(min-width: 960px)');
    var dismissed = false, ticking = false;
    // measured on every scroll (not an observer) so jumps straight to the top also bring the player home
    var sync = function () {
      ticking = false;
      var past = box.getBoundingClientRect().bottom < 0;
      box.classList.toggle('is-floating', past && wide.matches && !dismissed);
    };
    var queue = function () { if (!ticking) { ticking = true; window.requestAnimationFrame(sync); } };
    on(window, 'scroll', queue, { passive: true });
    on(window, 'resize', queue);
    on($('[data-float-close]', box), 'click', function () { dismissed = true; sync(); });
    sync();
  });

  /* ------------------------------------------------------------ partner state filter */
  $$('[data-statefilter]').forEach(function (box) {
    var btns = $$('[data-state-btn]', box);
    var grid = $('[data-state-grid]', box);
    var reel = $('[data-state-reel]', box);
    var tiles = $$('[data-state-grid] .ptile', box);
    btns.forEach(function (b) {
      on(b, 'click', function () {
        var s = b.getAttribute('data-state-btn');
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        tiles.forEach(function (t) { t.hidden = s !== 'all' && t.getAttribute('data-state') !== s; });
        // "All" shows the scrolling reels; a state shows its campuses as a still grid
        if (reel && grid) { reel.hidden = s !== 'all'; grid.hidden = s === 'all'; }
      });
    });
  });


  /* ------------------------------------------------------------ sticky sub-navigation */
  $$('[data-subnav]').forEach(function (nav) {
    var links = $$('a', nav);
    var sections = links.map(function (a) { return document.getElementById((a.getAttribute('href') || '').slice(1)); }).filter(Boolean);
    if (!('IntersectionObserver' in window) || !sections.length) return;
    var current = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) current = en.target.id; });
      links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + current); });
    }, { rootMargin: '-140px 0px -55% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  });

  /* ------------------------------------------------------------ forms */
  var MESSAGES = {
    lead: 'A program advisor will contact you shortly.',
    brochure: 'We will email the brochure for {program} to {email}.',
    institution: 'Our partnerships team will reach out to set up a call.',
    hire: 'Our placements team will get back to you about your hiring needs.',
    contact: 'We have received your message and will reply soon.',
    nexus: 'The GenAI Nexus team will be in touch about the fellowship.',
    google: 'Our partnerships team will reach out about bringing the program to your campus.',
    careers: 'Thank you for your interest in CareerTiQ. Our team will review your profile and get in touch.'
  };
  function fieldError(field, msg) {
    var wrap = field.closest('.field');
    if (!wrap) return;
    var err = $('.err', wrap);
    wrap.classList.toggle('is-invalid', !!msg);
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg) {
      if (!err) { err = document.createElement('span'); err.className = 'err'; err.id = (field.id || field.name) + '-err'; wrap.appendChild(err); }
      err.textContent = msg;
      field.setAttribute('aria-describedby', err.id);
    } else if (err) { err.remove(); field.removeAttribute('aria-describedby'); }
  }
  function validate(form) {
    var firstBad = null;
    $$('input, select, textarea', form).forEach(function (f) {
      if (f.type === 'hidden' || f.type === 'checkbox') return;
      var v = (f.value || '').trim();
      var msg = '';
      if (f.required && !v) {
        msg = f.tagName === 'SELECT' ? 'Select an option.' : f.type === 'email' ? 'Enter your email address.' : f.hasAttribute('data-phone') ? 'Enter your mobile number.' : f.name === 'message' ? 'Enter a message.' : 'This field is required.';
      } else if (v && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        msg = 'Enter a valid email address, like name@example.com.';
      } else if (v && f.hasAttribute('data-phone')) {
        var digits = v.replace(/\D/g, '');
        var dial = $('.dial', form);
        var india = !dial || dial.textContent.trim() === '+91';
        if (india ? !/^[6-9]\d{9}$/.test(digits.replace(/^(91|0)(?=\d{10}$)/, '')) : (digits.length < 6 || digits.length > 15)) {
          msg = india ? 'Enter a 10-digit Indian mobile number.' : 'Enter a valid phone number.';
        }
      }
      fieldError(f, msg);
      if (msg && !firstBad) firstBad = f;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }
  function showStatus(form, kind, data, sent) {
    var old = form.parentElement.querySelector('.form-status');
    if (old) old.remove();
    var name = (data.get('first_name') || data.get('full_name') || '').trim().split(/\s+/)[0];
    var box = document.createElement('div');
    box.className = 'form-status' + (sent ? '' : ' form-status--preview');
    box.setAttribute('role', 'status');
    var title, body;
    if (sent) {
      title = 'Thanks' + (name ? ', ' + name : '') + '.';
      body = MESSAGES[kind].replace('{program}', data.get('program') || 'the program').replace('{email}', data.get('email') || 'your email');
    } else {
      title = 'Online submissions aren’t switched on yet.';
      body = 'To reach CareerTiQ now, call ' + CONTACT.phone + ' or email ' + CONTACT.email + '. We’ll be glad to help' + (name ? ', ' + name : '') + '.';
    }
    box.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-' + (sent ? 'check-circle' : 'info') + '"/></svg><div><strong>' + escapeHtml(title) + '</strong><p>' + escapeHtml(body) + '</p></div>';
    form.insertAdjacentElement('afterend', box);
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  $$('[data-country]').forEach(function (sel) {
    on(sel, 'change', function () {
      var dial = $('.dial', sel.closest('form'));
      var opt = sel.options[sel.selectedIndex];
      if (dial && opt) dial.textContent = opt.getAttribute('data-dial') || '';
    });
  });
  $$('form[data-form]').forEach(function (form) {
    var kind = form.getAttribute('data-form');
    on(form, 'input', function (e) { if (e.target.closest('.is-invalid')) fieldError(e.target, ''); });
    on(form, 'submit', function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var data = new FormData(form);
      var btn = $('button[type="submit"]', form);
      if (!CONFIG.formEndpoint) { showStatus(form, kind, data, false); return; }
      var params = new URLSearchParams();
      data.forEach(function (v, k) { params.append(k, v); });
      params.append('form', kind);
      params.append('page', location.pathname);
      params.append('submitted_at', new Date().toISOString());
      var dial = $('.dial', form);
      if (dial) params.append('dial_code', dial.textContent.trim());
      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Sending…'; }
      fetch(CONFIG.formEndpoint, { method: 'POST', mode: 'no-cors', body: params })
        .then(function () { showStatus(form, kind, data, true); form.reset(); })
        .catch(function () {
          var fail = { get: function (k) { return data.get(k); } };
          showStatus(form, kind, fail, false);
        })
        .then(function () { if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || 'Submit'; } });
    });
  });

  /* ------------------------------------------------------------ links that preselect a form option (e.g. "Partner with us" → role) */
  $$('[data-pick]').forEach(function (a) {
    on(a, 'click', function () {
      var sel = document.getElementById(a.getAttribute('data-pick'));
      var val = a.getAttribute('data-pick-value');
      if (!sel || !val) return;
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === val || sel.options[i].text === val) { sel.selectedIndex = i; fieldError(sel, ''); break; }
      }
    });
  });

  /* ------------------------------------------------------------ brochure dialog */
  var dialog = $('#brochure-dialog');
  $$('[data-brochure]').forEach(function (b) {
    on(b, 'click', function () {
      if (!dialog) return;
      var program = b.getAttribute('data-brochure');
      $('[data-bd-program]', dialog).textContent = program;
      $('[data-bd-input]', dialog).value = program;
      var status = dialog.querySelector('.form-status');
      if (status) status.remove();
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      setTimeout(function () { var f = $('#bd-name'); if (f) f.focus(); }, 30);
    });
  });
  $$('[data-close-dialog]').forEach(function (b) { on(b, 'click', function () { if (dialog.close) dialog.close(); else dialog.removeAttribute('open'); }); });
  on(dialog, 'click', function (e) { if (e.target === dialog && dialog.close) dialog.close(); });

  /* ------------------------------------------------------------ copy, back to top */
  $$('[data-copy]').forEach(function (b) {
    on(b, 'click', function () {
      var text = b.getAttribute('data-copy');
      var done = function () { var t = b.lastChild; var old = t.textContent; t.textContent = 'Copied'; setTimeout(function () { t.textContent = old; }, 1600); };
      var fallback = function () {
        var val = b.closest('.ccard') && $('.val', b.closest('.ccard'));
        if (val && window.getSelection) { var r = document.createRange(); r.selectNodeContents(val); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    });
  });
  var toTop = $('[data-totop]');
  if (toTop) {
    var syncTop = function () { toTop.classList.toggle('is-on', window.scrollY > 600); };
    on(window, 'scroll', syncTop, { passive: true });
    on(toTop, 'click', function () { if (window.ctqLenis) window.ctqLenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: 'smooth' }); var b = $('.brand'); if (b) b.focus({ preventScroll: true }); });
    syncTop();
  }
})();

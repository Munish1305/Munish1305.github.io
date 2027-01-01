(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var animate = window.gsap && window.ScrollTrigger && !reduced;
  var all = function (q, el) { return [].slice.call((el || document).querySelectorAll(q)); };
  var one = function (q) { return document.querySelector(q); };

  // Years of experience: completed months of full-time work since Sep 2024, internship not counted
  var years = one('[data-years]');
  if (years) {
    var now = new Date();
    var months = (now.getFullYear() - 2024) * 12 + now.getMonth() - 8;
    years.textContent = (Math.floor(months / 1.2) / 10).toFixed(1);
  }

  // Links on the same page scroll smoothly. CSS smooth scrolling would fight ScrollTrigger's refresh.
  all('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = one(a.hash);
      if (!target) return;
      e.preventDefault();
      history.pushState(null, '', a.hash);
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  // The menu shows which section is on screen
  function spy(links, sections) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.hash === '#' + e.target.id;
          a.classList.toggle('here', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { seen.observe(s); });
  }
  spy(all('.pill nav a, .dock a'), all('#home, main > section, #contact'));

  // Hero: the editor's selection frame moves from block to block
  var canvas = one('.canvas'), blocks = all('.canvas .b'), sel = one('.sel'), at = 0, hovering = false, rename;
  function select(i) {
    if (!canvas) return;
    var b = blocks[at = i];
    sel.style.transform = 'translate(' + b.offsetLeft + 'px,' + b.offsetTop + 'px)';
    sel.style.width = b.offsetWidth + 'px';
    sel.style.height = b.offsetHeight + 'px';
    clearTimeout(rename);
    rename = setTimeout(function () { sel.firstChild.textContent = b.dataset.label; }, sel.firstChild.textContent ? 280 : 0);
  }
  if (canvas) {
    select(0);
    canvas.classList.add('ready');
    addEventListener('resize', function () { select(at); });
    blocks.forEach(function (b, i) { b.addEventListener('mouseenter', function () { select(i); }); });
    canvas.addEventListener('mouseenter', function () { hovering = true; });
    canvas.addEventListener('mouseleave', function () { hovering = false; });
  }

  if (!animate) return;
  document.documentElement.classList.add('motion');
  gsap.registerPlugin(ScrollTrigger);

  // Header and bottom bar slide in
  gsap.from('.top > *', { y: -70, duration: .8, stagger: .08, ease: 'power3.out', clearProps: 'transform' });
  gsap.from('.dock', { y: 110, duration: .8, delay: .2, ease: 'power3.out', clearProps: 'transform' });

  // Reading progress along the top of the window
  var bar = document.createElement('i');
  bar.className = 'progress';
  document.body.appendChild(bar);
  gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

  // Page title: words rise into place one after another, then the plain markup is put back
  var title = one('h1'), plain = title.innerHTML;
  title.setAttribute('aria-label', title.textContent);
  (function split(node) {
    [].slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType !== 3) return split(n);
      var f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function (w) {
        if (!w.trim()) return f.appendChild(document.createTextNode(w));
        var o = document.createElement('span'), i = document.createElement('span');
        o.className = 'w'; o.setAttribute('aria-hidden', 'true'); i.textContent = w;
        o.appendChild(i); f.appendChild(o);
      });
      node.replaceChild(f, n);
    });
  })(title);
  gsap.from('.w > span', {
    yPercent: 115, duration: .8, stagger: .05, ease: 'power4.out',
    onComplete: function () { title.innerHTML = plain; title.removeAttribute('aria-label'); }
  });
  gsap.from('.intro > :not(h1)', { y: 18, autoAlpha: 0, duration: .7, delay: .35, stagger: .09, ease: 'power3.out' });

  if (canvas) {
    gsap.from(canvas, { y: 24, autoAlpha: 0, duration: .9, delay: .2, ease: 'power3.out' });
    setInterval(function () { if (!hovering && !document.hidden) select((at + 1) % blocks.length); }, 2600);
    // The preview leans slightly towards the mouse
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
      gsap.set(canvas, { transformPerspective: 1000 });
      var leanX = gsap.quickTo(canvas, 'rotationX', { duration: .7, ease: 'power3.out' });
      var leanY = gsap.quickTo(canvas, 'rotationY', { duration: .7, ease: 'power3.out' });
      var hero = one('.hero');
      hero.addEventListener('mousemove', function (e) {
        leanY((e.clientX / innerWidth - .5) * 8);
        leanX((e.clientY / innerHeight - .5) * -6);
      });
      hero.addEventListener('mouseleave', function () { leanX(0); leanY(0); });
    }
  }

  // Content rises in once. It is never hidden, so a slow device can't show a blank section.
  var rising = all('main h2, .split > h3, .big, .more > p, .stats > div, .card, .facts > div, .rows > div, .role, .jobs > div, .learn > div, .contact h2, .mail, .foot-cols > *');
  gsap.set(rising, { y: 28 });
  ScrollTrigger.batch(rising, {
    start: 'top 94%', once: true,
    onEnter: function (els) { gsap.to(els, { y: 0, duration: .7, stagger: .07, ease: 'power3.out', clearProps: 'transform' }); }
  });

  // Project illustrations drift inside their frame while the page scrolls
  all('.art svg').forEach(function (svg) {
    gsap.fromTo(svg, { y: 12 }, { y: -12, ease: 'none', scrollTrigger: { trigger: svg.parentNode, start: 'top bottom', end: 'bottom top', scrub: .6 } });
  });

  // Animation curve card: the dot follows the line it describes
  var curve = one('.curve'), dot = one('.dot');
  if (curve) {
    var len = curve.getTotalLength(), pos = { t: 0 };
    gsap.to(pos, {
      t: 1, duration: 2.2, ease: 'power2.inOut', repeat: -1, yoyo: true, repeatDelay: .6,
      onUpdate: function () { var p = curve.getPointAtLength(len * pos.t); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); },
      scrollTrigger: { trigger: curve, toggleActions: 'play pause resume pause' }
    });
  }

  // Counters run up once when they come into view; the final numbers are already in the page
  all('[data-count]').forEach(function (el) {
    var end = +el.textContent, dp = el.textContent.indexOf('.') > 0 ? 1 : 0, n = { v: 0 };
    gsap.to(n, {
      v: end, duration: 1.4, ease: 'power2.out', snap: { v: dp ? .1 : 1 },
      onUpdate: function () { el.textContent = n.v.toFixed(dp); },
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
  });

  // Skill and tool tags settle in group by group
  all('.chips').forEach(function (group) {
    gsap.from(group.children, { y: 14, scale: .9, duration: .5, stagger: .03, ease: 'back.out(1.6)', clearProps: 'transform', scrollTrigger: { trigger: group, start: 'top 92%', once: true } });
  });

  // Experience: a line fills down past each job while you read
  var roles = one('.roles');
  if (roles) {
    var track = document.createElement('span');
    track.className = 'track';
    track.appendChild(document.createElement('i'));
    roles.appendChild(track);
    gsap.fromTo(track.firstChild, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: roles, start: 'top 60%', end: 'bottom 60%', scrub: .4 } });
    all('.role').forEach(function (role) {
      ScrollTrigger.create({ trigger: role, start: 'top 60%', onEnter: function () { role.classList.add('reached'); }, onLeaveBack: function () { role.classList.remove('reached'); } });
    });
  }

  // University ranks climb from 10th to the real position
  all('.ranks strong').forEach(function (el) {
    var end = parseInt(el.textContent, 10), n = { v: 10 };
    gsap.to(n, {
      v: end, duration: 1.2, ease: 'power2.out', snap: 'v',
      onUpdate: function () { el.textContent = n.v + (['th', 'st', 'nd', 'rd'][n.v] || 'th'); },
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
  });

  // Flows: each one runs from trigger to result, then starts again while it is on screen
  all('.flow').forEach(function (flow, k) {
    var steps = all('li', flow);
    var tl = gsap.timeline({ repeat: -1, repeatDelay: 1, delay: k % 3 * .4, scrollTrigger: { trigger: flow, start: 'top 88%', end: 'bottom top', toggleActions: 'play pause resume pause' } });
    tl.call(function () { steps.forEach(function (s) { s.classList.remove('on'); }); });
    steps.forEach(function (s, i) {
      if (i) tl.fromTo(s, { '--p': 0 }, { '--p': 1, duration: .5, ease: 'power1.inOut' }, '+=.35');
      tl.call(function () { s.classList.add('on'); }, null, '+=.02');
    });
    tl.to({}, { duration: 1.6 });
  });

  if (document.fonts) document.fonts.ready.then(function () { select(at); ScrollTrigger.refresh(); });
})();

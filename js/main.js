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

  // Headings: words rise into place one after another, then the plain markup is put back
  function words(el, masked) {
    (function split(node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType !== 3) return split(n);
        var f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w.trim()) return f.appendChild(document.createTextNode(w));
          var o = document.createElement('span'), i = document.createElement('span');
          i.textContent = w;
          if (!masked) return f.appendChild(i);
          o.className = 'w'; o.setAttribute('aria-hidden', 'true');
          o.appendChild(i); f.appendChild(o);
        });
        node.replaceChild(f, n);
      });
    })(el);
  }
  function rise(title) {
    var plain = title.innerHTML;
    title.setAttribute('aria-label', title.textContent);
    words(title, true);
    gsap.from(all('.w > span', title), {
      yPercent: 115, rotation: 4, transformOrigin: '0 100%', duration: .85, stagger: .055, ease: 'power4.out',
      onComplete: function () { title.innerHTML = plain; title.removeAttribute('aria-label'); }
    });
  }
  rise(one('h1'));
  all('main h2, .contact h2').forEach(function (h) {
    ScrollTrigger.create({ trigger: h, start: 'top 92%', once: true, onEnter: function () { rise(h); } });
  });
  gsap.from('.intro > :not(h1)', { y: 18, autoAlpha: 0, duration: .7, delay: .35, stagger: .09, ease: 'power3.out' });

  if (canvas) {
    gsap.from(canvas, { y: 24, autoAlpha: 0, duration: .9, delay: .2, ease: 'power3.out' });
    // The page in the preview is put together piece by piece, then each block reacts when it is selected
    gsap.from(all('.b i', canvas), { scale: .4, autoAlpha: 0, duration: .55, delay: .5, stagger: .045, ease: 'back.out(1.5)', clearProps: 'all' });
    setInterval(function () {
      if (hovering || document.hidden || scrollY > innerHeight) return;
      select((at + 1) % blocks.length);
      gsap.fromTo(all('i', blocks[at]), { scale: .9 }, { scale: 1, duration: .6, delay: .3, stagger: .05, ease: 'back.out(2.5)', clearProps: 'transform' });
    }, 2600);
    // Text and preview leave at different speeds
    var leaving = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .5 };
    gsap.to(canvas, { yPercent: -14, ease: 'none', scrollTrigger: leaving });
    gsap.to('.intro', { yPercent: 10, ease: 'none', scrollTrigger: leaving });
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
  var rising = all('.split > h3, .more > p, .off, .sub, .rows > div, .role, .contact .mail, .foot-cols > *');
  gsap.set(rising, { y: 44 });
  ScrollTrigger.batch(rising, {
    start: 'top 94%', once: true,
    onEnter: function (els) { gsap.to(els, { y: 0, duration: .8, stagger: .08, ease: 'power3.out', clearProps: 'transform' }); }
  });

  // Boxes tip up into place
  var boxes = all('.stats > div, .card, .facts > div, .key');
  gsap.set(boxes, { y: 70, scale: .94, rotationX: -14, transformPerspective: 900, transformOrigin: '50% 100%' });
  ScrollTrigger.batch(boxes, {
    start: 'top 96%', once: true,
    onEnter: function (els) { gsap.to(els, { y: 0, scale: 1, rotationX: 0, duration: .9, stagger: .1, ease: 'power3.out', clearProps: 'transform,transformOrigin' }); }
  });

  // List items and workflow rows slide in from the side, one by one
  var sliding = all('.role li, .learn li, .jobs > div, .foot-cols li');
  gsap.set(sliding, { x: 36 });
  ScrollTrigger.batch(sliding, {
    start: 'top 95%', once: true,
    onEnter: function (els) { gsap.to(els, { x: 0, duration: .7, stagger: .07, ease: 'power3.out', clearProps: 'transform' }); }
  });

  // About: the opening sentence fills in word by word while you scroll
  var big = one('.big');
  words(big);
  gsap.fromTo(big.children, { opacity: .3 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: big, start: 'top 88%', end: 'top 50%', scrub: .4 } });

  // Automation: the dark panel widens to the full window
  gsap.fromTo('.auto', { clipPath: 'inset(0% 4% round 32px)' }, { clipPath: 'inset(0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.auto', start: 'top bottom', end: 'top 25%', scrub: .4 } });

  // Project illustrations drift inside their frame while the page scrolls
  all('.art svg').forEach(function (svg) {
    gsap.fromTo(svg, { y: 12 }, { y: -12, ease: 'none', scrollTrigger: { trigger: svg.parentNode, start: 'top bottom', end: 'bottom top', scrub: .6 } });
  });

  // Project illustrations: each one is built piece by piece, then keeps working while it is on screen
  var art = all('.art svg');
  function scene(svg, loop) {
    var tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 88%', end: 'bottom top', toggleActions: 'play pause resume pause' } });
    tl.from(all('rect, circle, path:not(.curve)', svg), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: .55, stagger: { amount: .9 }, ease: 'back.out(1.3)' });
    tl.add(loop(gsap.timeline({ repeat: -1, defaults: { duration: .6, ease: 'power2.inOut' } })), '+=.2');
    return tl;
  }
  function shape(svg, q) { return svg.querySelector(q); }
  // Leaves an unselected version behind when the selected one moves away
  function copy(el, name) {
    var c = el.cloneNode();
    c.setAttribute('class', name);
    c.removeAttribute('style'); c.removeAttribute('transform');
    el.parentNode.insertBefore(c, el);
  }

  // Block editor: the selection moves between the three columns
  scene(art[0], function (tl) {
    var frame = [shape(art[0], '.o1'), shape(art[0], 'rect:last-child')], cols = all('.a3', art[0]);
    [[114, 2], [-114, 0], [0, 1]].forEach(function (s) {
      tl.to(frame, { x: s[0] }, '+=.9').fromTo(cols[s[1]], { scale: 1 }, { immediateRender: false, scale: .93, duration: .18, repeat: 1, yoyo: true }, '-=.1');
    });
    return tl;
  });

  // Filters: the active one changes and the results answer
  scene(art[1], function (tl) {
    copy(all('.a1', art[1])[1], 'a3');
    var on = all('.a1', art[1])[1], results = all('g', art[1]);
    on.parentNode.insertBefore(on, results[0]);
    [[90, 74], [172, 54], [20, 62]].forEach(function (s) {
      tl.to(on, { attr: { x: s[0], width: s[1] } }, '+=.9')
        .to(results, { y: 14, opacity: .35, duration: .25, stagger: .06 }, '<.1')
        .to(results, { y: 0, opacity: 1, duration: .45, stagger: .08, ease: 'back.out(1.6)' });
    });
    return tl;
  });

  // Portal: ticking a topic reorders the list
  scene(art[2], function (tl) {
    var ticks = all('.a1', art[2]), rows = all('g', art[2]);
    copy(ticks[1], 'o3');
    art[2].insertBefore(ticks[1], rows[0]);
    tl.to(ticks[1], { y: 24, duration: .4 }, '+=.9')
      .to(rows[0], { y: 73 }, '<.2').to(rows[1], { y: -73 }, '<')
      .to(ticks[1], { y: 0, duration: .4 }, '+=1.1')
      .to(rows[1], { y: 73 }, '<.2').to(rows[2], { y: -73 }, '<')
      .to(rows, { y: 0 }, '+=1.1');
    return tl;
  });

  // Motion curve: the line draws itself, then the dot follows it
  var curve = shape(art[3], '.curve'), length = curve.getTotalLength();
  scene(art[3], function (tl) {
    var dot = shape(art[3], '.dot'), pos = { t: .5 };
    function move() { var p = curve.getPointAtLength(length * pos.t); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); }
    return tl.to(pos, { t: 1, duration: 1.1, onUpdate: move }).to(pos, { t: 0, duration: 2.2, onUpdate: move }, '+=.6').to(pos, { t: .5, duration: 1.1, onUpdate: move }, '+=.6');
  }).fromTo(curve, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, .3);

  // Shop: items go into the basket, then the order is paid
  scene(art[4], function (tl) {
    var items = all('.a2', art[4]).slice(0, 3), pay = shape(art[4], '.a1');
    items.forEach(function (it) {
      tl.fromTo(it, { scale: 1 }, { immediateRender: false, scale: 1.12, duration: .22, repeat: 1, yoyo: true }, '+=.35');
    });
    return tl.fromTo(pay, { scale: 1 }, { immediateRender: false, scale: .92, duration: .16, repeat: 1, yoyo: true }, '+=.3').to({}, { duration: .8 });
  });

  // With a mouse: cards lean towards the pointer, buttons follow it slightly
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var follow = function (el, move, rest) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        gsap.to(el, Object.assign({ duration: .5, ease: 'power3.out', overwrite: 'auto' }, move((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5)));
      });
      el.addEventListener('mouseleave', function () { gsap.to(el, Object.assign({ duration: .7, ease: 'power3.out', overwrite: 'auto' }, rest)); });
    };
    all('.card').forEach(function (c) {
      var k = c.classList.contains('wide') ? 3 : 6;
      follow(c, function (x, y) { return { rotationY: x * k, rotationX: y * -k, y: 0, scale: 1, transformPerspective: 900 }; }, { rotationY: 0, rotationX: 0 });
    });
    all('.btn, .talk').forEach(function (b) { follow(b, function (x, y) { return { x: x * 12, y: y * 10 }; }, { x: 0, y: 0 }); });
    all('.link-chips li').forEach(function (c) { follow(c, function () { return { y: -4 }; }, { y: 0 }); });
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
    gsap.from(group.children, { y: 30, scale: .7, duration: .6, stagger: .04, ease: 'back.out(1.8)', clearProps: 'transform', scrollTrigger: { trigger: group, start: 'top 92%', once: true } });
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
      tl.call(function () { s.classList.add('on'); }, null, '+=.02').fromTo(s, { scale: 1 }, { scale: 1.04, duration: .18, repeat: 1, yoyo: true, ease: 'power1.inOut' });
    });
    tl.to({}, { duration: 1.6 });
  });

  if (document.fonts) document.fonts.ready.then(function () { select(at); ScrollTrigger.refresh(); });
})();

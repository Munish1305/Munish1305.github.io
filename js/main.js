(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var animate = window.gsap && window.ScrollTrigger && !reduced;
  var top = document.querySelector('.top');
  var menuBtn = document.querySelector('.menu-btn');

  // Years of experience: full time from Sep 2024, internship not counted
  var years = document.querySelector('[data-years]');
  if (years) {
    var now = new Date();
    var months = (now.getFullYear() - 2024) * 12 + (now.getMonth() - 8) + 1;
    years.textContent = (Math.floor(months / 1.2) / 10).toFixed(1);
  }

  // Phone menu
  function menu(open) {
    top.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    document.documentElement.classList.toggle('locked', open);
  }
  menuBtn.addEventListener('click', function () { menu(!top.classList.contains('open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && top.classList.contains('open')) { menu(false); menuBtn.focus(); }
  });

  // A menu left open on a phone closes when the window grows to the desktop menu
  matchMedia('(min-width:901px)').addEventListener('change', function () { menu(false); });

  // Menu shows which section is on screen
  var links = [].slice.call(document.querySelectorAll('.top nav a'));
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) {
        var on = a.hash === '#' + e.target.id;
        a.classList.toggle('here', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('#home, main section, #contact').forEach(function (s) { spy.observe(s); });

  // Smooth scrolling lives here, not in CSS: CSS smooth scrolling fights ScrollTrigger's refresh.
  document.querySelectorAll('.top a, .cta a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.hash);
      if (!target) return;
      e.preventDefault();
      menu(false);
      history.pushState(null, '', a.hash);
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    });
  });

  // Hero: the editor's selection frame moves from block to block
  var canvas = document.querySelector('.canvas');
  var blocks = canvas.querySelectorAll('.b');
  var sel = canvas.querySelector('.sel');
  var at = 0, hovering = false, rename;
  function select(i) {
    var b = blocks[at = i];
    sel.style.transform = 'translate(' + b.offsetLeft + 'px,' + b.offsetTop + 'px)';
    sel.style.width = b.offsetWidth + 'px';
    sel.style.height = b.offsetHeight + 'px';
    // Rename the label halfway through the move, so it matches the block it is over
    clearTimeout(rename);
    rename = setTimeout(function () { sel.firstChild.textContent = b.dataset.label; }, sel.firstChild.textContent ? 280 : 0);
  }
  select(0);
  canvas.classList.add('ready');
  addEventListener('resize', function () { select(at); });
  blocks.forEach(function (b, i) { b.addEventListener('mouseenter', function () { select(i); }); });
  canvas.addEventListener('mouseenter', function () { hovering = true; });
  canvas.addEventListener('mouseleave', function () { hovering = false; });

  if (!animate) return;
  document.documentElement.classList.add('motion');
  gsap.registerPlugin(ScrollTrigger);
  setInterval(function () { if (!hovering && !document.hidden) select((at + 1) % blocks.length); }, 2600);

  // Headline: words rise into place one after another, then the plain text is put back
  var title = document.querySelector('.intro h1'), text = title.textContent;
  title.setAttribute('aria-label', text);
  title.innerHTML = text.split(' ').map(function (w) { return '<span class="w" aria-hidden="true"><span>' + w + '</span></span>'; }).join(' ');
  gsap.from('.w > span', {
    yPercent: 115, duration: .8, stagger: .05, ease: 'power4.out',
    onComplete: function () { title.textContent = text; title.removeAttribute('aria-label'); }
  });
  gsap.from('.intro > :not(h1)', { y: 18, autoAlpha: 0, duration: .7, delay: .35, stagger: .09, ease: 'power3.out' });
  gsap.from('.canvas', { y: 24, autoAlpha: 0, duration: .9, delay: .2, ease: 'power3.out' });

  // The hero preview leans slightly towards the mouse
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    gsap.set(canvas, { transformPerspective: 1000 });
    var leanX = gsap.quickTo(canvas, 'rotationX', { duration: .7, ease: 'power3.out' });
    var leanY = gsap.quickTo(canvas, 'rotationY', { duration: .7, ease: 'power3.out' });
    var hero = document.querySelector('.hero');
    hero.addEventListener('mousemove', function (e) {
      leanY((e.clientX / innerWidth - .5) * 8);
      leanX((e.clientY / innerHeight - .5) * -6);
    });
    hero.addEventListener('mouseleave', function () { leanX(0); leanY(0); });
  }

  // Reading progress along the bottom edge of the header
  var bar = document.createElement('i');
  bar.className = 'progress';
  top.appendChild(bar);
  gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

  // Logo strip: a slow loop, paused on hover
  var list = document.querySelector('.logos ul');
  var copy = list.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  list.parentNode.appendChild(copy);
  var strip = gsap.fromTo('.logos ul', { xPercent: 0 }, { xPercent: -100, duration: 48, ease: 'none', repeat: -1 });
  list.parentNode.addEventListener('mouseenter', function () { gsap.to(strip, { timeScale: 0, duration: .4 }); });
  list.parentNode.addEventListener('mouseleave', function () { gsap.to(strip, { timeScale: 1, duration: .4 }); });

  // Content rises in once. It is never hidden, so a slow device can't show a blank section.
  var rising = 'main h2, .stats > div, .card, .rows > div, .role, .jobs > div, .tiles > div, .learn > div:not(.ranks), .ranks li, .contact h2, .links a';
  gsap.set(rising, { y: 20 });
  ScrollTrigger.batch(rising, {
    start: 'top 92%', once: true,
    onEnter: function (els) { gsap.to(els, { y: 0, duration: .6, stagger: .07, ease: 'power3.out' }); }
  });

  // Counters run up once when they come into view; the final numbers are already in the page
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var end = +el.textContent, dp = el.textContent.indexOf('.') > 0 ? 1 : 0, n = { v: 0 };
    gsap.to(n, {
      v: end, duration: 1.4, ease: 'power2.out', snap: { v: dp ? 0.1 : 1 },
      onUpdate: function () { el.textContent = n.v.toFixed(dp); },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    });
  });

  // Skill tags settle in group by group
  gsap.utils.toArray('.chips').forEach(function (group) {
    gsap.from(group.children, { y: 14, scale: .9, duration: .5, stagger: .03, ease: 'back.out(1.6)', scrollTrigger: { trigger: group, start: 'top 90%', once: true } });
  });

  // Project drawings drift a little as the page scrolls
  gsap.utils.toArray('.art svg').forEach(function (svg) {
    gsap.fromTo(svg, { y: 12 }, { y: -12, ease: 'none', scrollTrigger: { trigger: svg.parentNode, start: 'top bottom', end: 'bottom top', scrub: .6 } });
  });

  // Experience: a line fills down past each job while you read
  var roles = document.querySelector('.roles'), track = document.createElement('span');
  track.className = 'track';
  track.appendChild(document.createElement('i'));
  roles.appendChild(track);
  gsap.fromTo(track.firstChild, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: roles, start: 'top 60%', end: 'bottom 60%', scrub: .4 } });
  gsap.utils.toArray('.role').forEach(function (role) {
    ScrollTrigger.create({ trigger: role, start: 'top 60%', onEnter: function () { role.classList.add('reached'); }, onLeaveBack: function () { role.classList.remove('reached'); } });
  });

  // University ranks climb from 10th to the real position
  document.querySelectorAll('.ranks strong').forEach(function (el) {
    var end = parseInt(el.textContent, 10), n = { v: 10 };
    gsap.to(n, {
      v: end, duration: 1.2, ease: 'power2.out', snap: 'v',
      onUpdate: function () { el.textContent = n.v + (['th', 'st', 'nd', 'rd'][n.v] || 'th'); },
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
  });

  // Easing curve: the dot follows the line it describes
  var curve = document.querySelector('.curve'), dot = document.querySelector('.dot');
  var len = curve.getTotalLength(), pos = { t: 0 };
  gsap.to(pos, {
    t: 1, duration: 2.2, ease: 'power2.inOut', repeat: -1, yoyo: true, repeatDelay: .6,
    onUpdate: function () { var p = curve.getPointAtLength(len * pos.t); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); },
    scrollTrigger: { trigger: curve, toggleActions: 'play pause resume pause' }
  });

  // n8n: an enquiry runs through the workflow, node by node
  gsap.matchMedia().add({ wide: '(min-width:901px)', tall: '(max-width:900px)' }, function (c) {
    var nodes = gsap.utils.toArray('.node'), wires = gsap.utils.toArray('.wire i');
    var axis = c.conditions.wide ? 'scaleX' : 'scaleY', from = {}, to = { duration: .5, ease: 'power1.inOut' };
    from[axis] = 0; to[axis] = 1;
    gsap.set(wires, from);
    var tl = gsap.timeline({ repeat: -1, repeatDelay: .8, scrollTrigger: { trigger: '.flow', start: 'top 80%', end: 'bottom top', toggleActions: 'play pause resume pause' } });
    tl.call(function () { nodes.forEach(function (n) { n.classList.remove('on'); }); });
    nodes.forEach(function (n, i) {
      tl.call(function () { n.classList.add('on'); }, null, '+=.05');
      if (wires[i]) tl.to(wires[i], to, '+=.4');
    });
    tl.to(wires, { opacity: 0, duration: .4 }, '+=2');
    return function () { nodes.forEach(function (n) { n.classList.remove('on'); }); };
  });

  if (document.fonts) document.fonts.ready.then(function () { select(at); ScrollTrigger.refresh(); });
})();

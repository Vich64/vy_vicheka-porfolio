(function () {
  const root = document.documentElement;
  const EMAIL = 'vicheka.vy@student.cadt.edu.kh';

  /* ---------- theme toggle ---------- */
  const themeBtn = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const currentTheme = () => root.getAttribute('data-theme') || (prefersDark.matches ? 'dark' : 'light');
  themeBtn.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById('burger');
  const links = document.getElementById('navLinks');
  const closeMenu = () => { links.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- nav state on scroll ---------- */
  const nav = document.querySelector('.nav');
  const toTop = document.getElementById('toTop');
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 8);
    toTop.classList.toggle('is-visible', y > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- active nav link ---------- */
  const navAnchors = [...links.querySelectorAll('a')];
  const sections = navAnchors.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* ---------- reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el, i) => {
      el.style.transitionDelay = ((i % 4) * 70) + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }

  /* ---------- count-up stats ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      countIO.unobserve(el);
      if (reduce) return;
      const end = +el.dataset.count, suffix = el.dataset.suffix || '';
      const start = performance.now(), dur = 1200;
      const tick = now => {
        const t = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3))) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => countIO.observe(c));

  /* ---------- highlight carousel ---------- */
  const slides = document.querySelectorAll('#highlight .slide');
  const dots = document.querySelectorAll('#highlight .dots button');
  let idx = 0, timer;
  const show = i => {
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('is-active', n === idx));
    dots.forEach((d, n) => { d.classList.toggle('is-active', n === idx); d.setAttribute('aria-selected', String(n === idx)); });
  };
  const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => show(idx + 1), 6000); };
  dots.forEach((d, n) => d.addEventListener('click', () => { show(n); auto(); }));
  show(0); auto();

  /* ---------- contact form → mailto ---------- */
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ['name', 'email', 'message'].forEach(n => {
      const f = form.elements[n];
      const bad = !f.value.trim() || (n === 'email' && !f.checkValidity());
      f.classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) {
      note.textContent = 'Please fill in your name, a valid email and a message.';
      note.classList.add('err');
      return;
    }
    note.classList.remove('err');
    const d = Object.fromEntries(new FormData(form));
    const subject = `${d.topic} — from ${d.name}`;
    const body = `${d.message}\n\n— ${d.name}\n${d.email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Your email app should open now. Thanks for reaching out!';
  });
  form.querySelectorAll('input, textarea').forEach(f => f.addEventListener('input', () => f.classList.remove('invalid')));

  document.getElementById('footerForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = document.getElementById('footerEmail').value.trim();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${encodeURIComponent('Hi Vicheka,\n\nYou can reach me at: ' + v)}`;
  });

  /* ---------- photo lightbox ---------- */
  const lb = document.getElementById('lightbox');
  if (lb && typeof lb.showModal === 'function') {
    const lbImg = lb.querySelector('img');
    const lbCap = lb.querySelector('.lightbox__cap');
    document.querySelectorAll('[data-full]').forEach(btn => btn.addEventListener('click', () => {
      lbImg.src = btn.dataset.full;
      lbImg.alt = btn.querySelector('img').alt;
      lbCap.textContent = btn.dataset.caption || '';
      lb.showModal();
    }));
    lb.querySelector('.lightbox__close').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  }

  /* ---------- year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();

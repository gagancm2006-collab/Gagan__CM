/* ============================================================
   Gagan CM — Portfolio  |  script.js
   All features are self-contained. No external libraries.
============================================================ */

'use strict';

/* ============================================================
   1. LOADER
============================================================ */
(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 1600);
  });
})();

/* ============================================================
   2. SCROLL PROGRESS BAR
============================================================ */
(function () {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const docH   = document.documentElement.scrollHeight - window.innerHeight;
    const pct    = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ============================================================
   3. CUSTOM CURSOR  (desktop only)
============================================================ */
(function () {
  if (window.matchMedia('(hover: none)').matches) return;
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let rx = 0, ry = 0, mx = 0, my = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
  });

  // Ring lags behind slightly
  function animateRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Expand ring on interactive elements
  document.querySelectorAll('a, button, [role="button"]').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
})();

/* ============================================================
   4. NAV — compact on scroll + mobile toggle + Escape
============================================================ */
(function () {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (!navbar || !toggle || !navLinks) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ============================================================
   5. THEME TOGGLE
============================================================ */
(function () {
  const btn     = document.getElementById('themeToggle');
  const moon    = btn && btn.querySelector('.icon-moon');
  const sun     = btn && btn.querySelector('.icon-sun');
  const body    = document.body;
  if (!btn) return;

  function applyTheme(theme) {
    if (theme === 'light') {
      body.classList.replace('theme-dark', 'theme-light') ||
      body.classList.add('theme-light');
      if (moon) moon.style.display = 'none';
      if (sun)  sun.style.display  = '';
    } else {
      body.classList.replace('theme-light', 'theme-dark') ||
      body.classList.add('theme-dark');
      if (moon) moon.style.display = '';
      if (sun)  sun.style.display  = 'none';
    }
    localStorage.setItem('gc-theme', theme);
  }

  // Restore saved preference
  const saved = localStorage.getItem('gc-theme') || 'dark';
  applyTheme(saved);

  btn.addEventListener('click', () => {
    const current = body.classList.contains('theme-light') ? 'light' : 'dark';
    applyTheme(current === 'light' ? 'dark' : 'light');
  });
})();

/* ============================================================
   6. SCROLL ANIMATIONS (IntersectionObserver)
============================================================ */
(function () {
  // Fade-up for sections and cards
  const fadeObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(
    '#hero .hero-left, #hero .hero-right, ' +
    '.section-header, .about-grid, .about-card, ' +
    '.skill-category, .project-card, .hackathon-card, ' +
    '.leadership-card, .contact-grid, .contact-card, ' +
    '.section-intro, .repo-card'
  ).forEach(el => {
    el.classList.add('fade-target');
    fadeObs.observe(el);
  });

  // Timeline items slide in from left
  const tlObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 120);
        tlObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.timeline-item').forEach(el => tlObs.observe(el));

  // Skill pills stagger in
  const pillObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-pill').forEach((pill, i) => {
          setTimeout(() => pill.classList.add('visible'), i * 60);
        });
        pillObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.skill-category').forEach(el => pillObs.observe(el));
})();

/* ============================================================
   7. COMMAND PALETTE  (Ctrl+K)
============================================================ */
(function () {
  const overlay  = document.getElementById('cmdPalette');
  const input    = document.getElementById('cmdInput');
  const list     = document.getElementById('cmdList');
  const openBtn  = document.getElementById('cmdPaletteBtn');
  if (!overlay || !input || !list) return;

  const NAV_ITEMS = [
    { icon: '⌂', label: 'Home',          hint: '#hero',        href: '#hero' },
    { icon: '◈', label: 'About',         hint: '#about',       href: '#about' },
    { icon: '◉', label: 'Education',     hint: '#education',   href: '#education' },
    { icon: '◇', label: 'Skills',        hint: '#skills',      href: '#skills' },
    { icon: '◆', label: 'Projects',      hint: '#projects',    href: '#projects' },
    { icon: '⚡', label: 'Hackathons',    hint: '#hackathons',  href: '#hackathons' },
    { icon: '◈', label: 'Leadership',    hint: '#leadership',  href: '#leadership' },
    { icon: '❯', label: 'Terminal',      hint: '#terminal',    href: '#terminal' },
    { icon: '⬡', label: 'GitHub Repos',  hint: '#github-repos',href: '#github-repos' },
    { icon: '✉', label: 'Contact',       hint: '#contact',     href: '#contact' },
    { icon: '↗', label: 'Open GitHub',   hint: 'external',     href: 'https://github.com/gagancm2006-collab', external: true },
    { icon: '↗', label: 'Open LinkedIn', hint: 'external',     href: 'https://linkedin.com/in/gagan-cm-7354943ba', external: true },
  ];

  let activeIdx = 0;

  function renderList(query) {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? NAV_ITEMS.filter(i => i.label.toLowerCase().includes(q))
      : NAV_ITEMS;

    list.innerHTML = filtered.map((item, i) => `
      <li role="option" data-href="${item.href}" data-external="${!!item.external}" data-idx="${i}"
          class="${i === 0 ? 'active' : ''}">
        <span class="cmd-icon">${item.icon}</span>
        <span class="cmd-label">${item.label}</span>
        <span class="cmd-hint">${item.hint}</span>
      </li>
    `).join('');

    activeIdx = 0;
    list.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', () => navigate(li));
    });
  }

  function navigate(li) {
    const href     = li.dataset.href;
    const external = li.dataset.external === 'true';
    close();
    if (external) { window.open(href, '_blank', 'noopener'); return; }
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }

  function open() {
    overlay.hidden = false;
    input.value = '';
    renderList('');
    requestAnimationFrame(() => input.focus());
  }

  function close() {
    overlay.hidden = true;
    input.value = '';
  }

  function moveCursor(dir) {
    const items = list.querySelectorAll('li');
    if (!items.length) return;
    items[activeIdx].classList.remove('active');
    activeIdx = (activeIdx + dir + items.length) % items.length;
    items[activeIdx].classList.add('active');
    items[activeIdx].scrollIntoView({ block: 'nearest' });
  }

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      overlay.hidden ? open() : close();
    }
    if (!overlay.hidden) {
      if (e.key === 'Escape')    close();
      if (e.key === 'ArrowDown') { e.preventDefault(); moveCursor(1); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); moveCursor(-1); }
      if (e.key === 'Enter') {
        const active = list.querySelector('li.active');
        if (active) navigate(active);
      }
    }
  });

  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  if (openBtn) openBtn.addEventListener('click', open);
  input.addEventListener('input', () => renderList(input.value));
})();

/* ============================================================
   8. PROJECT DETAIL MODAL
============================================================ */
(function () {
  const modal     = document.getElementById('projectModal');
  const closeBtn  = document.getElementById('modalClose');
  const title     = document.getElementById('modalTitle');
  const details   = document.getElementById('modalDetails');
  const techRow   = document.getElementById('modalTech');
  const ghLink    = document.getElementById('modalGithub');
  if (!modal) return;

  function openModal(card) {
    title.textContent   = card.dataset.title   || 'Project';
    details.textContent = card.dataset.details || 'No details available.';
    ghLink.href         = card.dataset.github  || '#';
    const techStr = card.dataset.tech || '';
    techRow.innerHTML = techStr.split(',').map(t => `<span class="tag">${t.trim()}</span>`).join('');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-expand-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.closest('.project-card')));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();

/* ============================================================
   9. INTERACTIVE TERMINAL
============================================================ */
(function () {
  const output = document.getElementById('termOutput');
  const input  = document.getElementById('termInput');
  if (!output || !input) return;

  const COMMANDS = {
    help: () => [
      { type: 'info', text: '╔══════════════════════════════╗' },
      { type: 'info', text: '║   Available Commands          ║' },
      { type: 'info', text: '╚══════════════════════════════╝' },
      { type: 'out',  text: '  about       — About Gagan CM' },
      { type: 'out',  text: '  skills      — Technical skill categories' },
      { type: 'out',  text: '  education   — Academic background' },
      { type: 'out',  text: '  projects    — Project showcase' },
      { type: 'out',  text: '  hackathons  — Hackathon participation' },
      { type: 'out',  text: '  contact     — Contact information' },
      { type: 'out',  text: '  github      — Open GitHub profile' },
      { type: 'out',  text: '  whoami      — Display identity' },
      { type: 'out',  text: '  clear       — Clear terminal' },
      { type: 'out',  text: '  help        — Show this list' },
    ],

    whoami: () => [
      { type: 'out', text: 'Gagan CM' },
      { type: 'out', text: 'Aspiring Software Developer' },
      { type: 'out', text: 'CSE Student · PESITM Shivamogga · VTU · 2029' },
    ],

    about: () => [
      { type: 'info', text: '— About Gagan CM —' },
      { type: 'out',  text: 'Name       : Gagan CM' },
      { type: 'out',  text: 'Role       : Aspiring Software Developer' },
      { type: 'out',  text: 'College    : PESITM, Shivamogga (VTU)' },
      { type: 'out',  text: 'Location   : Bhadravathi, Karnataka, India' },
      { type: 'out',  text: 'Interests  : Python, Web Dev, Hackathons' },
      { type: 'out',  text: 'Philosophy : Write code that solves real problems.' },
    ],

    skills: () => [
      { type: 'info', text: '— Technical Skills —' },
      { type: 'out',  text: 'Programming  : Python (Beginner), C, C++, Java, JavaScript' },
      { type: 'out',  text: 'Web          : HTML, CSS, React.js (Basic), Node.js (Basic)' },
      { type: 'out',  text: 'Databases    : MySQL, MongoDB, Firebase' },
      { type: 'out',  text: 'Tools        : Git, GitHub, VS Code, Postman' },
      { type: 'out',  text: 'AI APIs      : Gemini API, OpenAI API' },
    ],

    education: () => [
      { type: 'info', text: '— Academic Background —' },
      { type: 'out',  text: 'Degree   : B.E. Computer Science & Engineering' },
      { type: 'out',  text: 'College  : PES Institute of Technology and Management' },
      { type: 'out',  text: 'Location : Shivamogga, Karnataka' },
      { type: 'out',  text: 'Uni      : Visvesvaraya Technological University (VTU)' },
      { type: 'out',  text: 'Year     : 2025 – 2029 (Expected)' },
    ],

    projects: () => [
      { type: 'info', text: '— Projects —' },
      { type: 'out',  text: 'Projects are in progress. Check back soon.' },
      { type: 'out',  text: 'GitHub: https://github.com/gagancm2006-collab' },
    ],

    hackathons: () => [
      { type: 'info', text: '— Hackathons —' },
      { type: 'out',  text: 'Participant in college-level hackathons at PESITM, Shivamogga.' },
      { type: 'out',  text: 'Focus: team collaboration, rapid prototyping, real problem-solving.' },
      { type: 'out',  text: 'More entries will be added as I participate in future events.' },
    ],

    contact: () => [
      { type: 'info', text: '— Contact Information —' },
      { type: 'out',  text: 'Email    : gagancm2006@gmail.com' },
      { type: 'out',  text: 'Phone    : +91 9611378759' },
      { type: 'out',  text: 'GitHub   : github.com/gagancm2006-collab' },
      { type: 'out',  text: 'LinkedIn : linkedin.com/in/gagan-cm-7354943ba' },
    ],

    github: () => {
      window.open('https://github.com/gagancm2006-collab', '_blank', 'noopener');
      return [{ type: 'out', text: 'Opening GitHub profile…' }];
    },

    clear: () => {
      output.innerHTML = '';
      return [];
    },
  };

  function printLine(type, text) {
    const span = document.createElement('span');
    span.className = `t-line t-${type}`;
    span.textContent = text;
    output.appendChild(span);
  }

  function printBlank() {
    const span = document.createElement('span');
    span.className = 't-line t-blank';
    output.appendChild(span);
  }

  function run(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    // Echo the command
    printLine('cmd', '❯ ' + raw.trim());

    if (COMMANDS[cmd]) {
      const lines = COMMANDS[cmd]();
      lines.forEach(l => printLine(l.type, l.text));
    } else {
      printLine('err', `Command not found: "${cmd}". Type 'help' for available commands.`);
    }
    printBlank();
    output.scrollTop = output.scrollHeight;
  }

  // History navigation
  const history = [];
  let histIdx = -1;

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const val = input.value;
      if (val.trim()) history.unshift(val);
      histIdx = -1;
      run(val);
      input.value = '';
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (histIdx < history.length - 1) {
        histIdx++;
        input.value = history[histIdx];
      }
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx > 0) {
        histIdx--;
        input.value = history[histIdx];
      } else {
        histIdx = -1;
        input.value = '';
      }
    }
  });

  // Welcome message
  printLine('info', 'Welcome to Gagan CM\'s portfolio terminal.');
  printLine('out',  'Type  help  to see available commands.');
  printBlank();
})();

/* ============================================================
   10. GITHUB REPOSITORIES
============================================================ */
(function () {
  const grid = document.getElementById('reposGrid');
  if (!grid) return;

  const LANG_COLORS = {
    Python: '#3572A5', JavaScript: '#f1e05a', HTML: '#e34c26',
    CSS: '#563d7c', TypeScript: '#2b7489', Java: '#b07219',
    'C++': '#f34b7d', C: '#555555', Shell: '#89e051',
  };

  fetch('https://api.github.com/users/gagancm2006-collab/repos?sort=updated&per_page=6')
    .then(r => {
      if (!r.ok) throw new Error('API error ' + r.status);
      return r.json();
    })
    .then(repos => {
      if (!repos.length) {
        grid.innerHTML = '<p class="repo-error">No public repositories found yet.</p>';
        return;
      }

      grid.innerHTML = repos.map(repo => {
        const langColor = repo.language ? (LANG_COLORS[repo.language] || '#B69A62') : null;
        const langBadge = repo.language
          ? `<span class="repo-lang" style="border-left: 3px solid ${langColor}">${repo.language}</span>`
          : '';
        const desc = repo.description || 'No description provided.';
        return `
          <div class="repo-card fade-target">
            <a class="repo-name" href="${repo.html_url}" target="_blank" rel="noopener">${repo.name}</a>
            <p class="repo-desc">${desc}</p>
            ${langBadge}
          </div>`;
      }).join('');

      // Observe newly injected cards
      grid.querySelectorAll('.fade-target').forEach(el => {
        const obs = new IntersectionObserver(entries => {
          entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
        }, { threshold: 0.08 });
        obs.observe(el);
      });
    })
    .catch(() => {
      grid.innerHTML = `<p class="repo-error">Could not load repositories.
        <a href="https://github.com/gagancm2006-collab" target="_blank" rel="noopener">Visit GitHub directly →</a></p>`;
    });
})();

/* ============================================================
   11. CONTACT FORM  (mailto — no fake send)
============================================================ */
(function () {
  const form    = document.getElementById('contactForm');
  const notice  = document.getElementById('form-notice');
  if (!form) return;

  function setErr(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }
  function clearErrs() {
    ['err-name', 'err-email', 'err-msg'].forEach(id => setErr(id, ''));
    form.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearErrs();

    const name  = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const msg   = form.elements.message.value.trim();
    let valid   = true;

    if (!name) {
      setErr('err-name', 'Please enter your name.');
      form.elements.name.classList.add('invalid');
      valid = false;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRe.test(email)) {
      setErr('err-email', 'Please enter a valid email address.');
      form.elements.email.classList.add('invalid');
      valid = false;
    }
    if (!msg || msg.length < 10) {
      setErr('err-msg', 'Message must be at least 10 characters.');
      form.elements.message.classList.add('invalid');
      valid = false;
    }

    if (!valid) return;

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    const mailto  = `mailto:gagancm2006@gmail.com?subject=${subject}&body=${body}`;

    notice.hidden = false;
    notice.innerHTML = `Your email client will open with this message pre-filled.
      If it doesn't, send directly to
      <a href="${mailto}">gagancm2006@gmail.com</a>.`;

    window.location.href = mailto;
  });
})();

/* ============================================================
   12. BACK TO TOP
============================================================ */
(function () {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   13. EASTER EGG  (Konami code: ↑↑↓↓←→←→BA)
============================================================ */
(function () {
  const egg      = document.getElementById('easterEgg');
  const closeBtn = document.getElementById('easterClose');
  if (!egg) return;

  const SEQUENCE = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let pos = 0;

  document.addEventListener('keydown', e => {
    if (e.key === SEQUENCE[pos]) {
      pos++;
      if (pos === SEQUENCE.length) {
        egg.hidden = false;
        pos = 0;
      }
    } else {
      pos = e.key === SEQUENCE[0] ? 1 : 0;
    }
  });

  function closeEgg() { egg.hidden = true; }
  if (closeBtn) closeBtn.addEventListener('click', closeEgg);
  egg.addEventListener('click', e => { if (e.target === egg) closeEgg(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !egg.hidden) closeEgg(); });
})();

/* ============================================================
   VISUAL ENHANCEMENT — section title underline trigger +
   card float pause on focus (accessibility)
============================================================ */

(function () {
  // Animate the gold underline under section titles when they scroll in
  const titleObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('title-visible');
        titleObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('h2.section-title').forEach(el => titleObs.observe(el));

  // Pause card float animations when keyboard-focused (accessibility)
  document.querySelectorAll('.project-card, .skill-category').forEach(card => {
    card.addEventListener('focusin',  () => card.style.animationPlayState = 'paused');
    card.addEventListener('focusout', () => card.style.animationPlayState = '');
  });
})();

/* ============================================================
   FOOTER ENHANCEMENTS
============================================================ */
(function () {
  // Auto-update copyright year
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Footer back-to-top button
  const footerTopBtn = document.getElementById('footerBackTop');
  if (footerTopBtn) {
    footerTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Animate the gold divider when footer scrolls into view
  const footer = document.getElementById('site-footer');
  if (footer) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          footer.classList.add('footer-animate');
          obs.unobserve(footer);
        }
      });
    }, { threshold: 0.15 });
    obs.observe(footer);
  }
})();

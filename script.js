/* ==========================================================================
   AI IMPACT SUMMIT 2026 — SCRIPT
   Organized in independent modules, initialized on DOMContentLoaded
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initParticleBackground();
  initCursorGlow();
  initNavbar();
  initSmoothScroll();
  initRippleButtons();
  initRevealOnScroll();
  initCounters();
  initGallery();
  initLightbox();
  initQuiz();
  initWorldMap();
  initBackToTop();
  initWatchHighlights();
});

/* ---------------------------------------------------------------
   1. PAGE LOADER
--------------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('loader-hidden'), 500);
  });
  // Fallback in case load event already fired
  setTimeout(() => loader.classList.add('loader-hidden'), 2200);
}

/* ---------------------------------------------------------------
   2. PARTICLE / STARFIELD BACKGROUND
--------------------------------------------------------------- */
function initParticleBackground() {
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(90, Math.floor((w * h) / 18000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      hue: Math.random() > 0.5 ? '0,212,255' : '124,58,237',
      alpha: Math.random() * 0.5 + 0.2
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }

  resize();
  createParticles();
  tick();
  window.addEventListener('resize', () => { resize(); createParticles(); });
}

/* ---------------------------------------------------------------
   3. CURSOR GLOW (mouse movement effect)
--------------------------------------------------------------- */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  window.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });

  // Subtle parallax on hero orbit field
  const orbitField = document.getElementById('orbitField');
  if (orbitField) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 24;
      const y = (e.clientY / window.innerHeight - 0.5) * 24;
      orbitField.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
}

/* ---------------------------------------------------------------
   4. NAVBAR: scroll state, active link, mobile toggle
--------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id], .hero[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    let current = 'home';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) current = sec.id;
    });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
  });

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  links.forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));

  document.getElementById('navCta').addEventListener('click', () => {
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------------
   5. SMOOTH SCROLL for data-scroll buttons
--------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('[data-scroll]').forEach(el => {
    el.addEventListener('click', () => {
      const target = document.querySelector(el.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ---------------------------------------------------------------
   6. BUTTON RIPPLE EFFECT
--------------------------------------------------------------- */
function initRippleButtons() {
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--rx', `${e.clientX - rect.left}px`);
      btn.style.setProperty('--ry', `${e.clientY - rect.top}px`);
      btn.classList.remove('rippling');
      void btn.offsetWidth; // reflow to restart animation
      btn.classList.add('rippling');
    });
  });
}

/* ---------------------------------------------------------------
   7. REVEAL ON SCROLL (IntersectionObserver)
--------------------------------------------------------------- */
function initRevealOnScroll() {
  const items = document.querySelectorAll('.reveal-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(item => observer.observe(item));
}

/* ---------------------------------------------------------------
   8. ANIMATED STAT COUNTERS
--------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1800;
      const start = performance.now();

      function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        el.textContent = value.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString() + suffix;
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => observer.observe(c));
}

/* ---------------------------------------------------------------
   9. GALLERY (masonry generation + filtering)
--------------------------------------------------------------- */
const galleryData = [
  { cat: 'robots', title: 'Humanoid Assistant Prototype', h: 240, colors: ['#2563EB', '#00D4FF'] },
  { cat: 'cities', title: 'Adaptive Traffic Grid', h: 300, colors: ['#7C3AED', '#2563EB'] },
  { cat: 'health', title: 'Diagnostic Imaging Model', h: 210, colors: ['#00D4FF', '#7C3AED'] },
  { cat: 'education', title: 'Classroom AI Tutor', h: 260, colors: ['#2563EB', '#7C3AED'] },
  { cat: 'robotics', title: 'Warehouse Automation Arm', h: 320, colors: ['#00D4FF', '#2563EB'] },
  { cat: 'space', title: 'Earth Observation Satellite', h: 230, colors: ['#7C3AED', '#00D4FF'] },
  { cat: 'chips', title: 'Next-Gen AI Accelerator', h: 280, colors: ['#2563EB', '#00D4FF'] },
  { cat: 'robots', title: 'Companion Robotics Demo', h: 200, colors: ['#7C3AED', '#2563EB'] },
  { cat: 'cities', title: 'Smart Grid Control Room', h: 250, colors: ['#00D4FF', '#7C3AED'] },
  { cat: 'health', title: 'Surgical Assist Robotics', h: 290, colors: ['#2563EB', '#7C3AED'] },
  { cat: 'education', title: 'Virtual Lab Simulation', h: 220, colors: ['#00D4FF', '#2563EB'] },
  { cat: 'robotics', title: 'Quadruped Field Inspector', h: 270, colors: ['#7C3AED', '#00D4FF'] },
  { cat: 'space', title: 'Lunar Rover Concept', h: 240, colors: ['#2563EB', '#00D4FF'] },
  { cat: 'chips', title: 'Wafer-Scale Chip Reveal', h: 310, colors: ['#7C3AED', '#2563EB'] },
];

function initGallery() {
  const grid = document.getElementById('masonryGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function render(filter) {
    grid.innerHTML = '';
    galleryData
      .filter(item => filter === 'all' || item.cat === filter)
      .forEach((item, i) => {
        const el = document.createElement('div');
        el.className = 'masonry-item';
        el.dataset.title = item.title;
        el.dataset.cat = item.cat;
        el.innerHTML = `
          <div class="masonry-visual" style="height:${item.h}px;background:linear-gradient(160deg, ${item.colors[0]}, ${item.colors[1]});"></div>
          <div class="masonry-caption">${item.title}</div>
        `;
        el.style.animationDelay = `${i * 40}ms`;
        grid.appendChild(el);
      });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
  });

  render('all');
}

/* ---------------------------------------------------------------
   10. LIGHTBOX
--------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const media = document.getElementById('lightboxMedia');
  const caption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');

  document.addEventListener('click', (e) => {
    const item = e.target.closest('.masonry-item');
    if (!item) return;
    const visual = item.querySelector('.masonry-visual');
    media.innerHTML = `<div style="width:100%;height:340px;background:${visual.style.background};border-radius:16px;"></div>`;
    caption.textContent = item.dataset.title;
    lightbox.classList.add('open');
  });

  closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('open'); });
}

/* ---------------------------------------------------------------
   11. QUIZ (10 questions, scoring, restart)
--------------------------------------------------------------- */
const quizQuestions = [
  { q: 'What does the "P" in the summit theme "People, Planet, Progress" primarily emphasize?', options: ['Profit margins', 'Human opportunity and oversight', 'Product launches', 'Patents filed'], correct: 1 },
  { q: 'Which of these is a core goal of "Responsible AI"?', options: ['Maximizing model size at any cost', 'Transparency and accountability', 'Avoiding all regulation', 'Reducing public access to research'], correct: 1 },
  { q: 'In the "Planet" pillar, what is a key concern?', options: ['App store rankings', 'The energy footprint of compute', 'Marketing budgets', 'Screen time limits'], correct: 1 },
  { q: 'What is "open-weight" AI?', options: ['A fitness tracking app', 'A model whose parameters are published for others to use', 'A cloud pricing plan', 'A hardware benchmark'], correct: 1 },
  { q: 'Which sector uses AI for crop-health monitoring at the summit?', options: ['Agriculture', 'Finance', 'Space', 'Cybersecurity'], correct: 0 },
  { q: 'What is a common use of AI in cybersecurity?', options: ['Designing logos', 'Detecting new attack patterns quickly', 'Writing marketing emails', 'Scheduling meetings'], correct: 1 },
  { q: 'What does "digital inclusion" aim to achieve?', options: ['Faster stock trading', 'Wider access to AI tools regardless of bandwidth or ability', 'More advertising', 'Higher subscription prices'], correct: 1 },
  { q: 'Predictive maintenance in manufacturing mainly helps to:', options: ['Increase unplanned downtime', 'Catch equipment failure before it happens', 'Reduce product quality', 'Slow down production lines'], correct: 1 },
  { q: 'What is the purpose of the summit\'s interactive world map?', options: ['To sell travel packages', 'To show participating countries and delegates', 'To display weather forecasts', 'To rank countries by GDP'], correct: 1 },
  { q: 'Why does the summit pair new AI capability with safeguards?', options: ['To slow down all research permanently', 'To ensure progress remains accountable and safe', 'To reduce international collaboration', 'To limit AI to a single industry'], correct: 1 },
];

function initQuiz() {
  const questionEl = document.getElementById('quizQuestion');
  const optionsEl = document.getElementById('quizOptions');
  const stepEl = document.getElementById('quizStep');
  const scoreLiveEl = document.getElementById('quizScoreLive');
  const progressFill = document.getElementById('quizProgressFill');
  const quizBody = document.getElementById('quizBody');
  const quizResult = document.getElementById('quizResult');
  const resultScore = document.getElementById('quizResultScore');
  const resultTitle = document.getElementById('quizResultTitle');
  const resultText = document.getElementById('quizResultText');
  const resultRing = document.querySelector('.quiz-result-ring');
  const restartBtn = document.getElementById('quizRestart');

  let currentIndex = 0;
  let score = 0;

  function renderQuestion() {
    const item = quizQuestions[currentIndex];
    questionEl.textContent = item.q;
    optionsEl.innerHTML = '';
    item.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleAnswer(i, btn));
      optionsEl.appendChild(btn);
    });
    stepEl.textContent = `Question ${currentIndex + 1} of ${quizQuestions.length}`;
    scoreLiveEl.textContent = `Score: ${score}`;
    progressFill.style.width = `${(currentIndex / quizQuestions.length) * 100}%`;
  }

  function handleAnswer(selectedIndex, btnEl) {
    const item = quizQuestions[currentIndex];
    const allBtns = optionsEl.querySelectorAll('.quiz-option');
    allBtns.forEach(b => b.disabled = true);

    if (selectedIndex === item.correct) {
      btnEl.classList.add('correct');
      score++;
    } else {
      btnEl.classList.add('incorrect');
      allBtns[item.correct].classList.add('correct');
    }
    scoreLiveEl.textContent = `Score: ${score}`;

    setTimeout(() => {
      currentIndex++;
      if (currentIndex < quizQuestions.length) {
        renderQuestion();
      } else {
        showResult();
      }
    }, 900);
  }

  function showResult() {
    quizBody.hidden = true;
    quizResult.hidden = false;
    progressFill.style.width = '100%';
    const pct = Math.round((score / quizQuestions.length) * 100);
    resultRing.style.setProperty('--pct', `${pct}%`);
    resultScore.textContent = `${score}/${quizQuestions.length}`;

    if (score >= 9) { resultTitle.textContent = 'AI Summit Expert!'; resultText.textContent = 'Outstanding — you clearly know your People, Planet, and Progress.'; }
    else if (score >= 6) { resultTitle.textContent = 'Well done!'; resultText.textContent = 'Solid grasp of this year\'s summit themes. A little more reading and you\'ll ace it.'; }
    else { resultTitle.textContent = 'Good start!'; resultText.textContent = 'Explore the About and AI Impact sections, then give it another go.'; }
  }

  restartBtn.addEventListener('click', () => {
    currentIndex = 0; score = 0;
    quizBody.hidden = false;
    quizResult.hidden = true;
    renderQuestion();
  });

  renderQuestion();
}

/* ---------------------------------------------------------------
   12. WORLD MAP TOOLTIP
--------------------------------------------------------------- */
function initWorldMap() {
  const markers = document.querySelectorAll('.marker');
  const tooltip = document.getElementById('mapTooltip');
  const mapWrap = document.querySelector('.map-wrap');
  if (!markers.length) return;

  markers.forEach(marker => {
    marker.addEventListener('mousemove', (e) => {
      const rect = mapWrap.getBoundingClientRect();
      tooltip.textContent = marker.dataset.country;
      tooltip.style.left = `${e.clientX - rect.left}px`;
      tooltip.style.top = `${e.clientY - rect.top}px`;
      tooltip.classList.add('visible');
    });
    marker.addEventListener('mouseleave', () => tooltip.classList.remove('visible'));
  });
}

/* ---------------------------------------------------------------
   13. BACK TO TOP
--------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------------------------------------------------------------
   14. WATCH HIGHLIGHTS (placeholder interactive demo)
--------------------------------------------------------------- */
function initWatchHighlights() {
  const btn = document.getElementById('watchHighlights');
  if (!btn) return;
  btn.addEventListener('click', () => {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
  });
}

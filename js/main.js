// ═══════════════════════════════════════════════════════════
// РЕГУЛЯР — главный JS файл
// Содержит:
//   1. Canvas dot-wave animation (фоновый паттерн)
//   2. Mobile nav toggle
//   3. Portfolio filter
//   4. Scroll animations (IntersectionObserver)
// ═══════════════════════════════════════════════════════════


    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const id = link.getAttribute('href').slice(1);
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu if open
        const menu = document.getElementById('mobile-menu');
        const hamburger = document.getElementById('hamburger');
        if (menu && menu.classList.contains('open')) {
          menu.classList.remove('open');
          hamburger && hamburger.classList.remove('open');
        }
      });
    });

    // Hamburger
    const btn = document.getElementById('hamburger');
    const menu = document.getElementById('mobile-menu');
    btn.addEventListener('click', () => {
      btn.classList.toggle('open');
      menu.classList.toggle('open');
    });

    // Portfolio filter
    const filterBtns = document.querySelectorAll('.portfolio-filter');
    const allPortfolioCards = document.querySelectorAll('.portfolio-card');

    function syncRows() {
      document.querySelectorAll('.portfolio-row-2').forEach(row => {
        const hasVisible = [...row.querySelectorAll('.portfolio-card')].some(c => c.style.display !== 'none');
        row.style.display = hasVisible ? '' : 'none';
      });
    }

    function syncFeatured() {
      const featured = document.querySelector('.portfolio-card--featured');
      const tall = document.querySelector('.portfolio-card--tall');
      if (!featured || !tall) return;
      const featuredVisible = featured.style.display !== 'none';
      const tallVisible = tall.style.display !== 'none';
      featured.style.gridColumn = (featuredVisible && !tallVisible) ? '1 / -1' : '';
    }

    function applyFilter(filter) {
      filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
      allPortfolioCards.forEach(card => {
        const cats = (card.dataset.category || '').split(' ');
        if (card.classList.contains('portfolio-card--hidden')) return;
        card.style.display = (filter === 'all' || cats.includes(filter)) ? '' : 'none';
      });
      syncRows();
      syncFeatured();
    }

    // Initial state: show only first 5 visible cards
    let visibleCount = 0;
    allPortfolioCards.forEach((card) => {
      if (card.classList.contains('portfolio-card--hidden')) return;
      if (visibleCount >= 5) card.style.display = 'none';
      visibleCount++;
    });
    syncRows();

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });

    // Hero tags → filter portfolio
    document.querySelectorAll('.tags .tag[data-filter]').forEach(tag => {
      tag.addEventListener('click', e => {
        e.preventDefault();
        applyFilter(tag.dataset.filter);
        document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Portfolio card tags → filter
    document.querySelectorAll('.portfolio-card-tag[data-filter]').forEach(tag => {
      tag.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        applyFilter(tag.dataset.filter);
        document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // ═══ DOT WAVE CANVAS ═══
    (function() {
      const canvas = document.getElementById('dot-canvas');
      const ctx = canvas.getContext('2d');

      // ── Tuning constants ──────────────────────────────────────
      const GRID       = 32;     // dot grid spacing
      const BASE_R     = 1.0;    // resting dot radius
      const WAVE_AMP   = 1.4;    // extra radius at wave crest
      const WAVE_SPEED = 0.0014; // wave animation speed (lower = slower)
      const WAVE_FREQ  = 0.18;   // spatial wavelength (higher = tighter waves)
      const HOVER_R    = 3.6;    // dot radius at cursor center
      const HOVER_DIST = 90;     // px — cursor influence radius
      const DOT_COLOR  = '#d4d4d2'; // lightest state (wave trough)
      const HOV_COLOR  = '#FF5825';
      // ─────────────────────────────────────────────────────────

      // Pre-parse colors for fast lerp
      const dc = [0xd4, 0xd4, 0xd2]; // matches DOT_COLOR #d4d4d2
      const hc = [0xFF, 0x58, 0x25];

      let W, H, cols, rows;
      let mouseX = -9999, mouseY = -9999;

      function resize() {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
        cols = Math.ceil(W / GRID) + 2;
        rows = Math.ceil(H / GRID) + 2;
      }

      window.addEventListener('resize', resize);
      resize();

      // canvas is fixed → clientX/Y already maps 1:1
      window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
      window.addEventListener('mouseleave', () => { mouseX = -9999; mouseY = -9999; });

      function draw(ts) {
        const t = ts * WAVE_SPEED;
        ctx.clearRect(0, 0, W, H);

        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const x = col * GRID;
            const y = row * GRID;

            // Diagonal wave: sin travels from top-left to bottom-right
            const wave01 = Math.sin(t + (col + row) * WAVE_FREQ) * 0.5 + 0.5; // [0..1]
            let r = BASE_R + wave01 * WAVE_AMP;

            // Distance from cursor
            const dx = x - mouseX;
            const dy = y - mouseY;
            const dist2 = dx * dx + dy * dy;
            let rr = dc[0], rg = dc[1], rb = dc[2];

            if (dist2 < HOVER_DIST * HOVER_DIST) {
              const dist = Math.sqrt(dist2);
              const f = 1 - dist / HOVER_DIST;
              // smoothstep
              const s = f * f * (3 - 2 * f);
              r += (HOVER_R - r) * s;
              rr = Math.round(dc[0] + (hc[0] - dc[0]) * s) | 0;
              rg = Math.round(dc[1] + (hc[1] - dc[1]) * s) | 0;
              rb = Math.round(dc[2] + (hc[2] - dc[2]) * s) | 0;
            }

            ctx.beginPath();
            ctx.arc(x, y, r, 0, 6.2832); // 2π pre-computed
            ctx.fillStyle = (rr === dc[0] && rg === dc[1] && rb === dc[2])
              ? DOT_COLOR
              : `rgb(${rr},${rg},${rb})`;
            ctx.fill();
          }
        }

        requestAnimationFrame(draw);
      }

      requestAnimationFrame(draw);
    })();

    // ═══ SCROLL ANIMATIONS ═══
    (function() {
      // Mark elements as animation-ready (JS-only, so no-JS still shows content)
      const mirrorHeading = document.querySelector('.mirror-heading');
      const mirrorCards   = document.querySelectorAll('.mirror-card');
      const serviceHeader = document.querySelector('.service-header');
      const serviceCards  = document.querySelectorAll('.service-card');

      if (mirrorHeading) {
        mirrorHeading.classList.add('anim-ready', 'anim-fadein');
      }

      mirrorCards.forEach((el, i) => {
        el.classList.add('anim-ready');
        el.style.animationDelay = (i * 0.12) + 's';
      });

      if (serviceHeader) {
        serviceHeader.classList.add('anim-ready', 'anim-fadein');
      }

      serviceCards.forEach((el, i) => {
        el.classList.add('anim-ready');
        el.style.animationDelay = (i * 0.08) + 's';
      });

      // Single observer for all animated elements
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('anim-visible');
            observer.unobserve(entry.target); // fire once
          }
        });
      }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      });

      document.querySelectorAll('.anim-ready').forEach(el => observer.observe(el));

      // Team block animations
      const teamTitle = document.querySelector('.team-header');
      const teamCards = document.querySelectorAll('.team-card');

      if (teamTitle) {
        teamTitle.classList.add('anim-ready', 'anim-fadein');
        observer.observe(teamTitle);
      }
      teamCards.forEach((el, i) => {
        el.classList.add('anim-ready');
        el.style.animationDelay = (i * 0.09) + 's';
        observer.observe(el);
      });

      // Why section
      const whyHeader = document.querySelector('.why-header');
      const whySteps  = document.querySelectorAll('.why-step');
      const whyCards  = document.querySelectorAll('.why-card');

      if (whyHeader) {
        whyHeader.classList.add('anim-ready', 'anim-fadein');
        observer.observe(whyHeader);
      }
      whySteps.forEach((el, i) => {
        el.classList.add('anim-ready');
        el.style.animationDelay = (i * 0.1) + 's';
        observer.observe(el);
      });
      whyCards.forEach((el, i) => {
        el.classList.add('anim-ready');
        el.style.animationDelay = (i * 0.12) + 's';
        observer.observe(el);
      });

      // Portfolio section
      const portfolioHeader  = document.querySelector('.portfolio-header');
      const portfolioFilters = document.querySelector('.portfolio-filters');

      if (portfolioHeader) {
        portfolioHeader.classList.add('anim-ready', 'anim-fadein');
        observer.observe(portfolioHeader);
      }
      if (portfolioFilters) {
        portfolioFilters.classList.add('anim-ready');
        portfolioFilters.style.animationDelay = '0.15s';
        observer.observe(portfolioFilters);
      }

      // Capture section
      const captureLeft  = document.querySelector('.capture-left');
      const captureRight = document.querySelector('.capture-right');

      if (captureLeft) {
        captureLeft.classList.add('anim-ready');
        observer.observe(captureLeft);
      }
      if (captureRight) {
        captureRight.classList.add('anim-ready');
        captureRight.style.animationDelay = '0.18s';
        observer.observe(captureRight);
      }
    })();

  
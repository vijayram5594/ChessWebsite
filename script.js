/* ==========================================================================
   AURELIA CHESS ACADEMY — Interactive Logic & Playable Study Engine
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Navigation Scroll State & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const updateHeaderScroll = () => {
    if (window.scrollY > 36) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  const closeMobileMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMobileMenu();
    } else {
      menuToggle.setAttribute('aria-expanded', 'true');
      mobileDrawer.classList.add('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  });

  mobileNavLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));

  /* ------------------------------------------------------------------------
     2. Scroll Reveal Choreography
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     3. Programs & Curriculum Switcher + Currency Toggle
     ------------------------------------------------------------------------ */
  const PROGRAMS = {
    foundation: {
      code: 'COHORT · F-101',
      tag: 'INDIRANAGAR & LIVE ONLINE',
      eyebrow: 'Ages 6 – 11 · Unrated to 1350',
      title: 'Junior Foundation',
      desc: 'A warm, deeply disciplined introduction to the board. Young students build spatial awareness, respect for classical principles, algebraic notation, and calm focus through small-table mentorship.',
      cadence: '2 Sessions / wk',
      ratio: '1 : 4 Max',
      format: 'Salon / Live',
      image: 'assets/youth-training.jpg',
      alt: 'Young chess student studying a wooden Staunton board beside an attentive academy mentor',
      modules: [
        'Piece harmony & opening principles',
        'Tactical motifs & pattern recognition',
        'Essential checkmates & king safety',
        'Guided scorebook & clock etiquette',
      ],
      tuitionINR: '₹12,500',
      tuitionUSD: '$165',
      period: '/ month · term billed',
      optionValue: 'Junior Foundation',
    },
    scholar: {
      code: 'COHORT · S-204',
      tag: 'STATE & NATIONAL CIRCUIT',
      eyebrow: 'Ages 10 – 17 · FIDE 1300 – 1850',
      title: 'Competitive Scholar',
      desc: 'Designed for ambitious tournament players seeking structured rating growth. Pupils master systematic calculation, imbalance-driven middlegame planning, and annotated post-game dissection.',
      cadence: '3 Sessions / wk',
      ratio: '1 : 3 Max',
      format: 'Hybrid Track',
      image: 'assets/chess-details.jpg',
      alt: 'Vintage analog chess clock, fountain pen, leather scorebook, and carved knight',
      modules: [
        'Candidate-move calculation trees',
        'Core endgame theory & rook endings',
        'Personal opening repertoire curation',
        'Tournament game review & clock control',
      ],
      tuitionINR: '₹18,500',
      tuitionUSD: '$240',
      period: '/ month · term billed',
      optionValue: 'Competitive Scholar',
    },
    grandmaster: {
      code: 'FELLOWSHIP · GM-401',
      tag: 'BY EVALUATION ONLY',
      eyebrow: 'Titled Aspirants · FIDE 1850+',
      title: 'Grandmaster Track',
      desc: 'Intensive one-on-one and sparring preparation led directly by GM Raghavendra Rao and IM Henrik Lindholm. Built around norm targets, deep opening novelties, and competitive psychology.',
      cadence: '4 Sessions / wk',
      ratio: '1 : 1 & Spar',
      format: 'Private Suite',
      image: 'assets/hero-chess.jpg',
      alt: 'Hand-carved Staunton chess pieces under golden library lighting',
      modules: [
        'Opponent-specific tournament prep',
        'Grandmaster sparring & blindfold labs',
        'Prophylactic & fortress study sets',
        'Direct Olympiad coach supervision',
      ],
      tuitionINR: '₹34,000',
      tuitionUSD: '$440',
      period: '/ month · quarterly intake',
      optionValue: 'Grandmaster Track',
    },
    adult: {
      code: 'SALON · A-302',
      tag: 'EVENINGS & WEEKENDS',
      eyebrow: 'Adult Improvers · All Serious Levels',
      title: 'Private Adult Salon',
      desc: 'An unhurried intellectual retreat tailored for professionals returning to classical chess. Small evening colloquiums blend historic game lectures, guided study notebooks, and over-the-board play.',
      cadence: '1 – 2 Sessions / wk',
      ratio: '1 : 4 Max',
      format: 'Evening Salon',
      image: 'assets/academy-salon.jpg',
      alt: 'Aurelia Chess Salon study tables lit by warm brass banker lamps',
      modules: [
        'Strategic classics from Capablanca to Carlsen',
        'Time-efficient home study blueprint',
        'Live Friday annotated salon matches',
        'Access to 1,200-volume library archive',
      ],
      tuitionINR: '₹15,000',
      tuitionUSD: '$195',
      period: '/ month · flexible pacing',
      optionValue: 'Private Adult Salon',
    },
  };

  let activeProgramKey = 'foundation';
  let activeCurrency = 'INR';

  const programShowcase = document.getElementById('program-showcase');
  const programTabs = document.querySelectorAll('.program-tab');
  const currencyBtns = document.querySelectorAll('.currency-btn');

  const renderProgram = (key, animate = true) => {
    const data = PROGRAMS[key];
    if (!data) return;
    activeProgramKey = key;

    const applyContent = () => {
      document.getElementById('program-img-tag').textContent = data.tag;
      document.getElementById('program-img-code').textContent = data.code;
      const imgEl = document.getElementById('program-image');
      imgEl.src = data.image;
      imgEl.alt = data.alt;
      document.getElementById('program-eyebrow').textContent = data.eyebrow;
      document.getElementById('program-title').textContent = data.title;
      document.getElementById('program-desc').textContent = data.desc;
      document.getElementById('program-cadence').textContent = data.cadence;
      document.getElementById('program-ratio').textContent = data.ratio;
      document.getElementById('program-format').textContent = data.format;
      document.getElementById('program-tuition').textContent =
        activeCurrency === 'INR' ? data.tuitionINR : data.tuitionUSD;
      document.getElementById('program-period').textContent = data.period;

      const modulesEl = document.getElementById('program-modules');
      modulesEl.innerHTML = data.modules.map((m) => `<li>${m}</li>`).join('');

      document.getElementById('program-enquire-btn').dataset.track = data.optionValue;
    };

    if (animate) {
      programShowcase.classList.add('is-switching');
      setTimeout(() => {
        applyContent();
        programShowcase.classList.remove('is-switching');
      }, 170);
    } else {
      applyContent();
    }
  };

  programTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      programTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderProgram(tab.dataset.program, true);
    });
  });

  currencyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currencyBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeCurrency = btn.dataset.currency;
      const data = PROGRAMS[activeProgramKey];
      document.getElementById('program-tuition').textContent =
        activeCurrency === 'INR' ? data.tuitionINR : data.tuitionUSD;
    });
  });

  /* ------------------------------------------------------------------------
     4. Playable Tactical Chess Study Engine
     ------------------------------------------------------------------------ */
  // High-contrast crisp Staunton vector silhouettes (custom crafted inline SVG)
  const PIECE_SVGS = {
    K: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#faf6ee" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#faf6ee"/><path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0"/></g></svg>`,
    Q: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="#faf6ee" fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="22.5" cy="8" r="2"/><circle cx="31" cy="9" r="2"/><circle cx="39" cy="12" r="2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>`,
    R: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="#faf6ee" fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>`,
    B: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#faf6ee" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>`,
    N: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#faf6ee"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#faf6ee"/><circle cx="9.5" cy="25.5" r=".7" fill="#181410"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#181410"/></g></svg>`,
    P: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#faf6ee" stroke="#181410" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    k: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#1b1714" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#1b1714"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9" stroke="#e4d6ba" stroke-width="1.1"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#e4d6ba" stroke-width="1.1"/></g></svg>`,
    q: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#1b1714"><circle cx="6" cy="12" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="22.5" cy="8" r="2"/><circle cx="31" cy="9" r="2"/><circle cx="39" cy="12" r="2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/></g><path d="M11 29a35 35 1 0 1 23 0M12.5 31.5h20M11.5 34.5a35 35 1 0 0 22 0M10.5 37.5a35 35 1 0 0 24 0" fill="none" stroke="#e4d6ba" stroke-width="1.1"/></g></svg>`,
    r: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#1b1714"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z" stroke-linecap="butt"/><path d="M14 29.5v-13h17v13H14z" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" stroke-linecap="butt"/></g><path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="#e4d6ba" stroke-width="1.05" stroke-linejoin="miter"/></g></svg>`,
    b: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#1b1714" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#e4d6ba" stroke-width="1.1" stroke-linejoin="miter"/></g></svg>`,
    n: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#181410" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#1b1714"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#1b1714"/><circle cx="9.5" cy="25.5" r=".7" fill="#e4d6ba" stroke="#e4d6ba"/><path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="#e4d6ba" stroke="none" opacity="0.65"/></g></svg>`,
    p: `<svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#1b1714" stroke="#181410" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  };

  // Mathematically verified forced tactical studies (checked via Python legal-move solver)
  const STUDIES = [
    {
      title: 'The Corridor Mate',
      theme: 'BACK-RANK TACTIC',
      goal: 'MATE IN 1',
      rating: 'EST. 1250',
      fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1',
      prompt:
        'Black’s king is sealed behind its own pawn shield on f7, g7, and h7. Find the decisive rook thrust that ends the game immediately.',
      hint: 'Look to the eighth rank: Black has no luft (escape square) and zero defenders along the back row.',
      line: [{ from: 'd1', to: 'd8', san: '1. Rd8#' }],
      explanation:
        '1. Rd8# exploits the classic back-rank weakness. Because Black’s pawns form an airtight wall, a single rook check delivers immediate checkmate.',
    },
    {
      title: 'Philidor’s Legacy',
      theme: 'SMOTHERED MATE',
      goal: 'MATE IN 2',
      rating: 'EST. 1550',
      fen: '5r1k/6pp/7N/8/2Q5/8/5PPP/6K1',
      prompt:
        'White to move and force checkmate in exactly two moves. A celebrated classical sacrifice awaits on the long diagonal.',
      hint: 'The knight on h6 controls g8 and f7. What happens if you offer the Queen directly onto g8?',
      line: [
        { from: 'c4', to: 'g8', san: '1. Qg8+' },
        { from: 'f8', to: 'g8', san: '1... Rxg8' },
        { from: 'h6', to: 'f7', san: '2. Nf7#' },
      ],
      explanation:
        '1. Qg8+! forces 1... Rxg8 because the knight defends g8. The rook now smothers its own king, setting up the unforgettable 2. Nf7#.',
    },
    {
      title: 'The Overloaded Guard',
      theme: 'DEFLECTION SACRIFICE',
      goal: 'MATE IN 2',
      rating: 'EST. 1420',
      fen: 'r2r2k1/5ppp/8/8/3Q4/8/5PPP/3R2K1',
      prompt:
        'Black’s two rooks appear to control the eighth rank and defend d8. Remove the defender with a surgical sacrifice.',
      hint: 'Count the attackers and defenders on the d8 square. Strike with your most valuable piece first.',
      line: [
        { from: 'd4', to: 'd8', san: '1. Qxd8+' },
        { from: 'a8', to: 'd8', san: '1... Rxd8' },
        { from: 'd1', to: 'd8', san: '2. Rxd8#' },
      ],
      explanation:
        '1. Qxd8+! clears the back-rank guard. After the forced recapture 1... Rxd8, White calmly finishes with 2. Rxd8#.',
    },
  ];

  // Minimal pure chess rules helper for legal highlights
  const FILES = 'abcdefgh';
  const sqToRC = (sq) => [8 - parseInt(sq[1], 10), FILES.indexOf(sq[0])];
  const rcToSq = (r, c) => FILES[c] + (8 - r);
  const colorOf = (p) => (!p ? null : p === p.toUpperCase() ? 'w' : 'b');

  const parseFEN = (fen) => {
    const grid = Array.from({ length: 8 }, () => Array(8).fill(''));
    fen.split('/').forEach((row, r) => {
      let c = 0;
      for (const ch of row) {
        if (/\d/.test(ch)) c += parseInt(ch, 10);
        else {
          grid[r][c] = ch;
          c += 1;
        }
      }
    });
    return grid;
  };

  const attacksSquare = (grid, r, c, tr, tc) => {
    const p = grid[r][c];
    if (!p) return false;
    const t = p.toLowerCase();
    const dr = tr - r;
    const dc = tc - c;
    if (t === 'p') return dr === (colorOf(p) === 'w' ? -1 : 1) && Math.abs(dc) === 1;
    if (t === 'n') return (Math.abs(dr) === 1 && Math.abs(dc) === 2) || (Math.abs(dr) === 2 && Math.abs(dc) === 1);
    if (t === 'k') return Math.max(Math.abs(dr), Math.abs(dc)) === 1;
    const dirs = [];
    if (t === 'b' || t === 'q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
    if (t === 'r' || t === 'q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
    for (const [vr, vc] of dirs) {
      let nr = r + vr;
      let nc = c + vc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        if (nr === tr && nc === tc) return true;
        if (grid[nr][nc]) break;
        nr += vr;
        nc += vc;
      }
    }
    return false;
  };

  const isInCheck = (grid, side) => {
    const king = side === 'w' ? 'K' : 'k';
    let kr = -1;
    let kc = -1;
    for (let r = 0; r < 8; r += 1) {
      for (let c = 0; c < 8; c += 1) {
        if (grid[r][c] === king) {
          kr = r;
          kc = c;
        }
      }
    }
    if (kr === -1) return false;
    const opp = side === 'w' ? 'b' : 'w';
    for (let r = 0; r < 8; r += 1) {
      for (let c = 0; c < 8; c += 1) {
        if (colorOf(grid[r][c]) === opp && attacksSquare(grid, r, c, kr, kc)) {
          return true;
        }
      }
    }
    return false;
  };

  const legalTargetsFrom = (grid, sq) => {
    const [r, c] = sqToRC(sq);
    const p = grid[r][c];
    const side = colorOf(p);
    if (!p) return [];
    const t = p.toLowerCase();
    const raw = [];
    if (t === 'p') {
      const step = side === 'w' ? -1 : 1;
      const start = side === 'w' ? 6 : 1;
      if (r + step >= 0 && r + step < 8 && !grid[r + step][c]) {
        raw.push([r + step, c]);
        if (r === start && !grid[r + 2 * step][c]) raw.push([r + 2 * step, c]);
      }
      for (const dc of [-1, 1]) {
        const nr = r + step;
        const nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && grid[nr][nc] && colorOf(grid[nr][nc]) !== side) {
          raw.push([nr, nc]);
        }
      }
    } else if (t === 'n') {
      for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && colorOf(grid[nr][nc]) !== side) raw.push([nr, nc]);
      }
    } else if (t === 'k') {
      for (let dr = -1; dr <= 1; dr += 1) {
        for (let dc = -1; dc <= 1; dc += 1) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && colorOf(grid[nr][nc]) !== side) raw.push([nr, nc]);
        }
      }
    } else {
      const dirs = [];
      if (t === 'b' || t === 'q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      if (t === 'r' || t === 'q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
      for (const [vr, vc] of dirs) {
        let nr = r + vr;
        let nc = c + vc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          if (!grid[nr][nc]) raw.push([nr, nc]);
          else {
            if (colorOf(grid[nr][nc]) !== side) raw.push([nr, nc]);
            break;
          }
          nr += vr;
          nc += vc;
        }
      }
    }
    return raw
      .filter(([nr, nc]) => {
        const clone = grid.map((row) => row.slice());
        clone[nr][nc] = p;
        clone[r][c] = '';
        return !isInCheck(clone, side);
      })
      .map(([nr, nc]) => rcToSq(nr, nc));
  };

  // Board State
  let studyIdx = 0;
  let boardState = parseFEN(STUDIES[0].fen);
  let lineStep = 0;
  let selectedSq = null;
  let legalTargets = [];
  let lastMove = null;
  let errorSquares = [];
  let successSquare = null;
  let flipped = false;
  let isBusy = false;
  let isSolved = false;
  let moveLog = [];

  const boardEl = document.getElementById('chessboard');
  const statusBox = document.getElementById('study-status');
  const statusTitleEl = document.getElementById('study-status-title');
  const statusTextEl = document.getElementById('study-status-text');
  const logMovesEl = document.getElementById('study-log-moves');
  const turnIndicatorEl = document.getElementById('board-turn-indicator');
  const orientationEl = document.getElementById('board-orientation-label');

  const setStatus = (mode, title, text) => {
    statusBox.classList.remove('is-solved', 'is-wrong');
    if (mode === 'solved') statusBox.classList.add('is-solved');
    if (mode === 'wrong') statusBox.classList.add('is-wrong');
    statusTitleEl.textContent = title;
    statusTextEl.textContent = text;
  };

  const renderBoard = () => {
    boardEl.innerHTML = '';
    for (let i = 0; i < 8; i += 1) {
      for (let j = 0; j < 8; j += 1) {
        const r = flipped ? 7 - i : i;
        const c = flipped ? 7 - j : j;
        const sq = rcToSq(r, c);
        const piece = boardState[r][c];
        const isLight = (r + c) % 2 === 0;

        const sqEl = document.createElement('button');
        sqEl.type = 'button';
        sqEl.className = `square ${isLight ? 'is-light' : 'is-dark'}`;
        sqEl.dataset.square = sq;
        sqEl.setAttribute('aria-label', `${sq}${piece ? ` ${piece}` : ''}`);

        if (lastMove && (sq === lastMove.from || sq === lastMove.to)) {
          sqEl.classList.add('is-last-move');
        }
        if (selectedSq === sq) sqEl.classList.add('is-selected');
        if (legalTargets.includes(sq)) {
          sqEl.classList.add('is-hint');
          if (piece) sqEl.classList.add('has-piece');
        }
        if (errorSquares.includes(sq)) sqEl.classList.add('is-error');
        if (successSquare === sq) sqEl.classList.add('is-success');

        if (j === 0) {
          const rankLabel = document.createElement('span');
          rankLabel.className = 'square-coord-rank';
          rankLabel.textContent = String(8 - r);
          sqEl.appendChild(rankLabel);
        }
        if (i === 7) {
          const fileLabel = document.createElement('span');
          fileLabel.className = 'square-coord-file';
          fileLabel.textContent = FILES[c];
          sqEl.appendChild(fileLabel);
        }
        if (piece) {
          sqEl.insertAdjacentHTML('beforeend', PIECE_SVGS[piece]);
        }

        sqEl.addEventListener('click', () => handleSquareClick(sq));
        boardEl.appendChild(sqEl);
      }
    }
    logMovesEl.textContent = moveLog.length ? moveLog.join('  ') : '—';
    orientationEl.textContent = flipped ? 'VIEW · BLACK' : 'VIEW · WHITE';
    turnIndicatorEl.textContent = isSolved ? 'CHECKMATE' : isBusy ? 'BLACK TO MOVE' : 'WHITE TO MOVE';
  };

  const applyMove = (from, to) => {
    const [fr, fc] = sqToRC(from);
    const [tr, tc] = sqToRC(to);
    boardState[tr][tc] = boardState[fr][fc];
    boardState[fr][fc] = '';
    lastMove = { from, to };
  };

  const loadStudy = (idx) => {
    studyIdx = idx;
    const study = STUDIES[idx];
    boardState = parseFEN(study.fen);
    lineStep = 0;
    selectedSq = null;
    legalTargets = [];
    lastMove = null;
    errorSquares = [];
    successSquare = null;
    isBusy = false;
    isSolved = false;
    moveLog = [];

    document.querySelectorAll('.study-select-btn').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
    });
    document.getElementById('study-theme').textContent = study.theme;
    document.getElementById('study-goal').textContent = study.goal;
    document.getElementById('study-rating').textContent = study.rating;
    document.getElementById('study-title').textContent = study.title;
    document.getElementById('study-prompt').textContent = study.prompt;
    setStatus(
      'idle',
      'Your Move',
      'Click a White piece to inspect legal squares, then play the winning continuation.'
    );
    renderBoard();
  };

  const handleSquareClick = (sq) => {
    if (isBusy || isSolved) return;
    const [r, c] = sqToRC(sq);
    const piece = boardState[r][c];
    errorSquares = [];

    if (selectedSq && legalTargets.includes(sq)) {
      const study = STUDIES[studyIdx];
      const expected = study.line[lineStep];
      if (selectedSq === expected.from && sq === expected.to) {
        applyMove(selectedSq, sq);
        moveLog.push(expected.san);
        selectedSq = null;
        legalTargets = [];
        lineStep += 1;

        if (lineStep >= study.line.length) {
          isSolved = true;
          successSquare = expected.to;
          setStatus('solved', 'Checkmate · Study Solved', study.explanation);
          renderBoard();
        } else {
          // Execute forced opponent reply automatically
          isBusy = true;
          setStatus('idle', 'Brilliant Move', `${expected.san} — forcing Black’s sole reply...`);
          renderBoard();
          setTimeout(() => {
            const reply = study.line[lineStep];
            applyMove(reply.from, reply.to);
            moveLog.push(reply.san);
            lineStep += 1;
            isBusy = false;
            setStatus('idle', 'Finish the Combination', `Black replied ${reply.san}. Deliver the final blow.`);
            renderBoard();
          }, 680);
        }
      } else {
        errorSquares = [selectedSq, sq];
        selectedSq = null;
        legalTargets = [];
        setStatus(
          'wrong',
          'Not the Forced Line',
          'That move allows Black to escape or defend. Look for a sharper forcing move.'
        );
        renderBoard();
        setTimeout(() => {
          errorSquares = [];
          renderBoard();
        }, 520);
      }
      return;
    }

    if (colorOf(piece) === 'w') {
      selectedSq = selectedSq === sq ? null : sq;
      legalTargets = selectedSq ? legalTargetsFrom(boardState, selectedSq) : [];
    } else {
      selectedSq = null;
      legalTargets = [];
    }
    renderBoard();
  };

  document.querySelectorAll('.study-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => loadStudy(parseInt(btn.dataset.puzzle, 10)));
  });

  document.getElementById('study-hint-btn').addEventListener('click', () => {
    if (isSolved || isBusy) return;
    const study = STUDIES[studyIdx];
    const expected = study.line[lineStep];
    selectedSq = expected.from;
    legalTargets = legalTargetsFrom(boardState, expected.from);
    setStatus('idle', 'Faculty Hint', study.hint);
    renderBoard();
  });

  document.getElementById('study-reset-btn').addEventListener('click', () => loadStudy(studyIdx));

  document.getElementById('study-flip-btn').addEventListener('click', () => {
    flipped = !flipped;
    renderBoard();
  });

  document.getElementById('study-solution-btn').addEventListener('click', () => {
    if (isBusy) return;
    const study = STUDIES[studyIdx];
    boardState = parseFEN(study.fen);
    moveLog = [];
    selectedSq = null;
    legalTargets = [];
    lastMove = null;
    successSquare = null;
    isSolved = false;
    isBusy = true;
    renderBoard();

    let step = 0;
    const playNext = () => {
      const m = study.line[step];
      applyMove(m.from, m.to);
      moveLog.push(m.san);
      step += 1;
      if (step < study.line.length) {
        setStatus('idle', 'Reviewing Solution', `Playing ${m.san}...`);
        renderBoard();
        setTimeout(playNext, 780);
      } else {
        isBusy = false;
        isSolved = true;
        successSquare = m.to;
        setStatus('solved', 'Complete Solution', study.explanation);
        renderBoard();
      }
    };
    setTimeout(playNext, 260);
  });

  loadStudy(0);

  /* ------------------------------------------------------------------------
     5. Faculty Dossier Modal
     ------------------------------------------------------------------------ */
  const FACULTY = {
    rao: {
      name: 'Raghavendra Rao',
      title: 'Grandmaster · Peak FIDE 2612',
      img: 'assets/gm-lead.jpg',
      alt: 'Portrait of Grandmaster Raghavendra Rao',
      selectValue: 'GM Raghavendra Rao',
      bio: 'Two-time National Premier Medalist and former coach to the Indian Junior Olympiad squad. Over two decades of training, GM Rao has guided nine pupils to International Master and Grandmaster norms through a calm, positionally anchored methodology.',
      details: [
        ['Specialty', 'Classical strategy & dynamic pawn structures'],
        ['Repertoire', 'Catalan, Nimzo-Indian & Caro-Kann'],
        ['Publications', 'Quiet Pressure in the Modern Middlegame (2022)'],
        ['Cohorts', 'Grandmaster Track & Private Diagnostics'],
      ],
    },
    deshmukh: {
      name: 'Ananya Deshmukh',
      title: 'Woman Grandmaster · Peak FIDE 2394',
      img: 'assets/gm-wgm.jpg',
      alt: 'Portrait of Woman Grandmaster Ananya Deshmukh',
      selectValue: 'WGM Ananya Deshmukh',
      bio: 'Celebrated for her razor-sharp tactical clarity and empathetic youth mentorship, WGM Deshmukh directs Aurelia’s Junior Foundation and Competitive Scholar cohorts. Her students have captured 19 podium finishes across national age-group championships.',
      details: [
        ['Specialty', 'Calculation discipline & intuitive attacking play'],
        ['Repertoire', 'Italian Game, Sicilian Najdorf & Queen’s Gambit'],
        ['Publications', 'Quiet Moves in Sharp Positions (2024)'],
        ['Cohorts', 'Junior Foundation & Competitive Scholar'],
      ],
    },
    lindholm: {
      name: 'Henrik Lindholm',
      title: 'International Master · Peak FIDE 2488',
      img: 'assets/im-specialist.jpg',
      alt: 'Portrait of International Master Henrik Lindholm',
      selectValue: 'IM Henrik Lindholm',
      bio: 'A former Scandinavian Junior Champion and renowned endgame theoretician based between Gothenburg and Bengaluru. IM Lindholm leads our weekly Endgame Colloquium and curates the Academy’s annotated classical notebook series.',
      details: [
        ['Specialty', 'Rook endgames, fortresses & technical conversion'],
        ['Repertoire', 'Ruy Lopez, Slav Defense & English Opening'],
        ['Publications', 'The Architecture of Equal Positions (2021)'],
        ['Cohorts', 'Private Adult Salon & Grandmaster Track'],
      ],
    },
  };

  const facultyModal = document.getElementById('faculty-modal');
  const facultyCloseBtn = document.getElementById('faculty-close-btn');
  const dossierRequestBtn = document.getElementById('dossier-request-btn');
  let activeFacultyMentor = 'Faculty Assignment';

  const openModal = (backdrop) => {
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (backdrop) => {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.faculty-card').forEach((card) => {
    card.addEventListener('click', () => {
      const f = FACULTY[card.dataset.faculty];
      if (!f) return;
      activeFacultyMentor = f.selectValue;
      document.getElementById('dossier-img').src = f.img;
      document.getElementById('dossier-img').alt = f.alt;
      document.getElementById('dossier-title').textContent = f.title;
      document.getElementById('dossier-name').textContent = f.name;
      document.getElementById('dossier-bio').textContent = f.bio;
      document.getElementById('dossier-list').innerHTML = f.details
        .map(([k, v]) => `<li><strong>${k}</strong> <span>${v}</span></li>`)
        .join('');
      openModal(facultyModal);
    });
  });

  facultyCloseBtn.addEventListener('click', () => closeModal(facultyModal));
  facultyModal.addEventListener('click', (e) => {
    if (e.target === facultyModal) closeModal(facultyModal);
  });

  /* ------------------------------------------------------------------------
     6. Private Evaluation Booking Modal
     ------------------------------------------------------------------------ */
  const bookingModal = document.getElementById('booking-modal');
  const bookingCloseBtn = document.getElementById('booking-close-btn');
  const bookingDoneBtn = document.getElementById('booking-done-btn');
  const bookingForm = document.getElementById('booking-form');
  const bookingFormView = document.getElementById('booking-form-view');
  const bookingSuccessView = document.getElementById('booking-success-view');
  const bookingError = document.getElementById('booking-error');
  const trackSelect = document.getElementById('book-track');
  const mentorSelect = document.getElementById('book-mentor');

  const openBooking = (opts = {}) => {
    closeMobileMenu();
    bookingFormView.hidden = false;
    bookingSuccessView.hidden = true;
    bookingError.textContent = '';
    if (opts.track) trackSelect.value = opts.track;
    if (opts.mentor) mentorSelect.value = opts.mentor;
    openModal(bookingModal);
    setTimeout(() => document.getElementById('book-name').focus(), 200);
  };

  document.querySelectorAll('[data-open-booking]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openBooking({ track: trigger.dataset.track || PROGRAMS[activeProgramKey].optionValue });
    });
  });

  dossierRequestBtn.addEventListener('click', () => {
    closeModal(facultyModal);
    openBooking({ mentor: activeFacultyMentor });
  });

  bookingCloseBtn.addEventListener('click', () => closeModal(bookingModal));
  bookingDoneBtn.addEventListener('click', () => closeModal(bookingModal));
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModal(bookingModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (bookingModal.classList.contains('is-open')) closeModal(bookingModal);
      if (facultyModal.classList.contains('is-open')) closeModal(facultyModal);
      closeMobileMenu();
    }
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('book-name').value.trim();
    const email = document.getElementById('book-email').value.trim();
    const track = trackSelect.value;

    if (!name) {
      bookingError.textContent = 'Please enter the student’s full name.';
      document.getElementById('book-name').focus();
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      bookingError.textContent = 'Please enter a valid email address so we can send evaluation slots.';
      document.getElementById('book-email').focus();
      return;
    }

    bookingError.textContent = '';
    const refCode = `AUR-2026-${Math.floor(100 + Math.random() * 899)}`;
    document.getElementById('confirm-name').textContent = name;
    document.getElementById('confirm-track').textContent = track;
    document.getElementById('confirm-email').textContent = email;
    document.getElementById('confirm-ref').textContent = refCode;

    bookingFormView.hidden = true;
    bookingSuccessView.hidden = false;
    bookingForm.reset();
  });
})();

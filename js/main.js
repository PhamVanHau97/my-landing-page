/* ═══════════════════════════════════════════
   HERO AVATAR — ripple on click
═══════════════════════════════════════════ */
(function initAvatarRipple() {
  const wrap = document.querySelector('.hero-avatar-wrap');
  if (!wrap) return;

  wrap.addEventListener('click', () => {
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        const ring = document.createElement('div');
        ring.className = 'avatar-ripple';
        wrap.appendChild(ring);
        ring.addEventListener('animationend', () => ring.remove(), { once: true });
      }, i * 180);
    }
  });
})();


/* ═══════════════════════════════════════════
   NAVBAR — active link + scroll opacity
═══════════════════════════════════════════ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  function getActiveSection() {
    const scrollY = window.scrollY + 80;
    let current = '';
    sections.forEach(section => {
      if (scrollY >= section.offsetTop) {
        current = section.id;
      }
    });
    return current;
  }

  function updateActiveLink() {
    const active = getActiveSection();
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + active);
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
})();


/* ═══════════════════════════════════════════
   HAMBURGER MOBILE MENU
═══════════════════════════════════════════ */
(function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('navLinks');
  if (!btn || !menu) return;

  function closeMenu() {
    btn.classList.remove('open');
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      closeMenu();
    }
  });
})();


/* ═══════════════════════════════════════════
   SMOOTH SCROLL for anchor links
═══════════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ═══════════════════════════════════════════
   SCROLL-REVEAL via IntersectionObserver
═══════════════════════════════════════════ */
(function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    // Fallback: show everything immediately
    document.querySelectorAll('[data-animate]').forEach(el => {
      el.classList.add('animate-visible');
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const delay = parseInt(el.dataset.delay || '0', 10);

      setTimeout(() => {
        el.classList.remove('animate-hidden');
        el.classList.add('animate-visible');
      }, delay);

      observer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-animate]').forEach(el => {
    el.classList.add('animate-hidden');
    observer.observe(el);
  });
})();


/* ═══════════════════════════════════════════
   ORBITAL SKILLS
═══════════════════════════════════════════ */
(function initOrbitalSkills() {
  const container = document.getElementById('orbitalSkills');
  if (!container) return;

  const SKILLS = [
    { id: 1, icon: '⚙️', title: 'Backend',    energy: 95, tags: ['PHP','Yii2','Laravel','Node.js','RESTful API','Python','Microservices','Multi-tenant','Design Patterns'], related: [2,3] },
    { id: 2, icon: '🖥️', title: 'Frontend',   energy: 70, tags: ['JavaScript','ReactJS','jQuery','Bootstrap','WordPress','PrestaShop'], related: [1] },
    { id: 3, icon: '🗄️', title: 'Database',   energy: 85, tags: ['MySQL','MariaDB','PostgreSQL','MongoDB','Oracle','Query Optimization','Schema Design'], related: [1,4] },
    { id: 4, icon: '🚀', title: 'DevOps',     energy: 80, tags: ['Docker','Docker Swarm','GitLab CI/CD','GitHub Actions','Nginx','Azure','AWS'], related: [3,5] },
    { id: 5, icon: '🛠️', title: 'Tools',      energy: 75, tags: ['Git','GitLab','Redis','RabbitMQ','Meilisearch','Jira','Postman'], related: [4,6] },
    { id: 6, icon: '🤝', title: 'Leadership', energy: 90, tags: ['Team Leadership','Mentoring','Cross-functional Collab','Requirements Analysis','Effort Estimation'], related: [5,1] },
  ];

  const RADIUS = window.innerWidth <= 768 ? 130 : 185;
  let angle = 0;
  let tweenTarget = null;
  let autoRotate = true;
  let activeId = null;

  // Build DOM
  const ring = document.createElement('div');
  ring.className = 'orbit-ring';
  container.appendChild(ring);

  const orb = document.createElement('div');
  orb.className = 'orb-center';
  orb.innerHTML = `<div class="orb-ping orb-ping-1"></div><div class="orb-ping orb-ping-2"></div><div class="orb-core"></div>`;
  container.appendChild(orb);

  const centerCard = document.createElement('div');
  centerCard.className = 'orb-center-card';
  centerCard.addEventListener('click', e => e.stopPropagation());
  container.appendChild(centerCard);

  const nodeEls = SKILLS.map((skill) => {
    const wrap = document.createElement('div');
    wrap.className = 'orb-node';
    wrap.innerHTML = `
      <div class="orb-node-glow"></div>
      <div class="orb-node-btn">${skill.icon}</div>
      <span class="orb-node-label">${skill.title}</span>
    `;
    container.appendChild(wrap);
    wrap.addEventListener('click', e => { e.stopPropagation(); toggleNode(skill.id); });
    return wrap;
  });

  function nodeTransform(i, deg) {
    const rad = ((i / SKILLS.length) * 2 * Math.PI) + (deg * Math.PI / 180);
    const x = Math.cos(rad) * RADIUS;
    const y = Math.sin(rad) * RADIUS;
    return `translate(calc(${x}px - 50%), calc(${y}px - 50%))`;
  }

  function positionNodes() {
    nodeEls.forEach((el, i) => el.style.transform = nodeTransform(i, angle));
  }

  function animate() {
    if (tweenTarget !== null) {
      let diff = tweenTarget - angle;
      while (diff > 180) diff -= 360;
      while (diff < -180) diff += 360;
      if (Math.abs(diff) < 0.15) {
        angle = ((tweenTarget % 360) + 360) % 360;
        tweenTarget = null;
      } else {
        angle += diff * 0.07;
      }
    } else if (autoRotate) {
      angle = (angle + 0.06) % 360;
    }
    positionNodes();
    requestAnimationFrame(animate);
  }

  function toggleNode(id) {
    if (activeId === id) { closeActive(); return; }
    closeActive();
    activeId = id;
    autoRotate = false;

    const skill = SKILLS.find(s => s.id === id);
    const idx = SKILLS.findIndex(s => s.id === id);

    // Rotate the whole orbit so this node arrives at 12 o'clock (270°)
    const nodeFixedOffset = (idx / SKILLS.length) * 360;
    let target = (270 - nodeFixedOffset + 360) % 360;
    let curr = ((angle % 360) + 360) % 360;
    let diff = target - curr;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    tweenTarget = curr + diff;

    nodeEls[idx].classList.add('active');
    nodeEls.forEach((el, i) => {
      if (SKILLS[i].id === id) return;
      el.classList.toggle('related', skill.related.includes(SKILLS[i].id));
      el.classList.toggle('dimmed', !skill.related.includes(SKILLS[i].id));
    });
    orb.classList.add('hidden');

    // Show card after rotation settles
    setTimeout(() => {
      if (activeId !== id) return;
      centerCard.innerHTML = `
        <div class="orb-center-card-title">${skill.icon} ${skill.title}</div>
        <div class="orb-energy-bar">
          <div class="orb-energy-label"><span>⚡ Proficiency</span><span>${skill.energy}%</span></div>
          <div class="orb-energy-track"><div class="orb-energy-fill" style="width:${skill.energy}%"></div></div>
        </div>
        <div class="orb-tags">${skill.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <p class="orb-close-hint">click anywhere to close</p>
      `;
      centerCard.classList.add('visible');
    }, 450);
  }

  function closeActive() {
    if (activeId === null) return;
    const idx = SKILLS.findIndex(s => s.id === activeId);
    nodeEls[idx].classList.remove('active');
    nodeEls.forEach(el => el.classList.remove('related', 'dimmed'));
    orb.classList.remove('hidden');
    centerCard.classList.remove('visible');
    activeId = null;
    autoRotate = true;
    tweenTarget = null;
  }

  container.addEventListener('click', () => closeActive());
  animate();
})();


/* ═══════════════════════════════════════════
   FOOTER — current year
═══════════════════════════════════════════ */
(function setYear() {
  const el = document.querySelector('.year');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ==========================================================================
   MAIN.JS — Portfolio renderer + interactions
   Reads from portfolioData (data.js) and NeuralBg (neural-bg.js)
   ========================================================================== */

'use strict';

// ── SVG Icon library ─────────────────────────────────────────────────────────
const ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20,6 9,17 4,12"/></svg>`,
  arrow: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>`
};

const d = portfolioData;

// ── Nav sections ──────────────────────────────────────────────────────────────
const NAV = [
  { id: 'about',      label: 'About'      },
  { id: 'skills',     label: 'Skills'     },
  { id: 'experience', label: 'Experience' },
  { id: 'projects',   label: 'Projects'   },
  { id: 'research',   label: 'Research'   },
  { id: 'education',  label: 'Education'  },
  { id: 'contact',    label: 'Contact'    }
];

// ── Top Navigation ────────────────────────────────────────────────────────────
function renderTopNav() {
  const nav = document.getElementById('topnav');

  const links = NAV.map(n =>
    `<li><a href="#${n.id}" class="nav-link" data-section="${n.id}">${n.label}</a></li>`
  ).join('');

  nav.innerHTML = `
    <a href="#hero" class="nav-logo">
      <span class="nav-logo-mark">⬡</span>
      <span>${d.meta.initials}</span>
    </a>
    <ul class="nav-links">${links}</ul>
    <a href="${d.hero.ctaSecondary.href}" class="nav-resume" target="_blank" rel="noopener">Resume ↗</a>
    <button class="nav-hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  `;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

// ── Mobile Menu ───────────────────────────────────────────────────────────────
function renderMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const links = NAV.map(n =>
    `<a href="#${n.id}" class="nav-link" data-section="${n.id}">${n.label}</a>`
  ).join('');

  menu.innerHTML = `
    ${links}
    <hr class="mobile-divider" />
    <a href="${d.hero.ctaSecondary.href}" target="_blank" rel="noopener"
       style="color:var(--accent);font-family:var(--font-mono);font-size:0.9rem;">
      Download Resume ↗
    </a>
  `;
}

function setupMobileNav() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menu.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
  });

  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function renderHero() {
  const el = document.getElementById('hero');
  el.innerHTML = `
    <div class="hero-inner">
      <div class="hero-eyebrow">// INPUT_LAYER.init()</div>
      <h1 class="hero-name">${d.hero.name}</h1>
      <div class="hero-role-line">
        <span class="role-arrow">→</span>
        <span id="typed-role"></span>
        <span class="cursor-block" aria-hidden="true"></span>
      </div>
      <p class="hero-summary">${d.hero.summary}</p>
      <div class="hero-actions">
        <a href="${d.hero.ctaPrimary.href}" class="btn btn-primary">
          ${d.hero.ctaPrimary.label} ${ICONS.arrow}
        </a>
        <a href="${d.hero.ctaSecondary.href}" class="btn btn-ghost" target="_blank" rel="noopener">
          ${d.hero.ctaSecondary.label}
        </a>
      </div>
      <div class="hero-meta">
        <span>${d.hero.location}</span>
        <span class="sep">·</span>
        <span>${d.about.facts[1].value}</span>
        <span class="sep">·</span>
        <span class="available"><span class="status-dot" aria-hidden="true"></span>${d.about.facts[3].value}</span>
      </div>
    </div>
    <div class="scroll-hint" aria-hidden="true">scroll</div>
  `;
}

// ── About ─────────────────────────────────────────────────────────────────────
function renderAbout() {
  const el = document.getElementById('about');

  const paras = d.about.paragraphs.map(p => `<p>${p}</p>`).join('');
  const facts = d.about.facts.map(f => `
    <div class="fact">
      <div class="fact-label">${f.label}</div>
      <div class="fact-value">${f.value}</div>
    </div>
  `).join('');

  el.innerHTML = `
    <div class="container">
      <div class="glass-wrap reveal">
        <div class="section-eyebrow">01 · About</div>
        <h2 class="section-title">Who I Am</h2>
        <div class="about-grid">
          <div class="about-text">${paras}</div>
          <div class="facts">${facts}</div>
        </div>
      </div>
    </div>
  `;
}

// ── Skills ────────────────────────────────────────────────────────────────────
function renderSkills() {
  const el = document.getElementById('skills');

  const groups = d.skills.map(g => `
    <div class="skill-group">
      <div class="skill-group-label">${g.category}</div>
      <div class="tag-row">
        ${g.items.map(item => `<span class="tag">${item}</span>`).join('')}
      </div>
    </div>
  `).join('');

  el.innerHTML = `
    <div class="container">
      <div class="glass-wrap reveal">
        <div class="section-eyebrow">02 · Skills · ReLU(x) = max(0,x)</div>
        <h2 class="section-title">Technical Stack</h2>
        <div class="skills-grid">${groups}</div>
      </div>
    </div>
  `;
}

// ── Experience ────────────────────────────────────────────────────────────────
function renderExperience() {
  const el = document.getElementById('experience');

  const items = d.experience.map(e => `
    <div class="timeline-item reveal">
      <div class="timeline-meta">
        <div>
          <div class="timeline-role">${e.role}</div>
          <div class="timeline-company">${e.company}</div>
        </div>
        <span class="timeline-period">${e.period}</span>
      </div>
      <ul class="timeline-points">
        ${e.points.map(p => `<li>${p}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  el.innerHTML = `
    <div class="container">
      <div class="section-eyebrow reveal">03 · Experience · Attention(Q,K,V)</div>
      <h2 class="section-title reveal">Work Timeline</h2>
      <div class="timeline">${items}</div>
    </div>
  `;
}

// ── Projects ──────────────────────────────────────────────────────────────────
function renderProjects() {
  const el = document.getElementById('projects');

  const allTech = [...new Set(d.projects.flatMap(p => p.tech))].sort();
  const filterBtns = ['All', ...allTech].map(t =>
    `<button class="filter-btn${t === 'All' ? ' active' : ''}" data-filter="${t}">${t}</button>`
  ).join('');

  const cards = d.projects.map(p => {
    const techStr = p.tech.join('|');
    const links = [
      p.github ? `<a href="${p.github}" target="_blank" rel="noopener">${ICONS.github} GitHub</a>` : '',
      p.demo   ? `<a href="${p.demo}"   target="_blank" rel="noopener">${ICONS.external} Demo</a>` : ''
    ].filter(Boolean).join('');

    return `
      <div class="project-card reveal" data-tech="${techStr}">
        <div class="project-card-top">
          <div class="project-title">${p.title}</div>
          ${p.featured ? '<span class="featured-badge">Featured</span>' : ''}
        </div>
        <p class="project-desc">${p.description}</p>
        <div class="project-tech">
          ${p.tech.map(t => `<span>${t}</span>`).join('')}
        </div>
        ${links ? `<div class="project-links">${links}</div>` : ''}
      </div>
    `;
  }).join('');

  el.innerHTML = `
    <div class="container">
      <div class="section-eyebrow reveal">04 · Projects</div>
      <h2 class="section-title reveal">Featured Work</h2>
      <div class="project-filters reveal">${filterBtns}</div>
      <div class="project-grid" id="project-grid">${cards}</div>
    </div>
  `;

  setupProjectFilter();
}

function setupProjectFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      cards.forEach(card => {
        const tech = card.dataset.tech.split('|');
        card.style.display = (f === 'All' || tech.includes(f)) ? '' : 'none';
      });
    });
  });
}

// ── Research ──────────────────────────────────────────────────────────────────
function renderResearch() {
  const el = document.getElementById('research');

  const cards = d.ongoingResearch.map(r => {
    const statusClass = r.status === 'Active' ? 'status-active' : 'status-ongoing';
    const tags = r.tags.map(t => `<span class="research-tag">${t}</span>`).join('');
    const linkEl = r.link
      ? `<a href="${r.link}" target="_blank" rel="noopener"
           style="font-family:var(--font-mono);font-size:0.8rem;color:var(--accent);
                  display:inline-flex;align-items:center;gap:0.3rem;margin-top:0.7rem;">
           ${ICONS.external} View
         </a>`
      : '';
    return `
      <div class="research-card reveal">
        <div>
          <div class="research-title">${r.title}</div>
          <div class="research-sub">${r.subtitle}</div>
          <p class="research-desc">${r.description}</p>
          <div class="research-tags">${tags}</div>
          ${linkEl}
        </div>
        <span class="status-badge ${statusClass}">${r.status}</span>
      </div>
    `;
  }).join('');

  el.innerHTML = `
    <div class="container">
      <div class="section-eyebrow reveal">05 · Research</div>
      <h2 class="section-title reveal">Ongoing Research</h2>
      <div class="research-grid">${cards}</div>
    </div>
  `;
}

// ── Education ─────────────────────────────────────────────────────────────────
function renderEducation() {
  const el = document.getElementById('education');

  const eduCards = d.education.map(e => `
    <div class="edu-card reveal">
      <div class="edu-school">${e.school}</div>
      <div class="edu-degree">${e.degree}</div>
      <div class="edu-period">${e.period}</div>
      <div class="edu-details">${e.details}</div>
    </div>
  `).join('');

  const achievements = d.achievements.map(a => `<li>${a}</li>`).join('');
  const certs        = d.certifications.map(c => `<li>${c}</li>`).join('');

  el.innerHTML = `
    <div class="container">
      <div class="section-eyebrow reveal">06 · Education · ∇L(θ) → 0</div>
      <h2 class="section-title reveal">Education</h2>
      <div class="edu-list">${eduCards}</div>
      <div class="glass-wrap reveal">
        <div class="misc-cols">
          <div>
            <div class="misc-heading">Achievements</div>
            <ul class="misc-list">${achievements}</ul>
          </div>
          <div>
            <div class="misc-heading">Certifications</div>
            <ul class="misc-list">${certs}</ul>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── Contact ───────────────────────────────────────────────────────────────────
function renderContact() {
  const el = document.getElementById('contact');

  const socials = d.contact.socials.map(s => `
    <a href="${s.url}" class="social-link" title="${s.name}"
       target="_blank" rel="noopener" aria-label="${s.name}">
      ${ICONS[s.icon] || ''}
    </a>
  `).join('');

  el.innerHTML = `
    <div class="container">
      <div class="contact-inner reveal">
        <div class="section-eyebrow" style="justify-content:center">07 · Contact</div>
        <h2 class="contact-heading">Let's build something.</h2>
        <p class="contact-subtext">
          Open to full-time roles, research collaborations, and interesting AI projects.
          Say hello — I reply to every message.
        </p>
        <button class="contact-email-btn" id="copy-email-btn" title="Copy email address">
          ${ICONS.copy}
          <span id="email-label">${d.contact.email}</span>
        </button>
        <div class="social-row">${socials}</div>
      </div>
    </div>
    <footer>
      <p>Built with ♥ by
        <a href="https://github.com/Ashfaq9112" target="_blank">Ashfaq Ahamed U</a>
        · Neural Pulse theme
      </p>
    </footer>
  `;

  const copyBtn   = document.getElementById('copy-email-btn');
  const emailSpan = document.getElementById('email-label');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(d.contact.email).then(() => {
        emailSpan.textContent = 'Copied!';
        setTimeout(() => { emailSpan.textContent = d.contact.email; }, 1800);
      });
    });
  }
}

// ── Typing animation ──────────────────────────────────────────────────────────
function startTyping() {
  const el = document.getElementById('typed-role');
  if (!el) return;
  const roles = d.hero.roles;
  let ri = 0, ci = 0, deleting = false;

  function tick() {
    const role    = roles[ri];
    el.textContent = role.substring(0, ci);

    if (!deleting && ci === role.length) {
      deleting = true;
      setTimeout(tick, 1800);
      return;
    }
    if (deleting && ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
      setTimeout(tick, 320);
      return;
    }

    ci += deleting ? -1 : 1;
    setTimeout(tick, (deleting ? 38 : 68) + Math.random() * 28);
  }
  tick();
}

// ── Scroll-spy ────────────────────────────────────────────────────────────────
function setupScrollSpy() {
  const links = document.querySelectorAll('.nav-link[data-section]');
  if (!links.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => {
          l.classList.toggle('active', l.dataset.section === entry.target.id);
        });
      }
    });
  }, { threshold: 0.45 });

  NAV.forEach(n => {
    const el = document.getElementById(n.id);
    if (el) observer.observe(el);
  });
}

// ── Scroll-reveal ─────────────────────────────────────────────────────────────
function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── Neural background transitions ─────────────────────────────────────────────
function setupNeuralBg() {
  if (!window.NeuralBg) return;
  window.neuralBg = new window.NeuralBg('neural-canvas');

  const allSections = ['hero', 'about', 'skills', 'experience', 'projects', 'research', 'education', 'contact'];

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && window.neuralBg) {
        window.neuralBg.transitionTo(entry.target.id);
      }
    });
  }, { threshold: 0.35 });

  allSections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

// ── Boot ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderTopNav();
  renderMobileMenu();
  renderHero();
  renderAbout();
  renderSkills();
  renderExperience();
  renderProjects();
  renderResearch();
  renderEducation();
  renderContact();

  startTyping();
  setupScrollSpy();
  setupReveal();
  setupMobileNav();
  setupNeuralBg();

  // Second pass for any late-rendered .reveal elements
  setTimeout(setupReveal, 120);
});

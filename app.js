import { PROFILE, PROJECTS } from './data/projects.js?v=20261218e';

const mainEl = document.getElementById('main-content');
const headerEl = document.getElementById('site-header');
const preloaderEl = document.getElementById('preloader');
const preloaderFill = document.getElementById('preloader-fill');
const preloaderPct = document.getElementById('preloader-pct');
const scrollSealBtn = document.getElementById('scroll-seal');
const scrollSealSvg = document.getElementById('scroll-seal-svg');
const lightboxEl = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let toastTimeout = null;
let scrollTicking = false;
let rotaryRafId = null;
let auraRafId = null;
let particlesRafId = null;
let globeRafId = null;

// Vivid Gallery Card Themes (high contrast on Obsidian #09090B)
const CARD_THEMES = {
  eztrip: { accent: '#1684E6', ink: '#FFFFFF', glow: 'rgba(22, 132, 230, 0.45)', sector: 'B2E ENTERPRISE · TRAVEL' },
  aicademy: { accent: '#22C55E', ink: '#041C0E', glow: 'rgba(34, 197, 94, 0.45)', sector: 'AI EDUCATION · LIVE PRODUCT' },
  nichetensor: { accent: '#D9A7FF', ink: '#140B1F', glow: 'rgba(217, 167, 255, 0.42)', sector: 'ARTIFICIAL INTELLIGENCE' },
  'catia-eduverse': { accent: '#00B8F0', ink: '#041721', glow: 'rgba(0, 184, 240, 0.45)', sector: 'TELEGRAM GAME · 3M+ USERS' },
  'playable-studio': { accent: '#FF6B35', ink: '#FFFFFF', glow: 'rgba(255, 107, 53, 0.48)', sector: 'WEB3 GAMING STUDIO' },
  digesty: { accent: '#FF7A59', ink: '#170B08', glow: 'rgba(255, 122, 89, 0.45)', sector: 'CONSUMER AI HUB · LIVE' },
  'sinopia-relay': { accent: '#E9A87C', ink: '#1A110A', glow: 'rgba(233, 168, 124, 0.48)', sector: '3D AI AGENT STUDIO · MCP' },
  'pepe-vandal': { accent: '#22E55A', ink: '#041A0A', glow: 'rgba(34, 229, 90, 0.45)', sector: 'ILLUSTRATION & ART DIRECTION' },
};

const ICONS = {
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
  mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  globe: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  copy: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  zoom: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>`,
};

function morphText(text) {
  return `<span>${escapeHtml(text)}</span>`;
}

function morphLayers() {
  return `
    <span class="morph-done-bg" aria-hidden="true"></span>
    <svg class="morph-spinner" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>
    <svg class="morph-check" viewBox="0 0 22 22" aria-hidden="true"><path d="M5 11.5l4 4L17 7"/></svg>
  `;
}

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function showToast(message) {
  let toast = document.getElementById('copy-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'copy-toast';
    toast.className = 'copy-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

function cleanupAnimations() {
  if (rotaryRafId) {
    cancelAnimationFrame(rotaryRafId);
    rotaryRafId = null;
  }
  if (auraRafId) {
    cancelAnimationFrame(auraRafId);
    auraRafId = null;
  }
  if (particlesRafId) {
    cancelAnimationFrame(particlesRafId);
    particlesRafId = null;
  }
  if (globeRafId) {
    cancelAnimationFrame(globeRafId);
    globeRafId = null;
  }
}

// ==================== PRELOADER ====================
function runPreloader() {
  if (!preloaderEl) return;
  if (prefersReducedMotion || sessionStorage.getItem('folio26_v3_loaded')) {
    preloaderEl.remove();
    return;
  }

  document.body.classList.add('is-loading');
  const start = performance.now();
  const duration = 900;

  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const pct = Math.round(eased * 100);

    if (preloaderFill) preloaderFill.style.width = `${pct}%`;
    if (preloaderPct) preloaderPct.textContent = `${String(pct).padStart(2, '0')}%`;

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      sessionStorage.setItem('folio26_v3_loaded', '1');
      setTimeout(() => {
        preloaderEl.classList.add('is-done');
        document.body.classList.remove('is-loading');
        setTimeout(() => preloaderEl.remove(), 900);
      }, 140);
    }
  }

  requestAnimationFrame(step);
}

// ==================== 3D ROTARY DECK (PHATION-INSPIRED) ====================
function initRotaryDeck() {
  const wrap = document.getElementById('rotary-wrap');
  const stage = document.getElementById('rotary-stage');
  if (!wrap || !stage) return;

  const cards = Array.from(stage.querySelectorAll('.rotary-card'));
  const count = cards.length;
  const lastZ = new Array(count).fill(-1);
  let radius = Math.max(250, Math.min(wrap.clientWidth * 0.36, 430));
  let angleDeg = -18;
  let velocity = 0;
  let isDragging = false;
  let isHovered = false;
  let isFocused = false;
  let dragStartX = 0;
  let lastX = 0;
  let totalDragDist = 0;
  let lastTime = performance.now();

  function updateRadius() {
    radius = Math.max(250, Math.min(wrap.clientWidth * 0.36, 430));
  }
  window.addEventListener('resize', updateRadius, { passive: true });

  function layoutCards() {
    const stepDeg = 360 / count;

    for (let i = 0; i < count; i++) {
      const card = cards[i];
      const cardAngle = angleDeg + i * stepDeg;
      const rad = (cardAngle * Math.PI) / 180;
      const sin = Math.sin(rad);
      const cos = Math.cos(rad);

      const x = sin * radius;
      const z = (cos - 1) * (radius * 0.58);
      const y = (1 - cos) * 14;
      const scale = 0.76 + ((cos + 1) / 2) * 0.28;
      const opacity = 0.24 + Math.pow((cos + 1) / 2, 1.4) * 0.76;
      const zIndex = Math.round((cos + 1) * 50);

      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(-sin * 26).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
      if (lastZ[i] !== zIndex) {
        lastZ[i] = zIndex;
        card.style.zIndex = String(zIndex);
      }
    }
  }

  function animate(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    // Pause 3D rotary layout when scrolled past hero to keep scrolling 60fps
    if (window.scrollY < window.innerHeight * 1.15) {
      let moved = false;
      if (!isDragging) {
        if (Math.abs(velocity) > 0.04) {
          angleDeg += velocity * dt * 60;
          velocity *= 0.94;
          moved = true;
        } else if (!isHovered && !isFocused && !prefersReducedMotion) {
          angleDeg += 20 * dt; // Silky 20 deg/sec gallery auto-rotation
          moved = true;
        }
      } else {
        moved = true;
      }
      if (moved) layoutCards();
    }
    rotaryRafId = requestAnimationFrame(animate);
  }

  wrap.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    lastX = e.clientX;
    totalDragDist = 0;
    velocity = 0;
    wrap.setPointerCapture(e.pointerId);
  });

  wrap.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    totalDragDist += Math.abs(dx);
    angleDeg += dx * 0.26;
    velocity = dx * 0.24;
  });

  const endDrag = () => {
    isDragging = false;
  };
  wrap.addEventListener('pointerup', endDrag);
  wrap.addEventListener('pointercancel', endDrag);

  wrap.addEventListener('mouseenter', () => {
    isHovered = true;
  });
  wrap.addEventListener('mouseleave', () => {
    isHovered = false;
  });
  wrap.addEventListener('focusin', () => {
    isFocused = true;
  });
  wrap.addEventListener('focusout', () => {
    isFocused = false;
  });
  wrap.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      velocity = -4.2;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      velocity = 4.2;
    }
  });

  // Distinguish click from drag on rotary cards
  cards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (totalDragDist > 8) {
        e.preventDefault();
      }
    });
  });

  layoutCards();
  if (!prefersReducedMotion) {
    rotaryRafId = requestAnimationFrame(animate);
  }
}

// ==================== ORGANIC POLYMETRIC AMBIENT AURA ====================
function initAmbientAura() {
  if (prefersReducedMotion) return;
  const mintOrb = document.getElementById('aura-mint');
  const coralOrb = document.getElementById('aura-coral');
  if (!mintOrb || !coralOrb) return;

  function tick(now) {
    if (window.scrollY < window.innerHeight * 1.15) {
      const t = now * 0.00045;
      // Polymetric Lissajous motion (non-mechanical, organic)
      const mx = Math.sin(t * 1.1) * 90 + Math.cos(t * 0.47) * 45;
      const my = Math.cos(t * 0.73) * 65;
      const cx = Math.cos(t * 0.89) * 100 - Math.sin(t * 0.37) * 40;
      const cy = Math.sin(t * 0.61) * 70;

      mintOrb.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
      coralOrb.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    }
    auraRafId = requestAnimationFrame(tick);
  }

  auraRafId = requestAnimationFrame(tick);
}

// ==================== SCROLL EFFECTS (SEAL + NAV + TEXT REVEAL) ====================
function updateScrollReveal() {
  const container = document.getElementById('scroll-reveal-text');
  if (!container || prefersReducedMotion) return;

  const rect = container.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const progress = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.55 + rect.height * 0.4)));

  const words = container.querySelectorAll('.reveal-word');
  const litCount = Math.floor(progress * words.length);
  words.forEach((w, idx) => {
    w.classList.toggle('is-lit', idx <= litCount);
  });
}

function updateScrollEffects() {
  const y = window.scrollY || 0;
  const isCasePage = (window.location.hash || '').startsWith('#/project/');

  if (scrollSealSvg && !prefersReducedMotion) {
    scrollSealSvg.style.transform = `rotate(${(y * 0.28).toFixed(1)}deg)`;
  }

  const sealThreshold = isCasePage ? 160 : Math.min(window.innerHeight * 0.6, 460);
  if (scrollSealBtn) {
    scrollSealBtn.classList.toggle('is-visible', y > sealThreshold);
  }

  if (headerEl) {
    const hideHeader = !isCasePage && y < Math.min(window.innerHeight * 0.72, 540);
    headerEl.classList.toggle('is-hidden-at-top', hideHeader);
  }

  if (!isCasePage) {
    updateScrollReveal();

    const contactEl = document.getElementById('contact');
    const workEl = document.getElementById('work');
    const aboutEl = document.getElementById('about');
    const triggerY = y + window.innerHeight * 0.35;

    if (contactEl && triggerY >= contactEl.offsetTop) {
      updateActiveNav('contact');
    } else if (workEl && triggerY >= workEl.offsetTop) {
      updateActiveNav('work');
    } else if (aboutEl && triggerY >= aboutEl.offsetTop) {
      updateActiveNav('about');
    } else {
      updateActiveNav('home');
    }
  }
}

window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(() => {
        updateScrollEffects();
        scrollTicking = false;
      });
    }
  },
  { passive: true }
);

if (scrollSealBtn) {
  scrollSealBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

// ==================== PHATION 1:1 TILT + GLARE (240Hz SPRING PHYSICS) ====================
function bindSpotlightTilt() {
  if (prefersReducedMotion) return;
  const MAX_TILT = 11; // crisp ±11° gallery balance (Phation k=220, c=18)
  const cards = [];

  mainEl.querySelectorAll('.poster-card-wrap').forEach((wrap) => {
    const card = wrap.querySelector('.poster-card');
    const glare = wrap.querySelector('.poster-glare');
    const floatEl = wrap.querySelector('.poster-featured-ribbon');
    if (!card || !glare) return;

    const state = {
      card,
      glare,
      floatEl,
      rx: { x: 0, v: 0, t: 0 },
      ry: { x: 0, v: 0, t: 0 },
      gx: { x: 0.5, v: 0, t: 0.5 },
      gy: { x: 0.3, v: 0, t: 0.3 },
      on: { x: 0, v: 0, t: 0 },
      active: false,
    };

    wrap.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      state.ry.t = (px - 0.5) * 2 * MAX_TILT;
      state.rx.t = -(py - 0.5) * 2 * MAX_TILT;
      state.gx.t = 1 - px; // opposite-corner glare reflection
      state.gy.t = 1 - py;
      state.on.t = 1;
      state.active = true;
      startTiltLoop();
    });

    wrap.addEventListener('pointerleave', () => {
      state.rx.t = 0;
      state.ry.t = 0;
      state.gx.t = 0.5;
      state.gy.t = 0.3;
      state.on.t = 0;
      state.active = true;
      startTiltLoop();
    });

    cards.push(state);
  });

  function stepSpring(s, k, c, dt) {
    const f = (s.t - s.x) * k - s.v * c;
    s.v += f * dt;
    s.x += s.v * dt;
  }

  let tiltRaf = null;
  let lastTime = performance.now();

  function startTiltLoop() {
    if (tiltRaf) return;
    lastTime = performance.now();
    tiltRaf = requestAnimationFrame(tick);
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const subDt = 1 / 240;
    const steps = Math.max(1, Math.round(dt / subDt));
    let anyMoving = false;

    for (const s of cards) {
      if (!s.active) continue;
      for (let i = 0; i < steps; i++) {
        stepSpring(s.rx, 220, 18, subDt);
        stepSpring(s.ry, 220, 18, subDt);
        stepSpring(s.gx, 220, 18, subDt);
        stepSpring(s.gy, 220, 18, subDt);
        stepSpring(s.on, 200, 26, subDt);
      }

      const o = Math.max(0, Math.min(1, s.on.x));
      s.card.style.transform = `rotateX(${s.rx.x.toFixed(2)}deg) rotateY(${s.ry.x.toFixed(2)}deg) scale(${(1 + 0.03 * o).toFixed(4)})`;
      s.card.style.boxShadow = `${(-s.ry.x * 1.25).toFixed(1)}px ${(18 + s.rx.x * 1.25).toFixed(1)}px 44px -14px rgba(0, 0, 0, ${(0.34 + 0.24 * o).toFixed(3)})`;
      s.glare.style.background = `radial-gradient(70% 55% at ${(s.gx.x * 100).toFixed(1)}% ${(s.gy.x * 100).toFixed(1)}%, rgba(255, 255, 255, ${(0.42 * o).toFixed(3)}), transparent 70%)`;

      if (s.floatEl) {
        s.floatEl.style.transform = `translateZ(${(26 * o).toFixed(1)}px)`;
      }

      const settled =
        Math.abs(s.rx.x - s.rx.t) < 0.01 &&
        Math.abs(s.rx.v) < 0.01 &&
        Math.abs(s.ry.x - s.ry.t) < 0.01 &&
        Math.abs(s.ry.v) < 0.01 &&
        Math.abs(s.on.x - s.on.t) < 0.005 &&
        Math.abs(s.on.v) < 0.005;

      if (settled && s.on.t === 0) {
        s.active = false;
        s.card.style.transform = '';
        s.card.style.boxShadow = '';
        s.glare.style.background = 'none';
        if (s.floatEl) s.floatEl.style.transform = '';
      } else {
        anyMoving = true;
      }
    }

    if (anyMoving) {
      tiltRaf = requestAnimationFrame(tick);
    } else {
      tiltRaf = null;
    }
  }
}

// ==================== LIGHTBOX ====================
function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption || 'Portfolio UI preview';
  lightboxCaption.textContent = caption || 'Click outside or press Esc to close';
  lightboxEl.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightboxEl.hidden = true;
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

// ==================== RENDER HELPERS ====================
function renderFooter() {
  return `
    <footer class="site-footer" id="contact">
      <div class="footer-fluted-stage" aria-hidden="true">
        <div class="footer-light-ribbon is-mint"></div>
        <div class="footer-light-ribbon is-coral"></div>
      </div>
      <div class="footer-fluted-veil" aria-hidden="true"></div>

      <div class="container">
        <div class="footer-inner">
          <div>
            <h2 class="footer-heading">THANK YOU FOR VIEWING</h2>
            <p class="footer-sub">Open for Product Design &amp; UI/UX collaborations.</p>
          </div>
          <div class="footer-actions">
            <button type="button" class="btn-mint" data-copy-email data-magnetic>
              ${morphLayers()}
              <span class="morph-content">
                <span class="morph-icon">${ICONS.copy}</span>
                ${morphText(`Copy Email (${PROFILE.email})`)}
              </span>
            </button>
            <a href="mailto:${escapeHtml(PROFILE.email)}" class="btn-outline-ivory" data-magnetic>
              <span class="morph-content">
                <span class="morph-icon">${ICONS.mail}</span>
                ${morphText('Send Email')}
                <span class="morph-icon">${ICONS.arrowUpRight}</span>
              </span>
            </a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 ${escapeHtml(PROFILE.name)} · Product &amp; UI/UX Designer</span>
          <span>Obsidian Gallery Edition</span>
        </div>
      </div>
    </footer>
  `;
}

function renderPosterCard(slug) {
  const p = PROJECTS.find((item) => item.slug === slug);
  if (!p) return '';
  const theme = CARD_THEMES[slug] || {
    accent: '#00E5B8',
    ink: '#061A16',
    glow: 'rgba(0, 229, 184, 0.4)',
    sector: p.categoryLabel,
  };

  return `
    <div class="poster-card-wrap">
      <a
        href="#/project/${p.slug}"
        class="poster-card"
        style="--card-accent:${theme.accent};--card-ink:${theme.ink};--card-glow:${theme.glow};"
        aria-label="Open case study: ${escapeHtml(p.title)}"
      >
        <div class="poster-card-inner">
          <div class="poster-glare" aria-hidden="true"></div>
          <div class="poster-card-top">
            <span class="poster-year">${escapeHtml(p.year)}</span>
            <h3 class="poster-title">${escapeHtml(p.shortTitle)}</h3>
            <p class="poster-sector">${escapeHtml(theme.sector)}</p>
          </div>
          <div class="poster-media">
            <img src="${p.thumbnail}" alt="${escapeHtml(p.title)}" loading="lazy" />
          </div>
          <div class="poster-card-foot">
            <div class="poster-tags">
              ${p.tags.map((t) => `<span class="poster-tag">${escapeHtml(t)}</span>`).join('')}
            </div>
            <span class="poster-open-cta">Open ${ICONS.arrowUpRight}</span>
          </div>
        </div>
      </a>
    </div>
  `;
}

function wrapRevealWords(text) {
  return text
    .split(' ')
    .map((word) => `<span class="reveal-word">${escapeHtml(word)}</span>`)
    .join('');
}

function renderHome() {
  cleanupAnimations();
  document.title = `FOLIO 27 — ${PROFILE.name} | ${PROFILE.role}`;
  updateActiveNav('home');

  // Symmetrical 3 - 2 - 3 editorial diamond layout (8 projects)
  const col1 = ['eztrip', 'catia-eduverse', 'nichetensor'];
  const col2 = ['sinopia-relay', 'aicademy'];
  const col3 = ['digesty', 'pepe-vandal', 'playable-studio'];

  mainEl.innerHTML = `
    <!-- 1. OBSIDIAN HERO + 3D ROTARY DECK -->
    <section class="cover-section" id="cover" aria-label="Portfolio Cover">
      <div class="cover-grid-bg" aria-hidden="true"></div>
      <div class="cover-grid-spotlight" aria-hidden="true"></div>
      <div class="cover-aura" aria-hidden="true">
        <div class="aura-orb is-mint" id="aura-mint"></div>
        <div class="aura-orb is-coral" id="aura-coral"></div>
      </div>

      <div class="cover-top-bar">
        <a href="#/" class="brand-link" aria-label="Anh Tuan Pham — Home">
          <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M10 38C14 28 19 16 24 10C28.5 15.5 32.5 23.5 35.5 30.5" stroke="#F5F5F0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M9 17.5C13 15 16.5 14 19.8 13.8" stroke="#F5F5F0" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M28.2 13.8C32 14 35.5 15 39 17.2" stroke="#F5F5F0" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M16.5 27.8C20.5 25.2 24 25.5 24 30.5V38.5" stroke="#00E5B8" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </a>
        <div class="cover-badge">
          <span class="cover-badge-dot"></span>
          <span>AVAILABLE FOR PRODUCT DESIGN</span>
        </div>
      </div>

      <div class="cover-center">
        <div class="folio-lockup">
          <p class="folio-name-kicker">ANH TUAN PHAM</p>
          <h1 class="folio-word" aria-label="FOLIO 27 — Anh Tuan Pham, Product & UI/UX Designer">
            <span class="folio-fol">FOL</span><span class="folio-io">IO</span>
            <span class="folio-stack-year" aria-hidden="true"><span>2</span><span>7</span></span>
          </h1>
          <p class="folio-tagline">Product &amp; UI/UX Designer crafting scalable B2E systems, AI platforms &amp; Web3 experiences.</p>
        </div>

        <!-- 3D Cylindrical Rotary Deck (Drag to Spin · Click to Open Case Study) -->
        <div class="rotary-wrap" id="rotary-wrap" aria-label="Interactive 3D project showcase — drag sideways to spin or click a project">
          <div class="rotary-stage" id="rotary-stage">
            ${PROJECTS.map(
              (p, i) => `
              <a href="#/project/${p.slug}" class="rotary-card" aria-label="Open ${escapeHtml(p.shortTitle)} case study">
                <img src="${p.thumbnail}" alt="${escapeHtml(p.title)}" draggable="false" decoding="async" />
                <div class="rotary-card-overlay">
                  <span class="rotary-card-idx">0${i + 1} · ${escapeHtml(p.year)}</span>
                  <span class="rotary-card-title">${escapeHtml(p.shortTitle)}</span>
                </div>
              </a>
            `
            ).join('')}
          </div>
        </div>
        <p class="rotary-hint">Drag deck to spin · Click any card to inspect</p>
      </div>

      <button type="button" class="cover-scroll-cue" id="cover-scroll-btn" aria-label="Scroll down to About and Selected Works">
        <span>s c r o</span>
        <span class="cover-seal-inline" aria-hidden="true">
          <svg viewBox="0 0 120 120" width="54" height="54">
            <defs>
              <path id="coverSealPath" d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
            </defs>
            <text class="seal-ring-text">
              <textPath href="#coverSealPath" startOffset="0%">
                ANH TUAN PHAM · UI/UX DESIGNER · FOLIO 27 ·
              </textPath>
            </text>
            <circle cx="60" cy="60" r="24" fill="none" stroke="currentColor" stroke-width="1.8" />
            <circle cx="60" cy="60" r="17" fill="none" stroke="#00E5B8" stroke-width="1.2" stroke-dasharray="6 4" />
            <path d="M60 51V69M54 63L60 69L66 63" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          </svg>
        </span>
        <span>l i n g</span>
      </button>
    </section>

    <!-- DISCIPLINE RIBBON -->
    <div class="discipline-ribbon" aria-label="Core disciplines">
      <ul class="discipline-ribbon-list">
        ${PROFILE.disciplines
          .map(
            (d, idx) =>
              `${idx > 0 ? '<li class="dot" aria-hidden="true"></li>' : ''}<li>${escapeHtml(d)}</li>`
          )
          .join('')}
      </ul>
    </div>

    <!-- 2. EDITORIAL ABOUT + SCROLL TEXT REVEAL + SPATIAL METRICS -->
    <section class="editorial-about" id="about" aria-labelledby="about-heading">
      <div class="container">
        <div class="about-top-grid">
          <div class="portrait-frame">
            <img src="${PROFILE.portrait}" alt="Portrait of ${escapeHtml(PROFILE.name)}" />
          </div>

          <div>
            <p class="eyebrow-mono">01 · ABOUT &amp; CRAFT</p>
            <h2 class="about-headline" id="about-heading">
              Hi, I’m <span class="accent-mint">${escapeHtml(PROFILE.shortName)}</span> — turning complex products into intuitive systems.
            </h2>

            <p class="scroll-reveal-text" id="scroll-reveal-text">
              ${wrapRevealWords(PROFILE.bio + ' ' + PROFILE.about)}
            </p>

            <div class="spatial-metrics-grid">
              <div class="spatial-metric-card" style="--metric-glow: var(--mint);">
                <div class="spatial-metric-tag">EXPERIENCE</div>
                <div class="spatial-metric-val">4.5+ yrs</div>
                <div class="spatial-metric-lbl">Product &amp; UI/UX Design</div>
              </div>
              <div class="spatial-metric-card" style="--metric-glow: var(--coral);">
                <div class="spatial-metric-tag">SCALE</div>
                <div class="spatial-metric-val">3M+</div>
                <div class="spatial-metric-lbl">Users Across Live Products</div>
              </div>
              <div class="spatial-metric-card" style="--metric-glow: #6CA8FF;">
                <div class="spatial-metric-tag">EZTRIP IMPACT</div>
                <div class="spatial-metric-val">+42%</div>
                <div class="spatial-metric-lbl">Booking Completion Rate</div>
              </div>
            </div>
          </div>
        </div>

        <!-- INTERACTIVE 4-STEP AI-NATIVE WORKFLOW SWITCHER (PHATION-INSPIRED) -->
        <div class="workflow-showcase" aria-label="AI-Native Product Design Process">
          <div class="workflow-head">
            <div>
              <p class="eyebrow-mono" style="margin-bottom:6px;">AI-NATIVE PROCESS</p>
              <h3 style="margin:0;font-family:var(--font-heading);font-size:1.55rem;font-weight:800;color:var(--ivory);">How I Ship Faster with AI + Craft</h3>
            </div>
            <div class="workflow-tabs" role="tablist" aria-label="Design workflow stages">
              <button type="button" class="workflow-tab" role="tab" aria-selected="true" data-wf-step="0">01 Research</button>
              <button type="button" class="workflow-tab" role="tab" aria-selected="false" data-wf-step="1">02 Systems</button>
              <button type="button" class="workflow-tab" role="tab" aria-selected="false" data-wf-step="2">03 AI Prototype</button>
              <button type="button" class="workflow-tab" role="tab" aria-selected="false" data-wf-step="3">04 Ship &amp; Audit</button>
            </div>
          </div>

          <div class="workflow-window">
            <div class="workflow-window-bar">
              <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <span class="workflow-window-path" id="wf-path">sinopia://workflow/01-research.md</span>
            </div>
            <div class="workflow-window-body" id="wf-body"></div>
          </div>
        </div>

        <!-- RESUME & TOOLKIT -->
        <div class="resume-grid">
          <div>
            <h3 class="resume-heading">WORK HISTORY</h3>
            <div class="resume-list">
              ${PROFILE.workHistory
                .map(
                  (job) => `
                <article class="resume-card ${job.current ? 'is-current' : ''}">
                  <div class="resume-item-date">${escapeHtml(job.period)}</div>
                  <h4 class="resume-item-title">${escapeHtml(job.company)}</h4>
                  <p class="resume-item-meta">${escapeHtml(job.role)}</p>
                  <p class="resume-item-sub">${escapeHtml(job.summary)}</p>
                </article>
              `
                )
                .join('')}
            </div>
          </div>

          <div>
            <h3 class="resume-heading">DESIGN TOOLKIT</h3>
            <div class="software-row">
              ${PROFILE.skills
                .map(
                  (s) => `
                <div class="software-tile">
                  <span class="software-box" aria-hidden="true">${escapeHtml(s.code)}</span>
                  <span>${escapeHtml(s.name)}</span>
                </div>
              `
                )
                .join('')}
            </div>

            <h3 class="resume-heading" style="color:var(--coral);">AI-NATIVE WORKFLOW</h3>
            <div class="ai-skills-grid">
              ${PROFILE.aiSkills
                .map(
                  (s) => `
                <div class="ai-skill-card">
                  <span class="software-box is-ai" aria-hidden="true">${escapeHtml(s.code)}</span>
                  <div class="ai-skill-meta">
                    <strong>${escapeHtml(s.name)}</strong>
                    <span>${escapeHtml(s.desc)}</span>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>

            <h3 class="resume-heading">EDUCATION</h3>
            <div class="resume-list" style="margin-bottom: 36px;">
              ${PROFILE.education
                .map(
                  (edu) => `
                <div class="resume-card">
                  <div class="resume-item-date">${escapeHtml(edu.period)}</div>
                  <h4 class="resume-item-title">${escapeHtml(edu.school)}</h4>
                  <p class="resume-item-meta" style="margin:0;">${escapeHtml(edu.detail)}</p>
                </div>
              `
                )
                .join('')}
            </div>

            <h3 class="resume-heading">DIRECT CONTACT</h3>
            <div class="contact-editorial-list">
              <a href="mailto:${escapeHtml(PROFILE.email)}" class="contact-editorial-row">
                <span class="contact-row-left">
                  <span class="contact-circle-icon">${ICONS.mail}</span>
                  <span>${escapeHtml(PROFILE.email)}</span>
                </span>
                ${ICONS.arrowUpRight}
              </a>
              <a href="tel:+84941307853" class="contact-editorial-row">
                <span class="contact-row-left">
                  <span class="contact-circle-icon">${ICONS.phone}</span>
                  <span>${escapeHtml(PROFILE.phone)}</span>
                </span>
                ${ICONS.arrowUpRight}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. SELECTED WORKS GALLERY (SPOTLIGHT BORDER + 3D TILT + STAGGERED THREADS) -->
    <section class="works-stage-wrap" id="work" aria-labelledby="works-heading">
      <div class="container">
        <div class="works-stage-head">
          <p class="works-kicker">02 · SELECTED</p>
          <h2 class="works-title" id="works-heading">WORKS</h2>
          <p class="works-hint">Hover for 3D spotlight depth · Click any project to open its dedicated case study.</p>
        </div>

        <div class="works-stagger-grid">
          <div class="works-column">
            <div class="thread-stem is-top" aria-hidden="true"></div>
            ${renderPosterCard(col1[0])}
            <div class="thread-bridge" aria-hidden="true"></div>
            ${renderPosterCard(col1[1])}
            <div class="thread-bridge" aria-hidden="true"></div>
            ${renderPosterCard(col1[2])}
            <div class="thread-stem is-bottom" aria-hidden="true"></div>
          </div>

          <div class="works-column is-staggered">
            <div class="thread-stem is-top" aria-hidden="true"></div>
            ${renderPosterCard(col2[0])}
            <div class="thread-bridge" aria-hidden="true"></div>
            ${renderPosterCard(col2[1])}
            <div class="thread-stem is-bottom" aria-hidden="true"></div>
          </div>

          <div class="works-column">
            <div class="thread-stem is-top" aria-hidden="true"></div>
            ${renderPosterCard(col3[0])}
            <div class="thread-bridge" aria-hidden="true"></div>
            ${renderPosterCard(col3[1])}
            <div class="thread-bridge" aria-hidden="true"></div>
            ${renderPosterCard(col3[2])}
            <div class="thread-stem is-bottom" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </section>

    ${renderFooter()}
  `;

  const scrollBtn = document.getElementById('cover-scroll-btn');
  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      const aboutEl = document.getElementById('about');
      if (aboutEl) aboutEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  initRotaryDeck();
  initAmbientAura();
  initHeroParticles();
  initWorkflowSwitcher();
  bindSpotlightTilt();
  bindCommonActions();
  updateScrollEffects();
}

// ==================== HERO GRID SPOTLIGHT ====================
function initHeroParticles() {
  if (prefersReducedMotion) return;
  const cover = document.getElementById('cover');
  const spotlight = cover?.querySelector('.cover-grid-spotlight');
  if (!cover || !spotlight) return;

  let rect = cover.getBoundingClientRect();
  const refreshRect = () => {
    rect = cover.getBoundingClientRect();
  };
  window.addEventListener('resize', refreshRect, { passive: true });
  window.addEventListener('scroll', refreshRect, { passive: true });

  cover.addEventListener(
    'pointermove',
    (e) => {
      if (!cover.classList.contains('has-pointer')) {
        refreshRect();
        cover.classList.add('has-pointer');
      }
      // Update custom properties strictly on the isolated spotlight leaf (zero Hero subtree recalc)
      spotlight.style.setProperty('--cx', `${(e.clientX - rect.left).toFixed(0)}px`);
      spotlight.style.setProperty('--cy', `${(e.clientY - rect.top).toFixed(0)}px`);
    },
    { passive: true }
  );

  cover.addEventListener('pointerleave', () => {
    cover.classList.remove('has-pointer');
  });
}

// ==================== FOUR-LEAF CLOVER 0/1 CURSOR (BLOOM -> ONE-DIRECTIONAL BREEZE -> WIND DRIFT) ====================
function initCustomCursor() {
  if (prefersReducedMotion || !window.matchMedia('(pointer: fine) and (hover: hover)').matches) return;
  const canvas = document.getElementById('cursor-binary-trail');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2); // Razor-sharp 2x Retina (with dirty-rect clear + auto-hide when idle!)

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  canvas.style.display = 'none'; // Zero GPU compositing cost when idle!
  window.addEventListener('resize', resize, { passive: true });

  // Pre-render crisp 2x Retina offscreen 0/1 glyph sprites WITH baked neon glow ONCE (zero runtime shadowBlur -> silky 60fps!)
  const PALETTE = ['#00E5B8', '#74FFE3', '#FF5A36', '#FF9F7A', '#F5F5F0', '#FFFFFF'];
  const SPRITE_PX = 40;
  const SPRITES = {};
  for (const col of PALETTE) {
    for (const ch of ['0', '1']) {
      const sc = document.createElement('canvas');
      sc.width = SPRITE_PX;
      sc.height = SPRITE_PX;
      const sctx = sc.getContext('2d');
      sctx.textAlign = 'center';
      sctx.textBaseline = 'middle';
      sctx.shadowColor = col;
      sctx.shadowBlur = 9;
      sctx.fillStyle = col;
      sctx.font = '700 17px "Space Mono", monospace';
      sctx.fillText(ch, SPRITE_PX / 2, SPRITE_PX / 2);
      // Crisp second core pass so the glyph stays razor-sharp inside its baked neon halo
      sctx.shadowBlur = 0;
      sctx.fillText(ch, SPRITE_PX / 2, SPRITE_PX / 2);
      SPRITES[`${col}_${ch}`] = sc;
    }
  }

  // Pre-rendered volumetric radial clover halo (drawn in 1 single drawImage call)
  const HALO_SIZE = 168;
  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = HALO_SIZE;
  haloCanvas.height = HALO_SIZE;
  (() => {
    const hctx = haloCanvas.getContext('2d');
    const mid = HALO_SIZE / 2;
    const tilt = 0.09;
    const angles = [-Math.PI * 0.5 + tilt, tilt, Math.PI * 0.5 + tilt, Math.PI + tilt];
    hctx.globalCompositeOperation = 'lighter';
    for (const rot of angles) {
      const lx = mid + Math.cos(rot) * 28;
      const ly = mid + Math.sin(rot) * 28;
      const g = hctx.createRadialGradient(lx, ly, 0, lx, ly, 40);
      g.addColorStop(0, 'rgba(0, 229, 184, 0.2)');
      g.addColorStop(0.55, 'rgba(0, 229, 184, 0.055)');
      g.addColorStop(1, 'rgba(0, 229, 184, 0)');
      hctx.fillStyle = g;
      hctx.beginPath();
      hctx.arc(lx, ly, 40, 0, Math.PI * 2);
      hctx.fill();
    }
    const cg = hctx.createRadialGradient(mid, mid, 0, mid, mid, 20);
    cg.addColorStop(0, 'rgba(255, 90, 54, 0.22)');
    cg.addColorStop(1, 'rgba(255, 90, 54, 0)');
    hctx.fillStyle = cg;
    hctx.beginPath();
    hctx.arc(mid, mid, 20, 0, Math.PI * 2);
    hctx.fill();
  })();

  // Verified 1:1 Canva-style Four-Leaf Clover: + rosette tilted ~5° CW, arc-length heart leaves + graceful 7:30 Bezier stem
  const CLOVER_HEART_POLY = (() => {
    const poly = [];
    const N = 240;
    const tStart = -Math.PI + 0.46;
    const tEnd = Math.PI - 0.46;
    let totalLen = 0;
    for (let i = 0; i <= N; i++) {
      const t = tStart + (i / N) * (tEnd - tStart);
      const x = 16 * Math.pow(Math.sin(t), 3) * 0.8;
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 17;
      if (i > 0) totalLen += Math.hypot(x - poly[i - 1].x, y - poly[i - 1].y);
      poly.push({ x, y, len: totalLen });
    }
    return { poly, totalLen };
  })();

  function sampleHeartArc(targetDist) {
    const { poly } = CLOVER_HEART_POLY;
    for (let i = 1; i < poly.length; i++) {
      if (poly[i].len >= targetDist) {
        const a = poly[i - 1];
        const b = poly[i];
        const f = (targetDist - a.len) / Math.max(1e-6, b.len - a.len);
        return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
      }
    }
    return poly[poly.length - 1];
  }

  let blossomCx = 0;
  let blossomCy = 0;

  function buildCloverTargets(cx, cy) {
    const targets = [];
    const S = 1.72; // CSS scale matching verified 2x Retina clover-v5 (~54px radius)
    const tilt = 0.09; // ~5° clockwise tilt (12:15, 3:15, 6:15, 9:15)
    const leafAngles = [
      -Math.PI * 0.5 + tilt, // Top (~12:15)
      0 + tilt, // Right (~3:15)
      Math.PI * 0.5 + tilt, // Bottom (~6:15)
      Math.PI + tilt, // Left (~9:15)
    ];
    // Windward detach order (Left -> Top -> Bottom -> Right) into rightward breeze
    const windOrder = [1, 3, 2, 0];

    // Single white-hot center jewel
    targets.push({
      tx: cx,
      ty: cy,
      isStem: false,
      isCenter: true,
      shell: 0,
      leafIndex: 0,
      windRank: 4,
      tipFactor: 0.08,
    });

    // 2 nested heart shells per leaf (lean 85-particle budget for silky 60fps)
    const shells = [
      { rScale: 1.0, count: 16, shell: 0 }, // crisp bright outer heart rim
      { rScale: 0.65, count: 5, shell: 1 }, // warm luminous inner glow
    ];

    for (let k = 0; k < 4; k++) {
      const rot = leafAngles[k];
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);

      for (const { rScale, count, shell } of shells) {
        for (let i = 0; i < count; i++) {
          const d = (i / (count - 1)) * CLOVER_HEART_POLY.totalLen;
          const { x: hx0, y: hy0 } = sampleHeartArc(d);
          const hx = hx0 * rScale;
          const hy = hy0 * rScale + (1 - rScale) * 5.0;
          const px = hx * S;
          const py = (hy + 2.0) * S;
          const rx = py * cosR - px * sinR;
          const ry = py * sinR + px * cosR;

          targets.push({
            tx: cx + rx,
            ty: cy + ry,
            isStem: false,
            isCenter: false,
            shell,
            leafIndex: k,
            windRank: windOrder[k],
            tipFactor: Math.min(1, hy0 / 29),
          });
        }
      }
    }

    // Graceful 10-point quadratic Bezier stem sweeping out the 7:30 diagonal gap
    const p0x = -5;
    const p0y = 5;
    const p1x = -29;
    const p1y = 27;
    const p2x = -40;
    const p2y = 69;
    for (let i = 1; i <= 10; i++) {
      const s = i / 10;
      const u = 1 - s;
      const sx = u * u * p0x + 2 * u * s * p1x + s * s * p2x;
      const sy = u * u * p0y + 2 * u * s * p1y + s * s * p2y;
      targets.push({
        tx: cx + sx,
        ty: cy + sy,
        isStem: true,
        isCenter: false,
        shell: 0,
        leafIndex: 4,
        windRank: 0,
        tipFactor: 0.25 + s * 0.55,
      });
    }

    return targets;
  }

  const trail = [];
  const blossom = [];
  let rafId = null;
  let pauseTimer = null;
  let lastX = -999;
  let lastY = -999;
  let carryDist = 0;
  let lastFrameTime = 0;
  let blossomPhase = 'idle'; // idle | bloom | wind
  let bloomStart = 0;

  const trailColors = ['#00E5B8', '#00E5B8', '#74FFE3', '#FF5A36', '#FF9F7A', '#F5F5F0'];

  // Spawn evenly along the cursor glide path with calm laminar velocity (100% time-based, 60Hz & 120Hz identical)
  function spawnTrail(x, y, vx, vy, now) {
    const color = trailColors[Math.floor(Math.random() * trailColors.length)];
    const ch = Math.random() > 0.5 ? '1' : '0';
    // Tiny gentle perpendicular scatter (±4px) so digits form a sleek calligraphic ribbon, not jittery noise
    const speed = Math.hypot(vx, vy) || 1;
    const nx = -vy / speed;
    const ny = vx / speed;
    const perp = (Math.random() - 0.5) * 8;
    const clampedSpeed = Math.min(speed, 45);
    const glideScale = (clampedSpeed / speed) * 2.1;

    trail.push({
      x: x + nx * perp,
      y: y + ny * perp,
      vx: vx * glideScale + nx * perp * 2.2,
      vy: vy * glideScale + ny * perp * 2.2 - 8, // gentle upward ember lift
      sprite: SPRITES[`${color}_${ch}`],
      baseSize: 15.5 + Math.random() * 3.5,
      born: now,
      dur: 560 + Math.random() * 200,
    });
    if (trail.length > 38) trail.shift();
  }

  function releaseBlossomToWind() {
    if (blossom.length === 0) return;
    const now = performance.now();
    blossomPhase = 'wind';
    for (const p of blossom) {
      if (!p.windStart) {
        p.windStart = now + Math.random() * 80;
        p.bx = p.x;
        p.by = p.y;
        p.windDur = 460 + Math.random() * 180;
      }
    }
  }

  function bloomCloverAt(cx, cy) {
    if (blossom.length > 0) releaseBlossomToWind();

    blossomCx = cx;
    blossomCy = cy;
    const pts = buildCloverTargets(cx, cy);
    const now = performance.now();
    blossomPhase = 'bloom';
    bloomStart = now;

    pts.forEach((pt, idx) => {
      // Holographic palette: white-hot specular tips + Mint contour + warm Coral inner core
      let color = '#00E5B8';
      if (pt.isCenter) {
        color = '#FFFFFF';
      } else if (pt.isStem) {
        color = idx % 3 === 0 ? '#74FFE3' : '#00E5B8';
      } else if (pt.shell === 2) {
        color = idx % 2 === 0 ? '#FF5A36' : '#FF9F7A';
      } else if (pt.shell === 1) {
        color = idx % 3 === 0 ? '#FF9F7A' : '#00E5B8';
      } else if (pt.tipFactor > 0.91 && idx % 2 === 0) {
        color = '#FFFFFF';
      } else if (pt.tipFactor > 0.78) {
        color = idx % 3 === 0 ? '#F5F5F0' : '#74FFE3';
      } else if (idx % 4 === 0) {
        color = '#74FFE3';
      }

      const size = pt.isCenter
        ? 5.2
        : pt.isStem
        ? 3.9 + pt.tipFactor * 1.0
        : pt.shell === 0
        ? 4.6
        : pt.shell === 1
        ? 4.0
        : 3.6;

      const maxLife = pt.isCenter
        ? 1.0
        : pt.isStem
        ? 0.88
        : pt.shell === 0
        ? 0.96
        : pt.shell === 1
        ? 0.68
        : 0.5;

      const ch = Math.random() > 0.5 ? '1' : '0';
      // Start softly scattered around the clover and assemble smoothly inward into exact heart-leaf positions
      const scatterAng = Math.random() * Math.PI * 2;
      const scatterDist = 26 + Math.random() * 38;
      const sx = pt.tx + Math.cos(scatterAng) * scatterDist;
      const sy = pt.ty + Math.sin(scatterAng) * scatterDist;
      const bloomDelay = Math.random() * 140;
      // Assemble (~0.55s) -> stay clearly visible for ~2.7s -> then dissolve smoothly in the wind
      const holdUntil = 3250 + pt.windRank * 110 + (1 - pt.tipFactor) * 160 + Math.random() * 90;

      blossom.push({
        x: sx,
        y: sy,
        sx,
        sy,
        tx: pt.tx,
        ty: pt.ty,
        bx: pt.tx,
        by: pt.ty,
        sprite: SPRITES[`${color}_${ch}`],
        baseSize: size * 2.65,
        maxLife,
        born: now + bloomDelay,
        bloomDur: 560,
        windAt: now + holdUntil,
        windStart: 0,
        windDur: 880 + Math.random() * 260,
        windDx: 54 + Math.random() * 44,
        windDy: 14 + Math.random() * 24,
        curveAmp: (Math.random() - 0.35) * 12,
        phase: Math.random() * Math.PI * 2,
      });
    });
    startLoop();
  }

  let dirtyMinX = 0;
  let dirtyMinY = 0;
  let dirtyMaxX = 0;
  let dirtyMaxY = 0;
  let hasDirty = false;

  function startLoop() {
    if (rafId) return;
    lastFrameTime = performance.now();
    canvas.style.display = 'block';
    rafId = requestAnimationFrame(tick);
  }

  function tick(now) {
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    // Dirty-rect clear: only clear the exact region touched last frame instead of 6M pixels!
    if (hasDirty) {
      const cx0 = Math.max(0, Math.floor(dirtyMinX - 8));
      const cy0 = Math.max(0, Math.floor(dirtyMinY - 8));
      const cw = Math.min(w, Math.ceil(dirtyMaxX + 8)) - cx0;
      const ch = Math.min(h, Math.ceil(dirtyMaxY + 8)) - cy0;
      if (cw > 0 && ch > 0) ctx.clearRect(cx0, cy0, cw, ch);
    }

    let nextMinX = w;
    let nextMinY = h;
    let nextMaxX = 0;
    let nextMaxY = 0;
    const markDirty = (x, y, half) => {
      if (x - half < nextMinX) nextMinX = x - half;
      if (y - half < nextMinY) nextMinY = y - half;
      if (x + half > nextMaxX) nextMaxX = x + half;
      if (y + half > nextMaxY) nextMaxY = y + half;
    };

    // 1. Render moving cursor trail (frame-rate independent laminar glide + scale breath)
    const drag = Math.exp(-4.2 * dt);
    for (let i = trail.length - 1; i >= 0; i--) {
      const p = trail[i];
      const u = (now - p.born) / p.dur;
      if (u >= 1) {
        trail.splice(i, 1);
        continue;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= drag;
      p.vy *= drag;

      // Smooth emerge (0..0.15) -> silky cubic fade (0.15..1)
      const fadeIn = Math.min(1, u / 0.15);
      const fadeOut = u < 0.15 ? 1 : Math.pow(1 - (u - 0.15) / 0.85, 2.1);
      const alpha = fadeIn * fadeOut * 0.86;
      // Gentle scale swell on emergence, soft taper on exit
      const scale = u < 0.18 ? 0.6 + 0.4 * (1 - Math.pow(1 - u / 0.18, 3)) : 1 - (u - 0.18) * 0.32;
      const sz = p.baseSize * scale;
      const half = sz * 0.5;

      ctx.globalAlpha = alpha;
      ctx.drawImage(p.sprite, p.x - half, p.y - half, sz, sz);
      markDirty(p.x, p.y, half);
    }

    // 2. Render volumetric optical clover halo synced with smooth bloom & dissolve
    if (blossom.length > 0) {
      let intactSum = 0;
      for (const p of blossom) {
        if (!p.windStart && now >= p.born) {
          const bu = Math.min(1, (now - p.born) / p.bloomDur);
          intactSum += 1 - Math.pow(1 - bu, 3);
        }
      }
      const haloStrength = Math.min(1, intactSum / (blossom.length * 0.72));
      if (haloStrength > 0.015) {
        const halfH = HALO_SIZE * 0.5;
        ctx.globalAlpha = haloStrength;
        ctx.drawImage(haloCanvas, blossomCx - halfH, blossomCy - halfH);
        markDirty(blossomCx, blossomCy, halfH);
      }
    }

    // 3. Render 2x Retina clover: radial ease-out bloom -> poised hold -> zero-snap curved breeze dissolve
    for (let i = blossom.length - 1; i >= 0; i--) {
      const p = blossom[i];
      if (now < p.born) continue;

      if (!p.windStart && now >= p.windAt) {
        p.windStart = p.windAt;
        p.bx = p.x;
        p.by = p.y;
      }

      let alpha = 0;
      let scale = 1;

      if (!p.windStart || now < p.windStart) {
        // Stage 1 (Bloom) & Stage 2 (Calm luminous hold)
        const bu = Math.min(1, (now - p.born) / p.bloomDur);
        const ease = 1 - Math.pow(1 - bu, 4); // silky quartic ease-out (zero bounce/jitter)
        p.x = p.sx + (p.tx - p.sx) * ease;
        p.y = p.sy + (p.ty - p.sy) * ease;
        scale = 0.38 + 0.62 * ease;
        const shimmer = bu >= 1 ? 0.9 + 0.1 * Math.sin(now * 0.0055 + p.phase) : 1;
        alpha = p.maxLife * Math.min(1, bu / 0.55) * shimmer;
      } else {
        // Stage 3 (Curved laminar breeze dissolve — starts smoothly from v=0, zero abrupt jump!)
        const wu = (now - p.windStart) / p.windDur;
        if (wu >= 1) {
          blossom.splice(i, 1);
          continue;
        }
        const easeIn = wu * wu; // smooth quadratic lift-off into the breeze
        p.x = p.bx + p.windDx * easeIn;
        p.y = p.by + p.windDy * easeIn + Math.sin(wu * Math.PI * 1.2 + p.phase) * p.curveAmp * wu;
        scale = 1 - 0.55 * easeIn;
        alpha = p.maxLife * Math.pow(1 - wu, 2.05);
      }

      if (alpha <= 0.008) continue;
      const sz = p.baseSize * scale;
      const half = sz * 0.5;
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.drawImage(p.sprite, p.x - half, p.y - half, sz, sz);
      markDirty(p.x, p.y, half);
    }
    ctx.globalAlpha = 1;

    if (trail.length > 0 || blossom.length > 0) {
      dirtyMinX = nextMinX;
      dirtyMinY = nextMinY;
      dirtyMaxX = nextMaxX;
      dirtyMaxY = nextMaxY;
      hasDirty = nextMaxX > nextMinX && nextMaxY > nextMinY;
      rafId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, w, h);
      hasDirty = false;
      canvas.style.display = 'none';
      blossomPhase = 'idle';
      rafId = null;
    }
  }

  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (lastX === -999) {
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 2) {
        if (blossomPhase === 'bloom') releaseBlossomToWind();

        // Evenly spaced calligraphic distance sampling (~18px per digit) instead of jittery timer bursts
        carryDist += dist;
        const step = 18;
        if (carryDist >= step) {
          const count = Math.min(3, Math.floor(carryDist / step));
          for (let i = 1; i <= count; i++) {
            const frac = i / count;
            spawnTrail(lastX + dx * frac, lastY + dy * frac, dx, dy, now);
          }
          carryDist %= step;
          startLoop();
        }
        lastX = e.clientX;
        lastY = e.clientY;

        // Gather into a refined Four-Leaf Clover ~260ms after cursor pauses
        clearTimeout(pauseTimer);
        const px = e.clientX;
        const py = e.clientY;
        pauseTimer = setTimeout(() => {
          bloomCloverAt(px, py);
        }, 260);
      }
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    clearTimeout(pauseTimer);
    releaseBlossomToWind();
  });
}

const WORKFLOW_STEPS = [
  {
    path: 'sinopia://workflow/01-research.md',
    title: 'Brief Synthesis & Rapid Discovery',
    desc: 'Structure stakeholder interviews, audit legacy flows, and map edge-case permissions into a clean Research Pack before touching pixels.',
    tools: ['Claude', 'ChatGPT', 'Miro', 'Sinopia Research Agent'],
    deltaKicker: 'DISCOVERY SPEED',
    deltaVal: '3× faster',
    deltaSub: 'Brief → validated IA & user flows in hours',
  },
  {
    path: 'sinopia://workflow/02-design-system.fig',
    title: 'Design System & Visual Architecture',
    desc: 'Translate product strategy into reusable Figma tokens, accessible WCAG AA contrast scales, and cohesive component libraries synced via MCP.',
    tools: ['Figma', 'Figma MCP', 'Design Systems', 'Illustrator'],
    deltaKicker: 'SYSTEM CONSISTENCY',
    deltaVal: '100% Tokens',
    deltaSub: 'Zero raw hex drift across web & mobile surfaces',
  },
  {
    path: 'sinopia://workflow/03-live-prototype.html',
    title: 'Interactive Code & 3D Prototyping',
    desc: 'Go beyond static slides—build live interactive HTML/Three.js prototypes (like Eztrip Liquid Glass & Sinopia Relay) to validate real motion and spring physics.',
    tools: ['Antigravity', 'Codex', 'Framer', 'Three.js'],
    deltaKicker: 'PROTOTYPE FIDELITY',
    deltaVal: 'Real Code',
    deltaSub: 'Clickable 3D globes, spring cards & real data states',
  },
  {
    path: 'sinopia://workflow/04-audit-and-ship.log',
    title: 'UI/UX Pro Max Audit & Engineering Handoff',
    desc: 'Run automated accessibility, keyboard-focus, reduced-motion, and visual polish checks directly in browser before handing clean specs to devs.',
    tools: ['UI/UX Pro Max', 'Chrome DevTools', 'Figma Code Connect'],
    deltaKicker: 'QA & HANDOFF',
    deltaVal: '4.5:1+ AA',
    deltaSub: 'Verified contrast, focus rings & zero layout shift',
  },
];

function initWorkflowSwitcher() {
  const bodyEl = document.getElementById('wf-body');
  const pathEl = document.getElementById('wf-path');
  const tabs = mainEl.querySelectorAll('[data-wf-step]');
  if (!bodyEl || !tabs.length) return;

  function renderStep(idx) {
    const s = WORKFLOW_STEPS[idx] || WORKFLOW_STEPS[0];
    if (pathEl) pathEl.textContent = s.path;
    bodyEl.style.animation = 'none';
    void bodyEl.offsetWidth;
    bodyEl.style.animation = '';
    bodyEl.innerHTML = `
      <div>
        <h4 class="workflow-step-title">${escapeHtml(s.title)}</h4>
        <p class="workflow-step-desc">${escapeHtml(s.desc)}</p>
        <div class="workflow-tool-pills">
          ${s.tools.map((t) => `<span class="workflow-tool-pill">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
      <div class="workflow-delta-card">
        <div class="workflow-delta-kicker">${escapeHtml(s.deltaKicker)}</div>
        <div class="workflow-delta-val">${escapeHtml(s.deltaVal)}</div>
        <div class="workflow-delta-sub">${escapeHtml(s.deltaSub)}</div>
      </div>
    `;
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.wfStep);
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      renderStep(idx);
    });
  });

  renderStep(0);
}

function renderProjectDetail(slug) {
  cleanupAnimations();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    renderHome();
    return;
  }

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  document.title = `${project.shortTitle} Case Study — ${PROFILE.name}`;
  updateActiveNav('work');

  const problemNum = '01';
  const researchNum = project.research ? '02' : null;
  const uiNum = project.research ? '03' : '02';
  const impactNum = project.research ? '04' : '03';

  const researchSectionHtml = project.research
    ? `
      <section class="case-section">
        <div class="container-narrow">
          <div class="case-section-head">
            <div class="case-section-title-wrap">
              <span class="case-section-num">${researchNum}</span>
              <h2 class="case-section-title">Research &amp; Process</h2>
            </div>
            <span class="case-section-tag">${escapeHtml(project.shortTitle)}</span>
          </div>

          ${
            project.research.architectureModules
              ? (() => {
                  const archRoles = Array.from(new Set(project.research.architectureModules.flatMap((m) => m.roles)));
                  return `
            <div class="arch-bento-wrap" aria-label="System Architecture Modules">
              <div class="arch-bento-bar">
                <div>
                  <span class="eyebrow-mono" style="margin:0;">SYSTEM ARCHITECTURE · ${project.research.architectureModules.length} CORE MODULES</span>
                  <p class="arch-bento-sub">Filter by role or pillar to inspect product scope and architecture.</p>
                </div>
                <div class="arch-role-filters" role="group" aria-label="Filter modules" id="arch-role-filters">
                  <button type="button" class="arch-role-btn is-active" data-role="All" aria-pressed="true">All</button>
                  ${archRoles.slice(0, 5).map((r) => `<button type="button" class="arch-role-btn" data-role="${escapeHtml(r)}" aria-pressed="false">${escapeHtml(r)}</button>`).join('')}
                </div>
              </div>

              <div class="arch-bento-grid" id="arch-bento-grid">
                ${project.research.architectureModules
                  .map(
                    (mod) => `
                  <article class="arch-mod-card ${mod.span === 2 ? 'is-wide' : ''}" data-roles="${escapeHtml(mod.roles.join(','))}">
                    <div class="arch-mod-top">
                      <span class="arch-mod-id">${escapeHtml(mod.id)}</span>
                      <span class="arch-mod-status ${mod.status === 'Redesigned' || mod.status === 'Ver 2.5 Live' ? 'is-accent' : ''}">${escapeHtml(mod.status)}</span>
                    </div>
                    <h3 class="arch-mod-title">${escapeHtml(mod.name)}</h3>
                    <p class="arch-mod-desc">${escapeHtml(mod.desc)}</p>
                    <div class="arch-mod-roles">
                      ${mod.roles.map((r) => `<span class="arch-role-chip" data-chip-role="${escapeHtml(r)}">${escapeHtml(r)}</span>`).join('')}
                    </div>
                  </article>
                `
                  )
                  .join('')}
              </div>
            </div>
          `;
                })()
              : ''
          }

          ${
            project.research.artifacts && project.research.artifacts.length
              ? `
          <div class="artifact-stack">
            ${project.research.artifacts
              .map(
                (art) => `
              <figure class="artifact-card" style="margin:0;">
                <button type="button" class="artifact-img-btn ${art.framed ? 'is-framed' : ''}" data-zoom-src="${art.image}" data-zoom-caption="${escapeHtml(art.title)}">
                  ${
                    art.framed
                      ? `<div class="studio-frame-shell"><div class="studio-frame-bar"><span class="studio-frame-dots"><span></span><span></span><span></span></span><span class="studio-frame-tag">${escapeHtml(art.frameLabel || 'figma://artifact')}</span></div><div class="studio-frame-crop"><img src="${art.image}" alt="${escapeHtml(art.title)}" loading="lazy" /></div></div>`
                      : `<img src="${art.image}" alt="${escapeHtml(art.title)}" loading="lazy" />`
                  }
                </button>
                <figcaption class="artifact-caption">
                  <div>
                    <strong>${escapeHtml(art.title)}</strong><br />
                    <span>${escapeHtml(art.caption)}</span>
                  </div>
                  <span style="display:inline-flex;align-items:center;gap:5px;font-weight:600;color:var(--mint);">
                    ${ICONS.zoom} Zoom
                  </span>
                </figcaption>
              </figure>
            `
              )
              .join('')}
          </div>
          `
              : ''
          }

          <div class="insights-split">
            <h3 class="insights-label">Process Highlights</h3>
            <ul class="insights-list">
              ${project.research.processHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>

          <div class="insights-split">
            <h3 class="insights-label">Key Research Insights</h3>
            <ul class="insights-list">
              ${project.research.keyInsights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>
    `
    : '';

  mainEl.innerHTML = `
    <div class="case-page">
      <div class="case-topbar">
        <div class="container case-topbar-inner">
          <a href="#work" class="back-btn" data-magnetic>
            <span class="morph-content">
              <span class="morph-icon">${ICONS.arrowLeft}</span>
              ${morphText('Back to Selected Works')}
            </span>
          </a>
          <span class="case-breadcrumb">${escapeHtml(project.shortTitle)} · ${escapeHtml(project.year)}</span>
        </div>
      </div>

      <!-- HERO -->
      <section class="case-hero">
        <div class="container-narrow">
          <div class="case-badges">
            <span class="case-pill-accent">Case Study</span>
            <span class="case-pill-muted">${escapeHtml(project.subtitle)}</span>
          </div>

          <h1 class="case-title">${escapeHtml(project.title)}</h1>
          <p class="case-lead">${escapeHtml(project.lead)}</p>

          ${
            project.heroPhones
              ? `
            <div class="hero-trio-stage">
              ${project.heroPhones
                .map(
                  (ph, idx) => `
                <button type="button" class="hero-phone-card ${idx === 1 ? 'is-center' : ''}" data-zoom-src="${ph.image}" data-zoom-caption="${escapeHtml(project.shortTitle)} — ${escapeHtml(ph.label)}">
                  <div class="phone-bezel">
                    <img src="${ph.image}" alt="${escapeHtml(project.shortTitle)} ${escapeHtml(ph.label)}" />
                  </div>
                  <span class="phone-caption-pill">${escapeHtml(ph.label)}</span>
                </button>
              `
                )
                .join('')}
            </div>
          `
              : `
            <div class="case-hero-media" data-zoom-src="${project.heroImage}" data-zoom-caption="${escapeHtml(project.heroCaption)}">
              <img src="${project.heroImage}" alt="${escapeHtml(project.heroCaption)}" />
            </div>
          `
          }

          ${
            project.livePrototypeUrl
              ? `
            <div class="live-proto-bar">
              <div>
                <span class="live-proto-badge">LIVE INTERACTIVE PROTOTYPE</span>
                <p class="live-proto-desc">${escapeHtml(project.livePrototypeDesc || 'Interact directly with the live prototype inside this case study.')}</p>
              </div>
              <a href="${escapeHtml(project.livePrototypeLink || project.livePrototypeUrl)}" target="_blank" rel="noreferrer" class="btn-mint" data-magnetic>
                <span class="morph-content">
                  ${morphText('Open Fullscreen Prototype')}
                  <span class="morph-icon">${ICONS.arrowUpRight}</span>
                </span>
              </a>
            </div>
            <div class="live-proto-frame-wrap">
              <iframe
                src="${escapeHtml(project.livePrototypeUrl)}"
                title="${escapeHtml(project.title)} — Interactive Prototype"
                class="live-proto-iframe"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
          `
              : ''
          }

          ${
            project.liveWebsiteUrl
              ? `
            <div class="live-proto-bar">
              <div>
                <span class="live-proto-badge">${escapeHtml(project.liveWebsiteBadge || 'LIVE SHIPPED PRODUCT')}</span>
                <p class="live-proto-desc">${escapeHtml(project.liveWebsiteDesc || 'Explore the live production platform directly in your browser.')}</p>
              </div>
              <a href="${escapeHtml(project.liveWebsiteUrl)}" target="_blank" rel="noreferrer" class="btn-mint" data-magnetic>
                <span class="morph-content">
                  ${morphText(project.liveWebsiteLabel || `Visit ${project.liveWebsiteUrl.replace(/^https?:\/\//, '').split(/[/?#]/)[0]}`)}
                  <span class="morph-icon">${ICONS.arrowUpRight}</span>
                </span>
              </a>
            </div>
          `
              : ''
          }

          <div class="meta-grid">
            <div>
              <div class="meta-label">Role</div>
              <div class="meta-value">${escapeHtml(project.role)}</div>
            </div>
            <div>
              <div class="meta-label">Client</div>
              <div class="meta-value">${escapeHtml(project.client)}</div>
            </div>
            <div>
              <div class="meta-label">Timeline</div>
              <div class="meta-value">${escapeHtml(project.timeline)}</div>
            </div>
            <div>
              <div class="meta-label">Services</div>
              <div class="meta-value">${escapeHtml(project.services)}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- 01 THE PROBLEM -->
      <section class="case-section">
        <div class="container-narrow">
          <div class="case-section-head">
            <div class="case-section-title-wrap">
              <span class="case-section-num">${problemNum}</span>
              <h2 class="case-section-title">The Problem</h2>
            </div>
            <span class="case-section-tag">${escapeHtml(project.shortTitle)}</span>
          </div>

          <div class="problem-grid">
            <div>
              <p class="problem-kicker">${escapeHtml(project.problem.kicker)}</p>
              <p style="margin:0;color:var(--silver);line-height:1.7;">${escapeHtml(project.problem.description)}</p>
            </div>
            <blockquote class="problem-quote">
              ${escapeHtml(project.problem.quote)}
            </blockquote>
          </div>
        </div>
      </section>

      ${researchSectionHtml}

      <!-- UI DESIGN SHOWCASE -->
      <section class="case-section">
        <div class="container-narrow">
          <div class="case-section-head">
            <div class="case-section-title-wrap">
              <span class="case-section-num">${uiNum}</span>
              <h2 class="case-section-title">UI Design Showcase</h2>
            </div>
            <span class="case-section-tag">${escapeHtml(project.shortTitle)}</span>
          </div>

          ${
            project.mobileShowcase && project.mobileShowcase.length
              ? `
            <div class="mobile-showcase-grid">
              ${project.mobileShowcase
                .map(
                  (screen) => `
                <figure class="mobile-showcase-card" style="margin:0;">
                  <button type="button" class="mobile-phone-btn" data-zoom-src="${screen.image}" data-zoom-caption="${escapeHtml(screen.title)}">
                    <div class="phone-bezel">
                      <img src="${screen.image}" alt="${escapeHtml(screen.title)}" loading="lazy" />
                    </div>
                  </button>
                  <figcaption class="mobile-showcase-cap">
                    <strong>${escapeHtml(screen.title)}</strong>
                    <span>${escapeHtml(screen.caption)}</span>
                  </figcaption>
                </figure>
              `
                )
                .join('')}
            </div>
          `
              : ''
          }

          ${
            project.uiShowcase && project.uiShowcase.length
              ? `
          <div class="artifact-stack">
            ${project.uiShowcase
              .map(
                (screen) => `
              <figure class="artifact-card" style="margin:0;">
                <button type="button" class="artifact-img-btn ${screen.framed ? 'is-framed' : ''}" data-zoom-src="${screen.image}" data-zoom-caption="${escapeHtml(screen.title)}">
                  ${
                    screen.framed
                      ? `<div class="studio-frame-shell"><div class="studio-frame-bar"><span class="studio-frame-dots"><span></span><span></span><span></span></span><span class="studio-frame-tag">${escapeHtml(screen.frameLabel || 'figma://component')}</span></div><div class="studio-frame-crop"><img src="${screen.image}" alt="${escapeHtml(screen.title)}" loading="lazy" /></div></div>`
                      : `<img src="${screen.image}" alt="${escapeHtml(screen.title)}" loading="lazy" />`
                  }
                </button>
                <figcaption class="artifact-caption">
                  <div>
                    <strong>${escapeHtml(screen.title)}</strong><br />
                    <span>${escapeHtml(screen.caption)}</span>
                  </div>
                  <span style="display:inline-flex;align-items:center;gap:5px;font-weight:600;color:var(--mint);">
                    ${ICONS.zoom} Full View
                  </span>
                </figcaption>
              </figure>
            `
              )
              .join('')}
          </div>
          `
              : ''
          }

          ${
            project.hasGlobePlayground
              ? `
            <!-- Native Interactive 3D Globe Boarding Pass Playground (Zero external server needed) -->
            <div class="globe-playground" aria-label="Interactive Eztrip 3D Boarding Pass demo">
              <div class="globe-pg-controls">
                <p class="eyebrow-mono" style="margin-bottom:6px;">INTERACTIVE DEMO · TRY IT LIVE</p>
                <h3 class="globe-pg-title">Live 3D Boarding Pass Sync</h3>
                <p class="globe-pg-desc">Pick a business trip destination and dates below — watch the 3D globe rotate and plot the live flight route in real time.</p>

                <div class="globe-field">
                  <span class="globe-label">Destination (from Hanoi · HAN)</span>
                  <div class="globe-city-pills" id="pg-cities">
                    <button type="button" class="globe-city-btn is-active" data-city="SGN">TP. HCM (SGN)</button>
                    <button type="button" class="globe-city-btn" data-city="DAD">Đà Nẵng (DAD)</button>
                    <button type="button" class="globe-city-btn" data-city="SIN">Singapore (SIN)</button>
                    <button type="button" class="globe-city-btn" data-city="TYO">Tokyo (TYO)</button>
                    <button type="button" class="globe-city-btn" data-city="ICN">Seoul (ICN)</button>
                    <button type="button" class="globe-city-btn" data-city="LHR">London (LHR)</button>
                  </div>
                </div>

                <div class="globe-dates-row">
                  <div class="globe-field">
                    <label class="globe-label" for="pg-depart">Departure Date</label>
                    <input id="pg-depart" type="date" class="globe-input" value="2026-12-25" />
                  </div>
                  <div class="globe-field">
                    <label class="globe-label" for="pg-return">Return Date</label>
                    <input id="pg-return" type="date" class="globe-input" value="2026-12-27" />
                  </div>
                </div>

                <div class="globe-field">
                  <span class="globe-label">Travelers</span>
                  <div class="globe-stepper">
                    <button type="button" id="pg-pax-dec" aria-label="Decrease travelers">−</button>
                    <span id="pg-pax-val">2 travelers</span>
                    <button type="button" id="pg-pax-inc" aria-label="Increase travelers">+</button>
                  </div>
                </div>
              </div>

              <div class="globe-wallet-card">
                <div class="globe-wallet-top">
                  <span class="globe-wallet-pill"><i class="dot"></i> B2E Boarding Pass</span>
                  <span class="globe-wallet-pill">3D Live · Drag to Spin</span>
                </div>
                <div class="globe-canvas-box">
                  <canvas id="eztrip-mini-globe" aria-label="Interactive 3D dotted globe showing flight route from Hanoi"></canvas>
                </div>
                <div class="globe-route-row">
                  <div>
                    <div class="globe-iata">HAN</div>
                    <div class="globe-city-sub">Hà Nội</div>
                  </div>
                  <div class="globe-route-line"><span></span>✈<span></span></div>
                  <div style="text-align:right;">
                    <div class="globe-iata" id="pg-dest-code">SGN</div>
                    <div class="globe-city-sub" id="pg-dest-name">TP. Hồ Chí Minh</div>
                  </div>
                </div>
                <div class="globe-wallet-meta">
                  <div><span>Departure</span><strong id="pg-out-depart">25/12/26</strong></div>
                  <div><span>Return</span><strong id="pg-out-return">27/12/26</strong></div>
                  <div><span>Group</span><strong id="pg-out-pax">2 người</strong></div>
                </div>
              </div>
            </div>
          `
              : ''
          }
        </div>
      </section>

      <!-- SOLUTION & IMPACT -->
      <section class="case-section is-tinted">
        <div class="container-narrow">
          <div class="case-section-head">
            <div class="case-section-title-wrap">
              <span class="case-section-num">${impactNum}</span>
              <h2 class="case-section-title">Solution &amp; Impact</h2>
            </div>
            <span class="case-section-tag">${escapeHtml(project.shortTitle)}</span>
          </div>

          <div class="kpi-grid">
            ${project.impact.metrics
              .map((m, idx) => {
                const accents = [
                  { accent: '#00E5B8', glow: 'rgba(0, 229, 184, 0.24)', tag: '01 · PRIMARY OUTCOME' },
                  { accent: '#FF5A36', glow: 'rgba(255, 90, 54, 0.22)', tag: '02 · KEY METRIC' },
                  { accent: '#6CA8FF', glow: 'rgba(108, 168, 255, 0.22)', tag: '03 · MILESTONE' },
                ];
                const a = accents[idx % accents.length];
                return `
              <div class="kpi-card" style="--kpi-accent:${a.accent};--kpi-glow:${a.glow};">
                <div class="kpi-index">${a.tag}</div>
                <div class="kpi-value">${escapeHtml(m.value)}</div>
                <div class="kpi-label">${escapeHtml(m.label)}</div>
                ${
                  m.compare
                    ? `
                  <div class="kpi-compare">
                    <div class="kpi-bar-row">
                      <div class="kpi-bar-meta"><span>${escapeHtml(m.compare.beforeLabel)}</span><span>${escapeHtml(m.compare.beforeVal)}</span></div>
                      <div class="kpi-bar-track"><div class="kpi-bar-fill is-before" style="width:${m.compare.beforePct}%"></div></div>
                    </div>
                    <div class="kpi-bar-row">
                      <div class="kpi-bar-meta"><span style="color:var(--mint);">${escapeHtml(m.compare.afterLabel)}</span><span style="color:var(--mint);">${escapeHtml(m.compare.afterVal)}</span></div>
                      <div class="kpi-bar-track"><div class="kpi-bar-fill is-after" style="width:${m.compare.afterPct}%"></div></div>
                    </div>
                  </div>
                `
                    : ''
                }
              </div>
            `;
              })
              .join('')}
          </div>

          <div class="impact-story-grid">
            <div class="impact-outcome-box">
              <h3 class="impact-box-kicker">BUSINESS &amp; PRODUCT IMPACT</h3>
              <ul class="impact-check-list">
                ${project.impact.businessImpact
                  .map(
                    (item) => `
                  <li>
                    <span class="impact-check-badge" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    </span>
                    <span>${escapeHtml(item)}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>
            </div>

            <div class="impact-lesson-box">
              <h3 class="impact-box-kicker">DESIGNER REFLECTION</h3>
              ${project.impact.lessonsLearned
                .map((item) => `<blockquote class="impact-lesson-quote">“${escapeHtml(item)}”</blockquote>`)
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- NEXT PROJECT -->
      <section class="next-project-section">
        <div class="container-narrow">
          <a href="#/project/${nextProject.slug}" class="next-project-card">
            <div>
              <div class="next-project-kicker">Next Case Study · ${escapeHtml(nextProject.year)}</div>
              <h2 class="next-project-title">${escapeHtml(nextProject.title)}</h2>
            </div>
            <span class="btn-mint" data-magnetic>
              <span class="morph-content">
                ${morphText('Explore Next')}
                <span class="morph-icon">${ICONS.arrowRight}</span>
              </span>
            </span>
          </a>
        </div>
      </section>

      ${renderFooter()}
    </div>
  `;

  bindCommonActions();
  if (project.research?.architectureModules) initArchRoleFilter();
  if (project.hasGlobePlayground) initEztripGlobePlayground();
  updateScrollEffects();
}

function initArchRoleFilter() {
  const buttons = document.querySelectorAll('#arch-role-filters .arch-role-btn');
  const cards = document.querySelectorAll('#arch-bento-grid .arch-mod-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.role;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      cards.forEach((card) => {
        const roles = (card.dataset.roles || '').split(',');
        const matches = role === 'All' || roles.includes(role);
        card.classList.toggle('is-dimmed', !matches);
        card.classList.toggle('is-highlighted', role !== 'All' && matches);
        card.querySelectorAll('.arch-role-chip').forEach((chip) => {
          chip.classList.toggle('is-active-role', chip.dataset.chipRole === role);
        });
      });
    });
  });
}

// ==================== NATIVE EZTRIP 3D GLOBE BOARDING PASS PLAYGROUND ====================
function initEztripGlobePlayground() {
  const canvas = document.getElementById('eztrip-mini-globe');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const CITIES = {
    HAN: { name: 'Hà Nội', lat: 21.03, lon: 105.85 },
    SGN: { name: 'TP. Hồ Chí Minh', lat: 10.82, lon: 106.63 },
    DAD: { name: 'Đà Nẵng', lat: 16.05, lon: 108.2 },
    SIN: { name: 'Singapore', lat: 1.35, lon: 103.82 },
    TYO: { name: 'Tokyo', lat: 35.68, lon: 139.65 },
    ICN: { name: 'Seoul', lat: 37.57, lon: 126.98 },
    LHR: { name: 'London', lat: 51.51, lon: -0.13 },
  };

  let activeCode = 'SGN';
  let paxCount = 2;
  let rotLon = (106 * Math.PI) / 180;
  let rotLat = (16 * Math.PI) / 180;
  let targetLon = (106 * Math.PI) / 180;
  let targetLat = (16 * Math.PI) / 180;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  // Generate clean Fibonacci sphere dots
  const dots = [];
  const N = 420;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    dots.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
  }

  function toVec(latD, lonD) {
    const la = (latD * Math.PI) / 180;
    const lo = (lonD * Math.PI) / 180;
    return { x: Math.cos(la) * Math.sin(lo), y: Math.sin(la), z: Math.cos(la) * Math.cos(lo) };
  }

  function project(v, cx, cy, R) {
    const cLo = Math.cos(-rotLon), sLo = Math.sin(-rotLon);
    const x1 = v.x * cLo + v.z * sLo;
    const z1 = -v.x * sLo + v.z * cLo;
    const cLa = Math.cos(rotLat), sLa = Math.sin(rotLat);
    const y2 = v.y * cLa - z1 * sLa;
    const z2 = v.y * sLa + z1 * cLa;
    return { x: cx + x1 * R, y: cy - y2 * R, z: z2 };
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resize).observe(canvas);
  }

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    rotLon -= (e.clientX - lastX) * 0.008;
    rotLat = Math.max(-1.1, Math.min(1.1, rotLat + (e.clientY - lastY) * 0.008));
    targetLon = rotLon;
    targetLat = rotLat;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  canvas.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('pointercancel', () => { dragging = false; });

  // Controls binding
  const destCodeEl = document.getElementById('pg-dest-code');
  const destNameEl = document.getElementById('pg-dest-name');
  document.querySelectorAll('#pg-cities .globe-city-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCode = btn.dataset.city;
      document.querySelectorAll('#pg-cities .globe-city-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      const city = CITIES[activeCode];
      if (destCodeEl) destCodeEl.textContent = activeCode;
      if (destNameEl) destNameEl.textContent = city.name;
      // Rotate globe smoothly toward midpoint between HAN and destination
      targetLon = (((CITIES.HAN.lon + city.lon) / 2) * Math.PI) / 180;
      targetLat = (((CITIES.HAN.lat + city.lat) / 2) * Math.PI) / 180;
    });
  });

  function fmtDate(val) {
    if (!val || !val.includes('-')) return val;
    const [y, m, d] = val.split('-');
    return `${d}/${m}/${y.slice(2)}`;
  }

  const depIn = document.getElementById('pg-depart');
  const retIn = document.getElementById('pg-return');
  const depOut = document.getElementById('pg-out-depart');
  const retOut = document.getElementById('pg-out-return');
  if (depIn) depIn.addEventListener('change', () => { if (depOut) depOut.textContent = fmtDate(depIn.value); });
  if (retIn) retIn.addEventListener('change', () => { if (retOut) retOut.textContent = fmtDate(retIn.value); });

  const paxVal = document.getElementById('pg-pax-val');
  const paxOut = document.getElementById('pg-out-pax');
  const syncPax = () => {
    if (paxVal) paxVal.textContent = `${paxCount} traveler${paxCount > 1 ? 's' : ''}`;
    if (paxOut) paxOut.textContent = `${paxCount} người`;
  };
  document.getElementById('pg-pax-dec')?.addEventListener('click', () => { paxCount = Math.max(1, paxCount - 1); syncPax(); });
  document.getElementById('pg-pax-inc')?.addEventListener('click', () => { paxCount = Math.min(12, paxCount + 1); syncPax(); });

  function render() {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.43; // Guaranteed 100% round circle!

    if (!dragging) {
      rotLon += (targetLon - rotLon) * 0.08;
      rotLat += (targetLat - rotLat) * 0.08;
      if (!prefersReducedMotion) targetLon += 0.0022;
    }

    ctx.clearRect(0, 0, w, h);

    // Subtle atmospheric sphere glow
    const grad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.28, R * 0.1, cx, cy, R);
    grad.addColorStop(0, 'rgba(0, 229, 184, 0.24)');
    grad.addColorStop(0.65, 'rgba(20, 59, 110, 0.34)');
    grad.addColorStop(1, 'rgba(2, 6, 14, 0.05)');
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 197, 232, 0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Dotted sphere
    for (const d of dots) {
      const p = project(d, cx, cy, R);
      if (p.z < -0.15) continue;
      const alpha = 0.14 + ((p.z + 0.15) / 1.15) * 0.58;
      ctx.fillStyle = `rgba(210, 235, 255, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.z > 0.3 ? 1.5 : 1.05, 0, Math.PI * 2);
      ctx.fill();
    }

    // Great-circle glowing flight arc from HAN -> Destination
    const vA = toVec(CITIES.HAN.lat, CITIES.HAN.lon);
    const vB = toVec(CITIES[activeCode].lat, CITIES[activeCode].lon);
    const arcPts = [];
    const steps = 32;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const lift = 1 + Math.sin(t * Math.PI) * 0.22;
      const vx = (vA.x * (1 - t) + vB.x * t);
      const vy = (vA.y * (1 - t) + vB.y * t);
      const vz = (vA.z * (1 - t) + vB.z * t);
      const len = Math.hypot(vx, vy, vz) || 1;
      arcPts.push(project({ x: (vx / len) * lift, y: (vy / len) * lift, z: (vz / len) * lift }, cx, cy, R));
    }

    ctx.beginPath();
    arcPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.strokeStyle = '#00E5B8';
    ctx.lineWidth = 2.2;
    ctx.shadowColor = '#00E5B8';
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Airport pins (HAN & Destination)
    [
      { vec: vA, color: '#F5F5F0', label: 'HAN' },
      { vec: vB, color: '#FF5A36', label: activeCode },
    ].forEach(({ vec, color, label }) => {
      const p = project(vec, cx, cy, R);
      if (p.z < -0.1) return;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.font = '700 10px "Space Mono", monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(label, p.x + 7, p.y + 3);
    });

    globeRafId = requestAnimationFrame(render);
  }

  globeRafId = requestAnimationFrame(render);
}

function bindCommonActions() {
  mainEl.querySelectorAll('[data-zoom-src]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.dataset.zoomSrc, el.dataset.zoomCaption);
    });
  });

  // Phation 1:1 Buy -> Confirm 5-phase circle morph on Copy Email
  mainEl.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (btn.dataset.busy === '1') return;
      btn.dataset.busy = '1';
      btn.setAttribute('aria-busy', 'true');

      try {
        await navigator.clipboard.writeText(PROFILE.email);
      } catch {
        // fallback silently
      }

      if (prefersReducedMotion) {
        showToast(`Copied ${PROFILE.email}`);
        btn.dataset.busy = '0';
        btn.removeAttribute('aria-busy');
        return;
      }

      const fullWidth = btn.getBoundingClientRect().width;
      btn.style.width = `${fullWidth}px`;
      void btn.offsetWidth; // flush layout

      // Phase 1 & 2: Label Out (0->120ms) -> Fold Width to 48px Circle (120->620ms) -> Spinner Arc
      btn.classList.add('is-loading');
      setTimeout(() => {
        btn.style.width = '48px';
      }, 120);

      // Phase 4: Green ink shift + Check draw + Heartbeat (at 980ms)
      setTimeout(() => {
        btn.classList.remove('is-loading');
        btn.classList.add('is-done');
        showToast(`Copied ${PROFILE.email}`);
      }, 980);

      // Phase 5: Re-expand to full width + Label rises from y:16 -> 0 (after 950ms hold)
      setTimeout(() => {
        btn.classList.remove('is-done');
        btn.classList.add('is-returning');
        btn.style.width = `${fullWidth}px`;
        setTimeout(() => {
          btn.classList.remove('is-returning');
          btn.style.width = '';
          btn.dataset.busy = '0';
          btn.removeAttribute('aria-busy');
        }, 300);
      }, 1930);
    });
  });

  // Phation 30% Magnetic Pointer Pull on all morph buttons
  if (!prefersReducedMotion) {
    mainEl.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || el.dataset.busy === '1') return;
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.3;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }
}

function updateActiveNav(activeKey) {
  document.querySelectorAll('.site-nav .nav-link').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.nav === activeKey);
  });
}

function handleRoute() {
  const hash = window.location.hash || '#/';

  if (hash.startsWith('#/project/')) {
    const slug = hash.replace('#/project/', '').split('?')[0];
    renderProjectDetail(slug);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (hash === '#work' || hash === '#about' || hash === '#contact') {
    const existingTarget = document.querySelector(hash);
    if (!existingTarget) {
      renderHome();
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      if (hash === '#work') updateActiveNav('work');
      if (hash === '#about') updateActiveNav('about');
      if (hash === '#contact') updateActiveNav('contact');
    }
    return;
  }

  renderHome();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

lightboxEl.querySelectorAll('[data-close-lightbox]').forEach((el) => {
  el.addEventListener('click', closeLightbox);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !lightboxEl.hidden) {
    closeLightbox();
  }
});

window.addEventListener('hashchange', handleRoute);
handleRoute();
initCustomCursor();
runPreloader();

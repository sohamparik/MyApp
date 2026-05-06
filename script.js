/* ══════════════════════════════════════════════════════
   ONE MONTH OF FOREVER — Romantic Anniversary Website
   script.js — Animations, Interactions & Magic
   ══════════════════════════════════════════════════════ */

/* ── Register GSAP plugins ────────────────────────── */
gsap.registerPlugin(ScrollTrigger, TextPlugin);

/* ══════════════════════════════════════
   1. LOADING SCREEN
══════════════════════════════════════ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');

  // Give loading screen a little theatre
  setTimeout(() => {
    gsap.to(loader, {
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut',
      onComplete: () => {
        loader.classList.add('hidden');
        initHeroQuote();  // Start hero quote after load
      }
    });
  }, 1800);
});

/* ══════════════════════════════════════
   2. CUSTOM CURSOR
══════════════════════════════════════ */
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursor-trail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth trail following
(function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  trail.style.left = trailX + 'px';
  trail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
})();

// Scale cursor on hover over interactive elements
document.querySelectorAll('a, button, .timeline-card, .secret-card, .memory-frame').forEach(el => {
  el.addEventListener('mouseenter', () => {
    gsap.to(cursor, { scale: 2.5, duration: 0.3, ease: 'back.out(2)' });
    gsap.to(trail,  { scale: 1.6, opacity: 0.5, duration: 0.3 });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(cursor, { scale: 1, duration: 0.3 });
    gsap.to(trail,  { scale: 1, opacity: 1,   duration: 0.3 });
  });
});

/* ══════════════════════════════════════
   3. AUDIO TOGGLE
══════════════════════════════════════ */
const music  = document.getElementById('bg-music');
const toggle = document.getElementById('music-toggle');
const icon   = document.getElementById('music-icon');
const label  = document.getElementById('music-label');

let playing = false;

toggle.addEventListener('click', () => {
  if (!playing) {
    music.play().catch(() => {
      // Browser blocked autoplay — show hint
      label.textContent = 'Add music.mp3 to /assets/';
      setTimeout(() => { label.textContent = 'Play Music'; }, 3000);
      return;
    });
    icon.textContent  = '♫';
    label.textContent = 'Pause Music';
    playing = true;
  } else {
    music.pause();
    icon.textContent  = '♪';
    label.textContent = 'Play Music';
    playing = false;
  }
});

/* ══════════════════════════════════════
   4. PARTICLES.JS — HERO STARS
══════════════════════════════════════ */
particlesJS('particles-js', {
  particles: {
    number: { value: 120, density: { enable: true, value_area: 900 } },
    color: { value: ['#f9e8f0', '#c9956a', '#f472b6', '#a855f7'] },
    shape: { type: 'circle' },
    opacity: {
      value: 0.6,
      random: true,
      anim: { enable: true, speed: 0.6, opacity_min: 0.1, sync: false }
    },
    size: {
      value: 2.5,
      random: true,
      anim: { enable: true, speed: 2, size_min: 0.3, sync: false }
    },
    line_linked: {
      enable: true,
      distance: 120,
      color: '#c9956a',
      opacity: 0.08,
      width: 1
    },
    move: {
      enable: true,
      speed: 0.5,
      direction: 'none',
      random: true,
      straight: false,
      out_mode: 'out',
      bounce: false
    }
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: { enable: true, mode: 'grab' },
      onclick: { enable: true, mode: 'push' },
      resize: true
    },
    modes: {
      grab: { distance: 140, line_linked: { opacity: 0.4 } },
      push: { particles_nb: 3 }
    }
  },
  retina_detect: true
});

/* ══════════════════════════════════════
   5. HERO — LETTER-BY-LETTER QUOTE
══════════════════════════════════════ */
function initHeroQuote() {
  const quoteEl = document.getElementById('heroQuote');
  const lines = [
    "From the moment our souls met,",
    "every heartbeat started speaking your name."
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let currentLine = document.createElement('span');
  quoteEl.appendChild(currentLine);

  function typeLetter() {
    if (lineIndex >= lines.length) return;

    const line = lines[lineIndex];

    if (charIndex < line.length) {
      currentLine.textContent += line[charIndex];
      charIndex++;
      setTimeout(typeLetter, 55);
    } else {
      lineIndex++;
      if (lineIndex < lines.length) {
        charIndex = 0;
        quoteEl.appendChild(document.createElement('br'));
        currentLine = document.createElement('span');
        quoteEl.appendChild(currentLine);
        setTimeout(typeLetter, 500); // Pause between lines
      }
    }
  }

  // Start with a delay after loader
  setTimeout(typeLetter, 400);
}

/* ══════════════════════════════════════
   6. FLOATING HEARTS — HERO
══════════════════════════════════════ */
function spawnFloatingHeart() {
  const container = document.getElementById('floatingHearts');
  const heart = document.createElement('span');
  heart.className = 'float-heart';
  heart.textContent = ['♥', '♡', '❤', '💕', '💗'][Math.floor(Math.random() * 5)];
  heart.style.left = Math.random() * 100 + '%';
  heart.style.fontSize = (0.7 + Math.random() * 1.2) + 'rem';
  heart.style.animationDuration = (8 + Math.random() * 10) + 's';
  heart.style.animationDelay    = (Math.random() * 4) + 's';
  heart.style.opacity = 0.3 + Math.random() * 0.4;
  container.appendChild(heart);

  // Remove after animation
  setTimeout(() => heart.remove(), 20000);
}

// Initial batch + interval
for (let i = 0; i < 10; i++) {
  setTimeout(spawnFloatingHeart, i * 600);
}
setInterval(spawnFloatingHeart, 2000);

/* ══════════════════════════════════════
   7. SHOOTING STARS
══════════════════════════════════════ */
function spawnShootingStar() {
  const container = document.getElementById('shootingStars');
  const star = document.createElement('div');
  star.className = 'shooting-star';
  star.style.top  = Math.random() * 60 + '%';
  star.style.left = Math.random() * 60 + '%';
  star.style.animationDuration = (0.8 + Math.random() * 1.2) + 's';

  // Random direction via transform
  const angle = 20 + Math.random() * 30; // degrees
  star.style.transform = `rotate(${angle}deg)`;

  container.appendChild(star);
  setTimeout(() => star.remove(), 2500);
}

// Occasional shooting stars
setInterval(() => {
  if (Math.random() < 0.4) spawnShootingStar();
}, 3000);

/* ══════════════════════════════════════
   8. HERO PARALLAX — MOUSE MOVEMENT
══════════════════════════════════════ */
document.getElementById('hero').addEventListener('mousemove', (e) => {
  const rect = document.getElementById('hero').getBoundingClientRect();
  const cx = (e.clientX - rect.left) / rect.width  - 0.5;
  const cy = (e.clientY - rect.top)  / rect.height - 0.5;

  gsap.to('.hero-content', {
    x: cx * 20,
    y: cy * 12,
    duration: 1.2,
    ease: 'power2.out'
  });

  gsap.to('.hero-heart-pulse', {
    x: cx * 35,
    y: cy * 20,
    duration: 1.5,
    ease: 'power2.out'
  });
});

/* ══════════════════════════════════════
   9. AOS INIT
══════════════════════════════════════ */
AOS.init({
  duration: 900,
  easing: 'ease-out-cubic',
  once: false,
  offset: 80,
  delay: 0
});

/* ══════════════════════════════════════
   10. LOVE METER — SCROLL TRIGGER
══════════════════════════════════════ */
let meterAnimated = false;

ScrollTrigger.create({
  trigger: '#love-meter',
  start: 'top 65%',
  onEnter: () => {
    if (meterAnimated) return;
    meterAnimated = true;

    const bar     = document.getElementById('meterBar');
    const percent = document.getElementById('meterPercent');
    let current   = 0;

    const interval = setInterval(() => {
      current++;

      if (current <= 100) {
        bar.style.width     = current + '%';
        percent.textContent = current;
      } else if (current <= 120) {
        // Overshoot — bar glows and text goes to ∞
        percent.textContent = '∞';
        bar.style.boxShadow = `0 0 ${30 + (current - 100) * 2}px rgba(244, 114, 182, 0.9)`;
      } else {
        clearInterval(interval);
      }
    }, 18);
  }
});

/* ══════════════════════════════════════
   11. FLOATING LETTERS — SURPRISES SECTION
══════════════════════════════════════ */
const letters = ['L','O','V','E','∞','♥','Y','O','U'];
const floatContainer = document.getElementById('floatingLetters');

ScrollTrigger.create({
  trigger: '#surprises',
  start: 'top bottom',
  onEnter: () => {
    letters.forEach((letter, i) => {
      setTimeout(() => {
        const el = document.createElement('span');
        el.className = 'float-letter';
        el.textContent = letter;
        el.style.left = (5 + Math.random() * 90) + '%';
        el.style.animationDuration = (15 + Math.random() * 15) + 's';
        el.style.animationDelay    = (Math.random() * 5) + 's';
        el.style.fontSize = (3 + Math.random() * 6) + 'rem';
        floatContainer.appendChild(el);
      }, i * 400);
    });
  },
  once: true
});

/* ══════════════════════════════════════
   12. TIMELINE GSAP ENTRANCE
══════════════════════════════════════ */
gsap.utils.toArray('.timeline-item').forEach((item, i) => {
  const card = item.querySelector('.timeline-card');
  const node = item.querySelector('.timeline-node');

  gsap.fromTo(card,
    { opacity: 0, x: item.classList.contains('reverse') ? -60 : 60, rotateY: item.classList.contains('reverse') ? 8 : -8 },
    {
      opacity: 1, x: 0, rotateY: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    }
  );

  gsap.fromTo(node,
    { scale: 0, opacity: 0 },
    {
      scale: 1, opacity: 1,
      duration: 0.6,
      ease: 'back.out(2)',
      delay: 0.2,
      scrollTrigger: {
        trigger: item,
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    }
  );
});

/* ══════════════════════════════════════
   13. MEMORY FRAME SPARKLES — HOVER
══════════════════════════════════════ */
document.querySelectorAll('.memory-frame').forEach(frame => {
  frame.addEventListener('mousemove', (e) => {
    const rect = frame.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Spawn mini sparkle
    const sparkle = document.createElement('span');
    sparkle.style.cssText = `
      position:absolute;
      left:${x}px; top:${y}px;
      width:6px; height:6px;
      border-radius:50%;
      background: radial-gradient(circle, #f472b6, transparent);
      pointer-events:none;
      z-index:10;
      animation: sparkle-pop 0.6s ease-out forwards;
    `;
    frame.querySelector('.sparkle-trail').appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 700);
  });
});

// Inject sparkle-pop keyframe dynamically
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
@keyframes sparkle-pop {
  0%   { transform: scale(0) translate(0,0); opacity:1; }
  50%  { transform: scale(1.5) translate(${Math.random()*30-15}px, -15px); opacity:0.8; }
  100% { transform: scale(0) translate(${Math.random()*60-30}px, -30px); opacity:0; }
}`;
document.head.appendChild(sparkleStyle);

/* ══════════════════════════════════════
   14. FINALE — ANIMATED LINES
══════════════════════════════════════ */
const finaleLines = [
  "One month engaged…",
  "and already a lifetime of memories in my heart.",
  "If this is just the beginning,",
  "I cannot wait for forever with you."
];

const lineEls = [
  document.getElementById('finaleLine1'),
  document.getElementById('finaleLine2'),
  document.getElementById('finaleLine3'),
  document.getElementById('finaleLine4')
];

// Pre-populate text
lineEls.forEach((el, i) => {
  if (el) el.textContent = finaleLines[i];
});

// Reveal lines with stagger on scroll
ScrollTrigger.create({
  trigger: '#finale',
  start: 'top 60%',
  onEnter: () => {
    lineEls.forEach((el, i) => {
      if (!el) return;
      setTimeout(() => {
        el.classList.add('visible');
      }, i * 600);
    });

    // Spawn finale lanterns
    setTimeout(spawnLanterns, 800);

    // Spawn petals
    setTimeout(spawnPetals, 1200);

    // Show particle heart
    setTimeout(showParticleHeart, 2400);

    // "Forever starts with us" reveal
    setTimeout(() => {
      const forever = document.getElementById('foreverText');
      if (forever) {
        gsap.fromTo(forever,
          { opacity: 0, scale: 0.7, filter: 'blur(20px)' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }
        );
      }
    }, 3800);
  },
  once: true
});

/* ── Lanterns ────────────────────────────────────── */
function spawnLanterns() {
  const container = document.getElementById('lanterns');
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const lantern = document.createElement('div');
      lantern.className = 'lantern';
      lantern.style.left = (5 + Math.random() * 90) + '%';
      lantern.style.animationDuration = (8 + Math.random() * 10) + 's';
      lantern.style.animationDelay    = (Math.random() * 4) + 's';
      lantern.style.width  = (14 + Math.random() * 14) + 'px';
      lantern.style.height = (20 + Math.random() * 14) + 'px';
      container.appendChild(lantern);
    }, i * 300);
  }
}

/* ── Petals ──────────────────────────────────────── */
function spawnPetals() {
  const container = document.getElementById('petalFall');
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const petal = document.createElement('div');
      petal.className = 'petal';
      petal.style.left = (Math.random() * 100) + '%';
      petal.style.animationDuration = (6 + Math.random() * 8) + 's';
      petal.style.animationDelay    = (Math.random() * 5) + 's';
      petal.style.width  = (8 + Math.random() * 8) + 'px';
      petal.style.height = (12 + Math.random() * 8) + 'px';
      petal.style.borderRadius = ['50% 0 50% 0','0 50% 0 50%','50%','40% 60% 50% 30%'][Math.floor(Math.random()*4)];
      container.appendChild(petal);
    }, i * 200);
  }
}

/* ── Particle Heart (CSS-built) ──────────────────── */
function showParticleHeart() {
  const wrap = document.getElementById('particleHeart');
  const heart = document.createElement('div');
  heart.className = 'particle-heart-display';
  heart.textContent = '♥';

  gsap.set(heart, { opacity: 0, scale: 0 });
  wrap.appendChild(heart);

  gsap.to(heart, {
    opacity: 1,
    scale: 1,
    duration: 1,
    ease: 'elastic.out(1, 0.5)'
  });

  // Burst particles around heart
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('span');
    particle.style.cssText = `
      position:absolute;
      width:${3 + Math.random()*6}px;
      height:${3 + Math.random()*6}px;
      border-radius:50%;
      background: hsl(${300 + Math.random()*60}, 80%, 70%);
      top:50%; left:50%;
      pointer-events:none;
    `;
    wrap.appendChild(particle);

    const angle = (i / 30) * Math.PI * 2;
    const radius = 60 + Math.random() * 100;
    const tx = Math.cos(angle) * radius;
    const ty = Math.sin(angle) * radius;

    gsap.fromTo(particle,
      { x: 0, y: 0, opacity: 1, scale: 1 },
      {
        x: tx, y: ty,
        opacity: 0,
        scale: 0,
        duration: 1.2 + Math.random() * 0.8,
        delay: 0.1 + Math.random() * 0.3,
        ease: 'power2.out'
      }
    );
  }
}

/* ══════════════════════════════════════
   15. SECRET CARD HEART BURST ON HOVER
══════════════════════════════════════ */
document.querySelectorAll('.secret-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    for (let i = 0; i < 8; i++) {
      const mini = document.createElement('span');
      mini.textContent = '♥';
      mini.style.cssText = `
        position:absolute;
        font-size:${0.8 + Math.random()*0.8}rem;
        color: rgba(244,114,182,${0.5 + Math.random()*0.5});
        top:50%; left:50%;
        pointer-events:none;
        z-index:20;
        filter: drop-shadow(0 0 4px #f472b6);
      `;
      card.appendChild(mini);

      const angle  = Math.random() * Math.PI * 2;
      const radius = 40 + Math.random() * 60;
      gsap.fromTo(mini,
        { x: 0, y: 0, opacity: 1, scale: 0 },
        {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          opacity: 0,
          scale: 1.5,
          duration: 0.8 + Math.random() * 0.4,
          ease: 'power2.out',
          onComplete: () => mini.remove()
        }
      );
    }
  });
});

/* ══════════════════════════════════════
   16. SMOOTH SECTION BACKGROUND TRANSITIONS
══════════════════════════════════════ */
const bodyColorTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: '#finale',
    start: 'top 80%',
    end: 'top 20%',
    scrub: 1
  }
});

bodyColorTimeline.to('body', {
  backgroundColor: '#120525',
  duration: 1
});

/* ══════════════════════════════════════
   17. HEARTBEAT EFFECT ON SCROLL STOP
══════════════════════════════════════ */
let scrollTimeout;
window.addEventListener('scroll', () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    // Quick heartbeat ripple on heart when user stops scrolling
    gsap.fromTo('.heart-center', {
      scale: 1
    }, {
      scale: 1.25,
      duration: 0.15,
      yoyo: true,
      repeat: 3,
      ease: 'power2.inOut'
    });
  }, 600);
});

/* ══════════════════════════════════════
   18. SECTION TITLE GLOW ON ENTER
══════════════════════════════════════ */
gsap.utils.toArray('.section-title').forEach(title => {
  ScrollTrigger.create({
    trigger: title,
    start: 'top 80%',
    onEnter: () => {
      gsap.fromTo(title,
        { filter: 'brightness(0.5) blur(4px)', opacity: 0, y: 30 },
        { filter: 'brightness(1) blur(0px)', opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      );
    },
    once: true
  });
});

/* ══════════════════════════════════════
   19. CURSOR TRAIL HEARTS ON CLICK
══════════════════════════════════════ */
document.addEventListener('click', (e) => {
  for (let i = 0; i < 5; i++) {
    const h = document.createElement('span');
    h.textContent = '♥';
    h.style.cssText = `
      position:fixed;
      left:${e.clientX}px;
      top:${e.clientY}px;
      font-size:${0.8 + Math.random()*0.8}rem;
      color:rgba(244,114,182,${0.6+Math.random()*0.4});
      pointer-events:none;
      z-index:9997;
      transform:translate(-50%,-50%);
      filter: drop-shadow(0 0 6px #f472b6);
    `;
    document.body.appendChild(h);

    gsap.to(h, {
      y: -60 - Math.random() * 60,
      x: (Math.random() - 0.5) * 80,
      opacity: 0,
      scale: 0.3,
      duration: 1 + Math.random() * 0.5,
      ease: 'power2.out',
      onComplete: () => h.remove()
    });
  }
});

/* ══════════════════════════════════════
   20. TIMELINE NODE — GLOWING HOVER TEXT
══════════════════════════════════════ */
// Already handled via CSS — ensure unlock-hint is shown initially
document.querySelectorAll('.timeline-card').forEach(card => {
  const hint = card.querySelector('.unlock-hint');
  if (hint) {
    // Show hint after a short delay with a blink
    setTimeout(() => {
      gsap.fromTo(hint, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 0.5 });
    }, 500);
  }
});

/* ══════════════════════════════════════
   21. PAGE VISIBILITY — PAUSE MUSIC
══════════════════════════════════════ */
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) {
    music.pause();
  } else if (!document.hidden && playing) {
    music.play().catch(() => {});
  }
});

console.log('%c♥ Made with love — One Month of Forever ♥', 
  'color: #f472b6; font-family: serif; font-size: 14px; padding: 4px;');

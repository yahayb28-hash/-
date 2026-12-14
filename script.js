/* ═══════════════════════════════════════════════════════════
   BIRTHDAY — script.js
   Modular, production-level vanilla JS
═══════════════════════════════════════════════════════════ */

'use strict';

/* --- Global Configuration --- */
const CONFIG = {
  name: 'Mina Bounoua',
  email: 'demo@gmail.com'
};

/* ─────────────────────────────────────────
   MODULE: NAME INJECTOR
───────────────────────────────────────── */
const NameInjector = (() => {
  const init = () => {
    document.title = `Happy Birthday Mina, ${CONFIG.name} ✨`;
    document.querySelectorAll('.nav-logo').forEach(el => {
      el.textContent = `${CONFIG.name} ✦`;
    });
    document.querySelectorAll('.italic-name').forEach(el => {
      el.textContent = CONFIG.name;
    });
    document.querySelectorAll('.letter-salutation').forEach(el => {
      el.textContent = `Dear ${CONFIG.name},`;
    });
    document.querySelectorAll('.finale-footer').forEach(el => {
      el.textContent = `Happy Birthday Mina, ${CONFIG.name}. Here's to every beautiful thing ahead. 🌟`;
    });
  };
  return { init };
})();

/* ─────────────────────────────────────────
   MODULE: LOADER
───────────────────────────────────────── */
const Loader = (() => {
  const init = () => {
    window.addEventListener('load', () => {
      setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.classList.add('fade-out');
        loader.addEventListener('transitionend', () => loader.remove(), { once: true });
      }, 1200);
    });
  };
  return { init };
})();

/* --------------------------------------------------------------------------
   MODULE: CUSTOM CURSOR
   -------------------------------------------------------------------------- */
const Cursor = (() => {
  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursor-trail');

  /** @param {MouseEvent} e */
  const move = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    }
  };

  const animateTrail = () => {
    trailX += (mouseX - trailX) * 0.14;
    trailY += (mouseY - trailY) * 0.14;
    if (trail) {
      trail.style.left = trailX + 'px';
      trail.style.top = trailY + 'px';
    }
    requestAnimationFrame(animateTrail);
  };

  /**
   * @param {number} x
   * @param {number} y
   */
  const spawnSparkle = (x, y) => {
    const s = document.createElement('div');
    s.className = 'floating-heart';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    s.style.position = 'fixed';
    s.style.zIndex = '9990';
    s.textContent = ['✦', '✧', '⋆', '·', 'z'][Math.floor(Math.random() * 5)];
    s.style.color = Math.random() > 0.5 ? '#c9a84c' : '#e8748a';
    s.style.fontSize = (Math.random() * 10 + 10) + 'px';
    document.body.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  };

  const init = () => {
    document.addEventListener('mousemove', move);
    document.addEventListener('click', (e) => {
      spawnSparkle(e.clientX, e.clientY);
    });
    animateTrail();
  };

  return { init };
})();

/* ─────────────────────────────────────────
   MODULE: SCROLL PROGRESS + NAV
───────────────────────────────────────── */
const ScrollUI = (() => {
  const bar = document.getElementById('scroll-progress');
  const nav = document.getElementById('nav');

  const update = () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrolled / total * 100) + '%';
    nav.classList.toggle('scrolled', scrolled > 60);
  };

  const init = () => {
    window.addEventListener('scroll', update, { passive: true });
  };
  return { init };
})();

/* --------------------------------------------------------------------------
   MODULE: HERO PARTICLE SYSTEM
   -------------------------------------------------------------------------- */
const ParticleSystem = (() => {
  const canvas = /** @type {HTMLCanvasElement | null} */ (document.getElementById('particle-canvas'));
  const ctx = canvas ? canvas.getContext('2d') : null;
  let W = 0, H = 0;
  /** @type {Particle[]} */
  let particles = [];

  const COLORS = [
    'rgba(201,168,76,',
    'rgba(232,116,138,',
    'rgba(240,208,128,',
    'rgba(255,170,185,'
  ];

  class Particle {
    constructor() {
      this.x = 0;
      this.y = 0;
      this.r = 0;
      this.vx = 0;
      this.vy = 0;
      this.life = 1;
      this.decay = 0.005;
      this.col = COLORS[0];
      this.reset(true);
    }

    /** @param {boolean} [initial=false] */
    reset(initial = false) {
      this.x = Math.random() * W;
      this.y = initial ? Math.random() * H : H + 10;
      this.r = Math.random() * 2 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = -(Math.random() * 0.6 + 0.2);
      this.life = 1;
      this.decay = Math.random() * 0.003 + 0.001;
      this.col = COLORS[Math.floor(Math.random() * COLORS.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life -= this.decay;
      if (this.life <= 0 || this.y < -10) this.reset();
    }

    draw() {
      if (!ctx) return;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.col + this.life + ')';
      ctx.fill();
    }
  }

  const resize = () => {
    if (!canvas) return;
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  };

  const loop = () => {
    if (ctx) {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
    }
    requestAnimationFrame(loop);
  };

  const init = () => {
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < 90; i++) particles.push(new Particle());
    loop();
  };

  return { init };
})();

/* ─────────────────────────────────────────
   MODULE: HERO MOUSE GLOW FOLLOW
───────────────────────────────────────── */
const GlowFollow = (() => {
  const glow = document.getElementById('glow-follow');
  const init = () => {
    document.getElementById('hero').addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  };
  return { init };
})();

/* ─────────────────────────────────────────
   MODULE: TIME GREETING
───────────────────────────────────────── */
const TimeGreeting = (() => {
  const init = () => {
    const h = new Date().getHours();
    const el = document.getElementById('time-greeting');
    if (h < 12) el.textContent = '🌸 A Beautiful Morning to Celebrate the Most Beautiful Soul';
    else if (h < 17) el.textContent = '✨ The Stars Aligned the Day You Were Born';
    else el.textContent = '🌙 Tonight, the world celebrates you, my sister Jamila.';
  };
  return { init };
})();

/* ─────────────────────────────────────────
   MODULE: CONFETTI
───────────────────────────────────────── */
const Confetti = (() => {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, pieces = [], raf, active = false;

  const COLORS_C = ['#c9a84c', '#f0d080', '#e8748a', '#ffb3c1', '#ffffff', '#ff8c69'];

  class Piece {
    constructor() {
      this.x = Math.random() * W;
      this.y = Math.random() * H - H;
      this.w = Math.random() * 10 + 6;
      this.h = Math.random() * 6 + 3;
      this.color = COLORS_C[Math.floor(Math.random() * COLORS_C.length)];
      this.vx = (Math.random() - 0.5) * 3;
      this.vy = Math.random() * 4 + 2;
      this.angle = Math.random() * Math.PI * 2;
      this.va = (Math.random() - 0.5) * 0.2;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.angle += this.va;
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
      ctx.restore();
    }
  }

  const resize = () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  };

  const loop = () => {
    if (!active) return;
    ctx.clearRect(0, 0, W, H);
    pieces.forEach(p => { p.update(); p.draw(); });
    pieces = pieces.filter(p => p.y < H + 20);
    if (pieces.length > 0) raf = requestAnimationFrame(loop);
    else { ctx.clearRect(0, 0, W, H); active = false; }
  };

  const burst = (count = 200) => {
    resize();
    active = true;
    for (let i = 0; i < count; i++) pieces.push(new Piece());
    cancelAnimationFrame(raf);
    loop();
  };

  const init = () => { resize(); window.addEventListener('resize', resize); };
  return { init, burst };
})();

/* ─────────────────────────────────────────
   MODULE: SURPRISE FLOW (CTA button)
───────────────────────────────────────── */
const SurpriseFlow = (() => {
  const overlay = document.getElementById('transition-overlay');

  const init = () => {
    document.getElementById('open-surprise-btn').addEventListener('click', () => {
      // Show overlay
      overlay.classList.add('active');
      Confetti.burst(280);

      // Animate cake section entrance after delay
      setTimeout(() => {
        overlay.classList.remove('active');
        overlay.classList.add('exit');
        // Scroll to cake
        document.getElementById('cake-section').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => overlay.classList.remove('exit'), 800);
      }, 2800);
    });
  };
  return { init };
})();

/* --------------------------------------------------------------------------
   MODULE: BIRTHDAY CAKE - CANDLE BLOWING
   -------------------------------------------------------------------------- */
const CakeModule = (() => {
  const candles = Array.from(document.querySelectorAll('.candle'));
  const blowBtn = document.getElementById('blow-btn');
  const micBtn = document.getElementById('mic-btn');
  const blowCtrl = document.getElementById('blow-controls');
  const wishMessage = document.getElementById('wish-message');
  const wishText = document.getElementById('wish-text');
  let blownCount = 0;
  let allBlown = false;

  const WISH = "May this year bring you everything your heart has been quietly hoping for.";

  /** @param {number} index */
  const blowCandle = (index) => {
    if (allBlown) return;
    const c = candles[index];
    if (!c || c.classList.contains('blown')) return;
    c.classList.add('blown');
    const smoke = c.querySelector('.candle-smoke');
    if (smoke) smoke.classList.remove('hidden');
    blownCount++;
    if (blownCount >= candles.length) celebrateAllBlown();
  };

  const blowAll = () => {
    if (allBlown) return;
    candles.forEach((_, i) => {
      setTimeout(() => blowCandle(i), i * 220);
    });
  };

  const celebrateAllBlown = () => {
    if (allBlown) return;
    allBlown = true;
    if (blowCtrl) {
      blowCtrl.style.opacity = '0';
      blowCtrl.style.pointerEvents = 'none';
    }

    // Send email via FormSubmit if configured
    if (typeof FORMSUBMIT_EMAIL !== 'undefined' && FORMSUBMIT_EMAIL) {
      fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          message: 'She blew the candles!'
        })
      })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error(error));
    }

    setTimeout(() => {
      if (wishMessage) wishMessage.classList.remove('hidden');
      typewriterEffect(wishText, WISH, 28);
      if (typeof FireworksModule !== 'undefined' && FireworksModule.start) {
        FireworksModule.start();
      }
    }, 600);
  };

  /**
   * @param {HTMLElement | null} el
   * @param {string} text
   * @param {number} [delay=30]
   */
  const typewriterEffect = (el, text, delay = 30) => {
    if (!el) return;
    el.textContent = '';
    let i = 0;
    const tick = () => {
      if (i < text.length) {
        el.textContent += text[i++];
        setTimeout(tick, delay);
      }
    };
    tick();
  };

  // Microphone blow detection
  const initMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || /** @type {typeof AudioContext} */ (/** @type {unknown} */ (window.webkitAudioContext));
      const ctx = new AudioCtx();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      let detected = false;

      const checkBlow = () => {
        if (allBlown) return;
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 30 && !detected) {
          detected = true;
          blowAll();
          return;
        }
        requestAnimationFrame(checkBlow);
      };

      checkBlow();
      const hint = document.getElementById('mic-hint');
      if (hint) hint.textContent = 'Microphone active - blow now!';
    } catch {
      const hint = document.getElementById('mic-hint');
      if (hint) hint.textContent = 'Microphone unavailable. Use the button!';
    }
  };

  const init = () => {
    if (blowBtn) blowBtn.addEventListener('click', blowAll);
    if (micBtn) micBtn.addEventListener('click', initMic);
  };

  return { init };
})();

/* ─────────────────────────────────────────
   MODULE: FIREWORKS
───────────────────────────────────────── */
const FireworksModule = (() => {
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], raf, running = false;

  const COLORS_F = ['#c9a84c', '#f0d080', '#e8748a', '#ffb3c1', '#ff6eb4', '#fff4a1'];

    class FWParticle {
    /**
     * @param {number} x
     * @param {number} y
     */
    constructor(x, y) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      this.x = x; this.y = y;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.life = 1;
      this.decay = Math.random() * 0.02 + 0.015;
      this.r = Math.random() * 3 + 1;
      this.color = COLORS_F[Math.floor(Math.random() * COLORS_F.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.08;
      this.vx *= 0.98;
      this.life -= this.decay;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + Math.floor(this.life * 255).toString(16).padStart(2, '0');
      ctx.fill();
    }
  }

  const spawnBurst = () => {
    const x = Math.random() * W * 0.8 + W * 0.1;
    const y = Math.random() * H * 0.5 + H * 0.05;
    for (let i = 0; i < 80; i++) particles.push(new FWParticle(x, y));
  };

  const resize = () => {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  };

  let burstInterval;
  const loop = () => {
    if (!running) return;
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    particles = particles.filter(p => p.life > 0);
    raf = requestAnimationFrame(loop);
  };

  const start = () => {
    resize();
    running = true;
    loop();
    spawnBurst();
    burstInterval = setInterval(spawnBurst, 600);
    setTimeout(() => {
      clearInterval(burstInterval);
      running = false;
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, W, H);
    }, 6000);
  };

  const init = () => { resize(); window.addEventListener('resize', resize); };
  return { init, start };
})();
/* --------------------------------------------------------------------------
   MODULE: FINALE FIREWORKS (multi-burst finale + birthday message)
   -------------------------------------------------------------------------- */
const FinaleFireworks = (() => {
  const canvas = /** @type {HTMLCanvasElement | null} */ (document.getElementById('finale-canvas'));
  const ctx = canvas ? canvas.getContext('2d') : null;
  let W = 0;
  let H = 0;
  /** @type {FFParticle[]} */
  let particles = [];
  let running = false;
  let messageAlpha = 0;
  /** @type {ReturnType<typeof setInterval> | null} */
  let burstTimer = null;

  const FINALE_MESSAGE = 'Happy Birthday Mina, my sister Mina! May you be well every year.';
  const COLORS_FF = ['#c9a84c', '#f0d080', '#e8748a', '#ffaab9', '#ff5e7e', '#ffffff'];

  class FFParticle {
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} [power=7]
     */
    constructor(x, y, power = 7) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * power + 2;
      this.x = x;
      this.y = y;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 1.2;
      this.life = 1;
      this.decay = Math.random() * 0.014 + 0.009;
      this.r = Math.random() * 4 + 1.5;
      this.color = COLORS_FF[Math.floor(Math.random() * COLORS_FF.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.075;
      this.vx *= 0.985;
      this.life -= this.decay;
    }

    draw() {
      if (!ctx) return;
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.life);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
      ctx.restore();
    }
  }

  const drawFinaleMessage = () => {
    if (!ctx || !W || !H) return;
    if (messageAlpha < 1) {
      messageAlpha = Math.min(1, messageAlpha + 0.02);
    }
    ctx.save();
    ctx.globalAlpha = messageAlpha;
    const fontSize = Math.max(18, Math.min(36, Math.floor(W * 0.032)));
    ctx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(240, 208, 128, 0.75)';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#fff5dc';

    const maxWidth = W * 0.86;
    const words = FINALE_MESSAGE.split(' ');
    /** @type {string[]} */
    const lines = [];
    let currentLine = '';

    for (let i = 0; i < words.length; i++) {
      const testLine = currentLine ? `${currentLine} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = words[i];
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }

    const lineHeight = fontSize * 1.35;
    const startY = H * 0.5 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, W / 2, startY + idx * lineHeight);
    });
    ctx.restore();
  };

  const resize = () => {
    if (!canvas) return;
    W = canvas.width = canvas.offsetWidth || window.innerWidth;
    H = canvas.height = canvas.offsetHeight || window.innerHeight;
  };

  /**
   * @param {number} [count=95]
   * @param {number} [power=7.5]
   */
  const spawnBurst = (count = 95, power = 7.5) => {
    if (!W || !H) resize();
    const x = Math.random() * W * 0.76 + W * 0.12;
    const y = Math.random() * H * 0.52 + H * 0.08;
    for (let i = 0; i < count; i++) {
      particles.push(new FFParticle(x, y, power));
    }
  };

  const launchFinaleSalvo = () => {
    spawnBurst(110, 8.5);
    setTimeout(() => spawnBurst(95, 7.5), 220);
    setTimeout(() => spawnBurst(120, 9), 460);
    if (typeof Confetti !== 'undefined' && typeof Confetti.burst === 'function') {
      Confetti.burst(140);
    }
  };

  const stop = () => {
    running = false;
    if (burstTimer !== null) {
      clearInterval(burstTimer);
      burstTimer = null;
    }
  };

  const loop = () => {
    if (!running) return;
    if (!ctx) return;
    ctx.fillStyle = 'rgba(10, 6, 8, 0.2)';
    ctx.fillRect(0, 0, W, H);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      p.draw();
      if (p.life <= 0) {
        particles.splice(i, 1);
      }
    }

    drawFinaleMessage();
    requestAnimationFrame(loop);
  };

  const start = () => {
    if (running) return;
    resize();
    running = true;
    loop();
    launchFinaleSalvo();
    if (burstTimer === null) {
      burstTimer = setInterval(() => {
        spawnBurst(85, 7.5);
      }, 1100);
    }
  };

  const init = () => {
    resize();
    window.addEventListener('resize', resize);
    const target = document.getElementById('finale');
    if (!target) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          start();
        }
      });
    }, { threshold: 0.15 });
    obs.observe(target);
  };

  return { init, launchFinaleSalvo, stop };
})();


/* --------------------------------------------------------------------------
   MODULE: SCROLL REVEAL (Intersection Observer)
   -------------------------------------------------------------------------- */
const ScrollReveal = (() => {
  const init = () => {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Staggered delay for grid children
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px' });

    items.forEach((el, i) => {
      /** @type {HTMLElement} */ (el).dataset.delay = String((i % 4) * 100);
      observer.observe(el);
    });
  };

  return { init };
})();
/* --------------------------------------------------------------------------
   MODULE: ENVELOPE / LETTER
   -------------------------------------------------------------------------- */
const LetterModule = (() => {
  const envelope = document.getElementById('envelope');
  const prompt = document.getElementById('open-prompt');
  const paper = document.getElementById('letter-paper');
  const dateEl = document.getElementById('letter-date');
  let opened = false;

  const LETTER_P1 = "On this day, the universe quietly arranged something extraordinary.";
  const LETTER_P2 = "I hope today feels like the warmth of sunlight after a long winter.";
  const LETTER_P3 = "You are more wonderful than you realise. More loved than...";

  /**
   * @param {HTMLElement | null} el
   * @param {string} text
   * @param {number} [delay=22]
   * @param {() => void} [onDone]
   */
  const typeIn = (el, text, delay = 22, onDone) => {
    if (!el) return;
    el.textContent = '';
    let i = 0;
    const tick = () => {
      if (i < text.length) {
        el.textContent += text[i++];
        setTimeout(tick, delay);
      } else if (onDone) {
        onDone();
      }
    };
    tick();
  };

  const spawnHearts = () => {
    const container = document.getElementById('letter-hearts');
    if (!container) return;
    ['💖', '✨', '🌸', '💛', '★'].forEach((emoji) => {
      const span = document.createElement('span');
      span.style.cssText = 'display:inline-block;font-size:1.4rem;opacity:0;';
      span.textContent = emoji;
      container.appendChild(span);
    });
  };

  const openLetter = () => {
    if (opened) return;
    opened = true;
    if (envelope) envelope.classList.add('opened');
    if (prompt) prompt.textContent = 'Opening...';

    // send email via FormSubmit
    if (typeof FORMSUBMIT_EMAIL !== 'undefined' && FORMSUBMIT_EMAIL) {
      fetch('https://formsubmit.co/ajax/' + FORMSUBMIT_EMAIL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          message: 'She opened the love letter!'
        })
      })
        .then((response) => response.json())
        .then((data) => console.log(data))
        .catch((error) => console.error(error));
    }

    // set date
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }

    setTimeout(() => {
      if (envelope) {
        envelope.style.opacity = '0';
        envelope.style.transform = 'scale(0.85) translateY(-20px)';
        envelope.style.transition = 'all 0.5s ease';
      }
    }, 500);

    setTimeout(() => {
      if (envelope) envelope.style.display = 'none';
      if (paper) paper.classList.remove('hidden');
      typeIn(document.getElementById('letter-p1'), LETTER_P1, 18, () => {
        typeIn(document.getElementById('letter-p2'), LETTER_P2, 16, () => {
          typeIn(document.getElementById('letter-p3'), LETTER_P3, 14, spawnHearts);
        });
      });
    }, 900);
  };

  const init = () => {
    if (envelope) envelope.addEventListener('click', openLetter);
  };

  return { init };
})();

/* ─────────────────────────────────────────
   MODULE: WISHES GENERATOR
───────────────────────────────────────── */
const WishesGenerator = (() => {
  const WISHES = [
    "ليت كل صباح يحمل لك شيئاً صغيراً وجميلاً تتطلع إليه. ✨",
    "لتكن سنتك مليئة بضحكاتٍ يتردد صداها طويلاً بعد انقضاء لحظاتها. 💛",
    "لتُفتح لك أبوابٌ لم يخطر ببالك يوماً أن تطرقها. 🌟",
    "ليتك تجد دائمًا طريق العودة إلى ذاتك، مهما أبعدتك الحياة. 🌙",
    "ليتَ الحبَّ الذي تمنحُيه بسخاءٍ يعود  إليكَ مجدداً، و تضاعفَ أضعافاً. 🌸",
    "ليت أحلامك تكفّ عن الهمس، وتبدأ بالمناداة باسمك بصوتٍ عالٍ. 💫",
    "ليكن هذا العام هو العام الذي يتحقق فيه أخيرًا كل ما كنت تأمله في صمت. 🌺",
    "ليتك تحاط بأشخاص يدركون تماماً مدى ندرتك وقيمتك الثمينة. ✦",
    "ليكن كل غروب شمس تذكيراً لك بأن النهايات الجميلة تسبق دائماً بداياتٍ رائعة. 🌅",
    "لتجدك المغامرة في الوقت الذي لا تتوقعه فيه، ولتغمرك بفرحٍ لا حدود له.. 🎊",
    "ياليت مرضك يشفى وترجع صحتك وعافيتك 🌷",
    "ليت يكون نهارك افضل واجمل بدون ضغط عليك او قلق او غضب ⭐",
  ];

  let last = -1;
  const display = document.getElementById('wish-quote');
  const btn = document.getElementById('wish-spin-btn');

  const spin = () => {
    display.classList.add('fading');
    setTimeout(() => {
      let idx;
      do { idx = Math.floor(Math.random() * WISHES.length); } while (idx === last);
      last = idx;
      display.textContent = WISHES[idx];
      display.classList.remove('fading');

      // Send email via FormSubmit
      fetch("https://formsubmit.co/ajax/" + FORMSUBMIT_EMAIL + "", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          message: "✦ She spun a wish! ✦",
          wish: WISHES[idx]
        })
      })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.log(error));
    }, 350);
  };

  const init = () => {
    btn.addEventListener('click', spin);
    // Set initial
    last = Math.floor(Math.random() * WISHES.length);
    display.textContent = WISHES[last];
  };
  return { init };
})();

/* ─────────────────────────────────────────
   MODULE: FINALE DECORATIONS
───────────────────────────────────────── */
const FinaleDecorations = (() => {
  const init = () => {
    // Lanterns
    const lanterns = document.getElementById('lanterns');
    ['🏮', '✨', '🏮', '💫', '🏮'].forEach(e => {
      const span = document.createElement('span');
      span.textContent = e;
      lanterns.appendChild(span);
    });

    // Balloons
    const balloons = document.getElementById('balloons');
    ['🎈', '🎀', '🎈', '🎊', '🎈'].forEach(e => {
      const span = document.createElement('span');
      span.textContent = e;
      balloons.appendChild(span);
    });
  };
  return { init };
})();

/* --------------------------------------------------------------------------
   MODULE: MUSIC (Web Audio API - ambient tone)
   -------------------------------------------------------------------------- */
const MusicModule = (() => {
  /** @type {AudioContext | null} */
  let ctx = null;
  let active = false;
  /** @type {AudioNode[]} */
  const nodes = [];

  const NOTES = [261.63, 329.63, 392.00, 523.25, 659.25];
  let noteIdx = 0;

  /**
   * @param {number} freq
   * @param {number} time
   */
  const createTone = (freq, time) => {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 1200;

    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.04, time + 0.3);
    gain.gain.linearRampToValueAtTime(0, time + 2.5);

    filt.connect(gain);
    gain.connect(ctx.destination);
    osc.connect(filt);
    osc.start(time);
    osc.stop(time + 3);
    nodes.push(osc);
  };

  /** @type {ReturnType<typeof setInterval> | undefined} */
  let seqInterval;

  const startSequence = () => {
    const play = () => {
      if (!active || !ctx) return;
      const now = ctx.currentTime;
      createTone(NOTES[noteIdx % NOTES.length], now);
      createTone(NOTES[(noteIdx + 2) % NOTES.length], now + 0.5);
      noteIdx++;
    };
    play();
    seqInterval = setInterval(play, 2200);
  };

  const toggle = () => {
    const btn = document.getElementById('music-btn');
    if (!active) {
      if (!ctx) {
        const AudioCtx = window.AudioContext || /** @type {typeof AudioContext} */ (/** @type {unknown} */ (window.webkitAudioContext));
        ctx = new AudioCtx();
      }
      active = true;
      if (btn) {
        const label = btn.querySelector('.music-label');
        const icon = btn.querySelector('.music-icon');
        if (label) label.textContent = 'Sound On';
        if (icon) icon.textContent = '♪';
      }
      startSequence();
    } else {
      active = false;
      clearInterval(seqInterval);
      if (btn) {
        const label = btn.querySelector('.music-label');
        const icon = btn.querySelector('.music-icon');
        if (label) label.textContent = 'Sound Off';
        if (icon) icon.textContent = '🔇';
      }
    }
  };

  const init = () => {
    const btn = document.getElementById('music-btn');
    if (btn) btn.addEventListener('click', toggle);
  };

  return { init };
})();

/* --------------------------------------------------------------------------
   MODULE: EASTER EGG (Konami Code)
   -------------------------------------------------------------------------- */
const EasterEgg = (() => {
  const sequence = [
    'ArrowUp', 'ArrowUp',
    'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight',
    'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  let pos = 0;

  const burst = () => {
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.style.cssText = 'position:fixed;left:' + (Math.random() * 90 + 5) + '%;top:-20px;z-index:9999;pointer-events:none;font-size:1.5rem;';
        el.textContent = ['🎉', '✨', '💖', '🎂', '🌸'][Math.floor(Math.random() * 5)];
        document.body.appendChild(el);
        el.addEventListener('animationend', () => el.remove());
      }, i * 150);
    }
    if (typeof Confetti !== 'undefined' && Confetti.burst) {
      Confetti.burst(120);
    }
  };

  const init = () => {
    document.addEventListener('keydown', (e) => {
      if (e.key === sequence[pos]) {
        pos++;
        if (pos === sequence.length) {
          burst();
          pos = 0;
        }
      } else {
        pos = 0;
      }
    });
  };

  return { init };
})();

/* --------------------------------------------------------------------------
   MODULE: FLOATING HEARTS ON CAKE HOVER
   -------------------------------------------------------------------------- */
const FloatingHearts = (() => {
  /**
   * @param {number} x
   * @param {number} y
   */
  const spawn = (x, y) => {
    const h = document.createElement('div');
    h.className = 'floating-heart';
    h.style.left = x + 'px';
    h.style.top = y + 'px';
    h.style.position = 'fixed';
    h.style.pointerEvents = 'none';
    h.style.zIndex = '999';
    h.textContent = ['💛', '🌸', '✨', '💫'][Math.floor(Math.random() * 4)];
    document.body.appendChild(h);
    h.addEventListener('animationend', () => h.remove());
  };

  const init = () => {
    let last = 0;
    const cakeWrapper = document.getElementById('cake-wrapper');
    if (!cakeWrapper) return;
    cakeWrapper.addEventListener('mousemove', /** @param {MouseEvent} e */ (e) => {
      const now = Date.now();
      if (now - last > 300) {
        last = now;
        spawn(e.clientX, e.clientY);
      }
    });
  };

  return { init };
})();

/* ─────────────────────────────────────────
   INIT ALL MODULES
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  NameInjector.init();
  Loader.init();
  Cursor.init();
  ScrollUI.init();
  ParticleSystem.init();
  GlowFollow.init();
  TimeGreeting.init();
  Confetti.init();
  SurpriseFlow.init();
  CakeModule.init();
  FireworksModule.init();
  ScrollReveal.init();
  LetterModule.init();
  WishesGenerator.init();
  FinaleDecorations.init();
  FinaleFireworks.init();
  MusicModule.init();
  EasterEgg.init();
  FloatingHearts.init();
});
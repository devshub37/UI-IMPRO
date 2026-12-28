// Ambient drifting obsidian dust/starfield canvas + scroll-velocity chromatic aberration
// Respects prefers-reduced-motion cleanly and pauses animation when reduced motion is active.

export function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(115, Math.max(46, Math.round((width * height) / 14500)));
    particles = Array.from({ length: targetCount }, (_, i) => ({
      x: ((i * 197.3) % 100) / 100 * width,
      y: ((i * 311.7) % 100) / 100 * height,
      r: (i % 7 === 0 ? 1.55 : i % 3 === 0 ? 1.05 : 0.72),
      vy: 0.04 + (i % 9) * 0.015,
      vx: ((i % 5) - 2) * 0.02,
      alpha: 0.08 + ((i * 29) % 24) / 100,
    }));
    drawFrame(0);
  }

  let scrollOffset = 0;
  let lastScrollY = window.scrollY;
  let chromaAmount = 0;
  let decayRaf = null;

  function applyChroma() {
    const els = document.querySelectorAll('.chroma-text');
    const px = chromaAmount.toFixed(2) + 'px';
    els.forEach((el) => {
      el.style.setProperty('--chroma-x', chromaAmount > 0.08 ? px : '0px');
    });
  }

  function decayChroma() {
    chromaAmount *= 0.84;
    if (chromaAmount < 0.06) {
      chromaAmount = 0;
      applyChroma();
      decayRaf = null;
      return;
    }
    applyChroma();
    decayRaf = requestAnimationFrame(decayChroma);
  }

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;
      scrollOffset += dy * 0.14;
      if (!reducedQuery.matches && Math.abs(dy) > 3) {
        chromaAmount = Math.min(2.6, chromaAmount + Math.abs(dy) * 0.045);
        if (!decayRaf) decayRaf = requestAnimationFrame(decayChroma);
      }
    },
    { passive: true }
  );

  function drawFrame(step) {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      if (step) {
        p.x += p.vx;
        p.y -= p.vy;
      }
      if (p.x < -8) p.x = width + 8;
      if (p.x > width + 8) p.x = -8;
      const drawY = ((p.y - scrollOffset) % (height + 16) + (height + 16)) % (height + 16) - 8;
      ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, drawY, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (reducedQuery.matches) {
      rafId = null;
      return;
    }
    drawFrame(1);
    rafId = requestAnimationFrame(loop);
  }

  resize();
  if (!reducedQuery.matches) loop();

  window.addEventListener('resize', resize, { passive: true });
  reducedQuery.addEventListener('change', () => {
    if (reducedQuery.matches) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      chromaAmount = 0;
      applyChroma();
      drawFrame(0);
    } else if (!rafId) {
      loop();
    }
  });
}

/* ==========================================================================
   KONSEPT A — 3D INTERACTIVE PARTICLE & CODE-CONSTELLATION ENGINE
   - Samples "MHY" into 3D particle targets + orbiting geodesic ring & code glyphs
   - Mouse/touch elastic repulsion + luminous proximity filaments
   - Scroll-driven dispersion (hero formation -> ambient deep-space parallax)
   - Mobile-adaptive budget & prefers-reduced-motion static frame
   ========================================================================== */
(function () {
  'use strict';

  const canvas = document.getElementById('stage-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GLYPHS = ['{}', '</>', 'C#', 'Py', 'SQL', '01', '[]', '=>'];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let isMobile = false;
  let particles = [];
  let rafId = 0;
  let time = 0;

  const pointer = { x: -9999, y: -9999, active: false, vx: 0, vy: 0 };
  const scrollState = { y: 0, progress: 0, disperse: 0, targetDisperse: 0 };

  function sampleMonogramPoints(count, spreadX, spreadY) {
    const off = document.createElement('canvas');
    const ow = 360;
    const oh = 140;
    off.width = ow;
    off.height = oh;
    const octx = off.getContext('2d');
    octx.clearRect(0, 0, ow, oh);
    octx.fillStyle = '#ffffff';
    octx.font = '800 104px "Bricolage Grotesque", system-ui, sans-serif';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText('MHY', ow / 2, oh / 2 + 4);

    const img = octx.getImageData(0, 0, ow, oh).data;
    const candidates = [];
    const step = isMobile ? 6 : 4;
    for (let y = 0; y < oh; y += step) {
      for (let x = 0; x < ow; x += step) {
        if (img[(y * ow + x) * 4 + 3] > 140) {
          candidates.push({
            x: ((x / ow) - 0.5) * spreadX,
            y: ((y / oh) - 0.5) * spreadY,
            z: (Math.random() - 0.5) * 44
          });
        }
      }
    }

    // Shuffle deterministically-ish and pick count points
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = candidates[i];
      candidates[i] = candidates[j];
      candidates[j] = tmp;
    }
    return candidates.slice(0, count);
  }

  function buildScene() {
    width = window.innerWidth;
    height = window.innerHeight;
    isMobile = width < 768;
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const coreCount = isMobile ? 42 : 140;
    const ringCount = isMobile ? 42 : 108;
    const spreadX = isMobile ? Math.min(width * 0.56, 200) : Math.min(width * 0.34, 380);
    const spreadY = spreadX * 0.39;
    const corePts = sampleMonogramPoints(coreCount, spreadX, spreadY);

    particles = [];

    // 1. Core "MHY" particle formation
    for (let i = 0; i < corePts.length; i++) {
      const pt = corePts[i];
      const angle = Math.random() * Math.PI * 2;
      const elev = (Math.random() - 0.5) * Math.PI;
      const burstR = (isMobile ? 220 : 460) + Math.random() * 280;
      particles.push({
        kind: 'core',
        hx: pt.x,
        hy: pt.y,
        hz: pt.z,
        dx: Math.cos(angle) * Math.cos(elev) * burstR,
        dy: Math.sin(elev) * burstR * 0.85,
        dz: Math.sin(angle) * Math.cos(elev) * burstR,
        x: pt.x,
        y: pt.y,
        z: pt.z,
        vx: 0,
        vy: 0,
        vz: 0,
        size: isMobile ? 1.9 + Math.random() * 1.4 : 2.0 + Math.random() * 1.7,
        hue: i % 3 === 0 ? 'cyan' : 'volt',
        phase: Math.random() * Math.PI * 2,
        glyph: null
      });
    }

    // 2. Orbiting 3D torus/constellation & floating code glyphs
    const majorR = isMobile ? Math.min(width * 0.44, 175) : Math.min(width * 0.28, 330);
    const minorR = isMobile ? 55 : 115;
    for (let i = 0; i < ringCount; i++) {
      const u = (i / ringCount) * Math.PI * 2 + Math.random() * 0.4;
      const v = Math.random() * Math.PI * 2;
      const r = majorR + Math.cos(v) * minorR;
      const hx = Math.cos(u) * r;
      const hy = Math.sin(u) * r * 0.62 + Math.sin(v) * (minorR * 0.65);
      const hz = Math.sin(v) * minorR - 40;

      const hasGlyph = i % (isMobile ? 7 : 6) === 0;
      particles.push({
        kind: 'ring',
        hx,
        hy,
        hz,
        dx: hx * 1.85 + (Math.random() - 0.5) * 260,
        dy: hy * 2.1 + (Math.random() - 0.5) * 320,
        dz: hz * 1.6 + (Math.random() - 0.5) * 220,
        x: hx,
        y: hy,
        z: hz,
        vx: 0,
        vy: 0,
        vz: 0,
        size: hasGlyph ? 2.4 : (1.2 + Math.random() * 1.5),
        hue: i % 2 === 0 ? 'cyan' : 'volt',
        phase: Math.random() * Math.PI * 2,
        glyph: hasGlyph ? GLYPHS[i % GLYPHS.length] : null
      });
    }
  }

  function updateScroll() {
    const y = window.scrollY || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollState.y = y;
    scrollState.progress = Math.min(1, Math.max(0, y / maxScroll));
    // Disperse smoothly between 5% and 78% of first viewport height
    scrollState.targetDisperse = Math.min(1, Math.max(0, (y - height * 0.04) / (height * 0.72)));
  }

  function renderFrame() {
    time += reducedMotion ? 0 : 0.0085;
    scrollState.disperse += (scrollState.targetDisperse - scrollState.disperse) * (reducedMotion ? 1 : 0.075);
    const disp = scrollState.disperse;

    ctx.clearRect(0, 0, width, height);

    // Subtle atmospheric radial spotlight behind 3D origin
    const originX = isMobile ? width * 0.72 : width * (0.64 - disp * 0.14);
    const originY = isMobile ? height * 0.20 : height * (0.24 + disp * 0.24);

    const glowR = isMobile ? width * 0.75 : Math.min(width, height) * 0.62;
    const grad = ctx.createRadialGradient(originX, originY, 10, originX, originY, glowR);
    grad.addColorStop(0, `rgba(214, 255, 63, ${0.11 - disp * 0.05})`);
    grad.addColorStop(0.45, `rgba(76, 224, 255, ${0.065 - disp * 0.02})`);
    grad.addColorStop(1, 'rgba(6, 7, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // 3D rotation driven gently by time, pointer & scroll
    const rotY = Math.sin(time * 0.55) * 0.24 + scrollState.progress * 1.6 + (pointer.active ? ((pointer.x / width) - 0.5) * 0.28 : 0);
    const rotX = Math.cos(time * 0.42) * 0.14 - scrollState.progress * 0.5 + (pointer.active ? ((pointer.y / height) - 0.5) * 0.2 : 0);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const focal = isMobile ? 540 : 760;

    const projected = new Array(particles.length);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      // Morph target between Hero formation and dispersed deep-space constellation
      const drift = Math.sin(time * 1.2 + p.phase) * (p.kind === 'core' ? 4 + disp * 18 : 12);
      const tx = p.hx + (p.dx - p.hx) * disp + drift;
      const ty = p.hy + (p.dy - p.hy) * disp + Math.cos(time * 0.9 + p.phase) * (p.kind === 'core' ? 3 + disp * 14 : 10) - scrollState.progress * 90;
      const tz = p.hz + (p.dz - p.hz) * disp;

      // Elastic spring toward morph target
      p.vx += (tx - p.x) * 0.065;
      p.vy += (ty - p.y) * 0.065;
      p.vz += (tz - p.z) * 0.065;
      p.vx *= 0.84;
      p.vy *= 0.84;
      p.vz *= 0.84;
      p.x += p.vx;
      p.y += p.vy;
      p.z += p.vz;

      // Rotate in 3D space
      const rx1 = p.x * cosY - p.z * sinY;
      const rz1 = p.x * sinY + p.z * cosY;
      const ry2 = p.y * cosX - rz1 * sinX;
      const rz2 = p.y * sinX + rz1 * cosX;

      const scale = focal / (focal + rz2 + 240);
      let sx = originX + rx1 * scale;
      let sy = originY + ry2 * scale;

      // Interactive pointer repulsion field
      let nearBoost = 0;
      if (pointer.active) {
        const dx = sx - pointer.x;
        const dy = sy - pointer.y;
        const distSq = dx * dx + dy * dy;
        const rad = isMobile ? 115 : 165;
        if (distSq < rad * rad && distSq > 0.1) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / rad);
          nearBoost = force;
          const push = force * force * (isMobile ? 26 : 44);
          sx += (dx / dist) * push;
          sy += (dy / dist) * push;
        }
      }

      projected[i] = { sx, sy, scale, z: rz2, p, nearBoost };
    }

    // Draw constellation filaments (distance-capped for 60fps)
    const linkDist = isMobile ? 64 : 88;
    const linkDistSq = linkDist * linkDist;
    ctx.lineWidth = 0.85;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      if (a.scale <= 0.12) continue;
      // Only check a bounded neighborhood window to keep O(n) tight
      const maxJ = Math.min(projected.length, i + (isMobile ? 16 : 24));
      for (let j = i + 1; j < maxJ; j++) {
        const b = projected[j];
        if (b.scale <= 0.12) continue;
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const d2 = dx * dx + dy * dy;
        if (d2 < linkDistSq) {
          const alpha = (1 - Math.sqrt(d2) / linkDist) * (0.24 - disp * 0.08 + (a.nearBoost + b.nearBoost) * 0.25);
          if (alpha > 0.02) {
            ctx.strokeStyle = a.p.hue === 'volt'
              ? `rgba(214, 255, 63, ${alpha.toFixed(3)})`
              : `rgba(76, 224, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }
    }

    // Draw depth-sorted nodes & floating code glyphs
    projected.sort((a, b) => b.z - a.z);
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = 0; i < projected.length; i++) {
      const item = projected[i];
      if (item.scale <= 0.12) continue;
      const { sx, sy, scale, p, nearBoost } = item;
      const baseAlpha = Math.min(isMobile ? 0.65 : 1, Math.max(0.16, scale * (isMobile ? 0.62 : 0.94) - disp * (p.kind === 'core' ? 0.35 : 0.22) + nearBoost * 0.45));
      const color = p.hue === 'volt'
        ? `rgba(214, 255, 63, ${baseAlpha.toFixed(3)})`
        : `rgba(76, 224, 255, ${baseAlpha.toFixed(3)})`;

      if (p.glyph && scale > 0.55) {
        ctx.fillStyle = color;
        ctx.fillText(p.glyph, sx, sy);
      } else {
        const r = Math.max(0.9, p.size * scale * (1 + nearBoost * 0.7));
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  function start() {
    if (rafId) cancelAnimationFrame(rafId);
    renderFrame();
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointer.active = false;
  }, { passive: true });

  window.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches[0]) {
      pointer.x = e.touches[0].clientX;
      pointer.y = e.touches[0].clientY;
      pointer.active = true;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) {
      pointer.x = e.touches[0].clientX;
      pointer.y = e.touches[0].clientY;
      pointer.active = true;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    pointer.active = false;
  }, { passive: true });

  window.addEventListener('scroll', updateScroll, { passive: true });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildScene();
      updateScroll();
      if (reducedMotion) renderFrame();
    }, 160);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (!reducedMotion) start();
  });

  buildScene();
  updateScroll();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      buildScene();
      if (reducedMotion) renderFrame();
    }).catch(() => {});
  }
  start();
})();

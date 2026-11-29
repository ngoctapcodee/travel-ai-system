/* =====================================================================
   ĐỐM ĐÈN LỒNG & CÁNH HOA GIẤY BAY  (chỉ gắn trên trang chủ và tự hủy khi rời trang)
   ===================================================================== */
import { isReducedMotion } from './utils.js';

const COLORS = [
  ['#FFE6A3', '#E89B3C'],
  ['#FFD1A6', '#D96B43'],
  ['#FFF4DC', '#E6BE7A'],
  ['#F7B7C2', '#D85A76']
];

export function createPetals(canvas) {
  const g = canvas.getContext('2d');
  const reduce = isReducedMotion();
  const P = [];
  let W = 0, H = 0, dpr = 1, running = false, destroyed = false, rafId = 0, last = 0;

  function size() {
    if (destroyed) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
  }
  size();
  window.addEventListener('resize', size);

  function spawn(x, y, vx, vy) {
    if (destroyed) return;
    const [c1, c2] = COLORS[(Math.random() * COLORS.length) | 0];
    P.push({
      x, y, vx, vy, c1, c2,
      rot: Math.random() * 6.28,
      vrot: (Math.random() - 0.5) * 5,
      size: 8 + Math.random() * 11,
      life: 0,
      max: 3 + Math.random() * 2.5,
      phase: Math.random() * 6.28
    });
    if (!running) {
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  }

  function drawPetal(p, alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.translate(p.x, p.y);
    g.rotate(p.rot);
    g.scale(1, 0.55 + 0.45 * Math.sin(p.life * 3 + p.phase));
    const s = p.size;
    const grad = g.createLinearGradient(0, -s, 0, s);
    grad.addColorStop(0, p.c1);
    grad.addColorStop(1, p.c2);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, s);
    g.bezierCurveTo(s * 0.9, s * 0.2, s * 0.6, -s, 0, -s * 0.8);
    g.bezierCurveTo(-s * 0.6, -s, -s * 0.9, s * 0.2, 0, s);
    g.fill();
    g.restore();
  }

  function loop(now) {
    if (destroyed) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.life += dt;
      p.vx *= Math.pow(0.25, dt);
      p.vy = p.vy * Math.pow(0.35, dt) + 115 * dt;
      p.x += (p.vx + Math.sin(p.life * 2.2 + p.phase) * 40) * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;
      const alpha = Math.min(1, p.life * 4) * Math.max(0, 1 - p.life / p.max);
      if (alpha <= 0 || p.y > H + 40) { P.splice(i, 1); continue; }
      drawPetal(p, alpha);
    }
    if (P.length) rafId = requestAnimationFrame(loop);
    else running = false;
  }

  return {
    burst(x, y, n = 34, power = 1) {
      if (reduce || destroyed) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.28, sp = (180 + Math.random() * 460) * power;
        spawn(x, y, Math.cos(a) * sp, Math.sin(a) * sp - 150);
      }
    },
    rain(n = 1) {
      if (reduce || destroyed) return;
      for (let i = 0; i < n; i++) {
        spawn(Math.random() * W, -20, (Math.random() - 0.3) * 40, 38 + Math.random() * 56);
      }
    },
    destroy() {
      destroyed = true;
      running = false;
      P.length = 0;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', size);
      canvas.remove();
    }
  };
}

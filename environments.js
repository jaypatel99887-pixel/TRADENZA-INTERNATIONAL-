/**
 * Procedural environment & background renderers for Tradenza International Limited.
 */

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function drawCreamBackdrop(ctx, w, h, alpha = 1) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.44, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.8);
  grad.addColorStop(0, '#fbf9f6');
  grad.addColorStop(1, '#eee9e3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export function drawDarkHorizon(ctx, w, h, riseProgress, highwayProgress, scrollOffset) {
  if (riseProgress <= 0) return;
  ctx.save();
  const topY = lerp(h, 0, riseProgress);
  // Tradenza Obsidian (#120D0E)
  ctx.fillStyle = '#120d0e';
  ctx.fillRect(0, topY, w, h - topY + 2);

  // Subtle rose-gold ambient vignette
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.72);
  vig.addColorStop(0, 'rgba(234, 166, 177, 0.08)');
  vig.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, topY, w, h - topY + 2);

  if (highwayProgress > 0.01) {
    const laneW = Math.min(240, w * 0.22);
    const cx = w * 0.5;
    ctx.globalAlpha = highwayProgress;

    ctx.fillStyle = '#191214';
    ctx.fillRect(cx - laneW * 0.5, 0, laneW, h);

    ctx.strokeStyle = 'rgba(234, 166, 177, 0.24)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - laneW * 0.44, 0);
    ctx.lineTo(cx - laneW * 0.44, h);
    ctx.moveTo(cx + laneW * 0.44, 0);
    ctx.lineTo(cx + laneW * 0.44, h);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 246, 247, 0.36)';
    ctx.lineWidth = 3;
    ctx.setLineDash([28, 28]);
    ctx.lineDashOffset = -(scrollOffset * 2600) % 56;
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();
}

export function drawOceanBackdrop(ctx, w, h, alpha, time, shipY, shipScale) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
  oceanGrad.addColorStop(0, '#042a7a');
  oceanGrad.addColorStop(0.5, '#073c9e');
  oceanGrad.addColorStop(1, '#031d56');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(130, 195, 255, 0.08)';
  ctx.lineWidth = 1.5;
  const rows = 14;
  for (let i = 0; i < rows; i++) {
    const baseY = ((i / rows) * h + (time * 38) % (h / rows));
    ctx.beginPath();
    for (let x = 0; x <= w; x += 48) {
      const wave = Math.sin(x * 0.008 + time * 1.4 + i) * 10 + Math.cos(x * 0.017 - time + i * 2) * 5;
      if (x === 0) ctx.moveTo(x, baseY + wave);
      else ctx.lineTo(x, baseY + wave);
    }
    ctx.stroke();
  }

  const cx = w * 0.5;
  const bowY = shipY - 170 * shipScale;
  const sternY = shipY + 185 * shipScale;

  const wakeGrad = ctx.createLinearGradient(cx, bowY, cx, h + 120);
  wakeGrad.addColorStop(0, 'rgba(215, 240, 255, 0.55)');
  wakeGrad.addColorStop(0.35, 'rgba(140, 205, 255, 0.25)');
  wakeGrad.addColorStop(1, 'rgba(20, 80, 190, 0)');

  ctx.fillStyle = wakeGrad;
  ctx.beginPath();
  ctx.moveTo(cx, bowY);
  ctx.lineTo(cx - 210 * shipScale, h + 80);
  ctx.lineTo(cx + 210 * shipScale, h + 80);
  ctx.closePath();
  ctx.fill();

  for (let side = -1; side <= 1; side += 2) {
    ctx.strokeStyle = 'rgba(235, 248, 255, 0.42)';
    ctx.lineWidth = 4 * shipScale;
    ctx.beginPath();
    ctx.moveTo(cx + side * 34 * shipScale, bowY + 28 * shipScale);
    for (let y = bowY + 30 * shipScale; y < h + 40; y += 26) {
      const dist = (y - bowY) / Math.max(1, h);
      const spread = (34 + dist * 220) * shipScale;
      const jitter = Math.sin(y * 0.05 - time * 5 + side) * 7 * shipScale;
      ctx.lineTo(cx + side * spread + jitter, y);
    }
    ctx.stroke();
  }

  const washGrad = ctx.createLinearGradient(cx, sternY, cx, h + 40);
  washGrad.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
  washGrad.addColorStop(0.4, 'rgba(185, 228, 255, 0.28)');
  washGrad.addColorStop(1, 'rgba(185, 228, 255, 0)');
  ctx.fillStyle = washGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 18 * shipScale, sternY - 12 * shipScale);
  ctx.lineTo(cx + 18 * shipScale, sternY - 12 * shipScale);
  ctx.lineTo(cx + 58 * shipScale, h + 40);
  ctx.lineTo(cx - 58 * shipScale, h + 40);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

const CLOUD_PUFFS = [
  { x: 0.14, y: 0.22, r: 170, speed: 0.65, op: 0.85 },
  { x: 0.28, y: 0.16, r: 130, speed: 0.7, op: 0.72 },
  { x: 0.76, y: 0.24, r: 210, speed: 0.55, op: 0.88 },
  { x: 0.88, y: 0.48, r: 165, speed: 0.82, op: 0.78 },
  { x: 0.18, y: 0.74, r: 195, speed: 0.9, op: 0.86 },
  { x: 0.64, y: 0.82, r: 180, speed: 0.75, op: 0.82 },
  { x: 0.48, y: 0.36, r: 140, speed: 0.45, op: 0.55 },
];

export function drawSkyBackdrop(ctx, w, h, alpha, time, airProgress) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  const skyGrad = ctx.createLinearGradient(0, 0, w * 0.4, h);
  skyGrad.addColorStop(0, '#2a58b8');
  skyGrad.addColorStop(0.55, '#4b7cd4');
  skyGrad.addColorStop(1, '#98b9ea');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < CLOUD_PUFFS.length; i++) {
    const c = CLOUD_PUFFS[i];
    const cx = ((c.x * w - airProgress * 220 * c.speed - time * 12 * c.speed) % (w + 460) + (w + 460)) % (w + 460) - 230;
    const cy = c.y * h + Math.sin(i * 1.7 + airProgress * 4) * 26;

    const puffs = [
      { dx: 0, dy: 0, s: 1.0 },
      { dx: -0.52, dy: 0.12, s: 0.76 },
      { dx: 0.54, dy: 0.15, s: 0.72 },
      { dx: 0.16, dy: -0.28, s: 0.68 },
    ];

    for (const p of puffs) {
      const px = cx + p.dx * c.r;
      const py = cy + p.dy * c.r;
      const pr = c.r * p.s;
      const g = ctx.createRadialGradient(px - pr * 0.15, py - pr * 0.18, pr * 0.08, px, py, pr);
      g.addColorStop(0, `rgba(255, 255, 255, ${c.op})`);
      g.addColorStop(0.55, `rgba(241, 246, 255, ${c.op * 0.68})`);
      g.addColorStop(1, 'rgba(241, 246, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

/**
 * Procedural Canvas2D vehicle renderers branded for Tradenza International Limited.
 */

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawTruckWheel(ctx, cx, cy, r, rotation) {
  ctx.save();
  ctx.translate(cx, cy);

  ctx.fillStyle = '#120d0e';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#362a2d';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#d7cfd1';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(rotation);
  ctx.fillStyle = '#241a1c';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36, r * 0.08, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#120d0e';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawSideTruck(ctx, cx, cy, scale, wheelRotation, alpha = 1) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const shadow = ctx.createRadialGradient(0, 82, 10, 0, 82, 260);
  shadow.addColorStop(0, 'rgba(18, 13, 14, 0.28)');
  shadow.addColorStop(0.7, 'rgba(18, 13, 14, 0.1)');
  shadow.addColorStop(1, 'rgba(18, 13, 14, 0)');
  ctx.fillStyle = shadow;
  ctx.save();
  ctx.scale(1, 0.14);
  ctx.beginPath();
  ctx.arc(0, 585, 250, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#191214';
  roundRect(ctx, -230, 42, 435, 16, 4);
  ctx.fill();

  ctx.fillStyle = '#120d0e';
  ctx.fillRect(-195, 52, 125, 10);
  ctx.fillRect(42, 52, 65, 12);

  const tankGrad = ctx.createLinearGradient(0, 40, 0, 68);
  tankGrad.addColorStop(0, '#d5dae2');
  tankGrad.addColorStop(0.5, '#9ea5b2');
  tankGrad.addColorStop(1, '#585e6a');
  ctx.fillStyle = tankGrad;
  roundRect(ctx, 18, 43, 56, 22, 6);
  ctx.fill();

  const contGrad = ctx.createLinearGradient(0, -56, 0, 42);
  contGrad.addColorStop(0, '#fcfaf7');
  contGrad.addColorStop(0.85, '#eae4df');
  contGrad.addColorStop(1, '#d3cbc7');
  ctx.fillStyle = contGrad;
  roundRect(ctx, -225, -56, 305, 98, 4);
  ctx.fill();

  ctx.strokeStyle = 'rgba(18, 13, 14, 0.11)';
  ctx.lineWidth = 2;
  for (let rx = -212; rx < 70; rx += 11) {
    ctx.beginPath();
    ctx.moveTo(rx, -52);
    ctx.lineTo(rx, 38);
    ctx.stroke();
  }

  // Subtle rose-gold Tradenza accent stripe & monogram on container
  ctx.fillStyle = '#eaa6b1';
  ctx.fillRect(-225, 24, 305, 5);
  ctx.fillStyle = 'rgba(18, 13, 14, 0.55)';
  ctx.font = '700 13px "Space Grotesk", sans-serif';
  ctx.fillText('TRADENZA', -204, -24);

  ctx.strokeStyle = '#c8bfbc';
  ctx.lineWidth = 2;
  ctx.strokeRect(-225, -56, 305, 98);

  // Obsidian Tractor Cab
  const cabGrad = ctx.createLinearGradient(96, -64, 210, 52);
  cabGrad.addColorStop(0, '#2c2023');
  cabGrad.addColorStop(0.45, '#191214');
  cabGrad.addColorStop(1, '#0b0809');
  ctx.fillStyle = cabGrad;
  ctx.beginPath();
  ctx.moveTo(96, -60);
  ctx.lineTo(182, -60);
  ctx.quadraticCurveTo(202, -58, 208, -28);
  ctx.lineTo(212, 46);
  ctx.lineTo(96, 46);
  ctx.closePath();
  ctx.fill();

  // Rose-gold cab trim line
  ctx.fillStyle = '#eaa6b1';
  ctx.fillRect(96, 24, 114, 3);

  const glassGrad = ctx.createLinearGradient(148, -50, 200, -6);
  glassGrad.addColorStop(0, '#72656d');
  glassGrad.addColorStop(1, '#1e181c');
  ctx.fillStyle = glassGrad;
  ctx.beginPath();
  ctx.moveTo(148, -50);
  ctx.lineTo(192, -50);
  ctx.lineTo(202, -10);
  ctx.lineTo(148, -10);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#362a2e';
  for (let gy = 4; gy <= 28; gy += 6) {
    ctx.fillRect(194, gy, 15, 3);
  }
  ctx.fillStyle = '#fff5dc';
  roundRect(ctx, 196, 33, 13, 6, 2);
  ctx.fill();

  // Overhead hydraulic loader arm
  ctx.fillStyle = '#1d1618';
  roundRect(ctx, -236, -82, 232, 11, 3);
  ctx.fill();
  ctx.fillStyle = '#2d2225';
  roundRect(ctx, -64, -92, 26, 36, 4);
  ctx.fill();

  drawTruckWheel(ctx, -184, 62, 21, wheelRotation);
  drawTruckWheel(ctx, -136, 62, 21, wheelRotation);
  drawTruckWheel(ctx, -88, 62, 21, wheelRotation);
  drawTruckWheel(ctx, 56, 62, 22, wheelRotation);
  drawTruckWheel(ctx, 168, 62, 22, wheelRotation);

  ctx.restore();
}

export function drawTopDownTruck(ctx, cx, cy, scale, angleRad, alpha = 1) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.rotate(angleRad);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
  roundRect(ctx, -36, -150, 76, 315, 14);
  ctx.fill();

  ctx.fillStyle = '#181315';
  ctx.fillRect(-34, 82, 6, 36);
  ctx.fillRect(28, 82, 6, 36);

  const roofGrad = ctx.createLinearGradient(-31, 0, 31, 0);
  roofGrad.addColorStop(0, '#cfc8ca');
  roofGrad.addColorStop(0.2, '#faf7f5');
  roofGrad.addColorStop(0.8, '#f1ebe8');
  roofGrad.addColorStop(1, '#c5bec0');
  ctx.fillStyle = roofGrad;
  roundRect(ctx, -31, -48, 62, 196, 4);
  ctx.fill();

  ctx.strokeStyle = 'rgba(18, 13, 14, 0.14)';
  ctx.lineWidth = 1.6;
  for (let ry = -40; ry < 142; ry += 9) {
    ctx.beginPath();
    ctx.moveTo(-29, ry);
    ctx.lineTo(29, ry);
    ctx.stroke();
  }

  // Rose-gold roof stripe
  ctx.fillStyle = '#eaa6b1';
  ctx.fillRect(-3, -44, 6, 186);

  ctx.fillStyle = '#ff3232';
  ctx.fillRect(-26, 146, 12, 4);
  ctx.fillRect(14, 146, 12, 4);

  ctx.fillStyle = '#171214';
  ctx.fillRect(-16, -64, 32, 18);

  const cabTop = ctx.createLinearGradient(-29, -142, 29, -62);
  cabTop.addColorStop(0, '#2e2225');
  cabTop.addColorStop(0.5, '#191214');
  cabTop.addColorStop(1, '#0b0809');
  ctx.fillStyle = cabTop;
  roundRect(ctx, -29, -138, 58, 76, 10);
  ctx.fill();

  ctx.fillStyle = 'rgba(234, 166, 177, 0.2)';
  roundRect(ctx, -22, -106, 44, 34, 6);
  ctx.fill();

  ctx.fillStyle = '#382c30';
  roundRect(ctx, -24, -134, 48, 13, 5);
  ctx.fill();

  ctx.fillStyle = '#20181b';
  ctx.fillRect(-35, -126, 6, 12);
  ctx.fillRect(29, -126, 6, 12);
  ctx.fillStyle = '#fff5cf';
  ctx.fillRect(-24, -140, 10, 3);
  ctx.fillRect(14, -140, 10, 3);

  ctx.restore();
}

export function drawContainerShip(ctx, cx, cy, scale, alpha = 1) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(0, 10, 36, 0.45)';
  ctx.beginPath();
  ctx.moveTo(0, -195);
  ctx.quadraticCurveTo(56, -135, 58, -50);
  ctx.lineTo(58, 165);
  ctx.quadraticCurveTo(58, 192, 34, 198);
  ctx.lineTo(-34, 198);
  ctx.quadraticCurveTo(-58, 192, -58, 165);
  ctx.lineTo(-58, -50);
  ctx.quadraticCurveTo(-56, -135, 0, -195);
  ctx.closePath();
  ctx.fill();

  const deckGrad = ctx.createLinearGradient(-52, 0, 52, 0);
  deckGrad.addColorStop(0, '#132a4f');
  deckGrad.addColorStop(0.5, '#1d3c6e');
  deckGrad.addColorStop(1, '#102444');
  ctx.fillStyle = deckGrad;
  ctx.beginPath();
  ctx.moveTo(0, -188);
  ctx.quadraticCurveTo(50, -130, 52, -48);
  ctx.lineTo(52, 162);
  ctx.quadraticCurveTo(52, 184, 30, 190);
  ctx.lineTo(-30, 190);
  ctx.quadraticCurveTo(-52, 184, -52, 162);
  ctx.lineTo(-52, -48);
  ctx.quadraticCurveTo(-50, -130, 0, -188);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#9db5d8';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#732424';
  ctx.beginPath();
  ctx.moveTo(0, -180);
  ctx.quadraticCurveTo(36, -132, 42, -98);
  ctx.lineTo(-42, -98);
  ctx.quadraticCurveTo(-36, -132, 0, -180);
  ctx.closePath();
  ctx.fill();

  const palette = [
    ['#d92626', '#168a48', '#1547b5', '#f3f1ea', '#eaa6b1'],
    ['#1547b5', '#f3f1ea', '#e07a16', '#168a48', '#1547b5'],
    ['#f3f1ea', '#d92626', '#1547b5', '#f3f1ea', '#168a48'],
    ['#168a48', '#eaa6b1', '#d92626', '#1547b5', '#f3f1ea'],
    ['#d92626', '#f3f1ea', '#168a48', '#d92626', '#1547b5'],
    ['#1547b5', '#e07a16', '#f3f1ea', '#168a48', '#d92626'],
  ];

  const colW = 16;
  const rowH = 38;
  const startX = -42;
  const startY = -90;

  for (let r = 0; r < palette.length; r++) {
    const y = startY + r * (rowH + 5);
    for (let c = 0; c < 5; c++) {
      const x = startX + c * (colW + 1);
      ctx.fillStyle = palette[r][c];
      roundRect(ctx, x, y, colW, rowH, 1.5);
      ctx.fill();

      ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, colW, rowH);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.fillRect(x + 2, y + 3, colW - 4, 3);
    }
  }

  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  roundRect(ctx, -40, 152, 82, 24, 3);
  ctx.fill();

  ctx.fillStyle = '#f8f7f4';
  roundRect(ctx, -42, 148, 84, 22, 3);
  ctx.fill();

  ctx.fillStyle = '#dce2ec';
  ctx.fillRect(-48, 153, 96, 8);
  ctx.fillStyle = '#120d0e';
  roundRect(ctx, -10, 166, 20, 14, 4);
  ctx.fill();

  ctx.restore();
}

export function drawCargoPlane(ctx, cx, cy, scale, angleRad, alpha = 1) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  ctx.save();
  ctx.translate(cx + 68 * scale, cy + 84 * scale);
  ctx.rotate(angleRad);
  ctx.scale(scale * 0.92, scale * 0.92);
  ctx.fillStyle = 'rgba(18, 36, 78, 0.22)';
  drawPlaneSilhouette(ctx);
  ctx.restore();

  ctx.translate(cx, cy);
  ctx.rotate(angleRad);
  ctx.scale(scale, scale);

  for (let side = -1; side <= 1; side += 2) {
    const trail = ctx.createLinearGradient(side * 198, 42, side * 204, 290);
    trail.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
    trail.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.strokeStyle = trail;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(side * 198, 42);
    ctx.lineTo(side * 206, 280);
    ctx.stroke();
  }

  const wingGrad = ctx.createLinearGradient(-200, -40, 200, 50);
  wingGrad.addColorStop(0, '#dfe3ea');
  wingGrad.addColorStop(0.5, '#f7f6f2');
  wingGrad.addColorStop(1, '#d3d8e0');
  ctx.fillStyle = wingGrad;
  ctx.beginPath();
  ctx.moveTo(-18, -44);
  ctx.lineTo(-204, 34);
  ctx.lineTo(-200, 48);
  ctx.lineTo(-16, 18);
  ctx.lineTo(16, 18);
  ctx.lineTo(200, 48);
  ctx.lineTo(204, 34);
  ctx.lineTo(18, -44);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#e8ebf0';
  ctx.beginPath();
  ctx.moveTo(-8, 128);
  ctx.lineTo(-76, 168);
  ctx.lineTo(-72, 178);
  ctx.lineTo(0, 160);
  ctx.lineTo(72, 178);
  ctx.lineTo(76, 168);
  ctx.lineTo(8, 128);
  ctx.closePath();
  ctx.fill();

  const engineXs = [-122, -68, 68, 122];
  for (const ex of engineXs) {
    const ey = Math.abs(ex) > 90 ? 2 : -18;
    ctx.fillStyle = '#b9c0cc';
    roundRect(ctx, ex - 9, ey - 18, 18, 36, 7);
    ctx.fill();
    ctx.fillStyle = '#120d0e';
    roundRect(ctx, ex - 8, ey - 18, 16, 8, 4);
    ctx.fill();
  }

  const fuseGrad = ctx.createLinearGradient(-22, 0, 22, 0);
  fuseGrad.addColorStop(0, '#cfd4de');
  fuseGrad.addColorStop(0.45, '#ffffff');
  fuseGrad.addColorStop(1, '#c8ced8');
  ctx.fillStyle = fuseGrad;
  ctx.beginPath();
  ctx.moveTo(0, -178);
  ctx.quadraticCurveTo(22, -142, 22, -96);
  ctx.lineTo(22, 118);
  ctx.quadraticCurveTo(18, 164, 0, 178);
  ctx.quadraticCurveTo(-18, 164, -22, 118);
  ctx.lineTo(-22, -96);
  ctx.quadraticCurveTo(-22, -142, 0, -178);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#120d0e';
  ctx.beginPath();
  ctx.moveTo(0, -162);
  ctx.lineTo(12, -148);
  ctx.lineTo(7, -143);
  ctx.lineTo(-7, -143);
  ctx.lineTo(-12, -148);
  ctx.closePath();
  ctx.fill();

  // Tradenza Rose-Gold Spine Livery
  ctx.fillStyle = '#d48391';
  ctx.fillRect(-3, -126, 6, 232);

  ctx.fillStyle = '#120d0e';
  roundRect(ctx, -3, 126, 6, 48, 3);
  ctx.fill();

  ctx.restore();
}

function drawPlaneSilhouette(ctx) {
  ctx.beginPath();
  ctx.moveTo(0, -178);
  ctx.lineTo(22, -96);
  ctx.lineTo(22, -32);
  ctx.lineTo(204, 34);
  ctx.lineTo(200, 48);
  ctx.lineTo(22, 18);
  ctx.lineTo(22, 128);
  ctx.lineTo(76, 168);
  ctx.lineTo(72, 178);
  ctx.lineTo(0, 160);
  ctx.lineTo(-72, 178);
  ctx.lineTo(-76, 168);
  ctx.lineTo(-22, 128);
  ctx.lineTo(-22, 18);
  ctx.lineTo(-200, 48);
  ctx.lineTo(-204, 34);
  ctx.lineTo(-22, -32);
  ctx.lineTo(-22, -96);
  ctx.closePath();
  ctx.fill();
}

function drawIsoContainerFace(ctx, x, y, w, h, color, darkColor) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.5, y + 4);
  ctx.lineTo(x + w * 0.5, y + h - 4);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 2;
  for (const frac of [0.22, 0.36, 0.64, 0.78]) {
    ctx.beginPath();
    ctx.moveTo(x + w * frac, y + 6);
    ctx.lineTo(x + w * frac, y + h - 6);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.fillRect(x + w * 0.62, y + h * 0.2, w * 0.22, 7);
  ctx.fillRect(x + w * 0.62, y + h * 0.3, w * 0.16, 4);
}

export function drawReachStackerScene(ctx, cx, groundY, scale, stackProgress, alpha = 1) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, groundY);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(18, 13, 14, 0.12)';
  ctx.fillRect(-340, -3, 680, 6);

  const cw = 96;
  const ch = 104;
  drawIsoContainerFace(ctx, 88, -ch, cw, ch, '#0c2762', '#06173d');
  drawIsoContainerFace(ctx, 188, -ch, cw, ch, '#d61d1d', '#920e0e');

  const dropOffset = (1 - stackProgress) * -96;
  const whiteY = -ch * 2 + dropOffset;
  drawIsoContainerFace(ctx, 88, whiteY, cw, ch, '#eae6dc', '#b8b3a6');

  const stackerX = -225;

  drawTruckWheel(ctx, stackerX + 28, -28, 28, stackProgress * 0.8);
  drawTruckWheel(ctx, stackerX + 168, -32, 32, stackProgress * 0.8);

  const bodyGrad = ctx.createLinearGradient(stackerX, -98, stackerX + 195, -24);
  bodyGrad.addColorStop(0, '#1397e8');
  bodyGrad.addColorStop(0.6, '#0977c2');
  bodyGrad.addColorStop(1, '#05528a');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(stackerX + 4, -36);
  ctx.lineTo(stackerX + 2, -82);
  ctx.lineTo(stackerX + 52, -96);
  ctx.lineTo(stackerX + 188, -68);
  ctx.lineTo(stackerX + 196, -34);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#191214';
  roundRect(ctx, stackerX + 78, -112, 46, 48, 6);
  ctx.fill();
  ctx.fillStyle = '#9aa8ba';
  roundRect(ctx, stackerX + 83, -106, 36, 30, 3);
  ctx.fill();

  const pivotX = stackerX + 34;
  const pivotY = -88;
  const spreaderTargetX = 136;
  const spreaderTargetY = whiteY - 14;

  ctx.strokeStyle = '#c5ccd6';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(stackerX + 114, -64);
  ctx.lineTo((pivotX + spreaderTargetX) * 0.46, (pivotY + spreaderTargetY) * 0.46 + 10);
  ctx.stroke();

  ctx.strokeStyle = '#191214';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(pivotX, pivotY);
  ctx.lineTo(spreaderTargetX, spreaderTargetY - 8);
  ctx.stroke();

  ctx.strokeStyle = '#3b2d31';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(pivotX + 16, pivotY - 8);
  ctx.lineTo(spreaderTargetX - 18, spreaderTargetY - 12);
  ctx.stroke();

  ctx.fillStyle = '#120d0e';
  roundRect(ctx, spreaderTargetX - 52, spreaderTargetY - 4, 104, 16, 3);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.rect(spreaderTargetX - 48, spreaderTargetY + 4, 96, 8);
  ctx.clip();
  ctx.fillStyle = '#f5b800';
  ctx.fillRect(spreaderTargetX - 48, spreaderTargetY + 4, 96, 8);
  ctx.fillStyle = '#120d0e';
  for (let sx = -56; sx < 100; sx += 14) {
    ctx.beginPath();
    ctx.moveTo(spreaderTargetX + sx, spreaderTargetY + 12);
    ctx.lineTo(spreaderTargetX + sx + 6, spreaderTargetY + 4);
    ctx.lineTo(spreaderTargetX + sx + 12, spreaderTargetY + 4);
    ctx.lineTo(spreaderTargetX + sx + 6, spreaderTargetY + 12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}

import {
  clamp01,
  lerp,
  smoothstep,
  drawCreamBackdrop,
  drawDarkHorizon,
  drawOceanBackdrop,
  drawSkyBackdrop,
} from './environments.js';
import {
  drawSideTruck,
  drawTopDownTruck,
  drawContainerShip,
  drawCargoPlane,
  drawReachStackerScene,
} from './vehicles.js';

const canvas = document.getElementById('sceneCanvas');
const ctx = canvas.getContext('2d');
const scrollTrack = document.getElementById('top');
const corporateHub = document.getElementById('corporateHub');

// Scene DOM layers
const layerHero = document.getElementById('layerHero');
const giantMarquee = document.getElementById('giantMarquee');
const heroCaptionTop = document.getElementById('heroCaptionTop');
const layerDarkBand = document.getElementById('layerDarkBand');
const layerSplitCards = document.getElementById('layerSplitCards');
const leftSplitCard = document.getElementById('leftSplitCard');
const rightSplitCard = document.getElementById('rightSplitCard');
const layerOceanTitle = document.getElementById('layerOceanTitle');
const oceanHeadlineWrap = document.getElementById('oceanHeadlineWrap');
const layerOceanPillars = document.getElementById('layerOceanPillars');
const leftPillar = document.getElementById('leftPillar');
const rightPillar = document.getElementById('rightPillar');
const layerAir = document.getElementById('layerAir');
const airContent = document.getElementById('airContent');
const layerOutcome = document.getElementById('layerOutcome');
const outcomeHeader = document.getElementById('outcomeHeader');
const outcomeCopyBox = document.getElementById('outcomeCopyBox');

// HUD & Navigation
const ringFill = document.getElementById('ringFill');
const ringArrow = document.getElementById('ringArrow');
const scrollRingBtn = document.getElementById('scrollRingBtn');
const pillButtons = Array.from(document.querySelectorAll('.pill-btn'));
const chapterDrawer = document.getElementById('chapterDrawer');
const chapterDrawerBtn = document.getElementById('chapterDrawerBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const drawerJumpBtns = Array.from(document.querySelectorAll('.drawer-list button'));
const sectorChips = Array.from(document.querySelectorAll('.sector-chip'));

// Tradenza RFQ Modal
const rfqModal = document.getElementById('rfqModal');
const openRfqBtn = document.getElementById('openRfqBtn');
const outcomeRfqBtn = document.getElementById('outcomeRfqBtn');
const footerRfqBtn = document.getElementById('footerRfqBtn');
const closeRfqBtn = document.getElementById('closeRfqBtn');
const exploreAboutBtn = document.getElementById('exploreAboutBtn');
const backToTopBtn = document.getElementById('backToTopBtn');
const modeButtons = Array.from(document.querySelectorAll('.mode-btn'));
const sectorSelect = document.getElementById('sectorSelect');
const originSelect = document.getElementById('originSelect');
const destSelect = document.getElementById('destSelect');
const loadSelect = document.getElementById('loadSelect');
const buyerEmail = document.getElementById('buyerEmail');
const specNotes = document.getElementById('specNotes');
const rfqForm = document.getElementById('rfqForm');
const rfqConfirm = document.getElementById('rfqConfirm');
const rfqRef = document.getElementById('rfqRef');
const waDirectLink = document.getElementById('waDirectLink');
const mailDirectLink = document.getElementById('mailDirectLink');

const RING_CIRCUMFERENCE = 2 * Math.PI * 23;

let vw = window.innerWidth;
let vh = window.innerHeight;
let dpr = Math.min(window.devicePixelRatio || 1, 2);

let targetProgress = 0;
let smoothProgress = 0;
let selectedMode = 'Ocean FCL';

function resizeCanvas() {
  vw = window.innerWidth;
  vh = window.innerHeight;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(vw * dpr);
  canvas.height = Math.round(vh * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

/**
 * Computes progress strictly over the scrollytelling track so adding the
 * Corporate Trade Hub below never distorts chapters 01–06.
 */
function getTrackMaxScroll() {
  return Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
}

function getScrollProgress() {
  return clamp01(window.scrollY / getTrackMaxScroll());
}

function jumpToProgress(fraction) {
  window.scrollTo({
    top: clamp01(fraction) * getTrackMaxScroll(),
    behavior: 'smooth',
  });
}

function jumpToAnchor(selector) {
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

pillButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.anchor) {
      jumpToAnchor(btn.dataset.anchor);
    } else {
      jumpToProgress(parseFloat(btn.dataset.target || '0'));
    }
  });
});

drawerJumpBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.anchor) {
      jumpToAnchor(btn.dataset.anchor);
    } else {
      jumpToProgress(parseFloat(btn.dataset.target || '0'));
    }
    toggleDrawer(false);
  });
});

function toggleDrawer(open) {
  chapterDrawer.classList.toggle('is-open', open);
  chapterDrawer.setAttribute('aria-hidden', String(!open));
}

chapterDrawerBtn.addEventListener('click', () => {
  const isOpen = chapterDrawer.classList.contains('is-open');
  toggleDrawer(!isOpen);
});
closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));

scrollRingBtn.addEventListener('click', () => {
  if (window.scrollY >= getTrackMaxScroll() + 80) {
    jumpToProgress(0);
    return;
  }
  const stops = [0.16, 0.29, 0.48, 0.59, 0.73, 0.95];
  const next = stops.find((s) => s > smoothProgress + 0.04);
  if (next !== undefined) {
    jumpToProgress(next);
  } else {
    jumpToAnchor('#about');
  }
});

exploreAboutBtn.addEventListener('click', () => jumpToAnchor('#about'));
backToTopBtn.addEventListener('click', () => jumpToProgress(0));

function openRfqModal(presetSector, presetSpecs) {
  if (presetSector) {
    sectorSelect.value = presetSector;
  }
  if (presetSpecs) {
    specNotes.value = presetSpecs;
  }
  rfqConfirm.hidden = true;
  rfqModal.classList.add('is-open');
  rfqModal.setAttribute('aria-hidden', 'false');
}

function closeRfqModal() {
  rfqModal.classList.remove('is-open');
  rfqModal.setAttribute('aria-hidden', 'true');
}

openRfqBtn.addEventListener('click', () => openRfqModal());
outcomeRfqBtn.addEventListener('click', () => openRfqModal());
footerRfqBtn.addEventListener('click', () => openRfqModal());
closeRfqBtn.addEventListener('click', closeRfqModal);
rfqModal.addEventListener('click', (e) => {
  if (e.target === rfqModal) closeRfqModal();
});

sectorChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    openRfqModal(chip.dataset.sector);
  });
});

modeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    modeButtons.forEach((b) => b.classList.remove('is-selected'));
    btn.classList.add('is-selected');
    selectedMode = btn.dataset.mode || 'Ocean FCL';
  });
});

rfqForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const code = `TRZ-${Math.floor(100000 + Math.random() * 900000)}`;
  rfqRef.textContent = code;

  const summary = [
    `Hello TRADENZA INTERNATIONAL LIMITED,`,
    `RFQ Reference: ${code}`,
    `Sector: ${sectorSelect.value}`,
    `Mode: ${selectedMode}`,
    `Origin: ${originSelect.value}`,
    `Destination: ${destSelect.value}`,
    `Volume: ${loadSelect.value}`,
    `Buyer Email: ${buyerEmail.value}`,
    specNotes.value ? `Specs: ${specNotes.value}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  waDirectLink.href = `https://wa.me/917567180663?text=${encodeURIComponent(summary)}`;
  mailDirectLink.href = `mailto:info@tradenza-international.com?subject=${encodeURIComponent(
    `RFQ ${code} - ${sectorSelect.value}`
  )}&body=${encodeURIComponent(summary)}`;

  rfqConfirm.hidden = false;
});

/* ============================================================================
   CORPORATE HUB: CORRIDORS & DESK FORMS
   ============================================================================ */
// Global Corridors Filter
const corridorBtns = Array.from(document.querySelectorAll('#corridorFilters .filter-chip'));
const corridorCards = Array.from(document.querySelectorAll('#corridorsGrid .corridor-card'));

corridorBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    corridorBtns.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const c = btn.dataset.corridor || 'ALL';
    corridorCards.forEach((card) => {
      card.hidden = c !== 'ALL' && card.dataset.region !== c;
    });
  });
});

// Buyers & Suppliers Desk Tabs + Form Handlers
const deskTabs = Array.from(document.querySelectorAll('.desk-tab'));
const panelBuyers = document.getElementById('panelBuyers');
const panelSuppliers = document.getElementById('panelSuppliers');

function switchDesk(desk) {
  deskTabs.forEach((t) => {
    const active = t.dataset.desk === desk;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  panelBuyers.hidden = desk !== 'buyers';
  panelSuppliers.hidden = desk !== 'suppliers';
}

deskTabs.forEach((t) => {
  t.addEventListener('click', () => switchDesk(t.dataset.desk));
});

document.querySelectorAll('[data-open-desk]').forEach((link) => {
  link.addEventListener('click', () => switchDesk(link.dataset.openDesk));
});

function bindDeskForm(formId, confirmId, label) {
  const form = document.getElementById(formId);
  const box = document.getElementById(confirmId);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const lines = [`Hello Tradenza International (${label}):`];
    for (const [k, v] of data.entries()) {
      if (String(v).trim()) lines.push(`${k}: ${v}`);
    }
    const ref = `TRZ-${Math.floor(100000 + Math.random() * 900000)}`;
    const waHref = `https://wa.me/917567180663?text=${encodeURIComponent(lines.join('\n'))}`;
    box.innerHTML = `✓ Inquiry <strong>${ref}</strong> prepared. <a href="${waHref}" target="_blank" rel="noopener noreferrer">Send directly via WhatsApp (+91 75671 80663) →</a>`;
    box.hidden = false;
  });
}

bindDeskForm('buyerDeskForm', 'buyerConfirm', 'Buyer Requirement');
bindDeskForm('supplierDeskForm', 'supplierConfirm', 'Supplier Partnership');

function updateHUD(p) {
  const hubTop = corporateHub.getBoundingClientRect().top;
  const inHub = hubTop <= 80;

  const dashOffset = RING_CIRCUMFERENCE * (1 - p);
  ringFill.style.strokeDashoffset = String(dashOffset);
  ringArrow.textContent = inHub || p > 0.92 ? '↑' : '↓';

  const isDarkHUD = inHub || (p >= 0.09 && p < 0.81);
  document.body.classList.toggle('theme-dark', isDarkHUD);
  document.body.classList.toggle('theme-light', !isDarkHUD);

  let activeIdx = 0;
  if (inHub) activeIdx = 5;
  else if (p >= 0.82) activeIdx = 4;
  else if (p >= 0.65) activeIdx = 3;
  else if (p >= 0.40) activeIdx = 2;
  else if (p >= 0.22) activeIdx = 1;

  pillButtons.forEach((btn, idx) => {
    btn.classList.toggle('is-active', idx === activeIdx);
  });
}

function render(nowMs) {
  const time = nowMs * 0.001;
  targetProgress = getScrollProgress();
  smoothProgress = lerp(smoothProgress, targetProgress, 0.12);
  if (Math.abs(targetProgress - smoothProgress) < 0.0002) {
    smoothProgress = targetProgress;
  }

  const p = smoothProgress;
  updateHUD(p);

  ctx.clearRect(0, 0, vw, vh);

  const darkRise = smoothstep(0.06, 0.16, p);
  const highwayFade = smoothstep(0.22, 0.28, p) * (1 - smoothstep(0.39, 0.44, p));
  const oceanAlpha = smoothstep(0.38, 0.45, p) * (1 - smoothstep(0.64, 0.69, p));
  const skyAlpha = smoothstep(0.62, 0.67, p) * (1 - smoothstep(0.80, 0.86, p));
  const outcomeBgAlpha = smoothstep(0.80, 0.86, p);

  drawCreamBackdrop(ctx, vw, vh, 1);

  if (p < 0.46) {
    drawDarkHorizon(ctx, vw, vh, darkRise, highwayFade, p);
  }

  // Aspect-ratio-aware layout mode & scaling across TV (4K/1080p), Laptop, iPad, and Mobile
  const isStackedLayout = vw < 900 && vh > 500;
  const landscapeFit = Math.max(0.58, Math.min(vw / 1280, vh / 720, 2.8));
  const portraitFit = Math.max(0.6, Math.min(vw / 520, vh / 840, 1.35));

  const baseTruckScale = isStackedLayout ? portraitFit * 1.12 : landscapeFit * 1.48;
  const sideTruckFadeOut = 1 - smoothstep(0.14, 0.19, p);
  if (sideTruckFadeOut > 0.01) {
    const truckY = lerp(isStackedLayout ? vh * 0.57 : vh * 0.55, vh * 0.39, smoothstep(0.04, 0.14, p));
    const truckX = lerp(vw * 0.5, vw * 0.52, smoothstep(0, 0.14, p));
    drawSideTruck(ctx, truckX, truckY, baseTruckScale, p * 45, sideTruckFadeOut);
  }

  const topTruckIn = smoothstep(0.15, 0.21, p);
  const topTruckOut = 1 - smoothstep(0.39, 0.44, p);
  const topTruckAlpha = topTruckIn * topTruckOut;
  if (topTruckAlpha > 0.01) {
    const rotProgress = smoothstep(0.18, 0.28, p);
    const angle = lerp(-Math.PI * 0.5, 0, rotProgress);
    const truckY = lerp(vh * 0.44, vh * 0.52, rotProgress) - smoothstep(0.35, 0.42, p) * vh * 0.45;
    const highwayTruckScale = isStackedLayout ? portraitFit * 0.72 : landscapeFit * 0.92;
    const scale = lerp(baseTruckScale * 1.02, highwayTruckScale, rotProgress);
    drawTopDownTruck(ctx, vw * 0.5, truckY, scale, angle, topTruckAlpha);
  }

  const shipScale = isStackedLayout ? portraitFit * 0.96 : landscapeFit * 1.32;
  const shipProgress = clamp01((p - 0.38) / 0.30);
  const shipY = lerp(vh * 0.72, vh * 0.24, shipProgress);
  if (oceanAlpha > 0.01) {
    drawOceanBackdrop(ctx, vw, vh, oceanAlpha, time, shipY, shipScale);
    drawContainerShip(ctx, vw * 0.5, shipY, shipScale, oceanAlpha);
  }

  if (skyAlpha > 0.01) {
    const airProgress = clamp01((p - 0.65) / 0.18);
    drawSkyBackdrop(ctx, vw, vh, skyAlpha, time, airProgress);

    const planeScale = isStackedLayout ? portraitFit * 0.92 : landscapeFit * 1.38;
    const planeX = lerp(isStackedLayout ? vw * 0.36 : vw * 0.34, isStackedLayout ? vw * 0.72 : vw * 0.68, airProgress);
    const planeY = lerp(isStackedLayout ? vh * 0.48 : vh * 0.68, isStackedLayout ? vh * 0.26 : vh * 0.30, airProgress);
    const planeAngle = Math.PI * 0.22;
    drawCargoPlane(ctx, planeX, planeY, planeScale, planeAngle, skyAlpha);
  }

  if (outcomeBgAlpha > 0.01) {
    drawCreamBackdrop(ctx, vw, vh, outcomeBgAlpha);
    const stackProgress = smoothstep(0.84, 0.96, p);
    const craneScale = isStackedLayout ? portraitFit * 0.8 : landscapeFit * 1.08;
    const craneX = isStackedLayout ? vw * 0.48 : vw * 0.31;
    const groundY = isStackedLayout ? vh * 0.91 : vh * 0.88;
    drawReachStackerScene(ctx, craneX, groundY, craneScale, stackProgress, outcomeBgAlpha);
  }

  const setLayerState = (el, alpha) => {
    el.style.opacity = String(alpha);
    el.classList.toggle('is-visible', alpha > 0.01);
    el.classList.toggle('is-interactive', alpha > 0.35);
  };

  // Editorial DOM layers
  const heroAlpha = 1 - smoothstep(0.08, 0.15, p);
  setLayerState(layerHero, heroAlpha);
  giantMarquee.style.transform = `translate3d(${-p * vw * 0.9}px, 0, 0)`;
  heroCaptionTop.style.transform = `translate3d(-50%, ${-p * 180}px, 0)`;

  const darkBandAlpha = smoothstep(0.10, 0.16, p) * (1 - smoothstep(0.21, 0.26, p));
  setLayerState(layerDarkBand, darkBandAlpha);
  layerDarkBand.style.transform = `translate3d(0, ${(1 - smoothstep(0.10, 0.16, p)) * 36}px, 0)`;

  const splitIn = smoothstep(0.23, 0.29, p);
  const splitOut = 1 - smoothstep(0.37, 0.42, p);
  const splitAlpha = splitIn * splitOut;
  setLayerState(layerSplitCards, splitAlpha);
  const cardSpread = (1 - splitIn) * 80;
  leftSplitCard.style.transform = `translate3d(${-cardSpread}px, 0, 0)`;
  rightSplitCard.style.transform = `translate3d(${cardSpread}px, 0, 0)`;

  const oceanTitleAlpha = smoothstep(0.41, 0.46, p) * (1 - smoothstep(0.51, 0.56, p));
  setLayerState(layerOceanTitle, oceanTitleAlpha);
  oceanHeadlineWrap.style.transform = `translate3d(0, ${(1 - smoothstep(0.41, 0.47, p)) * 40}px, 0)`;

  const pillarsAlpha = smoothstep(0.54, 0.59, p) * (1 - smoothstep(0.64, 0.69, p));
  setLayerState(layerOceanPillars, pillarsAlpha);
  const pillarSlide = (1 - smoothstep(0.54, 0.59, p)) * 32;
  leftPillar.style.transform = `translate3d(${-pillarSlide}px, 0, 0)`;
  rightPillar.style.transform = `translate3d(${pillarSlide}px, 0, 0)`;

  const airAlpha = smoothstep(0.67, 0.72, p) * (1 - smoothstep(0.79, 0.84, p));
  setLayerState(layerAir, airAlpha);
  airContent.style.transform = `translate3d(0, ${(1 - smoothstep(0.67, 0.72, p)) * 34}px, 0)`;

  const outcomeAlpha = smoothstep(0.83, 0.89, p);
  setLayerState(layerOutcome, outcomeAlpha);
  outcomeHeader.style.transform = `translate3d(${(1 - outcomeAlpha) * -40}px, 0, 0)`;
  outcomeCopyBox.style.transform = `translate3d(0, ${(1 - outcomeAlpha) * 32}px, 0)`;

  requestAnimationFrame(render);
}

requestAnimationFrame(render);

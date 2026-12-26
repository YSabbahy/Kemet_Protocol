type Strand = { baseY: number; amp: number; freq: number; phase: number; speed: number; gold: boolean; alpha: number; dir: number };
type Noise = { x: number; y: number; speed: number; char: string; alpha: number };
export function startIntro(canvas: HTMLCanvasElement, isActive: () => boolean): () => void {
const ctx = canvas.getContext('2d')!;
let W = 0, H = 0, DPR = 1, t = 0, progress = 0, raf = 0;
function drawStars(cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);
  const layers = 4;
  for (let i = 0; i < layers; i++) {
    const radius = (120 + i * 95) * DPR;
    const rot = t * 25e-5 * (i % 2 === 0 ? 1 : -1) + i;
    ctx.save();
    ctx.rotate(rot);
    ctx.beginPath();
    const points = 6;
    for (let p = 0; p <= points; p++) {
      const ang = (p / points) * Math.PI * 2;
      const r = radius * (p % 2 === 0 ? 1 : 0.55);
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r;
      if (p === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(120,150,210,0.16)`;
    ctx.lineWidth = 1 * DPR;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

const glyphChars = ['𓁹', '𓅓', '𓆣', '𓊪', '𓋹', '𓏏', '𓆑', '𓈖', '𓂀', '𓄿', '𓊨', '𓆙'];

function drawGlyphBand() {
  ctx.save();
  ctx.font = `${18 * DPR}px serif`;
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = '#9fb6dd';
  const y = H * 0.42;
  const spacing = 34 * DPR;
  const offset = (t * 0.015) % spacing;
  for (let x = -spacing; x < W + spacing; x += spacing) {
    const idx = Math.floor((x + offset) / spacing) % glyphChars.length;
    ctx.fillText(glyphChars[(idx + glyphChars.length) % glyphChars.length], x - offset, y);
  }
  ctx.restore();
}

let strands: Strand[] = [];

function initStrands() {
  strands = [];
  const count = 34;
  for (let i = 0; i < count; i++) {
    strands.push({
      baseY: H * (0.28 + Math.random() * 0.44),
      amp: (14 + Math.random() * 36) * DPR,
      freq: 0.0014 + Math.random() * 0.0022,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 1.1,
      gold: Math.random() > 0.4,
      alpha: 0.1 + Math.random() * 0.22,
      dir: Math.random() > 0.5 ? 1 : -1,
    });
  }
}


function drawStrands(progress: number) {
  if (progress <= 0.01) return;
  const cx = W / 2;
  const step = 10 * DPR;
  strands.forEach(s => {
    ctx.beginPath();
    let started = false;
    for (let x = 0; x <= W; x += step) {
      const distFromCenter = Math.abs(x - cx) / (W / 2);
      const taper = 0.25 + 0.75 * distFromCenter;
      const wave = Math.sin(x * s.freq + s.phase + t * 0.002 * s.speed * s.dir) * s.amp * taper;
      const pinchY = s.baseY + (H / 2 - s.baseY) * (1 - distFromCenter) * 0.15;
      const y = pinchY + wave;
      if (!started) {
        ctx.moveTo(x, y);
        started = true;
      } else ctx.lineTo(x, y);
    }
    const col = s.gold ? '233,192,99' : '63,169,255';
    ctx.strokeStyle = `rgba(${col},${s.alpha * progress})`;
    ctx.lineWidth = 1.3 * DPR;
    ctx.stroke();
  });
}

const codeChars = '01{}<>/;=+-*ABCDEFXOI#$%_'.split('');

let noiseCols: Noise[] = [];

function initNoise() {
  noiseCols = [];
  const colCount = 22;
  for (let i = 0; i < colCount; i++) {
    const leftSide = i < colCount / 2;
    noiseCols.push({
      x: leftSide ? Math.random() * W * 0.22 : W - Math.random() * W * 0.22,
      y: Math.random() * H,
      speed: 0.4 + Math.random() * 1.2,
      char: leftSide
        ? codeChars[Math.floor(Math.random() * codeChars.length)]
        : glyphChars[Math.floor(Math.random() * glyphChars.length)],
      alpha: 0.08 + Math.random() * 0.18,
    });
  }
}


function drawNoise(progress: number) {
  if (progress <= 0.01) return;
  ctx.save();
  ctx.font = `${12 * DPR}px 'JetBrains Mono', monospace`;
  noiseCols.forEach(n => {
    n.y += n.speed * DPR;
    if (n.y > H) {
      n.y = -20;
      n.char =
        Math.random() > 0.5
          ? codeChars[Math.floor(Math.random() * codeChars.length)]
          : glyphChars[Math.floor(Math.random() * glyphChars.length)];
    }
    ctx.globalAlpha = n.alpha * progress;
    ctx.fillStyle = '#bcd4f5';
    ctx.fillText(n.char, n.x, n.y);
  });
  ctx.restore();
}

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = canvas.width = window.innerWidth * DPR;
  H = canvas.height = window.innerHeight * DPR;
  initStrands(); initNoise();
}
function frame() {
  t += 16;
  ctx.clearRect(0, 0, W, H);
  progress = Math.max(0, Math.min(1, progress + (isActive() ? 0.012 : -0.02)));
  drawStars(W / 2, H * 0.45); drawGlyphBand(); drawStrands(progress); drawNoise(progress);
  raf = requestAnimationFrame(frame);
}
resize(); frame();
window.addEventListener('resize', resize);
return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
}

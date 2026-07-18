const KEMET_ENTERED_KEY = window.KEMET_ENTERED_KEY || 'kemetEntered';

const alreadyEntered = sessionStorage.getItem(KEMET_ENTERED_KEY) === '1';

if (!alreadyEntered) {
  document.documentElement.classList.add('scroll-locked');
}

let muted = false;

let cachedVoices = [];

function loadVoices() {
  return new Promise(resolve => {
    let voices = window.speechSynthesis.getVoices();
    if (voices.length) {
      resolve(voices);
      return;
    }
    window.speechSynthesis.onvoiceschanged = () => resolve(window.speechSynthesis.getVoices());
  });
}

loadVoices().then(v => (cachedVoices = v));

function pickFemaleVoice() {
  if (!cachedVoices.length) cachedVoices = window.speechSynthesis.getVoices();
  const byName = cachedVoices.find(v =>
    /female|zira|samantha|victoria|susan|karen|moira|tessa|google uk english female|google us english/i.test(
      v.name
    )
  );
  if (byName) return byName;
  return cachedVoices.find(v => v.lang && v.lang.startsWith('en')) || cachedVoices[0] || null;
}

function speak(text) {
  if (muted || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickFemaleVoice();
  if (voice) utter.voice = voice;
  utter.rate = 0.92;
  utter.pitch = 1.12;
  utter.volume = 1;
  window.speechSynthesis.speak(utter);
}

const canvas = document.getElementById('bg');

const ctx = canvas.getContext('2d');

let W, H, DPR;

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = canvas.width = window.innerWidth * DPR;
  H = canvas.height = window.innerHeight * DPR;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
}

resize();

window.addEventListener('resize', () => {
  resize();
  initStrands();
});

let mode = 'idle';

let t = 0;

let activeProgress = 0;

let rafId = null;

function drawStars(cx, cy) {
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

let strands = [];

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

initStrands();

function drawStrands(progress) {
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

let noiseCols = [];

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

initNoise();

function drawNoise(progress) {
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

function frame() {
  t += 16;
  ctx.clearRect(0, 0, W, H);
  const cx = W / 2,
    cy = H * 0.45;
  if (mode === 'active' && activeProgress < 1) activeProgress += 0.012;
  if (mode === 'idle' && activeProgress > 0) activeProgress -= 0.02;
  activeProgress = Math.max(0, Math.min(1, activeProgress));
  drawStars(cx, cy);
  drawGlyphBand();
  drawStrands(activeProgress);
  drawNoise(activeProgress);
  rafId = requestAnimationFrame(frame);
}

frame();

if (alreadyEntered && rafId) cancelAnimationFrame(rafId);

const panel = document.getElementById('panel');

const nameInput = document.getElementById('nameInput');

const activeLine = document.getElementById('activeLine');

const flash = document.getElementById('flash');

const restartBtn = document.getElementById('restartBtn');

const idleBlock = panel.querySelector('.idle-block');

const activeBlock = panel.querySelector('.active-block');

const enterBtn = document.getElementById('enterBtn');

const introOverlay = document.getElementById('introOverlay');

const heroSection = document.getElementById('hero');

nameInput.focus();

if (alreadyEntered) {
  introOverlay.style.display = 'none';
  document.documentElement.classList.remove('scroll-locked');
  heroSection.classList.remove('pre-reveal');
  heroSection.classList.add('revealed');
}

const bgMusic = window.KemetMusic.get();

async function activate(rawName) {
  const name = (rawName || 'GUEST').trim().toUpperCase() || 'GUEST';
  flash.classList.add('hit');
  setTimeout(() => flash.classList.remove('hit'), 400);
  if (bgMusic.paused) {
    window.KemetMusic.start();
  }
  mode = 'active';
  panel.classList.add('active');
  idleBlock.classList.add('hidden');
  activeBlock.classList.remove('hidden');
  await new Promise(r => setTimeout(r, 220));
  const fullText = `SYSTEM ACTIVATED. WELCOME,\n${name}.\nKEMET PROTOCOL IS ONLINE.`;
  const spokenText = `System activated. Welcome, ${name}. Kemet Protocol is online.`;
  speak(spokenText);
  await typewrite(activeLine, fullText, 55);
  restartBtn.classList.add('show');
  enterBtn.classList.remove('hidden');
  requestAnimationFrame(() => enterBtn.classList.add('shown'));
}

nameInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') activate(nameInput.value);
});

// Let the "↵ ENTER" hint next to the name field also work with a mouse click
const enterHint = document.querySelector('.enter-hint');
if (enterHint) {
  enterHint.style.cursor = 'pointer';
  enterHint.addEventListener('click', () => {
    activate(nameInput.value);
  });
}

restartBtn.addEventListener('click', () => {
  mode = 'idle';
  panel.classList.remove('active');
  idleBlock.classList.remove('hidden');
  activeBlock.classList.add('hidden');
  nameInput.value = '';
  activeLine.textContent = '';
  restartBtn.classList.remove('show');
  enterBtn.classList.add('hidden');
  enterBtn.classList.remove('shown');
  window.speechSynthesis.cancel();
  setTimeout(() => nameInput.focus(), 300);
});

const muteBtn = document.getElementById('muteBtn');

muteBtn.addEventListener('click', () => {
  muted = !muted;
  muteBtn.textContent = muted ? 'VOICE: OFF' : 'VOICE: ON';
  if (muted) window.speechSynthesis.cancel();
  window.KemetMusic.setMuted(muted);
});

document.addEventListener(
  'click',
  () => {
    if (mode === 'active' && bgMusic.paused && !bgMusic.muted) bgMusic.play().catch(() => {});
  },
  {
    once: true,
  }
);

function stripIds(root) {
  if (root.id) root.removeAttribute('id');
  root.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
}

let doorOpened = false;

function openDoors() {
  if (doorOpened) return;
  doorOpened = true;
  sessionStorage.setItem(KEMET_ENTERED_KEY, '1');
  panel.classList.add('panel-exit');
  const leftWrap = document.createElement('div');
  leftWrap.className = 'door-wrap left-door';
  const rightWrap = document.createElement('div');
  rightWrap.className = 'door-wrap right-door';
  const leftClone = introOverlay.cloneNode(true);
  const rightClone = introOverlay.cloneNode(true);
  leftClone.className = 'door-clone';
  rightClone.className = 'door-clone';
  leftClone.style.position = 'absolute';
  rightClone.style.position = 'absolute';
  stripIds(leftClone);
  stripIds(rightClone);
  leftWrap.appendChild(leftClone);
  rightWrap.appendChild(rightClone);
  document.body.appendChild(leftWrap);
  document.body.appendChild(rightWrap);
  [leftClone, rightClone].forEach(clone => {
    const cloneCanvas = clone.querySelector('canvas');
    if (cloneCanvas) {
      cloneCanvas.width = canvas.width;
      cloneCanvas.height = canvas.height;
      const cctx = cloneCanvas.getContext('2d');
      cctx.drawImage(canvas, 0, 0);
    }
  });
  introOverlay.style.display = 'none';
  if (rafId) cancelAnimationFrame(rafId);
  requestAnimationFrame(() => {
    heroSection.classList.remove('pre-reveal');
    heroSection.classList.add('revealed');
  });
  void leftWrap.offsetWidth;
  requestAnimationFrame(() => {
    leftWrap.classList.add('open');
    rightWrap.classList.add('open');
  });
  leftWrap.addEventListener(
    'transitionend',
    () => {
      leftWrap.remove();
      rightWrap.remove();
      document.documentElement.classList.remove('scroll-locked');
    },
    {
      once: true,
    }
  );
}

enterBtn.addEventListener('click', () => {
  openDoors();
});

// Let "Enter Site" also respond to the keyboard Enter key (not just a mouse click),
// as long as we're past the name step and the button is actually visible.
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && mode === 'active' && !enterBtn.classList.contains('hidden')) {
    e.preventDefault();
    openDoors();
  }
});

const glyphs = '𓀀𓀁𓁐𓂀𓂓𓃀𓃭𓄿𓅓𓅱𓆓𓆑𓇋𓇼𓈖𓈗𓉐𓊃𓊪𓋴𓌃𓍯𓎡𓏏𓏭𓐍';

const digits = '0123456789';

const hieroLayer = document.getElementById('hiero-layer');

const cols = 6;

for (let c = 0; c < cols; c++) {
  const col = document.createElement('div');
  col.className = 'hiero-col';
  col.style.left = c * 16 + 2 + '%';
  let html = '';
  for (let r = 0; r < 22; r++) {
    if (Math.random() < 0.12) {
      html +=
        '<span class="decoded" style="animation-delay:' +
        (Math.random() * 2.4).toFixed(2) +
        's">' +
        digits[Math.floor(Math.random() * digits.length)] +
        '</span>\n';
    } else {
      html += glyphs[Math.floor(Math.random() * glyphs.length)] + '\n';
    }
  }
  col.innerHTML = html;
  const dur = 16 + Math.random() * 10;
  col.style.animationDuration = dur + 's';
  col.style.animationDelay = -Math.random() * dur + 's';
  hieroLayer.appendChild(col);
}

const hudSymbols = ['𓂀', '𓆣', '𓊨', '𓋹'];

const hudEl = document.getElementById('hudGlyph');

let hudIdx = 0;

setInterval(() => {
  hudIdx = (hudIdx + 1) % hudSymbols.length;
  hudEl.textContent = hudSymbols[hudIdx];
}, 3600);

const sparksEl = document.getElementById('sparks');

for (let i = 0; i < 22; i++) {
  const sp = document.createElement('div');
  sp.className = 'spark';
  sp.style.left = 40 + Math.random() * 22 + '%';
  const dur = 3.5 + Math.random() * 3.5;
  sp.style.animationDuration = dur + 's';
  sp.style.animationDelay = Math.random() * dur + 's';
  sp.style.setProperty('--dx', Math.random() * 50 - 25 + 'px');
  sparksEl.appendChild(sp);
}

const syncEl = document.getElementById('syncVal');

const target = 99.8,
  dur1 = 2200,
  start1 = performance.now();

function tickSync(now) {
  const p = Math.min(1, (now - start1) / dur1);
  syncEl.textContent = (target * p).toFixed(1) + '%';
  if (p < 1) requestAnimationFrame(tickSync);
}

requestAnimationFrame(tickSync);

const maskWrap = document.getElementById('maskWrap');

let tiltRaf = null;

heroSection.addEventListener('mousemove', e => {
  const rect = maskWrap.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = (e.clientX - cx) / (rect.width / 2);
  const dy = (e.clientY - cy) / (rect.height / 2);
  const rotY = Math.max(-1, Math.min(1, dx)) * 10;
  const rotX = Math.max(-1, Math.min(1, dy)) * -10;
  if (tiltRaf) cancelAnimationFrame(tiltRaf);
  tiltRaf = requestAnimationFrame(() => {
    maskWrap.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });
});

heroSection.addEventListener('mouseleave', () => {
  maskWrap.style.transform = `rotateX(0deg) rotateY(0deg)`;
});

const kemetFacts = [
  'The Great Pyramid of Giza was the tallest man-made structure on Earth for over 3,800 years, until Lincoln Cathedral surpassed it in 1311 AD.',
  'Ancient Egyptians invented one of the earliest writing systems, hieroglyphics, over 5,000 years ago.',
  'The Rosetta Stone, carved in 196 BC, was the key that let scholars finally decode hieroglyphics in 1822.',
  'Cleopatra VII lived closer in time to the Moon landing than to the construction of the Great Pyramid.',
  'Ancient Egyptian workers who built the pyramids were paid laborers, not slaves, and were fed bread, beer, and meat.',
  'The Egyptians developed one of the first known peace treaties in history, with the Hittites, around 1259 BC.',
  'Mummification could take up to 70 days, involving embalming, drying with natron salt, and careful wrapping in linen.',
  'The Sphinx at Giza is carved from a single mass of limestone and is over 4,500 years old.',
  'Ancient Egyptians used a 365-day calendar, one of the earliest solar calendars in the world.',
  'Egyptian blue, made from sand, copper, and natron, is considered the first synthetic pigment ever created.',
  'The Pyramids of Giza were built with such precision that their sides are aligned to true north within a fraction of a degree.',
  'Tutankhamun’s tomb, discovered in 1922, was one of the few royal tombs found nearly intact.',
];

const kemetFactText = document.getElementById('kemetFactText');

const kemetFactIdx = document.getElementById('kemetFactIdx');

const factNextBtn = document.getElementById('factNextBtn');

let factHistory = [];

function nextFactIndex() {
  if (kemetFacts.length <= 1) return 0;
  let idx;
  do {
    idx = Math.floor(Math.random() * kemetFacts.length);
  } while (idx === factHistory[factHistory.length - 1]);
  return idx;
}

async function showFact() {
  const idx = nextFactIndex();
  factHistory.push(idx);
  if (kemetFactIdx) kemetFactIdx.textContent = 'FILE ' + String(idx + 1).padStart(2, '0');
  if (kemetFactText) await typewrite(kemetFactText, kemetFacts[idx], 16);
}

if (kemetFactText) showFact();

if (factNextBtn) {
  factNextBtn.addEventListener('click', () => {
    factNextBtn.classList.add('spin');
    setTimeout(() => factNextBtn.classList.remove('spin'), 500);
    showFact();
  });
}

const timelineItems = document.querySelectorAll('.timeline-item');

if (timelineItems.length && 'IntersectionObserver' in window) {
  const timelineObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          timelineObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.3,
      rootMargin: '0px 0px -40px 0px',
    }
  );
  timelineItems.forEach(item => timelineObserver.observe(item));
} else {
  timelineItems.forEach(item => item.classList.add('revealed'));
}

const ARCHIVE_DATA = [
  {
    slug: 'sphinx',
    num: '01',
    glyph: '𓁹',
    img: 'images/pexels-fabio-minetto-293441501-17991670 (1).webp',
    alt: 'The Great Sphinx of Giza',
    title: 'THE GREAT SPHINX',
    cardDate: 'c. 2500 BCE — Giza',
    cardDesc:
      'Carved from a single limestone ridge, it has watched over Giza for more than 4,500 years — its missing nose still debated today.',
    lead: "Real system file, decoded from the historical record.\n\nA single ridge of limestone, carved into a reclining lion with a\npharaoh's face, has watched over the Giza plateau for roughly\nforty-five centuries. No one alive remembers who gave the order.",
    facts: [
      ['PERIOD', 'c. 2500 BCE — Old Kingdom'],
      ['LOCATION', 'Giza Plateau, Egypt'],
      ['MATERIAL', 'Single limestone bedrock outcrop'],
      ['DIMENSIONS', '~73 m long, ~20 m tall'],
      ['STATUS', 'Largest monolithic statue on Earth'],
    ],
    sections: [
      [
        'The Body of a Lion, the Face of a King',
        "The Sphinx pairs a lion's body with a human head, most likely carved in the likeness of the pharaoh Khafre, whose pyramid and valley temple sit beside it. Rather than being assembled from blocks, the entire figure was cut directly out of the plateau's natural limestone ridge, then finished with quarried blocks for details like the paws.",
      ],
      [
        'The Missing Nose',
        "The nose has been gone for centuries, and nobody knows for certain how it was lost. A popular story blames Napoleon's soldiers using it for target practice, but sketches made before Napoleon ever reached Egypt already show it missing. Other accounts point to deliberate damage in the medieval period; erosion may have played a part too. The true cause is still debated.",
      ],
      [
        'Buried in Sand, Again and Again',
        'Desert sand crept up around the Sphinx for most of its history, at times burying it up to the neck. It was cleared and reburied repeatedly across the centuries — including an attempt by a young Thutmose IV, commemorated on a stone slab between its paws — before a thorough 20th-century excavation finally uncovered it for good.',
      ],
    ],
  },
  {
    slug: 'mask',
    num: '02',
    glyph: '𓊨',
    img: 'images/pexels-aymansm-34784469 (1).webp',
    alt: "Tutankhamun's golden burial mask",
    title: "TUTANKHAMUN'S MASK",
    cardDate: 'c. 1323 BCE — found 1922',
    cardDesc:
      "Solid gold and lapis lazuli, sealed in the dark for over 3,000 years until Howard Carter's excavation brought it into the light.",
    lead: 'Real system file, decoded from the historical record.\n\nSealed in the dark for over three thousand years, this mask covered the face\nof a teenage pharaoh — until one November day in 1922, when a flickering\ncandle finally caught the glint of gold.',
    facts: [
      ['PERIOD', 'c. 1323 BCE'],
      ['DISCOVERED', '1922, by Howard Carter'],
      ['MATERIAL', 'Solid gold, lapis lazuli, carnelian, glass'],
      ['WEIGHT', '~10.23 kg of gold'],
      ['HOME', 'Egyptian Museum collection, Cairo'],
    ],
    sections: [
      [
        "A Boy King's Burial",
        'Tutankhamun took the throne around age nine and died before turning twenty. His tomb was modest by pharaonic standards, likely never meant for a king — but that very obscurity is why it survived: unlike the grander tombs around it, it was never seriously looted.',
      ],
      [
        "Howard Carter's Discovery",
        "Archaeologist Howard Carter had searched the Valley of the Kings for years before his team uncovered a hidden staircase in November 1922. Peering through a small hole into the antechamber by candlelight, Carter famously described seeing 'wonderful things' — the mask itself was found resting directly over the mummy's head and shoulders.",
      ],
      [
        'Gold and Lapis',
        'The mask was hammered from two sheets of solid gold and fused together, then inlaid with lapis lazuli, carnelian, quartz, obsidian, and colored glass to render the striped nemes headcloth, the braided false beard, and the cobra and vulture emblems of Upper and Lower Egypt.',
      ],
    ],
  },
  {
    slug: 'pyramids',
    num: '03',
    glyph: '𓊪',
    img: 'images/abdelrhman-allam-QWVRtZuRFhg-unsplash.webp',
    alt: 'The Pyramids of Giza',
    title: 'PYRAMIDS OF GIZA',
    cardDate: 'c. 2560 BCE — Giza',
    cardDesc:
      'Built from roughly 2.3 million blocks for Pharaoh Khufu, it held the record for tallest man-made structure for nearly 3,800 years.',
    lead: 'Real system file, decoded from the historical record.\n\nThree pyramids, one plateau, and roughly 4,600 years of standing exactly\nwhere they were placed. The largest of them held a world record longer than\nalmost anything else humans have ever built.',
    facts: [
      ['PERIOD', 'c. 2560 BCE — Old Kingdom'],
      ['LOCATION', 'Giza Plateau, Egypt'],
      ['BUILT FOR', 'Pharaoh Khufu (Great Pyramid)'],
      ['BLOCKS', '~2.3 million limestone & granite blocks'],
      ['RECORD', 'Tallest man-made structure for ~3,800 years'],
    ],
    sections: [
      [
        'Built for Eternity',
        'The Great Pyramid was raised as a tomb for the pharaoh Khufu, with its two smaller companions built for later rulers of his line. Originally cased in polished white limestone, it would have gleamed across the desert — most of that outer casing was later stripped away for other buildings.',
      ],
      [
        'How It Was Built',
        "Exactly how ancient builders moved and stacked millions of multi-ton blocks without modern machinery is still studied today. Archaeological evidence — including a nearby workers' village — points to a large, organized, and reasonably well-fed labor force rather than the enslaved masses of popular myth, using ramps, sledges, and levers.",
      ],
      [
        'Tallest Structure for Nearly 4,000 Years',
        "At roughly 146.6 meters when finished (erosion and lost casing have brought it down to about 138.5 meters today), the Great Pyramid held the record for tallest human-made structure on Earth for close to 3,800 years, until England's Lincoln Cathedral surpassed it in the 14th century.",
      ],
    ],
  },
  {
    slug: 'rosetta',
    num: '04',
    glyph: '𓏏',
    img: 'images/images (2).webp',
    alt: 'The Rosetta Stone',
    title: 'THE ROSETTA STONE',
    cardDate: '196 BCE — found 1799',
    cardDesc:
      'Carved in three scripts, this decree became the exact key that finally cracked hieroglyphics open in 1822 — fitting, for this archive.',
    lead: "Real system file, decoded from the historical record.\n\nA routine administrative decree, carved in three scripts, sat forgotten for\nnearly two thousand years — until it became the single key that reopened a\ncivilization's entire written language.",
    facts: [
      ['CARVED', '196 BCE'],
      ['REDISCOVERED', '1799, near Rosetta'],
      ['MATERIAL', 'Granodiorite stele'],
      ['SCRIPTS', 'Hieroglyphic, Demotic, Ancient Greek'],
      ['HOME', 'British Museum, London (since 1802)'],
    ],
    sections: [
      [
        'A Priestly Decree',
        "The stone records a fairly ordinary decree issued by a council of priests honoring the young pharaoh Ptolemy V. What made it extraordinary wasn't its content, but its form: the same text repeated in three different scripts, so it could be read across Egypt's languages of the day.",
      ],
      [
        "Found by Napoleon's Soldiers",
        "French soldiers rebuilding a fort near the town of Rosetta unearthed the slab in 1799, during Napoleon's Egyptian campaign. After the French surrender it passed to the British under treaty terms and has been housed in the British Museum since 1802.",
      ],
      [
        'The Key That Opened Hieroglyphics',
        'Because the same passage appeared in Greek — a language scholars could already read — the stone gave linguists a way in. It took over two decades of work before Jean-François Champollion published the breakthrough in 1822, finally cracking a script that had been unreadable for centuries.',
      ],
    ],
  },
  {
    slug: 'karnak',
    num: '05',
    glyph: '𓆣',
    img: 'images/pexels-yigithan02-5572502.webp',
    alt: 'Karnak Temple complex',
    title: 'KARNAK TEMPLE',
    cardDate: 'c. 2055 BCE – 100 CE',
    cardDesc:
      'Expanded by dozens of pharaohs across more than 2,000 years, Karnak grew into the largest religious complex ever built.',
    lead: 'Real system file, decoded from the historical record.\n\nNo single pharaoh built Karnak. Dozens did, across more than two thousand\nyears, each adding onto the last — until it grew into the largest religious\ncomplex ever constructed.',
    facts: [
      ['PERIOD', 'c. 2055 BCE – 100 CE'],
      ['LOCATION', 'Luxor, Egypt (ancient Thebes)'],
      ['DEDICATED TO', 'Primarily the god Amun-Ra'],
      ['SIZE', '~200 acres of temples, halls & shrines'],
      ['BUILDERS', 'Expanded by 30+ pharaohs over time'],
    ],
    sections: [
      [
        'Two Thousand Years in the Making',
        'Karnak began modestly in the Middle Kingdom and was continually expanded through the New Kingdom and into the Greco-Roman period. Each ruler tended to add their own gate, hall, or shrine, layering roughly two millennia of architecture and ambition onto the same sacred ground.',
      ],
      [
        'The Great Hypostyle Hall',
        "The complex's most famous space is a forest of 134 massive stone columns, some over 20 meters tall, originally roofed and painted in vivid colors. Walking through it was meant to feel like entering a world built for gods, not people.",
      ],
      [
        'A City of Temples',
        "Karnak isn't a single building but an entire precinct — temples to Amun, Mut, and Montu, sacred lakes, obelisks, and processional avenues lined with sphinxes, all connected and expanded generation after generation.",
      ],
    ],
  },
  {
    slug: 'abu-simbel',
    num: '06',
    glyph: '𓅓',
    img: 'images/pexels-keeper-6322875.webp',
    alt: 'Abu Simbel temple',
    title: 'ABU SIMBEL',
    cardDate: 'c. 1264 BCE — moved 1968',
    cardDesc:
      'Carved into a mountainside for Ramesses II, the entire temple was cut apart and relocated block-by-block to escape the rising Nile.',
    lead: 'Real system file, decoded from the historical record.\n\nCarved directly into a mountainside for a pharaoh who never lacked for\nconfidence, the entire temple was later cut apart and reassembled elsewhere\nto escape a rising lake.',
    facts: [
      ['PERIOD', 'c. 1264 BCE'],
      ['BUILT FOR', 'Ramesses II and Queen Nefertari'],
      ['LOCATION', 'Nubia, southern Egypt'],
      ['RELOCATED', '1968, block by block'],
      ['FEATURE', 'Sunlight aligns with the sanctuary twice a year'],
    ],
    sections: [
      [
        'Carved Into a Mountain',
        'Rather than building upward, Ramesses II had two temples cut directly into a sandstone cliff — the larger one fronted by four seated colossi of himself, each over 20 meters tall, with a smaller temple beside it honoring Nefertari.',
      ],
      [
        'Saved from the Flood',
        'Construction of the Aswan High Dam in the 1960s threatened to submerge the temples under the rising waters of Lake Nasser. In a UNESCO-led rescue operation, engineers cut the entire monument into more than a thousand blocks and reassembled it on higher ground in 1968, inside an artificial mountain.',
      ],
      [
        'The Sun Festival',
        'The temple was aligned so that, twice a year, sunlight travels down the entire corridor to illuminate statues deep in the inner sanctuary — a piece of astronomical precision built into the design more than 3,000 years ago.',
      ],
    ],
  },
];

const viewProject = document.getElementById('viewProject');

const viewArchives = document.getElementById('viewArchives');

const viewArchiveDetail = document.getElementById('viewArchiveDetail');

const homePreviews = document.getElementById('homePreviews');

const projectLeadEl = document.getElementById('projectLeadText');

const archivesLeadEl = document.getElementById('archivesLeadText');

const archiveDetailInner = document.getElementById('archiveDetailInner');

const viewContact = document.getElementById('viewContact');

const contactLeadEl = document.getElementById('contactLeadText');

const contactLeadText =
  'Open a channel — pick whichever route fits, or send a direct\n' +
  'transmission below.\n\n' +
  'All routes reach the same place.';

let contactTyped = false;

let contactCardsBound = false;

const viewCapabilities = document.getElementById('viewCapabilities');

const capsLeadEl = document.getElementById('capsLeadText');

const capsLeadText =
  'Real system figures, decoded from the historical record.\n\n' +
  'Every number below is documented — scale, precision, and scope,\n' +
  'the measurable side of what this civilization actually built.';

let capsTyped = false;

let capsBound = false;

const CAPS_FACTS = [
  "The Great Pyramid's base is level to within about 2 centimeters across its entire 230-meter span.",
  'Medical papyri from ancient Egypt describe over 200 diseases along with their treatments and prognoses.',
  'Pyramid workers were organized into named labor gangs, such as "Friends of Khufu" — not slaves, as long assumed.',
  'It took roughly 3,000 years for hieroglyphics to fall out of use, and less than 200 years for them to be forgotten and then decoded again.',
  'The Great Sphinx is carved from a single limestone ridge over 73 meters long and 20 meters high.',
  "Karnak's Hypostyle Hall alone covers more ground than most entire ancient temples elsewhere in the world.",
  'Obelisks were quarried, carved, and inscribed from one continuous block — no seams, no joints.',
  "Abu Simbel's inner sanctuary is lit by sunlight only twice a year, a piece of astronomical precision built into the design over 3,000 years ago.",
];

let capsFactIdx = -1;

const projectLeadText =
  'KEMET 2099 reconstructs ancient Egypt as if recovered from a future archive.\n\n' +
  'Every artifact you find here is real, drawn from the historical record.\n' +
  'Only the interface is imagined — a system built to decode, catalogue,\n' +
  'and present a civilization that has already survived five thousand years.';

const archivesLeadText =
  'Real system files, decoded from the historical record.\n\n' +
  'Every artifact below is real — its dates, location, and discovery\n' +
  'drawn from documented history. Open a file to see the full record.';

let projectTyped = false;

let archivesTyped = false;

let currentDetailSlug = null;

function setActiveNav(view) {
  document.querySelectorAll('.nav-link[data-view]').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-view') === view);
  });
}

function hideAllViews() {
  heroSection.classList.add('hidden');
  if (homePreviews) homePreviews.classList.add('hidden');
  if (viewProject) viewProject.classList.add('hidden');
  if (viewArchives) viewArchives.classList.add('hidden');
  if (viewArchiveDetail) viewArchiveDetail.classList.add('hidden');
  if (viewContact) viewContact.classList.add('hidden');
  if (viewCapabilities) viewCapabilities.classList.add('hidden');
}

function showHomeView() {
  hideAllViews();
  heroSection.classList.remove('hidden');
  if (homePreviews) homePreviews.classList.remove('hidden');
  document.title = 'Kemet Protocol';
  history.replaceState(null, '', 'index.html');
  window.scrollTo({
    top: 0,
    behavior: 'auto',
  });
  setActiveNav('home');
}

function showProjectView() {
  hideAllViews();
  if (viewProject) viewProject.classList.remove('hidden');
  document.title = 'The Project — Kemet Protocol';
  history.replaceState(null, '', '#project');
  window.scrollTo({
    top: 0,
    behavior: 'auto',
  });
  setActiveNav('project');
  if (!projectTyped && projectLeadEl) {
    projectTyped = true;
    typewrite(projectLeadEl, projectLeadText, 18);
  }
}

function showArchivesView() {
  hideAllViews();
  if (viewArchives) viewArchives.classList.remove('hidden');
  document.title = 'Data Archives — Kemet Protocol';
  history.replaceState(null, '', '#archives');
  window.scrollTo({
    top: 0,
    behavior: 'auto',
  });
  setActiveNav('archives');
  currentDetailSlug = null;
  if (!archivesTyped && archivesLeadEl) {
    archivesTyped = true;
    typewrite(archivesLeadEl, archivesLeadText, 18);
  }
}

function showContactView() {
  hideAllViews();
  if (viewContact) viewContact.classList.remove('hidden');
  document.title = 'Contact — Kemet Protocol';
  history.replaceState(null, '', '#contact');
  window.scrollTo({
    top: 0,
    behavior: 'auto',
  });
  setActiveNav('contact');
  if (!contactTyped && contactLeadEl) {
    contactTyped = true;
    typewrite(contactLeadEl, contactLeadText, 18);
  }
  const cardEls = document.querySelectorAll('#contactGrid .contact-card');
  if ('IntersectionObserver' in window && cardEls.length) {
    const cardObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            cardObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );
    cardEls.forEach(el => cardObserver.observe(el));
  } else {
    cardEls.forEach(el => el.classList.add('revealed'));
  }
  if (!contactCardsBound) {
    contactCardsBound = true;
    const CONTACT_EMAIL = 'yh1410@fayoum.edu.eg';
    const form = document.getElementById('contactForm');
    const status = document.getElementById('contactStatus');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        const subject = 'Kemet Protocol — message from ' + (name || 'a visitor');
        const body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
        const mailtoLink =
          'mailto:' +
          CONTACT_EMAIL +
          '?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(body);
        status.textContent = 'OPENING YOUR EMAIL APP…';
        window.location.href = mailtoLink;
        setTimeout(() => {
          status.textContent = 'If nothing opened, email ' + CONTACT_EMAIL + ' directly.';
        }, 1200);
      });
    }
  }
}

function formatCapsNum(n) {
  return n.toLocaleString('en-US');
}

function capsCountUp(el) {
  const target = parseInt(el.getAttribute('data-target'), 10) || 0;
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 1400;
  const start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = formatCapsNum(Math.round(target * eased)) + (t >= 1 ? suffix : '');
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function showNextCapsFact() {
  const capsFactTextEl = document.getElementById('capsFactText');
  const capsFactIdxEl = document.getElementById('capsFactIdx');
  const capsFactNextBtn = document.getElementById('capsFactNextBtn');
  let next;
  do {
    next = Math.floor(Math.random() * CAPS_FACTS.length);
  } while (next === capsFactIdx && CAPS_FACTS.length > 1);
  capsFactIdx = next;
  if (capsFactIdxEl) capsFactIdxEl.textContent = 'FILE ' + String(capsFactIdx + 1).padStart(2, '0');
  if (capsFactNextBtn) {
    capsFactNextBtn.classList.add('spin');
    setTimeout(() => capsFactNextBtn.classList.remove('spin'), 500);
  }
  if (capsFactTextEl && typeof typewrite === 'function') {
    typewrite(capsFactTextEl, CAPS_FACTS[capsFactIdx], 16);
  }
}

function showCapabilitiesView() {
  hideAllViews();
  if (viewCapabilities) viewCapabilities.classList.remove('hidden');
  document.title = 'Capabilities — Kemet Protocol';
  history.replaceState(null, '', '#capabilities');
  window.scrollTo({
    top: 0,
    behavior: 'auto',
  });
  setActiveNav('capabilities');
  if (!capsTyped && capsLeadEl) {
    capsTyped = true;
    typewrite(capsLeadEl, capsLeadText, 18);
  }
  const statEls = document.querySelectorAll('#capsStats b[data-target]');
  if ('IntersectionObserver' in window && statEls.length) {
    const statsObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            capsCountUp(entry.target);
            statsObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.4,
      }
    );
    statEls.forEach(el => statsObserver.observe(el));
  } else {
    statEls.forEach(capsCountUp);
  }
  const cardEls = document.querySelectorAll('.caps-card');
  if ('IntersectionObserver' in window && cardEls.length) {
    const cardObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            cardObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );
    cardEls.forEach(el => cardObserver.observe(el));
  } else {
    cardEls.forEach(el => el.classList.add('revealed'));
  }
  if (!capsBound) {
    capsBound = true;
    const tabs = document.querySelectorAll('.caps-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const cat = tab.getAttribute('data-cat');
        document.querySelectorAll('.caps-card').forEach(card => {
          const show = cat === 'all' || card.getAttribute('data-cat') === cat;
          card.classList.toggle('hidden-cat', !show);
          if (show) card.classList.add('revealed');
        });
      });
    });
    const capsFactNextBtn = document.getElementById('capsFactNextBtn');
    if (capsFactNextBtn) capsFactNextBtn.addEventListener('click', showNextCapsFact);
    showNextCapsFact();
  }
}

function renderArchiveDetail(entry) {
  const factsHtml = entry.facts
    .map(
      ([k, v]) =>
        `<div class="data-row"><span class="k">${k}</span><span class="v">${v}</span></div>`
    )
    .join('');
  const sectionsHtml = entry.sections
    .map(([h, p]) => `<div class="page-section"><h2>${h}</h2><p>${p}</p></div>`)
    .join('');
  archiveDetailInner.innerHTML = `\n    <div class="page-eyebrow">\n      <span>SYSTEM // ARCHIVE_FILE_${entry.num}</span>\n      <span class="line"></span>\n    </div>\n    <h1 class="page-title">${entry.title}</h1>\n    <p id="archiveDetailLeadText" class="page-lead"><span class="cursor"></span></p>\n    <div class="archive-card-img" style="margin-bottom:44px; border:1px solid rgba(99,212,242,0.22);">\n      <span class="archive-card-glyph" aria-hidden="true">${entry.glyph}</span>\n      <img src="${entry.img}" alt="${entry.alt}" loading="lazy" onerror="this.style.display='none'">\n    </div>\n    <div class="data-strip">${factsHtml}</div>\n    ${sectionsHtml}\n    <a href="archives.html" data-view="archives" class="page-cta">&larr; Back to Data Archives</a>\n  `;
}

function showArchiveDetailView(slug) {
  const entry = ARCHIVE_DATA.find(a => a.slug === slug);
  if (!entry) {
    showArchivesView();
    return;
  }
  hideAllViews();
  if (viewArchiveDetail) viewArchiveDetail.classList.remove('hidden');
  document.title = entry.title + ' — Kemet Protocol';
  history.replaceState(null, '', '#archive-' + slug);
  window.scrollTo({
    top: 0,
    behavior: 'auto',
  });
  setActiveNav('archives');
  if (currentDetailSlug !== slug) {
    currentDetailSlug = slug;
    renderArchiveDetail(entry);
    const leadEl = document.getElementById('archiveDetailLeadText');
    if (leadEl) typewrite(leadEl, entry.lead, 18);
  }
}

function navigateTo(view) {
  if (view === 'home') return showHomeView();
  if (view === 'project') return showProjectView();
  if (view === 'archives') return showArchivesView();
  if (view === 'contact') return showContactView();
  if (view === 'capabilities') return showCapabilitiesView();
  if (view.indexOf('archive-') === 0) {
    return showArchiveDetailView(view.slice('archive-'.length));
  }
}

document.addEventListener('click', e => {
  const link = e.target.closest('[data-view]');
  if (!link) return;
  const view = link.getAttribute('data-view');
  if (
    view !== 'project' &&
    view !== 'home' &&
    view !== 'archives' &&
    view !== 'contact' &&
    view !== 'capabilities' &&
    view.indexOf('archive-') !== 0
  )
    return;
  e.preventDefault();
  navigateTo(view);
});

function routeFromHash() {
  const hash = location.hash.replace(/^#/, '');
  if (!hash) return;
  if (
    hash === 'project' ||
    hash === 'archives' ||
    hash === 'contact' ||
    hash === 'capabilities' ||
    hash.indexOf('archive-') === 0
  ) {
    navigateTo(hash);
  }
}

if (location.hash) {
  if (alreadyEntered) {
    routeFromHash();
  } else {
    enterBtn.addEventListener('click', () => setTimeout(routeFromHash, 1200), {
      once: true,
    });
  }
}

window.addEventListener('popstate', routeFromHash);

(function () {
  var toggle = document.getElementById('kchatToggle');
  var panel = document.getElementById('kchatPanel');
  var closeBtn = document.getElementById('kchatClose');
  var body = document.getElementById('kchatBody');
  var form = document.getElementById('kchatForm');
  var input = document.getElementById('kchatInput');
  var quick = document.getElementById('kchatQuick');
  if (!toggle || !panel || !form) return;
  var opened = false;
  var greeted = false;
  function scrollToEnd() {
    body.scrollTop = body.scrollHeight;
  }
  function addMsg(text, who) {
    var el = document.createElement('div');
    el.className = 'kchat-msg ' + (who === 'user' ? 'user' : 'bot');
    el.textContent = text;
    body.appendChild(el);
    scrollToEnd();
    return el;
  }
  function addTypedMsg(text) {
    var el = addMsg('', 'bot');
    if (typeof typewrite === 'function') {
      typewrite(el, text, 14).then(scrollToEnd);
    } else {
      el.textContent = text;
    }
  }
  var KB = [
    {
      keys: ['project', 'مشروع'],
      a: 'This is Kemet 2099 — a fictional interface built over real Egyptian history. Every artifact is real; the terminal aesthetic around it is imagined. Check THE PROJECT page for the full story.',
    },
    {
      keys: ['pyramid', 'giza', 'هرم'],
      a: 'The Pyramids of Giza were built c. 2560 BCE from roughly 2.3 million blocks for Pharaoh Khufu, and held the tallest-man-made-structure record for nearly 3,800 years. Full file in DATA ARCHIVES.',
    },
    {
      keys: ['sphinx', 'ابو الهول'],
      a: 'The Great Sphinx is carved from a single limestone ridge, watching over Giza for more than 4,500 years — its missing nose is still debated. See DATA ARCHIVES for the full file.',
    },
    {
      keys: ['mask', 'tutankhamun', 'king tut', 'قناع'],
      a: "Tutankhamun's golden burial mask (c. 1323 BCE) was sealed in the dark for over 3,000 years until Howard Carter's 1922 excavation. Open the file in DATA ARCHIVES.",
    },
    {
      keys: ['rosetta'],
      a: "The Rosetta Stone (196 BCE, found 1799) is inscribed in three scripts — it's the exact key that cracked hieroglyphics open in 1822.",
    },
    {
      keys: ['karnak'],
      a: 'Karnak Temple was expanded by dozens of pharaohs across more than 2,000 years, growing into the largest religious complex ever built.',
    },
    {
      keys: ['abu simbel'],
      a: 'Abu Simbel was carved into a mountainside for Ramesses II, then cut apart and relocated block-by-block in 1968 to escape the rising Nile.',
    },
    {
      keys: ['capabilit', 'stat', 'number', 'figure'],
      a: 'The CAPABILITIES page has the numbers behind the artifacts — years documented, block counts, hieroglyphic signs, and more, all from the historical record.',
    },
    {
      keys: ['contact', 'email', 'whatsapp', 'linkedin', 'github', 'تواصل'],
      a: "Head to the CONTACT page — you'll find WhatsApp, LinkedIn, and GitHub links there, plus a message form.",
    },
    {
      keys: ['who made', 'who built this site', 'developer', 'creator'],
      a: 'This site was built as an interactive showcase of ancient Egyptian history — check the CONTACT page to reach the person behind it.',
    },
    {
      keys: ['hi', 'hello', 'hey', 'مرحبا', 'اهلا', 'السلام'],
      a: "Hey! I'm KEMET AI. Ask me about the pyramids, the sphinx, the mask, the Rosetta Stone, Karnak, Abu Simbel, or how to get in touch.",
    },
  ];
  function matchesKey(q, key) {
    var k = key.toLowerCase();
    var isSingleLatinWord = /^[a-z]+$/.test(k);
    if (!isSingleLatinWord) return q.indexOf(k) !== -1;
    if (k.length <= 3) {
      var strict = new RegExp('\\b' + k + '\\b', 'i');
      return strict.test(q);
    }
    var prefix = new RegExp('\\b' + k, 'i');
    return prefix.test(q);
  }
  function answerKemetAI(question) {
    var q = question.toLowerCase();
    for (var i = 0; i < KB.length; i++) {
      for (var j = 0; j < KB[i].keys.length; j++) {
        if (matchesKey(q, KB[i].keys[j])) return KB[i].a;
      }
    }
    return "I don't have a decoded file on that yet — try asking about the pyramids, the sphinx, the mask, Karnak, Abu Simbel, the Rosetta Stone, or how to reach the site owner via the CONTACT page.";
  }
  function handleQuestion(q) {
    if (!q) return;
    addMsg(q, 'user');
    input.value = '';
    setTimeout(function () {
      addTypedMsg(answerKemetAI(q));
    }, 350);
  }
  toggle.addEventListener('click', function () {
    opened = !opened;
    panel.classList.toggle('open', opened);
    if (opened && !greeted) {
      greeted = true;
      addTypedMsg(
        'Welcome to the KEMET Neural Archive. Ask me about any artifact, or use CONTACT to reach a human.'
      );
    }
    if (opened) input.focus();
  });
  closeBtn.addEventListener('click', function () {
    opened = false;
    panel.classList.remove('open');
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    handleQuestion(input.value.trim());
  });
  if (quick) {
    quick.querySelectorAll('button[data-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleQuestion(btn.getAttribute('data-q'));
      });
    });
  }
})();

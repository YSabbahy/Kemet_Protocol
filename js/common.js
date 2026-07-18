window.KEMET_ENTERED_KEY = 'kemetEntered';

(function initCursorTrail() {
  const trailCanvas = document.getElementById('cursorTrail');
  if (!trailCanvas) return;
  const trailCtx = trailCanvas.getContext('2d');
  let trailDPR = 1;
  function resizeTrail() {
    trailDPR = Math.min(window.devicePixelRatio || 1, 2);
    trailCanvas.width = window.innerWidth * trailDPR;
    trailCanvas.height = window.innerHeight * trailDPR;
    trailCanvas.style.width = window.innerWidth + 'px';
    trailCanvas.style.height = window.innerHeight + 'px';
  }
  resizeTrail();
  window.addEventListener('resize', resizeTrail);
  let trailPoints = [];
  window.addEventListener('mousemove', e => {
    trailPoints.push({
      x: e.clientX,
      y: e.clientY,
      life: 1,
    });
    if (trailPoints.length > 26) trailPoints.shift();
  });
  window.addEventListener('mouseleave', () => {
    trailPoints = [];
  });
  function drawTrail() {
    trailCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
    trailCtx.save();
    trailCtx.scale(trailDPR, trailDPR);
    trailCtx.lineCap = 'round';
    trailCtx.lineJoin = 'round';
    for (let i = 0; i < trailPoints.length; i++) trailPoints[i].life *= 0.9;
    trailPoints = trailPoints.filter(p => p.life > 0.04);
    for (let i = 1; i < trailPoints.length; i++) {
      const p0 = trailPoints[i - 1];
      const p1 = trailPoints[i];
      const alpha = p1.life * 0.65;
      trailCtx.strokeStyle = `rgba(233,192,99,${alpha})`;
      trailCtx.lineWidth = 2.6 * p1.life + 0.5;
      trailCtx.shadowBlur = 10;
      trailCtx.shadowColor = 'rgba(233,192,99,0.75)';
      trailCtx.beginPath();
      trailCtx.moveTo(p0.x, p0.y);
      trailCtx.lineTo(p1.x, p1.y);
      trailCtx.stroke();
    }
    trailCtx.restore();
    requestAnimationFrame(drawTrail);
  }
  drawTrail();
})();

function typewrite(el, text, speed = 28) {
  el.textContent = '';
  let i = 0;
  return new Promise(resolve => {
    const iv = setInterval(() => {
      el.textContent = text.slice(0, i + 1);
      i++;
      if (i >= text.length) {
        clearInterval(iv);
        resolve();
      }
    }, speed);
  });
}

(function initNavbar() {
  const nav = document.getElementById('siteNav');
  if (!nav) return;
  const current = location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => links.classList.remove('open'));
    });
  }
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, {
    passive: true,
  });
  onScroll();
  const navRestart = document.getElementById('navRestart');
  if (navRestart) {
    navRestart.addEventListener('click', e => {
      e.preventDefault();
      sessionStorage.removeItem(window.KEMET_ENTERED_KEY || 'kemetEntered');
      window.location.href = 'index.html';
    });
  }
})();

window.KemetMusic = (function () {
  const STATE_KEY = 'kemetMusicState';
  const MUSIC_SRC = 'Arabian_Nights.mp3';
  const DEFAULT_VOLUME = 0.19;
  let el = null;
  let saveTimer = null;
  let fadeRAF = null;
  function fadeVolume(audio, target, duration, onDone) {
    if (fadeRAF) cancelAnimationFrame(fadeRAF);
    const start = audio.volume;
    const startTime = performance.now();
    if (duration <= 0 || start === target) {
      audio.volume = target;
      if (onDone) onDone();
      return;
    }
    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      audio.volume = start + (target - start) * t;
      if (t < 1) {
        fadeRAF = requestAnimationFrame(step);
      } else {
        fadeRAF = null;
        if (onDone) onDone();
      }
    }
    fadeRAF = requestAnimationFrame(step);
  }
  function getEl() {
    if (el) return el;
    el = document.getElementById('bgMusic');
    if (!el) {
      el = document.createElement('audio');
      el.id = 'bgMusic';
      el.src = MUSIC_SRC;
      el.loop = true;
      el.preload = 'auto';
      document.body.appendChild(el);
    }
    return el;
  }
  function readState() {
    try {
      return JSON.parse(localStorage.getItem(STATE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function save() {
    if (!el) return;
    try {
      localStorage.setItem(
        STATE_KEY,
        JSON.stringify({
          playing: !el.paused,
          time: el.currentTime || 0,
          muted: el.muted,
        })
      );
    } catch (e) {}
  }
  function init() {
    const music = getEl();
    const state = readState();
    if (state.muted) music.muted = true;
    if (state.playing) {
      if (typeof state.time === 'number' && isFinite(state.time)) {
        music.currentTime = state.time;
      }
      music.volume = 0;
      music
        .play()
        .then(() => {
          fadeVolume(music, DEFAULT_VOLUME, 450);
        })
        .catch(() => {
          const resumeOnGesture = () => {
            if (music.paused && !music.muted) {
              music.volume = 0;
              music
                .play()
                .then(() => fadeVolume(music, DEFAULT_VOLUME, 450))
                .catch(() => {});
            }
          };
          ['click', 'keydown', 'touchstart', 'pointerdown'].forEach(evt => {
            document.addEventListener(evt, resumeOnGesture, {
              once: true,
            });
          });
        });
    } else {
      music.volume = DEFAULT_VOLUME;
    }
    music.addEventListener('timeupdate', () => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(save, 800);
    });
    window.addEventListener('pagehide', save);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') save();
    });
    return music;
  }
  function start() {
    const music = getEl();
    music.muted = false;
    music.volume = DEFAULT_VOLUME;
    music.play().catch(() => {});
    save();
  }
  function setMuted(muted) {
    const music = getEl();
    music.muted = muted;
    save();
  }
  function fadeOut(duration, onDone) {
    if (!el || el.paused) {
      if (onDone) onDone();
      return;
    }
    fadeVolume(el, 0, duration, onDone);
  }
  return {
    init: init,
    start: start,
    setMuted: setMuted,
    get: getEl,
    save: save,
    fadeOut: fadeOut,
  };
})();

(function initNavAudioDuck() {
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (link.hasAttribute('data-view')) return;
    if (link.target && link.target !== '_self') return;
    const href = link.getAttribute('href') || '';
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('javascript:')
    )
      return;
    let dest;
    try {
      dest = new URL(href, location.href);
    } catch (err) {
      return;
    }
    if (dest.origin !== location.origin) return;
    const music = window.KemetMusic && window.KemetMusic.get();
    if (!music || music.paused) return;
    e.preventDefault();
    window.KemetMusic.save();
    window.KemetMusic.fadeOut(160, () => {
      window.location.href = dest.href;
    });
  });
})();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.KemetMusic.init());
} else {
  window.KemetMusic.init();
}

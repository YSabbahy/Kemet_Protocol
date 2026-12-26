import { CAPS_FACTS, capsLeadText, contactLeadText, kemetFacts, projectLeadText } from '../data/text';
import { ENTRIES } from '../data/entries';
/* Behaviour for the static pages. Every timer, listener and observer is released on cleanup. */
export function pageEffects(view: string): () => void {
  const timers: number[] = [];
  const frames: number[] = [];
  const stop = new AbortController();
  const opts = { signal: stop.signal };
  const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
  const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
  const typing = new Map<Element, number>();
  function type(el: Element | null, text: string, speed = 16) {
    if (!el) return;
    clearInterval(typing.get(el));
    let i = 0;
    const id = window.setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(id); }, speed);
    typing.set(el, id); timers.push(id);
  }
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    el.classList.add('revealed');
    if (el.dataset.target) {
      const target = Number(el.dataset.target), start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        el.textContent = Math.round(target * (1 - (1 - p) ** 3)).toLocaleString('en-US') + (p === 1 ? el.dataset.suffix ?? '' : '');
        if (p < 1) frames.push(requestAnimationFrame(step));
      };
      frames.push(requestAnimationFrame(step));
    }
    io.unobserve(el);
  }), { threshold: 0.15 });
  $$('.timeline-item, .caps-card, .contact-card, #capsStats b[data-target]').forEach(el => io.observe(el));
  const rotating = (facts: string[], text: string, idx: string, button: string) => {
    let last = -1;
    const next = () => {
      let n = last;
      while (n === last) n = Math.floor(Math.random() * facts.length);
      last = n;
      const label = $(idx);
      if (label) label.textContent = 'FILE ' + String(n + 1).padStart(2, '0');
      type($(text), facts[n]);
    };
    $(button)?.addEventListener('click', next, opts);
    next();
  };
  if (view === 'home') {
    const title = $('.archive-block-title');
    if (title) title.textContent = `${ENTRIES.length} DECODED FILES`;
    rotating(kemetFacts, '#kemetFactText', '#kemetFactIdx', '#factNextBtn');
    const layer = $('#hiero-layer')!, sparks = $('#sparks')!;
    const glyphs = [...'𓀀𓀁𓁐𓂀𓂓𓃀𓃭𓄿𓅓𓅱𓆓𓆑𓇋𓇼𓈖𓈗𓉐𓊃𓊪𓋴𓌃𓍯𓎡𓏏𓏭𓐍'];
    layer.replaceChildren(...Array.from({ length: 6 }, (_, c) => {
      const col = document.createElement('div');
      col.className = 'hiero-col';
      col.textContent = Array.from({ length: 22 }, () => glyphs[Math.floor(Math.random() * glyphs.length)]).join('\n');
      const d = 16 + Math.random() * 10;
      Object.assign(col.style, { left: `${c * 16 + 2}%`, animationDuration: `${d}s`, animationDelay: `${-Math.random() * d}s` });
      return col;
    }));
    sparks.replaceChildren(...Array.from({ length: 22 }, () => {
      const s = document.createElement('div');
      s.className = 'spark';
      const d = 3.5 + Math.random() * 3.5;
      Object.assign(s.style, { left: `${40 + Math.random() * 22}%`, animationDuration: `${d}s`, animationDelay: `${Math.random() * d}s` });
      s.style.setProperty('--dx', `${Math.random() * 50 - 25}px`);
      return s;
    }));
    const hud = ['𓂀', '𓆣', '𓊨', '𓋹'];
    let h = 0;
    timers.push(window.setInterval(() => { $('#hudGlyph')!.textContent = hud[(h = (h + 1) % hud.length)]; }, 3600));
    const hero = $('#hero')!, mask = $('#maskWrap')!;
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));
    hero.addEventListener('mousemove', e => {
      const r = mask.getBoundingClientRect();
      mask.style.transform = `rotateX(${clamp((e.clientY - r.top) / (r.height / 2) - 1) * -10}deg) rotateY(${clamp((e.clientX - r.left) / (r.width / 2) - 1) * 10}deg)`;
    }, opts);
    hero.addEventListener('mouseleave', () => { mask.style.transform = ''; }, opts);
  }
  if (view === 'project') type($('#projectLeadText'), projectLeadText);
  if (view === 'capabilities') {
    type($('#capsLeadText'), capsLeadText);
    rotating(CAPS_FACTS, '#capsFactText', '#capsFactIdx', '#capsFactNextBtn');
    const tabs = $$('.caps-tab');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      $$('.caps-card').forEach(card => {
        const show = tab.dataset.cat === 'all' || card.dataset.cat === tab.dataset.cat;
        card.classList.toggle('hidden-cat', !show);
        if (show) card.classList.add('revealed');
      });
    }, opts));
  }
  if (view === 'contact') {
    type($('#contactLeadText'), contactLeadText);
    $('#contactForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const val = (s: string) => $<HTMLInputElement>(s)!.value.trim();
      const name = val('#contactName'), to = 'yh1410@fayoum.edu.eg';
      const body = `Name: ${name}\nEmail: ${val('#contactEmail')}\n\n${val('#contactMessage')}`;
      $('#contactStatus')!.textContent = `If nothing opens, email ${to} directly.`;
      location.href = `mailto:${to}?subject=${encodeURIComponent('Kemet Protocol — message from ' + (name || 'a visitor'))}&body=${encodeURIComponent(body)}`;
    }, opts);
  }
  return () => { stop.abort(); io.disconnect(); timers.forEach(clearInterval); frames.forEach(cancelAnimationFrame); };
}

import { useEffect, useRef } from 'react';
import IntroMarkup from './parts/IntroMarkup';
import { startIntro } from './lib/intro';
export default function Intro({ music, onDone }: { music: HTMLAudioElement; onDone: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = box.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
    const input = $<HTMLInputElement>('#nameInput'), line = $('#activeLine'), enter = $('#enterBtn'), mute = $('#muteBtn'), restart = $('#restartBtn');
    const stop = new AbortController(), opts = { signal: stop.signal };
    let active = false, timer = 0, opened = false;
    const stopCanvas = startIntro($<HTMLCanvasElement>('#bg'), () => active);
    const show = (on: boolean) => {
      active = on;
      $('#panel').classList.toggle('active', on);
      $('.idle-block').classList.toggle('hidden', on);
      $('.active-block').classList.toggle('hidden', !on);
    };
    const activate = () => {
      const name = input.value.trim().toUpperCase() || 'GUEST';
      show(true);
      music.volume = 0.19;
      void music.play().catch(() => {});
      if ('speechSynthesis' in window && !music.muted) { const u = new SpeechSynthesisUtterance(`System activated. Welcome, ${name}. Kemet Protocol is online.`); const v = speechSynthesis.getVoices().find(x => /female|zira|samantha|victoria|susan|karen|moira|tessa/i.test(x.name)); if (v) u.voice = v; u.rate = 0.92; u.pitch = 1.12; speechSynthesis.speak(u); }
      const full = `SYSTEM ACTIVATED. WELCOME,\n${name}.\nKEMET PROTOCOL IS ONLINE.`;
      let i = 0;
      clearInterval(timer);
      timer = window.setInterval(() => {
        line.textContent = full.slice(0, ++i);
        if (i < full.length) return;
        clearInterval(timer);
        restart.classList.add('show');
        enter.classList.remove('hidden');
        enter.classList.add('shown');
      }, 45);
    };
    const open = () => {
      if (opened) return;
      opened = true;
      for (const side of ['left', 'right']) {
        const wrap = document.createElement('div');
        wrap.className = `door-wrap ${side}-door`;
        const clone = root.firstElementChild!.cloneNode(true) as HTMLElement;
        clone.className = 'door-clone';
        clone.style.position = 'absolute';
        clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
        clone.querySelector('canvas')?.getContext('2d')?.drawImage($<HTMLCanvasElement>('#bg'), 0, 0);
        wrap.appendChild(clone);
        document.body.appendChild(wrap);
        void wrap.offsetWidth;
        requestAnimationFrame(() => wrap.classList.add('open'));
        setTimeout(() => wrap.remove(), 1600);
      }
      onDone();
    };
    document.documentElement.classList.add('scroll-locked');
    input.focus();
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.stopPropagation(); activate(); } }, opts);
    $('.enter-hint').addEventListener('click', activate, opts);
    enter.addEventListener('click', open, opts);
    window.addEventListener('keydown', e => { if (e.key === 'Enter' && active && enter.classList.contains('shown')) { e.preventDefault(); open(); } }, opts);
    restart.addEventListener('click', () => {
      clearInterval(timer); show(false); input.value = ''; line.textContent = '';
      restart.classList.remove('show'); enter.classList.add('hidden'); enter.classList.remove('shown');
      window.speechSynthesis?.cancel(); input.focus();
    }, opts);
    mute.addEventListener('click', () => {
      music.muted = !music.muted;
      mute.textContent = music.muted ? 'VOICE: OFF' : 'VOICE: ON';
      if (music.muted) window.speechSynthesis?.cancel();
    }, opts);
    return () => { stop.abort(); stopCanvas(); clearInterval(timer); document.documentElement.classList.remove('scroll-locked'); };
  }, [music, onDone]);
  return <div ref={box}><IntroMarkup /></div>;
}

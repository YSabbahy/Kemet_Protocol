import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import Nav from './parts/Nav';
import Hero from './parts/Hero';
import HomePreviews from './parts/HomePreviews';
import Project from './parts/Project';
import Capabilities from './parts/Capabilities';
import Contact from './parts/Contact';
import Footer from './parts/Footer';
import { Archives, Detail } from './Archive';
import Chat from './Chat';
import Regions from './Regions';
import Intro from './Intro';
import { ENTRIES } from './data/entries';
import { pageEffects } from './lib/effects';
import { cursorTrail } from './lib/trail';
import { keepMusic } from './lib/music';
const KEY = 'kemetEntered';
const current = () => location.hash.slice(1) || 'home';
export default function App() {
  const [view, setView] = useState(current);
  const [entered, setEntered] = useState(() => sessionStorage.getItem(KEY) === '1');
  const trail = useRef<HTMLCanvasElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [music, setMusic] = useState<HTMLAudioElement | null>(null);
  const done = useCallback(() => { sessionStorage.setItem(KEY, '1'); setEntered(true); }, []);
  useEffect(() => {
    setMusic(audio.current);
    const onHash = () => { setView(current()); scrollTo(0, 0); };
    addEventListener('hashchange', onHash);
    const stopTrail = cursorTrail(trail.current!);
    const stopMusic = keepMusic(audio.current!, () => sessionStorage.getItem(KEY) === '1');
    return () => { removeEventListener('hashchange', onHash); stopTrail(); stopMusic(); };
  }, []);
  useEffect(() => {
    document.querySelectorAll<HTMLElement>('.nav-link[data-view]').forEach(l => l.classList.toggle('active', l.dataset.view === view.replace(/^(archive|region)-.*/, 'archives')));
    document.querySelector('#navLinks')?.classList.remove('open');
    return pageEffects(view);
  }, [view]);
  const onClick = (e: MouseEvent) => {
    const t = e.target as HTMLElement;
    if (t.closest('#navToggle')) document.querySelector('#navLinks')?.classList.toggle('open');
    else if (t.closest('#navRestart')) { sessionStorage.removeItem(KEY); location.hash = ''; setEntered(false); }
    else {
      const link = t.closest<HTMLElement>('[data-view]');
      if (link) { e.preventDefault(); location.hash = link.dataset.view!; }
    }
  };
  const entry = ENTRIES.find(a => `archive-${a.slug}` === view);
  return (
    <div onClick={onClick}>
      <canvas id="cursorTrail" ref={trail} />
      <audio ref={audio} src="Arabian_Nights.mp3" loop preload="none" />
      {!entered && music && <Intro music={music} onDone={done} />}
      <Nav />
      {view === 'home' && <><Hero /><Regions /><HomePreviews /></>}
      {view === 'project' && <Project />}
      {view === 'capabilities' && <Capabilities />}
      {view === 'contact' && <Contact />}
      {view === 'archives' && <Archives />}
      {view.startsWith('region-') && <Archives key={view} initial={decodeURIComponent(view.slice(7))} />}
      {entry && <Detail key={entry.slug} entry={entry} />}
      <Footer />
      <Chat />
    </div>
  );
}

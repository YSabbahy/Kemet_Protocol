import type { Entry, Site } from '../types';
import { BASE } from './archive';
import sites from './sites.json';
import sitesAll from './sitesAll.json';
const REGION: Record<string, string> = { sphinx: 'Cairo & Giza', mask: 'Cairo & Giza', pyramids: 'Cairo & Giza', rosetta: 'Alexandria & Coast', karnak: 'Luxor', 'abu-simbel': 'Aswan' };
const box = document.createElement('textarea');
const decode = (s: string) => (s.includes('&') ? ((box.innerHTML = s), box.value) : s);
export const ENTRIES: Entry[] = BASE.map(a => ({ ...a, region: REGION[a.slug], thumb: a.img }));
for (const s of [...(sites as Site[]), ...(sitesAll as Site[])]) {
  const path = `images/${s.dir ?? 'sites'}/${s.slug}`;
  const title = decode(s.title), desc = decode(s.desc);
  ENTRIES.push({ slug: s.slug, num: String(ENTRIES.length + 1).padStart(2, '0'), glyph: '𓉐', region: s.region, img: `${path}.webp`, thumb: `${path}-s.webp`, alt: title, title: title.toUpperCase(), cardDate: `${s.date} — ${s.place}`, cardDesc: desc, lead: desc, facts: [['PERIOD', s.date], ['LOCATION', s.place], ['REGION', s.region]], sections: [] });
}

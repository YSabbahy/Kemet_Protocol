import { memo, useDeferredValue, useEffect, useState } from 'react';
import { archivesLeadText } from './data/text';
import { ENTRIES } from './data/entries';
import { Type } from './lib/hooks';
import type { Entry } from './types';
const Img = ({ a, src }: { a: Entry; src: string }) => (
  <div className="archive-card-img">
    <span className="archive-card-glyph" aria-hidden="true">{a.glyph}</span>
    <img key={src} src={src} alt={a.alt} loading="lazy" decoding="async" onError={e => { e.currentTarget.hidden = true; }} />
  </div>
);
const Card = memo(({ a }: { a: Entry }) => (
  <a href={`#archive-${a.slug}`} className="archive-card">
    <Img a={a} src={a.thumb} />
    <div className="archive-card-body">
      <span className="archive-card-tag">[ {a.num} ] {a.region}</span>
      <h3 className="archive-card-title">{a.title}</h3>
      <span className="archive-card-date">{a.cardDate}</span>
      <p className="archive-card-desc">{a.cardDesc}</p>
    </div>
  </a>
));
const REGIONS = [...new Set(ENTRIES.map(a => a.region))];
export function Archives({ initial = '' }: { initial?: string }) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState(initial);
  const [limit, setLimit] = useState(60);
  const q = useDeferredValue(query.trim().toLowerCase());
  const list = ENTRIES.filter(a => (!region || a.region === region) && `${a.title} ${a.cardDesc} ${a.cardDate}`.toLowerCase().includes(q));
  return (
    <main className="page-shell"><div className="page-inner">
      <div className="page-eyebrow"><span>SYSTEM // ARCHIVE_INDEX</span><span className="line" /></div>
      <h1 className="page-title">Data Archives</h1>
      <p className="page-lead"><Type text={archivesLeadText} /></p>
      <div className="archive-filter">
        <input type="search" placeholder="Search sites..." aria-label="Search sites" value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="Region" value={region} onChange={e => setRegion(e.target.value)}>
          <option value="">All regions</option>
          {REGIONS.map(r => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div className="archive-grid">{list.slice(0, limit).map(a => <Card key={a.slug} a={a} />)}</div>
      {list.length > limit && <button type="button" className="page-cta" onClick={() => setLimit(limit + 60)}>Show more ({list.length - limit})</button>}
    </div></main>
  );
}
type Info = { lead: string; facts: string[][]; sections: string[][] };
let details: Promise<Record<string, Info>> | undefined;
const loadDetails = () => (details ??= fetch('data/details.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export function Detail({ entry: base }: { entry: Entry }) {
  const [info, setInfo] = useState<Record<string, Info>>({});
  useEffect(() => { loadDetails().then(setInfo); }, []);
  const d = info[base.slug];
  const entry = d ? { ...base, lead: d.lead, sections: d.sections, facts: [...base.facts.filter(([k]) => !d.facts.some(f => f[0] === k)), ...d.facts] } : base;
  return (
    <main className="page-shell"><div className="page-inner">
      <div className="page-eyebrow"><span>SYSTEM // ARCHIVE_FILE_{entry.num}</span><span className="line" /></div>
      <h1 className="page-title">{entry.title}</h1>
      <p className="page-lead"><Type text={entry.lead} /></p>
      <div style={{ marginBottom: 44 }}><Img a={entry} src={entry.img} /></div>
      <div className="data-strip">{entry.facts.map(([k, v]) => <div className="data-row" key={k}><span className="k">{k}</span><span className="v">{v}</span></div>)}</div>
      {entry.sections.map(([h, p]) => <div className="page-section" key={h}><h2>{h}</h2><p>{p}</p></div>)}
      <a href="#archives" className="page-cta">← Back to Data Archives</a>
    </div></main>
  );
}

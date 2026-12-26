import { ENTRIES } from './data/entries';
const REGIONS = [...new Set(ENTRIES.map(a => a.region))].map(name => ({ name, list: ENTRIES.filter(a => a.region === name) }));
export default function Regions() {
  return (
    <section className="page-inner regions">
      <div className="page-eyebrow"><span>SYSTEM // ALL SECTIONS — {ENTRIES.length} SITES</span><span className="line" /></div>
      <div className="archive-grid">
        {REGIONS.map(({ name, list }) => (
          <a key={name} href={`#region-${encodeURIComponent(name)}`} className="archive-card">
            <div className="archive-card-img"><img src={list[0].thumb} alt={name} loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /></div>
            <div className="archive-card-body">
              <h3 className="archive-card-title">{name}</h3>
              <span className="archive-card-date">{list.length} SITES</span>
              <p className="archive-card-desc">{list.slice(0, 4).map(a => a.title).join(' · ')}</p>
              <span className="archive-card-cta">Open section →</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

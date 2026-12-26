import { useEffect, useRef, useState } from 'react';
import faq from './data/faq.json';
import arabic from './data/ar.json';
import { ENTRIES } from './data/entries';
type Lang = 'ar' | 'en';
type QA = { id: string; cat: string; q: string; a: string };
const AR: Record<string, { name: string; text: string }> = arabic;
const CATS: Record<string, [string, string]> = { p: ['المشروع', 'Project'], h: ['التاريخ', 'History'], w: ['الكتابة', 'Writing'], v: ['الزيارة', 'Visiting'] };
const REGIONS: Record<string, string> = { 'Cairo & Giza': 'القاهرة والجيزة', 'Alexandria & Coast': 'إسكندرية والساحل', Luxor: 'الأقصر', Aswan: 'أسوان', 'Upper Egypt': 'الصعيد', Fayoum: 'الفيوم', Sinai: 'سيناء', Oases: 'الواحات', Other: 'أماكن تانية' };
function questions(lang: Lang): QA[] {
  const ar = lang === 'ar';
  const general = faq.map((f, i) => ({ id: `g${i}`, cat: CATS[f.cat][ar ? 0 : 1], q: ar ? f.qAr : f.qEn, a: ar ? f.aAr : f.aEn }));
  const sites = ENTRIES.filter(e => !ar || AR[e.slug]).map(e => ({
    id: e.slug,
    cat: ar ? REGIONS[e.region] ?? e.region : e.region,
    q: ar ? `احكيلي عن ${AR[e.slug].name}` : `Tell me about ${e.alt}`,
    a: ar ? AR[e.slug].text : e.cardDesc,
  }));
  return [...general, ...sites];
}
export default function Chat() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>('ar');
  const [cat, setCat] = useState('');
  const [log, setLog] = useState<QA[]>([]);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => { body.current?.scrollTo(0, body.current.scrollHeight); }, [log, open]);
  const ar = lang === 'ar';
  const all = open ? questions(lang) : [];
  const cats = [...new Set(all.map(x => x.cat))];
  return (<>
    <button type="button" className="kchat-toggle" aria-label="Open KEMET AI assistant" onClick={() => setOpen(!open)}>𓂀<span className="kchat-dot" /></button>
    <div className={`kchat-panel${open ? ' open' : ''}`} role="dialog" aria-label="KEMET AI assistant" dir={ar ? 'rtl' : 'ltr'}>
      <div className="kchat-head">
        <div className="kchat-head-title"><span className="glyph">𓂀</span> KEMET AI</div>
        <div>
          <button type="button" className="kfaq-chip" onClick={() => { setLang(ar ? 'en' : 'ar'); setCat(''); setLog([]); }}>{ar ? 'English' : 'عربي'}</button>
          <button type="button" className="kchat-close" aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
        </div>
      </div>
      <div className="kchat-body" ref={body}>
        <div className="kchat-msg bot">{ar ? 'أهلاً! اختار قسم وبعدين دوس على السؤال.' : 'Hi! Pick a section, then tap a question.'}</div>
        {log.map((x, i) => [<div key={`q${i}`} className="kchat-msg user">{x.q}</div>, <div key={`a${i}`} className="kchat-msg bot">{x.a}</div>])}
      </div>
      <div className="kfaq-menu">
        {cat ? (<>
          <button type="button" className="kfaq-chip" onClick={() => setCat('')}>{ar ? '→ كل الأقسام' : '← All sections'}</button>
          {all.filter(x => x.cat === cat).map(x => <button type="button" className="kfaq-q" key={x.id} onClick={() => setLog(l => [...l, x])}>{x.q}</button>)}
        </>) : cats.map(c => <button type="button" className="kfaq-chip" key={c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
    </div>
  </>);
}

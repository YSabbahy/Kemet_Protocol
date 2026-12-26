import { useEffect, useRef, useState, type FormEvent } from 'react';
import { KB } from './data/text';
const WELCOME = 'Welcome to the KEMET Neural Archive. Ask me about any artifact, or use CONTACT to reach a human.';
function answer(q: string) {
  const s = q.toLowerCase();
  const hit = KB.find(e => e.keys.some(k => (/^[a-z]+$/.test(k) ? new RegExp(`\\b${k}${k.length <= 3 ? '\\b' : ''}`).test(s) : s.includes(k))));
  return hit?.a ?? "I don't have a decoded file on that yet. Try the pyramids, the sphinx, Karnak or Abu Simbel.";
}
export default function Chat() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [log, setLog] = useState([{ who: 'bot', text: WELCOME }]);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => { body.current?.scrollTo(0, body.current.scrollHeight); }, [log, open]);
  const ask = (q: string) => { if (q.trim()) { setLog(l => [...l, { who: 'user', text: q }, { who: 'bot', text: answer(q) }]); setText(''); } };
  const submit = (e: FormEvent) => { e.preventDefault(); ask(text); };
  return (<>
    <button type="button" className="kchat-toggle" aria-label="Open KEMET AI assistant" onClick={() => setOpen(!open)}>𓂀<span className="kchat-dot" /></button>
    <div className={`kchat-panel${open ? ' open' : ''}`} role="dialog" aria-label="KEMET AI assistant">
      <div className="kchat-head">
        <div><div className="kchat-head-title"><span className="glyph">𓂀</span> KEMET AI</div><div className="kchat-head-sub">● ONLINE</div></div>
        <button type="button" className="kchat-close" aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
      </div>
      <div className="kchat-body" ref={body}>{log.map((m, i) => <div key={i} className={`kchat-msg ${m.who}`}>{m.text}</div>)}</div>
      <div className="kchat-quick">{['What is this project?', 'Tell me about the pyramids', 'How do I contact you?'].map(q => <button type="button" key={q} onClick={() => ask(q)}>{q}</button>)}</div>
      <form className="kchat-inputrow" onSubmit={submit}>
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Ask about the archive..." autoComplete="off" />
        <button type="submit">Send</button>
      </form>
    </div>
  </>);
}

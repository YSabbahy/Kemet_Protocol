import { useEffect, useState } from 'react';
export function Type({ text, speed = 18 }: { text: string; speed?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const id = setInterval(() => setN(v => { if (v + 1 >= text.length) clearInterval(id); return v + 1; }), speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return <>{text.slice(0, n)}</>;
}

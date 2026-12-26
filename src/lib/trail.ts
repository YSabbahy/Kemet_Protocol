export function cursorTrail(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  let points: { x: number; y: number; life: number }[] = [], raf = 0;
  const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    points.forEach(p => (p.life *= 0.9));
    points = points.filter(p => p.life > 0.04);
    ctx.lineCap = 'round';
    for (let i = 1; i < points.length; i++) {
      ctx.strokeStyle = `rgba(233,192,99,${points[i].life * 0.65})`;
      ctx.lineWidth = 2.6 * points[i].life + 0.5;
      ctx.beginPath(); ctx.moveTo(points[i - 1].x, points[i - 1].y); ctx.lineTo(points[i].x, points[i].y); ctx.stroke();
    }
    raf = points.length ? requestAnimationFrame(draw) : 0;
  };
  const move = (e: MouseEvent) => { points.push({ x: e.clientX, y: e.clientY, life: 1 }); if (points.length > 26) points.shift(); raf ||= requestAnimationFrame(draw); };
  resize();
  addEventListener('resize', resize); addEventListener('mousemove', move);
  return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', move); };
}

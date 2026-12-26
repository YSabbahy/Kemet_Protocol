const KEY = 'kemetMusic';
/* Resumes the music after a reload. Browsers may block autoplay, so it retries on the first tap or key press. */
export function keepMusic(audio: HTMLAudioElement, entered: () => boolean): () => void {
  const saved: { time?: number; muted?: boolean } = JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
  audio.volume = 0.19;
  audio.muted = saved.muted ?? false;
  const stop = new AbortController();
  const play = () => {
    if (!entered() || !audio.paused) return;
    void audio.play().catch(() => {});
  };
  if (entered()) {
    if (saved.time) audio.currentTime = saved.time;
    play();
  }
  for (const type of ['pointerdown', 'keydown']) window.addEventListener(type, play, { signal: stop.signal });
  window.addEventListener('pagehide', () => sessionStorage.setItem(KEY, JSON.stringify({ time: audio.currentTime, muted: audio.muted })), { signal: stop.signal });
  return () => stop.abort();
}

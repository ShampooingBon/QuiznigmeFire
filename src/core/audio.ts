let ctx: AudioContext | null = null;
const KEY = 'qfire:muted';
const read = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
/** Le réglage du son est conservé d'une visite à l'autre. */
export const sound = { muted: read() };
export function setMuted(v: boolean) { sound.muted = v; try { localStorage.setItem(KEY, v ? '1' : '0'); } catch { /* ignoré */ } }
function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine') {
  if (sound.muted) return;
  try {
    ctx ??= new AudioContext();
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + start;
    o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur);
  } catch { /* son indisponible */ }
}
export const sfx = {
  click: () => tone(520, 0, 0.07),
  good: () => { tone(523, 0, 0.12); tone(659, 0.1, 0.12); tone(784, 0.2, 0.25); },
  bad: () => { tone(220, 0, 0.18, 'triangle'); tone(165, 0.15, 0.25, 'triangle'); },
  star: () => { tone(784, 0, 0.12); tone(988, 0.1, 0.12); tone(1319, 0.2, 0.18); tone(1568, 0.34, 0.35); },
  flame: () => { tone(330, 0, 0.1, 'sawtooth'); tone(440, 0.08, 0.14, 'sawtooth'); },
  done: () => { tone(523, 0, 0.1); tone(659, 0.1, 0.1); tone(784, 0.2, 0.1); tone(1047, 0.3, 0.3); },
};

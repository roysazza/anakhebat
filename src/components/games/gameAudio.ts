// Sound effects (Web Audio API), Speech Reader (Web Speech API),
// and persistent per-level star progress stored in localStorage.

export function playGameTone(
  muted: boolean,
  freq: number,
  duration = 0.14,
  type: OscillatorType = 'sine',
  volume = 0.08
) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    setTimeout(() => {
      try {
        ctx.close();
      } catch {
        // ignore close errors
      }
    }, Math.ceil(duration * 1000) + 120);
  } catch {
    // ignore audio restrictions
  }
}

export const sfx = {
  tap: (muted: boolean) => playGameTone(muted, 480, 0.07, 'sine', 0.05),
  flip: (muted: boolean) => playGameTone(muted, 560, 0.09, 'triangle', 0.06),
  correct: (muted: boolean) => {
    playGameTone(muted, 587, 0.11, 'triangle', 0.08);
    setTimeout(() => playGameTone(muted, 784, 0.16, 'triangle', 0.08), 85);
  },
  wrong: (muted: boolean) => {
    playGameTone(muted, 240, 0.16, 'sawtooth', 0.05);
  },
  step: (muted: boolean) => playGameTone(muted, 420, 0.08, 'sine', 0.06),
  win: (muted: boolean) => {
    [523, 659, 784, 1046].forEach((freq, idx) => {
      setTimeout(() => playGameTone(muted, freq, 0.22, 'triangle', 0.08), idx * 95);
    });
  },
};

export function speakText(
  text: string,
  lang: 'id-ID' | 'en-US' | 'ar-SA',
  muted: boolean,
  rate = 0.92
) {
  if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    utter.pitch = 1.05;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

const PROGRESS_STORAGE_KEY = 'momdadpintar_game_levels_v1';

export type LevelProgressMap = Record<string, Record<string, number>>; // gameKey -> levelId -> stars (0..3)

export function loadLevelProgress(): LevelProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as LevelProgressMap) : {};
  } catch {
    return {};
  }
}

export function saveLevelStars(
  current: LevelProgressMap,
  gameKey: string,
  levelId: string,
  stars: number
): LevelProgressMap {
  const prevStars = current[gameKey]?.[levelId] ?? 0;
  const nextStars = Math.max(prevStars, Math.min(3, Math.max(0, Math.round(stars))));
  const next: LevelProgressMap = {
    ...current,
    [gameKey]: {
      ...(current[gameKey] || {}),
      [levelId]: nextStars,
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

export function countCompletedLevels(progress: LevelProgressMap, gameKey: string, prefix?: string): number {
  const map = progress[gameKey];
  if (!map) return 0;
  return Object.entries(map).filter(([id, stars]) => stars > 0 && (!prefix || id.startsWith(prefix))).length;
}

export function countTotalStarsForGame(progress: LevelProgressMap, gameKey: string): number {
  const map = progress[gameKey];
  if (!map) return 0;
  return Object.values(map).reduce((sum, s) => sum + (s || 0), 0);
}

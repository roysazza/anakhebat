import React, { useMemo, useState } from 'react';
import { ArrowLeft, Award, Lock, RefreshCw, Star } from 'lucide-react';
import { sfx } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

interface MathWorld {
  id: 'tambah' | 'kurang' | 'kali' | 'bagi' | 'pecahan';
  title: string;
  subtitle: string;
  emoji: string;
  bg: string;
  border: string;
  accent: string;
  levelsCount: number;
}

const MATH_WORLDS: MathWorld[] = [
  { id: 'tambah', title: 'Hutan Tambah', subtitle: 'Penjumlahan seru', emoji: '🌳', bg: 'bg-[#ECFDF5]', border: 'border-[#86EFAC]', accent: 'bg-[#059669]', levelsCount: 15 },
  { id: 'kurang', title: 'Laut Kurang', subtitle: 'Pengurangan ceria', emoji: '🐳', bg: 'bg-[#E0F2FE]', border: 'border-[#7DD3FC]', accent: 'bg-[#0284C7]', levelsCount: 15 },
  { id: 'kali', title: 'Gunung Kali', subtitle: 'Perkalian cepat', emoji: '⛰️', bg: 'bg-[#FEF9C3]', border: 'border-[#FDE047]', accent: 'bg-[#D97706]', levelsCount: 15 },
  { id: 'bagi', title: 'Gurun Bagi', subtitle: 'Pembagian adil', emoji: '🐪', bg: 'bg-[#FFEDD5]', border: 'border-[#FDBA74]', accent: 'bg-[#EA580C]', levelsCount: 15 },
  { id: 'pecahan', title: 'Kastil Pecahan', subtitle: 'Pecahan & pola angka', emoji: '🏰', bg: 'bg-[#F5F3FF]', border: 'border-[#C4B5FD]', accent: 'bg-[#7C3AED]', levelsCount: 15 },
];

interface MathQuestion {
  prompt: string;
  visual?: React.ReactNode;
  options: string[];
  answer: string;
}

function seededRand(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeOpts(correct: string, extras: string[], rng: () => number): string[] {
  const unique = Array.from(new Set([correct, ...extras])).slice(0, 4);
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  return unique;
}

function buildMathLevel(worldId: MathWorld['id'], level: number): MathQuestion[] {
  const worldSeed = { tambah: 100, kurang: 200, kali: 300, bagi: 400, pecahan: 500 }[worldId];
  const rng = seededRand(worldSeed * 31 + level * 17);
  const questions: MathQuestion[] = [];

  for (let q = 0; q < 5; q++) {
    if (worldId === 'tambah') {
      const cap = 4 + level * 2;
      const a = Math.floor(rng() * cap) + 1;
      const b = Math.floor(rng() * Math.min(cap, 12)) + 1;
      const ans = a + b;
      questions.push({
        prompt: `${a} + ${b} = ?`,
        options: makeOpts(String(ans), [String(ans + 1), String(Math.max(1, ans - 1)), String(ans + 2)], rng),
        answer: String(ans),
      });
    } else if (worldId === 'kurang') {
      const cap = 5 + level * 2;
      const a = Math.floor(rng() * cap) + 3;
      const b = Math.floor(rng() * Math.max(1, a - 1)) + 1;
      const ans = a - b;
      questions.push({
        prompt: `${a} − ${b} = ?`,
        options: makeOpts(String(ans), [String(ans + 1), String(Math.max(0, ans - 1)), String(ans + 2)], rng),
        answer: String(ans),
      });
    } else if (worldId === 'kali') {
      const maxFactor = Math.min(10, 2 + Math.ceil(level / 2));
      const a = Math.floor(rng() * maxFactor) + 1;
      const b = Math.floor(rng() * Math.min(9, 2 + Math.floor(level / 2))) + 1;
      const ans = a * b;
      questions.push({
        prompt: `${a} × ${b} = ?`,
        options: makeOpts(String(ans), [String(ans + a), String(Math.max(1, ans - 1)), String(ans + 2)], rng),
        answer: String(ans),
      });
    } else if (worldId === 'bagi') {
      const maxDiv = Math.min(9, 2 + Math.floor(level / 3));
      const b = Math.floor(rng() * (maxDiv - 1)) + 2;
      const ans = Math.floor(rng() * Math.min(9, 2 + Math.ceil(level / 2))) + 1;
      const a = b * ans;
      questions.push({
        prompt: `${a} ÷ ${b} = ?`,
        options: makeOpts(String(ans), [String(ans + 1), String(Math.max(1, ans - 1)), String(ans + 2)], rng),
        answer: String(ans),
      });
    } else {
      // Kastil Pecahan & Pola
      if (q % 2 === 0) {
        const total = Math.min(8, 2 + Math.floor((level + q) / 3));
        const filled = Math.max(1, Math.floor(rng() * (total - 1)) + 1);
        const ans = `${filled}/${total}`;
        questions.push({
          prompt: 'Berapa bagian kotak yang berwarna kuning?',
          visual: (
            <div className="flex flex-wrap justify-center gap-1.5">
              {Array.from({ length: total }).map((_, i) => (
                <div
                  key={i}
                  className={`w-10 h-10 rounded-lg border-2 ${
                    i < filled ? 'bg-[#FACC15] border-[#CA8A04]' : 'bg-white border-[#CBD5E1]'
                  }`}
                />
              ))}
            </div>
          ),
          options: makeOpts(ans, [`${Math.min(total, filled + 1)}/${total}`, `${Math.max(1, filled - 1)}/${total}`, `${total - filled}/${total === 2 ? 3 : total}`], rng),
          answer: ans,
        });
      } else {
        const step = Math.min(5, 1 + Math.floor(level / 4));
        const start = Math.floor(rng() * 8) + 1;
        const seq = [start, start + step, start + step * 2, start + step * 3];
        const ans = start + step * 4;
        questions.push({
          prompt: `Lanjutkan pola: ${seq.join(', ')}, ...`,
          options: makeOpts(String(ans), [String(ans + step), String(ans + 1), String(Math.max(1, ans - 1))], rng),
          answer: String(ans),
        });
      }
    }
  }
  return questions;
}

export const PetualanganHitungGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [selectedWorld, setSelectedWorld] = useState<MathWorld | null>(null);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(
    () => (selectedWorld && activeLevel ? buildMathLevel(selectedWorld.id, activeLevel) : []),
    [selectedWorld, activeLevel]
  );

  const startLevel = (world: MathWorld, level: number) => {
    sfx.tap(muted);
    setSelectedWorld(world);
    setActiveLevel(level);
    setQIdx(0);
    setCorrect(0);
    setFeedback(null);
    setFinished(false);
  };

  const handleAnswer = (opt: string) => {
    if (!selectedWorld || !activeLevel || feedback || finished) return;
    const q = questions[qIdx];
    const ok = opt === q.answer;
    const nextCorrect = ok ? correct + 1 : correct;
    setCorrect(nextCorrect);
    if (ok) {
      sfx.correct(muted);
      setFeedback({ ok: true, msg: 'Benar! Hebat sekali!' });
    } else {
      sfx.wrong(muted);
      setFeedback({ ok: false, msg: `Jawaban yang tepat: ${q.answer}` });
    }

    setTimeout(() => {
      setFeedback(null);
      if (qIdx + 1 >= questions.length) {
        setFinished(true);
        const stars = nextCorrect >= 5 ? 3 : nextCorrect >= 3 ? 2 : 1;
        if (stars >= 2) sfx.win(muted);
        onCompleteLevel(`${selectedWorld.id}_${activeLevel}`, nextCorrect * 20 + activeLevel * 5, stars);
      } else {
        setQIdx((p) => p + 1);
      }
    }, 750);
  };

  // Active level play screen
  if (selectedWorld && activeLevel) {
    const q = questions[qIdx];
    const earnedStars = correct >= 5 ? 3 : correct >= 3 ? 2 : 1;
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.18)] max-w-2xl mx-auto space-y-6 text-center">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setActiveLevel(null)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Peta Level
          </button>
          <span className="text-xs font-bold text-[#475569]">
            {selectedWorld.title} · Level {activeLevel} / 15
          </span>
        </div>

        {!finished ? (
          <>
            <div className="flex items-center justify-between text-xs font-bold text-[#64748B]">
              <span className="font-mono-num">Soal {qIdx + 1} / {questions.length}</span>
              <span className="font-mono-num text-[#0284C7]">Benar: {correct}</span>
            </div>

            <div className={`${selectedWorld.bg} border ${selectedWorld.border} rounded-3xl p-8 space-y-4`}>
              <p className="text-3xl sm:text-4xl font-bold font-mono-num text-[#14283C]">
                {q?.prompt}
              </p>
              {q?.visual}
            </div>

            {feedback && (
              <p className={`rounded-xl py-2.5 px-4 text-sm font-bold ${feedback.ok ? 'bg-[#ECFDF5] text-[#047857]' : 'bg-[#FFF1F2] text-[#BE123C]'}`}>
                {feedback.msg}
              </p>
            )}

            <div className="grid grid-cols-2 gap-3">
              {q?.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswer(opt)}
                  className="min-h-[60px] rounded-2xl bg-[#FEF9C3] hover:bg-[#FEF08A] border border-[#FDE047] text-[#78350F] font-bold text-2xl font-mono-num transition-colors cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="py-6 space-y-4">
            <Award className="w-16 h-16 text-[#D97706] mx-auto" />
            <h3 className="text-2xl font-bold text-[#14283C]">Level {activeLevel} Selesai!</h3>
            <p className="text-sm font-semibold text-[#475569]">
              Skor benar: <strong className="font-mono-num text-[#0284C7]">{correct} / 5</strong>
            </p>
            <div className="flex justify-center gap-1.5">
              {[1, 2, 3].map((s) => (
                <Star key={s} className={`w-8 h-8 ${s <= earnedStars ? 'text-[#F59E0B] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button type="button" onClick={() => startLevel(selectedWorld, activeLevel)} className="px-5 py-3 rounded-xl bg-white border border-[#CFE7FB] text-[#0369A1] font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer">
                <RefreshCw className="w-4 h-4" /> Ulangi
              </button>
              {activeLevel < 15 && (
                <button type="button" onClick={() => startLevel(selectedWorld, activeLevel + 1)} className="px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm cursor-pointer">
                  Lanjut Level {activeLevel + 1}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // World level selector (15 levels per world)
  if (selectedWorld) {
    const completedInWorld = Array.from({ length: selectedWorld.levelsCount }).filter(
      (_, i) => (levelMap[`${selectedWorld.id}_${i + 1}`] ?? 0) > 0
    ).length;

    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedWorld(null)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Pilih Dunia
          </button>
          <span className="text-xs font-bold font-mono-num text-[#475569]">
            {completedInWorld} / {selectedWorld.levelsCount} Level Selesai
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl ${selectedWorld.bg} border ${selectedWorld.border} flex items-center justify-center text-3xl`}>
            {selectedWorld.emoji}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#14283C]">{selectedWorld.title}</h3>
            <p className="text-sm text-[#475569]">{selectedWorld.subtitle} · Pilih level untuk mulai petualangan</p>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {Array.from({ length: selectedWorld.levelsCount }).map((_, idx) => {
            const lvl = idx + 1;
            const stars = levelMap[`${selectedWorld.id}_${lvl}`] ?? 0;
            const prevStars = lvl === 1 ? 1 : levelMap[`${selectedWorld.id}_${lvl - 1}`] ?? 0;
            const unlocked = lvl <= 2 || prevStars > 0;
            return (
              <button
                key={lvl}
                type="button"
                disabled={!unlocked}
                onClick={() => startLevel(selectedWorld, lvl)}
                className={`min-h-[82px] rounded-2xl border p-3 flex flex-col items-center justify-center gap-1.5 transition-transform ${
                  unlocked
                    ? `${selectedWorld.bg} ${selectedWorld.border} hover:-translate-y-0.5 cursor-pointer`
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                }`}
              >
                {unlocked ? (
                  <>
                    <span className="text-lg font-bold font-mono-num text-[#14283C]">{lvl}</span>
                    <div className="flex gap-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star key={s} className={`w-3.5 h-3.5 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span className="text-xs font-mono-num">{lvl}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Worlds overview (5 worlds x 15 levels = 75 levels)
  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#CFE7FB] rounded-[24px] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#14283C]">Pilih duniamu, lalu taklukkan 15 level di setiap dunia!</p>
        <span className="text-xs font-bold text-[#0369A1] font-mono-num">Total 75 Level</span>
      </div>

      <div className="space-y-3">
        {MATH_WORLDS.map((world) => {
          const done = Array.from({ length: world.levelsCount }).filter(
            (_, i) => (levelMap[`${world.id}_${i + 1}`] ?? 0) > 0
          ).length;
          const pct = Math.round((done / world.levelsCount) * 100);
          return (
            <button
              key={world.id}
              type="button"
              onClick={() => { sfx.tap(muted); setSelectedWorld(world); }}
              className={`w-full ${world.bg} border ${world.border} rounded-[24px] p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer flex items-center justify-between gap-4`}
            >
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-3xl shadow-2xs shrink-0">
                  {world.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-lg text-[#14283C]">{world.title}</h4>
                  <p className="text-xs text-[#475569]">{world.subtitle}</p>
                  <div className="mt-2.5 flex items-center gap-3 max-w-xs">
                    <div className="flex-1 h-2 bg-white/90 rounded-full overflow-hidden">
                      <div className={`h-full ${world.accent} transition-all`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs font-bold font-mono-num text-[#334155] shrink-0">
                      {done} / {world.levelsCount}
                    </span>
                  </div>
                </div>
              </div>
              <span className={`px-4 py-2 rounded-xl ${world.accent} text-white text-xs font-bold shrink-0`}>
                Masuk
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { Award, Heart, RefreshCw, Star } from 'lucide-react';
import { sfx } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

const FOODS = [
  { id: 'telur', label: 'Telur Rebus', emoji: '🥚', healthy: true },
  { id: 'brokoli', label: 'Brokoli Hijau', emoji: '🥦', healthy: true },
  { id: 'ikan', label: 'Ikan Salmon', emoji: '🐟', healthy: true },
  { id: 'apel', label: 'Apel Segar', emoji: '🍎', healthy: true },
  { id: 'pisang', label: 'Pisang Manis', emoji: '🍌', healthy: true },
  { id: 'susu', label: 'Susu Segar', emoji: '🥛', healthy: true },
  { id: 'wortel', label: 'Wortel Renyah', emoji: '🥕', healthy: true },
  { id: 'alpukat', label: 'Alpukat Lembut', emoji: '🥑', healthy: true },
  { id: 'permen', label: 'Permen Gula', emoji: '🍬', healthy: false },
  { id: 'soda', label: 'Minuman Soda', emoji: '🥤', healthy: false },
  { id: 'donat', label: 'Donat Gula', emoji: '🍩', healthy: false },
  { id: 'keripik', label: 'Keripik Asin', emoji: '🍟', healthy: false },
];

const LEVELS = [
  { id: 'lvl1', label: 'Level 1 · Santai', time: 30, targetScore: 60 },
  { id: 'lvl2', label: 'Level 2 · Semangat', time: 25, targetScore: 90 },
  { id: 'lvl3', label: 'Level 3 · Juara Gizi', time: 20, targetScore: 120 },
];

export const KeranjangGiziGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<(typeof LEVELS)[number] | null>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(25);
  const [streak, setStreak] = useState(0);
  const [running, setRunning] = useState(false);
  const [food, setFood] = useState(FOODS[0]);
  const [msg, setMsg] = useState('Pilih makanan sehat masuk keranjang!');
  const timerRef = useRef<number | null>(null);
  const savedRef = useRef(false);

  const pickFood = () => {
    setFood(FOODS[Math.floor(Math.random() * FOODS.length)]);
  };

  const start = (lvl: (typeof LEVELS)[number]) => {
    sfx.tap(muted);
    savedRef.current = false;
    setSelectedLevel(lvl);
    setScore(0);
    setLives(3);
    setStreak(0);
    setTimeLeft(lvl.time);
    setRunning(true);
    setMsg('Pilah makanan bergizi vs camilan tinggi gula!');
    pickFood();
  };

  useEffect(() => {
    if (!running) return;
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running]);

  useEffect(() => {
    if (selectedLevel && !running && (timeLeft === 0 || lives === 0) && !savedRef.current) {
      savedRef.current = true;
      const stars = score >= selectedLevel.targetScore ? 3 : score >= selectedLevel.targetScore * 0.5 ? 2 : 1;
      if (stars >= 2) sfx.win(muted);
      onCompleteLevel(selectedLevel.id, score, stars);
    }
  }, [selectedLevel, running, timeLeft, lives, score, muted, onCompleteLevel]);

  const choose = (chooseHealthy: boolean) => {
    if (!running) return;
    if (chooseHealthy === food.healthy) {
      sfx.correct(muted);
      const nextStreak = streak + 1;
      const bonus = nextStreak >= 3 ? 20 : 15;
      setStreak(nextStreak);
      setScore((s) => s + bonus);
      setMsg(
        food.healthy
          ? `Yum! ${food.label} menyehatkan (+${bonus})`
          : `Pintar! ${food.label} sebaiknya dikurangi (+${bonus})`
      );
      pickFood();
    } else {
      sfx.wrong(muted);
      setStreak(0);
      const nextLives = lives - 1;
      setLives(nextLives);
      setMsg(`Ups, ${food.label} ${food.healthy ? 'itu bergizi!' : 'tinggi gula/garam!'}`);
      if (nextLives <= 0) setRunning(false);
      else pickFood();
    }
  };

  if (selectedLevel) {
    const stars = score >= selectedLevel.targetScore ? 3 : score >= selectedLevel.targetScore * 0.5 ? 2 : 1;
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-2xl mx-auto text-center space-y-6">
        <div className="flex items-center justify-between text-sm font-bold">
          <span className="font-mono-num text-[#0284C7]">Skor: {score}</span>
          <span className="font-mono-num text-[#D97706]">Waktu: {timeLeft}d</span>
          <span className="inline-flex items-center gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <Heart key={i} className={`w-4 h-4 ${i < lives ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#CBD5E1]'}`} />
            ))}
          </span>
        </div>

        {running ? (
          <>
            <div className="bg-[#FEF9C3]/80 border border-[#FDE047] rounded-3xl py-10 px-6 space-y-2">
              <div className="text-7xl">{food.emoji}</div>
              <p className="text-2xl font-bold text-[#14283C]">{food.label}</p>
              {streak >= 2 && (
                <p className="text-xs font-bold text-[#D97706]">Beruntun {streak}× benar!</p>
              )}
            </div>
            <p className="text-sm font-semibold text-[#475569]">{msg}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => choose(true)}
                className="min-h-[60px] rounded-2xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border-2 border-[#10B981] text-[#065F46] font-bold text-base cursor-pointer"
              >
                Masuk Keranjang Sehat
              </button>
              <button
                type="button"
                onClick={() => choose(false)}
                className="min-h-[60px] rounded-2xl bg-[#FFF1F2] hover:bg-[#FFE4E6] border-2 border-[#FB7185] text-[#BE123C] font-bold text-base cursor-pointer"
              >
                Kurangi / Simpan Dulu
              </button>
            </div>
          </>
        ) : (
          <div className="py-6 space-y-4">
            <Award className="w-16 h-16 text-[#059669] mx-auto" />
            <h3 className="text-2xl font-bold text-[#14283C]">Permainan Selesai!</h3>
            <p className="text-lg font-bold font-mono-num text-[#059669]">Skor Akhir: {score} poin</p>
            <div className="flex justify-center gap-1.5">
              {[1, 2, 3].map((s) => (
                <Star key={s} className={`w-8 h-8 ${s <= stars ? 'text-[#F59E0B] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => start(selectedLevel)} className="px-5 py-3 rounded-xl bg-[#059669] text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer">
                <RefreshCw className="w-4 h-4" /> Main Lagi
              </button>
              <button type="button" onClick={() => setSelectedLevel(null)} className="px-5 py-3 rounded-xl bg-white border border-[#CFE7FB] text-[#0369A1] font-bold text-sm cursor-pointer">
                Pilih Level Lain
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {LEVELS.map((lvl) => {
        const stars = levelMap[lvl.id] ?? 0;
        return (
          <button
            key={lvl.id}
            type="button"
            onClick={() => start(lvl)}
            className="bg-[#ECFDF5] border border-[#86EFAC] rounded-[26px] p-6 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">🧺</span>
              <div className="flex gap-0.5">
                {[1, 2, 3].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
            </div>
            <h4 className="text-lg font-bold text-[#14283C]">{lvl.label}</h4>
            <p className="text-xs text-[#475569] font-mono-num">Waktu {lvl.time} detik · Target {lvl.targetScore} poin</p>
          </button>
        );
      })}
    </div>
  );
};

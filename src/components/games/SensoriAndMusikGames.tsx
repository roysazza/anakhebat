import React, { useEffect, useState } from 'react';
import { ArrowLeft, Award, Music, RefreshCw, Star, Volume2 } from 'lucide-react';
import { playGameTone, sfx, speakText } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

/* =========================================================================
   5. PIANO & MELODI ANAK (6 Levels) — Xylophone / Piano with song guidance
   ========================================================================= */
const PIANO_KEYS = [
  { id: 'do', label: 'Do', freq: 261.63, bg: 'bg-[#F43F5E]' },
  { id: 're', label: 'Re', freq: 293.66, bg: 'bg-[#F97316]' },
  { id: 'mi', label: 'Mi', freq: 329.63, bg: 'bg-[#FACC15]' },
  { id: 'fa', label: 'Fa', freq: 349.23, bg: 'bg-[#22C55E]' },
  { id: 'sol', label: 'Sol', freq: 392.0, bg: 'bg-[#0EA5E9]' },
  { id: 'la', label: 'La', freq: 440.0, bg: 'bg-[#6366F1]' },
  { id: 'si', label: 'Si', freq: 493.88, bg: 'bg-[#A855F7]' },
  { id: 'do2', label: 'Do⁺', freq: 523.25, bg: 'bg-[#EC4899]' },
];

const SONGS = [
  { id: 'bebas', title: 'Level 1 · Main Bebas', notes: ['do', 'mi', 'sol', 'do2'], free: true },
  { id: 'bintang', title: 'Level 2 · Bintang Kecil', notes: ['sol', 'mi', 're', 'do', 're', 'mi', 'sol', 'sol'], free: false },
  { id: 'balonku', title: 'Level 3 · Nada Ceria', notes: ['mi', 'fa', 'sol', 'do2', 'la', 'sol', 'mi'], free: false },
  { id: 'pelangi', title: 'Level 4 · Pelangi', notes: ['mi', 're', 'do', 're', 'mi', 'sol', 'fa', 'mi'], free: false },
  { id: 'tangga', title: 'Level 5 · Tangga Nada', notes: ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do2'], free: false },
  { id: 'kasih', title: 'Level 6 · Kasih Ibu', notes: ['mi', 're', 'do', 're', 'mi', 'fa', 'sol', 'mi', 're', 'do'], free: false },
];

export const PianoMelodiGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [song, setSong] = useState<(typeof SONGS)[number] | null>(null);
  const [step, setStep] = useState(0);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const openSong = (s: (typeof SONGS)[number]) => {
    sfx.tap(muted);
    setSong(s);
    setStep(0);
    setDone(false);
  };

  const hitKey = (k: (typeof PIANO_KEYS)[number]) => {
    setActiveKey(k.id);
    playGameTone(muted, k.freq, 0.28, 'triangle', 0.14);
    setTimeout(() => setActiveKey(null), 180);

    if (!song || done) return;
    if (song.free) {
      if (step + 1 >= 6) {
        setDone(true);
        onCompleteLevel(song.id, 100, 3);
      } else {
        setStep((p) => p + 1);
      }
      return;
    }

    if (k.id === song.notes[step]) {
      if (step + 1 >= song.notes.length) {
        setDone(true);
        setTimeout(() => sfx.win(muted), 200);
        onCompleteLevel(song.id, 120, 3);
      } else {
        setStep((p) => p + 1);
      }
    }
  };

  if (song) {
    const targetId = song.free ? null : song.notes[step];
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-3xl mx-auto space-y-6 text-center">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => setSong(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Lagu
          </button>
          <span className="text-xs font-bold font-mono-num text-[#475569]">
            {song.title} · {song.free ? `${Math.min(step, 6)}/6 ketukan` : `${step}/${song.notes.length} nada`}
          </span>
        </div>

        <p className="text-sm font-semibold text-[#475569]">
          {song.free
            ? 'Mainkan tuts warna-warni sesuka hatimu untuk mendengar nada merdu!'
            : done
            ? 'Bravo! Lagu selesai dimainkan dengan indah!'
            : `Ketuk tuts yang bercahaya: ${PIANO_KEYS.find((k) => k.id === targetId)?.label || ''}`}
        </p>

        {/* Note Guide */}
        {!song.free && (
          <div className="flex flex-wrap justify-center gap-2">
            {song.notes.map((nid, idx) => (
              <span
                key={idx}
                className={`px-3 py-1 rounded-xl text-xs font-bold ${
                  idx < step
                    ? 'bg-[#ECFDF5] text-[#059669]'
                    : idx === step
                    ? 'bg-[#FEF9C3] text-[#78350F] ring-2 ring-[#F59E0B]'
                    : 'bg-[#F1F5F9] text-[#64748B]'
                }`}
              >
                {PIANO_KEYS.find((k) => k.id === nid)?.label}
              </span>
            ))}
          </div>
        )}

        {/* Piano Bars */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 pt-2">
          {PIANO_KEYS.map((k, idx) => {
            const isTarget = !done && targetId === k.id;
            return (
              <button
                key={k.id}
                type="button"
                onClick={() => hitKey(k)}
                className={`${k.bg} text-white font-bold rounded-2xl transition-transform cursor-pointer flex flex-col items-center justify-end pb-4 shadow-sm ${
                  activeKey === k.id ? 'scale-95 brightness-110' : ''
                } ${isTarget ? 'ring-4 ring-[#14283C] -translate-y-1.5' : ''}`}
                style={{ minHeight: `${170 - idx * 7}px` }}
              >
                <span className="text-sm sm:text-base">{k.label}</span>
              </button>
            );
          })}
        </div>

        {done && (
          <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-2xl p-4 space-y-2">
            <Award className="w-10 h-10 text-[#059669] mx-auto" />
            <p className="font-bold text-sm text-[#065F46]">Musisi Cilik Hebat! (3 Bintang)</p>
            <button type="button" onClick={() => openSong(song)} className="px-5 py-2 rounded-xl bg-[#059669] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
              <RefreshCw className="w-3.5 h-3.5" /> Main Lagi
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {SONGS.map((s) => {
        const stars = levelMap[s.id] ?? 0;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => openSong(s)}
            className="bg-[#F5F3FF] border border-[#C4B5FD] rounded-[24px] p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-[#7C3AED] text-white flex items-center justify-center">
                <Music className="w-5 h-5" />
              </div>
              <div className="flex gap-0.5">
                {[1, 2, 3].map((st) => (
                  <Star key={st} className={`w-4 h-4 ${st <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
            </div>
            <h4 className="font-bold text-base text-[#14283C]">{s.title}</h4>
          </button>
        );
      })}
    </div>
  );
};

/* =========================================================================
   6. TEBAK SUARA HEWAN & BENDA (9 Levels) — Auditory discrimination
   ========================================================================= */
const SOUND_LEVELS = [
  { id: 's1', level: 1, soundText: 'Meong... meong!', answer: 'Kucing', emoji: '🐱', options: [{ label: 'Kucing', emoji: '🐱' }, { label: 'Sapi', emoji: '🐄' }, { label: 'Bebek', emoji: '🦆' }, { label: 'Ayam', emoji: '🐓' }] },
  { id: 's2', level: 2, soundText: 'Kwek kwek kwek!', answer: 'Bebek', emoji: '🦆', options: [{ label: 'Bebek', emoji: '🦆' }, { label: 'Kucing', emoji: '🐱' }, { label: 'Kambing', emoji: '🐐' }, { label: 'Kuda', emoji: '🐴' }] },
  { id: 's3', level: 3, soundText: 'Mooo... mooo!', answer: 'Sapi', emoji: '🐄', options: [{ label: 'Sapi', emoji: '🐄' }, { label: 'Burung', emoji: '🐦' }, { label: 'Katak', emoji: '🐸' }, { label: 'Ikan', emoji: '🐟' }] },
  { id: 's4', level: 4, soundText: 'Kukuruyuk!', answer: 'Ayam Jantan', emoji: '🐓', options: [{ label: 'Ayam Jantan', emoji: '🐓' }, { label: 'Gajah', emoji: '🐘' }, { label: 'Singa', emoji: '🦁' }, { label: 'Kucing', emoji: '🐱' }] },
  { id: 's5', level: 5, soundText: 'Mbeeek... mbeeek!', answer: 'Kambing', emoji: '🐐', options: [{ label: 'Kambing', emoji: '🐐' }, { label: 'Ayam', emoji: '🐓' }, { label: 'Bebek', emoji: '🦆' }, { label: 'Paus', emoji: '🐋' }] },
  { id: 's6', level: 6, soundText: 'Kring kring kring!', answer: 'Bel Sepeda', emoji: '🚲', options: [{ label: 'Bel Sepeda', emoji: '🚲' }, { label: 'Kapal', emoji: '🚢' }, { label: 'Pesawat', emoji: '✈️' }, { label: 'Payung', emoji: '☂️' }] },
  { id: 's7', level: 7, soundText: 'Tuut tuut gujes gujes!', answer: 'Kereta Api', emoji: '🚂', options: [{ label: 'Kereta Api', emoji: '🚂' }, { label: 'Sepeda', emoji: '🚲' }, { label: 'Balon', emoji: '🎈' }, { label: 'Bola', emoji: '⚽' }] },
  { id: 's8', level: 8, soundText: 'Ngiung ngiung ngiung!', answer: 'Ambulans', emoji: '🚑', options: [{ label: 'Ambulans', emoji: '🚑' }, { label: 'Perahu', emoji: '⛵' }, { label: 'Traktor', emoji: '🚜' }, { label: 'Roket', emoji: '🚀' }] },
  { id: 's9', level: 9, soundText: 'Tik tok tik tok!', answer: 'Jam Dinding', emoji: '⏰', options: [{ label: 'Jam Dinding', emoji: '⏰' }, { label: 'Buku', emoji: '📖' }, { label: 'Bantal', emoji: '🛏️' }, { label: 'Sapu', emoji: '🧹' }] },
];

export const TebakSuaraGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [idx, setIdx] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);

  const openLevel = (i: number) => {
    setIdx(i);
    setPicked(null);
    const item = SOUND_LEVELS[i];
    speakText(`Suara apakah ini? ${item.soundText}`, 'id-ID', muted, 0.88);
  };

  if (idx !== null) {
    const item = SOUND_LEVELS[idx];
    const ok = picked === item.answer;
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-xl mx-auto space-y-6 text-center">
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => setIdx(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Level
          </button>
          <span className="text-xs font-bold font-mono-num text-[#475569]">Level {item.level} / 9</span>
        </div>

        <div className="bg-[#E0F2FE] border border-[#7DD3FC] rounded-3xl p-8 space-y-4">
          <button
            type="button"
            onClick={() => {
              const played = speakText(item.soundText, 'id-ID', muted, 0.85);
              if (!played) sfx.tap(muted);
            }}
            className="w-20 h-20 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white mx-auto flex items-center justify-center shadow-md cursor-pointer transition-transform hover:scale-105"
            aria-label="Putar suara"
          >
            <Volume2 className="w-9 h-9" />
          </button>
          <p className="text-2xl font-bold text-[#0C4A6E]">“{item.soundText}”</p>
          <p className="text-xs text-[#0369A1]">Tekan tombol speaker untuk mengulang suara!</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {item.options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => {
                if (picked) return;
                setPicked(opt.label);
                if (opt.label === item.answer) {
                  sfx.win(muted);
                  onCompleteLevel(item.id, 100, 3);
                } else {
                  sfx.wrong(muted);
                }
              }}
              className={`rounded-2xl border-2 p-4 flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${
                picked
                  ? opt.label === item.answer
                    ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                    : opt.label === picked
                    ? 'bg-[#FFF1F2] border-[#FB7185] text-[#BE123C]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-60'
                  : 'bg-[#FEF9C3] hover:bg-[#FEF08A] border-[#FDE047] text-[#78350F]'
              }`}
            >
              <span className="text-4xl">{opt.emoji}</span>
              <span className="font-bold text-sm">{opt.label}</span>
            </button>
          ))}
        </div>

        {picked && (
          <div className="space-y-3">
            <p className={`text-sm font-bold ${ok ? 'text-[#059669]' : 'text-[#E11D48]'}`}>
              {ok ? `Pintar! Itu adalah suara ${item.answer}!` : `Yang benar adalah ${item.answer} ${item.emoji}.`}
            </p>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => setPicked(null)} className="px-4 py-2 rounded-xl bg-white border border-[#CFE7FB] text-xs font-bold text-[#0369A1] cursor-pointer">
                Coba Lagi
              </button>
              {idx + 1 < SOUND_LEVELS.length && (
                <button type="button" onClick={() => openLevel(idx + 1)} className="px-5 py-2 rounded-xl bg-[#0284C7] text-white text-xs font-bold cursor-pointer">
                  Level {idx + 2}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {SOUND_LEVELS.map((s, i) => {
        const stars = levelMap[s.id] ?? 0;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => openLevel(i)}
            className="bg-[#E0F2FE] border border-[#7DD3FC] rounded-[24px] p-5 text-center hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2"
          >
            <div className="w-12 h-12 rounded-2xl bg-white mx-auto flex items-center justify-center text-2xl shadow-2xs">
              {stars > 0 ? s.emoji : '🔊'}
            </div>
            <p className="font-bold text-sm text-[#14283C]">Tebak Level {s.level}</p>
            <div className="flex justify-center gap-0.5">
              {[1, 2, 3].map((st) => (
                <Star key={st} className={`w-3.5 h-3.5 ${st <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
};

/* =========================================================================
   7. PECAHKAN GELEMBUNG FOKUS (6 Levels) — Hand-eye coordination
   ========================================================================= */
interface BubbleLevel {
  id: string;
  title: string;
  instruction: string;
  targetValue: string;
  pool: { value: string; bg: string }[];
  goalHits: number;
}

const BUBBLE_LEVELS: BubbleLevel[] = [
  { id: 'b1', title: 'Level 1 · Warna Biru', instruction: 'Pecahkan gelembung bertuliskan BIRU!', targetValue: 'BIRU', pool: [{ value: 'BIRU', bg: 'bg-[#0EA5E9]' }, { value: 'MERAH', bg: 'bg-[#F43F5E]' }, { value: 'HIJAU', bg: 'bg-[#10B981]' }], goalHits: 5 },
  { id: 'b2', title: 'Level 2 · Angka 5', instruction: 'Cari dan pecahkan semua angka 5!', targetValue: '5', pool: [{ value: '5', bg: 'bg-[#F59E0B]' }, { value: '2', bg: 'bg-[#0EA5E9]' }, { value: '8', bg: 'bg-[#8B5CF6]' }, { value: '3', bg: 'bg-[#10B981]' }], goalHits: 6 },
  { id: 'b3', title: 'Level 3 · Huruf A', instruction: 'Ketuk gelembung berisi huruf A!', targetValue: 'A', pool: [{ value: 'A', bg: 'bg-[#EC4899]' }, { value: 'B', bg: 'bg-[#0EA5E9]' }, { value: 'C', bg: 'bg-[#F97316]' }, { value: 'D', bg: 'bg-[#22C55E]' }], goalHits: 6 },
  { id: 'b4', title: 'Level 4 · Bintang', instruction: 'Pecahkan hanya gelembung ⭐ Bintang!', targetValue: '⭐', pool: [{ value: '⭐', bg: 'bg-[#EAB308]' }, { value: '☁️', bg: 'bg-[#0EA5E9]' }, { value: '🌸', bg: 'bg-[#EC4899]' }, { value: '🍀', bg: 'bg-[#22C55E]' }], goalHits: 7 },
  { id: 'b5', title: 'Level 5 · Huruf Alif (ا)', instruction: 'Temukan gelembung huruf hijaiyah ا!', targetValue: 'ا', pool: [{ value: 'ا', bg: 'bg-[#0284C7]' }, { value: 'ب', bg: 'bg-[#F59E0B]' }, { value: 'ت', bg: 'bg-[#10B981]' }, { value: 'ج', bg: 'bg-[#8B5CF6]' }], goalHits: 7 },
  { id: 'b6', title: 'Level 6 · Apel Sehat', instruction: 'Tangkap semua gelembung 🍎 Apel!', targetValue: '🍎', pool: [{ value: '🍎', bg: 'bg-[#EF4444]' }, { value: '🍬', bg: 'bg-[#A855F7]' }, { value: '🍩', bg: 'bg-[#F97316]' }, { value: '🥤', bg: 'bg-[#0EA5E9]' }], goalHits: 8 },
];

export const GelembungFokusGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [lvl, setLvl] = useState<BubbleLevel | null>(null);
  const [bubbles, setBubbles] = useState<{ id: number; value: string; bg: string }[]>([]);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [done, setDone] = useState(false);

  const spawnBoard = (level: BubbleLevel) => {
    const targetSlots = [0, 1, 2].map(() => level.pool.find((p) => p.value === level.targetValue)!);
    const others = Array.from({ length: 9 }, () => level.pool[Math.floor(Math.random() * level.pool.length)]);
    const combined = [...targetSlots, ...others].sort(() => Math.random() - 0.5);
    setBubbles(combined.map((item, idx) => ({ id: Date.now() + idx, ...item })));
  };

  const openLevel = (level: BubbleLevel) => {
    sfx.tap(muted);
    setLvl(level);
    setHits(0);
    setMisses(0);
    setDone(false);
    spawnBoard(level);
  };

  useEffect(() => {
    if (!lvl || done) return;
    const t = window.setInterval(() => spawnBoard(lvl), 3400);
    return () => window.clearInterval(t);
  }, [lvl, done]);

  if (lvl) {
    const stars = misses <= 1 ? 3 : misses <= 3 ? 2 : 1;
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-2xl mx-auto space-y-5 text-center">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => setLvl(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Level
          </button>
          <span className="text-xs font-bold font-mono-num text-[#0284C7]">
            Berhasil: {hits} / {lvl.goalHits}
          </span>
        </div>

        <div className="bg-[#FEF9C3] border border-[#FDE047] rounded-2xl px-4 py-3 text-sm sm:text-base font-bold text-[#78350F]">
          {lvl.instruction}
        </div>

        {!done ? (
          <div className="bg-gradient-to-b from-[#E0F2FE] to-[#F0F9FF] border border-[#BAE6FD] rounded-3xl p-5 grid grid-cols-3 sm:grid-cols-4 gap-3.5">
            {bubbles.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  if (b.value === lvl.targetValue) {
                    sfx.correct(muted);
                    const nextHits = hits + 1;
                    setHits(nextHits);
                    setBubbles((prev) => {
                      const next = [...prev];
                      next[i] = { ...lvl.pool[Math.floor(Math.random() * lvl.pool.length)], id: Date.now() + Math.random() };
                      return next;
                    });
                    if (nextHits >= lvl.goalHits) {
                      setDone(true);
                      sfx.win(muted);
                      onCompleteLevel(lvl.id, nextHits * 20, misses <= 1 ? 3 : misses <= 3 ? 2 : 1);
                    }
                  } else {
                    sfx.wrong(muted);
                    setMisses((m) => m + 1);
                  }
                }}
                className={`h-20 sm:h-22 rounded-full ${b.bg} text-white font-bold text-lg shadow-md border-2 border-white/70 hover:scale-105 active:scale-90 transition-transform cursor-pointer flex items-center justify-center`}
              >
                {b.value}
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-3xl p-6 space-y-3">
            <Award className="w-14 h-14 text-[#059669] mx-auto" />
            <h3 className="text-2xl font-bold text-[#065F46]">Fokus Luar Biasa!</h3>
            <div className="flex justify-center gap-1">
              {[1, 2, 3].map((s) => (
                <Star key={s} className={`w-7 h-7 ${s <= stars ? 'text-[#F59E0B] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
              ))}
            </div>
            <button type="button" onClick={() => openLevel(lvl)} className="px-5 py-2.5 rounded-xl bg-[#059669] text-white font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer">
              <RefreshCw className="w-4 h-4" /> Main Lagi
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {BUBBLE_LEVELS.map((l) => {
        const stars = levelMap[l.id] ?? 0;
        return (
          <button
            key={l.id}
            type="button"
            onClick={() => openLevel(l)}
            className="bg-[#E0F2FE]/80 border border-[#7DD3FC] rounded-[24px] p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">🫧</span>
              <div className="flex gap-0.5">
                {[1, 2, 3].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
            </div>
            <h4 className="font-bold text-base text-[#14283C]">{l.title}</h4>
            <p className="text-xs text-[#475569]">{l.instruction}</p>
          </button>
        );
      })}
    </div>
  );
};

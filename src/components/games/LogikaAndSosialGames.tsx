import React, { useState } from 'react';
import { ArrowLeft, Award, CheckCircle2, RefreshCw, Star } from 'lucide-react';
import { sfx } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

/* =========================================================================
   8. RAKIT PUZZLE GAMBAR (6 Levels) — Tap-to-swap visual-spatial puzzles
   ========================================================================= */
interface PuzzleLevel {
  id: string;
  title: string;
  cols: 2 | 3;
  tiles: { emoji: string; label: string; bg: string }[];
}

const PUZZLE_LEVELS: PuzzleLevel[] = [
  {
    id: 'p1',
    title: 'Level 1 · Taman Langit (2×2)',
    cols: 2,
    tiles: [
      { emoji: '☀️', label: '1. Pagi', bg: 'bg-[#FEF9C3]' },
      { emoji: '☁️', label: '2. Awan', bg: 'bg-[#E0F2FE]' },
      { emoji: '🌳', label: '3. Pohon', bg: 'bg-[#ECFDF5]' },
      { emoji: '🌸', label: '4. Bunga', bg: 'bg-[#FCE7F3]' },
    ],
  },
  {
    id: 'p2',
    title: 'Level 2 · Siklus Hujan (2×2)',
    cols: 2,
    tiles: [
      { emoji: '🌊', label: '1. Laut', bg: 'bg-[#E0F2FE]' },
      { emoji: '☁️', label: '2. Uap', bg: 'bg-[#F1F5F9]' },
      { emoji: '🌧️', label: '3. Hujan', bg: 'bg-[#DBEAFE]' },
      { emoji: '🌱', label: '4. Tumbuh', bg: 'bg-[#ECFDF5]' },
    ],
  },
  {
    id: 'p3',
    title: 'Level 3 · Metamorfosis Kupu (2×2)',
    cols: 2,
    tiles: [
      { emoji: '🥚', label: '1. Telur', bg: 'bg-[#FEF9C3]' },
      { emoji: '🐛', label: '2. Ulat', bg: 'bg-[#ECFDF5]' },
      { emoji: '🫛', label: '3. Kepompong', bg: 'bg-[#FFEDD5]' },
      { emoji: '🦋', label: '4. Kupu-kupu', bg: 'bg-[#FCE7F3]' },
    ],
  },
  {
    id: 'p4',
    title: 'Level 4 · Buah Pelangi (3×2)',
    cols: 3,
    tiles: [
      { emoji: '🍓', label: '1. Merah', bg: 'bg-[#FFF1F2]' },
      { emoji: '🍊', label: '2. Oranye', bg: 'bg-[#FFEDD5]' },
      { emoji: '🍌', label: '3. Kuning', bg: 'bg-[#FEF9C3]' },
      { emoji: '🥝', label: '4. Hijau', bg: 'bg-[#ECFDF5]' },
      { emoji: '🫐', label: '5. Biru', bg: 'bg-[#E0F2FE]' },
      { emoji: '🍇', label: '6. Ungu', bg: 'bg-[#F5F3FF]' },
    ],
  },
  {
    id: 'p5',
    title: 'Level 5 · Angka Ceria (3×2)',
    cols: 3,
    tiles: [
      { emoji: '1️⃣', label: 'Satu', bg: 'bg-[#E0F2FE]' },
      { emoji: '2️⃣', label: 'Dua', bg: 'bg-[#FEF9C3]' },
      { emoji: '3️⃣', label: 'Tiga', bg: 'bg-[#ECFDF5]' },
      { emoji: '4️⃣', label: 'Empat', bg: 'bg-[#FCE7F3]' },
      { emoji: '5️⃣', label: 'Lima', bg: 'bg-[#FFEDD5]' },
      { emoji: '6️⃣', label: 'Enam', bg: 'bg-[#F5F3FF]' },
    ],
  },
  {
    id: 'p6',
    title: 'Level 6 · Petualangan Angkasa (3×2)',
    cols: 3,
    tiles: [
      { emoji: '🌍', label: '1. Bumi', bg: 'bg-[#E0F2FE]' },
      { emoji: '🚀', label: '2. Roket', bg: 'bg-[#FFF1F2]' },
      { emoji: '🌙', label: '3. Bulan', bg: 'bg-[#FEF9C3]' },
      { emoji: '🔴', label: '4. Mars', bg: 'bg-[#FFEDD5]' },
      { emoji: '🪐', label: '5. Saturnus', bg: 'bg-[#F5F3FF]' },
      { emoji: '⭐', label: '6. Bintang', bg: 'bg-[#ECFDF5]' },
    ],
  },
];

function shuffleOrder(len: number): number[] {
  const arr = Array.from({ length: len }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.every((v, i) => v === i)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export const RakitPuzzleGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [lvl, setLvl] = useState<PuzzleLevel | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [swaps, setSwaps] = useState(0);
  const [done, setDone] = useState(false);

  const openLevel = (level: PuzzleLevel) => {
    sfx.tap(muted);
    setLvl(level);
    setOrder(shuffleOrder(level.tiles.length));
    setSelectedSlot(null);
    setSwaps(0);
    setDone(false);
  };

  if (lvl) {
    const stars = swaps <= lvl.tiles.length ? 3 : swaps <= lvl.tiles.length + 4 ? 2 : 1;
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-xl mx-auto space-y-5 text-center">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => setLvl(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Puzzle
          </button>
          <span className="text-xs font-bold font-mono-num text-[#475569]">Tukar: {swaps} kali</span>
        </div>

        <p className="text-sm font-semibold text-[#475569]">
          Ketuk 2 kotak untuk saling bertukar posisi sampai urutan nomornya benar!
        </p>

        <div className={`grid gap-3 ${lvl.cols === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {order.map((tileIdx, slotIdx) => {
            const tile = lvl.tiles[tileIdx];
            const isSel = selectedSlot === slotIdx;
            const inPlace = tileIdx === slotIdx;
            return (
              <button
                key={slotIdx}
                type="button"
                onClick={() => {
                  if (done) return;
                  if (selectedSlot === null) {
                    sfx.tap(muted);
                    setSelectedSlot(slotIdx);
                    return;
                  }
                  if (selectedSlot === slotIdx) {
                    setSelectedSlot(null);
                    return;
                  }
                  const next = [...order];
                  [next[selectedSlot], next[slotIdx]] = [next[slotIdx], next[selectedSlot]];
                  setOrder(next);
                  setSelectedSlot(null);
                  const nextSwaps = swaps + 1;
                  setSwaps(nextSwaps);
                  sfx.flip(muted);
                  if (next.every((v, i) => v === i)) {
                    setDone(true);
                    sfx.win(muted);
                    onCompleteLevel(lvl.id, Math.max(50, 150 - nextSwaps * 8), nextSwaps <= lvl.tiles.length ? 3 : nextSwaps <= lvl.tiles.length + 4 ? 2 : 1);
                  }
                }}
                className={`h-28 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-transform cursor-pointer ${tile.bg} ${
                  isSel
                    ? 'border-[#0284C7] scale-105 ring-2 ring-[#BAE6FD]'
                    : inPlace
                    ? 'border-[#10B981]'
                    : 'border-[#DCEBFA]'
                }`}
              >
                <span className="text-4xl">{tile.emoji}</span>
                <span className="text-xs font-bold text-[#14283C]">{tile.label}</span>
              </button>
            );
          })}
        </div>

        {done && (
          <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-2xl p-5 space-y-3">
            <Award className="w-12 h-12 text-[#059669] mx-auto" />
            <p className="font-bold text-base text-[#065F46]">Puzzle Tersusun Sempurna dalam {swaps} kali tukar!</p>
            <div className="flex justify-center gap-1">
              {[1, 2, 3].map((s) => (
                <Star key={s} className={`w-6 h-6 ${s <= stars ? 'text-[#F59E0B] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
              ))}
            </div>
            <button type="button" onClick={() => openLevel(lvl)} className="px-5 py-2 rounded-xl bg-[#059669] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
              <RefreshCw className="w-3.5 h-3.5" /> Acak Lagi
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {PUZZLE_LEVELS.map((p) => {
        const stars = levelMap[p.id] ?? 0;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => openLevel(p)}
            className="bg-[#FEF9C3]/80 border border-[#FDE047] rounded-[24px] p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">🧩</span>
              <div className="flex gap-0.5">
                {[1, 2, 3].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
            </div>
            <h4 className="font-bold text-base text-[#14283C]">{p.title}</h4>
          </button>
        );
      })}
    </div>
  );
};

/* =========================================================================
   9. TEBAK EMOSI & EMPATI (8 Levels) — Social-Emotional Learning (SEL)
   ========================================================================= */
const EMOTION_LEVELS = [
  { id: 'e1', level: 1, emoji: '😄', story: 'Hari ini Ayah mengajak Hana bermain sepeda di taman.', emotion: 'Senang', options: ['Senang', 'Marah', 'Takut', 'Sedih'], tip: 'Ajak anak menyebutkan apa yang membuatnya bahagia hari ini.' },
  { id: 'e2', level: 2, emoji: '😢', story: 'Es krim milik Zidan jatuh ke tanah sebelum sempat dimakan.', emotion: 'Sedih', options: ['Sedih', 'Senang', 'Kaget', 'Bangga'], tip: 'Validasi perasaan sedih anak dulu dengan pelukan hangat sebelum memberi solusi.' },
  { id: 'e3', level: 3, emoji: '😠', story: 'Menara balok yang susah payah disusun tiba-tiba dirubuhkan teman.', emotion: 'Marah', options: ['Marah', 'Mengantuk', 'Senang', 'Malu'], tip: 'Latih teknik tarik napas dalam 3 kali saat anak merasa kesal atau marah.' },
  { id: 'e4', level: 4, emoji: '😨', story: 'Lampu kamar tiba-tiba padam dan terdengar suara petir di luar.', emotion: 'Takut', options: ['Takut', 'Bangga', 'Lapar', 'Senang'], tip: 'Dampingi anak dan beri rasa aman bahwa rasa takut itu wajar dan akan berlalu.' },
  { id: 'e5', level: 5, emoji: '😲', story: 'Saat membuka kotak kado ulang tahun, muncul boneka besar yang tidak disangka.', emotion: 'Kaget', options: ['Kaget', 'Marah', 'Sedih', 'Bosan'], tip: 'Berbagai kejutan positif membantu anak belajar mengekspresikan antusiasme.' },
  { id: 'e6', level: 6, emoji: '😳', story: 'Raka baru pertama kali tampil bernyanyi di depan banyak teman di kelas.', emotion: 'Malu', options: ['Malu', 'Marah', 'Lapar', 'Mengantuk'], tip: 'Beri pujian atas keberaniannya mencoba, bukan hanya kesempurnaan.' },
  { id: 'e7', level: 7, emoji: '🥰', story: 'Nadia berhasil merapikan mainannya sendiri tanpa diminta Bunda.', emotion: 'Bangga', options: ['Bangga', 'Takut', 'Sedih', 'Marah'], tip: 'Ucapkan apresiasi spesifik: “Bunda bangga Nadia rapi sekali!”' },
  { id: 'e8', level: 8, emoji: '🤝', story: 'Teman jatuh saat berlari, lalu Omar segera menolong dan menawarkan air minum.', emotion: 'Peduli', options: ['Peduli', 'Marah', 'Takut', 'Cuek'], tip: 'Menolong teman menumbuhkan empati dan akhlak mulia sejak dini.' },
];

export const TebakEmosiGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [idx, setIdx] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);

  if (idx !== null) {
    const item = EMOTION_LEVELS[idx];
    const ok = picked === item.emotion;
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-xl mx-auto space-y-6 text-center">
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => setIdx(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Situasi
          </button>
          <span className="text-xs font-bold font-mono-num text-[#475569]">Level {item.level} / 8</span>
        </div>

        <div className="bg-[#FCE7F3]/75 border border-[#FBCFE8] rounded-3xl p-7 space-y-3">
          <div className="text-7xl">{item.emoji}</div>
          <p className="text-base sm:text-lg font-semibold text-[#14283C] leading-relaxed">
            “{item.story}”
          </p>
          <p className="text-xs font-bold text-[#BE185D]">Apa perasaan yang sedang dialami?</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {item.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                if (picked) return;
                setPicked(opt);
                if (opt === item.emotion) {
                  sfx.win(muted);
                  onCompleteLevel(item.id, 100, 3);
                } else {
                  sfx.wrong(muted);
                }
              }}
              className={`min-h-[54px] rounded-2xl border-2 font-bold text-base cursor-pointer transition-colors ${
                picked
                  ? opt === item.emotion
                    ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                    : opt === picked
                    ? 'bg-[#FFF1F2] border-[#FB7185] text-[#BE123C]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]'
                  : 'bg-[#FEF9C3] hover:bg-[#FEF08A] border-[#FDE047] text-[#78350F]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {picked && (
          <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl p-4 text-left space-y-3">
            <p className="font-bold text-sm text-[#0C4A6E]">
              {ok ? `Tepat sekali! Perasaannya adalah ${item.emotion}.` : `Perasaan yang tepat adalah ${item.emotion}.`}
            </p>
            <p className="text-xs text-[#334155] leading-relaxed">
              Tips Ayah & Bunda: {item.tip}
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setPicked(null)} className="px-4 py-2 rounded-xl bg-white border border-[#BAE6FD] text-xs font-bold text-[#0369A1] cursor-pointer">
                Coba Lagi
              </button>
              {idx + 1 < EMOTION_LEVELS.length && (
                <button type="button" onClick={() => { setIdx(idx + 1); setPicked(null); }} className="px-5 py-2 rounded-xl bg-[#0284C7] text-white text-xs font-bold cursor-pointer">
                  Situasi Berikutnya
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {EMOTION_LEVELS.map((e, i) => {
        const stars = levelMap[e.id] ?? 0;
        return (
          <button
            key={e.id}
            type="button"
            onClick={() => { sfx.tap(muted); setIdx(i); setPicked(null); }}
            className="bg-[#FCE7F3]/65 border border-[#FBCFE8] rounded-[24px] p-5 text-center hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2"
          >
            <div className="text-4xl">{e.emoji}</div>
            <p className="font-bold text-sm text-[#14283C]">{stars > 0 ? e.emotion : `Level ${e.level}`}</p>
            <div className="flex justify-center gap-0.5">
              {[1, 2, 3].map((s) => (
                <Star key={s} className={`w-3.5 h-3.5 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
};

/* =========================================================================
   10. SIKAT GIGI & KEMANDIRIAN (6 Levels) — Daily life skills game
   ========================================================================= */
interface LifeTask {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  actionLabel: string;
  items: { id: string; dirty: string; clean: string; label: string }[];
}

const LIFE_TASKS: LifeTask[] = [
  {
    id: 'sikat_gigi',
    title: 'Level 1 · Sikat Gigi Bersih',
    desc: 'Ketuk semua kuman gula di gigi sampai berkilau bersih!',
    emoji: '🪥',
    actionLabel: 'Gosok semua kuman',
    items: [
      { id: 't1', dirty: '🦠', clean: '🦷', label: 'Gigi Depan' },
      { id: 't2', dirty: '🦠', clean: '✨', label: 'Gigi Kiri' },
      { id: 't3', dirty: '🦠', clean: '🦷', label: 'Gigi Kanan' },
      { id: 't4', dirty: '🦠', clean: '✨', label: 'Geraham Kiri' },
      { id: 't5', dirty: '🦠', clean: '🦷', label: 'Geraham Kanan' },
      { id: 't6', dirty: '🦠', clean: '😁', label: 'Senyum Sehat' },
    ],
  },
  {
    id: 'rapikan_mainan',
    title: 'Level 2 · Rapikan Mainan',
    desc: 'Ketuk mainan yang berserakan supaya masuk ke kotak rapi!',
    emoji: '🧸',
    actionLabel: 'Simpan ke kotak',
    items: [
      { id: 'm1', dirty: '🧸', clean: '📦', label: 'Boneka' },
      { id: 'm2', dirty: '🚗', clean: '📦', label: 'Mobil-mobilan' },
      { id: 'm3', dirty: '🧱', clean: '📦', label: 'Balok Kayu' },
      { id: 'm4', dirty: '⚽', clean: '📦', label: 'Bola' },
      { id: 'm5', dirty: '📚', clean: '✅', label: 'Buku Cerita' },
      { id: 'm6', dirty: '🎨', clean: '✅', label: 'Krayon' },
    ],
  },
  {
    id: 'cuci_tangan',
    title: 'Level 3 · Cuci Tangan 6 Langkah',
    desc: 'Ketuk setiap langkah cuci tangan pakai sabun hingga selesai!',
    emoji: '🧼',
    actionLabel: 'Cuci bersih',
    items: [
      { id: 'h1', dirty: '🖐️', clean: '🫧', label: '1. Telapak' },
      { id: 'h2', dirty: '🤚', clean: '🫧', label: '2. Punggung Tangan' },
      { id: 'h3', dirty: '🤞', clean: '🫧', label: '3. Sela Jari' },
      { id: 'h4', dirty: '✊', clean: '🫧', label: '4. Mengunci' },
      { id: 'h5', dirty: '👍', clean: '🫧', label: '5. Ibu Jari' },
      { id: 'h6', dirty: '💅', clean: '✨', label: '6. Ujung Kuku' },
    ],
  },
  {
    id: 'tas_sekolah',
    title: 'Level 4 · Siapkan Tas Sekolah',
    desc: 'Masukkan perlengkapan wajib ke dalam tas sekolah!',
    emoji: '🎒',
    actionLabel: 'Masukkan tas',
    items: [
      { id: 'b1', dirty: '📖', clean: '🎒', label: 'Buku Tulis' },
      { id: 'b2', dirty: '✏️', clean: '🎒', label: 'Pensil' },
      { id: 'b3', dirty: '🥤', clean: '🎒', label: 'Botol Minum' },
      { id: 'b4', dirty: '🍱', clean: '🎒', label: 'Bekal Sehat' },
      { id: 'b5', dirty: '🧻', clean: '🎒', label: 'Tisu' },
      { id: 'b6', dirty: '🧢', clean: '✅', label: 'Topi' },
    ],
  },
  {
    id: 'bersih_kamar',
    title: 'Level 5 · Kamar Tidur Rapi',
    desc: 'Bantu merapikan kamar setelah bangun pagi!',
    emoji: '🛏️',
    actionLabel: 'Rapikan',
    items: [
      { id: 'r1', dirty: '🛏️', clean: '✨', label: 'Lipat Selimut' },
      { id: 'r2', dirty: '🛋️', clean: '✨', label: 'Tata Bantal' },
      { id: 'r3', dirty: '👕', clean: '🧺', label: 'Baju Kotor' },
      { id: 'r4', dirty: '👟', clean: '✅', label: 'Rak Sepatu' },
      { id: 'r5', dirty: '🗑️', clean: '✅', label: 'Buang Sampah' },
      { id: 'r6', dirty: '🪟', clean: '☀️', label: 'Buka Jendela' },
    ],
  },
  {
    id: 'rutin_malam',
    title: 'Level 6 · Rutinitas Sebelum Tidur',
    desc: 'Selesaikan semua kebiasaan baik sebelum bobo nyenyak!',
    emoji: '🌙',
    actionLabel: 'Selesaikan',
    items: [
      { id: 'n1', dirty: '🪥', clean: '✨', label: 'Sikat Gigi Malam' },
      { id: 'n2', dirty: '💧', clean: '✨', label: 'Cuci Kaki' },
      { id: 'n3', dirty: '👕', clean: '✅', label: 'Ganti Piyama' },
      { id: 'n4', dirty: '📖', clean: '✅', label: 'Baca Cerita' },
      { id: 'n5', dirty: '🤲', clean: '🌙', label: 'Doa Sebelum Tidur' },
      { id: 'n6', dirty: '💡', clean: '😴', label: 'Matikan Lampu' },
    ],
  },
];

export const KemandirianAnakGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [task, setTask] = useState<LifeTask | null>(null);
  const [cleaned, setCleaned] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const openTask = (t: LifeTask) => {
    sfx.tap(muted);
    setTask(t);
    setCleaned([]);
    setDone(false);
  };

  if (task) {
    const pct = Math.round((cleaned.length / task.items.length) * 100);
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-2xl mx-auto space-y-6 text-center">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => setTask(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Misi
          </button>
          <span className="text-xs font-bold font-mono-num text-[#059669]">Selesai: {pct}%</span>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-[#14283C]">{task.title}</h3>
          <p className="text-sm text-[#475569] mt-1">{task.desc}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {task.items.map((item) => {
            const isClean = cleaned.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (isClean) return;
                  sfx.correct(muted);
                  const next = [...cleaned, item.id];
                  setCleaned(next);
                  if (next.length >= task.items.length) {
                    setDone(true);
                    sfx.win(muted);
                    onCompleteLevel(task.id, 120, 3);
                  }
                }}
                className={`rounded-2xl border-2 p-5 flex flex-col items-center justify-center gap-2 transition-transform cursor-pointer ${
                  isClean
                    ? 'bg-[#ECFDF5] border-[#34D399]'
                    : 'bg-[#FEF9C3] hover:bg-[#FEF08A] border-[#FDE047] hover:scale-105'
                }`}
              >
                <span className="text-5xl">{isClean ? item.clean : item.dirty}</span>
                <span className="text-xs font-bold text-[#14283C]">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden max-w-md mx-auto">
          <div className="h-full bg-[#10B981] transition-all" style={{ width: `${pct}%` }} />
        </div>

        {done && (
          <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-2xl p-5 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#059669] mx-auto" />
            <p className="font-bold text-base text-[#065F46]">Anak Hebat & Mandiri! Semua Misi Beres (3 Bintang).</p>
            <button type="button" onClick={() => openTask(task)} className="px-5 py-2 rounded-xl bg-[#059669] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
              <RefreshCw className="w-3.5 h-3.5" /> Main Lagi
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {LIFE_TASKS.map((t) => {
        const stars = levelMap[t.id] ?? 0;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => openTask(t)}
            className="bg-[#ECFDF5] border border-[#86EFAC] rounded-[24px] p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">{t.emoji}</span>
              <div className="flex gap-0.5">
                {[1, 2, 3].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
            </div>
            <h4 className="font-bold text-base text-[#14283C]">{t.title}</h4>
            <p className="text-xs text-[#475569]">{t.desc}</p>
          </button>
        );
      })}
    </div>
  );
};

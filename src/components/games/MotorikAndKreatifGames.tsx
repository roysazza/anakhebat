import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Eraser,
  RefreshCw,
  Scissors,
  Star,
} from 'lucide-react';
import { sfx } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

/* =========================================================================
   1. GUNTING CERIA (6 Levels) — Interactive scissor cutting practice
   ========================================================================= */
interface CutLevel {
  id: string;
  title: string;
  desc: string;
  color: string;
  points: { x: number; y: number }[];
}

const CUT_LEVELS: CutLevel[] = [
  {
    id: 'lurus',
    title: 'Level 1 · Garis Lurus',
    desc: 'Geser gunting dari kiri ke kanan mengikuti garis putus-putus!',
    color: '#0284C7',
    points: Array.from({ length: 9 }, (_, i) => ({ x: 40 + i * 35, y: 120 })),
  },
  {
    id: 'tegak',
    title: 'Level 2 · Garis Tegak',
    desc: 'Potong kertas dari atas ke bawah dengan rapi.',
    color: '#059669',
    points: Array.from({ length: 9 }, (_, i) => ({ x: 180, y: 30 + i * 22 })),
  },
  {
    id: 'zigzag',
    title: 'Level 3 · Garis Zig-Zag',
    desc: 'Belok-belok pelan mengikuti puncak dan lembah!',
    color: '#D97706',
    points: [
      { x: 40, y: 150 },
      { x: 80, y: 90 },
      { x: 120, y: 150 },
      { x: 160, y: 90 },
      { x: 200, y: 150 },
      { x: 240, y: 90 },
      { x: 280, y: 150 },
      { x: 320, y: 90 },
    ],
  },
  {
    id: 'gelombang',
    title: 'Level 4 · Ombak Laut',
    desc: 'Ikuti lengkungan ombak laut yang lembut.',
    color: '#0EA5E9',
    points: Array.from({ length: 11 }, (_, i) => ({
      x: 35 + i * 29,
      y: 120 + Math.sin(i * 0.9) * 42,
    })),
  },
  {
    id: 'segitiga',
    title: 'Level 5 · Bentuk Segitiga',
    desc: 'Gunting sekeliling bentuk segitiga kertas!',
    color: '#7C3AED',
    points: [
      { x: 180, y: 36 },
      { x: 225, y: 100 },
      { x: 270, y: 168 },
      { x: 210, y: 168 },
      { x: 150, y: 168 },
      { x: 90, y: 168 },
      { x: 135, y: 100 },
      { x: 180, y: 40 },
    ],
  },
  {
    id: 'lingkaran',
    title: 'Level 6 · Lingkaran Matahari',
    desc: 'Gunting memutar membentuk lingkaran penuh!',
    color: '#EA580C',
    points: Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      return { x: Math.round(180 + Math.cos(a) * 76), y: Math.round(120 + Math.sin(a) * 72) };
    }),
  },
];

export const GuntingCeriaGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [active, setActive] = useState<CutLevel | null>(null);
  const [cutSet, setCutSet] = useState<number[]>([]);
  const [scissorPos, setScissorPos] = useState<{ x: number; y: number } | null>(null);
  const [isDown, setIsDown] = useState(false);
  const [done, setDone] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const openLevel = (lvl: CutLevel) => {
    sfx.tap(muted);
    setActive(lvl);
    setCutSet([]);
    setScissorPos(lvl.points[0]);
    setIsDown(false);
    setDone(false);
  };

  const checkCutAt = (clientX: number, clientY: number) => {
    if (!active || !svgRef.current || done) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 360;
    const y = ((clientY - rect.top) / rect.height) * 240;
    setScissorPos({ x, y });

    const next = [...cutSet];
    let changed = false;
    active.points.forEach((pt, idx) => {
      if (next.includes(idx)) return;
      const dist = Math.hypot(pt.x - x, pt.y - y);
      if (dist <= 30) {
        next.push(idx);
        changed = true;
      }
    });

    if (changed) {
      sfx.step(muted);
      setCutSet(next);
      if (next.length >= active.points.length) {
        setDone(true);
        sfx.win(muted);
        onCompleteLevel(active.id, 120, 3);
      }
    }
  };

  const tapPoint = (idx: number) => {
    if (!active || done || cutSet.includes(idx)) return;
    sfx.step(muted);
    setScissorPos(active.points[idx]);
    const next = [...cutSet, idx];
    setCutSet(next);
    if (next.length >= active.points.length) {
      setDone(true);
      sfx.win(muted);
      onCompleteLevel(active.id, 120, 3);
    }
  };

  if (active) {
    const pct = Math.round((cutSet.length / active.points.length) * 100);
    const polyPath = active.points.map((p) => `${p.x},${p.y}`).join(' ');
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-2xl mx-auto space-y-5 text-center">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => setActive(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Level
          </button>
          <span className="text-xs font-bold font-mono-num text-[#475569]">Terpotong: {pct}%</span>
        </div>

        <div>
          <h3 className="text-xl font-bold text-[#14283C]">{active.title}</h3>
          <p className="text-sm text-[#475569] mt-1">{active.desc} (Bisa digeser atau diketuk satu per satu!)</p>
        </div>

        <div className="bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-3xl p-3 touch-none select-none overflow-hidden">
          <svg
            ref={svgRef}
            viewBox="0 0 360 240"
            className="w-full h-auto max-h-[300px] cursor-crosshair"
            onPointerDown={(e) => { setIsDown(true); checkCutAt(e.clientX, e.clientY); }}
            onPointerMove={(e) => { if (isDown) checkCutAt(e.clientX, e.clientY); }}
            onPointerUp={() => setIsDown(false)}
            onPointerLeave={() => setIsDown(false)}
          >
            {/* Paper pattern background */}
            <rect x="10" y="10" width="340" height="220" rx="20" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
            <polyline
              points={polyPath}
              fill="none"
              stroke={active.color}
              strokeWidth="4"
              strokeDasharray="10 10"
              strokeLinecap="round"
              opacity={0.45}
            />
            {active.points.map((pt, idx) => {
              const isCut = cutSet.includes(idx);
              return (
                <g key={idx} onClick={() => tapPoint(idx)} className="cursor-pointer">
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isCut ? 10 : 14}
                    fill={isCut ? '#10B981' : '#FEF9C3'}
                    stroke={isCut ? '#059669' : active.color}
                    strokeWidth="2.5"
                  />
                  {!isCut && (
                    <text x={pt.x} y={pt.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#14283C">
                      {idx + 1}
                    </text>
                  )}
                  {isCut && (
                    <text x={pt.x} y={pt.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
                      ✓
                    </text>
                  )}
                </g>
              );
            })}
            {scissorPos && !done && (
              <text x={scissorPos.x - 10} y={scissorPos.y + 8} fontSize="24" pointerEvents="none">
                ✂️
              </text>
            )}
          </svg>
        </div>

        <div className="h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden max-w-md mx-auto">
          <div className="h-full bg-[#10B981] transition-all" style={{ width: `${pct}%` }} />
        </div>

        {done ? (
          <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-2xl p-5 space-y-3">
            <Award className="w-12 h-12 text-[#059669] mx-auto" />
            <p className="text-lg font-bold text-[#065F46]">Rapi Sekali! Kertas Berhasil Digunting (3 Bintang).</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => openLevel(active)} className="px-5 py-2.5 rounded-xl bg-white border border-[#A7F3D0] text-[#065F46] font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer">
                <RefreshCw className="w-4 h-4" /> Ulangi
              </button>
              <button type="button" onClick={() => setActive(null)} className="px-5 py-2.5 rounded-xl bg-[#059669] text-white font-bold text-sm cursor-pointer">
                Pilih Pola Lain
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => openLevel(active)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#64748B] hover:text-[#0369A1] cursor-pointer"
          >
            <Scissors className="w-3.5 h-3.5" /> Reset Gunting
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {CUT_LEVELS.map((lvl) => {
        const stars = levelMap[lvl.id] ?? 0;
        return (
          <button
            key={lvl.id}
            type="button"
            onClick={() => openLevel(lvl)}
            className="bg-[#FFFBEB] border border-[#FDE68A] rounded-[24px] p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-2xl shadow-2xs">✂️</span>
              <div className="flex gap-0.5">
                {[1, 2, 3].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-base text-[#14283C]">{lvl.title}</h4>
              <p className="text-xs text-[#475569] mt-1">{lvl.desc}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
};

/* =========================================================================
   2. TEBAK GAMBAR MISTERI (12 Levels) — Reveal tiles & guess the object!
   ========================================================================= */
interface MysteryItem {
  id: string;
  level: number;
  emoji: string;
  answer: string;
  clue: string;
  options: string[];
  bg: string;
}

const MYSTERY_ITEMS: MysteryItem[] = [
  { id: 'm1', level: 1, emoji: '🐘', answer: 'Gajah', clue: 'Hewan besar bertelinga lebar dan berbelalai panjang.', options: ['Gajah', 'Kucing', 'Rusa', 'Bebek'], bg: 'from-[#FEF9C3] to-[#E0F2FE]' },
  { id: 'm2', level: 2, emoji: '🍓', answer: 'Stroberi', clue: 'Buah merah berbintik kecil, rasanya manis segar.', options: ['Stroberi', 'Pisang', 'Melon', 'Kelapa'], bg: 'from-[#FCE7F3] to-[#FFF1F2]' },
  { id: 'm3', level: 3, emoji: '🚀', answer: 'Roket', clue: 'Kendaraan terbang jauh ke luar angkasa.', options: ['Roket', 'Perahu', 'Sepeda', 'Kereta'], bg: 'from-[#EEF2FF] to-[#E0F2FE]' },
  { id: 'm4', level: 4, emoji: '🦒', answer: 'Jerapah', clue: 'Berleher tinggi untuk makan daun di puncak pohon.', options: ['Jerapah', 'Panda', 'Katak', 'Kelinci'], bg: 'from-[#FEF9C3] to-[#FFEDD5]' },
  { id: 'm5', level: 5, emoji: '🍉', answer: 'Semangka', clue: 'Kulitnya hijau, dalamnya merah berair dan manis.', options: ['Semangka', 'Jeruk', 'Anggur', 'Apel'], bg: 'from-[#ECFDF5] to-[#FFF1F2]' },
  { id: 'm6', level: 6, emoji: '🐢', answer: 'Kura-kura', clue: 'Membawa rumah tempurung di punggungnya.', options: ['Kura-kura', 'Burung', 'Kambing', 'Singa'], bg: 'from-[#ECFDF5] to-[#E0F2FE]' },
  { id: 'm7', level: 7, emoji: '✈️', answer: 'Pesawat', clue: 'Punya sayap lebar dan terbang di atas awan.', options: ['Pesawat', 'Mobil', 'Kapal selam', 'Truk'], bg: 'from-[#E0F2FE] to-[#F0F9FF]' },
  { id: 'm8', level: 8, emoji: '🦋', answer: 'Kupu-kupu', clue: 'Berawal dari ulat lalu bersayap warna-warni.', options: ['Kupu-kupu', 'Ikan', 'Semut', 'Lebah'], bg: 'from-[#F5F3FF] to-[#FCE7F3]' },
  { id: 'm9', level: 9, emoji: '🌻', answer: 'Bunga Matahari', clue: 'Berwarna kuning cerah dan menghadap cahaya matahari.', options: ['Bunga Matahari', 'Kaktus', 'Jamur', 'Rumput'], bg: 'from-[#FEF9C3] to-[#ECFDF5]' },
  { id: 'm10', level: 10, emoji: '🐧', answer: 'Pinguin', clue: 'Burung lucu berwarna hitam putih dari tempat dingin.', options: ['Pinguin', 'Ayam', 'Elang', 'Merpati'], bg: 'from-[#E0F2FE] to-[#EEF2FF]' },
  { id: 'm11', level: 11, emoji: '🕌', answer: 'Masjid', clue: 'Tempat umat Islam berkumpul untuk sholat berjamaah.', options: ['Masjid', 'Pasar', 'Pelabuhan', 'Stasiun'], bg: 'from-[#ECFDF5] to-[#FEF9C3]' },
  { id: 'm12', level: 12, emoji: '🌈', answer: 'Pelangi', clue: 'Lengkung warna-warni cantik setelah hujan reda.', options: ['Pelangi', 'Bulan', 'Salju', 'Angin'], bg: 'from-[#FCE7F3] via-[#FEF9C3] to-[#E0F2FE]' },
];

export const TebakGambarGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [active, setActive] = useState<MysteryItem | null>(null);
  const [opened, setOpened] = useState<number[]>([4]); // center tile or let kid open
  const [picked, setPicked] = useState<string | null>(null);

  const openLevel = (item: MysteryItem) => {
    sfx.tap(muted);
    setActive(item);
    setOpened([]);
    setPicked(null);
  };

  if (active) {
    const isCorrect = picked === active.answer;
    const earnedStars = opened.length <= 3 ? 3 : opened.length <= 6 ? 2 : 1;

    const handleGuess = (opt: string) => {
      if (picked) return;
      setPicked(opt);
      setOpened([0, 1, 2, 3, 4, 5, 6, 7, 8]);
      if (opt === active.answer) {
        sfx.win(muted);
        onCompleteLevel(active.id, Math.max(40, 150 - opened.length * 10), earnedStars);
      } else {
        sfx.wrong(muted);
      }
    };

    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-xl mx-auto space-y-5 text-center">
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => setActive(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Level
          </button>
          <span className="text-xs font-bold font-mono-num text-[#475569]">
            Level {active.level} · Kotak dibuka: {opened.length}/9
          </span>
        </div>

        <p className="text-sm font-semibold text-[#475569]">
          Ketuk kotak angka untuk mengintip gambar. Makin sedikit dibuka, makin banyak bintang!
        </p>

        {/* Mystery Reveal Grid */}
        <div className={`relative w-64 h-64 mx-auto rounded-3xl overflow-hidden border-2 border-[#BAE6FD] bg-gradient-to-br ${active.bg} flex items-center justify-center shadow-inner`}>
          <span className="text-[120px] leading-none select-none">{active.emoji}</span>
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
            {Array.from({ length: 9 }).map((_, idx) => {
              const isOpen = opened.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (isOpen || picked) return;
                    sfx.flip(muted);
                    setOpened((prev) => [...prev, idx]);
                  }}
                  className={`border border-white/60 flex items-center justify-center font-bold text-lg transition-opacity duration-200 cursor-pointer ${
                    isOpen
                      ? 'opacity-0 pointer-events-none'
                      : 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs font-semibold text-[#0369A1] bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl px-4 py-2.5">
          Petunjuk: {active.clue}
        </p>

        <div className="grid grid-cols-2 gap-3">
          {active.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleGuess(opt)}
              className={`min-h-[54px] rounded-2xl border-2 px-4 py-3 font-bold text-sm sm:text-base cursor-pointer transition-colors ${
                picked
                  ? opt === active.answer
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
          <div className={`rounded-2xl p-4 space-y-2 border ${isCorrect ? 'bg-[#ECFDF5] border-[#6EE7B7]' : 'bg-[#FFF1F2] border-[#FDA4AF]'}`}>
            <p className="font-bold text-sm text-[#14283C]">
              {isCorrect ? `Hebat! Benar sekali, itu ${active.answer}!` : `Gambarnya adalah ${active.answer}.`}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button type="button" onClick={() => openLevel(active)} className="px-4 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#334155] cursor-pointer">
                Main Lagi
              </button>
              {active.level < MYSTERY_ITEMS.length && (
                <button
                  type="button"
                  onClick={() => openLevel(MYSTERY_ITEMS[active.level])}
                  className="px-5 py-2 rounded-xl bg-[#0284C7] text-white text-xs font-bold cursor-pointer"
                >
                  Level {active.level + 1}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {MYSTERY_ITEMS.map((item) => {
        const stars = levelMap[item.id] ?? 0;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => openLevel(item)}
            className="bg-[#E0F2FE] border border-[#7DD3FC] rounded-[24px] p-5 text-center hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2.5"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#0284C7] text-white mx-auto flex items-center justify-center text-xl font-bold">
              {stars > 0 ? item.emoji : '?'}
            </div>
            <p className="font-bold text-sm text-[#14283C]">Misteri Level {item.level}</p>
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
   3. JIPLAK GARIS & HURUF (8 Levels) — Pre-writing fine-motor canvas
   ========================================================================= */
const TRACE_LEVELS = [
  { id: 'garis', title: 'Level 1 · Garis Mendatar', path: 'M 40 120 L 320 120', color: '#0284C7' },
  { id: 'lengkung', title: 'Level 2 · Bukit Lengkung', path: 'M 40 180 Q 180 20 320 180', color: '#059669' },
  { id: 'lingkaran', title: 'Level 3 · Lingkaran Besar', path: 'M 180 40 A 80 80 0 1 1 179.9 40 Z', color: '#D97706' },
  { id: 'huruf_a', title: 'Level 4 · Huruf A', path: 'M 110 200 L 180 40 L 250 200 M 138 140 L 222 140', color: '#7C3AED' },
  { id: 'angka_1', title: 'Level 5 · Angka 1', path: 'M 145 75 L 185 40 L 185 200 M 145 200 L 225 200', color: '#EA580C' },
  { id: 'angka_3', title: 'Level 6 · Angka 3', path: 'M 135 60 Q 225 35 215 95 Q 205 115 160 118 Q 225 125 220 170 Q 210 205 130 190', color: '#0D9488' },
  { id: 'bintang', title: 'Level 7 · Bintang Ceria', path: 'M 180 35 L 208 98 L 278 104 L 224 148 L 240 212 L 180 176 L 120 212 L 136 148 L 82 104 L 152 98 Z', color: '#E11D48' },
  { id: 'hijaiyah_ba', title: 'Level 8 · Huruf ب (Ba)', path: 'M 265 95 Q 275 155 180 155 Q 85 155 95 95', dot: { x: 180, y: 192 }, color: '#0284C7' },
];

export const JiplakGarisGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [active, setActive] = useState<(typeof TRACE_LEVELS)[number] | null>(null);
  const [strokes, setStrokes] = useState<string[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [penColor, setPenColor] = useState('#0284C7');
  const [strokeCount, setStrokeCount] = useState(0);
  const [saved, setSaved] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const getPt = (clientX: number, clientY: number) => {
    const rect = svgRef.current!.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 360,
      y: ((clientY - rect.top) / rect.height) * 240,
    };
  };

  const openLevel = (lvl: (typeof TRACE_LEVELS)[number]) => {
    sfx.tap(muted);
    setActive(lvl);
    setStrokes([]);
    setPenColor(lvl.color);
    setStrokeCount(0);
    setSaved(false);
  };

  if (active) {
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-2xl mx-auto space-y-5 text-center">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => setActive(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Level
          </button>
          <span className="text-xs font-bold text-[#475569]">{active.title}</span>
        </div>

        <p className="text-sm text-[#475569]">Tebalkan garis putus-putus dengan jari atau mouse ya!</p>

        <div className="flex items-center justify-center gap-2">
          {['#0284C7', '#059669', '#D97706', '#E11D48', '#7C3AED'].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setPenColor(c)}
              className={`w-8 h-8 rounded-full border-2 cursor-pointer ${penColor === c ? 'border-[#14283C] scale-110' : 'border-white shadow-sm'}`}
              style={{ backgroundColor: c }}
              aria-label={`Pilih warna ${c}`}
            />
          ))}
          <button
            type="button"
            onClick={() => { setStrokes([]); setStrokeCount(0); setSaved(false); }}
            className="ml-2 px-3 py-1.5 rounded-xl bg-[#F1F5F9] text-xs font-bold text-[#475569] inline-flex items-center gap-1 cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" /> Bersihkan
          </button>
        </div>

        <div className="bg-[#F8FAFC] border-2 border-[#DCEBFA] rounded-3xl overflow-hidden touch-none select-none">
          <svg
            ref={svgRef}
            viewBox="0 0 360 240"
            className="w-full h-auto max-h-[300px] cursor-crosshair"
            onPointerDown={(e) => {
              const p = getPt(e.clientX, e.clientY);
              setDrawing(true);
              setStrokes((prev) => [...prev, `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`]);
              setStrokeCount((c) => c + 1);
            }}
            onPointerMove={(e) => {
              if (!drawing) return;
              const p = getPt(e.clientX, e.clientY);
              setStrokes((prev) => {
                if (prev.length === 0) return prev;
                const copy = [...prev];
                copy[copy.length - 1] += ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
                return copy;
              });
            }}
            onPointerUp={() => setDrawing(false)}
            onPointerLeave={() => setDrawing(false)}
          >
            <path d={active.path} fill="none" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="14 14" opacity="0.55" />
            {'dot' in active && active.dot && (
              <circle cx={active.dot.x} cy={active.dot.y} r="10" fill="#94A3B8" opacity="0.6" />
            )}
            {strokes.map((d, i) => (
              <path key={i} d={d} fill="none" stroke={penColor} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </svg>
        </div>

        <button
          type="button"
          disabled={strokeCount === 0}
          onClick={() => {
            sfx.win(muted);
            setSaved(true);
            onCompleteLevel(active.id, 100, 3);
          }}
          className="px-6 py-3 rounded-xl bg-[#059669] hover:bg-[#047857] disabled:opacity-45 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{saved ? 'Selesai & Tersimpan (3 Bintang)!' : 'Aku Sudah Selesai Menjiplak!'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {TRACE_LEVELS.map((lvl) => {
        const stars = levelMap[lvl.id] ?? 0;
        return (
          <button
            key={lvl.id}
            type="button"
            onClick={() => openLevel(lvl)}
            className="bg-white border border-[#CFE7FB] rounded-[24px] p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-3"
          >
            <div className="bg-[#F0F9FF] rounded-2xl p-2 flex items-center justify-center">
              <svg viewBox="0 0 360 240" className="w-full h-16">
                <path d={lvl.path} fill="none" stroke={lvl.color} strokeWidth="14" strokeDasharray="16 14" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex items-center justify-between gap-2">
              <p className="font-bold text-xs text-[#14283C]">{lvl.title}</p>
              <div className="flex gap-0.5 shrink-0">
                {[1, 2, 3].map((s) => (
                  <Star key={s} className={`w-3.5 h-3.5 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

/* =========================================================================
   4. MEWARNAI KANVAS CERIA (6 Levels) — Tap-to-fill SVG coloring book
   ========================================================================= */
const PALETTE = ['#EF4444', '#F97316', '#FACC15', '#22C55E', '#0EA5E9', '#6366F1', '#EC4899', '#A855F7', '#92400E', '#FFFFFF'];

interface ColorPart {
  id: string;
  el: 'rect' | 'circle' | 'polygon' | 'ellipse';
  attrs: Record<string, string | number>;
}

interface ColorScene {
  id: string;
  title: string;
  emoji: string;
  parts: ColorPart[];
}

const COLOR_SCENES: ColorScene[] = [
  {
    id: 'rumah',
    title: 'Level 1 · Rumah Ceria',
    emoji: '🏠',
    parts: [
      { id: 'sky', el: 'rect', attrs: { x: 0, y: 0, width: 320, height: 180 } },
      { id: 'grass', el: 'rect', attrs: { x: 0, y: 170, width: 320, height: 60 } },
      { id: 'sun', el: 'circle', attrs: { cx: 265, cy: 48, r: 24 } },
      { id: 'wall', el: 'rect', attrs: { x: 95, y: 105, width: 130, height: 85 } },
      { id: 'roof', el: 'polygon', attrs: { points: '78,108 160,48 242,108' } },
      { id: 'door', el: 'rect', attrs: { x: 142, y: 138, width: 36, height: 52 } },
      { id: 'winL', el: 'rect', attrs: { x: 110, y: 122, width: 22, height: 22 } },
      { id: 'winR', el: 'rect', attrs: { x: 188, y: 122, width: 22, height: 22 } },
    ],
  },
  {
    id: 'kupu',
    title: 'Level 2 · Kupu-kupu',
    emoji: '🦋',
    parts: [
      { id: 'bg', el: 'rect', attrs: { x: 0, y: 0, width: 320, height: 230 } },
      { id: 'tl', el: 'ellipse', attrs: { cx: 112, cy: 88, rx: 48, ry: 36 } },
      { id: 'tr', el: 'ellipse', attrs: { cx: 208, cy: 88, rx: 48, ry: 36 } },
      { id: 'bl', el: 'ellipse', attrs: { cx: 120, cy: 145, rx: 36, ry: 28 } },
      { id: 'br', el: 'ellipse', attrs: { cx: 200, cy: 145, rx: 36, ry: 28 } },
      { id: 'body', el: 'ellipse', attrs: { cx: 160, cy: 122, rx: 14, ry: 52 } },
      { id: 'head', el: 'circle', attrs: { cx: 160, cy: 62, r: 16 } },
    ],
  },
  {
    id: 'roket',
    title: 'Level 3 · Roket Angkasa',
    emoji: '🚀',
    parts: [
      { id: 'space', el: 'rect', attrs: { x: 0, y: 0, width: 320, height: 230 } },
      { id: 'planet', el: 'circle', attrs: { cx: 56, cy: 52, r: 22 } },
      { id: 'finL', el: 'polygon', attrs: { points: '130,145 98,185 134,175' } },
      { id: 'finR', el: 'polygon', attrs: { points: '190,145 222,185 186,175' } },
      { id: 'body', el: 'rect', attrs: { x: 132, y: 78, width: 56, height: 100, rx: 16 } },
      { id: 'nose', el: 'polygon', attrs: { points: '132,82 160,28 188,82' } },
      { id: 'win', el: 'circle', attrs: { cx: 160, cy: 112, r: 16 } },
      { id: 'flame', el: 'polygon', attrs: { points: '144,178 160,218 176,178' } },
    ],
  },
  {
    id: 'bunga',
    title: 'Level 4 · Bunga Taman',
    emoji: '🌸',
    parts: [
      { id: 'bg', el: 'rect', attrs: { x: 0, y: 0, width: 320, height: 230 } },
      { id: 'stem', el: 'rect', attrs: { x: 152, y: 115, width: 16, height: 95 } },
      { id: 'leafL', el: 'ellipse', attrs: { cx: 126, cy: 168, rx: 28, ry: 12 } },
      { id: 'leafR', el: 'ellipse', attrs: { cx: 194, cy: 168, rx: 28, ry: 12 } },
      { id: 'p1', el: 'circle', attrs: { cx: 160, cy: 52, r: 24 } },
      { id: 'p2', el: 'circle', attrs: { cx: 198, cy: 84, r: 24 } },
      { id: 'p3', el: 'circle', attrs: { cx: 182, cy: 126, r: 24 } },
      { id: 'p4', el: 'circle', attrs: { cx: 138, cy: 126, r: 24 } },
      { id: 'p5', el: 'circle', attrs: { cx: 122, cy: 84, r: 24 } },
      { id: 'center', el: 'circle', attrs: { cx: 160, cy: 92, r: 22 } },
    ],
  },
  {
    id: 'ikan',
    title: 'Level 5 · Ikan Laut',
    emoji: '🐠',
    parts: [
      { id: 'sea', el: 'rect', attrs: { x: 0, y: 0, width: 320, height: 230 } },
      { id: 'tail', el: 'polygon', attrs: { points: '70,115 24,72 24,158' } },
      { id: 'finT', el: 'polygon', attrs: { points: '130,78 165,36 190,78' } },
      { id: 'body', el: 'ellipse', attrs: { cx: 160, cy: 115, rx: 88, ry: 48 } },
      { id: 'stripe', el: 'rect', attrs: { x: 145, y: 69, width: 22, height: 92 } },
      { id: 'eye', el: 'circle', attrs: { cx: 215, cy: 102, r: 10 } },
    ],
  },
  {
    id: 'masjid',
    title: 'Level 6 · Masjid Indah',
    emoji: '🕌',
    parts: [
      { id: 'sky', el: 'rect', attrs: { x: 0, y: 0, width: 320, height: 230 } },
      { id: 'dome', el: 'circle', attrs: { cx: 160, cy: 95, r: 44 } },
      { id: 'base', el: 'rect', attrs: { x: 85, y: 108, width: 150, height: 95 } },
      { id: 'towerL', el: 'rect', attrs: { x: 48, y: 68, width: 26, height: 135 } },
      { id: 'towerR', el: 'rect', attrs: { x: 246, y: 68, width: 26, height: 135 } },
      { id: 'door', el: 'rect', attrs: { x: 140, y: 145, width: 40, height: 58, rx: 14 } },
      { id: 'moon', el: 'circle', attrs: { cx: 280, cy: 36, r: 16 } },
    ],
  },
];

export const MewarnaiCeriaGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [scene, setScene] = useState<ColorScene | null>(null);
  const [brush, setBrush] = useState('#0EA5E9');
  const [fills, setFills] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const openScene = (sc: ColorScene) => {
    sfx.tap(muted);
    setScene(sc);
    setFills({});
    setDone(false);
  };

  const coloredCount = useMemo(
    () => Object.values(fills).filter((v) => v && v !== '#FFFFFF').length,
    [fills]
  );

  if (scene) {
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-2xl mx-auto space-y-5 text-center">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => setScene(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Gambar
          </button>
          <span className="text-xs font-bold text-[#475569]">{scene.title}</span>
        </div>

        <p className="text-sm text-[#475569]">Pilih warna di bawah, lalu ketuk bagian gambar untuk mewarnai!</p>

        <div className="bg-[#F8FAFC] border-2 border-[#DCEBFA] rounded-3xl overflow-hidden p-3">
          <svg viewBox="0 0 320 230" className="w-full h-auto max-h-[300px]">
            {scene.parts.map((p) => {
              const fill = fills[p.id] || '#FFFFFF';
              const common = {
                ...p.attrs,
                fill,
                stroke: '#14283C',
                strokeWidth: 3,
                className: 'cursor-pointer transition-colors',
                onClick: () => {
                  sfx.tap(muted);
                  setFills((prev) => ({ ...prev, [p.id]: brush }));
                },
              };
              if (p.el === 'rect') return <rect key={p.id} {...common} />;
              if (p.el === 'circle') return <circle key={p.id} {...common} />;
              if (p.el === 'ellipse') return <ellipse key={p.id} {...common} />;
              return <polygon key={p.id} {...common} />;
            })}
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {PALETTE.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => { sfx.tap(muted); setBrush(c); }}
              className={`w-9 h-9 rounded-full border-2 cursor-pointer transition-transform ${brush === c ? 'border-[#14283C] scale-115 shadow-md' : 'border-slate-300'}`}
              style={{ backgroundColor: c }}
              aria-label={`Warna ${c}`}
            />
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => setFills({})} className="px-4 py-2.5 rounded-xl bg-[#F1F5F9] text-xs font-bold text-[#475569] inline-flex items-center gap-1.5 cursor-pointer">
            <RefreshCw className="w-3.5 h-3.5" /> Reset Warna
          </button>
          <button
            type="button"
            disabled={coloredCount < 2}
            onClick={() => {
              sfx.win(muted);
              setDone(true);
              onCompleteLevel(scene.id, 120, 3);
            }}
            className="px-6 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] disabled:opacity-45 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{done ? 'Karya Tersimpan (3 Bintang)!' : 'Simpan Karyaku'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {COLOR_SCENES.map((sc) => {
        const stars = levelMap[sc.id] ?? 0;
        return (
          <button
            key={sc.id}
            type="button"
            onClick={() => openScene(sc)}
            className="bg-[#FCE7F3]/75 border border-[#FBCFE8] rounded-[24px] p-5 text-center hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2.5"
          >
            <div className="text-4xl">{sc.emoji}</div>
            <p className="font-bold text-sm text-[#14283C]">{sc.title}</p>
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

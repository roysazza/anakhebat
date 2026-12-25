import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eraser,
  Printer,
  RotateCcw,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { DuniaItem, DuniaModuleKind, LevelContent } from '../data/duniaBelajarTypes';

interface PlayerShellProps {
  item: DuniaItem;
  levelData: LevelContent;
  kind: DuniaModuleKind;
  draftText: string;
  onSaveDraft: (text: string) => void;
  onComplete: (stars: number) => void;
  onBack: () => void;
  onNextLevel?: () => void;
  hasNextLevel: boolean;
}

function speakWord(text: string, lang: 'id-ID' | 'en-US') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = lang === 'en-US' ? 0.85 : 0.9;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech synthesis errors on restricted devices.
  }
}

const CompletionCard: React.FC<{
  stars: number;
  title: string;
  hasNextLevel: boolean;
  onReplay: () => void;
  onNext?: () => void;
  onBack: () => void;
}> = ({ stars, title, hasNextLevel, onReplay, onNext, onBack }) => (
  <div className="bg-gradient-to-br from-[#FFFBEB] via-white to-[#FCE7F3] border border-[#FDE68A] rounded-[28px] p-8 text-center space-y-5 shadow-md">
    <div className="flex items-center justify-center gap-2">
      {[1, 2, 3].map((s) => (
        <Star
          key={s}
          className={`w-10 h-10 ${
            s <= stars ? 'text-[#F59E0B] fill-[#FBBF24]' : 'text-[#CBD5E1]'
          }`}
        />
      ))}
    </div>
    <div>
      <p className="text-xs font-extrabold uppercase tracking-wider text-[#DB2777]">
        Level Selesai!
      </p>
      <h3 className="text-2xl font-extrabold text-[#1C2F57] mt-1">{title}</h3>
      <p className="text-sm text-[#475569] mt-1">
        Hebat sekali! Kamu meraih <strong>+{stars * 10} bintang</strong>.
      </p>
    </div>
    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
      <button
        type="button"
        onClick={onReplay}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F1F5F9] text-[#334155] text-sm font-bold hover:bg-[#E2E8F0] cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        Main Lagi
      </button>
      {hasNextLevel && onNext && (
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#DB2777] text-white text-sm font-bold hover:opacity-95 cursor-pointer shadow-sm"
        >
          Level Berikutnya
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C2F57] text-white text-sm font-bold hover:bg-[#152442] cursor-pointer"
      >
        Daftar Level
      </button>
    </div>
  </div>
);

/* 1. QUIZ PLAYER */
const QuizPlayer: React.FC<{
  levelData: LevelContent;
  onComplete: (stars: number) => void;
  onBack: () => void;
  onNextLevel?: () => void;
  hasNextLevel: boolean;
}> = ({ levelData, onComplete, onBack, onNextLevel, hasNextLevel }) => {
  const questions = levelData.questions ?? [];
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    const ratio = questions.length > 0 ? correctCount / questions.length : 1;
    const stars = ratio >= 1 ? 3 : ratio >= 0.5 ? 2 : 1;
    return (
      <CompletionCard
        stars={stars}
        title={`${correctCount}/${questions.length} Jawaban Benar!`}
        hasNextLevel={hasNextLevel}
        onReplay={reset}
        onNext={onNextLevel}
        onBack={onBack}
      />
    );
  }

  if (!q) return null;

  const handlePick = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === q.answerIndex) setCorrectCount((c) => c + 1);
  };

  const handleNext = () => {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
      setPicked(null);
    } else {
      const ratio = (correctCount) / (questions.length || 1);
      const stars = ratio >= 1 ? 3 : ratio >= 0.5 ? 2 : 1;
      setFinished(true);
      onComplete(stars);
    }
  };

  return (
    <div className="bg-white border border-[#DCEBFA] rounded-[28px] p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-1">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full ${
                i < idx
                  ? 'bg-[#10B981]'
                  : i === idx
                    ? 'bg-[#0284C7]'
                    : 'bg-[#E2E8F0]'
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-mono-num font-bold text-[#64748B] shrink-0">
          {idx + 1}/{questions.length}
        </span>
      </div>

      <div className="text-center space-y-3 py-2">
        {q.visual && (
          <div className="inline-flex items-center justify-center px-6 py-4 rounded-3xl bg-gradient-to-br from-[#F0F9FF] to-[#FCE7F3] border border-[#DCEBFA] text-4xl sm:text-5xl tracking-wider">
            {q.visual}
          </div>
        )}
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#1C2F57] leading-snug">
          {q.prompt}
        </h3>
        <button
          type="button"
          onClick={() => speakWord(q.prompt, 'id-ID')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E0F2FE] text-[#0369A1] text-xs font-bold hover:bg-[#BAE6FD] cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" />
          Bacakan Soal
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map((opt, optIdx) => {
          const isPicked = picked === optIdx;
          const isRight = optIdx === q.answerIndex;
          let cls =
            'bg-[#F8FBFF] border-[#DCEBFA] text-[#1C2F57] hover:border-[#38BDF8] hover:bg-[#E0F2FE]/60';
          if (picked !== null) {
            if (isRight) cls = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]';
            else if (isPicked) cls = 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]';
            else cls = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]';
          }

          return (
            <button
              key={optIdx}
              type="button"
              onClick={() => handlePick(optIdx)}
              disabled={picked !== null}
              className={`p-4 rounded-2xl border-2 text-left text-base font-bold transition-all flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
            >
              <span>{opt}</span>
              {picked !== null && isRight && <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />}
              {picked !== null && isPicked && !isRight && <XCircle className="w-5 h-5 text-[#E11D48] shrink-0" />}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#0C4A6E] font-medium">{q.explanation}</p>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1C2F57] text-white text-sm font-bold hover:bg-[#152442] shrink-0 cursor-pointer"
          >
            {idx + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Bintang'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

/* 2. DENGAR & TIRU PLAYER (Matching Screenshot 5!) */
const DengarTiruPlayer: React.FC<{
  levelData: LevelContent;
  onComplete: (stars: number) => void;
  onBack: () => void;
  onNextLevel?: () => void;
  hasNextLevel: boolean;
}> = ({ levelData, onComplete, onBack, onNextLevel, hasNextLevel }) => {
  const cards = levelData.listenCards ?? [];
  const [idx, setIdx] = useState(0);
  const [doneCount, setDoneCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const card = cards[idx];

  const reset = () => {
    setIdx(0);
    setDoneCount(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <CompletionCard
        stars={3}
        title={`Hebat! ${cards.length} kata berhasil ditirukan!`}
        hasNextLevel={hasNextLevel}
        onReplay={reset}
        onNext={onNextLevel}
        onBack={onBack}
      />
    );
  }
  if (!card) return null;

  const advance = () => {
    setDoneCount((c) => c + 1);
    if (idx + 1 < cards.length) {
      const next = cards[idx + 1];
      setIdx(idx + 1);
      speakWord(next.word, next.lang);
    } else {
      setFinished(true);
      onComplete(3);
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#BAE6FD]/60 via-[#E0F2FE]/50 to-[#DCFCE7]/50 border border-[#BAE6FD] rounded-[28px] p-5 sm:p-7 space-y-5">
      {/* Segmented progress */}
      <div className="flex items-center gap-2">
        {cards.map((_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full ${
              i < idx ? 'bg-[#10B981]' : i === idx ? 'bg-[#7C3AED]' : 'bg-white/70'
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Illustrated Card */}
        <div className="md:col-span-7 bg-[#FFF7ED] border-4 border-white rounded-[28px] aspect-[4/3] flex flex-col items-center justify-center shadow-lg relative p-6">
          <button
            type="button"
            aria-label="Dengarkan kata"
            onClick={() => speakWord(card.word, card.lang)}
            className="w-10 h-10 rounded-full bg-[#7C3AED] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer absolute top-4 right-4"
          >
            <Volume2 className="w-5 h-5" />
          </button>
          <span className="text-8xl sm:text-9xl select-none">{card.emoji}</span>
        </div>

        {/* Control Panel */}
        <div className="md:col-span-5 bg-white rounded-[24px] p-5 sm:p-6 shadow-md space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#DCFCE7] text-[#047857]">
              {card.lang === 'en-US' ? 'English' : 'Indonesia'}
            </span>
            <span className="text-xs font-semibold text-[#64748B]">{card.categoryTag}</span>
          </div>

          <div>
            <p className="text-xs text-[#64748B] font-semibold">Kata:</p>
            <h3 className="text-3xl font-extrabold text-[#1C2F57]">{card.word}</h3>
            {card.meaning && (
              <p className="text-sm font-semibold text-[#DB2777] mt-0.5">Arti: {card.meaning}</p>
            )}
          </div>

          <p className="text-xs font-bold text-[#0369A1]">Giliran si kecil menirukan...</p>

          <button
            type="button"
            onClick={() => speakWord(card.word, card.lang)}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer shadow-sm"
          >
            <Volume2 className="w-4 h-4" />
            Dengar Lagi
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => speakWord(card.word, card.lang)}
              className="py-3 rounded-xl bg-[#F3E8FF] border border-[#DDD6FE] text-[#6D28D9] text-xs font-bold hover:bg-[#EDE9FE] cursor-pointer"
            >
              Ulangi
              <span className="block text-[10px] font-normal opacity-80">coba lagi yuk</span>
            </button>
            <button
              type="button"
              onClick={advance}
              className="py-3 rounded-xl bg-[#10B981] text-white text-xs font-bold hover:bg-[#059669] cursor-pointer shadow-sm"
            >
              <span className="inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Bisa!
              </span>
              <span className="block text-[10px] font-normal opacity-90">diucapkan benar</span>
            </button>
          </div>
          <p className="text-[11px] text-center text-[#94A3B8]">
            Kartu {doneCount + 1} dari {cards.length}
          </p>
        </div>
      </div>
    </div>
  );
};

/* 3. DRAWING PAD PLAYER */
const DRAW_COLORS = ['#1C2F57', '#EC4899', '#0284C7', '#10B981', '#F59E0B', '#7C3AED', '#EF4444'];

const DrawingPadPlayer: React.FC<{
  levelData: LevelContent;
  onComplete: (stars: number) => void;
  onBack: () => void;
  onNextLevel?: () => void;
  hasNextLevel: boolean;
}> = ({ levelData, onComplete, onBack, onNextLevel, hasNextLevel }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [color, setColor] = useState('#EC4899');
  const [brush, setBrush] = useState(8);
  const [drawing, setDrawing] = useState(false);
  const [strokes, setStrokes] = useState(0);
  const [finished, setFinished] = useState(false);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const p = getPos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = brush;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    setDrawing(true);
    setStrokes((s) => s + 1);
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const handleUp = () => setDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokes(0);
  };

  if (finished) {
    return (
      <CompletionCard
        stars={3}
        title="Karya gambarmu keren sekali!"
        hasNextLevel={hasNextLevel}
        onReplay={() => {
          setFinished(false);
          setStrokes(0);
        }}
        onNext={onNextLevel}
        onBack={onBack}
      />
    );
  }

  const guide = levelData.drawGuide ?? 'free';

  return (
    <div className="bg-white border border-[#FBCFE8] rounded-[28px] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          {DRAW_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Pilih warna ${c}`}
              onClick={() => setColor(c)}
              className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                color === c ? 'scale-110 border-[#1C2F57] ring-2 ring-[#BAE6FD]' : 'border-white shadow-xs'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {[5, 10, 16].map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setBrush(sz)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                brush === sz
                  ? 'bg-[#1C2F57] text-white border-[#1C2F57]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
              }`}
            >
              {sz === 5 ? 'Tipis' : sz === 10 ? 'Sedang' : 'Tebal'}
            </button>
          ))}
          <button
            type="button"
            onClick={clearCanvas}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFF1F2] text-[#BE123C] text-xs font-bold hover:bg-[#FFE4E6] cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" />
            Bersihkan
          </button>
        </div>
      </div>

      {/* Canvas with SVG tracing overlay */}
      <div className="relative w-full aspect-[16/9] max-h-[380px] rounded-2xl border-2 border-dashed border-[#BAE6FD] bg-[#FFFDF9] overflow-hidden touch-none">
        <svg
          viewBox="0 0 640 360"
          className="w-full h-full pointer-events-none select-none absolute inset-0"
        >
          {guide === 'line' && (
            <line x1="70" y1="180" x2="570" y2="180" stroke="#CBD5E1" strokeWidth="10" strokeDasharray="16 14" strokeLinecap="round" />
          )}
          {guide === 'wave' && (
            <path d="M 50 180 Q 150 70 250 180 T 450 180 T 590 180" fill="none" stroke="#CBD5E1" strokeWidth="10" strokeDasharray="16 14" strokeLinecap="round" />
          )}
          {guide === 'circle' && (
            <circle cx="320" cy="180" r="115" fill="none" stroke="#CBD5E1" strokeWidth="10" strokeDasharray="16 14" />
          )}
          {guide === 'square' && (
            <rect x="200" y="65" width="240" height="230" rx="12" fill="none" stroke="#CBD5E1" strokeWidth="10" strokeDasharray="16 14" />
          )}
          {guide === 'triangle' && (
            <polygon points="320,55 180,295 460,295" fill="none" stroke="#CBD5E1" strokeWidth="10" strokeDasharray="16 14" strokeLinejoin="round" />
          )}
          {guide === 'letter_a' && (
            <text x="320" y="265" textAnchor="middle" fontSize="240" fontWeight="800" fill="none" stroke="#CBD5E1" strokeWidth="6" strokeDasharray="12 10">A</text>
          )}
          {guide === 'letter_b' && (
            <text x="320" y="265" textAnchor="middle" fontSize="240" fontWeight="800" fill="none" stroke="#CBD5E1" strokeWidth="6" strokeDasharray="12 10">B</text>
          )}
          {guide === 'house' && (
            <g fill="none" stroke="#CBD5E1" strokeWidth="9" strokeDasharray="14 12" strokeLinejoin="round">
              <polygon points="320,55 185,165 455,165" />
              <rect x="210" y="165" width="220" height="145" />
              <rect x="295" y="230" width="50" height="80" />
            </g>
          )}
          {guide === 'maze' && (
            <g fill="none" stroke="#CBD5E1" strokeWidth="12" strokeLinecap="round">
              <rect x="80" y="50" width="480" height="260" rx="18" />
              <line x1="200" y1="50" x2="200" y2="230" />
              <line x1="330" y1="130" x2="330" y2="310" />
              <line x1="450" y1="50" x2="450" y2="230" />
              <text x="115" y="95" fontSize="18" fill="#0284C7" stroke="none" fontWeight="700">MULAI</text>
              <text x="480" y="288" fontSize="28" stroke="none">⭐</text>
            </g>
          )}
          {guide === 'symmetry' && (
            <g>
              <line x1="320" y1="25" x2="320" y2="335" stroke="#94A3B8" strokeWidth="3" strokeDasharray="8 8" />
              <path d="M 320 90 C 210 60 150 140 240 190 C 170 230 220 300 320 265" fill="#FCE7F3" stroke="#EC4899" strokeWidth="6" />
            </g>
          )}
        </svg>

        <canvas
          ref={canvasRef}
          width={640}
          height={360}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerLeave={handleUp}
          className="w-full h-full relative z-10 cursor-crosshair"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#64748B]">
          Gambar langsung memakai jari atau mouse di atas kertas digital!
        </p>
        <button
          type="button"
          disabled={strokes === 0}
          onClick={() => {
            setFinished(true);
            onComplete(3);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#DB2777] to-[#0284C7] text-white text-sm font-bold disabled:opacity-45 cursor-pointer shadow-sm"
        >
          <CheckCircle2 className="w-4 h-4" />
          Selesai &amp; Raih Bintang
        </button>
      </div>
    </div>
  );
};

/* 4. WORKSHEET PLAYER (Interactive Preview + Print!) */
const WorksheetPlayer: React.FC<{
  item: DuniaItem;
  levelData: LevelContent;
  onComplete: (stars: number) => void;
  onBack: () => void;
  onNextLevel?: () => void;
  hasNextLevel: boolean;
}> = ({ item, levelData, onComplete, onBack, onNextLevel, hasNextLevel }) => {
  const [checkedRows, setCheckedRows] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const rows = levelData.worksheetRows ?? [];

  if (finished) {
    return (
      <CompletionCard
        stars={3}
        title="Worksheet berhasil dikerjakan!"
        hasNextLevel={hasNextLevel}
        onReplay={() => {
          setFinished(false);
          setCheckedRows([]);
        }}
        onNext={onNextLevel}
        onBack={onBack}
      />
    );
  }

  const toggleRow = (i: number) => {
    setCheckedRows((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch {
      // Ignore if print blocked.
    }
  };

  return (
    <div className="bg-white border-2 border-dashed border-[#F9A8D4] rounded-[28px] p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F5F9] pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#DB2777]">
            Worksheet Siap Cetak · Level {levelData.level}
          </p>
          <h3 className="text-xl font-extrabold text-[#1C2F57]">{item.title} — {levelData.title}</h3>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E0F2FE] text-[#0369A1] text-xs font-bold hover:bg-[#BAE6FD] cursor-pointer print:hidden"
        >
          <Printer className="w-4 h-4" />
          Cetak Worksheet
        </button>
      </div>

      {/* Printable Preview Rows */}
      <div className="space-y-4">
        {rows.map((row, i) => {
          const isDone = checkedRows.includes(i);
          return (
            <div
              key={i}
              onClick={() => toggleRow(i)}
              className={`p-4 rounded-2xl border-2 border-dashed transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                isDone
                  ? 'bg-[#ECFDF5] border-[#10B981]'
                  : 'bg-[#FFFDF9] border-[#CBD5E1] hover:border-[#7DD3FC]'
              }`}
            >
              <div className="space-y-1 flex-1">
                <p className="text-lg sm:text-xl font-bold tracking-wider text-[#1C2F57] font-mono-num">
                  {row}
                </p>
                {levelData.worksheetType?.startsWith('cut') && (
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-lg">✂️</span>
                    <div className="flex-1 border-t-2 border-dashed border-[#94A3B8]" />
                  </div>
                )}
              </div>
              <span
                className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center shrink-0 ${
                  isDone
                    ? 'bg-[#059669] border-[#059669] text-white'
                    : 'bg-white border-[#CBD5E1] text-transparent'
                }`}
              >
                <Check className="w-4 h-4" />
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 print:hidden">
        <p className="text-xs text-[#64748B]">
          Centang setiap baris yang sudah selesai dikerjakan di layar atau di kertas.
        </p>
        <button
          type="button"
          onClick={() => {
            setFinished(true);
            onComplete(3);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#059669] to-[#0284C7] text-white text-sm font-bold cursor-pointer shadow-sm"
        >
          <CheckCircle2 className="w-4 h-4" />
          Tandai Selesai (+30 Bintang)
        </button>
      </div>
    </div>
  );
};

/* 5. WRITING PLAYER */
const WritingPlayer: React.FC<{
  levelData: LevelContent;
  draftText: string;
  onSaveDraft: (text: string) => void;
  onComplete: (stars: number) => void;
  onBack: () => void;
  onNextLevel?: () => void;
  hasNextLevel: boolean;
}> = ({ levelData, draftText, onSaveDraft, onComplete, onBack, onNextLevel, hasNextLevel }) => {
  const [text, setText] = useState(draftText);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setText(draftText);
  }, [draftText]);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const target = levelData.minWords ?? 8;

  if (finished) {
    return (
      <CompletionCard
        stars={wordCount >= target ? 3 : 2}
        title="Tulisanmu hebat dan rapi!"
        hasNextLevel={hasNextLevel}
        onReplay={() => setFinished(false)}
        onNext={onNextLevel}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="bg-white border border-[#FBCFE8] rounded-[28px] p-6 sm:p-7 space-y-4">
      <div className="bg-[#FCE7F3]/60 border border-[#F9A8D4] rounded-2xl p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#9D174D]">Tantangan Menulis</p>
        <p className="text-base font-bold text-[#1C2F57] mt-1">{levelData.writingPrompt}</p>
      </div>

      {levelData.writingStarter && !text && (
        <button
          type="button"
          onClick={() => {
            setText(levelData.writingStarter ?? '');
            onSaveDraft(levelData.writingStarter ?? '');
          }}
          className="px-3.5 py-2 rounded-xl bg-[#E0F2FE] text-[#0369A1] text-xs font-bold hover:bg-[#BAE6FD] cursor-pointer"
        >
          Pakai Kalimat Pembuka: &ldquo;{levelData.writingStarter}&rdquo;
        </button>
      )}

      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onSaveDraft(e.target.value);
        }}
        rows={7}
        placeholder="Mulai mengetik ceritamu di sini... (tersimpan otomatis)"
        className="w-full rounded-2xl border-2 border-[#DCEBFA] p-4 text-base text-[#1C2F57] focus:outline-none focus:ring-2 focus:ring-[#38BDF8] leading-relaxed"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold text-[#64748B]">
          Jumlah kata:{' '}
          <strong className={wordCount >= target ? 'text-[#059669]' : 'text-[#DB2777]'}>
            {wordCount}
          </strong>{' '}
          / target {target} kata
        </p>
        <button
          type="button"
          disabled={wordCount === 0}
          onClick={() => {
            setFinished(true);
            onComplete(wordCount >= target ? 3 : 2);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#DB2777] to-[#7C3AED] text-white text-sm font-bold disabled:opacity-45 cursor-pointer shadow-sm"
        >
          <CheckCircle2 className="w-4 h-4" />
          Simpan Tulisan
        </button>
      </div>
    </div>
  );
};

/* 6. SCIENCE EXPERIMENT PLAYER */
const SciencePlayer: React.FC<{
  levelData: LevelContent;
  draftText: string;
  onSaveDraft: (text: string) => void;
  onComplete: (stars: number) => void;
  onBack: () => void;
  onNextLevel?: () => void;
  hasNextLevel: boolean;
}> = ({ levelData, draftText, onSaveDraft, onComplete, onBack, onNextLevel, hasNextLevel }) => {
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [journal, setJournal] = useState(draftText);
  const [finished, setFinished] = useState(false);

  const steps = levelData.scienceSteps ?? [];
  const options = levelData.scienceOptions ?? [];

  if (finished) {
    const stars = picked === levelData.scienceAnswer ? 3 : 2;
    return (
      <CompletionCard
        stars={stars}
        title="Ilmuwan Cilik berhasil bereksperimen!"
        hasNextLevel={hasNextLevel}
        onReplay={() => {
          setFinished(false);
          setPicked(null);
        }}
        onNext={onNextLevel}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="bg-white border border-[#A7F3D0] rounded-[28px] p-6 sm:p-7 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4 space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#047857]">
            Alat &amp; Bahan
          </p>
          <ul className="space-y-1.5 text-sm text-[#065F46]">
            {(levelData.scienceMaterials ?? []).map((m, i) => (
              <li key={i} className="flex items-start gap-2">
                <span>•</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl p-4 space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#0369A1]">
            Langkah Percobaan
          </p>
          <div className="space-y-2">
            {steps.map((st, i) => {
              const done = checkedSteps.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() =>
                    setCheckedSteps((prev) =>
                      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
                    )
                  }
                  className="w-full text-left flex items-start gap-2 text-sm text-[#0C4A6E] cursor-pointer"
                >
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                      done ? 'bg-[#059669] border-[#059669] text-white' : 'bg-white border-[#94A3B8] text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className={done ? 'line-through opacity-75' : ''}>{st}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hypothesis Question */}
      {levelData.scienceQuestion && (
        <div className="space-y-2.5">
          <p className="text-sm font-extrabold text-[#1C2F57]">{levelData.scienceQuestion}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {options.map((opt, idx) => {
              const isPicked = picked === idx;
              const isRight = idx === levelData.scienceAnswer;
              let cls = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#1C2F57] hover:border-[#10B981]';
              if (picked !== null) {
                if (isRight) cls = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]';
                else if (isPicked) cls = 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPicked(idx)}
                  className={`p-3 rounded-xl border-2 text-sm font-bold text-left cursor-pointer ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Observation Journal */}
      <textarea
        value={journal}
        onChange={(e) => {
          setJournal(e.target.value);
          onSaveDraft(e.target.value);
        }}
        rows={3}
        placeholder="Jurnal pengamatan: apa hal menarik yang kamu lihat? (opsional)"
        className="w-full rounded-2xl border border-[#DCEBFA] p-3.5 text-sm text-[#1C2F57] focus:outline-none focus:ring-2 focus:ring-[#10B981]"
      />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setFinished(true);
            onComplete(picked === levelData.scienceAnswer ? 3 : 2);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#059669] to-[#0284C7] text-white text-sm font-bold cursor-pointer shadow-sm"
        >
          <CheckCircle2 className="w-4 h-4" />
          Simpan Jurnal &amp; Bintang
        </button>
      </div>
    </div>
  );
};

export const DuniaActivityPlayer: React.FC<PlayerShellProps> = (props) => {
  const { item, levelData, kind, draftText, onSaveDraft, onComplete, onBack, onNextLevel, hasNextLevel } = props;

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#DCEBFA] rounded-[24px] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F1F5F9] text-[#1C2F57] text-xs font-bold hover:bg-[#E2E8F0] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#DB2777]">
              {item.emoji} {item.title} · Level {levelData.level}/5
            </p>
            <h3 className="text-base sm:text-lg font-extrabold text-[#1C2F57]">
              {levelData.title}
            </h3>
            <p className="text-xs text-[#64748B]">{levelData.objective}</p>
          </div>
        </div>
      </div>

      {kind === 'quiz' && (
        <QuizPlayer
          key={`${item.id}-${levelData.level}`}
          levelData={levelData}
          onComplete={onComplete}
          onBack={onBack}
          onNextLevel={onNextLevel}
          hasNextLevel={hasNextLevel}
        />
      )}
      {kind === 'dengar_tiru' && (
        <DengarTiruPlayer
          key={`${item.id}-${levelData.level}`}
          levelData={levelData}
          onComplete={onComplete}
          onBack={onBack}
          onNextLevel={onNextLevel}
          hasNextLevel={hasNextLevel}
        />
      )}
      {kind === 'menggambar' && (
        <DrawingPadPlayer
          key={`${item.id}-${levelData.level}`}
          levelData={levelData}
          onComplete={onComplete}
          onBack={onBack}
          onNextLevel={onNextLevel}
          hasNextLevel={hasNextLevel}
        />
      )}
      {kind === 'worksheet' && (
        <WorksheetPlayer
          key={`${item.id}-${levelData.level}`}
          item={item}
          levelData={levelData}
          onComplete={onComplete}
          onBack={onBack}
          onNextLevel={onNextLevel}
          hasNextLevel={hasNextLevel}
        />
      )}
      {kind === 'menulis' && (
        <WritingPlayer
          key={`${item.id}-${levelData.level}`}
          levelData={levelData}
          draftText={draftText}
          onSaveDraft={onSaveDraft}
          onComplete={onComplete}
          onBack={onBack}
          onNextLevel={onNextLevel}
          hasNextLevel={hasNextLevel}
        />
      )}
      {kind === 'ilmuwan' && (
        <SciencePlayer
          key={`${item.id}-${levelData.level}`}
          levelData={levelData}
          draftText={draftText}
          onSaveDraft={onSaveDraft}
          onComplete={onComplete}
          onBack={onBack}
          onNextLevel={onNextLevel}
          hasNextLevel={hasNextLevel}
        />
      )}
    </div>
  );
};

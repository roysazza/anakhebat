import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  Lightbulb,
  Play,
  RefreshCw,
  Star,
  Trash2,
} from 'lucide-react';
import { sfx } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

type Dir = 'U' | 'D' | 'L' | 'R';

interface Pos {
  x: number;
  y: number;
}

interface CodingLevel {
  id: string;
  levelNum: number;
  title: string;
  gridSize: number;
  start: Pos;
  goal: Pos;
  stars: Pos[];
  walls: Pos[];
  optimalSteps: number;
  hint: Dir[];
}

interface CodingWorld {
  id: 'kancil' | 'roket' | 'kelinci' | 'robot';
  title: string;
  subtitle: string;
  actorEmoji: string;
  goalEmoji: string;
  starEmoji: string;
  wallEmoji: string;
  bg: string;
  border: string;
  accent: string;
  levels: CodingLevel[];
}

const CODING_WORLDS: CodingWorld[] = [
  {
    id: 'kancil',
    title: 'Kuda Si Kancil',
    subtitle: 'Taman Hutan Ceria',
    actorEmoji: '🦌',
    goalEmoji: '🏡',
    starEmoji: '🍎',
    wallEmoji: '🪨',
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#86EFAC]',
    accent: 'bg-[#059669]',
    levels: [
      { id: 'kancil_1', levelNum: 1, title: 'Langkah Pertama', gridSize: 4, start: { x: 0, y: 1 }, goal: { x: 3, y: 1 }, stars: [{ x: 2, y: 1 }], walls: [], optimalSteps: 3, hint: ['R', 'R', 'R'] },
      { id: 'kancil_2', levelNum: 2, title: 'Belok di Batu', gridSize: 4, start: { x: 0, y: 0 }, goal: { x: 3, y: 2 }, stars: [{ x: 2, y: 0 }], walls: [{ x: 1, y: 1 }, { x: 1, y: 2 }], optimalSteps: 5, hint: ['R', 'R', 'R', 'D', 'D'] },
      { id: 'kancil_3', levelNum: 3, title: 'Panen Apel Hutan', gridSize: 4, start: { x: 0, y: 3 }, goal: { x: 3, y: 0 }, stars: [{ x: 0, y: 1 }, { x: 2, y: 1 }], walls: [{ x: 1, y: 2 }, { x: 2, y: 3 }], optimalSteps: 6, hint: ['U', 'U', 'R', 'R', 'R', 'U'] },
    ],
  },
  {
    id: 'roket',
    title: 'Roket Antariksa',
    subtitle: 'Jelajah Galaksi',
    actorEmoji: '🚀',
    goalEmoji: '🪐',
    starEmoji: '⭐',
    wallEmoji: '☄️',
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#C4B5FD]',
    accent: 'bg-[#7C3AED]',
    levels: [
      { id: 'roket_1', levelNum: 1, title: 'Terbang Lurus', gridSize: 4, start: { x: 1, y: 3 }, goal: { x: 1, y: 0 }, stars: [{ x: 1, y: 1 }], walls: [], optimalSteps: 3, hint: ['U', 'U', 'U'] },
      { id: 'roket_2', levelNum: 2, title: 'Hindari Meteor', gridSize: 4, start: { x: 0, y: 3 }, goal: { x: 3, y: 0 }, stars: [{ x: 1, y: 2 }], walls: [{ x: 0, y: 1 }, { x: 2, y: 1 }, { x: 2, y: 2 }], optimalSteps: 6, hint: ['R', 'U', 'U', 'U', 'R', 'R'] },
      { id: 'roket_3', levelNum: 3, title: 'Misi Bintang Kembar', gridSize: 5, start: { x: 0, y: 4 }, goal: { x: 4, y: 0 }, stars: [{ x: 2, y: 4 }, { x: 2, y: 2 }], walls: [{ x: 1, y: 3 }, { x: 3, y: 2 }, { x: 1, y: 1 }], optimalSteps: 8, hint: ['R', 'R', 'U', 'U', 'U', 'U', 'R', 'R'] },
    ],
  },
  {
    id: 'kelinci',
    title: 'Kelinci Kebun',
    subtitle: 'Cari Wortel Segar',
    actorEmoji: '🐰',
    goalEmoji: '🏠',
    starEmoji: '🥕',
    wallEmoji: '🌿',
    bg: 'bg-[#FEF9C3]',
    border: 'border-[#FDE047]',
    accent: 'bg-[#D97706]',
    levels: [
      { id: 'kelinci_1', levelNum: 1, title: 'Lompat ke Kanan', gridSize: 4, start: { x: 0, y: 2 }, goal: { x: 3, y: 2 }, stars: [{ x: 1, y: 2 }], walls: [{ x: 2, y: 1 }], optimalSteps: 3, hint: ['R', 'R', 'R'] },
      { id: 'kelinci_2', levelNum: 2, title: 'Jalur Berkelok', gridSize: 4, start: { x: 0, y: 0 }, goal: { x: 0, y: 3 }, stars: [{ x: 2, y: 1 }], walls: [{ x: 0, y: 1 }, { x: 1, y: 1 }], optimalSteps: 7, hint: ['R', 'R', 'D', 'D', 'L', 'L', 'D'] },
      { id: 'kelinci_3', levelNum: 3, title: 'Pesta Wortel', gridSize: 5, start: { x: 0, y: 0 }, goal: { x: 4, y: 4 }, stars: [{ x: 0, y: 2 }, { x: 3, y: 2 }], walls: [{ x: 1, y: 1 }, { x: 2, y: 3 }, { x: 3, y: 1 }], optimalSteps: 8, hint: ['D', 'D', 'R', 'R', 'R', 'R', 'D', 'D'] },
    ],
  },
  {
    id: 'robot',
    title: 'Robot Cilik',
    subtitle: 'Logika Kota Masa Depan',
    actorEmoji: '🤖',
    goalEmoji: '⚡',
    starEmoji: '💎',
    wallEmoji: '🧱',
    bg: 'bg-[#E0F2FE]',
    border: 'border-[#7DD3FC]',
    accent: 'bg-[#0284C7]',
    levels: [
      { id: 'robot_1', levelNum: 1, title: 'Misi Dasar', gridSize: 4, start: { x: 0, y: 0 }, goal: { x: 2, y: 2 }, stars: [{ x: 2, y: 0 }], walls: [{ x: 1, y: 1 }], optimalSteps: 4, hint: ['R', 'R', 'D', 'D'] },
      { id: 'robot_2', levelNum: 2, title: 'Gerbang Tembok', gridSize: 4, start: { x: 0, y: 3 }, goal: { x: 3, y: 3 }, stars: [{ x: 1, y: 0 }], walls: [{ x: 1, y: 2 }, { x: 1, y: 3 }, { x: 2, y: 2 }], optimalSteps: 9, hint: ['U', 'U', 'U', 'R', 'R', 'R', 'D', 'D', 'D'] },
      { id: 'robot_3', levelNum: 3, title: 'Master Logika', gridSize: 5, start: { x: 0, y: 2 }, goal: { x: 4, y: 2 }, stars: [{ x: 2, y: 0 }, { x: 2, y: 4 }], walls: [{ x: 1, y: 2 }, { x: 3, y: 2 }], optimalSteps: 12, hint: ['U', 'U', 'R', 'R', 'D', 'D', 'D', 'D', 'R', 'R', 'U', 'U'] },
    ],
  },
];

const DIR_META: Record<Dir, { label: string; icon: React.ReactNode; dx: number; dy: number }> = {
  U: { label: 'Atas', icon: <ArrowUp className="w-5 h-5" />, dx: 0, dy: -1 },
  D: { label: 'Bawah', icon: <ArrowDown className="w-5 h-5" />, dx: 0, dy: 1 },
  L: { label: 'Kiri', icon: <ArrowLeft className="w-5 h-5" />, dx: -1, dy: 0 },
  R: { label: 'Kanan', icon: <ArrowRight className="w-5 h-5" />, dx: 1, dy: 0 },
};

const posEq = (a: Pos, b: Pos) => a.x === b.x && a.y === b.y;

export const AyoBelajarCodingGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [world, setWorld] = useState<CodingWorld | null>(null);
  const [levelIdx, setLevelIdx] = useState<number | null>(null);
  const [commands, setCommands] = useState<Dir[]>([]);
  const [actorPos, setActorPos] = useState<Pos>({ x: 0, y: 0 });
  const [collectedStars, setCollectedStars] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState('Susun panah arah di bawah, lalu tekan Jalankan!');
  const [won, setWon] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const timerIds = useRef<number[]>([]);

  const clearTimers = () => {
    timerIds.current.forEach((id) => window.clearTimeout(id));
    timerIds.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const openLevel = (w: CodingWorld, idx: number) => {
    clearTimers();
    sfx.tap(muted);
    const lvl = w.levels[idx];
    setWorld(w);
    setLevelIdx(idx);
    setCommands([]);
    setActorPos(lvl.start);
    setCollectedStars([]);
    setRunning(false);
    setWon(false);
    setShowHint(false);
    setStatusMsg('Susun perintah arah, lalu tekan Jalankan!');
  };

  const resetPosition = (lvl: CodingLevel) => {
    clearTimers();
    setActorPos(lvl.start);
    setCollectedStars([]);
    setRunning(false);
    setWon(false);
  };

  const runCommands = (w: CodingWorld, lvl: CodingLevel) => {
    if (running || commands.length === 0) return;
    resetPosition(lvl);
    setRunning(true);
    setStatusMsg('Menjalankan kode...');

    let pos = { ...lvl.start };
    const found: string[] = [];

    commands.forEach((dir, idx) => {
      const tid = window.setTimeout(() => {
        const delta = DIR_META[dir];
        const next: Pos = { x: pos.x + delta.dx, y: pos.y + delta.dy };
        const outOfBounds = next.x < 0 || next.y < 0 || next.x >= lvl.gridSize || next.y >= lvl.gridSize;
        const hitWall = lvl.walls.some((wl) => posEq(wl, next));

        if (outOfBounds || hitWall) {
          sfx.wrong(muted);
          setStatusMsg(hitWall ? `Ups, menabrak ${w.wallEmoji}! Coba ubah urutan panah.` : 'Ups, keluar jalur! Coba periksa arahnya.');
          setRunning(false);
          clearTimers();
          return;
        }

        pos = next;
        setActorPos(pos);
        sfx.step(muted);

        if (lvl.stars.some((st) => posEq(st, pos))) {
          const key = `${pos.x},${pos.y}`;
          if (!found.includes(key)) {
            found.push(key);
            setCollectedStars([...found]);
            sfx.correct(muted);
          }
        }

        if (idx === commands.length - 1) {
          setRunning(false);
          if (posEq(pos, lvl.goal)) {
            setWon(true);
            sfx.win(muted);
            const gotAllStars = found.length >= lvl.stars.length;
            const stars = gotAllStars && commands.length <= lvl.optimalSteps + 2 ? 3 : gotAllStars ? 2 : 2;
            setStatusMsg(`Hebat! Berhasil sampai tujuan dengan ${commands.length} langkah!`);
            onCompleteLevel(lvl.id, 100 + stars * 20, stars);
          } else {
            sfx.wrong(muted);
            setStatusMsg('Hampir sampai! Tambahkan beberapa langkah lagi ya.');
          }
        }
      }, idx * 420 + 180);
      timerIds.current.push(tid);
    });
  };

  if (world && levelIdx !== null) {
    const lvl = world.levels[levelIdx];
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => { clearTimers(); setLevelIdx(null); }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Pilih Level
          </button>
          <span className="text-xs font-bold text-[#475569]">
            {world.title} · Level {lvl.levelNum} ({lvl.title})
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Grid Stage */}
          <div className="lg:col-span-7 space-y-3">
            <div
              className={`${world.bg} border ${world.border} rounded-3xl p-4 sm:p-6 mx-auto`}
            >
              <div
                className="grid gap-2 max-w-[360px] mx-auto"
                style={{ gridTemplateColumns: `repeat(${lvl.gridSize}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: lvl.gridSize * lvl.gridSize }).map((_, idx) => {
                  const x = idx % lvl.gridSize;
                  const y = Math.floor(idx / lvl.gridSize);
                  const isActor = posEq(actorPos, { x, y });
                  const isGoal = posEq(lvl.goal, { x, y });
                  const isWall = lvl.walls.some((wl) => posEq(wl, { x, y }));
                  const starKey = `${x},${y}`;
                  const isStar = lvl.stars.some((st) => posEq(st, { x, y })) && !collectedStars.includes(starKey);
                  return (
                    <div
                      key={idx}
                      className={`aspect-square rounded-2xl border flex items-center justify-center text-2xl sm:text-3xl transition-transform ${
                        isWall
                          ? 'bg-[#CBD5E1]/70 border-[#94A3B8]'
                          : isGoal
                          ? 'bg-[#FEF9C3] border-[#F59E0B] border-2'
                          : 'bg-white border-[#DCEBFA]'
                      }`}
                    >
                      {isActor ? world.actorEmoji : isGoal ? world.goalEmoji : isWall ? world.wallEmoji : isStar ? world.starEmoji : ''}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl px-4 py-3 text-sm font-semibold text-[#0C4A6E] text-center">
              {statusMsg}
            </div>
          </div>

          {/* Command Deck */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#475569]">1. Tambah Perintah Arah</p>
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#D97706] cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" /> Petunjuk
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {(['U', 'D', 'L', 'R'] as Dir[]).map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    disabled={running || commands.length >= 16}
                    onClick={() => {
                      sfx.tap(muted);
                      setCommands((c) => [...c, dir]);
                    }}
                    className="min-h-[56px] rounded-2xl bg-[#FEF9C3] hover:bg-[#FEF08A] disabled:opacity-45 border border-[#FDE047] text-[#78350F] flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold cursor-pointer"
                  >
                    {DIR_META[dir].icon}
                    <span>{DIR_META[dir].label}</span>
                  </button>
                ))}
              </div>
            </div>

            {showHint && (
              <div className="bg-[#FEF9C3]/80 border border-[#FDE047] rounded-2xl p-3 text-xs text-[#78350F]">
                Urutan contoh ({lvl.hint.length} langkah):{' '}
                <strong>{lvl.hint.map((d) => DIR_META[d].label).join(' → ')}</strong>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#475569]">2. Antrean Kode ({commands.length} langkah)</p>
                {commands.length > 0 && (
                  <button
                    type="button"
                    disabled={running}
                    onClick={() => { setCommands([]); resetPosition(lvl); }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#E11D48] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus Semua
                  </button>
                )}
              </div>
              <div className="min-h-[84px] bg-[#F8FAFC] border border-[#DCEBFA] rounded-2xl p-3 flex flex-wrap gap-1.5 content-start">
                {commands.length === 0 ? (
                  <p className="text-xs text-[#94A3B8] m-auto">Belum ada langkah. Ketuk panah di atas!</p>
                ) : (
                  commands.map((dir, i) => (
                    <button
                      key={`${dir}-${i}`}
                      type="button"
                      disabled={running}
                      title="Ketuk untuk hapus"
                      onClick={() => setCommands((c) => c.filter((_, idx) => idx !== i))}
                      className="w-10 h-10 rounded-xl bg-[#0284C7] text-white flex items-center justify-center hover:bg-[#E11D48] transition-colors cursor-pointer"
                    >
                      {DIR_META[dir].icon}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={running || commands.length === 0}
                onClick={() => runCommands(world, lvl)}
                className="flex-1 py-3.5 rounded-2xl bg-[#059669] hover:bg-[#047857] disabled:opacity-45 text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" /> Jalankan Kode
              </button>
              <button
                type="button"
                disabled={running}
                onClick={() => { resetPosition(lvl); setStatusMsg('Posisi diulang! Coba tekan Jalankan lagi.'); }}
                className="px-4 py-3.5 rounded-2xl bg-white border border-[#CFE7FB] text-[#0369A1] font-bold text-sm cursor-pointer"
                aria-label="Ulangi posisi"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {won && (
              <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-2xl p-4 text-center space-y-2">
                <Award className="w-10 h-10 text-[#059669] mx-auto" />
                <p className="font-bold text-sm text-[#065F46]">Misi Berhasil! Kamu Programmer Cilik Hebat!</p>
                {levelIdx + 1 < world.levels.length && (
                  <button
                    type="button"
                    onClick={() => openLevel(world, levelIdx + 1)}
                    className="px-5 py-2 rounded-xl bg-[#059669] text-white font-bold text-xs cursor-pointer"
                  >
                    Lanjut Level {levelIdx + 2}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (world) {
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] space-y-5">
        <button type="button" onClick={() => setWorld(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Pilih Karakter Coding
        </button>
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl ${world.bg} border ${world.border} flex items-center justify-center text-3xl`}>{world.actorEmoji}</div>
          <div>
            <h3 className="text-2xl font-bold text-[#14283C]">{world.title}</h3>
            <p className="text-sm text-[#475569]">{world.subtitle} · 3 level tantangan logika</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {world.levels.map((lvl, idx) => {
            const stars = levelMap[lvl.id] ?? 0;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => openLevel(world, idx)}
                className={`${world.bg} border ${world.border} rounded-2xl p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono-num text-[#475569]">Level {lvl.levelNum}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star key={s} className={`w-4 h-4 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                    ))}
                  </div>
                </div>
                <p className="font-bold text-base text-[#14283C]">{lvl.title}</p>
                <p className="text-xs text-[#475569]">Grid {lvl.gridSize}×{lvl.gridSize}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#CFE7FB] rounded-[24px] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#14283C]">Pilih dunia, lalu susun blok perintah arah secara berurutan!</p>
        <span className="text-xs font-bold text-[#0369A1] font-mono-num">4 Dunia · 12 Level</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CODING_WORLDS.map((w) => {
          const done = w.levels.filter((l) => (levelMap[l.id] ?? 0) > 0).length;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => { sfx.tap(muted); setWorld(w); }}
              className={`${w.bg} border ${w.border} rounded-[26px] p-6 text-left hover:-translate-y-0.5 transition-transform cursor-pointer flex items-center gap-4`}
            >
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-4xl shadow-2xs shrink-0">{w.actorEmoji}</div>
              <div className="min-w-0 flex-1">
                <h4 className="text-lg font-bold text-[#14283C]">{w.title}</h4>
                <p className="text-xs text-[#475569]">{w.subtitle}</p>
                <p className="text-xs font-bold font-mono-num text-[#334155] mt-2">{done} / {w.levels.length} level selesai</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

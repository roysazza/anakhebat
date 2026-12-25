import React, { useState } from 'react';
import { ArrowLeft, Award, CheckCircle2, RefreshCw, Star } from 'lucide-react';
import { sfx } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

interface RitualStep {
  id: string;
  order: number;
  emoji: string;
  title: string;
  tip: string;
}

const WUDHU_STEPS: RitualStep[] = [
  { id: 'w1', order: 1, emoji: '🤲', title: 'Niat & Cuci Telapak Tangan', tip: 'Membaca Bismillah dan mencuci tangan 3 kali.' },
  { id: 'w2', order: 2, emoji: '💧', title: 'Berkumur & Bersihkan Hidung', tip: 'Membersihkan mulut dan lubang hidung dengan air.' },
  { id: 'w3', order: 3, emoji: '😊', title: 'Membasuh Wajah', tip: 'Membasuh seluruh wajah dari dahi ke dagu 3 kali.' },
  { id: 'w4', order: 4, emoji: '💪', title: 'Membasuh Kedua Tangan', tip: 'Dari ujung jari hingga siku kanan lalu kiri.' },
  { id: 'w5', order: 5, emoji: '🙂', title: 'Mengusap Kepala & Telinga', tip: 'Usap sebagian rambut kepala lalu kedua telinga.' },
  { id: 'w6', order: 6, emoji: '🦶', title: 'Membasuh Kedua Kaki', tip: 'Dari jari kaki hingga mata kaki kanan lalu kiri.' },
  { id: 'w7', order: 7, emoji: '✨', title: 'Tertib & Membaca Doa', tip: 'Berurutan dan ditutup doa setelah wudhu.' },
];

const SHOLAT_STEPS: RitualStep[] = [
  { id: 's1', order: 1, emoji: '🧍', title: 'Berdiri & Takbiratul Ihram', tip: 'Menghadap kiblat, angkat tangan ucap Allahu Akbar.' },
  { id: 's2', order: 2, emoji: '📖', title: 'Membaca Al-Fatihah', tip: 'Tangan bersedekap di dada membaca dengan tenang.' },
  { id: 's3', order: 3, emoji: '🙇', title: 'Ruku’', tip: 'Membungkukkan punggung lurus sambil bertasbih.' },
  { id: 's4', order: 4, emoji: '🙌', title: 'I’tidal', tip: 'Bangun tegak kembali setelah ruku’.' },
  { id: 's5', order: 5, emoji: '🧎', title: 'Sujud', tip: 'Dahi, hidung, tangan, lutut, dan jari kaki menempel.' },
  { id: 's6', order: 6, emoji: '🪑', title: 'Duduk Di Antara Dua Sujud', tip: 'Duduk tenang lalu memohon ampun kepada Allah.' },
  { id: 's7', order: 7, emoji: '🕊️', title: 'Tahiyat & Salam', tip: 'Menoleh ke kanan dan kiri mengucapkan salam.' },
];

type TrackId = 'wudhu' | 'sholat';

interface LevelDef {
  id: string;
  label: string;
  mode: 'learn' | 'order';
  subset: RitualStep[];
}

function getLevels(track: TrackId): LevelDef[] {
  const full = track === 'wudhu' ? WUDHU_STEPS : SHOLAT_STEPS;
  return [
    { id: `${track}_1`, label: 'Level 1 · Kenali Urutan', mode: 'learn', subset: full },
    { id: `${track}_2`, label: 'Level 2 · Susun 4 Langkah Awal', mode: 'order', subset: full.slice(0, 4) },
    { id: `${track}_3`, label: 'Level 3 · Susun 4 Langkah Akhir', mode: 'order', subset: full.slice(3, 7) },
    { id: `${track}_4`, label: 'Level 4 · Tantangan Lengkap 7 Langkah', mode: 'order', subset: full },
  ];
}

function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export const AyoWudhuSholatGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [track, setTrack] = useState<TrackId | null>(null);
  const [activeLevel, setActiveLevel] = useState<LevelDef | null>(null);
  const [pool, setPool] = useState<RitualStep[]>([]);
  const [chosen, setChosen] = useState<RitualStep[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [hintMsg, setHintMsg] = useState<string>('');
  const [done, setDone] = useState(false);

  const openLevel = (t: TrackId, lvl: LevelDef) => {
    sfx.tap(muted);
    setTrack(t);
    setActiveLevel(lvl);
    setChosen([]);
    setMistakes(0);
    setDone(false);
    setHintMsg(lvl.mode === 'learn' ? 'Pelajari setiap langkah dari nomor 1 sampai 7!' : 'Ketuk kartu sesuai urutan yang benar ya!');
    setPool(lvl.mode === 'order' ? shuffle(lvl.subset) : lvl.subset);
  };

  const handleTapCard = (step: RitualStep) => {
    if (!activeLevel || done || activeLevel.mode !== 'order') return;
    const expected = activeLevel.subset[chosen.length];
    if (step.id === expected.id) {
      sfx.correct(muted);
      const nextChosen = [...chosen, step];
      setChosen(nextChosen);
      setPool((prev) => prev.filter((p) => p.id !== step.id));
      setHintMsg(`Benar! Langkah ${step.order}: ${step.title}`);
      if (nextChosen.length === activeLevel.subset.length) {
        setDone(true);
        sfx.win(muted);
        const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
        onCompleteLevel(activeLevel.id, Math.max(40, 120 - mistakes * 15), stars);
      }
    } else {
      sfx.wrong(muted);
      setMistakes((m) => m + 1);
      setHintMsg(`Belum tepat! Sebelumnya kita butuh: "${expected.title}" (${expected.tip})`);
    }
  };

  if (track && activeLevel) {
    const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setActiveLevel(null)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Pilih Level
          </button>
          <span className="text-xs font-bold text-[#065F46]">
            {track === 'wudhu' ? 'Urutan Wudhu' : 'Urutan Sholat'} · {activeLevel.label}
          </span>
        </div>

        {activeLevel.mode === 'learn' ? (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-[#475569]">{hintMsg}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeLevel.subset.map((step) => (
                <div
                  key={step.id}
                  className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4 flex items-start gap-3.5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-2xl shrink-0 shadow-2xs">
                    {step.emoji}
                  </div>
                  <div>
                    <p className="text-xs font-bold font-mono-num text-[#059669]">Langkah {step.order}</p>
                    <p className="font-bold text-sm text-[#14283C]">{step.title}</p>
                    <p className="text-xs text-[#475569] mt-0.5">{step.tip}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                sfx.win(muted);
                onCompleteLevel(activeLevel.id, 100, 3);
                setDone(true);
              }}
              className="w-full py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{done ? 'Sudah Dipelajari! (3 Bintang)' : 'Aku Sudah Hafal! Simpan Bintang'}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl px-4 py-3 text-sm font-semibold text-[#0C4A6E]">
              {hintMsg}
            </div>

            {/* Ordered Progress Slots */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#64748B]">Urutan Tersusun ({chosen.length} / {activeLevel.subset.length})</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {activeLevel.subset.map((_, i) => {
                  const item = chosen[i];
                  return (
                    <div
                      key={i}
                      className={`min-h-[76px] rounded-2xl border-2 p-2.5 flex flex-col items-center justify-center text-center ${
                        item
                          ? 'bg-[#ECFDF5] border-[#34D399]'
                          : 'bg-[#F8FAFC] border-dashed border-[#CBD5E1]'
                      }`}
                    >
                      {item ? (
                        <>
                          <span className="text-2xl">{item.emoji}</span>
                          <span className="text-[11px] font-bold text-[#065F46] leading-tight mt-1">{item.title}</span>
                        </>
                      ) : (
                        <span className="text-xs font-bold font-mono-num text-[#94A3B8]">No. {i + 1}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Remaining shuffled cards */}
            {!done ? (
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#64748B]">Ketuk langkah berikutnya:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pool.map((step) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => handleTapCard(step)}
                      className="bg-[#FEF9C3] hover:bg-[#FEF08A] border border-[#FDE047] rounded-2xl p-4 flex items-center gap-3.5 text-left transition-colors cursor-pointer"
                    >
                      <span className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl shrink-0">{step.emoji}</span>
                      <span className="font-bold text-sm text-[#78350F]">{step.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-3xl p-6 text-center space-y-3">
                <Award className="w-14 h-14 text-[#059669] mx-auto" />
                <h3 className="text-2xl font-bold text-[#065F46]">MasyaAllah, Urutannya Benar Semua!</h3>
                <div className="flex justify-center gap-1">
                  {[1, 2, 3].map((s) => (
                    <Star key={s} className={`w-7 h-7 ${s <= stars ? 'text-[#F59E0B] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => openLevel(track, activeLevel)}
                  className="px-5 py-2.5 rounded-xl bg-[#059669] text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" /> Main Lagi
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (track) {
    const levels = getLevels(track);
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] space-y-5">
        <button type="button" onClick={() => setTrack(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Menu Ibadah
        </button>
        <h3 className="text-2xl font-bold text-[#14283C]">
          {track === 'wudhu' ? 'Urutan Wudhu (4 Level)' : 'Urutan Sholat (4 Level)'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {levels.map((lvl) => {
            const stars = levelMap[lvl.id] ?? 0;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => openLevel(track, lvl)}
                className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#047857]">{lvl.mode === 'learn' ? 'Belajar' : 'Tantangan Susun'}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star key={s} className={`w-4 h-4 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                    ))}
                  </div>
                </div>
                <p className="font-bold text-base text-[#14283C]">{lvl.label}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {[
        { id: 'wudhu' as TrackId, title: 'Urutan Wudhu', desc: 'Belajar dan susun 7 langkah berwudhu yang benar.', emoji: '💧', bg: 'bg-[#E0F2FE]', border: 'border-[#7DD3FC]', accent: 'bg-[#0284C7]' },
        { id: 'sholat' as TrackId, title: 'Urutan Sholat', desc: 'Kenali dan urutkan 7 gerakan sholat dari takbir sampai salam.', emoji: '🕌', bg: 'bg-[#ECFDF5]', border: 'border-[#86EFAC]', accent: 'bg-[#059669]' },
      ].map((t) => {
        const levels = getLevels(t.id);
        const doneCount = levels.filter((l) => (levelMap[l.id] ?? 0) > 0).length;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => { sfx.tap(muted); setTrack(t.id); }}
            className={`${t.bg} border ${t.border} rounded-[28px] p-7 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-4`}
          >
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-4xl shadow-2xs">
              {t.emoji}
            </div>
            <div>
              <h4 className="text-2xl font-bold text-[#14283C]">{t.title}</h4>
              <p className="text-sm text-[#475569] mt-1">{t.desc}</p>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-bold font-mono-num text-[#334155]">{doneCount} / 4 level selesai</span>
              <span className={`px-4 py-2 rounded-xl ${t.accent} text-white text-xs font-bold`}>Pilih Level</span>
            </div>
          </button>
        );
      })}
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lightbulb,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import { DAILY_MISSIONS, DUNIA_PHASES, getTotalStats, levelKey } from '../data/duniaBelajarData';
import type { DuniaItem, DuniaModule, DuniaPhase, DuniaProgressState } from '../data/duniaBelajarTypes';
import { DuniaActivityPlayer } from './DuniaBelajarPlayers';

const STORAGE_KEY = 'momdadpintar_dunia_belajar_v1';

function loadProgress(): DuniaProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedLevels: {}, completedMissions: {}, drafts: {} };
    const parsed = JSON.parse(raw) as Partial<DuniaProgressState>;
    return {
      completedLevels: parsed.completedLevels ?? {},
      completedMissions: parsed.completedMissions ?? {},
      drafts: parsed.drafts ?? {},
    };
  } catch {
    return { completedLevels: {}, completedMissions: {}, drafts: {} };
  }
}

export const DuniaBelajarSection: React.FC = () => {
  const [progress, setProgress] = useState<DuniaProgressState>(() =>
    typeof window !== 'undefined'
      ? loadProgress()
      : { completedLevels: {}, completedMissions: {}, drafts: {} }
  );

  const [phaseId, setPhaseId] = useState<DuniaPhase['id'] | null>(null);
  const [moduleId, setModuleId] = useState<string | null>(null);
  const [itemId, setItemId] = useState<string | null>(null);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);

  const todayStr = new Date().toISOString().slice(0, 10);
  const totals = useMemo(() => getTotalStats(), []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors.
    }
  }, [progress]);

  const totalStars = useMemo(() => {
    const levelStars = Object.values(progress.completedLevels).reduce(
      (sum, entry) => sum + entry.stars * 10,
      0
    );
    const missionStars = DAILY_MISSIONS.reduce(
      (sum, m) => sum + (progress.completedMissions[m.id] === todayStr ? m.stars : 0),
      0
    );
    return levelStars + missionStars;
  }, [progress, todayStr]);

  const activePhase = useMemo(
    () => DUNIA_PHASES.find((p) => p.id === phaseId) ?? null,
    [phaseId]
  );

  const activeModule = useMemo(
    () => activePhase?.modules.find((m) => m.id === moduleId) ?? null,
    [activePhase, moduleId]
  );

  const activeItem = useMemo(
    () => activeModule?.items.find((it) => it.id === itemId) ?? null,
    [activeModule, itemId]
  );

  const phaseStats = (p: DuniaPhase) => {
    let total = 0;
    let done = 0;
    p.modules.forEach((m) => {
      m.items.forEach((it) => {
        total += it.levels.length;
        it.levels.forEach((lv) => {
          if (progress.completedLevels[levelKey(it.id, lv.level)]) done += 1;
        });
      });
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, done, pct };
  };

  const moduleStats = (m: DuniaModule) => {
    let total = 0;
    let done = 0;
    let stars = 0;
    m.items.forEach((it) => {
      total += it.levels.length;
      it.levels.forEach((lv) => {
        const entry = progress.completedLevels[levelKey(it.id, lv.level)];
        if (entry) {
          done += 1;
          stars += entry.stars;
        }
      });
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, done, pct, stars };
  };

  const itemDoneCount = (it: DuniaItem) =>
    it.levels.filter((lv) => Boolean(progress.completedLevels[levelKey(it.id, lv.level)])).length;

  const toggleMission = (missionId: string) => {
    setProgress((prev) => {
      const next = { ...prev.completedMissions };
      if (next[missionId] === todayStr) delete next[missionId];
      else next[missionId] = todayStr;
      return { ...prev, completedMissions: next };
    });
  };

  const markLevelComplete = (targetItemId: string, levelNum: number, stars: number) => {
    const key = levelKey(targetItemId, levelNum);
    setProgress((prev) => {
      const existing = prev.completedLevels[key];
      const bestStars = existing ? Math.max(existing.stars, stars) : stars;
      return {
        ...prev,
        completedLevels: {
          ...prev.completedLevels,
          [key]: { stars: bestStars, completedAt: todayStr },
        },
      };
    });
  };

  const saveDraft = (targetItemId: string, levelNum: number, text: string) => {
    const key = levelKey(targetItemId, levelNum);
    setProgress((prev) => ({
      ...prev,
      drafts: { ...prev.drafts, [key]: text },
    }));
  };

  // VIEW 4: ACTIVE PLAYER (Inside a specific Level 1-5)
  if (activePhase && activeModule && activeItem && activeLevel !== null) {
    const levelData = activeItem.levels[activeLevel - 1];
    return (
      <DuniaActivityPlayer
        item={activeItem}
        levelData={levelData}
        kind={activeModule.kind}
        draftText={progress.drafts[levelKey(activeItem.id, activeLevel)] ?? ''}
        onSaveDraft={(txt) => saveDraft(activeItem.id, activeLevel, txt)}
        onComplete={(stars) => markLevelComplete(activeItem.id, activeLevel, stars)}
        onBack={() => setActiveLevel(null)}
        hasNextLevel={activeLevel < 5}
        onNextLevel={() => setActiveLevel((lv) => (lv && lv < 5 ? lv + 1 : lv))}
      />
    );
  }

  // VIEW 3: LEVEL PICKER (1..5) for selected Item
  if (activePhase && activeModule && activeItem) {
    const done = itemDoneCount(activeItem);
    return (
      <div className="space-y-5">
        <div className={`bg-gradient-to-r ${activePhase.heroBg} rounded-[28px] p-6 sm:p-7 text-white shadow-md`}>
          <button
            type="button"
            onClick={() => setItemId(null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke {activeModule.title}
          </button>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl shrink-0">
                {activeItem.emoji}
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/85">
                  {activePhase.ageLabel} · {activeModule.title}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold">{activeItem.title}</h2>
              </div>
            </div>
            <div className="bg-white/20 rounded-2xl px-4 py-2.5 text-center">
              <p className="text-xs text-white/85">Progres</p>
              <p className="text-xl font-extrabold font-mono-num">{done}/5 Level</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeItem.levels.map((lv) => {
            const entry = progress.completedLevels[levelKey(activeItem.id, lv.level)];
            return (
              <button
                key={lv.level}
                type="button"
                onClick={() => setActiveLevel(lv.level)}
                className={`text-left bg-white rounded-[24px] p-5 border-2 transition-all cursor-pointer flex flex-col justify-between gap-4 hover:-translate-y-0.5 shadow-xs ${
                  entry ? 'border-[#6EE7B7] bg-[#F0FDF4]/60' : 'border-[#E2E8F0] hover:border-[#38BDF8]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#1C2F57] text-white text-xs font-bold">
                      Level {lv.level}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            entry && s <= entry.stars
                              ? 'text-[#F59E0B] fill-[#FBBF24]'
                              : 'text-[#CBD5E1]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-base font-extrabold text-[#1C2F57]">{lv.title}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{lv.objective}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
                  <span
                    className={`text-xs font-bold ${
                      entry ? 'text-[#059669]' : 'text-[#0284C7]'
                    }`}
                  >
                    {entry ? 'Selesai · Main Lagi' : 'Mulai Level'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#0284C7]" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // VIEW 2: MODULE ITEM GRID (Matching Screenshot 3!)
  if (activePhase && activeModule) {
    const ms = moduleStats(activeModule);
    return (
      <div className="space-y-5">
        <div className={`bg-gradient-to-r ${activePhase.heroBg} rounded-[28px] p-6 sm:p-7 text-white shadow-md space-y-4`}>
          <button
            type="button"
            onClick={() => setModuleId(null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Fase {activePhase.ageLabel}
          </button>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white/85">
              {activePhase.ageLabel} · Pilih Item Belajar (Masing-Masing 5 Level)
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
              {activeModule.emoji} {activeModule.title}
            </h2>
            <p className="text-sm text-white/90 mt-1">{activeModule.subtitle}</p>
          </div>
        </div>

        {/* 3 Summary Stat Cards (Matching Screenshot 3) */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white border border-[#DCEBFA] rounded-2xl p-4 text-center shadow-xs">
            <p className="text-2xl font-extrabold font-mono-num text-[#059669]">{ms.done}</p>
            <p className="text-xs font-semibold text-[#64748B]">Selesai</p>
          </div>
          <div className="bg-white border border-[#FDE68A] rounded-2xl p-4 text-center shadow-xs">
            <p className="text-2xl font-extrabold font-mono-num text-[#D97706]">{ms.stars}</p>
            <p className="text-xs font-semibold text-[#64748B]">Bintang</p>
          </div>
          <div className="bg-white border border-[#FBCFE8] rounded-2xl p-4 text-center shadow-xs">
            <p className="text-2xl font-extrabold font-mono-num text-[#DB2777]">{ms.total}</p>
            <p className="text-xs font-semibold text-[#64748B]">Total Level</p>
          </div>
        </div>

        {/* Item Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeModule.items.map((it) => {
            const done = itemDoneCount(it);
            const pct = Math.round((done / it.levels.length) * 100);
            return (
              <button
                key={it.id}
                type="button"
                onClick={() => setItemId(it.id)}
                className="text-left bg-white border border-[#E2E8F0] hover:border-[#38BDF8] rounded-[24px] p-5 shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className={`w-12 h-12 rounded-2xl ${it.accentBg} flex items-center justify-center text-2xl`}>
                    {it.emoji}
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#94A3B8]" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#1C2F57]">{it.title}</h3>
                  <p className="text-xs font-mono-num font-semibold text-[#64748B] mt-0.5">
                    {done}/5 level
                  </p>
                </div>
                <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#0284C7] to-[#10B981] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // VIEW 1: PHASE OVERVIEW (Matching Screenshots 2 & 4!)
  if (activePhase) {
    const ps = phaseStats(activePhase);
    const radius = 38;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (ps.pct / 100) * circ;

    return (
      <div className="space-y-5">
        <div className={`bg-gradient-to-r ${activePhase.heroBg} rounded-[28px] p-6 sm:p-8 text-white shadow-md`}>
          <button
            type="button"
            onClick={() => setPhaseId(null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Pilih Fase Lain
          </button>
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 text-[11px] font-bold mb-2">
                <Sparkles className="w-3 h-3" /> Belajar Interaktif
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">Fase {activePhase.ageLabel}</h2>
              <p className="text-sm text-white/90 mt-1">
                Pilih kegiatan seru, lalu kerjakan langsung di layar — setiap item punya 5 level!
              </p>
            </div>
            <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-white/20 items-center justify-center text-4xl shrink-0">
              {activePhase.emoji}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Module Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activePhase.modules.map((m) => {
              const ms = moduleStats(m);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModuleId(m.id)}
                  className={`text-left bg-gradient-to-br ${m.cardBg} text-white rounded-[26px] p-5 sm:p-6 shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between gap-4 min-h-[190px]`}
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-white/25 backdrop-blur-xs flex items-center justify-center text-2xl">
                      {m.emoji}
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold">{m.title}</h3>
                      <p className="text-xs text-white/90 mt-0.5 leading-relaxed">{m.subtitle}</p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span>{ms.done} / {ms.total} level</span>
                      <span>{ms.pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/30 rounded-full overflow-hidden">
                      <div className="h-full bg-white rounded-full" style={{ width: `${ms.pct}%` }} />
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="px-2.5 py-1 rounded-full bg-black/15 text-[11px] font-bold">
                        {m.items.length} item · 5 level
                      </span>
                      <span className="text-xs font-extrabold inline-flex items-center gap-1">
                        Mulai <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Donut Progress + Tips Belajar (Matching Screenshot 2 & 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-[#DCEBFA] rounded-[26px] p-6 text-center space-y-3 shadow-xs">
              <div className="relative w-28 h-28 mx-auto">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
                  <circle cx="48" cy="48" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="9" />
                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    fill="none"
                    stroke="#7C3AED"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={offset}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-extrabold font-mono-num text-[#1C2F57]">
                    {ps.pct}%
                  </span>
                </div>
              </div>
              <p className="text-lg font-extrabold font-mono-num text-[#1C2F57]">
                {ps.done} / {ps.total}
              </p>
              <p className="text-xs text-[#64748B]">level selesai di fase ini</p>
            </div>

            <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-[24px] p-5 space-y-2">
              <p className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#92400E]">
                <Lightbulb className="w-4 h-4 text-[#D97706]" />
                Tips Belajar
              </p>
              <p className="text-xs text-[#78350F] leading-relaxed">{activePhase.tipText}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VIEW 0: HUB — Pilih Dunia Belajar (4 Fase) + Misi Hari Ini + Bintang Terkumpul (Matching Screenshot 1!)
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#DB2777]">
            Belajar Sambil Bermain · 4 Fase Usia
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C2F57]">
            Pilih Dunia Belajar
          </h2>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-[#EDE9FE] text-[#6D28D9] text-xs font-extrabold">
          {totals.items} Item · {totals.levels} Level Interaktif
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 4 Phase Cards (2x2 Grid) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DUNIA_PHASES.map((phase) => {
              const ps = phaseStats(phase);
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setPhaseId(phase.id)}
                  className={`text-left bg-gradient-to-br ${phase.cardBg} text-white rounded-[28px] p-6 shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between gap-5 min-h-[175px] relative overflow-hidden`}
                >
                  <div className="flex items-start justify-between gap-2 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-white/95 flex items-center justify-center text-2xl shadow-sm">
                      {phase.emoji}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/25 text-xs font-bold inline-flex items-center gap-1">
                      Buka <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>

                  <div className="relative z-10 space-y-1">
                    <h3 className="text-2xl font-extrabold">{phase.ageLabel}</h3>
                    <p className="text-xs text-white/90">{phase.tagline}</p>
                    <p className="text-[11px] font-bold text-white/85 pt-1">
                      {phase.modules.length} modul · {ps.done}/{ps.total} level selesai
                    </p>
                  </div>

                  <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/15 pointer-events-none" />
                </button>
              );
            })}
          </div>

          {/* Bottom Summary Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-white border border-[#DCEBFA] rounded-2xl p-4">
              <p className="text-2xl font-extrabold font-mono-num text-[#7C3AED]">{totals.phases}</p>
              <p className="text-xs font-semibold text-[#64748B]">Fase Usia</p>
            </div>
            <div className="bg-white border border-[#FBCFE8] rounded-2xl p-4">
              <p className="text-2xl font-extrabold font-mono-num text-[#DB2777]">{totals.items}</p>
              <p className="text-xs font-semibold text-[#64748B]">Item Belajar</p>
            </div>
            <div className="bg-white border border-[#A7F3D0] rounded-2xl p-4">
              <p className="text-2xl font-extrabold font-mono-num text-[#059669]">{totals.levels}</p>
              <p className="text-xs font-semibold text-[#64748B]">Total Level (×5)</p>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Misi Hari Ini + Bintang Terkumpul (Matching Screenshot 1!) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-[#DCEBFA] rounded-[26px] p-5 shadow-xs space-y-3.5">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#DB2777]" />
              <h3 className="text-base font-extrabold text-[#1C2F57]">Misi Hari Ini</h3>
            </div>
            <div className="space-y-2.5">
              {DAILY_MISSIONS.map((m) => {
                const done = progress.completedMissions[m.id] === todayStr;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => toggleMission(m.id)}
                    className={`w-full flex items-center justify-between gap-2.5 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      done
                        ? 'bg-[#ECFDF5] border-[#6EE7B7]'
                        : 'bg-[#F8FBFF] border-[#E2E8F0] hover:border-[#7DD3FC]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-[#10B981] border-[#10B981] text-white'
                            : 'bg-white border-[#CBD5E1] text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          done ? 'text-[#065F46] line-through' : 'text-[#1C2F57]'
                        }`}
                      >
                        {m.title}
                      </span>
                    </div>
                    <span className="text-[11px] font-extrabold text-[#D97706] shrink-0">
                      +{m.stars} ⭐
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#FEF3C7] via-[#FFFBEB] to-[#FCE7F3] border border-[#FDE68A] rounded-[26px] p-6 text-center space-y-1.5 shadow-xs">
            <Trophy className="w-8 h-8 text-[#D97706] mx-auto" />
            <p className="text-4xl font-extrabold font-mono-num text-[#B45309]">{totalStars}</p>
            <p className="text-xs font-bold text-[#92400E]">Bintang Terkumpul</p>
          </div>
        </div>
      </div>
    </div>
  );
};

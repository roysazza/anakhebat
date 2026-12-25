import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  ANTI_BOREDOM_RULES,
  DAILY_SCHEDULES,
  DAY_NAMES,
  SCHEDULE_AGE_OPTIONS,
  YEARLY_MONTH_THEMES,
  YEARLY_WEEKS,
  getActivitiesForWeek,
  type DailySlotKind,
  type ScheduleAgeGroup,
} from '../data/yearlyScheduleData';
import { speakText } from './games/gameAudio';

const STORAGE_KEY = 'momdadpintar_yearly_schedule_v1';

type InnerView = 'daily' | 'weekly' | 'year';

interface PersistedScheduleState {
  age: ScheduleAgeGroup;
  week: number;
  dailyDone: Record<string, boolean>;
  weeklyDone: Record<string, boolean>;
  swaps: Record<string, number>;
}

const DEFAULT_STATE: PersistedScheduleState = {
  age: '1-2',
  week: 1,
  dailyDone: {},
  weeklyDone: {},
  swaps: {},
};

function loadScheduleState(): PersistedScheduleState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedScheduleState>;
    const validAges: ScheduleAgeGroup[] = ['1-2', '2-3', '3-4', '5-6', '7-8', '9-10'];
    return {
      age: parsed.age && validAges.includes(parsed.age) ? parsed.age : '1-2',
      week: typeof parsed.week === 'number' && parsed.week >= 1 && parsed.week <= 52 ? parsed.week : 1,
      dailyDone: parsed.dailyDone || {},
      weeklyDone: parsed.weeklyDone || {},
      swaps: parsed.swaps || {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveScheduleState(next: PersistedScheduleState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

const SLOT_KIND_STYLE: Record<DailySlotKind, { label: string; badge: string; card: string }> = {
  bonding: { label: 'Bonding', badge: 'bg-[#FCE7F3] text-[#9D174D]', card: 'border-[#FBCFE8]/70' },
  aktif: { label: 'Gerak Aktif', badge: 'bg-[#E0F2FE] text-[#075985]', card: 'border-[#BAE6FD]' },
  tenang: { label: 'Main Tenang', badge: 'bg-[#F3E8FF] text-[#6B21A8]', card: 'border-[#DDD6FE]' },
  makan: { label: 'Makan & Gizi', badge: 'bg-[#FEF9C3] text-[#854D0E]', card: 'border-[#FDE68A]' },
  istirahat: { label: 'Istirahat', badge: 'bg-[#F1F5F9] text-[#475569]', card: 'border-[#CBD5E1]' },
  kreatif: { label: 'Main Kreatif', badge: 'bg-[#ECFDF5] text-[#065F46]', card: 'border-[#A7F3D0]' },
};

function getTodayDayIndex(): number {
  const jsDay = new Date().getDay(); // 0=Sun..6=Sat
  return jsDay === 0 ? 6 : jsDay - 1; // 0=Senin..6=Minggu
}

export const YearlyScheduleSection: React.FC = () => {
  const [state, setState] = useState<PersistedScheduleState>(() => loadScheduleState());
  const [view, setView] = useState<InnerView>('daily');

  const todayIdx = useMemo(() => getTodayDayIndex(), []);
  const activeAgeMeta = useMemo(
    () => SCHEDULE_AGE_OPTIONS.find((a) => a.id === state.age) || SCHEDULE_AGE_OPTIONS[0],
    [state.age]
  );

  const dailySlots = useMemo(() => DAILY_SCHEDULES[state.age], [state.age]);
  const weekMeta = useMemo(
    () => YEARLY_WEEKS.find((w) => w.week === state.week) || YEARLY_WEEKS[0],
    [state.week]
  );
  const weekActivities = useMemo(
    () => getActivitiesForWeek(state.age, state.week, state.swaps),
    [state.age, state.week, state.swaps]
  );
  const todayActivity = weekActivities[todayIdx];

  const updateState = (updater: (prev: PersistedScheduleState) => PersistedScheduleState) => {
    setState((prev) => {
      const next = updater(prev);
      saveScheduleState(next);
      return next;
    });
  };

  const setAge = (age: ScheduleAgeGroup) => updateState((prev) => ({ ...prev, age }));
  const setWeek = (week: number) =>
    updateState((prev) => ({ ...prev, week: Math.max(1, Math.min(52, week)) }));

  const toggleDailySlot = (slotId: string) =>
    updateState((prev) => {
      const key = `${prev.age}_${slotId}`;
      return { ...prev, dailyDone: { ...prev.dailyDone, [key]: !prev.dailyDone[key] } };
    });

  const resetTodaySlots = () =>
    updateState((prev) => {
      const nextDaily = { ...prev.dailyDone };
      dailySlots.forEach((s) => {
        delete nextDaily[`${prev.age}_${s.id}`];
      });
      return { ...prev, dailyDone: nextDaily };
    });

  const toggleWeeklyDay = (weekNum: number, dayIdx: number) =>
    updateState((prev) => {
      const key = `${prev.age}_${weekNum}_${dayIdx}`;
      return { ...prev, weeklyDone: { ...prev.weeklyDone, [key]: !prev.weeklyDone[key] } };
    });

  const swapDayActivity = (weekNum: number, dayIdx: number) =>
    updateState((prev) => {
      const key = `${prev.age}_${weekNum}_${dayIdx}`;
      return { ...prev, swaps: { ...prev.swaps, [key]: (prev.swaps[key] || 0) + 1 } };
    });

  const dailyDoneCount = dailySlots.filter((s) => state.dailyDone[`${state.age}_${s.id}`]).length;
  const weeklyDoneCount = DAY_NAMES.filter(
    (_, idx) => state.weeklyDone[`${state.age}_${state.week}_${idx}`]
  ).length;

  const yearDoneDays = useMemo(() => {
    let total = 0;
    for (let w = 1; w <= 52; w += 1) {
      for (let d = 0; d < 7; d += 1) {
        if (state.weeklyDone[`${state.age}_${w}_${d}`]) total += 1;
      }
    }
    return total;
  }, [state.age, state.weeklyDone]);

  const jumpToNextIncompleteWeek = () => {
    for (let w = 1; w <= 52; w += 1) {
      let done = 0;
      for (let d = 0; d < 7; d += 1) {
        if (state.weeklyDone[`${state.age}_${w}_${d}`]) done += 1;
      }
      if (done < 7) {
        setWeek(w);
        setView('weekly');
        return;
      }
    }
    setWeek(1);
    setView('weekly');
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-white via-[#F4FAFF] to-[#FEF9C3]/70 border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold text-[#D97706]">
              Jadwal Anti-Jenuh · Usia 1–10 Tahun · 52 Minggu (364 Hari per Usia)
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14283C] text-balance">
              Jadwal Harian &amp; Mingguan Bersama MomDad
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Ritme harian yang seimbang antara gerak aktif, waktu tenang, makan sehat, dan
              aktivitas main bertema berbeda setiap minggu selama 1 tahun penuh agar si kecil selalu
              bersemangat dan tidak mudah bosan.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="bg-white border border-[#CFE7FB] rounded-2xl px-4 py-3">
              <p className="text-[11px] font-bold text-[#0369A1]">Hari Ini ({activeAgeMeta.label})</p>
              <p className="text-lg font-bold font-mono-num text-[#14283C]">
                {dailyDoneCount} / {dailySlots.length}
              </p>
            </div>
            <div className="bg-white border border-[#FDE68A] rounded-2xl px-4 py-3">
              <p className="text-[11px] font-bold text-[#92400E]">Progres 1 Tahun</p>
              <p className="text-lg font-bold font-mono-num text-[#14283C]">
                {yearDoneDays} / 364
              </p>
            </div>
          </div>
        </div>

        {/* Age Selector (1–10 Tahun) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {SCHEDULE_AGE_OPTIONS.map((opt) => {
            const active = state.age === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAge(opt.id)}
                className={`rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                  active
                    ? `${opt.accentBg} border-transparent text-white shadow-sm -translate-y-0.5`
                    : `${opt.toneBg} border-transparent ${opt.toneText} hover:brightness-97`
                }`}
              >
                <p className="text-sm font-bold leading-tight">{opt.label}</p>
                <p className={`text-[11px] font-semibold mt-1 leading-snug ${active ? 'text-white/90' : 'opacity-85'}`}>
                  {opt.subtitle}
                </p>
                <p className={`text-[10px] mt-1 leading-snug ${active ? 'text-white/80' : 'opacity-75'}`}>
                  {opt.sessionTarget}
                </p>
              </button>
            );
          })}
        </div>

        {/* View Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/90 border border-[#CFE7FB] rounded-2xl w-fit">
            {[
              { id: 'daily' as InnerView, label: 'Jadwal Harian', icon: Clock },
              { id: 'weekly' as InnerView, label: `Jadwal Mingguan (Mgg ${state.week})`, icon: CalendarDays },
              { id: 'year' as InnerView, label: 'Peta 1 Tahun (52 Mgg)', icon: Calendar },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0284C7] text-white shadow-2xs'
                      : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0369A1]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs font-semibold text-[#64748B]">{activeAgeMeta.napNote}</p>
        </div>
      </div>

      {/* VIEW 1: JADWAL HARIAN */}
      {view === 'daily' && (
        <div className="space-y-5">
          {/* Today's Featured Weekly Activity Bridge */}
          <div className="bg-gradient-to-r from-[#FEF9C3]/85 via-[#FEFCE8] to-[#E0F2FE]/80 border border-[#FDE68A] rounded-[24px] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#92400E]">
                Saran Main Inti Hari Ini · {DAY_NAMES[todayIdx]} (Minggu {state.week}: {weekMeta.weekTitle})
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-[#14283C]">
                {weekMeta.emoji} {todayActivity.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#78350F] leading-relaxed">
                <strong>Bahan:</strong> {todayActivity.materials} · <strong>Cara:</strong>{' '}
                {todayActivity.steps}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => swapDayActivity(state.week, todayIdx)}
                className="px-3.5 py-2.5 rounded-xl bg-white border border-[#FDE68A] hover:bg-[#FEFCE8] text-[#92400E] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Ganti Ide</span>
              </button>
              <button
                type="button"
                onClick={() => setView('weekly')}
                className="px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold cursor-pointer"
              >
                Lihat 7 Hari Minggu Ini
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#14283C]">
                Ritme Harian Usia {activeAgeMeta.label}
              </h3>
              <p className="text-xs text-[#64748B]">
                Fleksibel ±30 menit mengikuti waktu bangun dan rasa kantuk alami si kecil.
              </p>
            </div>
            <button
              type="button"
              onClick={resetTodaySlots}
              className="px-3.5 py-2 rounded-xl bg-white border border-[#CFE7FB] hover:bg-[#F0F9FF] text-[#475569] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Centang Hari Ini</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {dailySlots.map((slot) => {
              const checked = !!state.dailyDone[`${state.age}_${slot.id}`];
              const style = SLOT_KIND_STYLE[slot.kind];
              return (
                <div
                  key={slot.id}
                  className={`bg-white border rounded-[24px] p-5 shadow-[0_10px_24px_-16px_rgba(2,132,199,0.14)] flex flex-col justify-between gap-4 transition-colors ${
                    checked ? 'border-[#6EE7B7] bg-[#F0FDF4]/50' : style.card
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold font-mono-num text-[#0369A1]">
                        <Clock className="w-3.5 h-3.5" />
                        {slot.time}
                      </span>
                      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${style.badge}`}>
                        {style.label}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-[#14283C]">{slot.title}</h4>
                      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                        {slot.summary}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs text-[#0C4A6E] bg-[#F0F9FF] border border-[#DCEBFA] rounded-xl px-3 py-2 leading-relaxed">
                        <strong>Tips MomDad:</strong> {slot.momDadTip}
                      </p>
                      <p className="text-xs text-[#78350F] bg-[#FEF9C3]/65 border border-[#FDE68A] rounded-xl px-3 py-2 leading-relaxed">
                        <strong>Anti-Jenuh:</strong> {slot.antiBoredomTip}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleDailySlot(slot.id)}
                      className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#059669] border-[#059669] text-white'
                          : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#0284C7] hover:text-[#0284C7]'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{checked ? 'Selesai' : 'Tandai Selesai'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          `${slot.title}. ${slot.summary}. Tips anti jenuh: ${slot.antiBoredomTip}`,
                          'id-ID',
                          false,
                          0.98
                        )
                      }
                      aria-label={`Dengar jadwal ${slot.title}`}
                      className="p-2.5 rounded-xl bg-white border border-[#CFE7FB] hover:bg-[#F0F9FF] text-[#0369A1] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: JADWAL MINGGUAN (52 MINGGU) */}
      {view === 'weekly' && (
        <div className="space-y-5">
          {/* Week Navigator */}
          <div className="bg-white border border-[#CFE7FB] rounded-[26px] p-5 sm:p-6 shadow-[0_10px_24px_-16px_rgba(2,132,199,0.14)] space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#0284C7]">
                  {weekMeta.monthLabel} · {weekMeta.monthTitle}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#14283C]">
                  {weekMeta.emoji} Minggu {weekMeta.week}: {weekMeta.weekTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <strong>Fokus:</strong> {weekMeta.focus}
                </p>
                <p className="text-xs text-[#78350F]">
                  <strong>Bahan Utama Minggu Ini:</strong> {weekMeta.materials}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setWeek(state.week - 1)}
                  disabled={state.week <= 1}
                  className="p-2.5 rounded-xl bg-[#F0F9FF] border border-[#CFE7FB] text-[#0369A1] hover:bg-[#E0F2FE] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Minggu sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <select
                  value={state.week}
                  onChange={(e) => setWeek(Number(e.target.value))}
                  aria-label="Pilih minggu 1 sampai 52"
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-[#CFE7FB] text-xs font-bold text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 cursor-pointer"
                >
                  {YEARLY_WEEKS.map((w) => (
                    <option key={w.week} value={w.week}>
                      Minggu {w.week} · {w.weekTitle}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setWeek(state.week + 1)}
                  disabled={state.week >= 52}
                  className="p-2.5 rounded-xl bg-[#F0F9FF] border border-[#CFE7FB] text-[#0369A1] hover:bg-[#E0F2FE] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Minggu berikutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#475569]">Progres Minggu {state.week}</span>
                <span className="font-mono-num text-[#0369A1]">{weeklyDoneCount} / 7 hari</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#E0F2FE] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0284C7] transition-all duration-300"
                  style={{ width: `${Math.round((weeklyDoneCount / 7) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* 7 Days Grid (Senin - Minggu) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {weekActivities.map((act, idx) => {
              const checked = !!state.weeklyDone[`${state.age}_${state.week}_${idx}`];
              const isToday = idx === todayIdx;
              return (
                <div
                  key={act.day}
                  className={`bg-white border rounded-[24px] p-5 shadow-[0_10px_24px_-16px_rgba(2,132,199,0.14)] flex flex-col justify-between gap-4 transition-colors ${
                    checked
                      ? 'border-[#6EE7B7] bg-[#F0FDF4]/45'
                      : isToday
                        ? 'border-[#F59E0B] bg-[#FFFBEB]/40'
                        : 'border-[#CFE7FB]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#14283C]">
                        {act.day}
                        {isToday ? ' · Hari Ini' : ''}
                      </span>
                      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${act.badgeTone}`}>
                        {act.pillar}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-[#14283C]">{act.title}</h4>
                      <p className="text-[11px] font-semibold text-[#64748B]">
                        Durasi {act.durationHint} · Ide {act.variantIndex}/{act.poolSize}
                      </p>
                    </div>

                    <p className="text-xs text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2">
                      <strong className="text-[#14283C]">Bahan:</strong> {act.materials}
                    </p>

                    <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                      {act.steps}
                    </p>

                    <p className="text-xs text-[#78350F] bg-[#FEF9C3]/65 border border-[#FDE68A] rounded-xl px-3 py-2">
                      <strong>Manfaat:</strong> {act.benefit}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => toggleWeeklyDay(state.week, idx)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#059669] border-[#059669] text-white'
                          : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#0284C7] hover:text-[#0284C7]'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{checked ? 'Sudah Dimainkan' : 'Tandai Sudah Dimainkan'}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => swapDayActivity(state.week, idx)}
                        className="flex-1 py-2 px-3 rounded-xl bg-[#F0F9FF] border border-[#CFE7FB] hover:bg-[#E0F2FE] text-[#0369A1] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Acak Ide Lain</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speakText(
                            `${act.day}. ${act.title}. Bahan: ${act.materials}. ${act.steps}`,
                            'id-ID',
                            false,
                            0.98
                          )
                        }
                        aria-label={`Dengar aktivitas ${act.day}`}
                        className="p-2 rounded-xl bg-white border border-[#CFE7FB] hover:bg-[#F0F9FF] text-[#0369A1] cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: PETA 1 TAHUN (52 MINGGU) */}
      {view === 'year' && (
        <div className="space-y-5">
          <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#14283C]">
                Peta Petualangan 1 Tahun (52 Minggu · Usia {activeAgeMeta.label})
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Klik salah satu minggu untuk langsung membuka 7 ide aktivitas rumah tanpa jenuh.
              </p>
            </div>
            <button
              type="button"
              onClick={jumpToNextIncompleteWeek}
              className="px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Lanjut Minggu Berikutnya</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {YEARLY_MONTH_THEMES.map((month) => {
              const weeksInMonth = YEARLY_WEEKS.filter((w) => w.month === month.month);
              return (
                <div
                  key={month.month}
                  className="bg-white border border-[#CFE7FB] rounded-[24px] p-5 space-y-3.5 shadow-[0_10px_24px_-16px_rgba(2,132,199,0.12)]"
                >
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-bold text-[#D97706]">{month.label}</p>
                    <h4 className="text-base font-bold text-[#14283C]">
                      {month.emoji} {month.title}
                    </h4>
                    <p className="text-xs text-[#64748B] leading-relaxed">{month.focus}</p>
                  </div>

                  <div className="space-y-2">
                    {weeksInMonth.map((w) => {
                      const doneCount = DAY_NAMES.filter(
                        (_, idx) => state.weeklyDone[`${state.age}_${w.week}_${idx}`]
                      ).length;
                      const isCurrent = state.week === w.week;
                      const isComplete = doneCount === 7;
                      return (
                        <button
                          key={w.week}
                          type="button"
                          onClick={() => {
                            setWeek(w.week);
                            setView('weekly');
                          }}
                          className={`w-full rounded-xl px-3.5 py-2.5 border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isComplete
                              ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
                              : isCurrent
                                ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0C4A6E]'
                                : 'bg-[#F8FBFF] border-[#DCEBFA] text-[#334155] hover:bg-[#F0F9FF]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate">
                              Mgg {w.week} · {w.weekTitle}
                            </p>
                          </div>
                          <span className="text-[11px] font-mono-num font-bold shrink-0">
                            {doneCount}/7
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Anti-Boredom Golden Rules */}
      <div className="bg-gradient-to-br from-[#FEF9C3]/60 via-white to-[#F0F9FF] border border-[#CFE7FB] rounded-[28px] p-6 space-y-4">
        <h3 className="text-base font-bold text-[#14283C] inline-flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-[#D97706]" />
          4 Aturan Emas Anti-Jenuh untuk MomDad
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ANTI_BOREDOM_RULES.map((rule, i) => (
            <div
              key={rule.title}
              className="bg-white border border-[#DCEBFA] rounded-2xl p-4 space-y-1.5"
            >
              <p className="text-xs font-mono-num font-bold text-[#0284C7]">0{i + 1}</p>
              <p className="text-sm font-bold text-[#14283C]">{rule.title}</p>
              <p className="text-xs text-[#475569] leading-relaxed">{rule.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

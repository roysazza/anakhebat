import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Heart,
  Home,
  Layers,
  Lightbulb,
  MessageCircleHeart,
  Search,
  Sparkles,
  Table2,
  Volume2,
  X,
} from 'lucide-react';
import {
  PHONICS_CARDS,
  REGGIO_PROMPTS,
  WALDORF_RHYTHMS,
  WORLD_CURRICULA,
  type AgeBandFilter,
  type WorldActivity,
} from '../data/worldCurriculumData';
import { WORLD_CURRICULUM_DEEP_DATA } from '../data/worldCurriculumDeepData';
import { EXTRA_11_WORLD_ACTIVITIES } from '../data/worldCurriculumExtraActivities';
import { speakText } from './games/gameAudio';

const STORAGE_KEY = 'momdadpintar_world_curriculum_done_v1';
const FAV_STORAGE_KEY = 'momdadpintar_world_curriculum_fav_v1';

type CurriculumGroup = 'otak_logika' | 'alam_mandiri' | 'seni_karakter';
type GroupFilter = 'semua' | 'favorit' | CurriculumGroup;
type InnerTab = 'activities' | 'deep' | 'overview' | 'lab';

interface UnifiedCurriculum {
  id: string;
  flag: string;
  name: string;
  country: string;
  originNote: string;
  motto: string;
  group: CurriculumGroup;
  pillBg: string;
  pillText: string;
  cardBg: string;
  cardBorder: string;
  accentBg: string;
  accentHover: string;
  accentText: string;
  overview: string;
  whyHome: string;
  parentRole: string;
  dailyRhythm: string;
  focusSummary: string;
  strengths: string[];
  historySummary: string;
  screenTimePolicy: string;
  calistungApproach: string;
  bestForParent: string;
  pillars: { title: string; desc: string }[];
  homeCornerTips: string[];
  ageRoadmap: { range: string; focus: string }[];
  mythsVsFacts: { myth: string; fact: string }[];
  magicPhrases: { avoid: string; tryInstead: string }[];
  commonMistakes: string[];
  bestForChild: string[];
  furtherReading: { title: string; note: string }[];
  activities: WorldActivity[];
}

const BASE_GROUP_MAP: Record<string, CurriculumGroup> = {
  montessori: 'alam_mandiri',
  cambridge: 'otak_logika',
  finlandia: 'alam_mandiri',
  reggio: 'seni_karakter',
  waldorf: 'seni_karakter',
  singapore_math: 'otak_logika',
};

const ALL_CURRICULA: UnifiedCurriculum[] = WORLD_CURRICULA.map((c) => {
  const deep = WORLD_CURRICULUM_DEEP_DATA[c.id];
  return {
    ...c,
    group: BASE_GROUP_MAP[c.id] || 'alam_mandiri',
    historySummary: deep.historySummary,
    screenTimePolicy: deep.screenTimePolicy,
    calistungApproach: deep.calistungApproach,
    bestForParent: deep.bestForParent,
    ageRoadmap: deep.ageRoadmap,
    mythsVsFacts: deep.mythsVsFacts,
    magicPhrases: deep.magicPhrases,
    commonMistakes: deep.commonMistakes,
    bestForChild: deep.bestForChild,
    furtherReading: deep.furtherReading,
    activities: [
      ...c.activities,
      ...deep.extraActivities,
      ...EXTRA_11_WORLD_ACTIVITIES[c.id],
    ],
  };
});

const GROUP_COUNTS = ALL_CURRICULA.reduce<Record<CurriculumGroup, number>>(
  (acc, item) => {
    acc[item.group] = (acc[item.group] || 0) + 1;
    return acc;
  },
  {
    otak_logika: 0,
    alam_mandiri: 0,
    seni_karakter: 0,
  }
);

const GROUP_FILTERS: { id: GroupFilter; label: string }[] = [
  { id: 'semua', label: `Semua (${ALL_CURRICULA.length})` },
  { id: 'otak_logika', label: `Otak & Logika (${GROUP_COUNTS.otak_logika})` },
  { id: 'alam_mandiri', label: `Alam & Kemandirian (${GROUP_COUNTS.alam_mandiri})` },
  { id: 'seni_karakter', label: `Seni & Karakter (${GROUP_COUNTS.seni_karakter})` },
];

function loadDoneMap(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function saveDoneMap(map: Record<string, boolean>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function loadFavMap(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(FAV_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function saveFavMap(map: Record<string, boolean>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export const WorldCurriculumSection: React.FC = () => {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('montessori');
  const [innerTab, setInnerTab] = useState<InnerTab>('activities');
  const [ageBand, setAgeBand] = useState<AgeBandFilter>('semua');
  const [showCompare, setShowCompare] = useState(false);
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() => loadDoneMap());
  const [favMap, setFavMap] = useState<Record<string, boolean>>(() => loadFavMap());

  // Interactive Mini-Lab states
  const [bondTotal, setBondTotal] = useState(5);
  const [bondPartA, setBondPartA] = useState(2);
  const [reggioIdx, setReggioIdx] = useState(0);
  const [mood, setMood] = useState('Senang');

  const favCount = useMemo(
    () => ALL_CURRICULA.filter((c) => favMap[c.id]).length,
    [favMap]
  );

  const visibleCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_CURRICULA.filter((c) => {
      if (groupFilter === 'favorit' && !favMap[c.id]) return false;
      if (groupFilter !== 'semua' && groupFilter !== 'favorit' && c.group !== groupFilter) {
        return false;
      }
      if (!q) return true;
      const hay = [
        c.name,
        c.country,
        c.focusSummary,
        c.motto,
        c.overview,
        ...c.pillars.map((p) => p.title),
        ...c.activities.map((a) => `${a.title} ${a.area}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [groupFilter, favMap, searchQuery]);

  const current = useMemo(
    () => ALL_CURRICULA.find((c) => c.id === selectedId) || ALL_CURRICULA[0],
    [selectedId]
  );

  const totalActivities = useMemo(
    () => ALL_CURRICULA.reduce((sum, c) => sum + c.activities.length, 0),
    []
  );

  const totalDone = useMemo(
    () => Object.values(doneMap).filter(Boolean).length,
    [doneMap]
  );

  const currentDone = useMemo(
    () => current.activities.filter((a) => doneMap[a.id]).length,
    [current, doneMap]
  );

  const visibleActivities = useMemo(
    () =>
      ageBand === 'semua'
        ? current.activities
        : current.activities.filter((a) => a.ageBand === ageBand),
    [current, ageBand]
  );

  const toggleActivity = (id: string) => {
    setDoneMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      saveDoneMap(next);
      return next;
    });
  };

  const toggleFavorite = (id: string) => {
    setFavMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      saveFavMap(next);
      return next;
    });
  };

  const handleGroupChange = (nextGroup: GroupFilter) => {
    setGroupFilter(nextGroup);
    const nextList = ALL_CURRICULA.filter((c) => {
      if (nextGroup === 'favorit') return !!favMap[c.id];
      if (nextGroup === 'semua') return true;
      return c.group === nextGroup;
    });
    if (nextList.length > 0 && !nextList.some((c) => c.id === selectedId)) {
      setSelectedId(nextList[0].id);
      setAgeBand('semua');
    }
  };

  const selectCurriculum = (id: string) => {
    setSelectedId(id);
    setShowCompare(false);
    setAgeBand('semua');
  };

  const safePartA = Math.min(bondPartA, bondTotal);
  const bondPartB = bondTotal - safePartA;

  return (
    <div className="space-y-6">
      {/* Hero Banner — "Kurikulum Dunia, dari Rumah" */}
      <div className="bg-gradient-to-br from-white via-[#F4FAFF] to-[#FEF9C3]/65 border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold text-[#D97706]">
              Ensiklopedia Pendidikan Dunia · {ALL_CURRICULA.length} Kurikulum · {totalActivities} Aktivitas Rumah
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14283C] text-balance">
              Kurikulum Dunia, dari Rumah
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Jelajahi {ALL_CURRICULA.length} filosofi pendidikan anak terbaik dunia—Montessori,
              Cambridge, Finlandia, Reggio Emilia, Waldorf, dan Singapore Math—lengkap dengan{' '}
              {totalActivities} ide praktik harian yang mudah diterapkan di rumah.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="bg-white border border-[#CFE7FB] rounded-2xl px-4 py-2.5">
              <p className="text-[11px] font-bold text-[#0369A1]">Progres Praktik</p>
              <p className="text-lg font-bold font-mono-num text-[#14283C]">
                {totalDone} / {totalActivities}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCompare((s) => !s)}
              className={`px-4 py-3 rounded-2xl text-xs font-bold border inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                showCompare
                  ? 'bg-[#0284C7] border-[#0284C7] text-white'
                  : 'bg-white border-[#CFE7FB] text-[#0369A1] hover:bg-[#F0F9FF]'
              }`}
            >
              <Table2 className="w-4 h-4" />
              <span>{showCompare ? 'Tutup Perbandingan' : `Bandingkan ${ALL_CURRICULA.length} Kurikulum`}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Bar & Search */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/90 border border-[#CFE7FB] rounded-2xl w-fit">
            {GROUP_FILTERS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleGroupChange(g.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  groupFilter === g.id
                    ? 'bg-[#0284C7] text-white shadow-2xs'
                    : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0369A1]'
                }`}
              >
                {g.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleGroupChange('favorit')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                groupFilter === 'favorit'
                  ? 'bg-[#E11D48] text-white shadow-2xs'
                  : 'text-[#9F1239] hover:bg-[#FFF1F2]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${groupFilter === 'favorit' ? 'fill-white' : favCount > 0 ? 'fill-[#E11D48] text-[#E11D48]' : ''}`} />
              <span>Favorit ({favCount})</span>
            </button>
          </div>

          <div className="relative w-full xl:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari metode, negara, aktivitas..."
              className="w-full pl-9 pr-9 py-2.5 rounded-2xl bg-white border border-[#CFE7FB] text-xs font-semibold text-[#14283C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 focus:border-[#0284C7]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="p-1 text-[#64748B] hover:text-[#14283C] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 17 World Curriculum Selector Buttons */}
        {visibleCatalog.length === 0 ? (
          <div className="bg-white/90 border border-dashed border-[#BAE6FD] rounded-2xl p-6 text-center space-y-2">
            <p className="text-sm font-bold text-[#14283C]">
              {groupFilter === 'favorit'
                ? 'Belum ada kurikulum favorit keluarga yang disimpan.'
                : 'Tidak ada kurikulum yang cocok dengan pencarian Anda.'}
            </p>
            <p className="text-xs text-[#64748B]">
              {groupFilter === 'favorit'
                ? 'Klik tombol Simpan Favorit pada detail kurikulum pilihan untuk mengumpulkan referensi terbaik keluarga.'
                : 'Coba gunakan kata kunci lain seperti balok, fonik, alam, atau emosi.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {visibleCatalog.map((item) => {
              const isActive = !showCompare && item.id === selectedId;
              const isFav = !!favMap[item.id];
              const doneCount = item.activities.filter((a) => doneMap[a.id]).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectCurriculum(item.id)}
                  className={`rounded-2xl px-3.5 py-3 border text-left transition-all cursor-pointer ${
                    isActive
                      ? `${item.accentBg} border-transparent text-white shadow-sm -translate-y-0.5`
                      : `${item.pillBg} border-transparent ${item.pillText} hover:brightness-97`
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-lg leading-none shrink-0" aria-hidden="true">
                        {item.flag}
                      </span>
                      <span className="font-bold text-xs sm:text-[13px] leading-tight">
                        {item.name}
                      </span>
                    </div>
                    {isFav && (
                      <Heart
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'fill-white text-white' : 'fill-[#E11D48] text-[#E11D48]'
                        }`}
                      />
                    )}
                  </div>
                  <p
                    className={`text-[11px] font-semibold font-mono-num mt-1.5 ${
                      isActive ? 'text-white/90' : 'opacity-80'
                    }`}
                  >
                    {doneCount} / {item.activities.length} dicoba
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Expanded Comparison Table for all 6 Curricula */}
      {showCompare ? (
        <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-8 shadow-[0_12px_28px_-16px_rgba(2,132,199,0.16)] space-y-5">
          <div>
            <h3 className="text-xl font-bold text-[#14283C]">
              Perbandingan Lengkap {ALL_CURRICULA.length} Kurikulum Dunia
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] mt-1">
              Padukan sisi terbaik dari masing-masing metode sesuai karakter dan ritme keluarga Anda.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-xs font-bold text-[#64748B]">
                  <th className="py-3 pr-4">Kurikulum</th>
                  <th className="py-3 px-4">Fokus Utama</th>
                  <th className="py-3 px-4">Sikap Calistung</th>
                  <th className="py-3 px-4">Penggunaan Layar</th>
                  <th className="py-3 px-4">Cocok untuk Orang Tua</th>
                  <th className="py-3 pl-4">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] text-xs sm:text-sm">
                {(visibleCatalog.length > 0 ? visibleCatalog : ALL_CURRICULA).map((c) => (
                  <tr key={c.id} className="align-top">
                    <td className="py-4 pr-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 font-bold text-[#14283C]">
                        <span>{c.flag}</span>
                        <span>{c.name}</span>
                      </div>
                      <p className="text-xs text-[#64748B] mt-0.5">{c.country}</p>
                    </td>
                    <td className="py-4 px-4 text-xs text-[#334155] leading-relaxed">
                      {c.focusSummary}
                    </td>
                    <td className="py-4 px-4 text-xs text-[#475569] leading-relaxed">
                      {c.calistungApproach}
                    </td>
                    <td className="py-4 px-4 text-xs text-[#475569] leading-relaxed">
                      {c.screenTimePolicy}
                    </td>
                    <td className="py-4 px-4 text-xs text-[#475569] leading-relaxed">
                      {c.bestForParent}
                    </td>
                    <td className="py-4 pl-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => selectCurriculum(c.id)}
                        className={`px-3.5 py-2 rounded-xl ${c.accentBg} ${c.accentHover} text-white text-xs font-bold cursor-pointer`}
                      >
                        Pelajari
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Selected Curriculum Detail Header */}
          <div
            className={`bg-gradient-to-br ${current.cardBg} border ${current.cardBorder} rounded-[28px] p-6 sm:p-8 shadow-[0_12px_28px_-16px_rgba(20,40,60,0.12)] space-y-5`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className={`text-xs font-bold ${current.accentText}`}>
                  {current.flag} {current.country} · {current.originNote}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#14283C]">
                  Kurikulum {current.name}
                </h3>
                <p className="text-sm font-semibold italic text-[#475569]">{current.motto}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFavorite(current.id)}
                  className={`px-4 py-3 rounded-2xl text-xs font-bold border inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                    favMap[current.id]
                      ? 'bg-[#E11D48] border-[#E11D48] text-white'
                      : 'bg-white/90 border-[#E2E8F0] text-[#475569] hover:border-[#FDA4AF] hover:text-[#BE123C]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favMap[current.id] ? 'fill-white' : ''}`} />
                  <span>{favMap[current.id] ? 'Tersimpan' : 'Simpan Favorit'}</span>
                </button>
                <div className="bg-white/90 border border-[#E2E8F0] rounded-2xl px-4 py-2.5 shrink-0">
                  <p className="text-[11px] font-bold text-[#64748B]">Aktivitas Dicoba</p>
                  <p className="text-lg font-bold font-mono-num text-[#14283C]">
                    {currentDone} / {current.activities.length}
                  </p>
                </div>
              </div>
            </div>

            {/* Inner Navigation Tabs */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { id: 'activities' as InnerTab, label: `Aktivitas di Rumah (${current.activities.length})`, icon: Home },
                { id: 'deep' as InnerTab, label: 'Panduan & Mitos', icon: BookOpen },
                { id: 'overview' as InnerTab, label: 'Pengenalan & Prinsip', icon: Compass },
                { id: 'lab' as InnerTab, label: 'Lab Praktik Mini', icon: Sparkles },
              ].map((t) => {
                const Icon = t.icon;
                const active = innerTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setInnerTab(t.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold border inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? `${current.accentBg} border-transparent text-white shadow-xs`
                        : 'bg-white border-[#DCEBFA] text-[#475569] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: Activities at Home */}
          {innerTab === 'activities' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#CFE7FB] rounded-xl">
                  {(
                    [
                      { id: 'semua', label: 'Semua Usia' },
                      { id: '0-2', label: '0–2 Tahun' },
                      { id: '2-4', label: '2–4 Tahun' },
                      { id: '4-6', label: '4–6 Tahun' },
                    ] as { id: AgeBandFilter; label: string }[]
                  ).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setAgeBand(b.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        ageBand === b.id
                          ? 'bg-[#0284C7] text-white'
                          : 'text-[#475569] hover:bg-[#F0F9FF]'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs font-semibold text-[#64748B]">
                  Centang aktivitas yang sudah dicoba bersama si kecil
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleActivities.map((act) => {
                  const checked = !!doneMap[act.id];
                  return (
                    <div
                      key={act.id}
                      className={`bg-white border rounded-[24px] p-5 shadow-[0_10px_26px_-16px_rgba(2,132,199,0.14)] flex flex-col justify-between gap-4 transition-colors ${
                        checked ? 'border-[#6EE7B7] bg-[#F0FDF4]/40' : 'border-[#CFE7FB]'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                          <span className="font-bold text-[#0369A1]">
                            Usia {act.ageBand} th · {act.area}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold">
                            <Clock className="w-3.5 h-3.5" />
                            {act.duration}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-[#14283C]">{act.title}</h4>

                        <p className="text-xs text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2">
                          <strong className="text-[#14283C]">Bahan:</strong> {act.materials}
                        </p>

                        <ol className="space-y-1.5 text-xs text-[#334155] list-decimal list-inside leading-relaxed">
                          {act.steps.map((st, idx) => (
                            <li key={idx}>{st}</li>
                          ))}
                        </ol>

                        <p className="text-xs text-[#78350F] bg-[#FEF9C3]/65 border border-[#FDE68A] rounded-xl px-3 py-2">
                          <strong>Manfaat:</strong> {act.benefit}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleActivity(act.id)}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#059669] border-[#059669] text-white'
                            : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#0284C7] hover:text-[#0284C7]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{checked ? 'Sudah Dicoba' : 'Tandai Sudah Dicoba'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Deep Knowledge */}
          {innerTab === 'deep' && (
            <div className="space-y-5">
              <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-4">
                <h4 className="text-lg font-bold text-[#14283C] inline-flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#0284C7]" /> Sejarah &amp; Latar Belakang {current.name}
                </h4>
                <p className="text-sm text-[#334155] leading-relaxed">{current.historySummary}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                  <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl p-4">
                    <p className="text-[11px] font-bold text-[#0369A1]">Sikap terhadap Calistung</p>
                    <p className="text-xs text-[#14283C] font-semibold mt-1 leading-relaxed">{current.calistungApproach}</p>
                  </div>
                  <div className="bg-[#FEF9C3]/65 border border-[#FDE68A] rounded-2xl p-4">
                    <p className="text-[11px] font-bold text-[#92400E]">Pendekatan Layar (Screen Time)</p>
                    <p className="text-xs text-[#78350F] font-semibold mt-1 leading-relaxed">{current.screenTimePolicy}</p>
                  </div>
                  <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4">
                    <p className="text-[11px] font-bold text-[#047857]">Paling Cocok untuk Orang Tua</p>
                    <p className="text-xs text-[#065F46] font-semibold mt-1 leading-relaxed">{current.bestForParent}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-4">
                <h4 className="text-base font-bold text-[#14283C] inline-flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#0284C7]" /> Peta Jalan Usia (0–6 Tahun)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {current.ageRoadmap.map((step) => (
                    <div key={step.range} className="bg-[#F8FBFF] border border-[#DCEBFA] rounded-2xl p-4 space-y-1.5">
                      <p className="text-xs font-bold text-[#0284C7]">{step.range}</p>
                      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">{step.focus}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-4">
                <h4 className="text-base font-bold text-[#14283C] inline-flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-[#D97706]" /> Mitos vs Fakta {current.name}
                </h4>
                <div className="space-y-3">
                  {current.mythsVsFacts.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-2xl p-4">
                        <p className="text-[11px] font-bold text-[#BE123C]">Mitos</p>
                        <p className="text-xs sm:text-sm text-[#881337] mt-1 leading-relaxed">{item.myth}</p>
                      </div>
                      <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4">
                        <p className="text-[11px] font-bold text-[#047857]">Fakta</p>
                        <p className="text-xs sm:text-sm text-[#065F46] mt-1 leading-relaxed">{item.fact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-4">
                <h4 className="text-base font-bold text-[#14283C] inline-flex items-center gap-2">
                  <MessageCircleHeart className="w-4 h-4 text-[#E11D48]" /> Kalimat Ajaib Orang Tua Sehari-hari
                </h4>
                <div className="space-y-3">
                  {current.magicPhrases.map((p, idx) => (
                    <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-4">
                        <p className="text-[11px] font-bold text-[#64748B]">Kurangi Kalimat Ini</p>
                        <p className="text-xs sm:text-sm text-[#475569] mt-1">{p.avoid}</p>
                      </div>
                      <div className="bg-[#FEF9C3]/70 border border-[#FDE047] rounded-2xl p-4">
                        <p className="text-[11px] font-bold text-[#92400E]">Coba Ganti Dengan</p>
                        <p className="text-xs sm:text-sm font-semibold text-[#78350F] mt-1">{p.tryInstead}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-[#FFF1F2]/60 border border-[#FECDD3] rounded-[24px] p-6 space-y-3">
                  <h4 className="text-sm font-bold text-[#9F1239] inline-flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> Kesalahan Umum yang Perlu Dihindari
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#881337] leading-relaxed">
                    {current.commonMistakes.map((m, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono-num font-bold">{i + 1}.</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#ECFDF5]/60 border border-[#A7F3D0] rounded-[24px] p-6 space-y-3">
                  <h4 className="text-sm font-bold text-[#065F46] inline-flex items-center gap-2">
                    <Heart className="w-4 h-4" /> Tanda Si Kecil Cocok dengan {current.name}
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#065F46] leading-relaxed">
                    {current.bestForChild.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#059669]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-4">
                <h4 className="text-base font-bold text-[#14283C]">Referensi &amp; Bacaan Lanjutan Orang Tua</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {current.furtherReading.map((ref) => (
                    <div key={ref.title} className="bg-[#F8FBFF] border border-[#DCEBFA] rounded-2xl p-4 space-y-1">
                      <p className="text-sm font-bold text-[#0C4A6E]">{ref.title}</p>
                      <p className="text-xs text-[#475569] leading-relaxed">{ref.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Overview & Principles */}
          {innerTab === 'overview' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-2">
                  <h4 className="text-sm font-bold text-[#0369A1] inline-flex items-center gap-2">
                    <Compass className="w-4 h-4" /> Inti Metode
                  </h4>
                  <p className="text-sm text-[#334155] leading-relaxed">{current.overview}</p>
                </div>
                <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-2">
                  <h4 className="text-sm font-bold text-[#059669] inline-flex items-center gap-2">
                    <Home className="w-4 h-4" /> Kenapa Cocok di Rumah
                  </h4>
                  <p className="text-sm text-[#334155] leading-relaxed">{current.whyHome}</p>
                </div>
                <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-2">
                  <h4 className="text-sm font-bold text-[#D97706] inline-flex items-center gap-2">
                    <Heart className="w-4 h-4" /> Peran Orang Tua
                  </h4>
                  <p className="text-sm text-[#334155] leading-relaxed">{current.parentRole}</p>
                </div>
              </div>

              <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-4">
                <h4 className="text-base font-bold text-[#14283C] inline-flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#0284C7]" /> 5 Pilar Utama {current.name}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {current.pillars.map((pillar, i) => (
                    <div
                      key={pillar.title}
                      className="bg-[#F8FBFF] border border-[#DCEBFA] rounded-2xl p-4 space-y-1.5"
                    >
                      <p className="text-xs font-mono-num font-bold text-[#0284C7]">0{i + 1}</p>
                      <p className="text-sm font-bold text-[#14283C]">{pillar.title}</p>
                      <p className="text-xs text-[#475569] leading-relaxed">{pillar.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-[#FEF9C3]/65 border border-[#FDE68A] rounded-[24px] p-6 space-y-2">
                  <h4 className="text-sm font-bold text-[#78350F] inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#D97706]" /> Contoh Ritme Harian
                  </h4>
                  <p className="text-sm text-[#78350F] leading-relaxed">{current.dailyRhythm}</p>
                </div>

                <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 space-y-3">
                  <h4 className="text-sm font-bold text-[#14283C] inline-flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-[#D97706]" /> Tips Sudut Belajar di Rumah
                  </h4>
                  <ul className="space-y-2 text-xs text-[#334155] leading-relaxed">
                    {current.homeCornerTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono-num font-bold text-[#0284C7]">{i + 1}.</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Interactive Mini-Lab */}
          {innerTab === 'lab' && (
            <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_28px_-16px_rgba(2,132,199,0.16)] space-y-5">
              {current.id === 'singapore_math' ? (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-[#14283C]">Visual Number Bond (Metode CPA)</h4>
                    <p className="text-sm text-[#475569] mt-1">
                      Geser jumlah total dan bagian kiri untuk memperlihatkan bagaimana satu bilangan utuh terpecah menjadi dua bagian.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-5">
                      <label className="block space-y-2">
                        <div className="flex justify-between text-xs font-bold text-[#334155]">
                          <span>Bilangan Utuh (Whole)</span>
                          <span className="font-mono-num text-[#DC2626]">{bondTotal}</span>
                        </div>
                        <input
                          type="range"
                          min={2}
                          max={10}
                          value={bondTotal}
                          onChange={(e) => setBondTotal(Number(e.target.value))}
                          className="w-full accent-[#DC2626]"
                        />
                      </label>

                      <label className="block space-y-2">
                        <div className="flex justify-between text-xs font-bold text-[#334155]">
                          <span>Bagian Kiri (Part A)</span>
                          <span className="font-mono-num text-[#0284C7]">{safePartA}</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={bondTotal}
                          value={safePartA}
                          onChange={(e) => setBondPartA(Number(e.target.value))}
                          className="w-full accent-[#0284C7]"
                        />
                      </label>

                      <div className="bg-[#FEF9C3]/75 border border-[#FDE68A] rounded-2xl p-4 text-sm font-bold text-[#78350F] font-mono-num">
                        Kalimat Matematika: {safePartA} + {bondPartB} = {bondTotal} · {bondTotal} − {safePartA} = {bondPartB}
                      </div>
                    </div>

                    <div className="bg-[#FFF1F2]/70 border border-[#FECDD3] rounded-3xl p-6 text-center space-y-5">
                      <div className="w-20 h-20 rounded-full bg-[#DC2626] text-white font-mono-num font-bold text-3xl mx-auto flex items-center justify-center shadow-sm">
                        {bondTotal}
                      </div>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {Array.from({ length: bondTotal }).map((_, i) => (
                          <span
                            key={i}
                            className={`w-6 h-6 rounded-full inline-block ${i < safePartA ? 'bg-[#0284C7]' : 'bg-[#F59E0B]'}`}
                          />
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto">
                        <div className="bg-white border-2 border-[#0284C7] rounded-2xl py-4">
                          <p className="text-xs font-bold text-[#0369A1]">Bagian A</p>
                          <p className="text-3xl font-bold font-mono-num text-[#0284C7]">{safePartA}</p>
                        </div>
                        <div className="bg-white border-2 border-[#F59E0B] rounded-2xl py-4">
                          <p className="text-xs font-bold text-[#92400E]">Bagian B</p>
                          <p className="text-3xl font-bold font-mono-num text-[#D97706]">{bondPartB}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : current.id === 'cambridge' ? (
                <div className="space-y-4">
                  <h4 className="text-xl font-bold text-[#14283C]">Kartu Bunyi Fonik Awal</h4>
                  <p className="text-sm text-[#475569]">Ketuk kartu untuk mendengar pengucapan kata Inggris sederhana bersama anak.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {PHONICS_CARDS.map((card) => (
                      <button
                        key={card.letter}
                        type="button"
                        onClick={() => speakText(`${card.letter}. ${card.word}`, 'en-US', false, 0.88)}
                        className="bg-[#F5F3FF] border border-[#DDD6FE] rounded-2xl p-5 text-center hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2"
                      >
                        <div className="text-4xl">{card.emoji}</div>
                        <p className="text-2xl font-bold text-[#5B21B6]">
                          {card.letter} · <span className="text-sm font-mono-num">{card.sound}</span>
                        </p>
                        <p className="text-sm font-bold text-[#14283C]">{card.word} ({card.indo})</p>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#7C3AED]">
                          <Volume2 className="w-3.5 h-3.5" /> Dengar
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : current.id === 'montessori' ? (
                <div className="space-y-4">
                  <h4 className="text-xl font-bold text-[#14283C]">Panduan Pelajaran 3 Periode (Three-Period Lesson)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { step: 'Periode 1 · Kenalkan', quote: '“Ini adalah warna Merah. Ini adalah warna Biru.”', note: 'Ucapkan pendek, jelas, dan ulangi perlahan sambil menunjuk benda.' },
                      { step: 'Periode 2 · Kenali', quote: '“Tolong tunjuk mana yang Biru? Taruh Merah di baki.”', note: 'Tahap bermain paling lama—biarkan anak memindahkan dan memilih.' },
                      { step: 'Periode 3 · Ingat', quote: '“Warna apakah ini?”', note: 'Baru dilakukan saat anak tampak siap. Jika belum tahu, kembali ke Periode 1.' },
                    ].map((p) => (
                      <div key={p.step} className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-5 space-y-2">
                        <p className="text-xs font-bold text-[#92400E]">{p.step}</p>
                        <p className="text-sm font-bold text-[#14283C]">{p.quote}</p>
                        <p className="text-xs text-[#475569] leading-relaxed">{p.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : current.id === 'finlandia' ? (
                <div className="space-y-5">
                  <h4 className="text-xl font-bold text-[#14283C]">Cek Perasaan Harian (Check-in Emosi Anak)</h4>
                  <div className="flex flex-wrap gap-2.5">
                    {['Senang', 'Lelah', 'Sedih', 'Marah', 'Semangat'].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMood(m)}
                        className={`px-4 py-2.5 rounded-xl text-sm font-bold border cursor-pointer transition-colors ${
                          mood === m ? 'bg-[#CA8A04] border-[#CA8A04] text-white' : 'bg-[#FEFCE8] border-[#FDE047] text-[#854D0E]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  <div className="bg-[#FEF9C3]/70 border border-[#FDE68A] rounded-2xl p-5 text-sm text-[#78350F] leading-relaxed">
                    {mood === 'Senang' && 'Ajak si kecil bermain aktif di halaman atau bercerita tentang hal seru yang membuatnya tersenyum!'}
                    {mood === 'Lelah' && 'Kurangi tuntutan aktivitas belajar. Beri pelukan, air putih, dan waktu istirahat atau dongeng tenang.'}
                    {mood === 'Sedih' && 'Duduk sejajar mata dan dengarkan dulu tanpa buru-buru menasihati. Validasi perasaannya dengan hangat.'}
                    {mood === 'Marah' && 'Bantu tenangkan napas (tarik napas seperti mencium bunga, hembuskan seperti meniup lilin) sebelum berdiskusi.'}
                    {mood === 'Semangat' && 'Waktu terbaik untuk proyek eksplorasi luar ruang, membangun tenda bantal, atau bermain peran bersama!'}
                  </div>
                </div>
              ) : current.id === 'reggio' ? (
                <div className="space-y-4">
                  <h4 className="text-xl font-bold text-[#14283C]">Pemantik Proyek Rasa Ingin Tahu (Provocation)</h4>
                  <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-3xl p-7 text-center space-y-4">
                    <p className="text-lg sm:text-xl font-bold text-[#9F1239] leading-relaxed">{REGGIO_PROMPTS[reggioIdx]}</p>
                    <button
                      type="button"
                      onClick={() => setReggioIdx((i) => (i + 1) % REGGIO_PROMPTS.length)}
                      className="px-5 py-2.5 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-bold cursor-pointer"
                    >
                      Ganti Pertanyaan Pemantik
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h4 className="text-xl font-bold text-[#14283C]">Contoh Ritme Napas Harian Waldorf di Rumah</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {WALDORF_RHYTHMS.map((r) => (
                      <div key={r.time} className="bg-[#FFF1F2] border border-[#FECDD3] rounded-2xl p-4 space-y-1.5">
                        <p className="text-xs font-bold text-[#9F1239]">{r.time}</p>
                        <p className="text-sm font-bold text-[#14283C]">{r.label}</p>
                        <p className="text-xs text-[#475569] leading-relaxed">{r.example}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

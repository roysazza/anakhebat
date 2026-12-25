import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  HeartHandshake,
  HelpCircle,
  ListChecks,
  LayoutGrid,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {
  DALIL_PILIHAN_LIST,
  DOA_HARIAN_LIST,
  KNOWLEDGE_TOPICS,
  SURAH_PENDEK_LIST,
} from '../data/islamicCurriculumData';
import { ASMAUL_HUSNA_LIST } from '../data/asmaulHusnaData';
import {
  LEARNING_PLAN_QA_LIST,
  LEARNING_PLAN_TOPICS,
  MOMDAD_ISLAMIC_TIPS,
  type LearningPlanQA,
  type LearningPlanTopicId,
} from '../data/islamicLearningPlanData';
import type { ChecklistStatus } from '../types';

interface IslamicCurriculumSectionProps {
  checklistMap: Record<string, ChecklistStatus>;
  onUpdateProgress: (
    category: 'islami',
    ageGroup: string,
    itemKey: string,
    status: ChecklistStatus | null
  ) => void;
}

type ModuleTab =
  | 'doa'
  | 'asmaul'
  | 'surah'
  | 'dalil'
  | 'kuis_agama'
  | 'kuis_umum'
  | 'ringkas'
  | 'tips';

type HafalanLabel = 'belum' | 'sedikit' | 'hafal';

const NOTES_STORAGE_KEY = 'momdadpintar_islami_notes_v1';
const QA_STORAGE_KEY = 'momdadpintar_islami_qa_v1';

interface SavedQAState {
  done: Record<string, boolean>;
  notes: Record<string, string>;
  rewards: Record<string, string>;
}

function loadNotes(): Record<string, string> {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function loadQAState(): SavedQAState {
  try {
    const raw = localStorage.getItem(QA_STORAGE_KEY);
    if (!raw) return { done: {}, notes: {}, rewards: {} };
    const parsed = JSON.parse(raw);
    return {
      done: parsed?.done || {},
      notes: parsed?.notes || {},
      rewards: parsed?.rewards || {},
    };
  } catch {
    return { done: {}, notes: {}, rewards: {} };
  }
}

function statusToLabel(st: ChecklistStatus | undefined): HafalanLabel {
  if (st === 'mastered') return 'hafal';
  if (st === 'learning') return 'sedikit';
  return 'belum';
}

function labelToStatus(lb: HafalanLabel): ChecklistStatus | null {
  if (lb === 'hafal') return 'mastered';
  if (lb === 'sedikit') return 'learning';
  return null;
}

function speakIndonesian(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'id-ID';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech errors
  }
}

export const IslamicCurriculumSection: React.FC<IslamicCurriculumSectionProps> = ({
  checklistMap,
  onUpdateProgress,
}) => {
  const [moduleTab, setModuleTab] = useState<ModuleTab>('doa');
  const [doaView, setDoaView] = useState<'kartu' | 'ceklis'>('ceklis');
  const [dalilView, setDalilView] = useState<'kartu' | 'ceklis'>('ceklis');
  const [asmaView, setAsmaView] = useState<'semua' | '1-40' | '41-99'>('semua');
  const [asmaSearch, setAsmaSearch] = useState('');
  const [surahFilter, setSurahFilter] = useState<'all' | 'pagi_sore' | 'juz_amma'>('all');

  // Notes persisted locally
  const [notesMap, setNotesMap] = useState<Record<string, string>>(loadNotes);
  const [qaState, setQaState] = useState<SavedQAState>(loadQAState);

  // Q&A section state
  const [agamaTopic, setAgamaTopic] = useState<LearningPlanTopicId>('fiqih');
  const [umumTopic, setUmumTopic] = useState<LearningPlanTopicId>('anatomi');
  const [qaMode, setQaMode] = useState<'daftar' | 'kuis'>('daftar');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [revealAll, setRevealAll] = useState(false);

  // Interactive single-card quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizShowAnswer, setQuizShowAnswer] = useState(false);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizAttempted, setQuizAttempted] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesMap));
    } catch {
      // ignore storage error
    }
  }, [notesMap]);

  useEffect(() => {
    try {
      localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(qaState));
    } catch {
      // ignore storage error
    }
  }, [qaState]);

  const updateNote = (itemKey: string, val: string) => {
    setNotesMap((prev) => ({ ...prev, [itemKey]: val }));
  };

  const setHafalan = (ageGroup: string, itemKey: string, label: HafalanLabel) => {
    onUpdateProgress('islami', ageGroup, itemKey, labelToStatus(label));
  };

  const toggleCheckbox = (ageGroup: string, itemKey: string) => {
    const cur = statusToLabel(checklistMap[itemKey]);
    setHafalan(ageGroup, itemKey, cur === 'hafal' ? 'belum' : 'hafal');
  };

  // Compute progress statistics for the chart
  const stats = useMemo(() => {
    const countGroup = (ids: string[]) => {
      let hafal = 0;
      let sedikit = 0;
      for (const id of ids) {
        const st = checklistMap[id];
        if (st === 'mastered') hafal += 1;
        else if (st === 'learning') sedikit += 1;
      }
      const total = ids.length;
      return {
        hafal,
        sedikit,
        belum: total - hafal - sedikit,
        total,
        pct: total > 0 ? Math.round((hafal / total) * 100) : 0,
        partialPct: total > 0 ? Math.round(((hafal + sedikit) / total) * 100) : 0,
      };
    };

    const doaPagiIds = DOA_HARIAN_LIST.filter((d) => d.group === 'pagi_sore').map((d) => d.id);
    const doaHarianIds = DOA_HARIAN_LIST.filter((d) => d.group === 'sehari_hari').map((d) => d.id);
    const asmaIds = ASMAUL_HUSNA_LIST.map((a) => a.id);
    const surahIds = SURAH_PENDEK_LIST.map((s) => s.id);
    const dalilIds = DALIL_PILIHAN_LIST.map((d) => d.id);

    const groups = [
      { key: 'doa_pagi', label: 'Doa Pagi, Sore & Pilihan', color: '#EC4899', ...countGroup(doaPagiIds) },
      { key: 'doa_harian', label: 'Doa Sehari-hari', color: '#0EA5E9', ...countGroup(doaHarianIds) },
      { key: 'asma', label: 'Asmaul Husna (1–99)', color: '#8B5CF6', ...countGroup(asmaIds) },
      { key: 'surah', label: 'Surat Pagi/Sore & Juz Amma', color: '#06B6D4', ...countGroup(surahIds) },
      { key: 'dalil', label: 'Dalil-Dalil Pilihan', color: '#F43F5E', ...countGroup(dalilIds) },
    ];

    const totalAll = groups.reduce((s, g) => s + g.total, 0);
    const hafalAll = groups.reduce((s, g) => s + g.hafal, 0);
    const sedikitAll = groups.reduce((s, g) => s + g.sedikit, 0);
    const pctAll = totalAll > 0 ? Math.round((hafalAll / totalAll) * 100) : 0;
    const sedikitPctAll = totalAll > 0 ? Math.round((sedikitAll / totalAll) * 100) : 0;

    return { groups, totalAll, hafalAll, sedikitAll, pctAll, sedikitPctAll };
  }, [checklistMap]);

  // SVG Donut ring calculations
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const hafalStroke = (stats.pctAll / 100) * circumference;
  const sedikitStroke = (stats.sedikitPctAll / 100) * circumference;

  // Filtered Asmaul Husna
  const filteredAsma = useMemo(() => {
    const q = asmaSearch.trim().toLowerCase();
    return ASMAUL_HUSNA_LIST.filter((a) => {
      if (asmaView !== 'semua' && a.group !== asmaView) return false;
      if (!q) return true;
      return `${a.number} ${a.latin} ${a.meaning}`.toLowerCase().includes(q);
    });
  }, [asmaView, asmaSearch]);

  // Filtered Surah
  const visibleSurahGroups = useMemo(() => {
    const pagi = SURAH_PENDEK_LIST.filter((s) => s.group === 'pagi_sore');
    const juz = SURAH_PENDEK_LIST.filter((s) => s.group === 'juz_amma');
    return {
      showPagi: surahFilter === 'all' || surahFilter === 'pagi_sore',
      showJuz: surahFilter === 'all' || surahFilter === 'juz_amma',
      pagi,
      juz,
    };
  }, [surahFilter]);

  // Active Learning Plan Q&A list
  const activeQaTopic: LearningPlanTopicId = moduleTab === 'kuis_agama' ? agamaTopic : umumTopic;
  const activeQaGroup: 'agama' | 'umum' = moduleTab === 'kuis_agama' ? 'agama' : 'umum';
  const activeQaList: LearningPlanQA[] = useMemo(
    () => LEARNING_PLAN_QA_LIST.filter((q) => q.topic === activeQaTopic),
    [activeQaTopic]
  );
  const currentQuizItem = activeQaList[quizIndex % Math.max(1, activeQaList.length)];

  useEffect(() => {
    setQuizIndex(0);
    setQuizShowAnswer(false);
    setRevealAll(false);
    setRevealedIds({});
  }, [activeQaTopic, moduleTab]);

  const toggleQaDone = (id: string) => {
    setQaState((prev) => ({
      ...prev,
      done: { ...prev.done, [id]: !prev.done[id] },
    }));
  };

  const setQaNote = (id: string, val: string) => {
    setQaState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [id]: val },
    }));
  };

  const setQaReward = (id: string, val: string) => {
    setQaState((prev) => ({
      ...prev,
      rewards: { ...prev.rewards, [id]: val },
    }));
  };

  const renderChecklistSelect = (
    ageGroup: string,
    itemKey: string,
    currentLabel: HafalanLabel
  ) => (
    <select
      value={currentLabel}
      onChange={(e) => setHafalan(ageGroup, itemKey, e.target.value as HafalanLabel)}
      aria-label="Pilih status hafalan"
      className={`text-xs font-bold rounded-xl px-2.5 py-1.5 border cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F472B6] ${
        currentLabel === 'hafal'
          ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#047857]'
          : currentLabel === 'sedikit'
            ? 'bg-[#F3E8FF] border-[#C4B5FD] text-[#6D28D9]'
            : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#64748B]'
      }`}
    >
      <option value="belum">Belum Hafal</option>
      <option value="sedikit">Hafal Sedikit</option>
      <option value="hafal">Hafal</option>
    </select>
  );

  const renderStatusCheckbox = (ageGroup: string, itemKey: string, label: HafalanLabel) => (
    <button
      type="button"
      onClick={() => toggleCheckbox(ageGroup, itemKey)}
      aria-label={label === 'hafal' ? 'Batalkan hafal' : 'Tandai hafal'}
      className={`w-7 h-7 rounded-lg flex items-center justify-center border-2 transition-all cursor-pointer mx-auto ${
        label === 'hafal'
          ? 'bg-[#10B981] border-[#10B981] text-white shadow-2xs'
          : label === 'sedikit'
            ? 'bg-[#8B5CF6] border-[#8B5CF6] text-white shadow-2xs'
            : 'bg-white border-[#CBD5E1] hover:border-[#EC4899]'
      }`}
    >
      {label === 'hafal' ? (
        <span className="text-xs font-bold">✓</span>
      ) : label === 'sedikit' ? (
        <span className="text-xs font-bold">~</span>
      ) : null}
    </button>
  );

  const qaDoneCount = useMemo(
    () => activeQaList.filter((q) => qaState.done[q.id]).length,
    [activeQaList, qaState.done]
  );

  return (
    <div className="space-y-6">
      {/* Top Hero + Live Memorization Progress Graph */}
      <div className="hero-navy-banner rounded-[30px] overflow-hidden text-white border border-white/15">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 p-6 sm:p-7 items-center">
          {/* Left: Donut Chart */}
          <div className="xl:col-span-5 flex flex-col sm:flex-row items-center gap-5">
            <div className="relative w-32 h-32 shrink-0">
              <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="12"
                />
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke="#C084FC"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${sedikitStroke} ${circumference}`}
                  strokeDashoffset={-hafalStroke}
                />
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${hafalStroke} ${circumference}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold font-mono-num text-white">
                  {stats.pctAll}%
                </span>
                <span className="text-[10px] font-semibold text-[#A7F3D0]">Hafal</span>
              </div>
            </div>

            <div className="space-y-1.5 text-center sm:text-left">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#F9A8D4]">
                Grafik Hafalan Anak
              </p>
              <h2 className="text-xl sm:text-2xl font-bold leading-snug">
                Kurikulum Hebat Islami
              </h2>
              <p className="text-xs text-[#DCEBFA] leading-relaxed">
                <strong className="text-[#6EE7B7] font-mono-num">{stats.hafalAll}</strong> hafal ·{' '}
                <strong className="text-[#D8B4FE] font-mono-num">{stats.sedikitAll}</strong> hafal sedikit ·{' '}
                <strong className="text-white font-mono-num">{stats.totalAll}</strong> total target hafalan
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1 text-[10px] font-bold">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#10B981]/20 text-[#A7F3D0]">
                  <span className="w-2 h-2 rounded-full bg-[#34D399]" /> Hafal
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#A855F7]/20 text-[#E9D5FF]">
                  <span className="w-2 h-2 rounded-full bg-[#C084FC]" /> Hafal Sedikit
                </span>
              </div>
            </div>
          </div>

          {/* Right: 5 Category Progress Bars */}
          <div className="xl:col-span-7 bg-white/8 border border-white/12 rounded-[22px] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-[#DCEBFA]">
              <span className="inline-flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-[#7DD3FC]" />
                <span>Progres Persentase per Kategori</span>
              </span>
              <span className="font-mono-num text-[#F9A8D4]">{stats.pctAll}% Total</span>
            </div>

            <div className="space-y-2.5">
              {stats.groups.map((g) => (
                <div key={g.key} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-white/95 truncate">{g.label}</span>
                    <span className="font-mono-num text-[#BAE6FD] shrink-0 ml-2">
                      {g.hafal}/{g.total} ({g.pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white/12 overflow-hidden flex">
                    <div
                      className="h-full transition-all duration-500 rounded-l-full"
                      style={{ width: `${g.pct}%`, backgroundColor: g.color }}
                    />
                    <div
                      className="h-full bg-[#C084FC]/70 transition-all duration-500"
                      style={{
                        width: `${Math.max(0, g.partialPct - g.pct)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 8 Sub-Tabs */}
        <div className="px-6 pb-5 flex flex-wrap gap-2">
          {(
            [
              { id: 'doa', label: `Doa-Doa (${DOA_HARIAN_LIST.length})` },
              { id: 'asmaul', label: `Asmaul Husna (${ASMAUL_HUSNA_LIST.length})` },
              { id: 'surah', label: `Surat Pendek (${SURAH_PENDEK_LIST.length})` },
              { id: 'dalil', label: `Dalil-Dalil (${DALIL_PILIHAN_LIST.length})` },
              { id: 'kuis_agama', label: 'Kuis Agama (72)' },
              { id: 'kuis_umum', label: 'Kuis Umum (82)' },
              { id: 'ringkas', label: 'Materi Ringkas' },
              { id: 'tips', label: 'Tips MomDad' },
            ] as const
          ).map((tab) => {
            const active = moduleTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setModuleTab(tab.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-[#F9A8D4] to-[#7DD3FC] text-[#142442] shadow-md'
                    : 'bg-white/12 text-white hover:bg-white/22'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ===================== MODULE 1: DOA-DOA (27) ===================== */}
      {moduleTab === 'doa' && (
        <div className="space-y-4">
          <div className="bg-white/85 border border-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-[#142442]">
                Kurikulum Hafalan Doa ({DOA_HARIAN_LIST.length} Doa Lengkap)
              </h3>
              <p className="text-xs text-[#64748B]">
                Pilih tampilan Ceklis Judul (ringkas + catatan) atau Kartu Materi Lengkap dengan bacaan Arab &amp; suara.
              </p>
            </div>
            <div className="inline-flex rounded-full bg-[#F1F5FF] p-1 border border-[#DCE6F5]">
              <button
                type="button"
                onClick={() => setDoaView('ceklis')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  doaView === 'ceklis' ? 'bg-white text-[#DB2777] shadow-2xs' : 'text-[#64748B]'
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" />
                <span>Ceklis Judul</span>
              </button>
              <button
                type="button"
                onClick={() => setDoaView('kartu')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  doaView === 'kartu' ? 'bg-white text-[#0284C7] shadow-2xs' : 'text-[#64748B]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Kartu Lengkap</span>
              </button>
            </div>
          </div>

          {doaView === 'ceklis' ? (
            <div className="space-y-5">
              {(
                [
                  {
                    group: 'pagi_sore' as const,
                    title: 'Dibaca Setiap Pagi dan Sore (Doa Pilihan)',
                    headerBg: 'from-[#FCE7F3] to-[#FBCFE8]',
                    titleText: 'text-[#9D174D]',
                  },
                  {
                    group: 'sehari_hari' as const,
                    title: 'Doa Sehari-hari — Biasakan Maka Akan Terbiasa',
                    headerBg: 'from-[#E0F2FE] to-[#BAE6FD]',
                    titleText: 'text-[#0C4A6E]',
                  },
                ]
              ).map((sec) => {
                const items = DOA_HARIAN_LIST.filter((d) => d.group === sec.group);
                return (
                  <div
                    key={sec.group}
                    className="bg-white/95 border border-white rounded-[26px] overflow-hidden shadow-sm"
                  >
                    <div className={`px-5 py-3.5 bg-gradient-to-r ${sec.headerBg} flex items-center justify-between`}>
                      <h4 className={`text-sm font-bold ${sec.titleText}`}>{sec.title}</h4>
                      <span className="text-xs font-mono-num font-bold text-[#142442]">
                        {items.filter((i) => checklistMap[i.id] === 'mastered').length}/{items.length} Hafal
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs min-w-[640px]">
                        <thead>
                          <tr className="bg-[#F8FBFF] border-b border-[#E2EEF9] text-[#475569]">
                            <th className="py-2.5 px-4 font-bold">Nama Doa</th>
                            <th className="py-2.5 px-3 font-bold text-center w-20">Status</th>
                            <th className="py-2.5 px-3 font-bold w-40">Keterangan</th>
                            <th className="py-2.5 px-4 font-bold w-64">Catatan MomDad</th>
                          </tr>
                        </thead>
                        <tbody>
                          {items.map((doa) => {
                            const lb = statusToLabel(checklistMap[doa.id]);
                            return (
                              <tr
                                key={doa.id}
                                className="border-b border-[#F1F5F9] last:border-b-0 hover:bg-[#F8FBFF]/80"
                              >
                                <td className="py-2.5 px-4 font-semibold text-[#142442]">
                                  {doa.title}
                                </td>
                                <td className="py-2.5 px-3">
                                  {renderStatusCheckbox('doa', doa.id, lb)}
                                </td>
                                <td className="py-2.5 px-3">
                                  {renderChecklistSelect('doa', doa.id, lb)}
                                </td>
                                <td className="py-2.5 px-4">
                                  <input
                                    type="text"
                                    value={notesMap[doa.id] || ''}
                                    onChange={(e) => updateNote(doa.id, e.target.value)}
                                    placeholder="Tulis catatan kecil..."
                                    className="w-full px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#334155] focus:outline-none focus:ring-2 focus:ring-[#7DD3FC] focus:bg-white"
                                  />
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}

              {/* Summary rows for Asmaul Husna like screenshot 1 */}
              <div className="bg-gradient-to-r from-[#EDE9FE] to-[#FCE7F3] border border-white rounded-[24px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-[#4C1D95]">
                    Asmaul Husna 1–40 &amp; 41–99
                  </p>
                  <p className="text-xs text-[#5B21B6]">
                    Hafalan saat ini:{' '}
                    <strong className="font-mono-num">
                      {ASMAUL_HUSNA_LIST.filter((a) => checklistMap[a.id] === 'mastered').length}/99
                    </strong>{' '}
                    nama Allah. Buka tab Asmaul Husna untuk ceklis satuan maupun kelompok!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModuleTab('asmaul')}
                  className="px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  Buka Asmaul Husna →
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {DOA_HARIAN_LIST.map((doa) => {
                const lb = statusToLabel(checklistMap[doa.id]);
                return (
                  <div
                    key={doa.id}
                    className="bg-white/95 border border-white rounded-[24px] p-5 shadow-sm flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <div>
                          <span
                            className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-1.5 ${
                              doa.group === 'pagi_sore'
                                ? 'bg-[#FCE7F3] text-[#BE185D]'
                                : 'bg-[#E0F2FE] text-[#0369A1]'
                            }`}
                          >
                            {doa.group === 'pagi_sore' ? 'Pagi, Sore & Pilihan' : 'Sehari-hari'}
                          </span>
                          <h3 className="text-base font-bold text-[#142442]">{doa.title}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakIndonesian(`${doa.title}. Artinya: ${doa.translation}`)
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#E0F2FE] text-[#0284C7] text-xs font-bold hover:bg-[#BAE6FD] shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Dengar</span>
                        </button>
                      </div>

                      <p
                        dir="rtl"
                        className="text-xl leading-loose text-[#0C4A6E] font-semibold bg-[#F8FBFF] border border-[#E0F2FE] rounded-2xl p-4 mb-2.5 text-right"
                      >
                        {doa.arabic}
                      </p>
                      <p className="text-xs font-bold text-[#DB2777] italic mb-1">{doa.latin}</p>
                      <p className="text-xs text-[#334155] leading-relaxed mb-2.5">
                        “{doa.translation}”
                      </p>
                      <p className="text-[11px] text-[#475569] bg-[#FDF4FF] border border-[#F5D0FE] rounded-xl p-2.5">
                        <strong className="text-[#86198F]">Adab:</strong> {doa.adabTip}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E2EEF9]">
                      {renderChecklistSelect('doa', doa.id, lb)}
                      <input
                        type="text"
                        value={notesMap[doa.id] || ''}
                        onChange={(e) => updateNote(doa.id, e.target.value)}
                        placeholder="Catatan singkat..."
                        className="flex-1 min-w-0 px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#334155] focus:outline-none focus:ring-2 focus:ring-[#7DD3FC]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ===================== MODULE 2: ASMAUL HUSNA (99) ===================== */}
      {moduleTab === 'asmaul' && (
        <div className="space-y-4">
          {/* Group Quick Toggle + Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(['1-40', '41-99'] as const).map((grp) => {
              const items = ASMAUL_HUSNA_LIST.filter((a) => a.group === grp);
              const done = items.filter((a) => checklistMap[a.id] === 'mastered').length;
              const pct = Math.round((done / items.length) * 100);
              return (
                <div
                  key={grp}
                  className={`rounded-[24px] p-5 border border-white shadow-xs flex items-center justify-between gap-4 ${
                    grp === '1-40'
                      ? 'bg-gradient-to-br from-[#FCE7F3] to-[#FFF1F7]'
                      : 'bg-gradient-to-br from-[#E0F2FE] to-[#F0F9FF]'
                  }`}
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#142442]">
                      Asmaul Husna {grp === '1-40' ? '1–40' : '41–99'}
                    </p>
                    <p className="text-xs text-[#475569] font-mono-num">
                      {done} / {items.length} hafal ({pct}%)
                    </p>
                    <div className="h-2 rounded-full bg-white/70 overflow-hidden mt-1">
                      <div
                        className={`h-full rounded-full ${
                          grp === '1-40' ? 'bg-[#EC4899]' : 'bg-[#0EA5E9]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const allDone = done === items.length;
                      items.forEach((a) =>
                        onUpdateProgress('islami', 'asmaul', a.id, allDone ? null : 'mastered')
                      );
                    }}
                    className={`px-3.5 py-2 rounded-xl text-[11px] font-bold shrink-0 cursor-pointer ${
                      done === items.length
                        ? 'bg-[#10B981] text-white'
                        : 'bg-white text-[#142442] border border-white shadow-2xs hover:bg-slate-50'
                    }`}
                  >
                    {done === items.length ? '✓ Semua Hafal' : 'Tandai Semua'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Search & Group Filter */}
          <div className="bg-white/85 border border-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'semua', label: 'Semua (99)' },
                  { id: '1-40', label: 'No. 1–40' },
                  { id: '41-99', label: 'No. 41–99' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setAsmaView(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                    asmaView === f.id
                      ? 'bg-[#1C2F57] text-white'
                      : 'bg-[#F1F5FF] text-[#334155] hover:bg-[#FCE7F3]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={asmaSearch}
                onChange={(e) => setAsmaSearch(e.target.value)}
                placeholder="Cari nama atau arti Allah..."
                className="w-full pl-9 pr-8 py-2 rounded-full bg-[#F6FAFF] border border-[#DCE6F5] text-xs font-semibold text-[#142442] focus:outline-none focus:ring-2 focus:ring-[#F472B6]"
              />
              {asmaSearch && (
                <button
                  type="button"
                  onClick={() => setAsmaSearch('')}
                  aria-label="Hapus pencarian"
                  className="p-1 text-[#64748B] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
            {filteredAsma.map((asma) => {
              const isMastered = checklistMap[asma.id] === 'mastered';
              return (
                <button
                  key={asma.id}
                  type="button"
                  onClick={() => toggleCheckbox('asmaul', asma.id)}
                  className={`rounded-[22px] p-3.5 text-center border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isMastered
                      ? 'bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] border-[#6EE7B7] shadow-xs'
                      : 'bg-white/95 border-white hover:border-[#F9A8D4] shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="font-mono-num text-[#0284C7]">#{asma.number}</span>
                    {isMastered ? (
                      <span className="text-[#059669]">✓ Hafal</span>
                    ) : (
                      <span className="text-[#94A3B8]">Ketuk ceklis</span>
                    )}
                  </div>
                  <p dir="rtl" className="text-2xl font-bold text-[#1C2F57] leading-relaxed">
                    {asma.arabic}
                  </p>
                  <div>
                    <p className="text-xs font-bold text-[#DB2777]">{asma.latin}</p>
                    <p className="text-[11px] text-[#475569] leading-snug">{asma.meaning}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================== MODULE 3: SURAT PENDEK (43) ===================== */}
      {moduleTab === 'surah' && (
        <div className="space-y-4">
          <div className="bg-white/85 border border-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-[#142442]">
                Ceklis Surat Pendek &amp; Target Juz Amma
              </h3>
              <p className="text-xs text-[#64748B]">
                Tandai status hafalan setiap bacaan pagi/sore dan 38 surat Juz Amma + Al-Fatihah.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'Semua (43)' },
                  { id: 'pagi_sore', label: 'Pagi & Sore (5)' },
                  { id: 'juz_amma', label: 'Target Juz Amma (38)' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSurahFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                    surahFilter === f.id
                      ? 'bg-[#1C2F57] text-white'
                      : 'bg-[#F1F5FF] text-[#334155] hover:bg-[#E0F2FE]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {visibleSurahGroups.showPagi && (
            <div className="bg-white/95 border border-white rounded-[26px] overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 bg-gradient-to-r from-[#A5F3FC] to-[#BAE6FD] flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#0C4A6E]">
                  Dibaca Setiap Pagi &amp; Sore (Muawidzat, Al-Hasyr &amp; Ayat Kursi)
                </h4>
                <span className="text-xs font-mono-num font-bold text-[#0C4A6E]">
                  {visibleSurahGroups.pagi.filter((s) => checklistMap[s.id] === 'mastered').length}/
                  {visibleSurahGroups.pagi.length} Hafal
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[660px]">
                  <thead>
                    <tr className="bg-[#F8FBFF] border-b border-[#E2EEF9] text-[#475569]">
                      <th className="py-2.5 px-4 font-bold">Nama Surat / Ayat</th>
                      <th className="py-2.5 px-3 font-bold text-center w-20">Status</th>
                      <th className="py-2.5 px-3 font-bold w-40">Keterangan</th>
                      <th className="py-2.5 px-4 font-bold w-64">Catatan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleSurahGroups.pagi.map((s) => {
                      const lb = statusToLabel(checklistMap[s.id]);
                      return (
                        <tr key={s.id} className="border-b border-[#F1F5F9] last:border-b-0 hover:bg-[#F8FBFF]">
                          <td className="py-2.5 px-4">
                            <span className="font-bold text-[#142442]">{s.name}</span>
                            <span className="text-[11px] text-[#64748B] ml-2">
                              ({s.arabicName} · QS. {s.number})
                            </span>
                          </td>
                          <td className="py-2.5 px-3">{renderStatusCheckbox('surah', s.id, lb)}</td>
                          <td className="py-2.5 px-3">{renderChecklistSelect('surah', s.id, lb)}</td>
                          <td className="py-2.5 px-4">
                            <input
                              type="text"
                              value={notesMap[s.id] || ''}
                              onChange={(e) => updateNote(s.id, e.target.value)}
                              placeholder={s.shortNote}
                              className="w-full px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#334155] focus:outline-none focus:ring-2 focus:ring-[#7DD3FC]"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {visibleSurahGroups.showJuz && (
            <div className="bg-white/95 border border-white rounded-[26px] overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 bg-gradient-to-r from-[#FCE7F3] to-[#E0F2FE] flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#142442]">
                  Target Juz Amma (Al-Fatihah + An-Nas s.d. An-Naba’)
                </h4>
                <span className="text-xs font-mono-num font-bold text-[#DB2777]">
                  {visibleSurahGroups.juz.filter((s) => checklistMap[s.id] === 'mastered').length}/
                  {visibleSurahGroups.juz.length} Hafal
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[660px]">
                  <thead>
                    <tr className="bg-[#F8FBFF] border-b border-[#E2EEF9] text-[#475569]">
                      <th className="py-2.5 px-4 font-bold">Nama Surat</th>
                      <th className="py-2.5 px-3 font-bold text-center w-20">Status</th>
                      <th className="py-2.5 px-3 font-bold w-40">Keterangan</th>
                      <th className="py-2.5 px-4 font-bold w-64">Catatan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleSurahGroups.juz.map((s) => {
                      const lb = statusToLabel(checklistMap[s.id]);
                      return (
                        <tr key={s.id} className="border-b border-[#F1F5F9] last:border-b-0 hover:bg-[#F8FBFF]">
                          <td className="py-2.5 px-4">
                            <span className="font-bold text-[#142442]">Surat {s.name}</span>
                            <span className="text-[11px] text-[#0284C7] font-semibold ml-2">
                              {s.arabicName} · {s.ayatCount} ayat
                            </span>
                          </td>
                          <td className="py-2.5 px-3">{renderStatusCheckbox('surah', s.id, lb)}</td>
                          <td className="py-2.5 px-3">{renderChecklistSelect('surah', s.id, lb)}</td>
                          <td className="py-2.5 px-4">
                            <input
                              type="text"
                              value={notesMap[s.id] || ''}
                              onChange={(e) => updateNote(s.id, e.target.value)}
                              placeholder="Tulis catatan hafalan..."
                              className="w-full px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#334155] focus:outline-none focus:ring-2 focus:ring-[#F472B6]"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================== MODULE 4: DALIL-DALIL (22) ===================== */}
      {moduleTab === 'dalil' && (
        <div className="space-y-4">
          <div className="bg-white/85 border border-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-[#142442]">
                Materi &amp; Ceklis Dalil Pilihan ({DALIL_PILIHAN_LIST.length} Dalil)
              </h3>
              <p className="text-xs text-[#64748B]">
                Bagian 1 (12 dalil dasar) dan Bagian 2 (10 dalil akhlak mulia).
              </p>
            </div>
            <div className="inline-flex rounded-full bg-[#F1F5FF] p-1 border border-[#DCE6F5]">
              <button
                type="button"
                onClick={() => setDalilView('ceklis')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  dalilView === 'ceklis' ? 'bg-white text-[#DB2777] shadow-2xs' : 'text-[#64748B]'
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" />
                <span>Ceklis Judul</span>
              </button>
              <button
                type="button"
                onClick={() => setDalilView('kartu')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  dalilView === 'kartu' ? 'bg-white text-[#0284C7] shadow-2xs' : 'text-[#64748B]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Kartu Lengkap</span>
              </button>
            </div>
          </div>

          {dalilView === 'ceklis' ? (
            <div className="space-y-5">
              {([1, 2] as const).map((part) => {
                const items = DALIL_PILIHAN_LIST.filter((d) => d.part === part);
                return (
                  <div
                    key={part}
                    className="bg-white/95 border border-white rounded-[26px] overflow-hidden shadow-sm"
                  >
                    <div
                      className={`px-5 py-3.5 bg-gradient-to-r flex items-center justify-between ${
                        part === 1 ? 'from-[#E0F2FE] to-[#BAE6FD]' : 'from-[#FCE7F3] to-[#FBCFE8]'
                      }`}
                    >
                      <h4 className="text-sm font-bold text-[#142442]">
                        Dalil Part {part}: {part === 1 ? 'Pondasi Iman & Amal' : 'Akhlak Mulia & Adab'}
                      </h4>
                      <span className="text-xs font-mono-num font-bold text-[#142442]">
                        {items.filter((i) => checklistMap[i.id] === 'mastered').length}/{items.length} Hafal
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs min-w-[660px]">
                        <thead>
                          <tr className="bg-[#F8FBFF] border-b border-[#E2EEF9] text-[#475569]">
                            <th className="py-2.5 px-4 font-bold">Judul Dalil &amp; Inti Pesan</th>
                            <th className="py-2.5 px-3 font-bold text-center w-20">Status</th>
                            <th className="py-2.5 px-3 font-bold w-40">Keterangan</th>
                            <th className="py-2.5 px-4 font-bold w-64">Catatan</th>
                          </tr>
                        </thead>
                        <tbody>
                          {items.map((d) => {
                            const lb = statusToLabel(checklistMap[d.id]);
                            return (
                              <tr key={d.id} className="border-b border-[#F1F5F9] last:border-b-0 hover:bg-[#F8FBFF]">
                                <td className="py-2.5 px-4">
                                  <span className="font-bold text-[#142442]">{d.title}:</span>{' '}
                                  <span className="text-[#475569]">{d.subtitle}</span>
                                </td>
                                <td className="py-2.5 px-3">{renderStatusCheckbox('dalil', d.id, lb)}</td>
                                <td className="py-2.5 px-3">{renderChecklistSelect('dalil', d.id, lb)}</td>
                                <td className="py-2.5 px-4">
                                  <input
                                    type="text"
                                    value={notesMap[d.id] || ''}
                                    onChange={(e) => updateNote(d.id, e.target.value)}
                                    placeholder="Catatan hafalan / artinya..."
                                    className="w-full px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#334155] focus:outline-none focus:ring-2 focus:ring-[#7DD3FC]"
                                  />
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {DALIL_PILIHAN_LIST.map((dalil) => {
                const lb = statusToLabel(checklistMap[dalil.id]);
                return (
                  <div
                    key={dalil.id}
                    className="bg-white/95 border border-white rounded-[24px] p-5 shadow-sm flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1]">
                            Part {dalil.part} · {dalil.source}
                          </span>
                          <h3 className="text-base font-bold text-[#142442] mt-1">{dalil.title}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakIndonesian(`${dalil.title}. Artinya: ${dalil.translation}`)
                          }
                          className="p-2 rounded-full bg-[#FCE7F3] text-[#DB2777] hover:bg-[#FBCFE8] shrink-0 cursor-pointer"
                          aria-label="Dengarkan dalil"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p
                        dir="rtl"
                        className="text-xl leading-loose text-[#0C4A6E] font-semibold bg-[#F8FBFF] border border-[#E0F2FE] rounded-2xl p-4 my-2.5 text-right"
                      >
                        {dalil.arabic}
                      </p>
                      <p className="text-xs font-bold text-[#DB2777] italic mb-1">{dalil.latin}</p>
                      <p className="text-xs text-[#142442] font-medium mb-2">“{dalil.translation}”</p>
                      <p className="text-[11px] text-[#475569] bg-[#F8FAFC] rounded-xl p-2.5 border border-[#E2E8F0]">
                        <strong className="text-[#0284C7]">Hikmah Anak Hebat:</strong> {dalil.childLesson}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-[#E2EEF9]">
                      {renderChecklistSelect('dalil', dalil.id, lb)}
                      <input
                        type="text"
                        value={notesMap[dalil.id] || ''}
                        onChange={(e) => updateNote(dalil.id, e.target.value)}
                        placeholder="Catatan..."
                        className="flex-1 min-w-0 px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ===================== MODULE 5 & 6: KUIS & LEARNING PLAN Q&A ===================== */}
      {(moduleTab === 'kuis_agama' || moduleTab === 'kuis_umum') && (
        <div className="space-y-4">
          {/* Topic Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LEARNING_PLAN_TOPICS.filter((t) => t.group === activeQaGroup).map((t) => {
              const count = LEARNING_PLAN_QA_LIST.filter((q) => q.topic === t.id).length;
              const done = LEARNING_PLAN_QA_LIST.filter(
                (q) => q.topic === t.id && qaState.done[q.id]
              ).length;
              const active = activeQaTopic === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    if (activeQaGroup === 'agama') setAgamaTopic(t.id);
                    else setUmumTopic(t.id);
                  }}
                  className={`rounded-[24px] p-4 text-left border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1C2F57] text-white border-[#1C2F57] shadow-md'
                      : 'bg-white/90 text-[#142442] border-white hover:border-[#F9A8D4] shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-2xl">{t.icon}</span>
                    <span
                      className={`text-[11px] font-mono-num font-bold px-2.5 py-0.5 rounded-full ${
                        active ? 'bg-white/15 text-[#7DD3FC]' : 'bg-[#FCE7F3] text-[#BE185D]'
                      }`}
                    >
                      {done}/{count} paham
                    </span>
                  </div>
                  <p className="text-sm font-bold">{t.label}</p>
                  <p className={`text-[11px] mt-0.5 leading-snug ${active ? 'text-[#DCEBFA]' : 'text-[#64748B]'}`}>
                    {t.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Mode Toggle Bar */}
          <div className="bg-white/85 border border-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-[#142442]">
              <span>Progres Topik:</span>
              <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#047857] font-mono-num">
                {qaDoneCount} / {activeQaList.length} Paham
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {qaMode === 'daftar' && (
                <button
                  type="button"
                  onClick={() => {
                    const next = !revealAll;
                    setRevealAll(next);
                    if (!next) setRevealedIds({});
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-[#F1F5FF] hover:bg-[#E0F2FE] text-[#0369A1] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {revealAll ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{revealAll ? 'Sembunyikan Semua Jawaban' : 'Tampilkan Semua Jawaban'}</span>
                </button>
              )}

              <div className="inline-flex rounded-full bg-[#F1F5FF] p-1 border border-[#DCE6F5]">
                <button
                  type="button"
                  onClick={() => setQaMode('daftar')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                    qaMode === 'daftar' ? 'bg-white text-[#1C2F57] shadow-2xs' : 'text-[#64748B]'
                  }`}
                >
                  <ListChecks className="w-3.5 h-3.5" />
                  <span>Daftar Tanya Jawab</span>
                </button>
                <button
                  type="button"
                  onClick={() => setQaMode('kuis')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                    qaMode === 'kuis' ? 'bg-white text-[#DB2777] shadow-2xs' : 'text-[#64748B]'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Mode Kuis</span>
                </button>
              </div>
            </div>
          </div>

          {qaMode === 'daftar' ? (
            <div className="space-y-3">
              {activeQaList.map((item, idx) => {
                const isShown = revealAll || Boolean(revealedIds[item.id]);
                const isDone = Boolean(qaState.done[item.id]);
                return (
                  <div
                    key={item.id}
                    className={`bg-white/95 border rounded-[22px] p-4 sm:p-5 shadow-xs space-y-3 ${
                      isDone ? 'border-[#6EE7B7]' : 'border-white'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1 flex-1 min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                          Pertanyaan #{idx + 1}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-[#142442] leading-snug">
                          {item.question}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                            isShown
                              ? 'bg-[#FCE7F3] text-[#BE185D]'
                              : 'bg-[#E0F2FE] text-[#0369A1] hover:bg-[#BAE6FD]'
                          }`}
                        >
                          {isShown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{isShown ? 'Tutup Jawaban' : 'Lihat Jawaban'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleQaDone(item.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                            isDone
                              ? 'bg-[#10B981] text-white'
                              : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#DCFCE7]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isDone ? 'Paham' : 'Ceklis'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Separated Answer Box */}
                    {isShown && (
                      <div className="rounded-2xl bg-gradient-to-r from-[#ECFDF5] to-[#E0F2FE] border border-[#A7F3D0] p-3.5 space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-[#047857]">
                          Jawaban
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-[#142442] leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    )}

                    {/* Practice + Notes + Reward */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 pt-1 text-xs">
                      <div className="lg:col-span-6 bg-[#FFFDF4] border border-[#FDE68A] rounded-xl px-3 py-2 text-[#78350F]">
                        <strong>Praktik:</strong> {item.practice}
                      </div>
                      <div className="lg:col-span-3">
                        <input
                          type="text"
                          value={qaState.notes[item.id] || ''}
                          onChange={(e) => setQaNote(item.id, e.target.value)}
                          placeholder="Catatan MomDad..."
                          className="w-full h-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs"
                        />
                      </div>
                      <div className="lg:col-span-3">
                        <input
                          type="text"
                          value={qaState.rewards[item.id] || ''}
                          onChange={(e) => setQaReward(item.id, e.target.value)}
                          placeholder="Reward (cth: ⭐ 1 Stiker)"
                          className="w-full h-full px-3 py-2 rounded-xl bg-[#FDF2F8] border border-[#FBCFE8] text-xs text-[#9D174D]"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Single-Card Interactive Quiz Mode */
            currentQuizItem && (
              <div className="max-w-2xl mx-auto bg-white/95 border border-white rounded-[28px] p-6 sm:p-8 shadow-md space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#1C2F57] text-white text-xs font-bold font-mono-num">
                    Soal {(quizIndex % activeQaList.length) + 1} / {activeQaList.length}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FCE7F3] text-[#BE185D] text-xs font-bold font-mono-num inline-flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    Bintang: {quizCorrect} / {quizAttempted}
                  </span>
                </div>

                <div className="rounded-[24px] bg-gradient-to-br from-[#E0F2FE] via-[#FCE7F3] to-[#EDE9FE] p-6 text-center space-y-3 border border-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                    Tebak Pertanyaan
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#142442] leading-snug">
                    {currentQuizItem.question}
                  </h3>
                  <button
                    type="button"
                    onClick={() => speakIndonesian(currentQuizItem.question)}
                    className="px-4 py-2 rounded-full bg-white text-xs font-bold text-[#0284C7] inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Bacakan Soal</span>
                  </button>
                </div>

                {!quizShowAnswer ? (
                  <button
                    type="button"
                    onClick={() => setQuizShowAnswer(true)}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] text-white text-sm font-bold cursor-pointer shadow-md"
                  >
                    Lihat Jawaban &amp; Praktik
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] p-4 space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-[#047857]">
                        Jawaban Benar
                      </p>
                      <p className="text-base font-bold text-[#142442]">{currentQuizItem.answer}</p>
                      <p className="text-xs text-[#334155] pt-1">
                        <strong>Ide Praktik:</strong> {currentQuizItem.practice}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setQuizAttempted((a) => a + 1);
                          setQuizShowAnswer(false);
                          setQuizIndex((i) => i + 1);
                        }}
                        className="py-3 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C] text-xs font-bold cursor-pointer"
                      >
                        Belajar Lagi
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setQuizCorrect((c) => c + 1);
                          setQuizAttempted((a) => a + 1);
                          if (!qaState.done[currentQuizItem.id]) toggleQaDone(currentQuizItem.id);
                          setQuizShowAnswer(false);
                          setQuizIndex((i) => i + 1);
                        }}
                        className="py-3 rounded-2xl bg-[#10B981] text-white text-xs font-bold cursor-pointer shadow-xs"
                      >
                        Anak Bisa! (+1 ⭐)
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizShowAnswer(false);
                      setQuizIndex(Math.floor(Math.random() * activeQaList.length));
                    }}
                    className="text-xs font-bold text-[#0284C7] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Acak Soal</span>
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      )}

      {/* ===================== MODULE 7: MATERI RINGKAS ===================== */}
      {moduleTab === 'ringkas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {KNOWLEDGE_TOPICS.map((topic) => (
            <div
              key={topic.id}
              className="bg-white/95 border border-white rounded-[24px] p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-2 text-[#0284C7]">
                  {topic.category === 'agama' ? (
                    <BookOpenCheck className="w-5 h-5" />
                  ) : (
                    <Compass className="w-5 h-5" />
                  )}
                  <h3 className="text-base font-bold text-[#142442]">{topic.title}</h3>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed mb-3">{topic.summary}</p>
                <ul className="space-y-1.5">
                  {topic.keyFacts.map((fact, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-[#334155] bg-[#F8FBFF] border border-[#E0F2FE] rounded-xl p-2 flex items-start gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#EC4899] shrink-0 mt-0.5" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#FEF9C3]/70 border border-[#FDE68A] rounded-xl p-3 text-xs text-[#78350F]">
                <div className="flex items-center gap-1.5 font-bold mb-1">
                  <HeartHandshake className="w-4 h-4 text-[#D97706]" />
                  <span>Ide Main Bersama MomDad</span>
                </div>
                <p className="leading-relaxed">{topic.activityIdea}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===================== MODULE 8: TIPS MOMDADPINTAR ===================== */}
      {moduleTab === 'tips' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MOMDAD_ISLAMIC_TIPS.map((sec) => {
            const bgMap = {
              sky: 'from-[#E0F2FE] via-[#F0F9FF] to-white border-[#BAE6FD]',
              pink: 'from-[#FCE7F3] via-[#FFF1F7] to-white border-[#FBCFE8]',
              lavender: 'from-[#EDE9FE] via-[#F5F3FF] to-white border-[#DDD6FE]',
              butter: 'from-[#FEF3C7] via-[#FFFBEB] to-white border-[#FDE68A]',
            };
            return (
              <div
                key={sec.id}
                className={`bg-gradient-to-br ${bgMap[sec.tone]} border rounded-[26px] p-6 shadow-sm space-y-4 flex flex-col justify-between`}
              >
                <div className="space-y-3">
                  <div>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/80 text-[11px] font-bold text-[#1C2F57] mb-2">
                      <BookOpen className="w-3.5 h-3.5 text-[#DB2777]" />
                      {sec.badge}
                    </span>
                    <h3 className="text-lg font-bold text-[#142442]">{sec.title}</h3>
                    <p className="text-xs text-[#475569] mt-0.5">{sec.subtitle}</p>
                  </div>

                  <div className="space-y-2.5">
                    {sec.tips.map((tip) => (
                      <div
                        key={tip.heading}
                        className="rounded-2xl bg-white/85 border border-white p-3.5 space-y-1 shadow-2xs"
                      >
                        <p className="text-xs font-bold text-[#142442]">{tip.heading}</p>
                        <p className="text-xs text-[#475569] leading-relaxed">{tip.body}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {sec.closing && (
                  <p className="text-xs font-semibold italic text-[#1C2F57] pt-3 border-t border-white/80">
                    “{sec.closing}”
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

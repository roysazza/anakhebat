import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Copy,
  Lightbulb,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
  X,
} from 'lucide-react';
import { SDIDTK_STAGES, SDIDTK_TOTAL_ITEMS } from '../data/sdidtkChecklistData';
import type { ChecklistStatus } from '../types';

interface SdidtkChecklistPanelProps {
  checklistMap: Record<string, ChecklistStatus>;
  onToggleChecklist: (
    category: 'deteksi',
    ageGroup: string,
    itemKey: string,
    status: ChecklistStatus | null
  ) => void;
  activeChildId?: string;
  activeChildName?: string;
}

const NOTES_STORAGE_KEY = 'momdadpintar_sdidtk_notes_v1';

type NotesByChild = Record<string, Record<string, string>>;

function loadNotesMap(): NotesByChild {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? (parsed as NotesByChild) : {};
  } catch {
    return {};
  }
}

export const SdidtkChecklistPanel: React.FC<SdidtkChecklistPanelProps> = ({
  checklistMap,
  onToggleChecklist,
  activeChildId = 'default',
  activeChildName,
}) => {
  const [selectedStageId, setSelectedStageId] = useState<string>(SDIDTK_STAGES[0].id);
  const [showConsultModal, setShowConsultModal] = useState(false);
  const [notesMap, setNotesMap] = useState<NotesByChild>(() =>
    typeof window !== 'undefined' ? loadNotesMap() : {}
  );
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesMap));
    } catch {
      // Ignore quota errors on restricted storage environments.
    }
  }, [notesMap]);

  const currentStageIndex = useMemo(
    () => Math.max(0, SDIDTK_STAGES.findIndex((s) => s.id === selectedStageId)),
    [selectedStageId]
  );

  const stage = SDIDTK_STAGES[currentStageIndex];

  const stageStats = useMemo(() => {
    const achieved = stage.items.filter((item) => checklistMap[item.id] === 'done').length;
    const total = stage.items.length;
    const pct = total > 0 ? Math.round((achieved / total) * 100) : 0;
    return { achieved, total, pct };
  }, [stage, checklistMap]);

  const overallStats = useMemo(() => {
    const achieved = SDIDTK_STAGES.reduce(
      (sum, s) => sum + s.items.filter((item) => checklistMap[item.id] === 'done').length,
      0
    );
    const pct = SDIDTK_TOTAL_ITEMS > 0 ? Math.round((achieved / SDIDTK_TOTAL_ITEMS) * 100) : 0;
    return { achieved, total: SDIDTK_TOTAL_ITEMS, pct };
  }, [checklistMap]);

  const stageNote = notesMap[activeChildId]?.[stage.id] ?? '';

  const handleNoteChange = (value: string) => {
    setNotesMap((prev) => ({
      ...prev,
      [activeChildId]: {
        ...(prev[activeChildId] || {}),
        [stage.id]: value,
      },
    }));
  };

  const handleToggleItem = (itemId: string) => {
    const isChecked = checklistMap[itemId] === 'done';
    onToggleChecklist('deteksi', stage.id, itemId, isChecked ? null : 'done');
  };

  const handleCheckAllStage = () => {
    stage.items.forEach((item) => {
      if (checklistMap[item.id] !== 'done') {
        onToggleChecklist('deteksi', stage.id, item.id, 'done');
      }
    });
  };

  const handleResetStage = () => {
    stage.items.forEach((item) => {
      if (checklistMap[item.id] === 'done') {
        onToggleChecklist('deteksi', stage.id, item.id, null);
      }
    });
  };

  const handleCopySummary = async () => {
    const pendingItems = stage.items.filter((item) => checklistMap[item.id] !== 'done');
    const lines = [
      `Ringkasan Ceklis SDIDTK / KIA${activeChildName ? ` — ${activeChildName}` : ''}`,
      `Tahap: ${stage.ageLabel} (${stage.kiaPage})`,
      `Tercapai: ${stageStats.achieved}/${stageStats.total} penanda (${stageStats.pct}%)`,
      '',
      pendingItems.length > 0
        ? `Belum tercapai (${pendingItems.length}):\n${pendingItems.map((i) => `- ${i.text}`).join('\n')}`
        : 'Semua penanda pada tahap ini sudah tercapai.',
      ...(stageNote.trim() ? ['', `Catatan Pengamatan:\n${stageNote.trim()}`] : []),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  const pendingItems = stage.items.filter((item) => checklistMap[item.id] !== 'done');

  return (
    <div className="space-y-5">
      {/* Overall Progress & 10-Stage Quick Navigator */}
      <div className="bg-white border border-[#FBCFE8] rounded-[24px] p-5 sm:p-6 shadow-[0_12px_32px_-16px_rgba(219,39,119,0.16)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#DB2777] to-[#38BDF8] text-white flex items-center justify-center shrink-0 shadow-sm">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#DB2777]">
                Buku KIA · 10 Tahap Usia (29 Hari – 6 Tahun)
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-[#1C2F57]">
                Ringkasan Progres SDIDTK / KIA
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gradient-to-r from-[#FCE7F3] via-[#FFF1F7] to-[#E0F2FE] border border-[#FBCFE8] rounded-2xl px-4 py-2.5 shrink-0">
            <div className="text-right">
              <p className="text-[11px] font-semibold text-[#64748B]">Total Tercapai</p>
              <p className="text-lg font-extrabold font-mono-num text-[#1C2F57]">
                {overallStats.achieved}/{overallStats.total}{' '}
                <span className="text-sm font-bold text-[#DB2777]">({overallStats.pct}%)</span>
              </p>
            </div>
          </div>
        </div>

        {/* Overall bar */}
        <div className="w-full h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#0284C7] transition-all duration-300"
            style={{ width: `${overallStats.pct}%` }}
          />
        </div>

        {/* 10 Stage Pills */}
        <div className="flex flex-wrap gap-2">
          {SDIDTK_STAGES.map((s) => {
            const done = s.items.filter((i) => checklistMap[i.id] === 'done').length;
            const total = s.items.length;
            const isSelected = s.id === stage.id;
            const isComplete = done === total;

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedStageId(s.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#1C2F57] border-[#1C2F57] text-white shadow-sm'
                    : isComplete
                      ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] hover:bg-[#D1FAE5]'
                      : done > 0
                        ? 'bg-[#FCE7F3] border-[#F9A8D4] text-[#9D174D] hover:bg-[#FBCFE8]'
                        : 'bg-[#F8FBFF] border-[#DCEBFA] text-[#475569] hover:bg-[#E0F2FE]/70'
                }`}
              >
                <span>{s.shortLabel}</span>
                <span
                  className={`font-mono-num text-[11px] px-1.5 py-0.5 rounded-md ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : isComplete
                        ? 'bg-[#10B981]/15 text-[#065F46]'
                        : 'bg-white/80 text-[#334155]'
                  }`}
                >
                  {done}/{total}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main SDIDTK / KIA Checklist Card (Faithful to Reference Layout) */}
      <div className="bg-white border border-[#FBCFE8] rounded-[26px] p-5 sm:p-7 shadow-[0_14px_34px_-18px_rgba(28,47,87,0.18)] space-y-5">
        {/* Card Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1C2F57]">
              Penanda Perkembangan Anak (SDIDTK / KIA)
            </h2>
            <p className="text-sm text-[#64748B] mt-1">
              <span className="font-semibold text-[#DB2777]">{stage.kiaPage}</span> · Jika belum
              bisa di batas usia, segera ke Puskesmas.
            </p>
          </div>

          {/* Age Bracket Selector Dropdown + Prev/Next */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Tahap sebelumnya"
              disabled={currentStageIndex === 0}
              onClick={() => setSelectedStageId(SDIDTK_STAGES[currentStageIndex - 1].id)}
              className="w-10 h-10 rounded-xl border border-[#CBD5E1] bg-white text-[#1C2F57] hover:bg-[#F0F9FF] hover:border-[#0284C7] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <select
              aria-label="Pilih rentang usia SDIDTK"
              value={selectedStageId}
              onChange={(e) => setSelectedStageId(e.target.value)}
              className="h-11 px-4 pr-9 rounded-xl border-2 border-[#1C2F57] bg-white text-sm font-bold text-[#1C2F57] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/60 cursor-pointer"
            >
              {SDIDTK_STAGES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.ageLabel}
                </option>
              ))}
            </select>

            <button
              type="button"
              aria-label="Tahap berikutnya"
              disabled={currentStageIndex === SDIDTK_STAGES.length - 1}
              onClick={() => setSelectedStageId(SDIDTK_STAGES[currentStageIndex + 1].id)}
              className="w-10 h-10 rounded-xl border border-[#CBD5E1] bg-white text-[#1C2F57] hover:bg-[#F0F9FF] hover:border-[#0284C7] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2-Column Checkbox Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {stage.items.map((item) => {
            const checked = checklistMap[item.id] === 'done';
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => handleToggleItem(item.id)}
                className={`text-left flex items-start gap-3.5 px-4 py-4 rounded-2xl border transition-all cursor-pointer group ${
                  checked
                    ? 'bg-gradient-to-r from-[#ECFDF5] to-[#F0FDFA] border-[#6EE7B7] shadow-[0_4px_14px_-8px_rgba(5,150,105,0.3)]'
                    : 'bg-[#FFFFFF] border-[#E2E8F0] hover:border-[#7DD3FC] hover:bg-[#F8FCFF]'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    checked
                      ? 'bg-[#059669] border-[#059669] text-white'
                      : 'bg-white border-[#94A3B8] text-transparent group-hover:border-[#0284C7]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span
                  className={`text-[15px] leading-snug ${
                    checked ? 'text-[#065F46] font-semibold' : 'text-[#1E293B] font-medium'
                  }`}
                >
                  {item.text}
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage Progress Bar & Quick Actions */}
        <div className="pt-2 space-y-3">
          <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                stageStats.pct === 100
                  ? 'bg-[#059669]'
                  : 'bg-gradient-to-r from-[#DB2777] to-[#0284C7]'
              }`}
              style={{ width: `${stageStats.pct}%` }}
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-[#475569]">
                Tercapai:{' '}
                <strong className="font-mono-num text-[#1C2F57]">
                  {stageStats.achieved}/{stageStats.total}
                </strong>{' '}
                penanda
                {stageStats.pct === 100 && (
                  <span className="ml-2 inline-flex items-center gap-1 text-xs font-bold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 rounded-full">
                    <Check className="w-3 h-3" /> Lengkap
                  </span>
                )}
              </p>

              <div className="flex items-center gap-1.5">
                {stageStats.achieved < stageStats.total && (
                  <button
                    type="button"
                    onClick={handleCheckAllStage}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#E0F2FE] text-[#0369A1] hover:bg-[#BAE6FD] transition-colors cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Tandai Semua
                  </button>
                )}
                {stageStats.achieved > 0 && (
                  <button
                    type="button"
                    onClick={handleResetStage}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Tahap Ini
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowConsultModal(true)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#BE123C] hover:text-[#9F1239] hover:underline transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Stethoscope className="w-4 h-4" />
              Konsultasi Tumbuh Kembang
            </button>
          </div>
        </div>
      </div>

      {/* Home Stimulation Tips & Observation Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-gradient-to-br from-[#E0F2FE]/80 via-white to-[#F0F9FF] border border-[#BAE6FD] rounded-[24px] p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
              <Lightbulb className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1C2F57]">Ide Stimulasi di Rumah</h3>
              <p className="text-xs text-[#0369A1] font-medium">{stage.ageLabel}</p>
            </div>
          </div>

          <ul className="space-y-2.5 pt-1">
            {stage.stimulationTips.map((tip, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#334155] leading-relaxed bg-white/85 border border-[#DCEBFA] rounded-xl p-3"
              >
                <span className="w-5 h-5 rounded-full bg-[#BAE6FD] text-[#0C4A6E] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-br from-[#FCE7F3]/75 via-white to-[#FFF5FA] border border-[#FBCFE8] rounded-[24px] p-5 sm:p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#1C2F57]">Catatan Pengamatan MomDad</h3>
              <p className="text-xs text-[#9D174D] font-medium">
                Tersimpan otomatis{activeChildName ? ` untuk ${activeChildName}` : ' di perangkat ini'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-[#F9A8D4] text-[#9D174D] hover:bg-[#FCE7F3] transition-colors cursor-pointer shrink-0"
            >
              {copiedSummary ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedSummary ? 'Tersalin' : 'Salin Ringkasan'}
            </button>
          </div>

          <textarea
            value={stageNote}
            onChange={(e) => handleNoteChange(e.target.value)}
            placeholder={`Contoh: Tanggal pengamatan, kemampuan yang baru dikuasai, atau pertanyaan untuk bidan/dokter pada tahap ${stage.ageLabel}...`}
            rows={5}
            className="w-full flex-1 rounded-2xl border border-[#FBCFE8] bg-white p-3.5 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F472B6]/50 resize-none"
          />
        </div>
      </div>

      {/* Consultation Guidance Modal */}
      {showConsultModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1C2F57]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowConsultModal(false)}
        >
          <div
            className="bg-white border border-[#FECDD3] rounded-[28px] max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#FFE4E6] text-[#BE123C] flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#1C2F57]">
                    Konsultasi Tumbuh Kembang
                  </h3>
                  <p className="text-xs font-semibold text-[#BE123C] mt-0.5">
                    {stage.ageLabel} · Rujukan Buku KIA {stage.kiaPage}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Tutup panduan konsultasi"
                onClick={() => setShowConsultModal(false)}
                className="w-9 h-9 rounded-xl bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-2xl p-4 text-sm text-[#881337] leading-relaxed flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#BE123C]" />
              <p>{stage.consultReminder}</p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Penanda Belum Tercapai ({pendingItems.length}/{stage.items.length})
              </p>
              {pendingItems.length === 0 ? (
                <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4 text-sm font-medium text-[#065F46]">
                  Seluruh penanda pada tahap {stage.ageLabel} sudah tercapai. Tetap lanjutkan
                  stimulasi dan pemantauan rutin di Posyandu atau Puskesmas.
                </div>
              ) : (
                <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {pendingItems.map((item) => (
                    <li
                      key={item.id}
                      className="text-sm text-[#334155] bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3.5 py-2.5 flex items-start gap-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#F43F5E] shrink-0 mt-2" />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl p-4 text-xs text-[#0C4A6E] leading-relaxed">
              <strong>Langkah yang disarankan:</strong> Bawa Buku KIA saat kunjungan ke Posyandu,
              Puskesmas, bidan, atau dokter spesialis anak. Catat tanggal saat anak mulai mencoba
              kemampuan baru agar pemeriksaan SDIDTK lebih akurat.
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopySummary}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[#E0F2FE] text-[#0369A1] hover:bg-[#BAE6FD] transition-colors cursor-pointer"
              >
                {copiedSummary ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedSummary ? 'Ringkasan Tersalin!' : 'Salin untuk Bidan/Dokter'}
              </button>
              <button
                type="button"
                onClick={() => setShowConsultModal(false)}
                className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[#1C2F57] text-white hover:bg-[#152442] transition-colors cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { STIMULATION_STAGES, type StimulationStageData } from '../data/stimulationData';
import type { ChecklistStatus } from '../types';

interface StimulationSectionProps {
  checklistMap: Record<string, ChecklistStatus>;
  completedPlayIds: string[];
  onToggleObservation: (
    category: 'stimulasi',
    ageGroup: string,
    itemKey: string,
    status: ChecklistStatus | null
  ) => void;
  onTogglePlaySlot: (slotId: string) => void;
}

export const StimulationSection: React.FC<StimulationSectionProps> = ({
  checklistMap,
  completedPlayIds,
  onToggleObservation,
  onTogglePlaySlot,
}) => {
  const [selectedStageId, setSelectedStageId] = useState<StimulationStageData['id']>('0-6m');
  const [subTab, setSubTab] = useState<'panduan' | 'observasi' | 'jadwal'>('panduan');

  const stage = useMemo(
    () => STIMULATION_STAGES.find((s) => s.id === selectedStageId) ?? STIMULATION_STAGES[0],
    [selectedStageId]
  );

  // Calculate observation summary
  const observationEval = useMemo(() => {
    if (stage.observationScaleMode === 'binary') {
      const doneCount = stage.observations.filter((o) => checklistMap[o.id] === 'done').length;
      let statusLabel = stage.observationGuidance.delayed;
      let tone: 'good' | 'warn' | 'alert' = 'alert';
      if (doneCount >= 16) {
        statusLabel = stage.observationGuidance.satisfactory;
        tone = 'good';
      } else if (doneCount >= 11) {
        statusLabel = stage.observationGuidance.slightlyDelayed;
        tone = 'warn';
      }
      return {
        primaryCount: doneCount,
        total: stage.observationTotal,
        statusLabel,
        tone,
      };
    } else {
      const aCount = stage.observations.filter((o) => checklistMap[o.id] === 'A').length;
      let statusLabel = stage.observationGuidance.delayed;
      let tone: 'good' | 'warn' | 'alert' = 'alert';
      if (aCount >= 30) {
        statusLabel = stage.observationGuidance.satisfactory;
        tone = 'good';
      } else if (aCount >= 20) {
        statusLabel = stage.observationGuidance.slightlyDelayed;
        tone = 'warn';
      }
      return {
        primaryCount: aCount,
        total: stage.observationTotal,
        statusLabel,
        tone,
      };
    }
  }, [stage, checklistMap]);

  return (
    <div className="space-y-6">
      {/* Header & Stage Selector */}
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#0284C7] mb-1">
              Kurikulum MomDadPintar · Stimulasi Usia Dini
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14283C]">
              Panduan Stimulasi Anak 0–5 Tahun
            </h2>
          </div>

          {/* Sub-tabs */}
          <div className="flex items-center gap-1 p-1 bg-[#F0F7FF] border border-[#D5E9FB] rounded-2xl self-start">
            <button
              type="button"
              onClick={() => setSubTab('panduan')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'panduan'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0C4A6E]'
              }`}
            >
              Parameter &amp; Tips
            </button>
            <button
              type="button"
              onClick={() => setSubTab('observasi')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'observasi'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0C4A6E]'
              }`}
            >
              Observasi Mingguan
            </button>
            <button
              type="button"
              onClick={() => setSubTab('jadwal')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'jadwal'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0C4A6E]'
              }`}
            >
              Jadwal Main Harian
            </button>
          </div>
        </div>

        {/* Age Stage Buttons */}
        <div className="flex flex-wrap gap-2">
          {STIMULATION_STAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedStageId(item.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedStageId === item.id
                  ? 'bg-[#0284C7] border-[#0284C7] text-white shadow-xs'
                  : 'bg-[#F8FBFF] border-[#DCEBFA] text-[#475569] hover:bg-[#E0F2FE]/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-[#78350F] leading-relaxed bg-gradient-to-r from-[#FEF9C3] to-[#FFFBEB] border border-[#FDE047] rounded-2xl p-4 font-medium">
          {stage.summary}
        </p>
      </div>

      {/* Sub-tab 1: Parameter & Tips */}
      {subTab === 'panduan' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stage.domains.map((dom) => (
              <div
                key={dom.title}
                className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 shadow-[0_10px_28px_-16px_rgba(2,132,199,0.16)]"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shadow-2xs">
                    <Sparkles className="w-4 h-4 text-[#FEF08A]" />
                  </div>
                  <h3 className="text-base font-bold text-[#14283C]">{dom.title}</h3>
                </div>
                <ul className="space-y-3">
                  {dom.points.map((pt, i) => (
                    <li key={i} className="text-sm text-[#475569] leading-relaxed flex gap-2.5">
                      <span className="text-[#0284C7] font-bold shrink-0">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Normal signs & Tips */}
            <div className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 shadow-[0_10px_28px_-16px_rgba(2,132,199,0.16)] space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                  <h3 className="text-base font-bold text-[#14283C]">
                    Tanda Perkembangan Normal
                  </h3>
                </div>
                <ul className="space-y-2">
                  {stage.normalSigns.map((sign, idx) => (
                    <li key={idx} className="text-sm text-[#334155] flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2EEF9]">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-[#D97706]" />
                  <h3 className="text-base font-bold text-[#14283C]">
                    Tips Praktis Merangsang Si Kecil
                  </h3>
                </div>
                <ul className="space-y-2">
                  {stage.parentTips.map((tip, idx) => (
                    <li key={idx} className="text-sm text-[#475569] flex items-start gap-2.5">
                      <span className="text-xs font-mono-num font-bold text-[#D97706] mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Red Flags */}
            <div className="bg-gradient-to-br from-[#FEF9C3]/85 to-[#FFFBEB] border border-[#FDE047] rounded-[24px] p-6 shadow-[0_10px_28px_-16px_rgba(217,119,6,0.14)]">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5 text-[#B45309]" />
                <h3 className="text-base font-bold text-[#78350F]">
                  Hal yang Perlu Diwaspadai (Segera Konsultasi Dokter Anak)
                </h3>
              </div>
              <p className="text-xs text-[#92400E] mb-4">
                Setiap anak memiliki kecepatan tumbuh kembang unik, namun segera konsultasikan bila terlihat tanda berikut:
              </p>
              <ul className="space-y-2.5">
                {stage.redFlags.map((flag, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-[#78350F] bg-white/80 border border-[#FCD34D]/60 rounded-xl p-3 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 2: Weekly Observation Planner */}
      {subTab === 'observasi' && (
        <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E2EEF9]">
            <div>
              <div className="flex items-center gap-2 text-[#0284C7] mb-1">
                <ClipboardCheck className="w-5 h-5" />
                <h3 className="text-lg font-bold text-[#14283C]">
                  Weekly Observation Planner · {stage.label}
                </h3>
              </div>
              <p className="text-xs text-[#64748B]">
                {stage.observationScaleMode === 'abc'
                  ? 'Skala Usia 4–5 Tahun: A = Sering, B = Jarang, C = Hampir Tidak Pernah.'
                  : 'Centang setiap kemampuan yang sudah berhasil dilakukan oleh si kecil.'}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-[#64748B]">Skor Pencapaian</p>
                <p className="text-xl font-bold font-mono-num text-[#172A3A]">
                  {observationEval.primaryCount} / {observationEval.total}
                </p>
              </div>
              <div
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  observationEval.tone === 'good'
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                    : observationEval.tone === 'warn'
                    ? 'bg-[#FEF9C3] border-[#FDE68A] text-[#92400E]'
                    : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                }`}
              >
                {observationEval.statusLabel}
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#F1F5F9]">
            {stage.observations.map((obs) => {
              const current = checklistMap[obs.id];
              return (
                <div
                  key={obs.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8FBFF] px-2 rounded-xl transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-mono-num font-bold text-[#64748B] w-7 pt-0.5 shrink-0">
                      {String(obs.no).padStart(2, '0')}
                    </span>
                    <span className="text-sm text-[#172A3A] font-medium">{obs.text}</span>
                  </div>

                  {stage.observationScaleMode === 'binary' ? (
                    <button
                      type="button"
                      onClick={() =>
                        onToggleObservation(
                          'stimulasi',
                          stage.id,
                          obs.id,
                          current === 'done' ? null : 'done'
                        )
                      }
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                        current === 'done'
                          ? 'bg-[#ECFDF5] border-[#10B981] text-[#047857]'
                          : 'bg-white border-[#CBD5E1] text-[#475569] hover:border-[#0284C7]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{current === 'done' ? 'Sudah Bisa' : 'Tandai Bisa'}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 shrink-0">
                      {(['A', 'B', 'C'] as const).map((grade) => {
                        const active = current === grade;
                        const labelMap = {
                          A: 'A · Sering',
                          B: 'B · Jarang',
                          C: 'C · Hampir Tdk',
                        };
                        return (
                          <button
                            key={grade}
                            type="button"
                            onClick={() =>
                              onToggleObservation(
                                'stimulasi',
                                stage.id,
                                obs.id,
                                active ? null : grade
                              )
                            }
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                              active
                                ? grade === 'A'
                                  ? 'bg-[#ECFDF5] border-[#10B981] text-[#047857]'
                                  : grade === 'B'
                                  ? 'bg-[#FEF9C3] border-[#F59E0B] text-[#92400E]'
                                  : 'bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]'
                                : 'bg-white border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC]'
                            }`}
                          >
                            {labelMap[grade]}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-tab 3: Jadwal Main Harian */}
      {subTab === 'jadwal' && (
        <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E2EEF9]">
            <div>
              <div className="flex items-center gap-2 text-[#0284C7] mb-1">
                <CalendarDays className="w-5 h-5" />
                <h3 className="text-lg font-bold text-[#14283C]">
                  Jadwal Main Harian · {stage.label}
                </h3>
              </div>
              <p className="text-xs text-[#64748B]">
                Klik kartu jadwal untuk menandai aktivitas bermain yang telah dilakukan hari ini.
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#64748B]">Selesai Hari Ini</p>
              <p className="text-lg font-bold font-mono-num text-[#0284C7]">
                {stage.schedule.filter((s) => completedPlayIds.includes(s.id)).length} / {stage.schedule.length}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {stage.schedule.map((slot) => {
              const done = completedPlayIds.includes(slot.id);
              return (
                <div
                  key={slot.id}
                  onClick={() => onTogglePlaySlot(slot.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onTogglePlaySlot(slot.id);
                    }
                  }}
                  className={`p-5 rounded-2xl border transition-colors cursor-pointer ${
                    done
                      ? 'bg-[#ECFDF5]/60 border-[#6EE7B7]'
                      : 'bg-[#F8FBFF] border-[#DCEBFA] hover:border-[#7DD3FC]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-sm font-bold text-[#0C4A6E]">{slot.dayOrTime}</span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-lg ${
                        done
                          ? 'bg-[#D1FAE5] text-[#065F46]'
                          : 'bg-white border border-[#CBD5E1] text-[#475569]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      {done ? 'Sudah Dilakukan' : 'Tandai Selesai'}
                    </span>
                  </div>

                  {stage.scheduleType === 'weekly' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                      <div className="bg-white rounded-xl p-3 border border-[#E2E8F0]">
                        <p className="font-bold text-[#D97706] mb-1">Pagi</p>
                        <p className="text-[#475569] leading-relaxed">{slot.pagi}</p>
                      </div>
                      <div className="bg-white rounded-xl p-3 border border-[#E2E8F0]">
                        <p className="font-bold text-[#0284C7] mb-1">Siang</p>
                        <p className="text-[#475569] leading-relaxed">{slot.siang}</p>
                      </div>
                      <div className="bg-white rounded-xl p-3 border border-[#E2E8F0]">
                        <p className="font-bold text-[#059669] mb-1">Sore</p>
                        <p className="text-[#475569] leading-relaxed">{slot.sore}</p>
                      </div>
                      <div className="bg-white rounded-xl p-3 border border-[#E2E8F0]">
                        <p className="font-bold text-[#475569] mb-1">Malam</p>
                        <p className="text-[#475569] leading-relaxed">{slot.malam}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="bg-white rounded-xl p-3.5 border border-[#E2E8F0]">
                        <p className="text-xs font-bold text-[#0284C7] mb-1">Aktivitas Bermain</p>
                        <p className="text-[#172A3A] font-medium">{slot.aktivitas}</p>
                      </div>
                      <div className="bg-white rounded-xl p-3.5 border border-[#E2E8F0]">
                        <p className="text-xs font-bold text-[#D97706] mb-1">Manfaat Stimulasi</p>
                        <p className="text-[#475569]">{slot.catatan}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

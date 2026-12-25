import React, { useMemo, useState } from 'react';
import { Check, CheckSquare, ClipboardList, Filter } from 'lucide-react';
import { MILESTONE_BRACKETS, type AgeMilestoneBracket, type AspectId } from '../data/milestoneChecklistData';
import { SDIDTK_TOTAL_ITEMS } from '../data/sdidtkChecklistData';
import { SdidtkChecklistPanel } from './SdidtkChecklistPanel';
import type { ChecklistStatus } from '../types';

interface ChecklistSectionProps {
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

const ASPECT_LABELS: Record<'all' | AspectId, string> = {
  all: 'Semua Aspek',
  moral: 'Moral & Nilai Agama',
  sosial: 'Sosial & Emosional',
  bahasa: 'Bahasa',
  kognitif: 'Kognitif',
  motorik: 'Fisik / Motorik',
  seni: 'Seni',
};

export const ChecklistSection: React.FC<ChecklistSectionProps> = ({
  checklistMap,
  onToggleChecklist,
  activeChildId,
  activeChildName,
}) => {
  const [viewMode, setViewMode] = useState<'sdidtk' | 'aspek'>('sdidtk');
  const [selectedBracketId, setSelectedBracketId] = useState<AgeMilestoneBracket['id']>('0-1y');
  const [aspectFilter, setAspectFilter] = useState<'all' | AspectId>('all');

  const bracket = useMemo(
    () => MILESTONE_BRACKETS.find((b) => b.id === selectedBracketId) ?? MILESTONE_BRACKETS[0],
    [selectedBracketId]
  );

  const stats = useMemo(() => {
    const allItems = bracket.aspects.flatMap((a) => a.items);
    const completed = allItems.filter((item) => checklistMap[item.id] === 'done').length;
    const pct = allItems.length > 0 ? Math.round((completed / allItems.length) * 100) : 0;
    return { total: allItems.length, completed, pct };
  }, [bracket, checklistMap]);

  const visibleAspects = useMemo(
    () =>
      aspectFilter === 'all'
        ? bracket.aspects
        : bracket.aspects.filter((a) => a.aspectId === aspectFilter),
    [bracket, aspectFilter]
  );

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="bg-white border border-[#DCEBFA] rounded-[22px] p-2 inline-flex flex-wrap gap-2 shadow-[0_8px_24px_-14px_rgba(28,47,87,0.14)]">
        <button
          type="button"
          onClick={() => setViewMode('sdidtk')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
            viewMode === 'sdidtk'
              ? 'bg-[#1C2F57] text-white shadow-sm'
              : 'text-[#475569] hover:bg-[#FCE7F3]/70 hover:text-[#9D174D]'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          SDIDTK / KIA ({SDIDTK_TOTAL_ITEMS} Penanda)
        </button>
        <button
          type="button"
          onClick={() => setViewMode('aspek')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
            viewMode === 'aspek'
              ? 'bg-[#1C2F57] text-white shadow-sm'
              : 'text-[#475569] hover:bg-[#E0F2FE]/80 hover:text-[#0369A1]'
          }`}
        >
          <CheckSquare className="w-4 h-4" />
          Ceklis 6 Aspek (0–6 Th)
        </button>
      </div>

      {viewMode === 'sdidtk' ? (
        <SdidtkChecklistPanel
          checklistMap={checklistMap}
          onToggleChecklist={onToggleChecklist}
          activeChildId={activeChildId}
          activeChildName={activeChildName}
        />
      ) : (
        <>
      {/* Header & Progress Overview */}
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#0284C7] mb-1">
              Deteksi Dini 6 Aspek Perkembangan
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14283C]">
              Checklist Tumbuh Kembang Anak 0–6 Tahun
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              {bracket.subtitle}
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#FEF9C3] to-[#FFFBEB] border border-[#FDE047] rounded-2xl px-5 py-3.5 flex items-center gap-4 shrink-0 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F59E0B] text-white flex items-center justify-center">
              <CheckSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#92400E]">Pencapaian Tahap Ini</p>
              <p className="text-xl font-bold font-mono-num text-[#78350F]">
                {stats.completed} / {stats.total} ({stats.pct}%)
              </p>
            </div>
          </div>
        </div>

        {/* Age Bracket Tabs */}
        <div className="flex flex-wrap gap-2">
          {MILESTONE_BRACKETS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedBracketId(b.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedBracketId === b.id
                  ? 'bg-[#0284C7] border-[#0284C7] text-white shadow-xs'
                  : 'bg-[#F8FBFF] border-[#DCEBFA] text-[#475569] hover:bg-[#E0F2FE]/60'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#E2E8F0] h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-[#0284C7] h-full transition-all duration-300"
            style={{ width: `${stats.pct}%` }}
          />
        </div>

        {/* Aspect Filter Bar */}
        <div className="flex items-center gap-2 flex-wrap pt-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] mr-1">
            <Filter className="w-3.5 h-3.5" />
            Filter Aspek:
          </span>
          {(Object.keys(ASPECT_LABELS) as ('all' | AspectId)[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setAspectFilter(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                aspectFilter === key
                  ? 'bg-[#0284C7] text-white'
                  : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
              }`}
            >
              {ASPECT_LABELS[key]}
            </button>
          ))}
        </div>
      </div>

      {/* Checklist Aspects */}
      <div className="space-y-5">
        {visibleAspects.map((aspect) => {
          const aspectDone = aspect.items.filter((i) => checklistMap[i.id] === 'done').length;
          return (
            <div
              key={aspect.aspectId}
              className="bg-white border border-[#CFE7FB] rounded-[24px] p-6 shadow-[0_10px_28px_-16px_rgba(2,132,199,0.16)]"
            >
              <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#E2EEF9]">
                <h3 className="text-lg font-bold text-[#14283C]">{aspect.aspectName}</h3>
                <span className="text-xs font-mono-num font-bold text-[#0284C7] bg-[#F0F9FF] border border-[#BAE6FD] px-3 py-1 rounded-lg">
                  {aspectDone} / {aspect.items.length} Indikator
                </span>
              </div>

              <div className="space-y-2.5">
                {aspect.items.map((item) => {
                  const checked = checklistMap[item.id] === 'done';
                  return (
                    <label
                      key={item.id}
                      className={`flex items-start gap-3.5 p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#ECFDF5]/60 border-[#A7F3D0]'
                          : 'bg-[#F8FBFF] border-[#E2E8F0] hover:border-[#7DD3FC]'
                      }`}
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() =>
                          onToggleChecklist(
                            'deteksi',
                            bracket.id,
                            item.id,
                            checked ? null : 'done'
                          )
                        }
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#059669] border-[#059669] text-white'
                            : 'bg-white border-[#CBD5E1] text-transparent hover:border-[#0284C7]'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <div
                        className="flex-1"
                        onClick={() =>
                          onToggleChecklist(
                            'deteksi',
                            bracket.id,
                            item.id,
                            checked ? null : 'done'
                          )
                        }
                      >
                        <p className="text-xs font-semibold text-[#64748B] mb-0.5">
                          {item.subSection}
                        </p>
                        <p
                          className={`text-sm leading-relaxed ${
                            checked ? 'text-[#065F46] font-medium' : 'text-[#172A3A]'
                          }`}
                        >
                          {item.text}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
        </>
      )}
    </div>
  );
};

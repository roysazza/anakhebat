import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Ruler, Trash2 } from 'lucide-react';
import {
  computeZScore,
  evaluatePermenkes,
  getWhoSdCurve,
  interpolateSdPoint,
  WHO_METRIC_META,
  type EvalTone,
  type WhoAgeRange,
  type WhoMetricId,
  type WhoSdPoint,
} from '../data/whoPermenkesData';
import type { ChildProfile, GrowthRecord } from '../types';

interface GrowthChartSectionProps {
  activeChild: ChildProfile | null;
  records: GrowthRecord[];
  onAddRecord: (input: {
    date: string;
    ageMonths: number;
    weightKg: number;
    heightCm: number;
    headCm?: number;
    note?: string;
  }) => Promise<void>;
  onDeleteRecord: (recordId: string) => Promise<void>;
}

interface ExtraGrowthMeta {
  lilaCm?: number;
  exclusiveAsi?: boolean;
}

const EXTRA_STORAGE_KEY = 'momdadpintar_growth_extra_v1';

function loadExtraMap(): Record<string, ExtraGrowthMeta> {
  try {
    const raw = window.localStorage.getItem(EXTRA_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, ExtraGrowthMeta>) : {};
  } catch {
    return {};
  }
}

function makeExtraKey(childId: string, date: string, ageMonths: number): string {
  return `${childId}__${date}__${ageMonths}`;
}

function estimateAgeMonths(birthDate: string, targetDate: string): number {
  const b = new Date(birthDate);
  const t = new Date(targetDate);
  if (Number.isNaN(b.getTime()) || Number.isNaN(t.getTime())) return 6;
  const months = (t.getFullYear() - b.getFullYear()) * 12 + (t.getMonth() - b.getMonth());
  return Math.max(0, Math.min(60, months));
}

function formatZ(z: number): string {
  return z > 0 ? `+${z.toFixed(2)}` : z.toFixed(2);
}

function toneTextClass(tone: EvalTone): string {
  if (tone === 'good') return 'text-[#047857]';
  if (tone === 'warn') return 'text-[#B45309]';
  return 'text-[#BE123C]';
}

const METRIC_TABS: WhoMetricId[] = ['bb_u', 'tb_u', 'bb_tb', 'lk_u', 'imt_u'];
const AGE_RANGE_OPTIONS: { id: WhoAgeRange; label: string; min: number; max: number; step: number }[] = [
  { id: '0-2', label: '0–2 Thn', min: 0, max: 24, step: 2 },
  { id: '2-5', label: '2–5 Thn', min: 24, max: 60, step: 6 },
  { id: '0-5', label: '0–5 Thn', min: 0, max: 60, step: 6 },
];

export const GrowthChartSection: React.FC<GrowthChartSectionProps> = ({
  activeChild,
  records,
  onAddRecord,
  onDeleteRecord,
}) => {
  const todayStr = new Date().toISOString().slice(0, 10);
  const defaultMonths = activeChild ? estimateAgeMonths(activeChild.birthDate, todayStr) : 6;

  const [metric, setMetric] = useState<WhoMetricId>('bb_u');
  const [ageRange, setAgeRange] = useState<WhoAgeRange>(defaultMonths > 24 ? '2-5' : '0-2');

  const [date, setDate] = useState(todayStr);
  const [ageMonths, setAgeMonths] = useState(String(defaultMonths));
  const [weightKg, setWeightKg] = useState('7.6');
  const [heightCm, setHeightCm] = useState('67.0');
  const [headCm, setHeadCm] = useState('43.0');
  const [lilaCm, setLilaCm] = useState('13.5');
  const [exclusiveAsi, setExclusiveAsi] = useState(defaultMonths <= 24);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [formError, setFormError] = useState('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const [extraMap, setExtraMap] = useState<Record<string, ExtraGrowthMeta>>(() =>
    typeof window !== 'undefined' ? loadExtraMap() : {}
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(EXTRA_STORAGE_KEY, JSON.stringify(extraMap));
    } catch {
      // Ignore storage quota issues.
    }
  }, [extraMap]);

  const gender: 'L' | 'P' = activeChild?.gender ?? 'L';
  const genderLabel = gender === 'L' ? 'Anak Laki-laki' : 'Anak Perempuan';
  const meta = WHO_METRIC_META[metric];

  const sortedRecords = useMemo(
    () => [...records].sort((a, b) => a.ageMonths - b.ageMonths || a.date.localeCompare(b.date)),
    [records]
  );

  // Full reference curve for active metric & gender
  const fullCurve = useMemo(() => getWhoSdCurve(metric, gender), [metric, gender]);

  // Determine active X axis domain
  const activeRangeCfg =
    AGE_RANGE_OPTIONS.find((r) => r.id === ageRange) ?? AGE_RANGE_OPTIONS[0];

  const xDomain = useMemo(() => {
    if (!meta.isAgeBased) {
      return { min: 45, max: 120, step: 10 };
    }
    return { min: activeRangeCfg.min, max: activeRangeCfg.max, step: activeRangeCfg.step };
  }, [meta.isAgeBased, activeRangeCfg]);

  // Densify curve across xDomain smoothly
  const displayCurve = useMemo<WhoSdPoint[]>(() => {
    const pts: WhoSdPoint[] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const x = xDomain.min + ((xDomain.max - xDomain.min) * i) / steps;
      pts.push(interpolateSdPoint(fullCurve, x));
    }
    return pts;
  }, [fullCurve, xDomain]);

  // Tight Y-axis domain matching WHO curve bounds (just like the reference screenshot)
  const yDomain = useMemo(() => {
    const low = Math.min(...displayCurve.map((p) => p.sd3n));
    const high = Math.max(...displayCurve.map((p) => p.sd3p));
    const step = metric === 'bb_u' ? 2 : metric === 'tb_u' ? 10 : metric === 'bb_tb' ? 4 : 2;
    const min = Math.max(0, Math.floor((low - step * 0.4) / step) * step);
    const max = Math.ceil((high + step * 0.4) / step) * step;
    const ticks: number[] = [];
    for (let v = min; v <= max; v += step) {
      ticks.push(Number(v.toFixed(1)));
    }
    return { min, max, ticks };
  }, [displayCurve, metric]);

  // Extract child data points for current metric within xDomain
  const plottedPoints = useMemo(() => {
    const raw = sortedRecords
      .map((rec) => {
        const heightM = Math.max(0.3, rec.heightCm / 100);
        const bmi = Number((rec.weightKg / (heightM * heightM)).toFixed(2));
        if (metric === 'bb_u') {
          return { rec, x: rec.ageMonths, y: rec.weightKg };
        }
        if (metric === 'tb_u') {
          return { rec, x: rec.ageMonths, y: rec.heightCm };
        }
        if (metric === 'bb_tb') {
          return { rec, x: rec.heightCm, y: rec.weightKg };
        }
        if (metric === 'lk_u') {
          if (rec.headCm === undefined) return null;
          return { rec, x: rec.ageMonths, y: rec.headCm };
        }
        return { rec, x: rec.ageMonths, y: bmi };
      })
      .filter((pt): pt is { rec: GrowthRecord; x: number; y: number } => pt !== null);

    return raw
      .filter((pt) => pt.x >= xDomain.min && pt.x <= xDomain.max)
      .sort((a, b) => a.x - b.x);
  }, [sortedRecords, metric, xDomain]);

  // SVG Layout
  const svgW = 860;
  const svgH = 380;
  const padL = 56;
  const padR = 42;
  const padT = 24;
  const padB = 48;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const xToSvg = (x: number) =>
    padL + ((x - xDomain.min) / (xDomain.max - xDomain.min || 1)) * plotW;
  const yToSvg = (y: number) =>
    padT + plotH - ((y - yDomain.min) / (yDomain.max - yDomain.min || 1)) * plotH;

  const buildPath = (fn: (pt: WhoSdPoint) => number) =>
    displayCurve
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xToSvg(pt.x).toFixed(1)} ${yToSvg(fn(pt)).toFixed(1)}`)
      .join(' ');

  const buildBand = (lowFn: (pt: WhoSdPoint) => number, highFn: (pt: WhoSdPoint) => number) => {
    const top = displayCurve.map((pt) => `${xToSvg(pt.x).toFixed(1)},${yToSvg(highFn(pt)).toFixed(1)}`);
    const bot = [...displayCurve]
      .reverse()
      .map((pt) => `${xToSvg(pt.x).toFixed(1)},${yToSvg(lowFn(pt)).toFixed(1)}`);
    return [...top, ...bot].join(' ');
  };

  const childPath = useMemo(() => {
    if (plottedPoints.length === 0) return '';
    return plottedPoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xToSvg(pt.x).toFixed(1)} ${yToSvg(pt.y).toFixed(1)}`)
      .join(' ');
  }, [plottedPoints, xDomain, yDomain]);

  const xTicks = useMemo(() => {
    const ticks: number[] = [];
    for (let v = xDomain.min; v <= xDomain.max; v += xDomain.step) {
      ticks.push(v);
    }
    return ticks;
  }, [xDomain]);

  const lastCurvePt = displayCurve[displayCurve.length - 1];
  const hoveredPoint =
    plottedPoints.find((pt) => pt.rec.id === hoveredId) ??
    plottedPoints[plottedPoints.length - 1] ??
    null;

  // Live evaluation for form inputs (exact Permenkes No. 2/2020 preview!)
  const liveEval = useMemo(() => {
    const m = Math.max(0, Math.min(60, Number(ageMonths) || 0));
    const w = Number(weightKg);
    const h = Number(heightCm);
    const hc = headCm.trim() ? Number(headCm) : undefined;
    const lc = lilaCm.trim() ? Number(lilaCm) : undefined;
    if (Number.isNaN(w) || w <= 0 || Number.isNaN(h) || h <= 0) return null;
    return evaluatePermenkes(gender, m, w, h, hc, lc);
  }, [gender, ageMonths, weightKg, heightCm, headCm, lilaCm]);

  const prevRecordForKbm = useMemo(() => {
    const targetMonth = Number(ageMonths);
    if (Number.isNaN(targetMonth) || sortedRecords.length === 0) return null;
    const earlier = sortedRecords.filter((r) => r.ageMonths < targetMonth);
    return earlier.length > 0 ? earlier[earlier.length - 1] : null;
  }, [sortedRecords, ageMonths]);

  const kbmStatusText = useMemo(() => {
    if (!liveEval) return '—';
    const minG = liveEval.kbmMinGrams;
    const wNow = Number(weightKg);
    if (!prevRecordForKbm || Number.isNaN(wNow)) {
      return `+${minG} g (Data Awal)`;
    }
    const diffG = Math.round((wNow - prevRecordForKbm.weightKg) * 1000);
    const sign = diffG >= 0 ? '+' : '';
    const status = diffG >= minG ? 'Sesuai KBM' : 'Di Bawah KBM';
    return `${sign}${diffG} g / min. +${minG} g (${status})`;
  }, [liveEval, prevRecordForKbm, weightKg]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSavedToast(false);

    const parsedAge = Number(ageMonths);
    const parsedWeight = Number(weightKg);
    const parsedHeight = Number(heightCm);
    const parsedHead = headCm.trim() ? Number(headCm) : undefined;
    const parsedLila = lilaCm.trim() ? Number(lilaCm) : undefined;

    if (Number.isNaN(parsedAge) || parsedAge < 0 || parsedAge > 60) {
      setFormError('Usia dalam bulan harus antara 0 hingga 60 bulan.');
      return;
    }
    if (Number.isNaN(parsedWeight) || parsedWeight < 1 || parsedWeight > 60) {
      setFormError('Berat badan harus antara 1 hingga 60 kg.');
      return;
    }
    if (Number.isNaN(parsedHeight) || parsedHeight < 30 || parsedHeight > 160) {
      setFormError('Panjang/tinggi badan harus antara 30 hingga 160 cm.');
      return;
    }
    if (parsedHead !== undefined && (Number.isNaN(parsedHead) || parsedHead < 20 || parsedHead > 70)) {
      setFormError('Lingkar kepala harus antara 20 hingga 70 cm.');
      return;
    }
    if (parsedLila !== undefined && (Number.isNaN(parsedLila) || parsedLila < 6 || parsedLila > 30)) {
      setFormError('LiLA lengan kiri harus antara 6 hingga 30 cm.');
      return;
    }

    const roundedAge = Math.round(parsedAge);
    const extraTags: string[] = [];
    if (parsedLila !== undefined) extraTags.push(`LiLA ${parsedLila.toFixed(1)} cm`);
    if (exclusiveAsi) extraTags.push('ASI');
    const cleanNote = note.trim();
    const combinedNote = [cleanNote, extraTags.length ? extraTags.join(' · ') : '']
      .filter(Boolean)
      .join(' | ')
      .slice(0, 290);

    setSaving(true);
    try {
      await onAddRecord({
        date,
        ageMonths: roundedAge,
        weightKg: Number(parsedWeight.toFixed(2)),
        heightCm: Number(parsedHeight.toFixed(1)),
        headCm: parsedHead !== undefined ? Number(parsedHead.toFixed(1)) : undefined,
        note: combinedNote || undefined,
      });

      const key = makeExtraKey(activeChild?.id ?? 'default', date, roundedAge);
      setExtraMap((prev) => ({
        ...prev,
        [key]: {
          lilaCm: parsedLila !== undefined ? Number(parsedLila.toFixed(1)) : undefined,
          exclusiveAsi,
        },
      }));

      setNote('');
      setSavedToast(true);
      window.setTimeout(() => setSavedToast(false), 2600);
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Gagal menyimpan pengukuran.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Main WHO 2006 & Permenkes 2/2020 Chart Card */}
      <div className="bg-white border border-[#FBCFE8] rounded-[28px] p-5 sm:p-7 shadow-[0_14px_34px_-18px_rgba(28,47,87,0.16)] space-y-5">
        {/* Card Header + Age Range Segmented Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1C2F57] leading-snug">
              {meta.title}
            </h2>
            <p className="text-sm text-[#64748B] mt-1">
              Kurva Referensi WHO 2006 &amp; Permenkes No. 2 Tahun 2020 ({genderLabel}
              {activeChild ? ` · ${activeChild.name}` : ''})
            </p>
          </div>

          {meta.isAgeBased && (
            <div className="inline-flex items-center p-1 bg-[#F1F5F9] border border-[#E2E8F0] rounded-2xl self-start shrink-0">
              {AGE_RANGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAgeRange(opt.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    ageRange === opt.id
                      ? 'bg-white text-[#1C2F57] shadow-xs border border-[#E2E8F0]'
                      : 'text-[#64748B] hover:text-[#1C2F57]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 5 Metric Tabs */}
        <div className="flex flex-wrap gap-2">
          {METRIC_TABS.map((id) => {
            const active = metric === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMetric(id)}
                className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#1C2F57] border-[#1C2F57] text-white shadow-xs'
                    : 'bg-white border-[#E2E8F0] text-[#334155] hover:border-[#7DD3FC] hover:bg-[#F0F9FF]'
                }`}
              >
                {WHO_METRIC_META[id].tabLabel}
              </button>
            );
          })}
        </div>

        {/* Interactive Hovered Summary Pill */}
        {hoveredPoint && (
          <div className="inline-flex flex-wrap items-center gap-2 bg-[#FCE7F3]/75 border border-[#FBCFE8] rounded-xl px-3.5 py-2 text-xs text-[#1C2F57]">
            <span className="font-bold text-[#BE123C]">
              {hoveredPoint.rec.date} ({hoveredPoint.rec.ageMonths} bln):
            </span>
            <span className="font-mono-num font-bold">
              {hoveredPoint.y} {meta.yUnit}
            </span>
            <span className="text-[#64748B]">·</span>
            <span className="font-mono-num font-semibold text-[#0369A1]">
              Z: {formatZ(computeZScore(interpolateSdPoint(fullCurve, hoveredPoint.x), hoveredPoint.y))}
            </span>
          </div>
        )}

        {/* SVG WHO Reference Chart */}
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full min-w-[620px] h-auto select-none"
            role="img"
            aria-label={`Kurva WHO ${meta.title}`}
          >
            {/* Grid Y */}
            {yDomain.ticks.map((val) => {
              const y = yToSvg(val);
              return (
                <g key={`gy-${val}`}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={svgW - padR}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="text-[11px] fill-[#64748B]"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Grid X */}
            {xTicks.map((xVal) => {
              const x = xToSvg(xVal);
              return (
                <g key={`gx-${xVal}`}>
                  <line
                    x1={x}
                    y1={padT}
                    x2={x}
                    y2={svgH - padB}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={svgH - padB + 19}
                    textAnchor="middle"
                    className="text-[11px] fill-[#64748B]"
                  >
                    {xVal}
                  </text>
                </g>
              );
            })}

            {/* Outer yellow bands (-3 to -2 SD, +2 to +3 SD) */}
            <polygon points={buildBand((p) => p.sd3n, (p) => p.sd2n)} fill="#FEF3C7" fillOpacity="0.82" />
            <polygon points={buildBand((p) => p.sd2p, (p) => p.sd3p)} fill="#FEF3C7" fillOpacity="0.82" />

            {/* Healthy green band (-2 to +2 SD) */}
            <polygon points={buildBand((p) => p.sd2n, (p) => p.sd2p)} fill="#DCFCE7" fillOpacity="0.58" />

            {/* ±1 SD dashed amber lines */}
            <path d={buildPath((p) => p.sd1p)} fill="none" stroke="#D97706" strokeWidth="1.4" strokeDasharray="4 4" />
            <path d={buildPath((p) => p.sd1n)} fill="none" stroke="#D97706" strokeWidth="1.4" strokeDasharray="4 4" />

            {/* ±3 SD dark slate lines */}
            <path d={buildPath((p) => p.sd3p)} fill="none" stroke="#1E293B" strokeWidth="1.8" />
            <path d={buildPath((p) => p.sd3n)} fill="none" stroke="#1E293B" strokeWidth="1.8" />

            {/* ±2 SD red lines */}
            <path d={buildPath((p) => p.sd2p)} fill="none" stroke="#DC2626" strokeWidth="1.8" />
            <path d={buildPath((p) => p.sd2n)} fill="none" stroke="#DC2626" strokeWidth="1.8" />

            {/* Median 0 SD bold green line */}
            <path d={buildPath((p) => p.sd0)} fill="none" stroke="#15803D" strokeWidth="2.4" />

            {/* Right-side SD labels */}
            {lastCurvePt && (
              <g className="text-[11px] font-bold">
                <text x={svgW - padR + 7} y={yToSvg(lastCurvePt.sd3p) + 4} fill="#1E293B">
                  +3
                </text>
                <text x={svgW - padR + 7} y={yToSvg(lastCurvePt.sd2p) + 4} fill="#DC2626">
                  +2
                </text>
                <text x={svgW - padR + 7} y={yToSvg(lastCurvePt.sd0) + 4} fill="#15803D">
                  0
                </text>
                <text x={svgW - padR + 7} y={yToSvg(lastCurvePt.sd2n) + 4} fill="#DC2626">
                  -2
                </text>
                <text x={svgW - padR + 7} y={yToSvg(lastCurvePt.sd3n) + 4} fill="#1E293B">
                  -3
                </text>
              </g>
            )}

            {/* Child data line */}
            {childPath && (
              <path
                d={childPath}
                fill="none"
                stroke="#BE123C"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Child data points */}
            {plottedPoints.map((pt) => {
              const cx = xToSvg(pt.x);
              const cy = yToSvg(pt.y);
              const isHover = hoveredId === pt.rec.id;
              return (
                <g
                  key={pt.rec.id}
                  onMouseEnter={() => setHoveredId(pt.rec.id)}
                  onClick={() => setHoveredId(pt.rec.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHover ? 7 : 5}
                    fill="#BE123C"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>
              );
            })}

            {/* Axis Titles */}
            <text
              x={padL + plotW / 2}
              y={svgH - 8}
              textAnchor="middle"
              className="text-[12px] font-bold fill-[#334155]"
            >
              {meta.xAxisLabel}
            </text>
            <text
              x={16}
              y={padT + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 16 ${padT + plotH / 2})`}
              className="text-[12px] font-bold fill-[#334155]"
            >
              {meta.yUnit}
            </text>
          </svg>
        </div>

        {/* Info Strip */}
        <div className="bg-[#FFF1F5] border border-[#FECDD3] rounded-2xl px-4 py-3 text-xs sm:text-sm text-[#334155]">
          {plottedPoints.length === 0
            ? 'Kurva referensi WHO siap digunakan. Simpan pengukuran pertama anak di formulir di bawah untuk memplot garis pertumbuhan anak di atas kurva.'
            : `Menampilkan ${plottedPoints.length} titik pengukuran pada kurva ${meta.tabLabel}. Arahkan kursor atau sentuh titik merah pada grafik untuk melihat nilai & Z-score detail.`}
        </div>

        {/* Legend Row */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#334155] pt-1">
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-1 rounded-full bg-[#15803D]" />
            Median (0 SD)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-0 border-t-2 border-dashed border-[#D97706]" />
            Batas ±1 SD
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-1 rounded-full bg-[#DC2626]" />
            Batas ±2 SD (Garis Merah)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-1 rounded-full bg-[#1E293B]" />
            Batas ±3 SD
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#BE123C]" />
            Garis Data Anak
          </span>
        </div>
      </div>

      {/* Catat & Evaluasi Pengukuran Card (Matching Screenshots 2 & 3) */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#FBCFE8] rounded-[28px] p-5 sm:p-7 shadow-[0_14px_34px_-18px_rgba(28,47,87,0.16)] space-y-5"
      >
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#F1F5F9]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0284C7] to-[#38BDF8] text-white flex items-center justify-center shrink-0">
            <Ruler className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1C2F57]">
              Catat &amp; Evaluasi Pengukuran
            </h3>
          </div>
        </div>

        {/* 2-Column Input Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
              Tanggal Ukur
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (activeChild) {
                  const est = estimateAgeMonths(activeChild.birthDate, e.target.value);
                  setAgeMonths(String(est));
                  setAgeRange(est > 24 ? '2-5' : '0-2');
                }
              }}
              required
              className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-white text-sm font-mono-num text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
              Usia (Bulan)
            </label>
            <input
              type="number"
              min={0}
              max={60}
              value={ageMonths}
              onChange={(e) => {
                setAgeMonths(e.target.value);
                const val = Number(e.target.value);
                if (!Number.isNaN(val)) {
                  setAgeRange(val > 24 ? '2-5' : '0-2');
                }
              }}
              required
              className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-white text-sm font-mono-num text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
              Berat Badan (kg)
            </label>
            <input
              type="number"
              step="0.1"
              min={1}
              max={60}
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              required
              className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-white text-sm font-mono-num text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
              Panjang / Tinggi (cm)
            </label>
            <input
              type="number"
              step="0.1"
              min={30}
              max={160}
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              required
              className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-white text-sm font-mono-num text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
              Lingkar Kepala (cm)
            </label>
            <input
              type="number"
              step="0.1"
              min={20}
              max={70}
              value={headCm}
              onChange={(e) => setHeadCm(e.target.value)}
              placeholder="Contoh: 43.0"
              className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-white text-sm font-mono-num text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
              LiLA Lengan Kiri (cm)
            </label>
            <input
              type="number"
              step="0.1"
              min={6}
              max={30}
              value={lilaCm}
              onChange={(e) => setLilaCm(e.target.value)}
              placeholder="Contoh: 13.5"
              className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-white text-sm font-mono-num text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
          </div>
        </div>

        {/* ASI Checkbox */}
        <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#1E293B] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={exclusiveAsi}
            onChange={(e) => setExclusiveAsi(e.target.checked)}
            className="w-4 h-4 rounded accent-[#0284C7] cursor-pointer"
          />
          <span>Masih mendapat ASI Eksklusif / ASI lanjutan</span>
        </label>

        {/* Live Interpretasi Standar WHO (Permenkes 2/2020) Box */}
        {liveEval && (
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-4 sm:p-5 space-y-2.5">
            <h4 className="text-sm sm:text-base font-extrabold text-[#1C2F57] mb-1">
              Interpretasi Standar WHO (Permenkes 2/2020)
            </h4>

            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-[#475569] font-mono-num">
                BB/U (Z: {formatZ(liveEval.bbu.z)})
              </span>
              <span className={`font-bold text-right ${toneTextClass(liveEval.bbu.tone)}`}>
                {liveEval.bbu.label}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-[#475569] font-mono-num">
                PB/TB-U (Z: {formatZ(liveEval.tbu.z)})
              </span>
              <span className={`font-bold text-right ${toneTextClass(liveEval.tbu.tone)}`}>
                {liveEval.tbu.label}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-[#475569] font-mono-num">
                {Number(ageMonths) < 24 ? 'BB/PB' : 'BB/TB'} (Z: {formatZ(liveEval.bbtb.z)})
              </span>
              <span className={`font-bold text-right ${toneTextClass(liveEval.bbtb.tone)}`}>
                {liveEval.bbtb.label}
              </span>
            </div>

            {liveEval.lku && (
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[#475569] font-mono-num">
                  LK/U (Z: {formatZ(liveEval.lku.z)})
                </span>
                <span className={`font-bold text-right ${toneTextClass(liveEval.lku.tone)}`}>
                  {liveEval.lku.label}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-[#475569] font-mono-num">
                IMT/U ({liveEval.imtu.bmi} kg/m² · Z: {formatZ(liveEval.imtu.z)})
              </span>
              <span className={`font-bold text-right ${toneTextClass(liveEval.imtu.tone)}`}>
                {liveEval.imtu.label}
              </span>
            </div>

            {liveEval.lila && (
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[#475569]">LiLA</span>
                <span className={`font-bold text-right ${toneTextClass(liveEval.lila.tone)}`}>
                  {liveEval.lila.label}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between gap-4 text-sm pt-2 border-t border-[#E2E8F0]">
              <span className="text-[#475569]">KBM Min. Usia Ini:</span>
              <span className="font-mono-num font-bold text-[#1C2F57] text-right">
                {kbmStatusText}
              </span>
            </div>
          </div>
        )}

        {/* Notes Input */}
        <input
          type="text"
          maxLength={200}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Catatan kader/posyandu (opsional)"
          className="w-full h-11 px-4 rounded-xl border border-[#CBD5E1] bg-white text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
        />

        {formError && (
          <p className="text-xs text-[#BE123C] bg-[#FFF1F2] border border-[#FECDD3] rounded-xl px-3.5 py-2.5">
            {formError}
          </p>
        )}

        {savedToast && (
          <p className="text-xs font-semibold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-3.5 py-2.5 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Pengukuran berhasil disimpan dan langsung diplot ke kurva WHO.
          </p>
        )}

        {/* Full-width Primary Save Button */}
        <button
          type="submit"
          disabled={saving}
          className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#1C2F57] via-[#0F4C81] to-[#0284C7] hover:opacity-95 text-white text-sm sm:text-base font-bold transition-all cursor-pointer disabled:opacity-60 shadow-sm"
        >
          {saving
            ? 'Menyimpan Pengukuran...'
            : activeChild
              ? 'Simpan Pengukuran'
              : 'Pilih / Tambah Profil Anak & Simpan Pengukuran'}
        </button>
      </form>

      {/* History Table */}
      <div className="bg-white border border-[#DCEBFA] rounded-[28px] p-5 sm:p-7 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.14)]">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-xl bg-[#FCE7F3] text-[#DB2777] flex items-center justify-center">
            <Calendar className="w-4 h-4" />
          </div>
          <h3 className="text-lg font-bold text-[#1C2F57]">Riwayat Pengukuran Si Kecil</h3>
        </div>

        {sortedRecords.length === 0 ? (
          <p className="text-sm text-[#64748B]">
            Belum ada riwayat pengukuran tersimpan. Catat pengukuran pertama untuk melihat grafik
            tumbuh kembang buah hati.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-xs font-semibold text-[#64748B]">
                  <th className="py-2.5 pr-4">Tanggal</th>
                  <th className="py-2.5 pr-4">Usia</th>
                  <th className="py-2.5 pr-4">BB (kg)</th>
                  <th className="py-2.5 pr-4">PB/TB (cm)</th>
                  <th className="py-2.5 pr-4">LK (cm)</th>
                  <th className="py-2.5 pr-4">LiLA</th>
                  <th className="py-2.5 pr-4">Status Gizi</th>
                  <th className="py-2.5 pr-4">Catatan</th>
                  <th className="py-2.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] text-sm">
                {[...sortedRecords].reverse().map((rec) => {
                  const extra = extraMap[makeExtraKey(activeChild?.id ?? 'default', rec.date, rec.ageMonths)];
                  const ev = evaluatePermenkes(
                    gender,
                    rec.ageMonths,
                    rec.weightKg,
                    rec.heightCm,
                    rec.headCm,
                    extra?.lilaCm
                  );
                  return (
                    <tr key={rec.id} className="hover:bg-[#F8FBFF]">
                      <td className="py-3 pr-4 font-mono-num text-[#334155] whitespace-nowrap">
                        {rec.date}
                      </td>
                      <td className="py-3 pr-4 font-mono-num font-semibold text-[#0284C7] whitespace-nowrap">
                        {rec.ageMonths} bln
                      </td>
                      <td className="py-3 pr-4 font-mono-num font-bold text-[#1C2F57] whitespace-nowrap">
                        {rec.weightKg}
                      </td>
                      <td className="py-3 pr-4 font-mono-num font-bold text-[#1C2F57] whitespace-nowrap">
                        {rec.heightCm}
                      </td>
                      <td className="py-3 pr-4 font-mono-num text-[#475569] whitespace-nowrap">
                        {rec.headCm ? `${rec.headCm}` : '—'}
                      </td>
                      <td className="py-3 pr-4 font-mono-num text-[#475569] whitespace-nowrap">
                        {extra?.lilaCm ? `${extra.lilaCm} cm` : '—'}
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            ev.bbtb.tone === 'good'
                              ? 'bg-[#ECFDF5] text-[#047857]'
                              : ev.bbtb.tone === 'warn'
                                ? 'bg-[#FEF3C7] text-[#B45309]'
                                : 'bg-[#FFE4E6] text-[#BE123C]'
                          }`}
                        >
                          {ev.bbtb.label}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-xs text-[#475569] max-w-[220px] truncate">
                        {rec.note || '—'}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteRecord(rec.id)}
                          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#BE123C] hover:bg-[#FFF1F2] transition-colors cursor-pointer"
                          aria-label="Hapus catatan pertumbuhan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

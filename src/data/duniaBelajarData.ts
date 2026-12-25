import { PHASE_0_3, PHASE_3_6 } from './duniaBelajarEarly';
import { PHASE_6_9, PHASE_9_12 } from './duniaBelajarOlder';
import type { DailyMissionDef, DuniaPhase } from './duniaBelajarTypes';

export const DUNIA_PHASES: DuniaPhase[] = [PHASE_0_3, PHASE_3_6, PHASE_6_9, PHASE_9_12];

export const DAILY_MISSIONS: DailyMissionDef[] = [
  { id: 'mis_dengar', title: 'Dengar & Tiru 1 level', stars: 10, phaseHint: '0-3' },
  { id: 'mis_gambar', title: 'Menggambar / mewarnai 1 gambar', stars: 10, phaseHint: '0-3' },
  { id: 'mis_hitung', title: 'Selesaikan 1 kuis matematika', stars: 10, phaseHint: '3-6' },
  { id: 'mis_kuis', title: 'Taklukkan 1 level kuis seru', stars: 10, phaseHint: '6-9' },
];

export function levelKey(itemId: string, level: number): string {
  return `${itemId}__${level}`;
}

export function getTotalStats() {
  let modules = 0;
  let items = 0;
  let levels = 0;
  DUNIA_PHASES.forEach((p) => {
    modules += p.modules.length;
    p.modules.forEach((m) => {
      items += m.items.length;
      m.items.forEach((it) => {
        levels += it.levels.length;
      });
    });
  });
  return { phases: DUNIA_PHASES.length, modules, items, levels };
}

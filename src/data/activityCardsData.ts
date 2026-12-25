import { ACTIVITY_CARDS_PART_A } from './activityCardsPartA';
import { ACTIVITY_CARDS_PART_B } from './activityCardsPartB';
import { ACTIVITY_CARDS_PART_C } from './activityCardsPartC';
import { ACTIVITY_CARDS_PART_D } from './activityCardsPartD';
import {
  ACTIVITY_CARD_CATEGORIES,
  type ActivityCard,
  type ActivityCardCategoryId,
  type ActivityCardCategoryMeta,
} from './activityCardsTypes';

export { ACTIVITY_CARD_CATEGORIES };
export type { ActivityCard, ActivityCardCategoryId, ActivityCardCategoryMeta };

const CATEGORY_MAP = new Map<ActivityCardCategoryId, ActivityCardCategoryMeta>(
  ACTIVITY_CARD_CATEGORIES.map((c) => [c.id, c])
);

const TONE_CYCLE: ActivityCard['tone'][] = [
  'sky',
  'pink',
  'lavender',
  'aqua',
  'peach',
  'butter',
];

export const ALL_ACTIVITY_CARDS: ActivityCard[] = [
  ...ACTIVITY_CARDS_PART_A,
  ...ACTIVITY_CARDS_PART_B,
  ...ACTIVITY_CARDS_PART_C,
  ...ACTIVITY_CARDS_PART_D,
].map((raw, idx) => {
  const num = idx + 1;
  const meta = CATEGORY_MAP.get(raw.category);
  const tip =
    raw.tip ||
    (meta
      ? meta.defaultTip(raw.idWord, raw.enWord)
      : `Ajak si kecil mengucapkan "${raw.idWord}" dan "${raw.enWord}" dengan ceria!`);
  return {
    ...raw,
    id: `card-${String(num).padStart(3, '0')}`,
    number: num,
    tip,
    tone: TONE_CYCLE[idx % TONE_CYCLE.length],
  };
});

export const ACTIVITY_CARD_TONE_STYLES: Record<
  ActivityCard['tone'],
  { card: string; stage: string; badge: string; text: string }
> = {
  sky: {
    card: 'from-[#D7EFFF] via-[#EEF8FF] to-white border-[#BAE6FD]',
    stage: 'from-[#BAE6FD] to-[#E0F2FE]',
    badge: 'bg-white/80 text-[#0369A1]',
    text: 'text-[#0C4A6E]',
  },
  pink: {
    card: 'from-[#FDE2F0] via-[#FFF1F7] to-white border-[#FBCFE8]',
    stage: 'from-[#FBCFE8] to-[#FCE7F3]',
    badge: 'bg-white/80 text-[#BE185D]',
    text: 'text-[#831843]',
  },
  lavender: {
    card: 'from-[#EAE4FF] via-[#F4F1FF] to-white border-[#DDD6FE]',
    stage: 'from-[#DDD6FE] to-[#EDE9FE]',
    badge: 'bg-white/80 text-[#6D28D9]',
    text: 'text-[#4C1D95]',
  },
  aqua: {
    card: 'from-[#D0F7FC] via-[#ECFEFF] to-white border-[#A5F3FC]',
    stage: 'from-[#A5F3FC] to-[#CFFAFE]',
    badge: 'bg-white/80 text-[#0E7490]',
    text: 'text-[#155E75]',
  },
  peach: {
    card: 'from-[#FFE4E6] via-[#FFF2F3] to-white border-[#FECDD3]',
    stage: 'from-[#FECDD3] to-[#FFE4E6]',
    badge: 'bg-white/80 text-[#BE123C]',
    text: 'text-[#881337]',
  },
  butter: {
    card: 'from-[#FEF3C7] via-[#FFFBEB] to-white border-[#FDE68A]',
    stage: 'from-[#FDE68A] to-[#FEF3C7]',
    badge: 'bg-white/80 text-[#B45309]',
    text: 'text-[#78350F]',
  },
};

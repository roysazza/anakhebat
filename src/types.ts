export type AgeStageId = '0-6m' | '6-12m' | '1-2y' | '2-3y' | '3-4y' | '4-5y' | '5-6y';

export type AccessMode = 'ANAKHEBAT' | 'AZZA123';
export type UserRole = 'parent' | 'admin';

export type MainTab =
  | 'beranda'
  | 'stimulasi'
  | 'checklist'
  | 'islami'
  | 'dunia'
  | 'dunia_belajar'
  | 'jadwal'
  | 'kartu'
  | 'pertumbuhan'
  | 'nutrisi'
  | 'dialog'
  | 'game'
  | 'studio'
  | 'produk'
  | 'admin';

export interface UserProfile {
  uid: string;
  displayName: string;
  role: UserRole;
  accessMode: AccessMode;
  activeChildId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ChildProfile {
  id: string;
  ownerId: string;
  name: string;
  birthDate: string; // YYYY-MM-DD
  gender: 'L' | 'P';
  ageStage: AgeStageId;
  notes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface GrowthRecord {
  id: string;
  ownerId: string;
  childId: string;
  date: string; // YYYY-MM-DD
  ageMonths: number;
  weightKg: number;
  heightCm: number;
  headCm?: number;
  note?: string;
  createdAt?: unknown;
}

export type ChecklistStatus = 'done' | 'A' | 'B' | 'C' | 'learning' | 'mastered';

export interface ChecklistProgress {
  id: string;
  ownerId: string;
  childId: string;
  category: 'stimulasi' | 'deteksi' | 'islami';
  ageGroup: string;
  itemKey: string;
  status: ChecklistStatus;
  observedDate?: string;
  updatedAt?: unknown;
}

export interface DailyLog {
  id: string;
  ownerId: string;
  childId: string;
  date: string;
  completedPlayIds: string[];
  completedMealIds: string[];
  customNote?: string;
  updatedAt?: unknown;
}

export interface GameScore {
  id: string;
  ownerId: string;
  gameKey: string;
  highScore: number;
  stars: number;
  playsCount: number;
  updatedAt?: unknown;
}

export interface DigitalProduct {
  id: string;
  title: string;
  description: string;
  category: string;
  developer?: string;
  accessType?: string;
  accessLabel?: string;
  version?: string;
  iconValue?: string;
  cardColor?: string;
  ageRange: string;
  priceLabel: string;
  priceNumeric: number;
  resourceUrl: string;
  badge?: string;
  highlights?: string[];
  coverTone: 'sky' | 'yellow' | 'mint' | 'peach';
  isPublished: boolean;
  createdBy: string;
  isBundled?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SavedPoster {
  id: string;
  ownerId: string;
  title: string;
  theme: string;
  svgContent: string;
  createdAt?: unknown;
}

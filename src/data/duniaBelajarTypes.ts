export type DuniaPhaseId = '0-3' | '3-6' | '6-9' | '9-12';
export type DuniaModuleKind =
  | 'quiz'
  | 'dengar_tiru'
  | 'menggambar'
  | 'worksheet'
  | 'menulis'
  | 'ilmuwan';

export interface QuizQuestion {
  prompt: string;
  visual?: string; // emoji or short cue
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ListenCard {
  word: string;
  meaning?: string;
  emoji: string;
  lang: 'id-ID' | 'en-US';
  categoryTag: string;
}

export interface LevelContent {
  level: 1 | 2 | 3 | 4 | 5;
  title: string;
  objective: string;
  // Depending on module kind:
  questions?: QuizQuestion[];
  listenCards?: ListenCard[];
  drawGuide?: 'line' | 'wave' | 'circle' | 'square' | 'triangle' | 'letter_a' | 'letter_b' | 'house' | 'maze' | 'free' | 'symmetry';
  worksheetType?: 'cut_line' | 'cut_zigzag' | 'cut_shape' | 'trace_num' | 'dots' | 'match' | 'mindmap' | 'planner';
  worksheetRows?: string[];
  writingPrompt?: string;
  writingStarter?: string;
  minWords?: number;
  scienceMaterials?: string[];
  scienceSteps?: string[];
  scienceQuestion?: string;
  scienceOptions?: string[];
  scienceAnswer?: number;
}

export interface DuniaItem {
  id: string;
  title: string;
  emoji: string;
  accentBg: string;
  levels: [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent];
}

export interface DuniaModule {
  id: string;
  kind: DuniaModuleKind;
  title: string;
  subtitle: string;
  emoji: string;
  cardBg: string;
  items: DuniaItem[];
}

export interface DuniaPhase {
  id: DuniaPhaseId;
  ageLabel: string;
  tagline: string;
  emoji: string;
  heroBg: string;
  cardBg: string;
  accentText: string;
  tipText: string;
  modules: DuniaModule[];
}

export interface DailyMissionDef {
  id: string;
  title: string;
  stars: number;
  phaseHint: DuniaPhaseId;
}

export interface DuniaProgressState {
  completedLevels: Record<string, { stars: number; completedAt: string }>; // key: itemId__level
  completedMissions: Record<string, string>; // missionId -> YYYY-MM-DD
  drafts: Record<string, string>; // itemId__level -> writing/observation text
}

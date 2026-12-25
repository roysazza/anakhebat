import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Brain,
  Calculator,
  Code2,
  Compass,
  Eye,
  Headphones,
  HeartHandshake,
  Languages,
  Music,
  Paintbrush,
  PenTool,
  Puzzle,
  Scissors,
  ShoppingBasket,
  Smile,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { GameScore } from '../types';
import {
  countCompletedLevels,
  countTotalStarsForGame,
  loadLevelProgress,
  saveLevelStars,
  sfx,
  stopSpeaking,
  type LevelProgressMap,
} from './games/gameAudio';
import { TamanOtakCilikGame } from './games/TamanOtakCilikGame';
import { PetualanganHitungGame } from './games/PetualanganHitungGame';
import { JelajahAlamGame } from './games/JelajahAlamGame';
import { AyoWudhuSholatGame } from './games/AyoWudhuSholatGame';
import { FlashCardListeningGame } from './games/FlashCardListeningGame';
import { AyoBelajarCodingGame } from './games/AyoBelajarCodingGame';
import { EnglishAndArabicGame } from './games/EnglishAndArabicGame';
import { KeranjangGiziGame } from './games/KeranjangGiziGame';
import {
  GuntingCeriaGame,
  JiplakGarisGame,
  MewarnaiCeriaGame,
  TebakGambarGame,
} from './games/MotorikAndKreatifGames';
import {
  GelembungFokusGame,
  PianoMelodiGame,
  TebakSuaraGame,
} from './games/SensoriAndMusikGames';
import {
  KemandirianAnakGame,
  RakitPuzzleGame,
  TebakEmosiGame,
} from './games/LogikaAndSosialGames';

interface KidsGamesSectionProps {
  gameScores: Record<string, GameScore>;
  onSaveGameScore: (gameKey: string, score: number, stars: number) => Promise<void>;
}

type GameId =
  | 'lobby'
  | 'taman_otak'
  | 'jelajah_alam'
  | 'wudhu_sholat'
  | 'flash_listening'
  | 'english_kids'
  | 'petualangan_hitung'
  | 'belajar_coding'
  | 'bahasa_arab'
  | 'keranjang_gizi'
  | 'gunting_ceria'
  | 'tebak_gambar'
  | 'jiplak_garis'
  | 'mewarnai_ceria'
  | 'piano_melodi'
  | 'tebak_suara'
  | 'gelembung_fokus'
  | 'rakit_puzzle'
  | 'tebak_emosi'
  | 'kemandirian_anak';

type FilterGroup =
  | 'semua'
  | 'otak'
  | 'motorik_seni'
  | 'sensori'
  | 'bahasa'
  | 'islami_hidup'
  | 'alam_coding';

interface GameCatalogItem {
  id: Exclude<GameId, 'lobby'>;
  title: string;
  tagline: string;
  group: Exclude<FilterGroup, 'semua'>;
  totalLevels: number;
  cardBg: string;
  cardBorder: string;
  headerBg: string;
  buttonBg: string;
  previewTiles: { emoji: string; label: string }[];
  icon: React.ReactNode;
}

const GAME_CATALOG: GameCatalogItem[] = [
  // Original 9 games
  {
    id: 'taman_otak',
    title: 'Taman Otak Cilik',
    tagline: 'Otak Kiri & Otak Kanan · 36 tantangan mudah sampai sulit',
    group: 'otak',
    totalLevels: 36,
    cardBg: 'from-[#FEF9C3]/85 via-white to-white',
    cardBorder: 'border-[#FDE047]',
    headerBg: 'bg-[#0F172A]',
    buttonBg: 'bg-[#D97706] hover:bg-[#B45309]',
    icon: <Brain className="w-5 h-5 text-[#FDE047]" />,
    previewTiles: [
      { emoji: '🍎', label: 'Hitung' },
      { emoji: '➕', label: 'Tambah' },
      { emoji: '🧩', label: 'Pola' },
      { emoji: '🌈', label: 'Warna' },
    ],
  },
  {
    id: 'petualangan_hitung',
    title: 'Petualangan Hitung Ceria',
    tagline: '5 dunia matematika seru · masing-masing 15 level bertingkat',
    group: 'otak',
    totalLevels: 75,
    cardBg: 'from-[#ECFDF5] via-white to-white',
    cardBorder: 'border-[#86EFAC]',
    headerBg: 'bg-[#065F46]',
    buttonBg: 'bg-[#059669] hover:bg-[#047857]',
    icon: <Calculator className="w-5 h-5 text-[#A7F3D0]" />,
    previewTiles: [
      { emoji: '🌳', label: 'Tambah' },
      { emoji: '🐳', label: 'Kurang' },
      { emoji: '⛰️', label: 'Kali' },
      { emoji: '🏰', label: 'Pecahan' },
    ],
  },
  {
    id: 'jelajah_alam',
    title: 'Jelajah Alam',
    tagline: 'Dunia hewan, tumbuhan, luar angkasa, bumi & laut',
    group: 'alam_coding',
    totalLevels: 20,
    cardBg: 'from-[#E0F2FE] via-white to-white',
    cardBorder: 'border-[#7DD3FC]',
    headerBg: 'bg-[#0C4A6E]',
    buttonBg: 'bg-[#0284C7] hover:bg-[#0369A1]',
    icon: <Compass className="w-5 h-5 text-[#BAE6FD]" />,
    previewTiles: [
      { emoji: '🐘', label: 'Hewan' },
      { emoji: '🌻', label: 'Tumbuhan' },
      { emoji: '🚀', label: 'Angkasa' },
      { emoji: '🌊', label: 'Laut' },
    ],
  },
  {
    id: 'wudhu_sholat',
    title: 'Ayo Wudhu & Sholat',
    tagline: 'Ketuk gambar sesuai urutan ibadah yang benar',
    group: 'islami_hidup',
    totalLevels: 8,
    cardBg: 'from-[#CCFBF1]/70 via-white to-white',
    cardBorder: 'border-[#5EEAD4]',
    headerBg: 'bg-[#115E59]',
    buttonBg: 'bg-[#0D9488] hover:bg-[#0F766E]',
    icon: <BookOpen className="w-5 h-5 text-[#99F6E4]" />,
    previewTiles: [
      { emoji: '💧', label: 'Wudhu' },
      { emoji: '🤲', label: 'Niat' },
      { emoji: '🕌', label: 'Sholat' },
      { emoji: '🕊️', label: 'Salam' },
    ],
  },
  {
    id: 'flash_listening',
    title: 'Flash Card Listening',
    tagline: 'Latih fokus mendengar cerita dengan suara otomatis',
    group: 'sensori',
    totalLevels: 12,
    cardBg: 'from-[#EEF2FF] via-white to-white',
    cardBorder: 'border-[#A5B4FC]',
    headerBg: 'bg-[#312E81]',
    buttonBg: 'bg-[#4F46E5] hover:bg-[#4338CA]',
    icon: <Headphones className="w-5 h-5 text-[#C7D2FE]" />,
    previewTiles: [
      { emoji: '🧠', label: 'Memori' },
      { emoji: '🔢', label: 'Hitung' },
      { emoji: '💡', label: 'Nalar' },
      { emoji: '🌙', label: 'Adab' },
    ],
  },
  {
    id: 'english_kids',
    title: 'English for Kids',
    tagline: 'Kartu kosakata bersuara & kuis 3 level tiap kategori',
    group: 'bahasa',
    totalLevels: 18,
    cardBg: 'from-[#F5F3FF] via-white to-white',
    cardBorder: 'border-[#C4B5FD]',
    headerBg: 'bg-[#4C1D95]',
    buttonBg: 'bg-[#7C3AED] hover:bg-[#6D28D9]',
    icon: <Languages className="w-5 h-5 text-[#DDD6FE]" />,
    previewTiles: [
      { emoji: '🏃', label: 'Verbs' },
      { emoji: '🦁', label: 'Animals' },
      { emoji: '🍓', label: 'Fruits' },
      { emoji: '🚗', label: 'Vehicles' },
    ],
  },
  {
    id: 'belajar_coding',
    title: 'Ayo Belajar Coding',
    tagline: 'Susun blok panah arah agar karakter sampai tujuan',
    group: 'alam_coding',
    totalLevels: 12,
    cardBg: 'from-[#FFEDD5]/85 via-white to-white',
    cardBorder: 'border-[#FDBA74]',
    headerBg: 'bg-[#7C2D12]',
    buttonBg: 'bg-[#EA580C] hover:bg-[#C2410C]',
    icon: <Code2 className="w-5 h-5 text-[#FED7AA]" />,
    previewTiles: [
      { emoji: '🦌', label: 'Kancil' },
      { emoji: '🚀', label: 'Roket' },
      { emoji: '🐰', label: 'Kelinci' },
      { emoji: '🤖', label: 'Robot' },
    ],
  },
  {
    id: 'bahasa_arab',
    title: 'Bahasa Arab Anak',
    tagline: 'Huruf hijaiyah, kosakata Arab bersuara & kuis 3 level',
    group: 'bahasa',
    totalLevels: 18,
    cardBg: 'from-[#E0F2FE] via-white to-white',
    cardBorder: 'border-[#7DD3FC]',
    headerBg: 'bg-[#0369A1]',
    buttonBg: 'bg-[#0284C7] hover:bg-[#0369A1]',
    icon: <BookOpen className="w-5 h-5 text-[#BAE6FD]" />,
    previewTiles: [
      { emoji: '📖', label: 'Hijaiyah' },
      { emoji: '🦁', label: 'الحيوانات' },
      { emoji: '🍎', label: 'الفواكه' },
      { emoji: '🏠', label: 'الأشياء' },
    ],
  },
  {
    id: 'keranjang_gizi',
    title: 'Keranjang Gizi Anak',
    tagline: 'Pilah makanan bergizi vs camilan tinggi gula',
    group: 'islami_hidup',
    totalLevels: 3,
    cardBg: 'from-[#FEF9C3]/75 via-white to-white',
    cardBorder: 'border-[#FDE047]',
    headerBg: 'bg-[#14532D]',
    buttonBg: 'bg-[#16A34A] hover:bg-[#15803D]',
    icon: <ShoppingBasket className="w-5 h-5 text-[#BBF7D0]" />,
    previewTiles: [
      { emoji: '🥚', label: 'Telur' },
      { emoji: '🥦', label: 'Brokoli' },
      { emoji: '🍎', label: 'Apel' },
      { emoji: '🥛', label: 'Susu' },
    ],
  },

  // 10 NEW STIMULATION GAMES!
  {
    id: 'gunting_ceria',
    title: 'Gunting Ceria',
    tagline: 'Latih motorik halus dengan menggunting garis lurus sampai lingkaran',
    group: 'motorik_seni',
    totalLevels: 6,
    cardBg: 'from-[#FFFBEB] via-white to-white',
    cardBorder: 'border-[#FCD34D]',
    headerBg: 'bg-[#92400E]',
    buttonBg: 'bg-[#D97706] hover:bg-[#B45309]',
    icon: <Scissors className="w-5 h-5 text-[#FDE68A]" />,
    previewTiles: [
      { emoji: '✂️', label: 'Lurus' },
      { emoji: '⚡', label: 'Zig-Zag' },
      { emoji: '🌊', label: 'Ombak' },
      { emoji: '⭕', label: 'Lingkaran' },
    ],
  },
  {
    id: 'tebak_gambar',
    title: 'Tebak Gambar Misteri',
    tagline: 'Buka kotak angka sedikit mungkin untuk menebak gambar tersembunyi',
    group: 'otak',
    totalLevels: 12,
    cardBg: 'from-[#E0F2FE] via-white to-white',
    cardBorder: 'border-[#38BDF8]',
    headerBg: 'bg-[#075985]',
    buttonBg: 'bg-[#0284C7] hover:bg-[#0369A1]',
    icon: <Eye className="w-5 h-5 text-[#BAE6FD]" />,
    previewTiles: [
      { emoji: '🐘', label: 'Hewan' },
      { emoji: '🍓', label: 'Buah' },
      { emoji: '🚀', label: 'Benda' },
      { emoji: '🌈', label: 'Alam' },
    ],
  },
  {
    id: 'jiplak_garis',
    title: 'Jiplak Garis & Huruf',
    tagline: 'Latihan pra-menulis menebalkan garis, angka, huruf & hijaiyah',
    group: 'motorik_seni',
    totalLevels: 8,
    cardBg: 'from-[#F0F9FF] via-white to-white',
    cardBorder: 'border-[#7DD3FC]',
    headerBg: 'bg-[#1E3A8A]',
    buttonBg: 'bg-[#2563EB] hover:bg-[#1D4ED8]',
    icon: <PenTool className="w-5 h-5 text-[#BFDBFE]" />,
    previewTiles: [
      { emoji: '〰️', label: 'Garis' },
      { emoji: '🅰️', label: 'Huruf' },
      { emoji: '3️⃣', label: 'Angka' },
      { emoji: 'ب', label: 'Hijaiyah' },
    ],
  },
  {
    id: 'mewarnai_ceria',
    title: 'Mewarnai Kanvas Ceria',
    tagline: 'Warnai gambar rumah, kupu-kupu, roket, ikan, bunga & masjid',
    group: 'motorik_seni',
    totalLevels: 6,
    cardBg: 'from-[#FCE7F3]/80 via-white to-white',
    cardBorder: 'border-[#F9A8D4]',
    headerBg: 'bg-[#9D174D]',
    buttonBg: 'bg-[#DB2777] hover:bg-[#BE185D]',
    icon: <Paintbrush className="w-5 h-5 text-[#FBCFE8]" />,
    previewTiles: [
      { emoji: '🏠', label: 'Rumah' },
      { emoji: '🦋', label: 'Kupu' },
      { emoji: '🚀', label: 'Roket' },
      { emoji: '🕌', label: 'Masjid' },
    ],
  },
  {
    id: 'piano_melodi',
    title: 'Piano & Melodi Anak',
    tagline: 'Bermain nada Do–Re–Mi & ikuti cahaya lagu anak populer',
    group: 'sensori',
    totalLevels: 6,
    cardBg: 'from-[#F5F3FF] via-white to-white',
    cardBorder: 'border-[#A78BFA]',
    headerBg: 'bg-[#5B21B6]',
    buttonBg: 'bg-[#7C3AED] hover:bg-[#6D28D9]',
    icon: <Music className="w-5 h-5 text-[#DDD6FE]" />,
    previewTiles: [
      { emoji: '🎹', label: 'Bebas' },
      { emoji: '⭐', label: 'Bintang' },
      { emoji: '🌈', label: 'Pelangi' },
      { emoji: '🎵', label: 'Melodi' },
    ],
  },
  {
    id: 'tebak_suara',
    title: 'Tebak Suara Hewan & Benda',
    tagline: 'Asah pendengaran menebak suara kucing, bebek, kereta & jam',
    group: 'sensori',
    totalLevels: 9,
    cardBg: 'from-[#E0F2FE] via-white to-white',
    cardBorder: 'border-[#7DD3FC]',
    headerBg: 'bg-[#0C4A6E]',
    buttonBg: 'bg-[#0EA5E9] hover:bg-[#0284C7]',
    icon: <Volume2 className="w-5 h-5 text-[#BAE6FD]" />,
    previewTiles: [
      { emoji: '🐱', label: 'Meong' },
      { emoji: '🐄', label: 'Moo' },
      { emoji: '🚂', label: 'Kereta' },
      { emoji: '⏰', label: 'Jam' },
    ],
  },
  {
    id: 'gelembung_fokus',
    title: 'Pecahkan Gelembung Fokus',
    tagline: 'Latih koordinasi mata-tangan menangkap target warna, angka & huruf',
    group: 'sensori',
    totalLevels: 6,
    cardBg: 'from-[#ECFEFF] via-white to-white',
    cardBorder: 'border-[#67E8F9]',
    headerBg: 'bg-[#155E75]',
    buttonBg: 'bg-[#0891B2] hover:bg-[#0E7490]',
    icon: <Sparkles className="w-5 h-5 text-[#A5F3FC]" />,
    previewTiles: [
      { emoji: '🫧', label: 'Warna' },
      { emoji: '5️⃣', label: 'Angka' },
      { emoji: '🔤', label: 'Huruf' },
      { emoji: '⭐', label: 'Bintang' },
    ],
  },
  {
    id: 'rakit_puzzle',
    title: 'Rakit Puzzle Gambar',
    tagline: 'Susun urutan gambar siklus hujan, kupu-kupu, buah & tata surya',
    group: 'otak',
    totalLevels: 6,
    cardBg: 'from-[#FEF9C3]/80 via-white to-white',
    cardBorder: 'border-[#FDE047]',
    headerBg: 'bg-[#854D0E]',
    buttonBg: 'bg-[#CA8A04] hover:bg-[#A16207]',
    icon: <Puzzle className="w-5 h-5 text-[#FEF08A]" />,
    previewTiles: [
      { emoji: '☀️', label: 'Langit' },
      { emoji: '🌧️', label: 'Hujan' },
      { emoji: '🦋', label: 'Kupu' },
      { emoji: '🪐', label: 'Angkasa' },
    ],
  },
  {
    id: 'tebak_emosi',
    title: 'Tebak Emosi & Empati',
    tagline: 'Kenali perasaan senang, sedih, marah & sikap peduli sesama',
    group: 'islami_hidup',
    totalLevels: 8,
    cardBg: 'from-[#FCE7F3]/75 via-white to-white',
    cardBorder: 'border-[#F9A8D4]',
    headerBg: 'bg-[#831843]',
    buttonBg: 'bg-[#BE185D] hover:bg-[#9D174D]',
    icon: <HeartHandshake className="w-5 h-5 text-[#FBCFE8]" />,
    previewTiles: [
      { emoji: '😄', label: 'Senang' },
      { emoji: '😢', label: 'Sedih' },
      { emoji: '🥰', label: 'Bangga' },
      { emoji: '🤝', label: 'Peduli' },
    ],
  },
  {
    id: 'kemandirian_anak',
    title: 'Sikat Gigi & Kemandirian',
    tagline: 'Biasakan sikat gigi, cuci tangan, rapikan mainan & tidur tepat waktu',
    group: 'islami_hidup',
    totalLevels: 6,
    cardBg: 'from-[#ECFDF5] via-white to-white',
    cardBorder: 'border-[#6EE7B7]',
    headerBg: 'bg-[#065F46]',
    buttonBg: 'bg-[#10B981] hover:bg-[#059669]',
    icon: <Smile className="w-5 h-5 text-[#A7F3D0]" />,
    previewTiles: [
      { emoji: '🪥', label: 'Sikat Gigi' },
      { emoji: '🧼', label: 'Cuci Tangan' },
      { emoji: '🧸', label: 'Rapikan' },
      { emoji: '🎒', label: 'Tas' },
    ],
  },
];

const TOTAL_LEVELS_ALL = GAME_CATALOG.reduce((sum, g) => sum + g.totalLevels, 0);

const FILTERS: { id: FilterGroup; label: string }[] = [
  { id: 'semua', label: 'Semua Game (19)' },
  { id: 'motorik_seni', label: 'Motorik & Seni' },
  { id: 'otak', label: 'Otak & Logika' },
  { id: 'sensori', label: 'Musik & Sensori' },
  { id: 'bahasa', label: 'Bahasa' },
  { id: 'islami_hidup', label: 'Islami & Kemandirian' },
  { id: 'alam_coding', label: 'Alam & Coding' },
];

export const KidsGamesSection: React.FC<KidsGamesSectionProps> = ({
  gameScores,
  onSaveGameScore,
}) => {
  const [activeGame, setActiveGame] = useState<GameId>('lobby');
  const [filter, setFilter] = useState<FilterGroup>('semua');
  const [muted, setMuted] = useState(false);
  const [levelProgress, setLevelProgress] = useState<LevelProgressMap>(() => loadLevelProgress());

  const handleCompleteLevel = (gameKey: string) => async (levelId: string, score: number, stars: number) => {
    const nextProgress = saveLevelStars(levelProgress, gameKey, levelId, stars);
    setLevelProgress(nextProgress);
    const totalStarsForGame = countTotalStarsForGame(nextProgress, gameKey);
    await onSaveGameScore(gameKey, score, totalStarsForGame);
  };

  const grandTotalStars = useMemo(() => {
    const localStars = Object.keys(levelProgress).reduce(
      (sum, k) => sum + countTotalStarsForGame(levelProgress, k),
      0
    );
    const cloudStars = Object.values(gameScores).reduce((sum, g) => sum + (g.stars || 0), 0);
    return Math.max(localStars, cloudStars);
  }, [levelProgress, gameScores]);

  const grandTotalLevelsDone = useMemo(
    () => GAME_CATALOG.reduce((sum, g) => sum + countCompletedLevels(levelProgress, g.id), 0),
    [levelProgress]
  );

  const visibleCatalog = useMemo(
    () => (filter === 'semua' ? GAME_CATALOG : GAME_CATALOG.filter((g) => g.group === filter)),
    [filter]
  );

  const activeMeta = GAME_CATALOG.find((g) => g.id === activeGame);

  const openGame = (id: GameId) => {
    stopSpeaking();
    sfx.tap(muted);
    setActiveGame(id);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-white via-[#F0F9FF] to-[#FEF9C3]/80 border border-[#CFE7FB] rounded-[28px] p-6 sm:p-7 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <img
              src="/src/assets/images/game_mascot_star_1797433122449.jpg"
              alt="Maskot Bintang Anak Hebat"
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#FDE047] shadow-sm shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#D97706]">
                Stimulasi Lengkap Anak Usia Dini · {GAME_CATALOG.length} Game · {TOTAL_LEVELS_ALL} Level
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#14283C] text-balance mt-0.5">
                {activeMeta ? activeMeta.title : 'Taman Game Edukasi Anak'}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] mt-1">
                {activeMeta
                  ? activeMeta.tagline
                  : 'Otak kiri & kanan, motorik halus, gunting, tebak gambar, musik, bahasa, hingga kemandirian.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="bg-gradient-to-br from-[#FEF9C3] to-[#FFFBEB] border border-[#FDE047] rounded-2xl px-4 py-2 flex items-center gap-2.5">
              <Star className="w-5 h-5 text-[#D97706] fill-[#FBBF24]" />
              <div>
                <p className="text-[11px] font-bold text-[#92400E] leading-none">Bintang</p>
                <p className="text-base font-bold font-mono-num text-[#78350F]">{grandTotalStars}</p>
              </div>
            </div>

            <div className="bg-white border border-[#CFE7FB] rounded-2xl px-4 py-2">
              <p className="text-[11px] font-bold text-[#0369A1] leading-none">Level Selesai</p>
              <p className="text-base font-bold font-mono-num text-[#14283C]">
                {grandTotalLevelsDone} / {TOTAL_LEVELS_ALL}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!muted) stopSpeaking();
                setMuted((m) => !m);
              }}
              className="p-3 rounded-2xl bg-white border border-[#DCEBFA] hover:bg-[#F0F9FF] text-[#334155] transition-colors cursor-pointer"
              aria-label={muted ? 'Nyalakan suara game' : 'Matikan suara game'}
            >
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>

            {activeGame !== 'lobby' && (
              <button
                type="button"
                onClick={() => openGame('lobby')}
                className="px-4 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" /> Semua Game
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lobby View */}
      {activeGame === 'lobby' && (
        <div className="space-y-5">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#CFE7FB] rounded-2xl w-fit">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => { sfx.tap(muted); setFilter(f.id); }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  filter === f.id
                    ? 'bg-[#0284C7] text-white shadow-2xs'
                    : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0369A1]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Game Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCatalog.map((game) => {
              const done = countCompletedLevels(levelProgress, game.id);
              const stars = countTotalStarsForGame(levelProgress, game.id);
              const pct = Math.min(100, Math.round((done / game.totalLevels) * 100));

              return (
                <div
                  key={game.id}
                  className={`bg-gradient-to-b ${game.cardBg} border ${game.cardBorder} rounded-[28px] overflow-hidden shadow-[0_12px_28px_-16px_rgba(20,40,60,0.16)] flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200`}
                >
                  <div>
                    <div className={`${game.headerBg} px-4 py-3 flex items-center justify-between text-white`}>
                      <div className="flex items-center gap-2 min-w-0">
                        {game.icon}
                        <span className="font-bold text-sm truncate">{game.title}</span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold font-mono-num text-[#FDE047] shrink-0">
                        <Star className="w-3.5 h-3.5 fill-[#FDE047]" />
                        {stars}
                      </span>
                    </div>

                    <div className="p-4 space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        {game.previewTiles.map((tile) => (
                          <div
                            key={tile.label}
                            className="bg-white/95 border border-[#E2E8F0] rounded-xl px-2.5 py-2 flex items-center gap-2"
                          >
                            <span className="text-lg">{tile.emoji}</span>
                            <span className="text-xs font-bold text-[#14283C] truncate">{tile.label}</span>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs text-[#475569] leading-relaxed">{game.tagline}</p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#475569]">
                        <span>Progres Level</span>
                        <span className="font-mono-num text-[#14283C]">
                          {done} / {game.totalLevels}
                        </span>
                      </div>
                      <div className="h-2 bg-[#E2E8F0]/80 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0284C7] rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openGame(game.id)}
                      className={`w-full py-3 rounded-xl ${game.buttonBg} text-white font-bold text-sm transition-colors cursor-pointer shadow-xs`}
                    >
                      Mainkan ({game.totalLevels} Level)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Original 9 Games */}
      {activeGame === 'taman_otak' && <TamanOtakCilikGame muted={muted} levelMap={levelProgress.taman_otak || {}} onCompleteLevel={handleCompleteLevel('taman_otak')} />}
      {activeGame === 'petualangan_hitung' && <PetualanganHitungGame muted={muted} levelMap={levelProgress.petualangan_hitung || {}} onCompleteLevel={handleCompleteLevel('petualangan_hitung')} />}
      {activeGame === 'jelajah_alam' && <JelajahAlamGame muted={muted} levelMap={levelProgress.jelajah_alam || {}} onCompleteLevel={handleCompleteLevel('jelajah_alam')} />}
      {activeGame === 'wudhu_sholat' && <AyoWudhuSholatGame muted={muted} levelMap={levelProgress.wudhu_sholat || {}} onCompleteLevel={handleCompleteLevel('wudhu_sholat')} />}
      {activeGame === 'flash_listening' && <FlashCardListeningGame muted={muted} levelMap={levelProgress.flash_listening || {}} onCompleteLevel={handleCompleteLevel('flash_listening')} />}
      {activeGame === 'english_kids' && <EnglishAndArabicGame language="en" muted={muted} levelMap={levelProgress.english_kids || {}} onCompleteLevel={handleCompleteLevel('english_kids')} />}
      {activeGame === 'bahasa_arab' && <EnglishAndArabicGame language="ar" muted={muted} levelMap={levelProgress.bahasa_arab || {}} onCompleteLevel={handleCompleteLevel('bahasa_arab')} />}
      {activeGame === 'belajar_coding' && <AyoBelajarCodingGame muted={muted} levelMap={levelProgress.belajar_coding || {}} onCompleteLevel={handleCompleteLevel('belajar_coding')} />}
      {activeGame === 'keranjang_gizi' && <KeranjangGiziGame muted={muted} levelMap={levelProgress.keranjang_gizi || {}} onCompleteLevel={handleCompleteLevel('keranjang_gizi')} />}

      {/* 10 New Stimulation Games */}
      {activeGame === 'gunting_ceria' && <GuntingCeriaGame muted={muted} levelMap={levelProgress.gunting_ceria || {}} onCompleteLevel={handleCompleteLevel('gunting_ceria')} />}
      {activeGame === 'tebak_gambar' && <TebakGambarGame muted={muted} levelMap={levelProgress.tebak_gambar || {}} onCompleteLevel={handleCompleteLevel('tebak_gambar')} />}
      {activeGame === 'jiplak_garis' && <JiplakGarisGame muted={muted} levelMap={levelProgress.jiplak_garis || {}} onCompleteLevel={handleCompleteLevel('jiplak_garis')} />}
      {activeGame === 'mewarnai_ceria' && <MewarnaiCeriaGame muted={muted} levelMap={levelProgress.mewarnai_ceria || {}} onCompleteLevel={handleCompleteLevel('mewarnai_ceria')} />}
      {activeGame === 'piano_melodi' && <PianoMelodiGame muted={muted} levelMap={levelProgress.piano_melodi || {}} onCompleteLevel={handleCompleteLevel('piano_melodi')} />}
      {activeGame === 'tebak_suara' && <TebakSuaraGame muted={muted} levelMap={levelProgress.tebak_suara || {}} onCompleteLevel={handleCompleteLevel('tebak_suara')} />}
      {activeGame === 'gelembung_fokus' && <GelembungFokusGame muted={muted} levelMap={levelProgress.gelembung_fokus || {}} onCompleteLevel={handleCompleteLevel('gelembung_fokus')} />}
      {activeGame === 'rakit_puzzle' && <RakitPuzzleGame muted={muted} levelMap={levelProgress.rakit_puzzle || {}} onCompleteLevel={handleCompleteLevel('rakit_puzzle')} />}
      {activeGame === 'tebak_emosi' && <TebakEmosiGame muted={muted} levelMap={levelProgress.tebak_emosi || {}} onCompleteLevel={handleCompleteLevel('tebak_emosi')} />}
      {activeGame === 'kemandirian_anak' && <KemandirianAnakGame muted={muted} levelMap={levelProgress.kemandirian_anak || {}} onCompleteLevel={handleCompleteLevel('kemandirian_anak')} />}
    </div>
  );
};

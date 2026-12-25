import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCw,
  Search,
  Shuffle,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import {
  ACTIVITY_CARD_CATEGORIES,
  ACTIVITY_CARD_TONE_STYLES,
  ALL_ACTIVITY_CARDS,
  type ActivityCard,
  type ActivityCardCategoryId,
} from '../data/activityCardsData';

const STORAGE_KEY = 'momdadpintar_activity_cards_v1';
const PAGE_SIZE = 24;

interface SavedCardProgress {
  favorites: string[];
  mastered: string[];
}

function loadProgress(): SavedCardProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { favorites: [], mastered: [] };
    const parsed = JSON.parse(raw);
    return {
      favorites: Array.isArray(parsed?.favorites) ? parsed.favorites : [],
      mastered: Array.isArray(parsed?.mastered) ? parsed.mastered : [],
    };
  } catch {
    return { favorites: [], mastered: [] };
  }
}

function speakWord(text: string, lang: 'id-ID' | 'en-US') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = lang === 'en-US' ? 0.85 : 0.92;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech errors on unsupported browsers
  }
}

type ViewMode = 'galeri' | 'kuis';
type LangMode = 'both' | 'id' | 'en';
type StatusFilter = 'all' | 'favorite' | 'mastered';

interface QuizQuestion {
  target: ActivityCard;
  options: ActivityCard[];
  direction: 'en-to-id' | 'id-to-en';
}

function pickQuizQuestion(pool: ActivityCard[], excludeId?: string): QuizQuestion {
  const candidates = pool.length >= 4 ? pool : ALL_ACTIVITY_CARDS;
  const filtered = excludeId ? candidates.filter((c) => c.id !== excludeId) : candidates;
  const target = filtered[Math.floor(Math.random() * filtered.length)] || candidates[0];
  const distractors: ActivityCard[] = [];
  const usedIds = new Set<string>([target.id]);
  let guard = 0;
  while (distractors.length < 3 && guard < 120) {
    guard += 1;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (!usedIds.has(pick.id)) {
      usedIds.add(pick.id);
      distractors.push(pick);
    }
  }
  const options = [...distractors, target].sort(() => Math.random() - 0.5);
  return {
    target,
    options,
    direction: Math.random() > 0.5 ? 'en-to-id' : 'id-to-en',
  };
}

export const ActivityCardsSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('galeri');
  const [activeCategory, setActiveCategory] = useState<ActivityCardCategoryId | 'semua'>('semua');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [langMode, setLangMode] = useState<LangMode>('both');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [progress, setProgress] = useState<SavedCardProgress>(loadProgress);
  const [selectedCard, setSelectedCard] = useState<ActivityCard | null>(null);
  const [flippedSide, setFlippedSide] = useState<'front' | 'back'>('front');

  // Quiz state
  const [quizQuestion, setQuizQuestion] = useState<QuizQuestion>(() =>
    pickQuizQuestion(ALL_ACTIVITY_CARDS)
  );
  const [quizPickedId, setQuizPickedId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, statusFilter, searchQuery]);

  const favSet = useMemo(() => new Set(progress.favorites), [progress.favorites]);
  const masteredSet = useMemo(() => new Set(progress.mastered), [progress.mastered]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const card of ALL_ACTIVITY_CARDS) {
      map[card.category] = (map[card.category] || 0) + 1;
    }
    return map;
  }, []);

  const categoryMetaMap = useMemo(
    () => new Map(ACTIVITY_CARD_CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_ACTIVITY_CARDS.filter((card) => {
      if (activeCategory !== 'semua' && card.category !== activeCategory) return false;
      if (statusFilter === 'favorite' && !favSet.has(card.id)) return false;
      if (statusFilter === 'mastered' && !masteredSet.has(card.id)) return false;
      if (!q) return true;
      const meta = categoryMetaMap.get(card.category);
      return `${card.idWord} ${card.enWord} ${card.number} ${meta?.label || ''} ${meta?.enLabel || ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [activeCategory, statusFilter, searchQuery, favSet, masteredSet, categoryMetaMap]);

  const displayedCards = useMemo(
    () => filteredCards.slice(0, visibleCount),
    [filteredCards, visibleCount]
  );

  const featuredVisualCategories = useMemo(
    () => ACTIVITY_CARD_CATEGORIES.filter((c) => Boolean(c.image)),
    []
  );

  const toggleFavorite = (cardId: string) => {
    setProgress((prev) => {
      const exists = prev.favorites.includes(cardId);
      return {
        ...prev,
        favorites: exists ? prev.favorites.filter((id) => id !== cardId) : [...prev.favorites, cardId],
      };
    });
  };

  const toggleMastered = (cardId: string) => {
    setProgress((prev) => {
      const exists = prev.mastered.includes(cardId);
      return {
        ...prev,
        mastered: exists ? prev.mastered.filter((id) => id !== cardId) : [...prev.mastered, cardId],
      };
    });
  };

  const openCardModal = (card: ActivityCard) => {
    setSelectedCard(card);
    setFlippedSide('front');
  };

  const handleOpenRandom = () => {
    const pool = filteredCards.length > 0 ? filteredCards : ALL_ACTIVITY_CARDS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openCardModal(pick);
  };

  const handleNavigateModal = (dir: -1 | 1) => {
    if (!selectedCard) return;
    const pool = filteredCards.length > 0 ? filteredCards : ALL_ACTIVITY_CARDS;
    const idx = pool.findIndex((c) => c.id === selectedCard.id);
    if (idx === -1) {
      openCardModal(pool[0]);
      return;
    }
    const nextIdx = (idx + dir + pool.length) % pool.length;
    openCardModal(pool[nextIdx]);
  };

  // Quiz pool respects active category
  const quizPool = useMemo(() => {
    if (activeCategory === 'semua') return ALL_ACTIVITY_CARDS;
    return ALL_ACTIVITY_CARDS.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const startNextQuiz = () => {
    setQuizPickedId(null);
    setQuizQuestion(pickQuizQuestion(quizPool, quizQuestion.target.id));
  };

  const handleQuizAnswer = (option: ActivityCard) => {
    if (quizPickedId) return;
    setQuizPickedId(option.id);
    setQuizTotal((t) => t + 1);
    if (option.id === quizQuestion.target.id) {
      setQuizScore((s) => s + 1);
      setQuizStreak((st) => st + 1);
      speakWord(quizQuestion.target.enWord, 'en-US');
    } else {
      setQuizStreak(0);
    }
  };

  useEffect(() => {
    if (viewMode === 'kuis') {
      setQuizPickedId(null);
      setQuizQuestion(pickQuizQuestion(quizPool));
    }
  }, [activeCategory, viewMode, quizPool]);

  const selectedMeta = selectedCard ? categoryMetaMap.get(selectedCard.category) : null;
  const masteredPct = Math.round((progress.mastered.length / ALL_ACTIVITY_CARDS.length) * 100);

  return (
    <div className="space-y-5">
      {/* Hero Banner with Generated Bilingual Flashcards Flatlay */}
      <div className="hero-navy-banner rounded-[28px] overflow-hidden text-white border border-white/15 grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#F9A8D4]">
              Kartu Pintar Dwi Bahasa · Indonesia &amp; Inggris
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-white">
              {ALL_ACTIVITY_CARDS.length} Activity Cards Siap Main Bersama MomDad
            </h2>
            <p className="text-xs sm:text-sm text-[#DCEBFA] leading-relaxed max-w-xl">
              Lengkapi kosakata buah hati dari benda di rumah, profesi, kendaraan, hewan, buah &amp; sayur, makanan, emosi, alam, olahraga, warna, hingga pakaian lengkap dengan suara &amp; ide aktivitas!
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5">
              <p className="text-lg font-bold font-mono-num text-[#7DD3FC]">
                {ALL_ACTIVITY_CARDS.length}
              </p>
              <p className="text-[10px] font-semibold text-white/80">Total Kartu</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5">
              <p className="text-lg font-bold font-mono-num text-[#F9A8D4]">
                {ACTIVITY_CARD_CATEGORIES.length}
              </p>
              <p className="text-[10px] font-semibold text-white/80">Kategori Tema</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5">
              <p className="text-lg font-bold font-mono-num text-[#A5F3FC]">
                {progress.mastered.length} ({masteredPct}%)
              </p>
              <p className="text-[10px] font-semibold text-white/80">Sudah Dikuasai</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5">
              <p className="text-lg font-bold font-mono-num text-[#FDE047]">
                {progress.favorites.length}
              </p>
              <p className="text-[10px] font-semibold text-white/80">Kartu Favorit</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setViewMode('galeri')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-all ${
                viewMode === 'galeri'
                  ? 'bg-gradient-to-r from-[#F9A8D4] to-[#7DD3FC] text-[#142442] shadow-md'
                  : 'bg-white/12 text-white hover:bg-white/20'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Galeri {ALL_ACTIVITY_CARDS.length} Kartu</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('kuis')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-all ${
                viewMode === 'kuis'
                  ? 'bg-gradient-to-r from-[#F9A8D4] to-[#7DD3FC] text-[#142442] shadow-md'
                  : 'bg-white/12 text-white hover:bg-white/20'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Kuis Tebak Kata</span>
            </button>
            <button
              type="button"
              onClick={handleOpenRandom}
              className="px-4 py-2.5 rounded-2xl bg-white/12 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-all"
            >
              <Shuffle className="w-4 h-4" />
              <span>Kartu Acak</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full overflow-hidden">
          <img
            src="/src/assets/images/flashcards_hero_banner_1797874169532.jpg"
            alt="Koleksi kartu belajar dwi bahasa Indonesia dan Inggris"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C2F57]/60 via-transparent to-transparent lg:block hidden" />
          <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#1C2F57]/85 backdrop-blur-xs text-[11px] font-bold text-white border border-white/20">
            Suara ID &amp; EN Aktif
          </div>
        </div>
      </div>

      {/* 4 Featured Visual Category Cards (3D Clay AI Illustrations) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {featuredVisualCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(isActive ? 'semua' : cat.id)}
              className={`rounded-[24px] overflow-hidden text-left border transition-all cursor-pointer group bg-white/90 shadow-[0_10px_24px_-14px_rgba(27,45,82,0.22)] hover:-translate-y-0.5 ${
                isActive ? 'ring-3 ring-[#EC4899] border-[#EC4899]' : 'border-white'
              }`}
            >
              <div className="relative h-32 w-full overflow-hidden bg-[#F0F9FF]">
                <img
                  src={cat.image}
                  alt={cat.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold text-[#142442] shadow-2xs">
                  {categoryCounts[cat.id] || 0} kartu
                </span>
              </div>
              <div className="p-3.5 space-y-0.5">
                <p className="text-sm font-bold text-[#142442] flex items-center justify-between gap-2">
                  <span className="truncate">{cat.label}</span>
                  <span className="text-[10px] font-bold text-[#DB2777] shrink-0">
                    {isActive ? 'Aktif' : 'Buka →'}
                  </span>
                </p>
                <p className="text-[11px] font-semibold text-[#64748B]">{cat.enLabel}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Category Filter Pills (All 11 Themes) */}
      <div className="bg-white/80 backdrop-blur-sm border border-white rounded-[24px] p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('semua')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeCategory === 'semua'
                ? 'bg-[#1C2F57] text-white shadow-xs'
                : 'bg-[#F1F5FF] text-[#334155] hover:bg-[#FCE7F3] hover:text-[#9D174D]'
            }`}
          >
            Semua ({ALL_ACTIVITY_CARDS.length})
          </button>
          {ACTIVITY_CARD_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] text-white shadow-xs'
                    : 'bg-[#F1F5FF] text-[#334155] hover:bg-[#E0F2FE] hover:text-[#0369A1]'
                }`}
              >
                <span aria-hidden="true">{cat.icon}</span>
                <span>{cat.label}</span>
                <span className={`text-[10px] font-mono-num ${active ? 'text-white/90' : 'text-[#64748B]'}`}>
                  {categoryCounts[cat.id] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {viewMode === 'galeri' && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[#E2EEF9]">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kata Indonesia, English, atau nomor (#12)..."
                className="w-full pl-9 pr-8 py-2 rounded-full bg-[#F6FAFF] border border-[#DCE6F5] text-xs font-semibold text-[#142442] placeholder:text-[#64748B]/75 focus:outline-none focus:ring-2 focus:ring-[#F472B6] focus:bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian kartu"
                  className="p-1 text-[#64748B] hover:text-[#142442] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'favorite', label: `Favorit (${progress.favorites.length})` },
                  { id: 'mastered', label: `Dikuasai (${progress.mastered.length})` },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatusFilter(st.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                    statusFilter === st.id
                      ? 'bg-[#1C2F57] text-white'
                      : 'bg-white border border-[#DCE6F5] text-[#475569] hover:bg-[#FCE7F3]'
                  }`}
                >
                  {st.label}
                </button>
              ))}

              <div className="inline-flex rounded-full bg-[#F1F5FF] p-0.5 border border-[#DCE6F5]">
                {(
                  [
                    { id: 'both', label: 'ID & EN' },
                    { id: 'id', label: 'ID' },
                    { id: 'en', label: 'EN' },
                  ] as const
                ).map((lm) => (
                  <button
                    key={lm.id}
                    type="button"
                    onClick={() => setLangMode(lm.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                      langMode === lm.id
                        ? 'bg-white text-[#DB2777] shadow-2xs'
                        : 'text-[#64748B] hover:text-[#142442]'
                    }`}
                  >
                    {lm.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mode: Gallery of 1.000 Activity Cards */}
      {viewMode === 'galeri' ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs font-semibold text-[#475569]">
              Menampilkan <strong className="font-mono-num text-[#142442]">{displayedCards.length}</strong> dari{' '}
              <strong className="font-mono-num text-[#142442]">{filteredCards.length}</strong> kartu
            </p>
            {filteredCards.length > PAGE_SIZE && displayedCards.length < filteredCards.length && (
              <button
                type="button"
                onClick={() => setVisibleCount(filteredCards.length)}
                className="text-xs font-bold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
              >
                Tampilkan Semua ({filteredCards.length})
              </button>
            )}
          </div>

          {displayedCards.length === 0 ? (
            <div className="bg-white/85 border border-white rounded-[26px] p-10 text-center space-y-2 shadow-xs">
              <p className="text-sm font-bold text-[#142442]">Tidak ada kartu yang cocok</p>
              <p className="text-xs text-[#64748B]">
                Ubah kata kunci pencarian atau pilih kategori lain di atas.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3.5">
              {displayedCards.map((card) => {
                const tone = ACTIVITY_CARD_TONE_STYLES[card.tone];
                const meta = categoryMetaMap.get(card.category);
                const isFav = favSet.has(card.id);
                const isMastered = masteredSet.has(card.id);

                return (
                  <div
                    key={card.id}
                    onClick={() => openCardModal(card)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openCardModal(card);
                      }
                    }}
                    className={`bg-gradient-to-br ${tone.card} border rounded-[22px] p-3 flex flex-col justify-between gap-2.5 shadow-[0_10px_22px_-16px_rgba(27,45,82,0.28)] hover:-translate-y-1 hover:shadow-[0_14px_26px_-14px_rgba(27,45,82,0.34)] transition-all cursor-pointer group`}
                  >
                    {/* Top row: number + fav/mastered */}
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono-num ${tone.badge}`}
                      >
                        #{String(card.number).padStart(3, '0')}
                      </span>
                      <div className="flex items-center gap-0.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(card.id);
                          }}
                          aria-label={isFav ? 'Hapus dari favorit' : 'Tambah ke favorit'}
                          className={`p-1 rounded-full cursor-pointer transition-colors ${
                            isFav ? 'text-[#EC4899]' : 'text-[#94A3B8] hover:text-[#EC4899]'
                          }`}
                        >
                          <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleMastered(card.id);
                          }}
                          aria-label={isMastered ? 'Batalkan dikuasai' : 'Tandai dikuasai'}
                          className={`p-1 rounded-full cursor-pointer transition-colors ${
                            isMastered ? 'text-[#059669]' : 'text-[#94A3B8] hover:text-[#059669]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Visual Illustration Stage */}
                    <div
                      className={`h-24 rounded-2xl bg-gradient-to-br ${tone.stage} flex items-center justify-center relative overflow-hidden border border-white/70`}
                    >
                      <span
                        className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-white/35"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute -bottom-3 -left-3 w-10 h-10 rounded-full bg-white/30"
                        aria-hidden="true"
                      />
                      <span
                        className="text-5xl leading-none select-none drop-shadow-sm group-hover:scale-110 transition-transform"
                        role="img"
                        aria-label={card.idWord}
                      >
                        {card.icon}
                      </span>
                    </div>

                    {/* Bilingual Labels */}
                    <div className="text-center space-y-0.5 min-w-0">
                      {(langMode === 'both' || langMode === 'id') && (
                        <p className="text-sm font-bold text-[#142442] leading-tight truncate">
                          {card.idWord}
                        </p>
                      )}
                      {(langMode === 'both' || langMode === 'en') && (
                        <p
                          className={`text-xs font-bold leading-tight truncate ${
                            langMode === 'en' ? 'text-[#142442] text-sm' : tone.text
                          }`}
                        >
                          {card.enWord}
                        </p>
                      )}
                      <p className="text-[10px] font-semibold text-[#64748B] truncate">
                        {meta?.label}
                      </p>
                    </div>

                    {/* Quick Audio Buttons */}
                    <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-white/70">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWord(card.idWord, 'id-ID');
                        }}
                        className="py-1 px-1.5 rounded-xl bg-white/80 hover:bg-white text-[10px] font-bold text-[#DB2777] inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>ID</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWord(card.enWord, 'en-US');
                        }}
                        className="py-1 px-1.5 rounded-xl bg-white/80 hover:bg-white text-[10px] font-bold text-[#0284C7] inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>EN</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {displayedCards.length < filteredCards.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] hover:brightness-105 text-white text-xs font-bold shadow-md cursor-pointer"
              >
                Tampilkan +{Math.min(PAGE_SIZE, filteredCards.length - displayedCards.length)} Kartu Lagi
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Mode: Interactive Bilingual Word Quiz */
        <div className="bg-white/90 border border-white rounded-[28px] p-6 sm:p-8 shadow-[0_14px_30px_-16px_rgba(27,45,82,0.22)] max-w-2xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#DB2777]">
                Kuis Seru Dwi Bahasa
              </p>
              <h3 className="text-xl font-bold text-[#142442]">
                {quizQuestion.direction === 'en-to-id'
                  ? 'Apa arti kata Inggris ini?'
                  : 'Apa bahasa Inggris dari kata ini?'}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-full bg-[#E0F2FE] text-[#0369A1] font-mono-num">
                Skor: {quizScore}/{quizTotal}
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#FCE7F3] text-[#BE185D] font-mono-num">
                Beruntun: {quizStreak}
              </span>
            </div>
          </div>

          <div className="rounded-[24px] bg-gradient-to-br from-[#E0F2FE] via-[#FCE7F3] to-[#EDE9FE] border border-white p-6 text-center space-y-3">
            <span className="text-7xl leading-none block select-none" role="img" aria-label="gambar kuis">
              {quizQuestion.target.icon}
            </span>
            <p className="text-2xl sm:text-3xl font-bold text-[#142442]">
              {quizQuestion.direction === 'en-to-id'
                ? quizQuestion.target.enWord
                : quizQuestion.target.idWord}
            </p>
            <button
              type="button"
              onClick={() =>
                speakWord(
                  quizQuestion.direction === 'en-to-id'
                    ? quizQuestion.target.enWord
                    : quizQuestion.target.idWord,
                  quizQuestion.direction === 'en-to-id' ? 'en-US' : 'id-ID'
                )
              }
              className="px-4 py-2 rounded-full bg-white text-xs font-bold text-[#0284C7] inline-flex items-center gap-1.5 shadow-2xs hover:bg-[#F0F9FF] cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Dengarkan Petunjuk</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quizQuestion.options.map((opt) => {
              const isCorrect = opt.id === quizQuestion.target.id;
              const isPicked = quizPickedId === opt.id;
              let btnStyle =
                'bg-[#F6FAFF] border-[#DCE6F5] text-[#142442] hover:bg-[#FCE7F3] hover:border-[#F9A8D4]';
              if (quizPickedId) {
                if (isCorrect) btnStyle = 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D]';
                else if (isPicked) btnStyle = 'bg-[#FFE4E6] border-[#F43F5E] text-[#881337]';
                else btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(quizPickedId)}
                  onClick={() => handleQuizAnswer(opt)}
                  className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 font-bold text-sm transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span className="text-2xl leading-none" aria-hidden="true">
                    {opt.icon}
                  </span>
                  <span>
                    {quizQuestion.direction === 'en-to-id' ? opt.idWord : opt.enWord}
                  </span>
                </button>
              );
            })}
          </div>

          {quizPickedId && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#E2EEF9]">
              <p className="text-sm font-bold text-[#142442]">
                {quizPickedId === quizQuestion.target.id
                  ? `Hebat sekali! ${quizQuestion.target.idWord} = ${quizQuestion.target.enWord}.`
                  : `Yuk ingat lagi: ${quizQuestion.target.idWord} = ${quizQuestion.target.enWord}.`}
              </p>
              <button
                type="button"
                onClick={startNextQuiz}
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span>Soal Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Interactive Large Flashcard Modal */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 bg-[#142442]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="bg-white rounded-[30px] max-w-md w-full overflow-hidden shadow-2xl border border-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-2.5 w-full bg-gradient-to-r from-[#EC4899] via-[#A78BFA] to-[#0EA5E9]" />
            <div className="p-6 space-y-5">
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#1C2F57] text-white text-[11px] font-bold font-mono-num">
                    #{String(selectedCard.number).padStart(3, '0')} / {ALL_ACTIVITY_CARDS.length}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      selectedMeta?.badgeBg || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {selectedMeta?.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  aria-label="Tutup kartu"
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#142442] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tap-to-Flip Giant Stage */}
              <button
                type="button"
                onClick={() => setFlippedSide((s) => (s === 'front' ? 'back' : 'front'))}
                className={`w-full rounded-[26px] p-6 bg-gradient-to-br ${
                  ACTIVITY_CARD_TONE_STYLES[selectedCard.tone].stage
                } border border-white text-center space-y-3 cursor-pointer relative shadow-inner transition-transform active:scale-[0.99]`}
              >
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/80 text-[10px] font-bold text-[#142442] inline-flex items-center gap-1">
                  <RotateCw className="w-3 h-3" />
                  <span>Balik</span>
                </span>

                <span
                  className="text-8xl leading-none block select-none drop-shadow-sm py-2"
                  role="img"
                  aria-label={selectedCard.idWord}
                >
                  {selectedCard.icon}
                </span>

                {flippedSide === 'front' ? (
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#DB2777]">
                      Bahasa Indonesia
                    </p>
                    <h3 className="text-3xl font-bold text-[#142442]">{selectedCard.idWord}</h3>
                    <p className="text-sm font-bold text-[#0284C7]">
                      English: {selectedCard.enWord}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                      English Word
                    </p>
                    <h3 className="text-3xl font-bold text-[#142442]">{selectedCard.enWord}</h3>
                    <p className="text-xs font-bold text-[#475569]">
                      Cara baca: /{selectedCard.pronunciation}/
                    </p>
                    <p className="text-sm font-bold text-[#DB2777]">
                      Indonesia: {selectedCard.idWord}
                    </p>
                  </div>
                )}
              </button>

              {/* Audio Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => speakWord(selectedCard.idWord, 'id-ID')}
                  className="py-3 px-4 rounded-2xl bg-[#FCE7F3] hover:bg-[#FBCFE8] text-[#9D174D] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Dengar Indonesia</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakWord(selectedCard.enWord, 'en-US')}
                  className="py-3 px-4 rounded-2xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0C4A6E] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Listen English</span>
                </button>
              </div>

              {/* Parent-Child Mini Activity Tip */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2EEF9] p-4 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#0284C7]">
                  Ide Aktivitas MomDad di Rumah
                </p>
                <p className="text-xs text-[#334155] leading-relaxed">{selectedCard.tip}</p>
              </div>

              {/* Status Toggles */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleFavorite(selectedCard.id)}
                  className={`py-2.5 rounded-2xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer border transition-colors ${
                    favSet.has(selectedCard.id)
                      ? 'bg-[#FCE7F3] border-[#EC4899] text-[#BE185D]'
                      : 'bg-white border-[#DCE6F5] text-[#475569]'
                  }`}
                >
                  <Star className={`w-4 h-4 ${favSet.has(selectedCard.id) ? 'fill-current' : ''}`} />
                  <span>{favSet.has(selectedCard.id) ? 'Favorit' : 'Simpan Favorit'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleMastered(selectedCard.id)}
                  className={`py-2.5 rounded-2xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer border transition-colors ${
                    masteredSet.has(selectedCard.id)
                      ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]'
                      : 'bg-white border-[#DCE6F5] text-[#475569]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{masteredSet.has(selectedCard.id) ? 'Sudah Bisa!' : 'Tandai Bisa'}</span>
                </button>
              </div>

              {/* Prev / Random / Next */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2EEF9]">
                <button
                  type="button"
                  onClick={() => handleNavigateModal(-1)}
                  className="px-4 py-2.5 rounded-xl bg-[#F1F5FF] hover:bg-[#E0F2FE] text-[#142442] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenRandom}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FCE7F3] hover:bg-[#FBCFE8] text-[#9D174D] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Acak</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigateModal(1)}
                  className="px-4 py-2.5 rounded-xl bg-[#1C2F57] hover:bg-[#253D6E] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

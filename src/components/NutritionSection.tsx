import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  RotateCcw,
  Search,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import {
  DAILY_NUTRITION_CHECKLIST,
  HEALTHY_RECIPES,
  MPASI_AGE_FILTERS,
  MPASI_CATEGORIES,
  NUTRITION_STAGE_GUIDES,
  type HealthyRecipe,
  type MpasiAgeGroup,
  type MpasiCategory,
} from '../data/nutritionAndWhoData';

const FAVORITES_STORAGE_KEY = 'momdadpintar_favorite_recipes_v1';

interface NutritionSectionProps {
  completedMealIds: string[];
  onToggleMeal: (mealId: string) => void;
}

export const NutritionSection: React.FC<NutritionSectionProps> = ({
  completedMealIds,
  onToggleMeal,
}) => {
  const [selectedStageId, setSelectedStageId] = useState(NUTRITION_STAGE_GUIDES[1].id);
  const [activeRecipe, setActiveRecipe] = useState<HealthyRecipe | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [ageFilter, setAgeFilter] = useState<MpasiAgeGroup | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<MpasiCategory | 'all'>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, number[]>>({});
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  const activeStage = useMemo(
    () => NUTRITION_STAGE_GUIDES.find((g) => g.id === selectedStageId) ?? NUTRITION_STAGE_GUIDES[0],
    [selectedStageId]
  );

  const ageCounts = useMemo(() => {
    const counts: Record<string, number> = { all: HEALTHY_RECIPES.length };
    for (const r of HEALTHY_RECIPES) {
      if (r.ageGroup) {
        counts[r.ageGroup] = (counts[r.ageGroup] ?? 0) + 1;
      }
    }
    return counts;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    for (const r of HEALTHY_RECIPES) {
      const matchAge = ageFilter === 'all' || r.ageGroup === ageFilter;
      const matchFav = !onlyFavorites || favoriteIds.includes(r.id);
      if (!matchAge || !matchFav) continue;
      counts.all += 1;
      if (r.category) {
        counts[r.category] = (counts[r.category] ?? 0) + 1;
      }
    }
    return counts;
  }, [ageFilter, onlyFavorites, favoriteIds]);

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HEALTHY_RECIPES.filter((r) => {
      if (onlyFavorites && !favoriteIds.includes(r.id)) return false;
      if (ageFilter !== 'all' && r.ageGroup !== ageFilter) return false;
      if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.benefitTag.toLowerCase().includes(q) ||
        r.ageTarget.toLowerCase().includes(q) ||
        (r.category && r.category.toLowerCase().includes(q)) ||
        (r.bookNo !== undefined && `#${r.bookNo}`.includes(q)) ||
        r.keyNutrients.some((n) => n.toLowerCase().includes(q)) ||
        r.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, ageFilter, categoryFilter, onlyFavorites, favoriteIds]);

  const activeRecipeIndex = useMemo(() => {
    if (!activeRecipe) return -1;
    return filteredRecipes.findIndex((r) => r.id === activeRecipe.id);
  }, [activeRecipe, filteredRecipes]);

  useEffect(() => {
    if (!activeRecipe) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveRecipe(null);
      } else if (e.key === 'ArrowRight' && activeRecipeIndex >= 0 && activeRecipeIndex < filteredRecipes.length - 1) {
        setActiveRecipe(filteredRecipes[activeRecipeIndex + 1]);
      } else if (e.key === 'ArrowLeft' && activeRecipeIndex > 0) {
        setActiveRecipe(filteredRecipes[activeRecipeIndex - 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeRecipe, activeRecipeIndex, filteredRecipes]);

  const isFavoriteActive = activeRecipe ? favoriteIds.includes(activeRecipe.id) : false;
  const activeCheckedIngredients = activeRecipe ? (checkedIngredients[activeRecipe.id] ?? []) : [];
  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    ageFilter !== 'all' ||
    categoryFilter !== 'all' ||
    onlyFavorites;

  const toggleFavorite = (recipeId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]
    );
  };

  const toggleIngredient = (recipeId: string, index: number) => {
    setCheckedIngredients((prev) => {
      const current = prev[recipeId] ?? [];
      const next = current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index];
      return { ...prev, [recipeId]: next };
    });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setAgeFilter('all');
    setCategoryFilter('all');
    setOnlyFavorites(false);
  };

  const mealDoneCount = DAILY_NUTRITION_CHECKLIST.filter((m) =>
    completedMealIds.includes(m.id)
  ).length;

  return (
    <div className="space-y-6">
      {/* Hero & Daily Nutrition Checklist Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white border border-[#CFE7FB] rounded-[28px] overflow-hidden shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] flex flex-col">
          <div className="h-56 bg-[#FEF9C3]">
            <img
              src="/src/assets/images/nutrition_healthy_meal_1797433124690.jpg"
              alt="Piring makan sehat anak penuh sayur warna-warni, protein, dan buah"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between bg-gradient-to-b from-white to-[#F8FCFF]">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#059669] mb-1">
                Gizi Seimbang &amp; MPASI Ceria
              </p>
              <h2 className="text-2xl font-bold text-[#14283C]">
                Nutrisi Hebat untuk Tumbuh Optimal
              </h2>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                Protein hewani, zat besi, lemak sehat, dan buah-sayur segar membantu perkembangan otak, tinggi badan optimal, serta imunitas anak usia 0–6 tahun.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-[#E2EEF9] flex items-center justify-between text-xs">
              <span className="font-semibold text-[#475569]">Prinsip Utama</span>
              <span className="font-bold text-[#0284C7]">100% Real Food · Minim Gula/Garam</span>
            </div>
          </div>
        </div>

        {/* Daily "Isi Piringku" Checklist */}
        <div className="lg:col-span-7 bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 text-[#0284C7] mb-1">
                  <Utensils className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wide">Checklist Gizi Harian Anak</span>
                </div>
                <h3 className="text-xl font-bold text-[#14283C]">
                  Sudahkah Menu Hari Ini Lengkap?
                </h3>
              </div>
              <div className="bg-gradient-to-br from-[#DCFCE7] to-[#ECFDF5] border border-[#86EFAC] rounded-2xl px-4 py-2 text-right shrink-0 shadow-2xs">
                <p className="text-xs font-semibold text-[#047857]">Pemenuhan</p>
                <p className="text-lg font-bold font-mono-num text-[#065F46]">
                  {mealDoneCount} / {DAILY_NUTRITION_CHECKLIST.length}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {DAILY_NUTRITION_CHECKLIST.map((item) => {
                const checked = completedMealIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleMeal(item.id)}
                    className={`w-full text-left flex items-start gap-3.5 p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#ECFDF5]/70 border-[#6EE7B7]'
                        : 'bg-[#F8FBFF] border-[#E2E8F0] hover:border-[#7DD3FC]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        checked
                          ? 'bg-[#059669] border-[#059669] text-white'
                          : 'bg-white border-[#CBD5E1] text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#172A3A]">{item.title}</p>
                      <p className="text-xs text-[#64748B] mt-0.5">{item.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Age-Based MPASI & Meal Guidelines */}
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-[#14283C]">
              Panduan Tekstur, Porsi &amp; Frekuensi Makan Sesuai Usia
            </h3>
            <p className="text-xs text-[#64748B] mt-1">
              Pilih rentang usia si kecil untuk melihat anjuran pemberian makan harian.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {NUTRITION_STAGE_GUIDES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedStageId(g.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ${
                  selectedStageId === g.id
                    ? 'bg-[#0284C7] border-[#0284C7] text-white shadow-xs'
                    : 'bg-[#F8FBFF] border-[#DCEBFA] text-[#475569] hover:bg-[#E0F2FE]/60'
                }`}
              >
                {g.ageLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl p-4">
            <p className="text-xs font-bold text-[#0369A1] mb-1">Tekstur Makanan</p>
            <p className="text-sm font-medium text-[#0C4A6E]">{activeStage.texture}</p>
          </div>
          <div className="bg-[#FEF9C3]/70 border border-[#FDE68A] rounded-2xl p-4">
            <p className="text-xs font-bold text-[#B45309] mb-1">Frekuensi Harian</p>
            <p className="text-sm font-medium text-[#78350F]">{activeStage.frequency}</p>
          </div>
          <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4">
            <p className="text-xs font-bold text-[#047857] mb-1">Porsi Anjuran</p>
            <p className="text-sm font-medium text-[#065F46]">{activeStage.portion}</p>
          </div>
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-4">
            <p className="text-xs font-bold text-[#475569] mb-1">Fokus Nutrisi</p>
            <p className="text-sm text-[#334155] leading-relaxed">{activeStage.keyFocus}</p>
          </div>
        </div>
      </div>

      {/* Healthy Recipes & Complete MPASI Library */}
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-7 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-5">
        {/* Library Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#D97706] mb-1">
              <ChefHat className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wide">
                Koleksi Resep MPASI &amp; Menu Anak
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#14283C]">
              {HEALTHY_RECIPES.length} Resep MPASI &amp; Menu Bergizi
            </h3>
            <p className="text-xs text-[#64748B] mt-1 inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
              <span>
                Lengkap 102 resep dari <em>Buku Pintar 365 Hari MPASI Terlengkap</em> (6–18 bulan) &amp; 5 menu pilihan MomDad.
              </span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 lg:w-[400px]">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari judul, bahan, atau gizi..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F8FBFF] border border-[#CFE7FB] text-sm text-[#14283C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 focus:border-[#0284C7]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#14283C] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer shrink-0 ${
                onlyFavorites
                  ? 'bg-[#FFE4E6] border-[#FB7185] text-[#BE123C]'
                  : 'bg-[#F8FBFF] border-[#CFE7FB] text-[#475569] hover:border-[#FDA4AF] hover:text-[#BE123C]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-[#E11D48] text-[#E11D48]' : ''}`} />
              <span>Favorit ({favoriteIds.length})</span>
            </button>
          </div>
        </div>

        {/* Age-Group Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {MPASI_AGE_FILTERS.map((f) => {
            const count = ageCounts[f.id] ?? 0;
            const active = ageFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setAgeFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0284C7] border-[#0284C7] text-white shadow-xs'
                    : 'bg-[#F8FBFF] border-[#DCEBFA] text-[#475569] hover:bg-[#E0F2FE]/60'
                }`}
              >
                {f.label}{' '}
                <span className={active ? 'text-[#BAE6FD]' : 'text-[#94A3B8]'}>({count})</span>
              </button>
            );
          })}
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#EDF5FC]">
          <span className="text-[11px] font-bold uppercase tracking-wide text-[#64748B] mr-1">
            Kategori:
          </span>
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#FCD34D]'
            }`}
          >
            Semua ({categoryCounts.all ?? 0})
          </button>
          {MPASI_CATEGORIES.map((cat) => {
            const count = categoryCounts[cat] ?? 0;
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(active ? 'all' : cat)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                    : count === 0
                      ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]'
                      : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#FCD34D]'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 text-[11px] font-bold text-[#0284C7] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filter</span>
            </button>
          )}
        </div>

        {/* Recipe Cards Grid */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="text-xs font-semibold text-[#64748B]">
              Menampilkan{' '}
              <span className="font-mono-num font-bold text-[#14283C]">
                {filteredRecipes.length}
              </span>{' '}
              dari {HEALTHY_RECIPES.length} resep ·{' '}
              <span className="text-[#0284C7]">Klik kartu untuk membuka bahan &amp; cara memasak</span>
            </p>
          </div>

          {filteredRecipes.length === 0 ? (
            <div className="bg-[#F8FBFF] border border-dashed border-[#BAE6FD] rounded-2xl p-8 text-center space-y-3">
              <p className="text-sm font-bold text-[#14283C]">
                Tidak ada resep yang cocok dengan filter ini.
              </p>
              <p className="text-xs text-[#64748B]">
                Coba ubah kata kunci pencarian, kategori, atau pilih rentang usia lain.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0284C7] text-white text-xs font-bold hover:bg-[#0369A1] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Tampilkan Semua Resep</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {filteredRecipes.map((rec) => {
                const fav = favoriteIds.includes(rec.id);
                const selected = activeRecipe?.id === rec.id;
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => setActiveRecipe(rec)}
                    className={`group w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                      selected
                        ? 'bg-gradient-to-br from-[#E0F2FE] to-[#F0F9FF] border-[#0284C7] shadow-sm'
                        : 'bg-white border-[#D5E9FB] hover:border-[#0284C7] hover:bg-[#F8FCFF] hover:shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {rec.bookNo !== undefined && (
                            <span className="font-mono-num font-bold text-[#0369A1] bg-[#E0F2FE] px-1.5 py-0.5 rounded-md shrink-0">
                              #{rec.bookNo}
                            </span>
                          )}
                          <span className="font-bold text-[#0284C7] truncate">{rec.ageTarget}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {fav && <Heart className="w-3.5 h-3.5 fill-[#E11D48] text-[#E11D48]" />}
                          <span className="inline-flex items-center gap-1 text-[#64748B]">
                            <Clock className="w-3 h-3" />
                            {rec.prepTime}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-[#14283C] leading-snug group-hover:text-[#0369A1] transition-colors">
                        {rec.title}
                      </p>
                      <p className="text-[11px] text-[#D97706] font-semibold mt-1">
                        {rec.benefitTag}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EDF5FC] text-[11px]">
                      <span className="text-[#64748B] truncate">{rec.category ?? 'Menu Anak'}</span>
                      <span className="inline-flex items-center gap-0.5 font-bold text-[#0284C7] shrink-0 group-hover:translate-x-0.5 transition-transform">
                        <span>Lihat Resep</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recipe Detail Modal */}
      {activeRecipe && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0F172A]/55 backdrop-blur-xs"
          onClick={() => setActiveRecipe(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="recipe-modal-title"
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] bg-white border border-[#CFE7FB] rounded-[28px] shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-gradient-to-r from-[#F0F9FF] via-white to-[#FEFCE8] border-b border-[#E2EEF9] flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {activeRecipe.bookNo !== undefined && (
                    <span className="font-mono-num font-bold text-[#0369A1] bg-[#E0F2FE] border border-[#BAE6FD] px-2 py-0.5 rounded-lg">
                      No. Buku #{activeRecipe.bookNo}
                    </span>
                  )}
                  {activeRecipe.category && (
                    <span className="font-bold text-[#92400E] bg-[#FEF3C7] border border-[#FDE68A] px-2 py-0.5 rounded-lg">
                      {activeRecipe.category}
                    </span>
                  )}
                  <span className="font-bold text-[#059669]">{activeRecipe.ageTarget}</span>
                </div>
                <h3
                  id="recipe-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#14283C] leading-tight"
                >
                  {activeRecipe.title}
                </h3>
                <p className="text-xs font-semibold text-[#D97706]">{activeRecipe.benefitTag}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveRecipe(null)}
                aria-label="Tutup resep"
                className="p-2 rounded-xl bg-white border border-[#DCEBFA] text-[#475569] hover:text-[#14283C] hover:bg-[#F1F5F9] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-5 sm:p-7 overflow-y-auto space-y-5 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {activeRecipe.keyNutrients.map((nut) => (
                    <span
                      key={nut}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C4A6E] bg-[#F0F9FF] border border-[#BAE6FD] px-3 py-1 rounded-lg"
                    >
                      <Sparkles className="w-3 h-3 text-[#0284C7]" />
                      {nut}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(activeRecipe.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                      isFavoriteActive
                        ? 'bg-[#FFE4E6] border-[#FB7185] text-[#BE123C]'
                        : 'bg-white border-[#CBD5E1] text-[#475569] hover:border-[#FDA4AF] hover:text-[#BE123C]'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${isFavoriteActive ? 'fill-[#E11D48] text-[#E11D48]' : ''}`}
                    />
                    <span>{isFavoriteActive ? 'Tersimpan' : 'Favorit'}</span>
                  </button>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78350F] bg-[#FEF9C3] border border-[#FDE047] px-3 py-1.5 rounded-xl">
                    <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                    <span>{activeRecipe.prepTime}</span>
                  </div>
                </div>
              </div>

              {activeRecipe.note && (
                <div className="flex items-start gap-2.5 bg-[#FFFBEB] border border-[#FCD34D] rounded-2xl p-3.5 text-xs text-[#78350F] leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Catatan Gizi &amp; Buku: </span>
                    {activeRecipe.note}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h4 className="text-sm font-bold text-[#172A3A] flex items-center gap-1.5">
                      <Utensils className="w-4 h-4 text-[#0284C7]" />
                      <span>Bahan-Bahan</span>
                    </h4>
                    <span className="text-[11px] font-mono-num text-[#64748B]">
                      {activeCheckedIngredients.length}/{activeRecipe.ingredients.length} siap
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {activeRecipe.ingredients.map((ing, i) => {
                      const checked = activeCheckedIngredients.includes(i);
                      return (
                        <li key={i}>
                          <button
                            type="button"
                            onClick={() => toggleIngredient(activeRecipe.id, i)}
                            className={`w-full text-left flex items-start gap-2.5 text-sm rounded-xl px-3 py-2 border transition-colors cursor-pointer ${
                              checked
                                ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46] line-through'
                                : 'bg-[#F8FBFF] border-[#E2E8F0] text-[#334155] hover:border-[#7DD3FC]'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                                checked
                                  ? 'bg-[#059669] border-[#059669] text-white'
                                  : 'bg-white border-[#CBD5E1] text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{ing}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#172A3A] mb-3 flex items-center gap-1.5">
                    <ChefHat className="w-4 h-4 text-[#D97706]" />
                    <span>Cara Memasak</span>
                  </h4>
                  <ol className="space-y-3">
                    {activeRecipe.steps.map((step, i) => (
                      <li key={i} className="text-sm text-[#475569] leading-relaxed flex gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#FEF9C3] border border-[#FDE68A] text-[#92400E] font-mono-num font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* Modal Footer: Prev / Next / Close */}
            <div className="px-5 sm:px-6 py-3.5 bg-[#F8FBFF] border-t border-[#E2EEF9] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeRecipeIndex <= 0}
                  onClick={() => {
                    if (activeRecipeIndex > 0) setActiveRecipe(filteredRecipes[activeRecipeIndex - 1]);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border border-[#CFE7FB] bg-white text-[#14283C] hover:border-[#0284C7] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  disabled={activeRecipeIndex < 0 || activeRecipeIndex >= filteredRecipes.length - 1}
                  onClick={() => {
                    if (activeRecipeIndex >= 0 && activeRecipeIndex < filteredRecipes.length - 1) {
                      setActiveRecipe(filteredRecipes[activeRecipeIndex + 1]);
                    }
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border border-[#CFE7FB] bg-white text-[#14283C] hover:border-[#0284C7] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActiveRecipe(null)}
                className="px-4 py-1.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

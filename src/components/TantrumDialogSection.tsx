import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Heart,
  MessageCircleHeart,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {
  QUICK_CALM_STEPS,
  TANTRUM_CATEGORIES,
  TANTRUM_DIALOGS,
  type TantrumCategoryId,
} from '../data/tantrumDialogData';

const FAV_STORAGE_KEY = 'momdadpintar_tantrum_favs_v1';

function loadFavIds(): string[] {
  try {
    const raw = window.localStorage.getItem(FAV_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const TantrumDialogSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'fav' | TantrumCategoryId>('all');
  const [queryText, setQueryText] = useState('');
  const [favIds, setFavIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadFavIds() : []
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favIds));
    } catch {
      // Ignore quota issues.
    }
  }, [favIds]);

  const toggleFav = (id: string) => {
    setFavIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleCopy = async (id: string, situation: string, sayPhrase: string) => {
    const text = `Situasi: ${situation}\n\nKalimat untuk anak:\n${sayPhrase}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSpeak = (id: string, rawText: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    synth.cancel();

    if (speakingId === id) {
      setSpeakingId(null);
      return;
    }

    const clean = rawText.replace(/^["']|["']$/g, '');
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'id-ID';
    utter.rate = 0.88;
    utter.pitch = 1.02;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    synth.speak(utter);
  };

  const filteredDialogs = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return TANTRUM_DIALOGS.filter((item) => {
      if (selectedCategory === 'fav' && !favIds.includes(item.id)) return false;
      if (
        selectedCategory !== 'all' &&
        selectedCategory !== 'fav' &&
        item.category !== selectedCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.situation.toLowerCase().includes(q) ||
        item.sayPhrase.toLowerCase().includes(q) ||
        item.avoidPhrase.toLowerCase().includes(q) ||
        item.followUpAction.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, queryText, favIds]);

  const catLookup = useMemo(() => {
    const map = new Map<TantrumCategoryId, (typeof TANTRUM_CATEGORIES)[number]>();
    TANTRUM_CATEGORIES.forEach((c) => map.set(c.id, c));
    return map;
  }, []);

  return (
    <div className="space-y-6">
      {/* Header & 3-Step Quick Calm Banner */}
      <div className="bg-gradient-to-br from-[#1C2F57] via-[#243B6B] to-[#0F4C81] rounded-[28px] p-6 sm:p-8 text-white shadow-[0_16px_38px_-18px_rgba(28,47,87,0.5)] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F9A8D4]">
              <MessageCircleHeart className="w-4 h-4" />
              Panduan Ucapan Siap Pakai · {TANTRUM_DIALOGS.length} Dialog
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Kata-Kata Dialog Saat Anak Tantrum &amp; Marah
            </h2>
            <p className="text-sm text-[#DBEAFE] max-w-2xl">
              Kumpulan kalimat tenang, penuh empati, dan tetap tegas saat menghadapi emosi besar
              si kecil—langsung ucapkan, simpan favorit, atau salin untuk pasangan di rumah.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {QUICK_CALM_STEPS.map((s) => (
            <div
              key={s.step}
              className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-4 flex items-start gap-3"
            >
              <span className="w-7 h-7 rounded-xl bg-[#F472B6] text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                {s.step}
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">{s.title}</h3>
                <p className="text-xs text-[#E0F2FE] leading-relaxed mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="bg-white border border-[#FBCFE8] rounded-[24px] p-5 shadow-[0_12px_30px_-16px_rgba(219,39,119,0.14)] space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Cari situasi (mis. memukul, gadget, toko, rebutan, tidur, napas)..."
              className="w-full h-11 pl-10 pr-10 rounded-xl border border-[#DCEBFA] bg-[#F8FBFF] text-sm text-[#1C2F57] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
            {queryText && (
              <button
                type="button"
                aria-label="Hapus pencarian"
                onClick={() => setQueryText('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSelectedCategory(selectedCategory === 'fav' ? 'all' : 'fav')}
            className={`h-11 px-4 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedCategory === 'fav'
                ? 'bg-[#DB2777] border-[#DB2777] text-white'
                : 'bg-[#FCE7F3] border-[#F9A8D4] text-[#9D174D] hover:bg-[#FBCFE8]'
            }`}
          >
            <Heart className={`w-4 h-4 ${selectedCategory === 'fav' ? 'fill-current' : ''}`} />
            Favoritku ({favIds.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#1C2F57] border-[#1C2F57] text-white'
                : 'bg-[#F8FBFF] border-[#DCEBFA] text-[#475569] hover:bg-[#E0F2FE]'
            }`}
          >
            Semua ({TANTRUM_DIALOGS.length})
          </button>

          {TANTRUM_CATEGORIES.map((cat) => {
            const count = TANTRUM_DIALOGS.filter((d) => d.category === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#1C2F57] border-[#1C2F57] text-white'
                    : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#7DD3FC] hover:bg-[#F0F9FF]'
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      {filteredDialogs.length === 0 ? (
        <div className="bg-white border border-[#DCEBFA] rounded-[24px] p-10 text-center space-y-2">
          <Sparkles className="w-8 h-8 text-[#F472B6] mx-auto" />
          <p className="text-base font-bold text-[#1C2F57]">
            {selectedCategory === 'fav'
              ? 'Belum ada kalimat favorit yang disimpan'
              : 'Tidak ada dialog yang cocok dengan pencarian'}
          </p>
          <p className="text-sm text-[#64748B]">
            {selectedCategory === 'fav'
              ? 'Tekan ikon hati pada kartu dialog yang paling sering dipakai agar mudah dibuka saat darurat.'
              : 'Coba kata kunci lain atau pilih kategori Semua.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredDialogs.map((item) => {
            const cat = catLookup.get(item.category);
            const isFav = favIds.includes(item.id);
            const isCopied = copiedId === item.id;
            const isSpeaking = speakingId === item.id;

            return (
              <article
                key={item.id}
                className="bg-white border border-[#E2EEF9] hover:border-[#F9A8D4] rounded-[24px] p-5 sm:p-6 shadow-[0_10px_28px_-16px_rgba(28,47,87,0.14)] flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-3.5">
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {cat && (
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${cat.badgeTone}`}
                        >
                          {cat.label}
                        </span>
                      )}
                      <span className="text-[11px] font-semibold px-2 py-1 rounded-lg bg-[#F1F5F9] text-[#475569]">
                        Usia {item.ageRange}
                      </span>
                    </div>

                    <button
                      type="button"
                      aria-label={isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                      onClick={() => toggleFav(item.id)}
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-[#FCE7F3] border-[#F472B6] text-[#DB2777]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8] hover:text-[#DB2777] hover:border-[#F9A8D4]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Situation */}
                  <h3 className="text-base font-extrabold text-[#1C2F57] leading-snug">
                    {item.situation}
                  </h3>

                  {/* Avoid Phrase */}
                  <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-2xl px-4 py-3">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#BE123C] mb-1">
                      Hindari kalimat ini
                    </p>
                    <p className="text-sm text-[#881337] italic leading-relaxed">
                      {item.avoidPhrase}
                    </p>
                  </div>

                  {/* Say Phrase */}
                  <div className="bg-gradient-to-br from-[#F0F9FF] via-[#F8FCFF] to-[#ECFDF5] border border-[#BAE6FD] rounded-2xl px-4 py-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#0369A1] mb-1">
                      Gunakan kalimat ini
                    </p>
                    <p className="text-[15px] font-bold text-[#0F172A] leading-relaxed">
                      {item.sayPhrase}
                    </p>
                  </div>

                  {/* Tone & Follow up */}
                  <div className="space-y-1.5 text-xs text-[#475569] leading-relaxed pt-0.5">
                    <p>
                      <strong className="text-[#1C2F57]">Nada &amp; sikap:</strong> {item.toneHint}
                    </p>
                    <p>
                      <strong className="text-[#1C2F57]">Langkah lanjut:</strong>{' '}
                      {item.followUpAction}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-[#F1F5F9]">
                  <button
                    type="button"
                    onClick={() => handleSpeak(item.id, item.sayPhrase)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      isSpeaking
                        ? 'bg-[#0284C7] text-white'
                        : 'bg-[#E0F2FE] text-[#0369A1] hover:bg-[#BAE6FD]'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {isSpeaking ? 'Berhenti' : 'Dengar Nada'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.situation, item.sayPhrase)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      isCopied
                        ? 'bg-[#059669] text-white'
                        : 'bg-[#FCE7F3] text-[#9D174D] hover:bg-[#FBCFE8]'
                    }`}
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {isCopied ? 'Tersalin' : 'Salin Dialog'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

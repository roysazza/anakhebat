import React, { useEffect, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import type { DigitalProduct } from '../types';
import {
  BUILTIN_ICON_MAP,
  BUILTIN_ICONS,
  CARD_COLORS,
  DEFAULT_ACCESS_TYPES,
  DEFAULT_APP_CATEGORIES,
  DEFAULT_CARD_COLOR,
  QUICK_EMOJIS,
  isImageUrl,
  resolveCardColor,
} from '../data/productFormPresets';

const CUSTOM_CATEGORIES_KEY = 'momdadpintar_product_categories_v1';
const CUSTOM_ACCESS_TYPES_KEY = 'momdadpintar_product_access_types_v1';

export type ProductFormPayload = Omit<
  DigitalProduct,
  'id' | 'createdBy' | 'createdAt' | 'updatedAt'
>;

interface ProductFormModalProps {
  isOpen: boolean;
  editingProduct: DigitalProduct | null;
  onClose: () => void;
  onSubmit: (payload: ProductFormPayload, editingId: string | null) => Promise<void>;
}

function readStoredStringList(key: string, fallback: string[]): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    const cleaned = parsed
      .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      .map((v) => v.trim());
    return cleaned.length > 0 ? cleaned : fallback;
  } catch {
    return fallback;
  }
}

export const ProductIconBadge: React.FC<{
  iconValue?: string;
  cardColor?: string;
  coverTone?: DigitalProduct['coverTone'];
  category?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ iconValue, cardColor, coverTone, size = 'md' }) => {
  const color = resolveCardColor(cardColor, coverTone);
  const raw = (iconValue || 'Baby').trim();
  const sizeClass =
    size === 'sm'
      ? 'w-10 h-10 rounded-xl text-lg'
      : size === 'lg'
        ? 'w-16 h-16 rounded-2xl text-3xl'
        : 'w-14 h-14 rounded-2xl text-2xl';
  const iconSvgClass = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-7 h-7';

  const BuiltinIcon = BUILTIN_ICON_MAP[raw.toLowerCase()];

  return (
    <div
      className={`${sizeClass} shrink-0 flex items-center justify-center font-bold text-white shadow-sm overflow-hidden`}
      style={{ backgroundColor: color.iconBg }}
    >
      {isImageUrl(raw) ? (
        <img
          src={raw}
          alt="Ikon aplikasi"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      ) : BuiltinIcon ? (
        <BuiltinIcon className={iconSvgClass} />
      ) : (
        <span className="leading-none select-none">{raw.slice(0, 3)}</span>
      )}
    </div>
  );
};

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  editingProduct,
  onClose,
  onSubmit,
}) => {
  const [categoryOptions, setCategoryOptions] = useState<string[]>(() =>
    readStoredStringList(CUSTOM_CATEGORIES_KEY, DEFAULT_APP_CATEGORIES)
  );
  const [accessTypeOptions, setAccessTypeOptions] = useState<string[]>(() =>
    readStoredStringList(CUSTOM_ACCESS_TYPES_KEY, DEFAULT_ACCESS_TYPES)
  );

  // Primary form fields
  const [title, setTitle] = useState('');
  const [developer, setDeveloper] = useState('MomDadPintar Studio');
  const [resourceUrl, setResourceUrl] = useState('');
  const [category, setCategory] = useState('Tumbuh Kembang');
  const [categoryInput, setCategoryInput] = useState('Tumbuh Kembang');
  const [accessType, setAccessType] = useState('Gratis (Free)');
  const [accessTypeInput, setAccessTypeInput] = useState('Gratis (Free)');
  const [accessLabel, setAccessLabel] = useState('Akses Sepuasnya');
  const [version, setVersion] = useState('v1.0.0');
  const [iconValue, setIconValue] = useState('Baby');
  const [selectedColorId, setSelectedColorId] = useState(DEFAULT_CARD_COLOR.id);

  // Additional optional product fields
  const [description, setDescription] = useState('');
  const [ageRange, setAgeRange] = useState('0–6 Tahun');
  const [priceNumeric, setPriceNumeric] = useState('0');
  const [badge, setBadge] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(categoryOptions));
    } catch {
      // Ignore storage error
    }
  }, [categoryOptions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_ACCESS_TYPES_KEY, JSON.stringify(accessTypeOptions));
    } catch {
      // Ignore storage error
    }
  }, [accessTypeOptions]);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (editingProduct) {
      const cat = editingProduct.category || 'Tumbuh Kembang';
      const accType =
        editingProduct.accessType ||
        (editingProduct.priceNumeric > 0 ? 'Berbayar / Eksklusif' : 'Gratis (Free)');
      const resolvedColor = resolveCardColor(editingProduct.cardColor, editingProduct.coverTone);

      setTitle(editingProduct.title);
      setDeveloper(editingProduct.developer || 'MomDadPintar Studio');
      setResourceUrl(editingProduct.resourceUrl);
      setCategory(cat);
      setCategoryInput(cat);
      setAccessType(accType);
      setAccessTypeInput(accType);
      setAccessLabel(
        editingProduct.accessLabel || editingProduct.priceLabel || 'Akses Sepuasnya'
      );
      setVersion(editingProduct.version || 'v1.0.0');
      setIconValue(editingProduct.iconValue || 'Baby');
      setSelectedColorId(resolvedColor.id);
      setDescription(editingProduct.description || '');
      setAgeRange(editingProduct.ageRange || '0–6 Tahun');
      setPriceNumeric(String(editingProduct.priceNumeric || 0));
      setBadge(editingProduct.badge || '');
      setHighlightsText((editingProduct.highlights || []).join('\n'));
      setIsPublished(editingProduct.isPublished);

      if (!categoryOptions.includes(cat)) {
        setCategoryOptions((prev) => [cat, ...prev]);
      }
      if (!accessTypeOptions.includes(accType)) {
        setAccessTypeOptions((prev) => [accType, ...prev]);
      }
    } else {
      setTitle('');
      setDeveloper('MomDadPintar Studio');
      setResourceUrl('');
      const defaultCat = categoryOptions[0] || 'Tumbuh Kembang';
      setCategory(defaultCat);
      setCategoryInput(defaultCat);
      const defaultAcc = accessTypeOptions[0] || 'Gratis (Free)';
      setAccessType(defaultAcc);
      setAccessTypeInput(defaultAcc);
      setAccessLabel('Akses Sepuasnya');
      setVersion('v1.0.0');
      setIconValue('Baby');
      setSelectedColorId(DEFAULT_CARD_COLOR.id);
      setDescription('');
      setAgeRange('0–6 Tahun');
      setPriceNumeric('0');
      setBadge('');
      setHighlightsText('');
      setIsPublished(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, editingProduct]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeColor = CARD_COLORS.find((c) => c.id === selectedColorId) ?? DEFAULT_CARD_COLOR;
  const vibrantColors = CARD_COLORS.filter((c) => c.group === 'vibrant');
  const pastelColors = CARD_COLORS.filter((c) => c.group === 'pastel');

  const handleSaveCategory = () => {
    const val = categoryInput.trim().slice(0, 60);
    if (!val) return;
    setCategory(val);
    if (!categoryOptions.some((c) => c.toLowerCase() === val.toLowerCase())) {
      setCategoryOptions((prev) => [...prev, val]);
    }
  };

  const handleRemoveCategory = (target: string) => {
    setCategoryOptions((prev) => {
      const next = prev.filter((c) => c !== target);
      if (category === target) {
        const fallback = next[0] || '';
        setCategory(fallback);
        setCategoryInput(fallback);
      }
      return next;
    });
  };

  const handleResetCategories = () => {
    setCategoryOptions(DEFAULT_APP_CATEGORIES);
    setCategory(DEFAULT_APP_CATEGORIES[0]);
    setCategoryInput(DEFAULT_APP_CATEGORIES[0]);
  };

  const handleSaveAccessType = () => {
    const val = accessTypeInput.trim().slice(0, 60);
    if (!val) return;
    setAccessType(val);
    if (!accessTypeOptions.some((a) => a.toLowerCase() === val.toLowerCase())) {
      setAccessTypeOptions((prev) => [...prev, val]);
    }
  };

  const handleRemoveAccessType = (target: string) => {
    setAccessTypeOptions((prev) => {
      const next = prev.filter((a) => a !== target);
      if (accessType === target) {
        const fallback = next[0] || '';
        setAccessType(fallback);
        setAccessTypeInput(fallback);
      }
      return next;
    });
  };

  const handleResetAccessTypes = () => {
    setAccessTypeOptions(DEFAULT_ACCESS_TYPES);
    setAccessType(DEFAULT_ACCESS_TYPES[0]);
    setAccessTypeInput(DEFAULT_ACCESS_TYPES[0]);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanTitle = title.trim();
    const cleanUrl = resourceUrl.trim();
    const cleanCategory = (categoryInput.trim() || category.trim()).slice(0, 60);
    const cleanAccessType = (accessTypeInput.trim() || accessType.trim()).slice(0, 60);
    const cleanAccessLabel = accessLabel.trim().slice(0, 40) || 'Akses Sepuasnya';
    const cleanVersion = version.trim().slice(0, 30) || 'v1.0.0';
    const cleanIcon = iconValue.trim() || 'Baby';

    if (!cleanTitle) {
      setError('Nama Aplikasi wajib diisi.');
      return;
    }
    if (!cleanUrl) {
      setError('Tautan / Link Aplikasi (URL) wajib diisi.');
      return;
    }
    if (!cleanCategory) {
      setError('Kategori wajib dipilih atau ditulis.');
      return;
    }
    if (!cleanAccessType) {
      setError('Tipe Akses wajib dipilih atau ditulis.');
      return;
    }

    // Automatically remember custom typed values in option lists
    if (!categoryOptions.some((c) => c.toLowerCase() === cleanCategory.toLowerCase())) {
      setCategoryOptions((prev) => [...prev, cleanCategory]);
    }
    if (!accessTypeOptions.some((a) => a.toLowerCase() === cleanAccessType.toLowerCase())) {
      setAccessTypeOptions((prev) => [...prev, cleanAccessType]);
    }

    const numericPrice = Math.max(0, Number(priceNumeric) || 0);
    const highlights = highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 10);

    const payload: ProductFormPayload = {
      title: cleanTitle,
      developer: developer.trim().slice(0, 80) || 'MomDadPintar Studio',
      description:
        description.trim() ||
        `${cleanTitle} (${cleanCategory}) — ${cleanAccessLabel}. Dibuat oleh ${developer.trim() || 'MomDadPintar Studio'}.`,
      category: cleanCategory,
      accessType: cleanAccessType,
      accessLabel: cleanAccessLabel,
      version: cleanVersion,
      iconValue: cleanIcon,
      cardColor: activeColor.hex,
      ageRange: ageRange.trim() || '0–6 Tahun',
      priceLabel:
        numericPrice > 0
          ? `Rp ${numericPrice.toLocaleString('id-ID')}`
          : cleanAccessLabel,
      priceNumeric: numericPrice,
      resourceUrl: cleanUrl,
      badge: badge.trim() || undefined,
      highlights: highlights.length > 0 ? highlights : undefined,
      coverTone: activeColor.coverTone,
      isPublished,
    };

    setSubmitting(true);
    try {
      await onSubmit(payload, editingProduct?.id ?? null);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan produk / aplikasi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#0F172A]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-form-modal-title"
    >
      <form
        onSubmit={handleFormSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[92vh] bg-white border border-[#CFE7FB] rounded-[28px] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E6F1FB] flex items-start justify-between gap-4 shrink-0 bg-white">
          <div>
            <h3
              id="product-form-modal-title"
              className="text-xl sm:text-2xl font-bold text-[#14283C]"
            >
              {editingProduct ? 'Edit Link Aplikasi / Produk' : 'Tambah Link Aplikasi Baru'}
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              Kartu akan tampil di Katalog Aplikasi bergaya Play Store dan melacak klik secara real-time.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form"
            className="w-9 h-9 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="px-6 py-5 overflow-y-auto space-y-5 flex-1">
          {/* Nama Aplikasi & Developer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#14283C] mb-1.5">
                Nama Aplikasi <span className="text-[#E11D48]">*</span>
              </label>
              <input
                type="text"
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: KembangAnak Tracker"
                required
                className="w-full px-4 py-2.5 rounded-2xl border border-[#CBD5E1] text-sm text-[#14283C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 focus:border-[#0284C7]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14283C] mb-1.5">
                Developer / Pembuat
              </label>
              <input
                type="text"
                maxLength={80}
                value={developer}
                onChange={(e) => setDeveloper(e.target.value)}
                placeholder="MomDadPintar Studio"
                className="w-full px-4 py-2.5 rounded-2xl border border-[#CBD5E1] text-sm text-[#14283C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 focus:border-[#0284C7]"
              />
            </div>
          </div>

          {/* Tautan / URL */}
          <div>
            <label className="block text-xs font-bold text-[#14283C] mb-1.5">
              Tautan / Link Aplikasi (URL) <span className="text-[#E11D48]">*</span>
            </label>
            <input
              type="text"
              maxLength={500}
              value={resourceUrl}
              onChange={(e) => setResourceUrl(e.target.value)}
              placeholder="https://contoh-aplikasi-anda.com"
              required
              className="w-full px-4 py-2.5 rounded-2xl border border-[#CBD5E1] text-sm font-mono-num text-[#14283C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 focus:border-[#0284C7]"
            />
          </div>

          {/* Kategori (Pilih, Tulis Sendiri, atau Hapus ×) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-[#14283C]">
                Kategori (Pilih, Tulis Sendiri, atau Hapus ×) <span className="text-[#E11D48]">*</span>
              </label>
              <button
                type="button"
                onClick={handleResetCategories}
                className="text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
              >
                Reset Bawaan
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                maxLength={60}
                value={categoryInput}
                onChange={(e) => {
                  setCategoryInput(e.target.value);
                  setCategory(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSaveCategory();
                  }
                }}
                placeholder="Tulis kategori baru..."
                className="flex-1 px-4 py-2.5 rounded-2xl border border-[#CBD5E1] text-sm text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 focus:border-[#0284C7]"
              />
              <button
                type="button"
                onClick={handleSaveCategory}
                className="px-4 py-2.5 rounded-2xl bg-[#EEF6FB] hover:bg-[#DCF0FA] border border-[#CFE7FB] text-xs font-bold text-[#14283C] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Simpan</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {categoryOptions.map((cat) => {
                const active = category.trim().toLowerCase() === cat.toLowerCase();
                return (
                  <div
                    key={cat}
                    className={`inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#1D3244] text-white'
                        : 'bg-[#F1F6FA] text-[#334155] hover:bg-[#E2EDF5]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setCategory(cat);
                        setCategoryInput(cat);
                      }}
                      className="cursor-pointer"
                    >
                      {cat}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveCategory(cat)}
                      aria-label={`Hapus kategori ${cat}`}
                      className={`p-0.5 rounded-full cursor-pointer ${
                        active ? 'hover:bg-white/20 text-[#CBD5E1]' : 'hover:bg-[#CBD5E1]/60 text-[#64748B]'
                      }`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tipe Akses + Keterangan Akses + Versi */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-6 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-[#14283C]">
                  Tipe Akses (Pilih, Tulis, atau Hapus ×) <span className="text-[#E11D48]">*</span>
                </label>
                <button
                  type="button"
                  onClick={handleResetAccessTypes}
                  className="text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                >
                  Reset
                </button>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={60}
                  value={accessTypeInput}
                  onChange={(e) => {
                    setAccessTypeInput(e.target.value);
                    setAccessType(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSaveAccessType();
                    }
                  }}
                  placeholder="gratis"
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-2xl border border-[#CBD5E1] text-sm text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 focus:border-[#0284C7]"
                />
                <button
                  type="button"
                  onClick={handleSaveAccessType}
                  className="px-3.5 py-2.5 rounded-2xl bg-[#EEF6FB] hover:bg-[#DCF0FA] border border-[#CFE7FB] text-xs font-bold text-[#14283C] inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Simpan</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {accessTypeOptions.map((opt) => {
                  const active = accessType.trim().toLowerCase() === opt.toLowerCase();
                  return (
                    <div
                      key={opt}
                      className={`inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#2C7A82] text-white'
                          : 'bg-[#F1F6FA] text-[#334155] hover:bg-[#E2EDF5]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setAccessType(opt);
                          setAccessTypeInput(opt);
                        }}
                        className="cursor-pointer"
                      >
                        {opt}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveAccessType(opt)}
                        aria-label={`Hapus tipe akses ${opt}`}
                        className={`p-0.5 rounded-full cursor-pointer ${
                          active ? 'hover:bg-white/20 text-[#CCFBF1]' : 'hover:bg-[#CBD5E1]/60 text-[#64748B]'
                        }`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-6 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#14283C] mb-1.5">
                  Keterangan Akses <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={accessLabel}
                  onChange={(e) => setAccessLabel(e.target.value)}
                  placeholder="Akses Sepuasnya"
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#CBD5E1] text-sm text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 focus:border-[#0284C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#14283C] mb-1.5">
                  Versi <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  maxLength={30}
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  placeholder="v1.0.0"
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#CBD5E1] text-sm font-mono-num text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 focus:border-[#0284C7]"
                />
              </div>
            </div>
          </div>

          {/* Ikon Aplikasi Picker */}
          <div className="bg-[#F8FCFF] border border-[#DCEBFA] rounded-3xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label className="text-xs font-bold text-[#14283C]">
                Ikon Aplikasi (Pilih Ikon/Emoji atau Tulis Sendiri) <span className="text-[#E11D48]">*</span>
              </label>
              <span className="text-[11px] text-[#64748B]">
                Bisa ketik emoji (🍼), inisial (MP), atau URL gambar
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <ProductIconBadge iconValue={iconValue} cardColor={activeColor.hex} size="md" />
              <input
                type="text"
                maxLength={500}
                value={iconValue}
                onChange={(e) => setIconValue(e.target.value)}
                placeholder="Baby / 🍼 / MP / https://..."
                className="flex-1 px-4 py-3 rounded-2xl border border-[#CBD5E1] bg-white text-sm text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 focus:border-[#0284C7]"
              />
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold text-[#64748B]">Emoji Cepat:</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_EMOJIS.map((emoji) => {
                  const active = iconValue.trim() === emoji;
                  return (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setIconValue(emoji)}
                      className={`w-10 h-10 rounded-xl border text-lg flex items-center justify-center transition-all cursor-pointer ${
                        active
                          ? 'bg-[#E0F2FE] border-[#0284C7] ring-2 ring-[#38BDF8]/30 scale-105'
                          : 'bg-white border-[#DCEBFA] hover:border-[#7DD3FC]'
                      }`}
                    >
                      {emoji}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold text-[#64748B]">Ikon Bawaan:</p>
              <div className="flex flex-wrap gap-2">
                {BUILTIN_ICONS.map(({ name, label, Icon }) => {
                  const active = iconValue.trim().toLowerCase() === name.toLowerCase();
                  return (
                    <button
                      key={name}
                      type="button"
                      title={label}
                      aria-label={`Pilih ikon ${label}`}
                      onClick={() => setIconValue(name)}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2C7A82] border-[#2C7A82] text-white shadow-xs'
                          : 'bg-white border-[#DCEBFA] text-[#334155] hover:border-[#7DD3FC] hover:text-[#0284C7]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Warna Kartu (20 Cerah + 10 Pastel Lembut) */}
          <div className="bg-[#F8FCFF] border border-[#DCEBFA] rounded-3xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#14283C]">
                Warna Kartu (20 Cerah + 10 Pastel Lembut)
              </p>
              <p className="text-xs font-bold text-[#0F766E]">
                Terpilih: {activeColor.name}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold text-[#64748B]">Warna Cerah (20):</p>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2.5">
                {vibrantColors.map((swatch) => {
                  const active = swatch.id === selectedColorId;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      title={swatch.name}
                      aria-label={swatch.name}
                      onClick={() => setSelectedColorId(swatch.id)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform cursor-pointer justify-self-center ${
                        active
                          ? 'ring-2 ring-offset-2 ring-[#14283C] scale-105'
                          : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {active && (
                        <Check
                          className={`w-4 h-4 stroke-[3] ${swatch.isDarkText ? 'text-[#14283C]' : 'text-white'}`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold text-[#64748B]">Warna Pastel Lembut (10):</p>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2.5">
                {pastelColors.map((swatch) => {
                  const active = swatch.id === selectedColorId;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      title={swatch.name}
                      aria-label={swatch.name}
                      onClick={() => setSelectedColorId(swatch.id)}
                      className={`w-9 h-9 rounded-full border border-[#E2E8F0] flex items-center justify-center transition-transform cursor-pointer justify-self-center ${
                        active
                          ? 'ring-2 ring-offset-2 ring-[#14283C] scale-105'
                          : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {active && <Check className="w-4 h-4 stroke-[3] text-[#14283C]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detail Tambahan (Deskripsi, Usia, Harga, Badge, Poin Keunggulan) */}
          <div className="border-t border-[#E2EEF9] pt-4 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">
              Detail Tambahan (Opsional)
            </p>

            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Deskripsi Singkat
              </label>
              <textarea
                rows={2}
                maxLength={1000}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Jelaskan manfaat aplikasi atau produk digital ini..."
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#CBD5E1] text-sm text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 focus:border-[#0284C7]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Rentang Usia
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={ageRange}
                  onChange={(e) => setAgeRange(e.target.value)}
                  placeholder="0–6 Tahun"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#14283C]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Nominal Harga (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  value={priceNumeric}
                  onChange={(e) => setPriceNumeric(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm font-mono-num text-[#14283C]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Label Sorotan
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="Baru / Terlaris"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#14283C]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Poin Keunggulan (1 baris per poin)
              </label>
              <textarea
                rows={2}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                placeholder={'Siap pakai di HP & laptop\nMudah dipraktikkan orang tua'}
                className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-xs text-[#14283C]"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm font-semibold text-[#14283C] cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 accent-[#0284C7]"
              />
              <span>Tampilkan langsung di katalog orang tua</span>
            </label>
          </div>

          {error && (
            <p className="text-xs text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3.5 py-2.5">
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#F8FBFF] border-t border-[#E2EEF9] flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] hover:from-[#0369A1] hover:to-[#0284C7] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>
              {submitting
                ? 'Menyimpan...'
                : editingProduct
                  ? 'Simpan Perubahan'
                  : 'Simpan & Tampilkan Aplikasi'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

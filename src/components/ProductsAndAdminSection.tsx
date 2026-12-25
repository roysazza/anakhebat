import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  MousePointerClick,
  Package,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { AccessMode, DigitalProduct } from '../types';
import { AdminAccessCodesPanel } from './AdminAccessCodesPanel';
import {
  ProductFormModal,
  ProductIconBadge,
  type ProductFormPayload,
} from './ProductFormModal';
import {
  getDefaultIconForCategory,
  resolveCardColor,
} from '../data/productFormPresets';

interface ProductsAndAdminSectionProps {
  mode: 'catalog' | 'admin';
  accessMode: AccessMode;
  isCloudAdmin: boolean;
  adminToken?: string;
  onAdminTokenChange?: (token: string) => void;
  products: DigitalProduct[];
  onCreateProduct: (input: ProductFormPayload) => Promise<void>;
  onUpdateProduct: (productId: string, input: ProductFormPayload) => Promise<void>;
  onDeleteProduct: (productId: string) => Promise<void>;
  onNavigateToStudio: () => void;
}

export const ProductsAndAdminSection: React.FC<ProductsAndAdminSectionProps> = ({
  mode,
  isCloudAdmin,
  adminToken = '',
  onAdminTokenChange,
  products,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
  onNavigateToStudio,
}) => {
  const [adminSection, setAdminSection] = useState<'codes' | 'products'>('codes');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<DigitalProduct | null>(null);

  // Modal & feedback state for admin product management
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<DigitalProduct | null>(null);
  const [adminMessage, setAdminMessage] = useState('');
  const [adminError, setAdminError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Real-time click counts from server
  const [clickCounts, setClickCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    fetch('/api/products/clicks')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.clicks && typeof data.clicks === 'object') {
          setClickCounts(data.clicks);
        }
      })
      .catch(() => {
        // Ignore transient network errors
      });
    return () => {
      active = false;
    };
  }, [products.length, mode]);

  const trackProductClick = (productId: string) => {
    setClickCounts((prev) => ({ ...prev, [productId]: (prev[productId] || 0) + 1 }));
    fetch(`/api/products/${encodeURIComponent(productId)}/click`, {
      method: 'POST',
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.clicks && typeof data.clicks === 'object') {
          setClickCounts(data.clicks);
        }
      })
      .catch(() => {
        // Keep optimistic local count
      });
  };

  const availableCategories = useMemo(() => {
    const base = mode === 'admin' ? products : products.filter((p) => p.isPublished);
    const seen = new Set<string>();
    const list: string[] = [];
    for (const p of base) {
      const cat = p.category?.trim();
      if (cat && !seen.has(cat.toLowerCase())) {
        seen.add(cat.toLowerCase());
        list.push(cat);
      }
    }
    return list;
  }, [products, mode]);

  const visibleProducts = useMemo(() => {
    const base = mode === 'admin' ? products : products.filter((p) => p.isPublished);
    return base.filter((p) => {
      const catOk =
        categoryFilter === 'all' ||
        p.category.toLowerCase() === categoryFilter.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.developer || '').toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.ageRange.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, mode, categoryFilter, searchQuery]);

  const totalClicks = useMemo(
    () => products.reduce((sum, p) => sum + (clickCounts[p.id] || 0), 0),
    [products, clickCounts]
  );

  const publishedCount = useMemo(
    () => products.filter((p) => p.isPublished).length,
    [products]
  );

  const handleOpenCreate = () => {
    setAdminMessage('');
    setAdminError('');
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (prod: DigitalProduct) => {
    setAdminMessage('');
    setAdminError('');
    setEditingProduct(prod);
    setIsFormOpen(true);
  };

  const handleModalSubmit = async (payload: ProductFormPayload, editingId: string | null) => {
    setAdminMessage('');
    setAdminError('');
    if (editingId) {
      await onUpdateProduct(editingId, payload);
      setAdminMessage(`"${payload.title}" berhasil diperbarui.`);
    } else {
      await onCreateProduct(payload);
      setAdminMessage(`"${payload.title}" berhasil ditambahkan ke katalog.`);
    }
  };

  const handleTogglePublished = async (prod: DigitalProduct) => {
    setAdminMessage('');
    setAdminError('');
    try {
      await onUpdateProduct(prod.id, {
        title: prod.title,
        description: prod.description,
        category: prod.category,
        developer: prod.developer,
        accessType: prod.accessType,
        accessLabel: prod.accessLabel,
        version: prod.version,
        iconValue: prod.iconValue,
        cardColor: prod.cardColor,
        ageRange: prod.ageRange,
        priceLabel: prod.priceLabel,
        priceNumeric: prod.priceNumeric,
        resourceUrl: prod.resourceUrl,
        badge: prod.badge,
        highlights: prod.highlights,
        coverTone: prod.coverTone,
        isPublished: !prod.isPublished,
      });
      setAdminMessage(
        prod.isPublished
          ? `"${prod.title}" disembunyikan dari katalog orang tua.`
          : `"${prod.title}" kembali tampil di katalog orang tua.`
      );
    } catch (err: unknown) {
      setAdminError(err instanceof Error ? err.message : 'Gagal mengubah status publikasi.');
    }
  };

  const handleDeleteConfirmed = async (productId: string) => {
    setAdminMessage('');
    setAdminError('');
    try {
      await onDeleteProduct(productId);
      setConfirmDeleteId(null);
      setAdminMessage('Produk / aplikasi berhasil dihapus.');
    } catch (err: unknown) {
      setAdminError(err instanceof Error ? err.message : 'Gagal menghapus produk.');
    }
  };

  if (mode === 'admin') {
    return (
      <div className="space-y-6">
        {/* Admin Header */}
        <div className="bg-gradient-to-r from-white via-[#FFFDF4] to-[#F0F9FF] border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#DB2777] mb-1">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wide">
                  Panel Admin MomDadPintar
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#14283C]">
                {adminSection === 'codes'
                  ? 'Kelola Kode Akses Orang Tua'
                  : 'Kelola Katalog Produk & Link Aplikasi'}
              </h2>
              <p className="text-sm text-[#475569] mt-1">
                {adminSection === 'codes'
                  ? 'Buat, salin, aktif/nonaktifkan, atau hapus kode akses yang diberikan kepada orang tua.'
                  : 'Tambahkan aplikasi, e-book, worksheet, atau link digital bergaya Play Store lengkap dengan ikon, warna kartu, dan pelacak klik.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setAdminSection('codes')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                  adminSection === 'codes'
                    ? 'bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] text-white shadow-xs'
                    : 'bg-white border border-[#DCEBFA] text-[#475569] hover:bg-[#F0F9FF]'
                }`}
              >
                <KeyRound className="w-4 h-4" />
                <span>Kode Akses Orang Tua</span>
              </button>
              <button
                type="button"
                onClick={() => setAdminSection('products')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                  adminSection === 'products'
                    ? 'bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] text-white shadow-xs'
                    : 'bg-white border border-[#DCEBFA] text-[#475569] hover:bg-[#F0F9FF]'
                }`}
              >
                <Package className="w-4 h-4" />
                <span>Produk Digital ({products.length})</span>
              </button>
            </div>
          </div>

          {adminSection === 'products' && !isCloudAdmin && (
            <div className="mt-4 bg-[#FEF9C3] border border-[#FDE047] rounded-2xl p-4 text-xs text-[#78350F] leading-relaxed">
              <strong>Catatan Sinkronisasi Cloud:</strong> Anda sedang berada di mode pratinjau admin lokal. Untuk mempublikasikan produk secara permanen ke katalog cloud global, pastikan akun Google admin Anda sudah terhubung.
            </div>
          )}
        </div>

        {adminSection === 'codes' ? (
          <AdminAccessCodesPanel
            adminToken={adminToken}
            onAdminTokenChange={onAdminTokenChange || (() => {})}
          />
        ) : (
          <div className="space-y-5">
            {/* Summary Stats & Add CTA */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-stretch">
              <div className="bg-white border border-[#CFE7FB] rounded-2xl p-4 flex flex-col justify-between">
                <p className="text-xs font-semibold text-[#64748B]">Total Produk / Link</p>
                <p className="text-2xl font-bold font-mono-num text-[#14283C] mt-1">
                  {products.length}
                </p>
              </div>
              <div className="bg-white border border-[#CFE7FB] rounded-2xl p-4 flex flex-col justify-between">
                <p className="text-xs font-semibold text-[#64748B]">Tayang di Katalog</p>
                <p className="text-2xl font-bold font-mono-num text-[#059669] mt-1">
                  {publishedCount}
                </p>
              </div>
              <div className="bg-white border border-[#CFE7FB] rounded-2xl p-4 flex flex-col justify-between">
                <p className="text-xs font-semibold text-[#64748B]">Total Klik Real-Time</p>
                <p className="text-2xl font-bold font-mono-num text-[#0284C7] mt-1 inline-flex items-center gap-1.5">
                  <MousePointerClick className="w-5 h-5" />
                  <span>{totalClicks}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenCreate}
                className="rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] hover:from-[#0369A1] hover:to-[#0284C7] text-white font-bold text-sm p-4 shadow-sm flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <Plus className="w-5 h-5" />
                </span>
                <span>Tambah Produk / Link</span>
              </button>
            </div>

            {adminError && (
              <div className="text-xs text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
                <span>{adminError}</span>
                <button type="button" onClick={() => setAdminError('')} className="cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            {adminMessage && (
              <div className="text-xs text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
                <span>{adminMessage}</span>
                <button type="button" onClick={() => setAdminMessage('')} className="cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Existing Products List */}
            <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-6 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-[#14283C]">
                  Daftar Produk &amp; Aplikasi ({visibleProducts.length})
                </h3>
                <div className="relative sm:w-64">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama, kategori..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#CBD5E1] text-xs text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  />
                </div>
              </div>

              <div className="space-y-3">
                {visibleProducts.map((prod) => {
                  const resolvedColor = resolveCardColor(prod.cardColor, prod.coverTone);
                  const clicks = clickCounts[prod.id] || 0;
                  const iconVal = prod.iconValue || getDefaultIconForCategory(prod.category);

                  return (
                    <div
                      key={prod.id}
                      className="p-4 rounded-2xl border border-[#E2EEF9] bg-[#F8FBFF] flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <ProductIconBadge
                          iconValue={iconVal}
                          cardColor={resolvedColor.hex}
                          coverTone={prod.coverTone}
                          size="sm"
                        />
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className="text-[11px] font-bold px-2 py-0.5 rounded-md border"
                              style={{
                                backgroundColor: resolvedColor.softBg,
                                borderColor: resolvedColor.borderHex,
                                color: '#14283C',
                              }}
                            >
                              {prod.category}
                            </span>
                            {prod.accessType && (
                              <span className="text-[11px] font-bold text-[#0F766E] bg-[#CCFBF1]/70 px-2 py-0.5 rounded-md">
                                {prod.accessType}
                              </span>
                            )}
                            {prod.version && (
                              <span className="text-[11px] font-mono-num font-semibold text-[#64748B]">
                                {prod.version}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono-num font-bold text-[#0284C7] bg-[#E0F2FE] px-2 py-0.5 rounded-md">
                              <MousePointerClick className="w-3 h-3" />
                              {clicks} klik
                            </span>
                            {!prod.isPublished && (
                              <span className="text-[11px] font-bold text-[#64748B] bg-[#E2E8F0] px-2 py-0.5 rounded-md">
                                Draf
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-bold text-[#14283C]">{prod.title}</p>
                          <p className="text-xs text-[#64748B]">
                            {prod.developer || 'MomDadPintar Studio'} ·{' '}
                            {prod.accessLabel || prod.priceLabel}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {!prod.isBundled ? (
                          confirmDeleteId === prod.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteConfirmed(prod.id)}
                                className="px-3 py-1.5 rounded-xl bg-[#DC2626] text-white text-xs font-bold cursor-pointer"
                              >
                                Hapus
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold text-[#475569] cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleTogglePublished(prod)}
                                className="p-2 rounded-xl bg-white border border-[#CBD5E1] text-[#475569] hover:text-[#0284C7] cursor-pointer"
                                title={prod.isPublished ? 'Sembunyikan' : 'Publikasikan'}
                              >
                                {prod.isPublished ? (
                                  <Eye className="w-4 h-4" />
                                ) : (
                                  <EyeOff className="w-4 h-4" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenEdit(prod)}
                                className="p-2 rounded-xl bg-white border border-[#CBD5E1] text-[#475569] hover:text-[#D97706] cursor-pointer"
                                title="Edit produk"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(prod.id)}
                                className="p-2 rounded-xl bg-white border border-[#CBD5E1] text-[#475569] hover:text-[#DC2626] cursor-pointer"
                                title="Hapus produk"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )
                        ) : (
                          <span className="text-xs font-semibold text-[#059669] px-2.5 py-1 rounded-lg bg-[#ECFDF5]">
                            Bawaan Kurikulum
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <ProductFormModal
          isOpen={isFormOpen}
          editingProduct={editingProduct}
          onClose={() => {
            setIsFormOpen(false);
            setEditingProduct(null);
          }}
          onSubmit={handleModalSubmit}
        />
      </div>
    );
  }

  // Catalog View (Play Store-style cards with real-time click tracking)
  return (
    <div className="space-y-6">
      {/* Catalog Hero Banner */}
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] overflow-hidden shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-4 h-52 lg:h-auto bg-[#E0F2FE]">
            <img
              src="/src/assets/images/digital_product_kit_1797433131646.jpg"
              alt="Koleksi E-Book, Flashcard, dan Worksheet Anak Hebat MomDadPintar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-4 bg-gradient-to-br from-white via-[#F6FBFF] to-[#FEF9C3]/45">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#0284C7] mb-1">
                Perpustakaan &amp; Katalog Aplikasi MomDadPintar
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#14283C]">
                Aplikasi, E-Book &amp; Worksheet Siap Pakai
              </h2>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                Lengkapi stimulasi harian di rumah dengan tautan aplikasi, modul digital resmi Kurikulum Anak Hebat, planner ceklis, serta kartu belajar siap cetak.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between pt-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    categoryFilter === 'all'
                      ? 'bg-[#0284C7] text-white shadow-xs'
                      : 'bg-white border border-[#DCEBFA] text-[#475569] hover:bg-[#E0F2FE]/60'
                  }`}
                >
                  Semua
                </button>
                {availableCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      categoryFilter === cat
                        ? 'bg-[#0284C7] text-white shadow-xs'
                        : 'bg-white border border-[#DCEBFA] text-[#475569] hover:bg-[#E0F2FE]/60'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari aplikasi atau e-book..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Play Store-Style Product / App Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleProducts.map((prod) => {
          const resolvedColor = resolveCardColor(prod.cardColor, prod.coverTone);
          const iconVal = prod.iconValue || getDefaultIconForCategory(prod.category);
          const clicks = clickCounts[prod.id] || 0;

          return (
            <div
              key={prod.id}
              className="rounded-[26px] p-5 border shadow-[0_10px_28px_-16px_rgba(2,132,199,0.18)] hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 bg-white"
              style={{ borderColor: resolvedColor.borderHex }}
            >
              <div className="space-y-3.5">
                <div className="flex items-start gap-3.5">
                  <ProductIconBadge
                    iconValue={iconVal}
                    cardColor={resolvedColor.hex}
                    coverTone={prod.coverTone}
                    size="md"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-[11px] font-bold text-[#0284C7] truncate">
                        {prod.category}
                      </span>
                      {prod.badge && (
                        <span className="text-[11px] font-bold text-[#D97706] shrink-0">
                          {prod.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-[#14283C] leading-snug line-clamp-2">
                      {prod.title}
                    </h3>
                    <p className="text-[11px] text-[#64748B] truncate mt-0.5">
                      {prod.developer || 'MomDadPintar Studio'}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                  {prod.description}
                </p>

                <div
                  className="rounded-xl px-3 py-2 border flex flex-wrap items-center justify-between gap-2 text-[11px]"
                  style={{
                    backgroundColor: resolvedColor.softBg,
                    borderColor: resolvedColor.borderHex,
                  }}
                >
                  <span className="font-bold text-[#14283C]">
                    {prod.accessType || (prod.priceNumeric > 0 ? prod.priceLabel : 'Gratis (Free)')}
                  </span>
                  <div className="flex items-center gap-2 text-[#475569]">
                    <span className="font-mono-num">{prod.version || 'v1.0.0'}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1 font-mono-num font-semibold text-[#0284C7]">
                      <MousePointerClick className="w-3 h-3" />
                      {clicks}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2EEF9]">
                <span className="text-xs font-bold text-[#059669] truncate">
                  {prod.accessLabel || prod.priceLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(prod)}
                  className="py-2 px-4 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] hover:from-[#0369A1] hover:to-[#0284C7] text-white text-xs font-bold transition-all cursor-pointer shadow-xs shrink-0"
                >
                  Buka / Detail
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white border border-[#DCEBFA] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <ProductIconBadge
                  iconValue={
                    selectedProduct.iconValue ||
                    getDefaultIconForCategory(selectedProduct.category)
                  }
                  cardColor={selectedProduct.cardColor}
                  coverTone={selectedProduct.coverTone}
                  size="md"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0284C7] mb-0.5">
                    {selectedProduct.category} · {selectedProduct.version || 'v1.0.0'}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-[#172A3A] leading-snug">
                    {selectedProduct.title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {selectedProduct.developer || 'MomDadPintar Studio'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-2 rounded-xl bg-[#F1F5F9] text-[#475569] hover:text-[#172A3A] cursor-pointer shrink-0"
                aria-label="Tutup detail produk"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#475569] leading-relaxed">
              {selectedProduct.description}
            </p>

            {selectedProduct.highlights && selectedProduct.highlights.length > 0 && (
              <ul className="space-y-2">
                {selectedProduct.highlights.map((hl, i) => (
                  <li key={i} className="text-xs text-[#334155] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#E2E8F0]">
              <div>
                <p className="text-[11px] font-semibold text-[#64748B]">
                  {selectedProduct.accessType || 'Akses Produk'}
                </p>
                <p className="text-base font-bold font-mono-num text-[#0284C7]">
                  {selectedProduct.accessLabel || selectedProduct.priceLabel}
                </p>
              </div>

              {selectedProduct.resourceUrl.startsWith('#') ? (
                <button
                  type="button"
                  onClick={() => {
                    trackProductClick(selectedProduct.id);
                    setSelectedProduct(null);
                    onNavigateToStudio();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#FEF9C3] border border-[#F59E0B] text-[#78350F] font-bold text-xs inline-flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Buka di Studio Kartu</span>
                </button>
              ) : (
                <a
                  href={selectedProduct.resourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProductClick(selectedProduct.id)}
                  className="px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs inline-flex items-center gap-2"
                >
                  <span>Buka Aplikasi / Materi</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

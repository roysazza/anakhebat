import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  KeyRound,
  Lock,
  Plus,
  RefreshCw,
  Search,
  Shuffle,
  ToggleLeft,
  ToggleRight,
  Trash2,
} from 'lucide-react';

export interface AccessCodeEntry {
  code: string;
  label: string;
  active: boolean;
  createdAt: string;
}

interface AdminAccessCodesPanelProps {
  adminToken: string;
  onAdminTokenChange: (token: string) => void;
}

function generateRandomCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
  return `MDP-${suffix}`;
}

function formatDateId(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export const AdminAccessCodesPanel: React.FC<AdminAccessCodesPanelProps> = ({
  adminToken,
  onAdminTokenChange,
}) => {
  const [codes, setCodes] = useState<AccessCodeEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Create form
  const [newCode, setNewCode] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // List controls
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState('');
  const [confirmDeleteCode, setConfirmDeleteCode] = useState('');
  const [busyCode, setBusyCode] = useState('');

  // Unlock form (if admin entered via Google login without admin token)
  const [unlockInput, setUnlockInput] = useState('');
  const [unlocking, setUnlocking] = useState(false);
  const [unlockError, setUnlockError] = useState('');
  const [needsUnlock, setNeedsUnlock] = useState(!adminToken);

  const fetchCodes = useCallback(
    async (token: string) => {
      if (!token) {
        setNeedsUnlock(true);
        setCodes([]);
        return;
      }
      setLoading(true);
      setErrorMsg('');
      try {
        const res = await fetch('/api/admin/access-codes', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          setErrorMsg(
            'API pengelola kode akses (/api/admin/access-codes) belum aktif di hosting ini.'
          );
          return;
        }
        const data = await res.json();
        if (res.status === 401) {
          onAdminTokenChange('');
          setNeedsUnlock(true);
          setCodes([]);
          return;
        }
        if (!res.ok) {
          setErrorMsg(data.error || 'Gagal memuat daftar kode akses.');
          return;
        }
        setNeedsUnlock(false);
        setCodes(Array.isArray(data.codes) ? data.codes : []);
      } catch {
        setErrorMsg('Gagal menghubungi server. Periksa koneksi Anda.');
      } finally {
        setLoading(false);
      }
    },
    [onAdminTokenChange]
  );

  useEffect(() => {
    if (adminToken) {
      fetchCodes(adminToken);
    } else {
      setNeedsUnlock(true);
    }
  }, [adminToken, fetchCodes]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnlockError('');
    setUnlocking(true);
    try {
      const res = await fetch('/api/admin/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: unlockInput }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setUnlockError('API verifikasi admin (/api/admin/unlock) belum aktif di hosting ini.');
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.adminToken) {
        setUnlockError(data.error || 'Kode verifikasi admin tidak sesuai.');
        return;
      }
      setUnlockInput('');
      setNeedsUnlock(false);
      onAdminTokenChange(data.adminToken);
    } catch {
      setUnlockError('Gagal memverifikasi akses admin.');
    } finally {
      setUnlocking(false);
    }
  };

  const handleCreateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const sanitized = newCode.trim().toUpperCase();
    if (!sanitized) {
      setErrorMsg('Masukkan kode akses terlebih dahulu atau tekan tombol Acak Kode.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/access-codes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          code: sanitized,
          label: newLabel.trim(),
        }),
      });
      const data = await res.json();
      if (res.status === 401) {
        onAdminTokenChange('');
        setNeedsUnlock(true);
        return;
      }
      if (!res.ok) {
        setErrorMsg(data.error || 'Gagal menambahkan kode akses.');
        return;
      }
      setCodes(Array.isArray(data.codes) ? data.codes : codes);
      setSuccessMsg(`Kode akses "${sanitized}" berhasil ditambahkan dan siap diberikan kepada orang tua.`);
      setNewCode('');
      setNewLabel('');
    } catch {
      setErrorMsg('Gagal menyimpan kode akses baru.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleActive = async (entry: AccessCodeEntry) => {
    setErrorMsg('');
    setSuccessMsg('');
    setBusyCode(entry.code);
    try {
      const res = await fetch(`/api/admin/access-codes/${encodeURIComponent(entry.code)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ active: !entry.active }),
      });
      const data = await res.json();
      if (res.status === 401) {
        onAdminTokenChange('');
        setNeedsUnlock(true);
        return;
      }
      if (!res.ok) {
        setErrorMsg(data.error || 'Gagal memperbarui status kode.');
        return;
      }
      setCodes(Array.isArray(data.codes) ? data.codes : codes);
      setSuccessMsg(
        !entry.active
          ? `Kode "${entry.code}" diaktifkan kembali.`
          : `Kode "${entry.code}" dinonaktifkan.`
      );
    } catch {
      setErrorMsg('Gagal mengubah status kode akses.');
    } finally {
      setBusyCode('');
    }
  };

  const handleDelete = async (code: string) => {
    setErrorMsg('');
    setSuccessMsg('');
    setBusyCode(code);
    try {
      const res = await fetch(`/api/admin/access-codes/${encodeURIComponent(code)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (res.status === 401) {
        onAdminTokenChange('');
        setNeedsUnlock(true);
        return;
      }
      if (!res.ok) {
        setErrorMsg(data.error || 'Gagal menghapus kode akses.');
        return;
      }
      setCodes(Array.isArray(data.codes) ? data.codes : codes);
      setConfirmDeleteCode('');
      setSuccessMsg(`Kode akses "${code}" telah dihapus.`);
    } catch {
      setErrorMsg('Gagal menghapus kode akses.');
    } finally {
      setBusyCode('');
    }
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode((prev) => (prev === code ? '' : prev)), 1800);
    } catch {
      setErrorMsg('Tidak dapat menyalin otomatis. Silakan salin manual.');
    }
  };

  const stats = useMemo(() => {
    const active = codes.filter((c) => c.active).length;
    return {
      total: codes.length,
      active,
      inactive: codes.length - active,
    };
  }, [codes]);

  const filteredCodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return codes;
    return codes.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        (c.label && c.label.toLowerCase().includes(q))
    );
  }, [codes, searchQuery]);

  if (needsUnlock) {
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#0EA5E9] text-white flex items-center justify-center shadow-xs">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#14283C]">Verifikasi Akses Pengelola</h3>
            <p className="text-xs text-[#64748B]">
              Masukkan kembali kode akses admin untuk mengelola kode orang tua.
            </p>
          </div>
        </div>
        <form onSubmit={handleUnlock} className="space-y-3">
          <input
            type="password"
            value={unlockInput}
            onChange={(e) => setUnlockInput(e.target.value.toUpperCase())}
            placeholder="Masukkan kode verifikasi admin..."
            autoComplete="off"
            className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-sm font-mono-num font-semibold text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
          />
          {unlockError && (
            <p className="text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3 py-2">
              {unlockError}
            </p>
          )}
          <button
            type="submit"
            disabled={unlocking}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] text-white text-sm font-bold cursor-pointer disabled:opacity-60"
          >
            {unlocking ? 'Memverifikasi...' : 'Buka Kelola Kode Akses'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Strip */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-[#CFE7FB] rounded-2xl p-4 shadow-2xs">
          <p className="text-xs font-semibold text-[#64748B]">Total Kode</p>
          <p className="text-2xl font-bold font-mono-num text-[#14283C] mt-0.5">{stats.total}</p>
        </div>
        <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4 shadow-2xs">
          <p className="text-xs font-semibold text-[#065F46]">Aktif</p>
          <p className="text-2xl font-bold font-mono-num text-[#059669] mt-0.5">{stats.active}</p>
        </div>
        <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-2xl p-4 shadow-2xs">
          <p className="text-xs font-semibold text-[#9F1239]">Nonaktif</p>
          <p className="text-2xl font-bold font-mono-num text-[#E11D48] mt-0.5">{stats.inactive}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Tambah Kode Akses */}
        <form
          onSubmit={handleCreateCode}
          className="lg:col-span-5 bg-white border border-[#CFE7FB] rounded-[28px] overflow-hidden shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)]"
        >
          <div className="h-2 w-full bg-gradient-to-r from-[#EC4899] via-[#A78BFA] to-[#0EA5E9]" />
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FCE7F3] text-[#DB2777] flex items-center justify-center">
                <KeyRound className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#14283C]">Tambah Kode Akses</h3>
                <p className="text-xs text-[#64748B]">
                  Buat kode unik untuk diberikan kepada orang tua.
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-[#475569]">Kode Akses</label>
                <button
                  type="button"
                  onClick={() => setNewCode(generateRandomCode())}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#DB2777] hover:text-[#BE185D] cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Acak Kode</span>
                </button>
              </div>
              <input
                type="text"
                maxLength={32}
                value={newCode}
                onChange={(e) =>
                  setNewCode(e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, ''))
                }
                placeholder="Contoh: BUNDA-RINA01"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-mono-num font-bold tracking-wide text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
              />
              <p className="text-[11px] text-[#64748B] mt-1">
                3–32 karakter (huruf kapital, angka, tanda strip &quot;-&quot;, atau garis bawah &quot;_&quot;).
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Nama Orang Tua / Catatan (Opsional)
              </label>
              <input
                type="text"
                maxLength={100}
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="Contoh: Bunda Rina — Paket Tahunan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3 py-2">
                {errorMsg}
              </p>
            )}
            {successMsg && (
              <p className="text-xs font-semibold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-3 py-2">
                {successMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#EC4899] via-[#DB2777] to-[#0EA5E9] hover:brightness-105 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>{submitting ? 'Menambahkan...' : 'Tambah Kode Akses'}</span>
            </button>
          </div>
        </form>

        {/* Daftar Kode Akses */}
        <div className="lg:col-span-7 bg-white border border-[#CFE7FB] rounded-[28px] p-6 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-[#14283C]">
              Daftar Kode Akses Orang Tua ({filteredCodes.length})
            </h3>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-52">
                <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kode atau nama..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#CBD5E1] text-xs text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                />
              </div>
              <button
                type="button"
                onClick={() => fetchCodes(adminToken)}
                disabled={loading}
                className="p-2 rounded-xl border border-[#CBD5E1] text-[#475569] hover:text-[#0284C7] hover:bg-[#F0F9FF] cursor-pointer disabled:opacity-50"
                title="Muat ulang daftar kode"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {loading && codes.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#64748B]">Memuat daftar kode akses...</div>
          ) : filteredCodes.length === 0 ? (
            <div className="py-10 text-center rounded-2xl bg-[#F8FBFF] border border-dashed border-[#CBD5E1] px-4">
              <KeyRound className="w-8 h-8 text-[#94A3B8] mx-auto mb-2" />
              <p className="text-sm font-bold text-[#475569]">
                {searchQuery ? 'Tidak ada kode yang cocok' : 'Belum ada kode akses orang tua'}
              </p>
              <p className="text-xs text-[#64748B] mt-1">
                {searchQuery
                  ? 'Coba kata kunci pencarian lain.'
                  : 'Gunakan formulir di samping untuk menambahkan kode akses baru.'}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredCodes.map((entry) => {
                const isBusy = busyCode === entry.code;
                const isConfirming = confirmDeleteCode === entry.code;
                return (
                  <div
                    key={entry.code}
                    className={`p-4 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      entry.active
                        ? 'bg-[#F8FBFF] border-[#DCEBFA]'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-75'
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono-num text-sm font-bold text-[#14283C] bg-white border border-[#CBD5E1] px-2.5 py-0.5 rounded-lg tracking-wide">
                          {entry.code}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            entry.active
                              ? 'bg-[#ECFDF5] text-[#059669]'
                              : 'bg-[#FFE4E6] text-[#BE123C]'
                          }`}
                        >
                          {entry.active ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </div>
                      <p className="text-xs text-[#475569] truncate">
                        {entry.label || 'Tanpa catatan'}
                        {entry.createdAt && (
                          <span className="text-[#94A3B8]"> · {formatDateId(entry.createdAt)}</span>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(entry.code)}
                        className="px-2.5 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0284C7] hover:bg-[#F0F9FF] inline-flex items-center gap-1 cursor-pointer"
                        title="Salin kode"
                      >
                        {copiedCode === entry.code ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#059669]" />
                            <span className="text-[#059669]">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleToggleActive(entry)}
                        className="p-1.5 rounded-xl bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] cursor-pointer disabled:opacity-50"
                        title={entry.active ? 'Nonaktifkan kode' : 'Aktifkan kode'}
                      >
                        {entry.active ? (
                          <ToggleRight className="w-5 h-5 text-[#059669]" />
                        ) : (
                          <ToggleLeft className="w-5 h-5 text-[#94A3B8]" />
                        )}
                      </button>

                      {isConfirming ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDelete(entry.code)}
                            className="px-2.5 py-1.5 rounded-xl bg-[#DC2626] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCode('')}
                            className="px-2 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold text-[#475569] cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteCode(entry.code)}
                          className="p-1.5 rounded-xl bg-white border border-[#CBD5E1] text-[#64748B] hover:text-[#DC2626] hover:border-[#FECACA] cursor-pointer disabled:opacity-50"
                          title="Hapus kode akses"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

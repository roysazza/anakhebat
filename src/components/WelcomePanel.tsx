import React, { useState } from 'react';
import {
  ArrowRight,
  Baby,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CheckSquare,
  Copy,
  Eye,
  EyeOff,
  Gamepad2,
  Globe,
  GraduationCap,
  Images,
  KeyRound,
  Layers,
  LineChart,
  MessageCircleHeart,
  Package,
  Sparkles,
  UserCheck,
  Utensils,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type { AccessMode, UserRole } from '../types';

interface WelcomePanelProps {
  firebaseUser: User | null;
  authLoading: boolean;
  onGoogleSignIn: () => Promise<void>;
  onEnterApp: (mode: AccessMode, role: UserRole, adminToken?: string) => void;
}

const FEATURE_SHOWCASE = [
  {
    title: 'Panduan Stimulasi',
    tag: 'Usia 0–5 Tahun',
    desc: 'Aktivitas harian terarah untuk motorik kasar, motorik halus, bahasa, kognitif, dan kewaspadaan tanda bahaya (red flags).',
    meta: 'Tips & Jadwal Praktis',
    icon: Sparkles,
    cardBg: 'bg-gradient-to-br from-[#BAE6FD] via-[#D6EEFF] to-[#E0F2FE]',
    iconBg: 'bg-gradient-to-br from-[#0284C7] to-[#38BDF8]',
    tagTone: 'bg-white/65 text-[#0C4A6E]',
  },
  {
    title: 'Ceklis SDIDTK / KIA',
    tag: 'Deteksi 0–6 Tahun',
    desc: '66 penanda SDIDTK Buku KIA (10 tahap usia) plus 6 aspek milestone lengkap untuk deteksi dini tumbuh kembang anak.',
    meta: 'SDIDTK & 6 Aspek',
    icon: CheckSquare,
    cardBg: 'bg-gradient-to-br from-[#FBCFE8] via-[#FCE7F3] to-[#FFE4F1]',
    iconBg: 'bg-gradient-to-br from-[#DB2777] to-[#F472B6]',
    tagTone: 'bg-white/65 text-[#9D174D]',
  },
  {
    title: 'Kurikulum Hebat Islami',
    tag: 'Karakter & Iman',
    desc: 'Kumpulan doa harian, dalil pilihan, surat pendek Juz Amma, pengetahuan agama, serta pengetahuan umum ramah anak.',
    meta: 'Doa, Dalil & Surat',
    icon: BookOpen,
    cardBg: 'bg-gradient-to-br from-[#C7D2FE] via-[#DDE4FF] to-[#EEF2FF]',
    iconBg: 'bg-gradient-to-br from-[#4F46E5] to-[#818CF8]',
    tagTone: 'bg-white/65 text-[#3730A3]',
  },
  {
    title: 'Kurikulum Dunia',
    tag: '6 Metode · 120 Ide',
    desc: 'Montessori, Cambridge, Finlandia, Reggio Emilia, Waldorf, & Singapore Math lengkap panduan, mitos-fakta, lab mini & favorit.',
    meta: '20 Aktivitas per Metode',
    icon: Globe,
    cardBg: 'bg-gradient-to-br from-[#F5D0FE] via-[#FAE8FF] to-[#FCE7F3]',
    iconBg: 'bg-gradient-to-br from-[#C026D3] to-[#E879F9]',
    tagTone: 'bg-white/65 text-[#86198F]',
  },
  {
    title: 'Jadwal Main 1 Tahun',
    tag: 'Usia 1–10 Tahun',
    desc: 'Jadwal harian pagi sampai malam & 52 minggu aktivitas anti-jenuh (364 hari per usia) bersama MomDad dengan tombol acak ide.',
    meta: '6 Kelompok Usia',
    icon: CalendarDays,
    cardBg: 'bg-gradient-to-br from-[#A5F3FC] via-[#CFFAFE] to-[#E0F2FE]',
    iconBg: 'bg-gradient-to-br from-[#0891B2] to-[#22D3EE]',
    tagTone: 'bg-white/65 text-[#155E75]',
  },
  {
    title: 'Grafik Berat & Tinggi',
    tag: 'Standar WHO',
    desc: 'Catat riwayat penimbangan dan pengukuran tinggi badan lalu pantau langsung di kurva pertumbuhan interaktif beserta status gizi.',
    meta: 'Multi Riwayat Anak',
    icon: LineChart,
    cardBg: 'bg-gradient-to-br from-[#BFDBFE] via-[#DBEAFE] to-[#EFF6FF]',
    iconBg: 'bg-gradient-to-br from-[#2563EB] to-[#60A5FA]',
    tagTone: 'bg-white/65 text-[#1E40AF]',
  },
  {
    title: 'Nutrisi & Menu Bergizi',
    tag: 'MPASI & Gizi Harian',
    desc: 'Panduan tekstur makanan, ceklis asupan gizi harian, dan ide resep sehat lezat untuk mendukung tumbuh kembang optimal.',
    meta: 'Ceklis Makan Harian',
    icon: Utensils,
    cardBg: 'bg-gradient-to-br from-[#FECDD3] via-[#FFE4E6] to-[#FFF1F2]',
    iconBg: 'bg-gradient-to-br from-[#E11D48] to-[#FB7185]',
    tagTone: 'bg-white/65 text-[#9F1239]',
  },
  {
    title: 'Dialog Tantrum & Marah',
    tag: '41 Kalimat Siap Ucap',
    desc: 'Contoh kata-kata dialog lembut & tegas untuk menghadapi anak saat tantrum, memukul, menolak, atau marah di tempat umum.',
    meta: '8 Situasi · Favorit & Salin',
    icon: MessageCircleHeart,
    cardBg: 'bg-gradient-to-br from-[#FCE7F3] via-[#FFF1F7] to-[#E0F2FE]',
    iconBg: 'bg-gradient-to-br from-[#DB2777] to-[#0284C7]',
    tagTone: 'bg-white/65 text-[#9D174D]',
  },
  {
    title: 'Taman Game Edukasi',
    tag: '19 Game · 275 Level',
    desc: 'Latih otak kiri & kanan: Taman Otak Cilik, Hitung Ceria, Jelajah Alam, Wudhu & Sholat, Coding, Inggris, Arab, Gunting & Puzzle.',
    meta: 'Bintang & Suara Ceria',
    icon: Gamepad2,
    cardBg: 'bg-gradient-to-br from-[#DDD6FE] via-[#EDE9FE] to-[#F5F3FF]',
    iconBg: 'bg-gradient-to-br from-[#7C3AED] to-[#A78BFA]',
    tagTone: 'bg-white/65 text-[#5B21B6]',
  },
  {
    title: 'Dunia Belajar (0–12 Tahun)',
    tag: '4 Fase · 305 Level',
    desc: 'Kuis, Dengar & Tiru audio, papan gambar, latihan menulis, eksperimen sains & worksheet cetak—masing-masing 5 level per item.',
    meta: 'Misi Harian & Bintang',
    icon: GraduationCap,
    cardBg: 'bg-gradient-to-br from-[#DDD6FE] via-[#E0F2FE] to-[#FCE7F3]',
    iconBg: 'bg-gradient-to-br from-[#7C3AED] to-[#EC4899]',
    tagTone: 'bg-white/65 text-[#5B21B6]',
  },
  {
    title: 'Studio Poster Berlapis',
    tag: 'Kreasi Keluarga',
    desc: 'Desain dan simpan poster belajar doa, jadwal harian, atau sertifikat apresiasi cantik untuk dicetak di kamar anak.',
    meta: 'Editor Lapisan Mudah',
    icon: Layers,
    cardBg: 'bg-gradient-to-br from-[#BAE6FD] via-[#E0F2FE] to-[#FCE7F3]',
    iconBg: 'bg-gradient-to-br from-[#0284C7] to-[#EC4899]',
    tagTone: 'bg-white/65 text-[#0C4A6E]',
  },
  {
    title: '1.000 Activity Cards (ID–EN)',
    tag: 'Dwi Bahasa + Suara',
    desc: '1.000 kartu pintar bergambar Indonesia & Inggris di 11 kategori: rumah, profesi, kendaraan, hewan, buah & sayur, makanan, emosi, alam, olahraga, warna & pakaian.',
    meta: 'Mode Flip & Kuis',
    icon: Images,
    cardBg: 'bg-gradient-to-br from-[#FCE7F3] via-[#E0F2FE] to-[#EDE9FE]',
    iconBg: 'bg-gradient-to-br from-[#DB2777] to-[#0284C7]',
    tagTone: 'bg-white/65 text-[#0C4A6E]',
  },
  {
    title: 'Produk Digital & Profil Anak',
    tag: 'E-Book & Multi Anak',
    desc: 'Koleksi e-book, worksheet, flashcard & planner resmi siap cetak, lengkap dengan dukungan multi profil anak dan sinkronisasi cloud.',
    meta: 'Aman & Praktis',
    icon: Package,
    cardBg: 'bg-gradient-to-br from-[#FBCFE8] via-[#E0F2FE] to-[#DBEAFE]',
    iconBg: 'bg-gradient-to-br from-[#EC4899] to-[#0EA5E9]',
    tagTone: 'bg-white/65 text-[#1E3A8A]',
  },
];

export const WelcomePanel: React.FC<WelcomePanelProps> = ({
  firebaseUser,
  authLoading,
  onGoogleSignIn,
  onEnterApp,
}) => {
  const [accessCode, setAccessCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [unauthorizedHost, setUnauthorizedHost] = useState('');
  const [copiedHost, setCopiedHost] = useState(false);
  const [verifiedInfo, setVerifiedInfo] = useState<{
    role: UserRole;
    accessMode: AccessMode;
    label: string;
  } | null>(null);

  const handleCopyHost = async () => {
    if (!unauthorizedHost) return;
    try {
      await navigator.clipboard.writeText(unauthorizedHost);
      setCopiedHost(true);
      setTimeout(() => setCopiedHost(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleVerifyAndEnter = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setUnauthorizedHost('');
    setVerifying(true);
    try {
      const res = await fetch('/api/auth/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: accessCode }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setErrorMsg(
          'Server verifikasi kode (/api) belum aktif di hosting ini. Jika aplikasi di-deploy sebagai situs statis di Vercel, jalankan backend server.ts pada host Node.js (mis. Cloud Run/Render/Railway) atau gunakan Publish langsung.'
        );
        setVerifiedInfo(null);
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setErrorMsg(data.message || 'Kode akses tidak valid.');
        setVerifiedInfo(null);
        return;
      }
      setVerifiedInfo({
        role: data.role,
        accessMode: data.accessMode,
        label: data.label,
      });
      onEnterApp(
        data.accessMode,
        data.role,
        typeof data.adminToken === 'string' ? data.adminToken : undefined
      );
    } catch {
      setErrorMsg('Gagal memverifikasi kode akses. Periksa koneksi Anda atau pastikan server aktif.');
    } finally {
      setVerifying(false);
    }
  };

  const handleGoogleClick = async () => {
    setErrorMsg('');
    setUnauthorizedHost('');
    setSigningIn(true);
    try {
      await onGoogleSignIn();
    } catch (err: unknown) {
      const rawMsg = err instanceof Error ? err.message : 'Gagal masuk dengan Google.';
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/unauthorized-domain' || rawMsg.includes('auth/unauthorized-domain')) {
        const host = typeof window !== 'undefined' ? window.location.hostname : '';
        setUnauthorizedHost(host);
        setErrorMsg(
          `Domain "${host}" belum diizinkan di Firebase Authentication. Tambahkan domain ini ke Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else if (code === 'auth/popup-blocked' || rawMsg.includes('auth/popup-blocked')) {
        setErrorMsg('Jendela login Google diblokir oleh browser. Izinkan pop-up untuk situs ini lalu coba lagi.');
      } else if (
        code === 'auth/popup-closed-by-user' ||
        rawMsg.includes('auth/popup-closed-by-user')
      ) {
        setErrorMsg('Login Google dibatalkan sebelum selesai.');
      } else {
        setErrorMsg(rawMsg);
      }
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Top Floating Bar */}
      <header className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#0EA5E9] text-white flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(236,72,153,0.45)]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="font-display text-xl font-bold text-[#1B2D52] block leading-tight">
              MomDadPintar
            </span>
            <span className="text-[11px] font-semibold text-[#64748B]">
              Rumah Tumbuh Kembang Anak Hebat
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#semua-fitur"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl bg-white/80 border border-white text-xs font-bold text-[#1B2D52] hover:bg-white transition-colors shadow-2xs"
          >
            Lihat Semua Fitur
          </a>
          {firebaseUser ? (
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#059669] bg-white/90 border border-[#A7F3D0] px-3.5 py-2 rounded-xl shadow-2xs">
              <UserCheck className="w-4 h-4" />
              <span className="max-w-[140px] truncate">{firebaseUser.displayName || firebaseUser.email}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleGoogleClick}
              disabled={signingIn || authLoading}
              className="px-4 py-2.5 rounded-xl bg-[#1C2F57] hover:bg-[#253D6E] text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-60 shadow-sm whitespace-nowrap"
            >
              {signingIn ? 'Menghubungkan...' : 'Masuk Google'}
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-10 flex-1">
        {/* Hero Split Panel */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Bold Navy Hero Banner with Image */}
          <div className="lg:col-span-7 hero-navy-banner rounded-[30px] overflow-hidden flex flex-col justify-between text-white border border-white/15">
            <div className="relative h-60 sm:h-72 lg:h-80 w-full overflow-hidden">
              <img
                src="/src/assets/images/hero_family_photo_1797874177129.jpg"
                alt="Ayah, Bunda, dan anak-anak membaca serta bermain balok bersama"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C2F57] via-[#1C2F57]/35 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 space-y-2">
                <p className="text-xs font-bold tracking-wide text-[#F9A8D4]">
                  APLIKASI PENDAMPING KELUARGA · USIA 0–10 TAHUN
                </p>
                <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-bold leading-tight text-white text-balance">
                  Semua Kebutuhan Tumbuh Kembang, Kurikulum &amp; Main Anak dalam Satu Rumah
                </h1>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-sm text-[#DCEBFA] leading-relaxed">
                MomDadPintar menemani Ayah &amp; Bunda setiap hari mulai dari stimulasi 0–5 tahun,
                ceklis deteksi dini, kurikulum Islami, 6 kurikulum dunia, jadwal anti-jenuh 1 tahun
                usia 1–10 tahun, 1.000 kartu pintar ID–EN, kurva WHO, gizi, hingga 19 game edukasi.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { num: '13', label: 'Modul Terpadu', tone: 'text-[#7DD3FC]' },
                  { num: '1.000', label: 'Kartu ID–EN', tone: 'text-[#F9A8D4]' },
                  { num: '52', label: 'Minggu Jadwal', tone: 'text-[#A5F3FC]' },
                  { num: '19', label: 'Game · 275 Level', tone: 'text-[#FDE047]' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-3 backdrop-blur-xs"
                  >
                    <p className={`text-2xl font-bold font-mono-num ${stat.tone}`}>{stat.num}</p>
                    <p className="text-[11px] font-semibold text-white/85 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Glossy Access Gate Card */}
          <div className="lg:col-span-5 bg-white/90 backdrop-blur-md border border-white rounded-[30px] overflow-hidden flex flex-col justify-between shadow-[0_18px_40px_-18px_rgba(27,45,82,0.25)]">
            <div className="h-2.5 w-full bg-gradient-to-r from-[#EC4899] via-[#A78BFA] to-[#0EA5E9]" />

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-bold text-[#DB2777] uppercase tracking-wide mb-1.5">
                    Gerbang Masuk MomDadPintar
                  </p>
                  <h2 className="text-2xl font-bold text-[#142442]">
                    Mulai Petualangan Si Kecil
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
                    Hubungkan akun Google (opsional) untuk menyimpan riwayat lintas perangkat, lalu
                    masukkan kode akses keluarga Anda.
                  </p>
                </div>

                {/* Step 1: Google Auth */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-[#E0F2FE]/80 to-[#FCE7F3]/80 border border-white shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#1B2D52]">
                        1. Akun Google (Sinkron Cloud)
                      </p>
                      <p className="text-[11px] text-[#475569] mt-0.5 truncate">
                        {firebaseUser
                          ? `Terhubung: ${firebaseUser.displayName || firebaseUser.email}`
                          : 'Data anak aman tersimpan & bisa dibuka di HP/laptop.'}
                      </p>
                    </div>
                    {firebaseUser ? (
                      <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                    ) : (
                      <button
                        type="button"
                        onClick={handleGoogleClick}
                        disabled={signingIn || authLoading}
                        className="px-3.5 py-2 rounded-xl bg-white border border-[#BAE6FD] text-[#0284C7] text-xs font-bold hover:bg-[#F0F9FF] transition-colors shrink-0 cursor-pointer disabled:opacity-60 shadow-2xs"
                      >
                        {signingIn ? 'Proses...' : 'Masuk Google'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Step 2: Access Code Form */}
                <form onSubmit={handleVerifyAndEnter} className="space-y-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="access-code-input"
                      className="block text-xs font-bold text-[#142442]"
                    >
                      2. Masukkan Kode Akses
                    </label>

                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="access-code-input"
                        type={showCode ? 'text' : 'password'}
                        value={accessCode}
                        onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                        placeholder="Masukkan kode akses dari Admin..."
                        autoComplete="off"
                        className="w-full pl-10 pr-11 py-3.5 rounded-2xl border border-[#DCE6F5] bg-[#F6FAFF] text-sm font-mono-num font-semibold text-[#142442] focus:outline-none focus:ring-2 focus:ring-[#F472B6] focus:border-[#EC4899] focus:bg-white transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCode((s) => !s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#DB2777] cursor-pointer"
                        aria-label={showCode ? 'Sembunyikan kode akses' : 'Tampilkan kode akses'}
                      >
                        {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-[11px] text-[#64748B] leading-relaxed">
                      Belum punya kode akses? Hubungi Admin untuk mendapatkan kode akses keluarga Anda.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="text-xs font-semibold text-[#BE123C] bg-[#FFF1F2] border border-[#FECDD3] rounded-xl px-3.5 py-2.5 space-y-2">
                      <p className="leading-relaxed">{errorMsg}</p>
                      {unauthorizedHost && (
                        <button
                          type="button"
                          onClick={handleCopyHost}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#FDA4AF] text-[#BE123C] hover:bg-[#FFE4E6] text-[11px] font-bold cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          <span>
                            {copiedHost ? 'Domain disalin!' : `Salin Domain: ${unauthorizedHost}`}
                          </span>
                        </button>
                      )}
                    </div>
                  )}

                  {verifiedInfo && (
                    <p className="text-xs font-semibold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-3.5 py-2.5">
                      Terverifikasi: {verifiedInfo.label}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={verifying}
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#EC4899] via-[#DB2777] to-[#0EA5E9] hover:brightness-105 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 shadow-[0_12px_24px_-10px_rgba(219,39,119,0.5)]"
                  >
                    <span>{verifying ? 'Memverifikasi...' : 'Masuk ke MomDadPintar'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              <div className="pt-4 border-t border-[#E2EEF9] flex items-center justify-between text-xs font-semibold text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <Baby className="w-3.5 h-3.5 text-[#EC4899]" />
                  Multi Profil Anak
                </span>
                <span>Ramah Anak &amp; Orang Tua</span>
              </div>
            </div>
          </div>
        </section>

        {/* Full Feature Showcase explaining ALL app features */}
        <section id="semua-fitur" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#DB2777]">
                Kenali Isi Aplikasi
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B2D52]">
                13 Fitur Lengkap di Dalam MomDadPintar
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md">
              Dirancang agar mudah dipakai sehari-hari di rumah bersama Ayah, Bunda, dan buah hati.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURE_SHOWCASE.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`${feat.cardBg} border border-white/80 rounded-[26px] p-5 shadow-[0_12px_26px_-16px_rgba(27,45,82,0.22)] flex flex-col justify-between gap-4`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold ${feat.tagTone}`}
                      >
                        {feat.tag}
                      </span>
                      <span className="text-[11px] font-semibold text-[#1B2D52]/70">
                        Siap Pakai
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-13 h-13 rounded-2xl ${feat.iconBg} text-white flex items-center justify-center shrink-0 shadow-[0_8px_18px_-8px_rgba(27,45,82,0.38)]`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#1B2D52] leading-snug">
                          {feat.title}
                        </h3>
                        <p className="text-[11px] font-semibold text-[#475569] mt-0.5">
                          MomDadPintar · {feat.meta}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-white/60 flex items-center justify-between text-xs font-bold text-[#1B2D52]/80">
                    <span>Tersedia Setelah Masuk</span>
                    <span>→</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className="hero-navy-banner rounded-[28px] p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold">
              Siap Menemani Hari Seru Buah Hati di Rumah?
            </h3>
            <p className="text-xs sm:text-sm text-[#DCEBFA] leading-relaxed">
              Masukkan kode akses dari Admin di atas untuk membuka seluruh kurikulum, jadwal 1 tahun,
              grafik pertumbuhan WHO, menu gizi, serta 19 game edukasi anak.
            </p>
          </div>
          <a
            href="#access-code-input"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('access-code-input')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              document.getElementById('access-code-input')?.focus();
            }}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#F9A8D4] to-[#7DD3FC] text-[#142442] text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 hover:brightness-105 transition-all shadow-md"
          >
            <span>Mulai Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </section>
      </main>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { Award, Eye, EyeOff, RefreshCw, Star, Volume2 } from 'lucide-react';
import { sfx, speakText, stopSpeaking } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

type FlashCat = 'memori' | 'matematika' | 'nalar' | 'islami';

interface FlashCardItem {
  level: number;
  category: FlashCat;
  story: string;
  question: string;
  options: string[];
  answer: string;
}

const FLASH_CARDS: FlashCardItem[] = [
  // Memori
  { level: 1, category: 'memori', story: 'Ibu membeli dua apel merah dan satu pisang kuning di pasar.', question: 'Buah apa yang warnanya kuning?', options: ['Pisang', 'Apel merah', 'Jeruk', 'Anggur'], answer: 'Pisang' },
  { level: 2, category: 'memori', story: 'Alya pergi ke taman memakai topi biru, membawa botol minum hijau, dan buku cerita.', question: 'Apa warna topi yang dipakai Alya?', options: ['Biru', 'Hijau', 'Kuning', 'Merah'], answer: 'Biru' },
  { level: 3, category: 'memori', story: 'Di rak meja ada tiga benda: pensil panjang, penghapus putih, dan penggaris kayu. Zidan meminjam penghapus.', question: 'Benda apa yang dipinjam Zidan?', options: ['Penghapus putih', 'Pensil panjang', 'Penggaris kayu', 'Buku'], answer: 'Penghapus putih' },
  // Matematika
  { level: 1, category: 'matematika', story: 'Raka punya tiga kelereng. Ayah memberi dua kelereng lagi kepada Raka.', question: 'Berapa kelereng Raka sekarang?', options: ['5', '4', '6', '3'], answer: '5' },
  { level: 2, category: 'matematika', story: 'Di piring ada enam kue bolu. Adik makan dua kue bolu setelah mandi.', question: 'Berapa kue bolu yang tersisa di piring?', options: ['4', '3', '5', '8'], answer: '4' },
  { level: 3, category: 'matematika', story: 'Ada dua keranjang buah. Setiap keranjang berisi empat jeruk manis.', question: 'Berapa jumlah semua jeruk?', options: ['8', '6', '10', '7'], answer: '8' },
  // Nalar
  { level: 1, category: 'nalar', story: 'Langit mulai gelap, awan hitam datang, dan angin bertiup kencang sebelum kita keluar rumah.', question: 'Apa yang sebaiknya kita siapkan?', options: ['Payung', 'Kacamata renang', 'Layangan', 'Kipas angin'], answer: 'Payung' },
  { level: 2, category: 'nalar', story: 'Nadia baru selesai bermain pasir di halaman. Tangannya kotor dan jam makan siang sudah tiba.', question: 'Apa langkah pertama yang paling baik dilakukan Nadia?', options: ['Cuci tangan pakai sabun', 'Langsung tidur', 'Makan sambil bermain pasir', 'Menyiram bantal'], answer: 'Cuci tangan pakai sabun' },
  { level: 3, category: 'nalar', story: 'Matahari terbit di pagi hari saat ayam berkokok dan udara masih sejuk.', question: 'Apa yang biasa dilakukan anak hebat setelah bangun pagi?', options: ['Merapikan tempat tidur', 'Berteriak keras', 'Membuang mainan', 'Tidur lagi seharian'], answer: 'Merapikan tempat tidur' },
  // Islami
  { level: 1, category: 'islami', story: 'Sebelum mulai makan buah bersama keluarga, Hana mengangkat kedua tangan kecilnya.', question: 'Kalimat baik apa yang diucapkan sebelum makan?', options: ['Bismillah', 'Alhamdulillah saja', 'Astagfirullah', 'Sampai jumpa'], answer: 'Bismillah' },
  { level: 2, category: 'islami', story: 'Selesai mendapat hadiah buku dari kakek, Omar tersenyum senang dan berterima kasih.', question: 'Kalimat syukur kepada Allah setelah diberi nikmat adalah?', options: ['Alhamdulillah', 'Bismillah', 'InsyaAllah', 'Subhanallah'], answer: 'Alhamdulillah' },
  { level: 3, category: 'islami', story: 'Faza tidak sengaja menjatuhkan pensil temannya di meja kelas hingga jatuh ke lantai.', question: 'Sikap anak shalih yang benar adalah?', options: ['Mengambilkan & minta maaf', 'Berlari pergi', 'Menyalahkan teman', 'Tertawa keras'], answer: 'Mengambilkan & minta maaf' },
];

const CATEGORIES: { id: FlashCat; label: string; emoji: string }[] = [
  { id: 'memori', label: 'Memori', emoji: '🧠' },
  { id: 'matematika', label: 'Matematika', emoji: '🔢' },
  { id: 'nalar', label: 'Nalar', emoji: '💡' },
  { id: 'islami', label: 'Adab Islami', emoji: '🌙' },
];

export const FlashCardListeningGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [category, setCategory] = useState<FlashCat>('memori');
  const [levelNum, setLevelNum] = useState(1);
  const [showStory, setShowStory] = useState(true);
  const [slowMode, setSlowMode] = useState(true);
  const [picked, setPicked] = useState<string | null>(null);
  const [speakingNotice, setSpeakingNotice] = useState<string | null>(null);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const current = FLASH_CARDS.find((c) => c.category === category && c.level === levelNum) || FLASH_CARDS[0];
  const isCorrect = picked === current.answer;

  const handleListen = () => {
    const ok = speakText(
      `Dengarkan ceritanya. ${current.story} Pertanyaannya: ${current.question}`,
      'id-ID',
      muted,
      slowMode ? 0.84 : 1.0
    );
    if (!ok) {
      setSpeakingNotice(muted ? 'Suara sedang dimatikan. Aktifkan ikon speaker di kanan atas.' : 'Browser belum mendukung suara otomatis, silakan bacakan teks untuk si kecil.');
    } else {
      setSpeakingNotice('Sedang membacakan cerita...');
      setTimeout(() => setSpeakingNotice(null), 2600);
    }
  };

  const handlePick = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === current.answer) {
      sfx.win(muted);
      onCompleteLevel(`${category}_${levelNum}`, 100 + levelNum * 20, 3);
    } else {
      sfx.wrong(muted);
    }
  };

  const goTo = (cat: FlashCat, lvl: number) => {
    stopSpeaking();
    sfx.tap(muted);
    setCategory(cat);
    setLevelNum(lvl);
    setPicked(null);
    setSpeakingNotice(null);
  };

  return (
    <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-2xl mx-auto space-y-6">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => goTo(cat.id, 1)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              category === cat.id
                ? 'bg-[#0284C7] text-white'
                : 'bg-[#F0F9FF] text-[#0369A1] hover:bg-[#E0F2FE]'
            }`}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Level Dots */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5">
          {[1, 2, 3].map((lvl) => {
            const stars = levelMap[`${category}_${lvl}`] ?? 0;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => goTo(category, lvl)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer inline-flex items-center gap-1 ${
                  levelNum === lvl
                    ? 'bg-[#FEF9C3] border-[#FDE047] text-[#78350F]'
                    : 'bg-white border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]'
                }`}
              >
                <span>Level {lvl}</span>
                {stars > 0 && <Star className="w-3.5 h-3.5 text-[#D97706] fill-[#FBBF24]" />}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowStory((s) => !s)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0369A1] hover:text-[#0284C7] cursor-pointer"
        >
          {showStory ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showStory ? 'Sembunyikan Teks' : 'Tampilkan Teks'}</span>
        </button>
      </div>

      {/* Flash Card Body */}
      <div className="bg-gradient-to-b from-[#EEF2FF] to-[#F8FAFC] border border-[#C7D2FE] rounded-3xl p-6 sm:p-8 space-y-5 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleListen}
            className="px-6 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <Volume2 className="w-5 h-5" />
            <span>Putar Suara Cerita</span>
          </button>
          <button
            type="button"
            onClick={() => setSlowMode((s) => !s)}
            className="px-4 py-3 rounded-2xl bg-white border border-[#C7D2FE] text-[#334155] text-xs font-bold cursor-pointer"
          >
            Tempo: {slowMode ? 'Pelan' : 'Normal'}
          </button>
        </div>

        {speakingNotice && (
          <p className="text-xs font-semibold text-[#4338CA]">{speakingNotice}</p>
        )}

        {showStory ? (
          <div className="bg-white border border-[#E0E7FF] rounded-2xl p-5 space-y-2">
            <p className="text-xs font-bold text-[#6366F1]">Cerita Pendek</p>
            <p className="text-base sm:text-lg font-semibold text-[#14283C] leading-relaxed">
              “{current.story}”
            </p>
          </div>
        ) : (
          <div className="bg-white/70 border border-dashed border-[#A5B4FC] rounded-2xl p-5">
            <p className="text-sm font-semibold text-[#4338CA]">
              Mode Fokus Dengar aktif. Tekan “Putar Suara Cerita” di atas!
            </p>
          </div>
        )}

        <div className="space-y-1">
          <p className="text-xs font-bold text-[#64748B]">Pertanyaan:</p>
          <p className="text-lg sm:text-xl font-bold text-[#14283C]">{current.question}</p>
        </div>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {current.options.map((opt) => {
          let cls = 'bg-[#FEF9C3] hover:bg-[#FEF08A] border-[#FDE047] text-[#78350F]';
          if (picked) {
            if (opt === current.answer) cls = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]';
            else if (opt === picked) cls = 'bg-[#FFF1F2] border-[#FB7185] text-[#BE123C]';
            else cls = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]';
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handlePick(opt)}
              className={`min-h-[56px] rounded-2xl border-2 px-4 py-3 font-bold text-base transition-colors cursor-pointer ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className={`rounded-2xl p-5 text-center space-y-3 border ${isCorrect ? 'bg-[#ECFDF5] border-[#6EE7B7]' : 'bg-[#FFF1F2] border-[#FDA4AF]'}`}>
          {isCorrect ? (
            <>
              <Award className="w-10 h-10 text-[#059669] mx-auto" />
              <p className="text-base font-bold text-[#065F46]">
                Hebat! Pendengaran dan fokusmu luar biasa (3 Bintang).
              </p>
              <button
                type="button"
                onClick={() => {
                  if (levelNum < 3) goTo(category, levelNum + 1);
                  else {
                    const nextIdx = (CATEGORIES.findIndex((c) => c.id === category) + 1) % CATEGORIES.length;
                    goTo(CATEGORIES[nextIdx].id, 1);
                  }
                }}
                className="px-6 py-2.5 rounded-xl bg-[#059669] text-white font-bold text-sm cursor-pointer"
              >
                {levelNum < 3 ? `Lanjut Level ${levelNum + 1}` : 'Lanjut Kategori Berikutnya'}
              </button>
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-[#BE123C]">
                Belum tepat, jawaban benar adalah “{current.answer}”.
              </p>
              <button
                type="button"
                onClick={() => setPicked(null)}
                className="px-5 py-2.5 rounded-xl bg-[#E11D48] text-white font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> Coba Dengar Lagi
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

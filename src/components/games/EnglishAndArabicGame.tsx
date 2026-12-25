import React, { useState } from 'react';
import { ArrowLeft, Award, RefreshCw, Star, Volume2 } from 'lucide-react';
import { sfx, speakText } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

interface VocabEntry {
  emoji: string;
  target: string; // English word or Arabic script
  latin?: string; // transliteration for Arabic
  meaning: string; // Indonesian
}

interface VocabCategory {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  bg: string;
  border: string;
  items: VocabEntry[];
}

const ENGLISH_CATS: VocabCategory[] = [
  {
    id: 'verbs',
    title: 'Kata Kerja',
    subtitle: 'Verbs',
    emoji: '🏃',
    bg: 'bg-[#FFF1F2]',
    border: 'border-[#FECDD3]',
    items: [
      { emoji: '🏃', target: 'Run', meaning: 'Berlari' },
      { emoji: '🍽️', target: 'Eat', meaning: 'Makan' },
      { emoji: '😴', target: 'Sleep', meaning: 'Tidur' },
      { emoji: '📖', target: 'Read', meaning: 'Membaca' },
      { emoji: '🏊', target: 'Swim', meaning: 'Berenang' },
      { emoji: '✍️', target: 'Write', meaning: 'Menulis' },
    ],
  },
  {
    id: 'animals',
    title: 'Hewan',
    subtitle: 'Animals',
    emoji: '🦁',
    bg: 'bg-[#FEF9C3]',
    border: 'border-[#FDE047]',
    items: [
      { emoji: '🐱', target: 'Cat', meaning: 'Kucing' },
      { emoji: '🦁', target: 'Lion', meaning: 'Singa' },
      { emoji: '🐘', target: 'Elephant', meaning: 'Gajah' },
      { emoji: '🐰', target: 'Rabbit', meaning: 'Kelinci' },
      { emoji: '🐟', target: 'Fish', meaning: 'Ikan' },
      { emoji: '🐦', target: 'Bird', meaning: 'Burung' },
    ],
  },
  {
    id: 'fruits',
    title: 'Buah',
    subtitle: 'Fruits',
    emoji: '🍓',
    bg: 'bg-[#FCE7F3]',
    border: 'border-[#FBCFE8]',
    items: [
      { emoji: '🍎', target: 'Apple', meaning: 'Apel' },
      { emoji: '🍌', target: 'Banana', meaning: 'Pisang' },
      { emoji: '🍊', target: 'Orange', meaning: 'Jeruk' },
      { emoji: '🍓', target: 'Strawberry', meaning: 'Stroberi' },
      { emoji: '🍇', target: 'Grape', meaning: 'Anggur' },
      { emoji: '🍉', target: 'Watermelon', meaning: 'Semangka' },
    ],
  },
  {
    id: 'nouns',
    title: 'Kata Benda',
    subtitle: 'Nouns',
    emoji: '🎒',
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#DDD6FE]',
    items: [
      { emoji: '📚', target: 'Book', meaning: 'Buku' },
      { emoji: '✏️', target: 'Pencil', meaning: 'Pensil' },
      { emoji: '🪑', target: 'Chair', meaning: 'Kursi' },
      { emoji: '🏠', target: 'House', meaning: 'Rumah' },
      { emoji: '⏰', target: 'Clock', meaning: 'Jam' },
      { emoji: '⚽', target: 'Ball', meaning: 'Bola' },
    ],
  },
  {
    id: 'vehicles',
    title: 'Kendaraan',
    subtitle: 'Vehicles',
    emoji: '🚗',
    bg: 'bg-[#E0F2FE]',
    border: 'border-[#7DD3FC]',
    items: [
      { emoji: '🚗', target: 'Car', meaning: 'Mobil' },
      { emoji: '🚌', target: 'Bus', meaning: 'Bus' },
      { emoji: '🚲', target: 'Bicycle', meaning: 'Sepeda' },
      { emoji: '✈️', target: 'Airplane', meaning: 'Pesawat' },
      { emoji: '🚢', target: 'Ship', meaning: 'Kapal' },
      { emoji: '🚂', target: 'Train', meaning: 'Kereta' },
    ],
  },
  {
    id: 'body',
    title: 'Bagian Tubuh',
    subtitle: 'Body Parts',
    emoji: '😊',
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#86EFAC]',
    items: [
      { emoji: '👀', target: 'Eyes', meaning: 'Mata' },
      { emoji: '👃', target: 'Nose', meaning: 'Hidung' },
      { emoji: '👂', target: 'Ears', meaning: 'Telinga' },
      { emoji: '✋', target: 'Hand', meaning: 'Tangan' },
      { emoji: '🦶', target: 'Foot', meaning: 'Kaki' },
      { emoji: '🦷', target: 'Tooth', meaning: 'Gigi' },
    ],
  },
];

const ARABIC_CATS: VocabCategory[] = [
  {
    id: 'hijaiyah',
    title: 'Huruf Hijaiyah',
    subtitle: 'الحروف الهجائية',
    emoji: '📖',
    bg: 'bg-[#E0F2FE]',
    border: 'border-[#7DD3FC]',
    items: [
      { emoji: '1️⃣', target: 'أ', latin: 'Alif', meaning: 'Huruf tegak lurus' },
      { emoji: '•', target: 'ب', latin: 'Ba', meaning: 'Satu titik di bawah' },
      { emoji: '••', target: 'ت', latin: 'Ta', meaning: 'Dua titik di atas' },
      { emoji: '•••', target: 'ث', latin: 'Tsa', meaning: 'Tiga titik di atas' },
      { emoji: '🌙', target: 'ج', latin: 'Jim', meaning: 'Satu titik di tengah' },
      { emoji: '✨', target: 'ح', latin: 'Ha', meaning: 'Bersih tanpa titik' },
    ],
  },
  {
    id: 'animals',
    title: 'Nama Hewan',
    subtitle: 'الحيوانات',
    emoji: '🦁',
    bg: 'bg-[#FEF9C3]',
    border: 'border-[#FDE047]',
    items: [
      { emoji: '🐱', target: 'قِطٌّ', latin: 'Qitthun', meaning: 'Kucing' },
      { emoji: '🦁', target: 'أَسَدٌ', latin: 'Asadun', meaning: 'Singa' },
      { emoji: '🐘', target: 'فِيلٌ', latin: 'Fiilun', meaning: 'Gajah' },
      { emoji: '🐟', target: 'سَمَكٌ', latin: 'Samakun', meaning: 'Ikan' },
      { emoji: '🐦', target: 'طَيْرٌ', latin: 'Thairun', meaning: 'Burung' },
      { emoji: '🐰', target: 'أَرْنَبٌ', latin: 'Arnabun', meaning: 'Kelinci' },
    ],
  },
  {
    id: 'fruits',
    title: 'Buah-buahan',
    subtitle: 'الفواكه',
    emoji: '🍎',
    bg: 'bg-[#FCE7F3]',
    border: 'border-[#FBCFE8]',
    items: [
      { emoji: '🍎', target: 'تُفَّاحَةٌ', latin: 'Tuffaahatun', meaning: 'Apel' },
      { emoji: '🍌', target: 'مَوْزٌ', latin: 'Mauzun', meaning: 'Pisang' },
      { emoji: '🍊', target: 'بُرْتُقَالٌ', latin: 'Burtuqaalun', meaning: 'Jeruk' },
      { emoji: '🍇', target: 'عِنَبٌ', latin: '‘Inabun', meaning: 'Anggur' },
      { emoji: '🍉', target: 'بِطِّيخٌ', latin: 'Bitthiikhun', meaning: 'Semangka' },
      { emoji: '🌴', target: 'تَمْرٌ', latin: 'Tamrun', meaning: 'Kurma' },
    ],
  },
  {
    id: 'verbs',
    title: 'Kata Kerja',
    subtitle: 'الأفعال',
    emoji: '🤲',
    bg: 'bg-[#FFF1F2]',
    border: 'border-[#FECDD3]',
    items: [
      { emoji: '📖', target: 'يَقْرَأُ', latin: 'Yaqra’u', meaning: 'Membaca' },
      { emoji: '✍️', target: 'يَكْتُبُ', latin: 'Yaktubu', meaning: 'Menulis' },
      { emoji: '🍽️', target: 'يَأْكُلُ', latin: 'Ya’kulu', meaning: 'Makan' },
      { emoji: '🥤', target: 'يَشْرَبُ', latin: 'Yasyrabu', meaning: 'Minum' },
      { emoji: '😴', target: 'يَنَامُ', latin: 'Yanaamu', meaning: 'Tidur' },
      { emoji: '🚶', target: 'يَمْشِي', latin: 'Yamsyii', meaning: 'Berjalan' },
    ],
  },
  {
    id: 'objects',
    title: 'Benda di Rumah',
    subtitle: 'الأشياء',
    emoji: '🏠',
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#86EFAC]',
    items: [
      { emoji: '🏠', target: 'بَيْتٌ', latin: 'Baitun', meaning: 'Rumah' },
      { emoji: '🚪', target: 'بَابٌ', latin: 'Baabun', meaning: 'Pintu' },
      { emoji: '📚', target: 'كِتَابٌ', latin: 'Kitaabun', meaning: 'Buku' },
      { emoji: '✏️', target: 'قَلَمٌ', latin: 'Qalamun', meaning: 'Pena' },
      { emoji: '🪑', target: 'كُرْسِيٌّ', latin: 'Kursiyyun', meaning: 'Kursi' },
      { emoji: '🕌', target: 'مَسْجِدٌ', latin: 'Masjidun', meaning: 'Masjid' },
    ],
  },
  {
    id: 'vehicles',
    title: 'Kendaraan',
    subtitle: 'وسائل النقل',
    emoji: '🚗',
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#DDD6FE]',
    items: [
      { emoji: '🚗', target: 'سَيَّارَةٌ', latin: 'Sayyaaratun', meaning: 'Mobil' },
      { emoji: '🚌', target: 'حَافِلَةٌ', latin: 'Haafilatun', meaning: 'Bus' },
      { emoji: '🚲', target: 'دَرَّاجَةٌ', latin: 'Darraajatun', meaning: 'Sepeda' },
      { emoji: '✈️', target: 'طَائِرَةٌ', latin: 'Thaa’iratun', meaning: 'Pesawat' },
      { emoji: '🚢', target: 'سَفِينَةٌ', latin: 'Safiinatun', meaning: 'Kapal' },
      { emoji: '🚂', target: 'قِطَارٌ', latin: 'Qithaarun', meaning: 'Kereta' },
    ],
  },
];

interface LanguageGameProps extends GameComponentProps {
  language: 'en' | 'ar';
}

function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export const EnglishAndArabicGame: React.FC<LanguageGameProps> = ({
  language,
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const cats = language === 'en' ? ENGLISH_CATS : ARABIC_CATS;
  const langTag = language === 'en' ? 'en-US' : 'ar-SA';
  const [selectedCat, setSelectedCat] = useState<VocabCategory | null>(null);
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn');
  const [quizLevel, setQuizLevel] = useState<1 | 2 | 3>(1);
  const [quizItems, setQuizItems] = useState<VocabEntry[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const openCategory = (cat: VocabCategory) => {
    sfx.tap(muted);
    setSelectedCat(cat);
    setMode('learn');
    setFinished(false);
    setPicked(null);
  };

  const startQuiz = (cat: VocabCategory, lvl: 1 | 2 | 3) => {
    sfx.tap(muted);
    const pool = shuffle(cat.items);
    const count = lvl === 1 ? 3 : lvl === 2 ? 4 : 6;
    setQuizLevel(lvl);
    setQuizItems(pool.slice(0, Math.min(count, pool.length)));
    setQIdx(0);
    setCorrect(0);
    setPicked(null);
    setFinished(false);
    setMode('quiz');
  };

  const playWord = (entry: VocabEntry) => {
    const ok = speakText(entry.target, langTag, muted, language === 'ar' ? 0.8 : 0.9);
    if (!ok) sfx.tap(muted);
  };

  if (selectedCat) {
    if (mode === 'quiz') {
      const current = quizItems[qIdx];
      const distractors = selectedCat.items
        .filter((item) => item.meaning !== current.meaning)
        .map((i) => i.meaning);
      const options = shuffle([current.meaning, ...shuffle(distractors).slice(0, 3)]);
      const total = quizItems.length;
      const earnedStars = correct === total ? 3 : correct >= Math.ceil(total * 0.6) ? 2 : 1;

      const handleAnswer = (opt: string) => {
        if (picked) return;
        setPicked(opt);
        const ok = opt === current.meaning;
        const nextCorrect = ok ? correct + 1 : correct;
        setCorrect(nextCorrect);
        if (ok) sfx.correct(muted);
        else sfx.wrong(muted);

        setTimeout(() => {
          setPicked(null);
          if (qIdx + 1 >= total) {
            setFinished(true);
            const finalStars = nextCorrect === total ? 3 : nextCorrect >= Math.ceil(total * 0.6) ? 2 : 1;
            if (finalStars >= 2) sfx.win(muted);
            onCompleteLevel(`${selectedCat.id}_lvl${quizLevel}`, nextCorrect * 25, finalStars);
          } else {
            setQIdx((i) => i + 1);
          }
        }, 800);
      };

      return (
        <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-2xl mx-auto space-y-6 text-center">
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => setMode('learn')} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
              <ArrowLeft className="w-4 h-4" /> Kartu Belajar
            </button>
            <span className="text-xs font-bold text-[#475569]">
              {selectedCat.title} · Kuis Level {quizLevel}
            </span>
          </div>

          {!finished ? (
            <>
              <div className="flex items-center justify-between text-xs font-bold text-[#64748B]">
                <span className="font-mono-num">Soal {qIdx + 1} / {total}</span>
                <span className="font-mono-num text-[#0284C7]">Benar: {correct}</span>
              </div>

              <div className={`${selectedCat.bg} border ${selectedCat.border} rounded-3xl p-8 space-y-3`}>
                {quizLevel < 3 && <div className="text-5xl">{current.emoji}</div>}
                <p className={`font-bold text-[#14283C] ${language === 'ar' ? 'text-5xl' : 'text-4xl'}`}>
                  {current.target}
                </p>
                {current.latin && quizLevel === 1 && (
                  <p className="text-base font-bold text-[#0369A1]">{current.latin}</p>
                )}
                <button
                  type="button"
                  onClick={() => playWord(current)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#DCEBFA] text-xs font-bold text-[#0369A1] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Dengar Pelafalan
                </button>
              </div>

              <p className="text-sm font-bold text-[#475569]">Apa arti kata di atas dalam Bahasa Indonesia?</p>

              <div className="grid grid-cols-2 gap-3">
                {options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleAnswer(opt)}
                    className={`min-h-[56px] rounded-2xl border-2 px-4 py-3 font-bold text-base cursor-pointer transition-colors ${
                      picked
                        ? opt === current.meaning
                          ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                          : opt === picked
                          ? 'bg-[#FFF1F2] border-[#FB7185] text-[#BE123C]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]'
                        : 'bg-[#FEF9C3] hover:bg-[#FEF08A] border-[#FDE047] text-[#78350F]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="py-6 space-y-4">
              <Award className="w-16 h-16 text-[#D97706] mx-auto" />
              <h3 className="text-2xl font-bold text-[#14283C]">Kuis Level {quizLevel} Selesai!</h3>
              <p className="text-sm font-bold text-[#0284C7] font-mono-num">Benar: {correct} / {total}</p>
              <div className="flex justify-center gap-1.5">
                {[1, 2, 3].map((s) => (
                  <Star key={s} className={`w-8 h-8 ${s <= earnedStars ? 'text-[#F59E0B] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => startQuiz(selectedCat, quizLevel)} className="px-5 py-2.5 rounded-xl bg-white border border-[#CFE7FB] text-[#0369A1] font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer">
                  <RefreshCw className="w-4 h-4" /> Ulangi
                </button>
                {quizLevel < 3 && (
                  <button type="button" onClick={() => startQuiz(selectedCat, (quizLevel + 1) as 2 | 3)} className="px-5 py-2.5 rounded-xl bg-[#0284C7] text-white font-bold text-sm cursor-pointer">
                    Lanjut Level {quizLevel + 1}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={() => setSelectedCat(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Pilih Kategori
          </button>
          <span className="text-xs font-bold text-[#475569]">
            {selectedCat.title} · {selectedCat.subtitle}
          </span>
        </div>

        <p className="text-sm text-[#475569]">
          Ketuk setiap kartu untuk mendengar pelafalan, lalu uji hafalan di kuis 3 level!
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {selectedCat.items.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => playWord(item)}
              className={`${selectedCat.bg} border ${selectedCat.border} rounded-2xl p-5 text-center hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2`}
            >
              <div className="text-4xl">{item.emoji}</div>
              <p className={`font-bold text-[#14283C] ${language === 'ar' ? 'text-3xl' : 'text-xl'}`}>
                {item.target}
              </p>
              {item.latin && <p className="text-xs font-bold text-[#0369A1]">{item.latin}</p>}
              <p className="text-xs text-[#475569]">{item.meaning}</p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0284C7]">
                <Volume2 className="w-3.5 h-3.5" /> Dengar
              </span>
            </button>
          ))}
        </div>

        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-4 space-y-3">
          <p className="text-xs font-bold text-[#334155]">Mulai Kuis Tebak Arti (3 Level)</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {([1, 2, 3] as (1 | 2 | 3)[]).map((lvl) => {
              const stars = levelMap[`${selectedCat.id}_lvl${lvl}`] ?? 0;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => startQuiz(selectedCat, lvl)}
                  className="py-3 px-4 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs flex items-center justify-between cursor-pointer"
                >
                  <span>Level {lvl} · {lvl === 1 ? '3 Soal' : lvl === 2 ? '4 Soal' : '6 Soal (Tanpa Gambar)'}</span>
                  <span className="inline-flex gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star key={s} className={`w-3 h-3 ${s <= stars ? 'text-[#FDE047] fill-[#FDE047]' : 'text-sky-200/40'}`} />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#CFE7FB] rounded-[24px] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#14283C]">
          {language === 'en' ? 'Halo! Mau belajar kosakata English apa hari ini?' : 'أَهْلًا وَسَهْلًا! Pilih pelajaran Bahasa Arab hari ini.'}
        </p>
        <span className="text-xs font-bold text-[#0369A1] font-mono-num">6 Kategori · 18 Level Kuis</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {cats.map((cat) => {
          const done = [1, 2, 3].filter((lvl) => (levelMap[`${cat.id}_lvl${lvl}`] ?? 0) > 0).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => openCategory(cat)}
              className={`${cat.bg} border ${cat.border} rounded-[26px] p-5 text-center hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2.5`}
            >
              <div className="w-14 h-14 rounded-2xl bg-white mx-auto flex items-center justify-center text-3xl shadow-2xs">
                {cat.emoji}
              </div>
              <div>
                <h4 className="font-bold text-base text-[#14283C]">{cat.title}</h4>
                <p className="text-xs text-[#475569]">{cat.subtitle}</p>
              </div>
              <p className="text-[11px] font-bold font-mono-num text-[#334155]">{done} / 3 level kuis</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Brain,
  ChevronRight,
  Palette,
  RefreshCw,
  Star,
} from 'lucide-react';
import { sfx } from './gameAudio';

export interface GameComponentProps {
  muted: boolean;
  levelMap: Record<string, number>;
  onCompleteLevel: (levelId: string, score: number, stars: number) => void;
}

type BrainSide = 'kiri' | 'kanan';
type Difficulty = 'mudah' | 'sedang' | 'sulit';

interface MiniGameDef {
  id: string;
  side: BrainSide;
  title: string;
  subtitle: string;
  emoji: string;
  tint: string;
  border: string;
}

const MINI_GAMES: MiniGameDef[] = [
  // Otak Kiri
  { id: 'hitung_buah', side: 'kiri', title: 'Hitung Buah', subtitle: 'Hitung jumlah gambar', emoji: '🍎', tint: 'bg-[#FFF1F2]', border: 'border-[#FECDD3]' },
  { id: 'tambah', side: 'kiri', title: 'Tambah-tambahan', subtitle: 'Penjumlahan seru', emoji: '➕', tint: 'bg-[#EEF2FF]', border: 'border-[#C7D2FE]' },
  { id: 'kurang', side: 'kiri', title: 'Kurang-kurangan', subtitle: 'Pengurangan ceria', emoji: '➖', tint: 'bg-[#E0F2FE]', border: 'border-[#BAE6FD]' },
  { id: 'kali_kelompok', side: 'kiri', title: 'Kali Kelompok', subtitle: 'Kelompok angka', emoji: '✖️', tint: 'bg-[#F5F3FF]', border: 'border-[#DDD6FE]' },
  { id: 'lebih_banyak', side: 'kiri', title: 'Mana Lebih Banyak', subtitle: 'Bandingkan jumlah', emoji: '⚖️', tint: 'bg-[#FEF9C3]', border: 'border-[#FDE047]' },
  { id: 'lebih_kurang', side: 'kiri', title: 'Lebih atau Kurang', subtitle: 'Simbol > < =', emoji: '🔢', tint: 'bg-[#ECFDF5]', border: 'border-[#A7F3D0]' },
  // Otak Kanan
  { id: 'pola_gambar', side: 'kanan', title: 'Lanjutkan Pola', subtitle: 'Tebak urutan gambar', emoji: '🧩', tint: 'bg-[#FEF9C3]', border: 'border-[#FDE047]' },
  { id: 'campur_warna', side: 'kanan', title: 'Campur Warna', subtitle: 'Kreativitas warna', emoji: '🎨', tint: 'bg-[#FCE7F3]', border: 'border-[#FBCFE8]' },
  { id: 'cari_beda', side: 'kanan', title: 'Cari yang Berbeda', subtitle: 'Ketelitian visual', emoji: '🔍', tint: 'bg-[#E0F2FE]', border: 'border-[#BAE6FD]' },
  { id: 'tebak_bayangan', side: 'kanan', title: 'Cocokkan Pasangan', subtitle: 'Daya ingat gambar', emoji: '🃏', tint: 'bg-[#ECFDF5]', border: 'border-[#A7F3D0]' },
  { id: 'ingat_warna', side: 'kanan', title: 'Ingat Urutan', subtitle: 'Memori warna ceria', emoji: '🌈', tint: 'bg-[#F5F3FF]', border: 'border-[#DDD6FE]' },
  { id: 'tebak_bentuk', side: 'kanan', title: 'Tebak Bentuk', subtitle: 'Bentuk benda nyata', emoji: '🔷', tint: 'bg-[#FFEDD5]', border: 'border-[#FED7AA]' },
];

interface QuizItem {
  prompt: string;
  visual?: React.ReactNode;
  options: string[];
  answer: string;
  hint: string;
}

const FRUITS = ['🍎', '🍊', '🍌', '🍓', '🍇', '🍉'];

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeNumericOptions(correct: number, count = 4): string[] {
  const set = new Set<number>([correct]);
  while (set.size < count) {
    const offset = randInt(-3, 4);
    const candidate = Math.max(0, correct + (offset === 0 ? 1 : offset));
    set.add(candidate);
  }
  return shuffle(Array.from(set)).map(String);
}

function generateQuiz(gameId: string, diff: Difficulty): QuizItem[] {
  const maxBase = diff === 'mudah' ? 6 : diff === 'sedang' ? 12 : 20;
  const items: QuizItem[] = [];

  for (let i = 0; i < 5; i++) {
    if (gameId === 'hitung_buah') {
      const fruit = FRUITS[(i + randInt(0, 5)) % FRUITS.length];
      const count = diff === 'mudah' ? randInt(2, 6) : diff === 'sedang' ? randInt(5, 10) : randInt(8, 15);
      items.push({
        prompt: 'Ada berapa buah pada kotak ini?',
        visual: (
          <div className="flex flex-wrap justify-center gap-2 text-3xl sm:text-4xl max-w-xs mx-auto">
            {Array.from({ length: count }).map((_, k) => (
              <span key={k}>{fruit}</span>
            ))}
          </div>
        ),
        options: makeNumericOptions(count),
        answer: String(count),
        hint: 'Hitung pelan-pelan dari kiri ke kanan ya!',
      });
    } else if (gameId === 'tambah') {
      const a = randInt(1, maxBase);
      const b = randInt(1, maxBase);
      items.push({
        prompt: `Berapakah hasil dari ${a} + ${b}?`,
        visual: (
          <div className="text-4xl sm:text-5xl font-bold font-mono-num text-[#0284C7]">
            {a} <span className="text-[#D97706]">+</span> {b} = ?
          </div>
        ),
        options: makeNumericOptions(a + b),
        answer: String(a + b),
        hint: `Mulai dari angka ${Math.max(a, b)}, lalu maju ${Math.min(a, b)} langkah.`,
      });
    } else if (gameId === 'kurang') {
      const a = randInt(diff === 'mudah' ? 3 : 6, maxBase + 2);
      const b = randInt(1, Math.min(a - 1, maxBase));
      items.push({
        prompt: `Berapakah hasil dari ${a} − ${b}?`,
        visual: (
          <div className="text-4xl sm:text-5xl font-bold font-mono-num text-[#0284C7]">
            {a} <span className="text-[#E11D48]">−</span> {b} = ?
          </div>
        ),
        options: makeNumericOptions(a - b),
        answer: String(a - b),
        hint: `Dari ${a}, hitung mundur sebanyak ${b} langkah.`,
      });
    } else if (gameId === 'kali_kelompok') {
      const groups = diff === 'mudah' ? randInt(2, 3) : diff === 'sedang' ? randInt(2, 5) : randInt(3, 6);
      const each = diff === 'mudah' ? randInt(2, 3) : diff === 'sedang' ? randInt(2, 4) : randInt(3, 6);
      const total = groups * each;
      items.push({
        prompt: `${groups} kelompok × ${each} bintang = ?`,
        visual: (
          <div className="flex flex-wrap justify-center gap-2.5">
            {Array.from({ length: groups }).map((_, g) => (
              <div key={g} className="bg-white border border-[#BAE6FD] rounded-xl px-2.5 py-2 flex gap-1 text-lg">
                {Array.from({ length: each }).map((_, s) => (
                  <span key={s}>⭐</span>
                ))}
              </div>
            ))}
          </div>
        ),
        options: makeNumericOptions(total),
        answer: String(total),
        hint: 'Jumlahkan semua bintang di setiap kotak!',
      });
    } else if (gameId === 'lebih_banyak') {
      const a = randInt(2, diff === 'mudah' ? 6 : 11);
      let b = randInt(2, diff === 'mudah' ? 6 : 11);
      if (b === a) b = a + 1;
      const answer = a > b ? 'Kelompok Kiri' : 'Kelompok Kanan';
      items.push({
        prompt: 'Kelompok mana yang jumlahnya lebih banyak?',
        visual: (
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
            <div className="bg-white border border-[#BAE6FD] rounded-2xl p-3">
              <p className="text-xs font-bold text-[#0369A1] mb-2">Kiri</p>
              <div className="flex flex-wrap justify-center gap-1 text-xl">
                {Array.from({ length: a }).map((_, k) => <span key={k}>🍊</span>)}
              </div>
            </div>
            <div className="bg-white border border-[#FDE047] rounded-2xl p-3">
              <p className="text-xs font-bold text-[#92400E] mb-2">Kanan</p>
              <div className="flex flex-wrap justify-center gap-1 text-xl">
                {Array.from({ length: b }).map((_, k) => <span key={k}>🍓</span>)}
              </div>
            </div>
          </div>
        ),
        options: ['Kelompok Kiri', 'Kelompok Kanan'],
        answer,
        hint: 'Bandingkan banyaknya buah di kiri dan kanan.',
      });
    } else if (gameId === 'lebih_kurang') {
      const a = randInt(1, maxBase);
      const b = randInt(1, maxBase);
      const ans = a > b ? '>' : a < b ? '<' : '=';
      items.push({
        prompt: `Pilih tanda yang tepat untuk ${a} ... ${b}`,
        visual: (
          <div className="text-4xl font-bold font-mono-num text-[#14283C] flex items-center justify-center gap-4">
            <span>{a}</span>
            <span className="w-12 h-12 rounded-2xl bg-[#FEF9C3] border border-[#FDE047] inline-flex items-center justify-center text-[#D97706]">?</span>
            <span>{b}</span>
          </div>
        ),
        options: ['>', '<', '='],
        answer: ans,
        hint: 'Mulut tanda selalu terbuka ke arah angka yang lebih besar!',
      });
    } else if (gameId === 'pola_gambar') {
      const sets = [
        { seq: ['🔴', '🔵', '🔴', '🔵'], next: '🔴', opts: ['🔴', '🔵', '🟢', '🟡'] },
        { seq: ['⭐', '🌙', '⭐', '🌙'], next: '⭐', opts: ['⭐', '🌙', '☀️', '☁️'] },
        { seq: ['🍎', '🍎', '🍌', '🍎', '🍎'], next: '🍌', opts: ['🍎', '🍌', '🍇', '🍊'] },
        { seq: ['🐱', '🐶', '🐰', '🐱', '🐶'], next: '🐰', opts: ['🐱', '🐶', '🐰', '🐸'] },
        { seq: ['🔺', '🟦', '🟢', '🔺', '🟦'], next: '🟢', opts: ['🔺', '🟦', '🟢', '🟨'] },
        { seq: ['🚗', '🚌', '🚗', '🚌'], next: '🚗', opts: ['🚗', '🚌', '✈️', '🚲'] },
      ];
      const pick = sets[(i + (diff === 'mudah' ? 0 : diff === 'sedang' ? 2 : 3)) % sets.length];
      items.push({
        prompt: 'Gambar apa yang tepat untuk melanjutkan pola?',
        visual: (
          <div className="flex flex-wrap items-center justify-center gap-2 text-3xl sm:text-4xl">
            {pick.seq.map((s, k) => (
              <span key={k} className="w-12 h-12 rounded-xl bg-white border border-[#DCEBFA] flex items-center justify-center">{s}</span>
            ))}
            <span className="w-12 h-12 rounded-xl bg-[#FEF9C3] border-2 border-dashed border-[#F59E0B] flex items-center justify-center text-[#D97706] font-bold">?</span>
          </div>
        ),
        options: shuffle(pick.opts),
        answer: pick.next,
        hint: 'Perhatikan urutan gambar yang berulang!',
      });
    } else if (gameId === 'campur_warna') {
      const mixes = [
        { a: 'Merah', ca: 'bg-red-500', b: 'Kuning', cb: 'bg-yellow-400', res: 'Oranye', opts: ['Oranye', 'Hijau', 'Ungu', 'Biru'] },
        { a: 'Biru', ca: 'bg-blue-500', b: 'Kuning', cb: 'bg-yellow-400', res: 'Hijau', opts: ['Hijau', 'Ungu', 'Merah', 'Oranye'] },
        { a: 'Merah', ca: 'bg-red-500', b: 'Biru', cb: 'bg-blue-500', res: 'Ungu', opts: ['Ungu', 'Hijau', 'Cokelat', 'Oranye'] },
        { a: 'Merah', ca: 'bg-red-500', b: 'Putih', cb: 'bg-white border border-slate-300', res: 'Merah Muda', opts: ['Merah Muda', 'Abu-abu', 'Biru Muda', 'Oranye'] },
        { a: 'Hitam', ca: 'bg-slate-900', b: 'Putih', cb: 'bg-white border border-slate-300', res: 'Abu-abu', opts: ['Abu-abu', 'Hijau', 'Cokelat', 'Krem'] },
      ];
      const m = mixes[i % mixes.length];
      items.push({
        prompt: `Jika ${m.a} dicampur ${m.b}, menjadi warna apa?`,
        visual: (
          <div className="flex items-center justify-center gap-3">
            <span className={`w-12 h-12 rounded-full shadow-sm ${m.ca}`} title={m.a} />
            <span className="text-2xl font-bold text-[#64748B]">+</span>
            <span className={`w-12 h-12 rounded-full shadow-sm ${m.cb}`} title={m.b} />
            <span className="text-2xl font-bold text-[#64748B]">=</span>
            <span className="w-12 h-12 rounded-full bg-[#F1F5F9] border-2 border-dashed border-[#0284C7] flex items-center justify-center font-bold text-[#0284C7]">?</span>
          </div>
        ),
        options: shuffle(m.opts),
        answer: m.res,
        hint: `Bayangkan mencampur cat ${m.a} dan ${m.b}.`,
      });
    } else if (gameId === 'cari_beda') {
      const rounds = [
        { normal: '🐱', odd: '🐶', label: 'Hewan' },
        { normal: '🍎', odd: '🥦', label: 'Buah & Sayur' },
        { normal: '🚗', odd: '✈️', label: 'Kendaraan' },
        { normal: '⭐', odd: '☀️', label: 'Langit' },
        { normal: '🌷', odd: '🍀', label: 'Tumbuhan' },
      ];
      const r = rounds[i % rounds.length];
      const gridSize = diff === 'mudah' ? 4 : diff === 'sedang' ? 6 : 9;
      const oddPos = randInt(0, gridSize - 1);
      items.push({
        prompt: 'Ketuk gambar yang berbeda dari teman-temannya!',
        visual: (
          <div className={`grid gap-2.5 max-w-xs mx-auto ${gridSize === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
            {Array.from({ length: gridSize }).map((_, idx) => (
              <div
                key={idx}
                className="h-16 rounded-2xl bg-white border border-[#DCEBFA] flex items-center justify-center text-3xl"
              >
                {idx === oddPos ? r.odd : r.normal}
              </div>
            ))}
          </div>
        ),
        options: [r.odd, r.normal],
        answer: r.odd,
        hint: 'Amati dengan teliti, hanya satu yang berbeda!',
      });
    } else {
      // tebak_bentuk
      const shapes = [
        { obj: '🍕', name: 'Potongan Pizza', shape: 'Segitiga', opts: ['Segitiga', 'Lingkaran', 'Persegi', 'Bintang'] },
        { obj: '⚽', name: 'Bola', shape: 'Lingkaran', opts: ['Lingkaran', 'Segitiga', 'Persegi', 'Oval'] },
        { obj: '📺', name: 'Layar Televisi', shape: 'Persegi Panjang', opts: ['Persegi Panjang', 'Lingkaran', 'Segitiga', 'Hati'] },
        { obj: '🥚', name: 'Telur', shape: 'Oval', opts: ['Oval', 'Persegi', 'Segitiga', 'Bintang'] },
        { obj: '🎲', name: 'Dadu', shape: 'Persegi', opts: ['Persegi', 'Lingkaran', 'Oval', 'Segitiga'] },
      ];
      const sh = shapes[i % shapes.length];
      items.push({
        prompt: `${sh.name} berbentuk seperti apa?`,
        visual: <div className="text-6xl">{sh.obj}</div>,
        options: shuffle(sh.opts),
        answer: sh.shape,
        hint: `Lihat tepi dan sudut dari ${sh.name}.`,
      });
    }
  }
  return items;
}

// Sub-game: Memory Match (Cocokkan Pasangan)
const MEMORY_POOL = [
  { key: 'star', label: 'Bintang', emoji: '⭐' },
  { key: 'moon', label: 'Bulan', emoji: '🌙' },
  { key: 'sun', label: 'Matahari', emoji: '☀️' },
  { key: 'flower', label: 'Bunga', emoji: '🌸' },
  { key: 'apple', label: 'Apel', emoji: '🍎' },
  { key: 'book', label: 'Buku', emoji: '📖' },
  { key: 'cat', label: 'Kucing', emoji: '🐱' },
  { key: 'rocket', label: 'Roket', emoji: '🚀' },
];

// Sub-game: Simon Color Memory (Ingat Urutan Warna)
const COLOR_PADS = [
  { id: 'biru', label: 'Biru', bg: 'bg-[#0EA5E9]', active: 'ring-4 ring-[#BAE6FD] scale-105' },
  { id: 'kuning', label: 'Kuning', bg: 'bg-[#FACC15]', active: 'ring-4 ring-[#FEF08A] scale-105' },
  { id: 'hijau', label: 'Hijau', bg: 'bg-[#10B981]', active: 'ring-4 ring-[#A7F3D0] scale-105' },
  { id: 'merah', label: 'Merah', bg: 'bg-[#F43F5E]', active: 'ring-4 ring-[#FECDD3] scale-105' },
];

export const TamanOtakCilikGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [side, setSide] = useState<BrainSide>('kiri');
  const [diff, setDiff] = useState<Difficulty>('mudah');
  const [selectedGame, setSelectedGame] = useState<MiniGameDef | null>(null);

  // Quiz state
  const [questions, setQuestions] = useState<QuizItem[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [finished, setFinished] = useState(false);

  // Memory Match state
  const [memCards, setMemCards] = useState<{ uid: number; key: string; label: string; emoji: string; flipped: boolean; matched: boolean }[]>([]);
  const [memSel, setMemSel] = useState<number[]>([]);
  const [memMoves, setMemMoves] = useState(0);

  // Ingat Urutan Warna state
  const [seqTarget, setSeqTarget] = useState<string[]>([]);
  const [seqUser, setSeqUser] = useState<string[]>([]);
  const [seqActivePad, setSeqActivePad] = useState<string | null>(null);
  const [seqPlaying, setSeqPlaying] = useState(false);
  const [seqRound, setSeqRound] = useState(1);
  const [seqMsg, setSeqMsg] = useState('Tekan tombol Mulai untuk melihat urutan!');
  const [seqFailed, setSeqFailed] = useState(false);

  const visibleGames = useMemo(
    () => MINI_GAMES.filter((g) => g.side === side),
    [side]
  );

  const startMiniGame = (game: MiniGameDef) => {
    sfx.tap(muted);
    setSelectedGame(game);
    setFinished(false);
    setFeedback(null);
    setCorrectCount(0);
    setQIdx(0);

    if (game.id === 'tebak_bayangan') {
      const pairCount = diff === 'mudah' ? 4 : diff === 'sedang' ? 6 : 8;
      const subset = MEMORY_POOL.slice(0, pairCount);
      const deck = shuffle([...subset, ...subset]).map((item, idx) => ({
        uid: idx,
        ...item,
        flipped: false,
        matched: false,
      }));
      setMemCards(deck);
      setMemSel([]);
      setMemMoves(0);
      return;
    }

    if (game.id === 'ingat_warna') {
      setSeqRound(1);
      setSeqTarget([]);
      setSeqUser([]);
      setSeqFailed(false);
      setSeqMsg('Tekan "Putar Urutan" lalu tirukan warnanya!');
      return;
    }

    setQuestions(generateQuiz(game.id, diff));
  };

  const handleQuizAnswer = (opt: string) => {
    if (feedback || finished || !selectedGame) return;
    const q = questions[qIdx];
    const ok = opt === q.answer;
    const nextCorrect = ok ? correctCount + 1 : correctCount;
    setCorrectCount(nextCorrect);
    if (ok) {
      sfx.correct(muted);
      setFeedback({ ok: true, text: 'Hebat! Jawabanmu tepat sekali.' });
    } else {
      sfx.wrong(muted);
      setFeedback({ ok: false, text: `Hampir tepat! Jawaban benar: ${q.answer}` });
    }

    setTimeout(() => {
      setFeedback(null);
      if (qIdx + 1 >= questions.length) {
        setFinished(true);
        const stars = nextCorrect >= 5 ? 3 : nextCorrect >= 3 ? 2 : 1;
        const score = nextCorrect * (diff === 'sulit' ? 30 : diff === 'sedang' ? 25 : 20);
        if (stars >= 2) sfx.win(muted);
        onCompleteLevel(`${selectedGame.id}_${diff}`, score, stars);
      } else {
        setQIdx((prev) => prev + 1);
      }
    }, 850);
  };

  const handleMemClick = (uid: number) => {
    if (!selectedGame || memSel.length >= 2 || finished) return;
    const card = memCards.find((c) => c.uid === uid);
    if (!card || card.flipped || card.matched) return;
    sfx.flip(muted);
    const updated = memCards.map((c) => (c.uid === uid ? { ...c, flipped: true } : c));
    setMemCards(updated);
    const nextSel = [...memSel, uid];
    setMemSel(nextSel);

    if (nextSel.length === 2) {
      const nextMoves = memMoves + 1;
      setMemMoves(nextMoves);
      const [a, b] = nextSel;
      const c1 = updated.find((c) => c.uid === a);
      const c2 = updated.find((c) => c.uid === b);
      if (c1 && c2 && c1.key === c2.key) {
        sfx.correct(muted);
        const matched = updated.map((c) =>
          c.uid === a || c.uid === b ? { ...c, matched: true } : c
        );
        setMemCards(matched);
        setMemSel([]);
        if (matched.every((c) => c.matched)) {
          setFinished(true);
          sfx.win(muted);
          const pairCount = memCards.length / 2;
          const stars = nextMoves <= pairCount + 3 ? 3 : nextMoves <= pairCount + 7 ? 2 : 1;
          onCompleteLevel(`${selectedGame.id}_${diff}`, Math.max(50, 180 - nextMoves * 6), stars);
        }
      } else {
        setTimeout(() => {
          setMemCards((prev) =>
            prev.map((c) => (c.uid === a || c.uid === b ? { ...c, flipped: false } : c))
          );
          setMemSel([]);
        }, 650);
      }
    }
  };

  const playColorSequence = (seq: string[]) => {
    setSeqPlaying(true);
    setSeqUser([]);
    setSeqMsg('Perhatikan baik-baik urutannya...');
    seq.forEach((padId, idx) => {
      setTimeout(() => {
        setSeqActivePad(padId);
        sfx.step(muted);
      }, idx * 620 + 250);
      setTimeout(() => {
        setSeqActivePad(null);
        if (idx === seq.length - 1) {
          setSeqPlaying(false);
          setSeqMsg('Giliranmu! Ketuk warna sesuai urutan.');
        }
      }, idx * 620 + 600);
    });
  };

  const startColorRound = (roundNum = 1) => {
    const len = roundNum + (diff === 'mudah' ? 1 : diff === 'sedang' ? 2 : 3);
    const nextSeq = Array.from({ length: len }, () => COLOR_PADS[randInt(0, 3)].id);
    setSeqRound(roundNum);
    setSeqTarget(nextSeq);
    setSeqFailed(false);
    playColorSequence(nextSeq);
  };

  const handlePadTap = (padId: string) => {
    if (seqPlaying || seqTarget.length === 0 || finished || seqFailed) return;
    setSeqActivePad(padId);
    sfx.tap(muted);
    setTimeout(() => setSeqActivePad(null), 180);

    const nextUser = [...seqUser, padId];
    const checkIdx = nextUser.length - 1;
    if (seqTarget[checkIdx] !== padId) {
      sfx.wrong(muted);
      setSeqFailed(true);
      setSeqMsg('Ups, urutan berbeda. Coba ulangi lagi ya!');
      return;
    }

    setSeqUser(nextUser);
    if (nextUser.length === seqTarget.length) {
      sfx.correct(muted);
      if (seqRound >= 3) {
        setFinished(true);
        sfx.win(muted);
        onCompleteLevel(`ingat_warna_${diff}`, diff === 'sulit' ? 150 : diff === 'sedang' ? 120 : 100, 3);
      } else {
        setSeqMsg(`Pintar! Lanjut ke ronde ${seqRound + 1}...`);
        setTimeout(() => startColorRound(seqRound + 1), 850);
      }
    }
  };

  if (selectedGame) {
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.18)] max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedGame(null)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] hover:text-[#0284C7] cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Pilih Mini-Game</span>
          </button>
          <div className="text-xs font-bold text-[#64748B] capitalize">
            {selectedGame.title} · Level {diff}
          </div>
        </div>

        {/* Memory Match */}
        {selectedGame.id === 'tebak_bayangan' ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between text-sm font-bold">
              <span className="text-[#14283C]">Cocokkan {memCards.length / 2} pasang gambar</span>
              <span className="font-mono-num text-[#D97706]">Langkah: {memMoves}</span>
            </div>
            <div className={`grid gap-3 ${memCards.length <= 8 ? 'grid-cols-4' : memCards.length === 12 ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-4'}`}>
              {memCards.map((card) => {
                const open = card.flipped || card.matched;
                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleMemClick(card.uid)}
                    className={`h-24 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-transform duration-150 cursor-pointer ${
                      card.matched
                        ? 'bg-[#ECFDF5] border-[#34D399]'
                        : open
                        ? 'bg-[#FEF9C3] border-[#FDE047]'
                        : 'bg-[#E0F2FE] hover:bg-[#BAE6FD] border-[#7DD3FC]'
                    }`}
                  >
                    {open ? (
                      <>
                        <span className="text-3xl">{card.emoji}</span>
                        <span className="text-[11px] font-bold text-[#14283C]">{card.label}</span>
                      </>
                    ) : (
                      <Star className="w-6 h-6 text-[#0284C7]" />
                    )}
                  </button>
                );
              })}
            </div>
            {finished && (
              <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-2xl p-5 text-center space-y-3">
                <Award className="w-12 h-12 text-[#059669] mx-auto" />
                <p className="text-lg font-bold text-[#065F46]">Luar Biasa! Selesai dalam {memMoves} langkah.</p>
                <div className="flex items-center justify-center gap-2">
                  <button type="button" onClick={() => startMiniGame(selectedGame)} className="px-5 py-2.5 rounded-xl bg-[#059669] text-white text-sm font-bold cursor-pointer inline-flex items-center gap-1.5">
                    <RefreshCw className="w-4 h-4" /> Main Lagi
                  </button>
                  <button type="button" onClick={() => setSelectedGame(null)} className="px-5 py-2.5 rounded-xl bg-white border border-[#A7F3D0] text-[#065F46] text-sm font-bold cursor-pointer">
                    Game Lain
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : selectedGame.id === 'ingat_warna' ? (
          <div className="text-center space-y-6">
            <div className="text-sm font-bold text-[#475569]">
              Ronde {seqRound} dari 3 · <span className="text-[#0284C7]">{seqMsg}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
              {COLOR_PADS.map((pad) => (
                <button
                  key={pad.id}
                  type="button"
                  onClick={() => handlePadTap(pad.id)}
                  className={`h-28 rounded-3xl ${pad.bg} text-white font-bold text-lg shadow-sm transition-transform duration-150 cursor-pointer ${
                    seqActivePad === pad.id ? pad.active : 'hover:opacity-95'
                  }`}
                >
                  {pad.label}
                </button>
              ))}
            </div>
            {!finished ? (
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => startColorRound(seqFailed ? seqRound : 1)}
                  disabled={seqPlaying}
                  className="px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-50 text-white font-bold text-sm cursor-pointer"
                >
                  {seqTarget.length === 0 ? 'Putar Urutan' : seqFailed ? 'Ulangi Ronde' : 'Putar Ulang'}
                </button>
              </div>
            ) : (
              <div className="bg-[#FEF9C3] border border-[#FDE047] rounded-2xl p-5 space-y-3">
                <Award className="w-12 h-12 text-[#D97706] mx-auto" />
                <p className="text-lg font-bold text-[#78350F]">MasyaAllah! Daya ingatmu tajam sekali (3 Bintang).</p>
                <button type="button" onClick={() => startMiniGame(selectedGame)} className="px-5 py-2.5 rounded-xl bg-[#D97706] text-white text-sm font-bold cursor-pointer inline-flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4" /> Main Lagi
                </button>
              </div>
            )}
          </div>
        ) : !finished ? (
          <div className="space-y-6 text-center">
            <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
              <span className="font-mono-num">Soal {qIdx + 1} / {questions.length}</span>
              <span className="font-mono-num text-[#0284C7]">Benar: {correctCount}</span>
            </div>
            <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-3xl p-6 sm:p-8 space-y-4">
              <p className="text-lg sm:text-xl font-bold text-[#14283C]">{questions[qIdx]?.prompt}</p>
              {questions[qIdx]?.visual}
              <p className="text-xs text-[#475569]">{questions[qIdx]?.hint}</p>
            </div>
            {feedback && (
              <div className={`rounded-xl py-2.5 px-4 text-sm font-bold ${feedback.ok ? 'bg-[#ECFDF5] text-[#047857]' : 'bg-[#FFF1F2] text-[#BE123C]'}`}>
                {feedback.text}
              </div>
            )}
            <div className={`grid gap-3 ${questions[qIdx]?.options.length === 2 ? 'grid-cols-2' : questions[qIdx]?.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {questions[qIdx]?.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleQuizAnswer(opt)}
                  className="min-h-[56px] px-4 py-3 rounded-2xl bg-[#FEF9C3] hover:bg-[#FEF08A] border border-[#FDE047] text-[#78350F] font-bold text-lg transition-colors cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <Award className="w-16 h-16 text-[#D97706] mx-auto" />
            <h3 className="text-2xl font-bold text-[#14283C]">Hebat, Level {diff} Selesai!</h3>
            <p className="text-base font-bold text-[#0284C7] font-mono-num">
              Jawaban benar: {correctCount} dari {questions.length}
            </p>
            <div className="flex justify-center gap-1.5">
              {[1, 2, 3].map((s) => {
                const earned = correctCount >= 5 ? 3 : correctCount >= 3 ? 2 : 1;
                return (
                  <Star
                    key={s}
                    className={`w-8 h-8 ${s <= earned ? 'text-[#F59E0B] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`}
                  />
                );
              })}
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => startMiniGame(selectedGame)}
                className="px-5 py-3 rounded-xl bg-[#0284C7] text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> Main Lagi
              </button>
              {diff !== 'sulit' && (
                <button
                  type="button"
                  onClick={() => {
                    const nextDiff: Difficulty = diff === 'mudah' ? 'sedang' : 'sulit';
                    setDiff(nextDiff);
                    setSelectedGame(null);
                  }}
                  className="px-5 py-3 rounded-xl bg-[#FEF9C3] border border-[#FDE047] text-[#78350F] font-bold text-sm inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Coba Level Lebih Tinggi</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Control Deck: Otak Kiri / Otak Kanan + Difficulty */}
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-5 sm:p-6 shadow-[0_12px_28px_-16px_rgba(2,132,199,0.16)] space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => { sfx.tap(muted); setSide('kiri'); }}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
              side === 'kiri'
                ? 'bg-[#0284C7] border-[#0284C7] text-white shadow-sm'
                : 'bg-[#F0F9FF] border-[#BAE6FD] text-[#0C4A6E] hover:bg-[#E0F2FE]'
            }`}
          >
            <Brain className="w-6 h-6 shrink-0" />
            <div>
              <p className="font-bold text-sm sm:text-base">Otak Kiri</p>
              <p className={`text-xs ${side === 'kiri' ? 'text-sky-100' : 'text-[#0369A1]'}`}>Angka, hitung & logika</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => { sfx.tap(muted); setSide('kanan'); }}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
              side === 'kanan'
                ? 'bg-[#D97706] border-[#D97706] text-white shadow-sm'
                : 'bg-[#FEF9C3] border-[#FDE047] text-[#78350F] hover:bg-[#FEF08A]'
            }`}
          >
            <Palette className="w-6 h-6 shrink-0" />
            <div>
              <p className="font-bold text-sm sm:text-base">Otak Kanan</p>
              <p className={`text-xs ${side === 'kanan' ? 'text-amber-100' : 'text-[#92400E]'}`}>Pola, warna & imajinasi</p>
            </div>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-xl">
            {(['mudah', 'sedang', 'sulit'] as Difficulty[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => { sfx.tap(muted); setDiff(level); }}
                className={`px-4 py-2 rounded-lg text-xs font-bold capitalize transition-colors cursor-pointer whitespace-nowrap ${
                  diff === level
                    ? 'bg-white text-[#14283C] shadow-xs'
                    : 'text-[#64748B] hover:text-[#14283C]'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-[#64748B]">
            12 mini-game × 3 tingkat kesulitan = 36 tantangan seru
          </p>
        </div>
      </div>

      {/* Mini-game grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleGames.map((game) => {
          const stars = levelMap[`${game.id}_${diff}`] ?? 0;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => startMiniGame(game)}
              className={`${game.tint} border ${game.border} rounded-[24px] p-5 text-left hover:-translate-y-0.5 transition-transform cursor-pointer flex flex-col justify-between gap-4`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-2xl shadow-2xs">
                  {game.emoji}
                </div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-bold text-base text-[#14283C]">{game.title}</h4>
                <p className="text-xs text-[#475569] mt-0.5">{game.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

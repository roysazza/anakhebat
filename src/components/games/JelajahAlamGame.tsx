import React, { useState } from 'react';
import { ArrowLeft, Award, RefreshCw, Star } from 'lucide-react';
import { sfx } from './gameAudio';
import type { GameComponentProps } from './TamanOtakCilikGame';

interface NatureQuestion {
  emoji: string;
  q: string;
  options: string[];
  answer: string;
  fact: string;
}

interface NatureWorld {
  id: 'hewan' | 'tumbuhan' | 'angkasa' | 'bumi';
  title: string;
  subtitle: string;
  emoji: string;
  bg: string;
  border: string;
  accent: string;
  levels: { title: string; questions: NatureQuestion[] }[];
}

const NATURE_WORLDS: NatureWorld[] = [
  {
    id: 'hewan',
    title: 'Dunia Hewan',
    subtitle: 'Suara, habitat & makanan',
    emoji: '🐘',
    bg: 'bg-[#FEF9C3]',
    border: 'border-[#FDE047]',
    accent: 'bg-[#D97706]',
    levels: [
      {
        title: 'Suara & Ciri Hewan',
        questions: [
          { emoji: '🦁', q: 'Hewan mana yang dikenal sebagai raja hutan?', options: ['Singa', 'Kelinci', 'Kucing', 'Bebek'], answer: 'Singa', fact: 'Auman singa bisa terdengar sampai beberapa kilometer jauhnya.' },
          { emoji: '🦒', q: 'Hewan apa yang punya leher paling panjang?', options: ['Jerapah', 'Kambing', 'Rusa', 'Anjing'], answer: 'Jerapah', fact: 'Leher panjang membantu jerapah makan daun di puncak pohon.' },
          { emoji: '🐘', q: 'Hewan besar ini punya belalai panjang. Siapakah dia?', options: ['Gajah', 'Panda', 'Kuda', 'Harimau'], answer: 'Gajah', fact: 'Belalai gajah dipakai untuk minum, bernapas, dan mengambil makanan.' },
        ],
      },
      {
        title: 'Habitat Hewan',
        questions: [
          { emoji: '🐟', q: 'Di mana ikan hidup dan berenang?', options: ['Air', 'Langit', 'Gurun', 'Atap'], answer: 'Air', fact: 'Ikan bernapas di dalam air menggunakan insang.' },
          { emoji: '🐫', q: 'Hewan ini kuat berjalan di gurun pasir panas:', options: ['Unta', 'Pinguin', 'Katak', 'Lumba-lumba'], answer: 'Unta', fact: 'Punuk unta menyimpan lemak sebagai cadangan energi saat perjalanan jauh.' },
          { emoji: '🐧', q: 'Pinguin hidup di daerah yang sangat...', options: ['Dingin bersalju', 'Panas berpasir', 'Berapi', 'Kering'], answer: 'Dingin bersalju', fact: 'Meski burung, pinguin jago berenang di air yang dingin.' },
        ],
      },
      {
        title: 'Makanan Hewan',
        questions: [
          { emoji: '🐰', q: 'Sayuran kesukaan kelinci berwarna oranye adalah:', options: ['Wortel', 'Batu', 'Kertas', 'Pasir'], answer: 'Wortel', fact: 'Kelinci juga suka makan sayuran hijau dan rumput segar.' },
          { emoji: '🐼', q: 'Panda gemar sekali makan...', options: ['Bambu', 'Ikan asin', 'Roti tawar', 'Kacang tanah'], answer: 'Bambu', fact: 'Panda bisa menghabiskan waktu berjam-jam mengunyah bambu.' },
          { emoji: '🐝', q: 'Lebah mengumpulkan apa dari bunga?', options: ['Nektar', 'Garam', 'Minyak', 'Tepung'], answer: 'Nektar', fact: 'Dari nektar bunga, lebah menghasilkan madu yang manis dan menyehatkan.' },
        ],
      },
      {
        title: 'Hewan Terbang & Malam',
        questions: [
          { emoji: '🦋', q: 'Sebelum menjadi kupu-kupu cantik, awalnya ia adalah:', options: ['Ulat', 'Katak', 'Ikan', 'Semut'], answer: 'Ulat', fact: 'Perubahan ulat menjadi kupu-kupu disebut metamorfosis.' },
          { emoji: '🦉', q: 'Burung yang aktif berjaga di malam hari adalah:', options: ['Burung hantu', 'Ayam', 'Bebek', 'Merpati'], answer: 'Burung hantu', fact: 'Burung hantu memiliki pendengaran dan penglihatan malam yang tajam.' },
          { emoji: '🦇', q: 'Satu-satunya mamalia yang bisa terbang adalah:', options: ['Kelelawar', 'Tupai', 'Katak', 'Kura-kura'], answer: 'Kelelawar', fact: 'Kelelawar membantu menyerbuki bunga dan menyebarkan biji buah.' },
        ],
      },
      {
        title: 'Hewan Sahabat Kita',
        questions: [
          { emoji: '🐄', q: 'Sapi memberi kita minuman bergizi yaitu:', options: ['Susu', 'Soda', 'Teh', 'Kopi'], answer: 'Susu', fact: 'Susu kaya kalsium untuk pertumbuhan tulang dan gigi anak.' },
          { emoji: '🐔', q: 'Hewan ternak yang bertelur untuk sarapan kita:', options: ['Ayam', 'Kucing', 'Rusa', 'Monyet'], answer: 'Ayam', fact: 'Telur mengandung protein penting untuk tubuh yang kuat.' },
          { emoji: '🐬', q: 'Mamalia laut yang pintar dan suka melompat:', options: ['Lumba-lumba', 'Kepiting', 'Bintang laut', 'Ubur-ubur'], answer: 'Lumba-lumba', fact: 'Lumba-lumba berkomunikasi dengan bunyi klik dan siulan.' },
        ],
      },
    ],
  },
  {
    id: 'tumbuhan',
    title: 'Tumbuhan',
    subtitle: 'Pohon, bunga & buah',
    emoji: '🌻',
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#86EFAC]',
    accent: 'bg-[#059669]',
    levels: [
      {
        title: 'Bagian Tumbuhan',
        questions: [
          { emoji: '🌱', q: 'Bagian tumbuhan yang menyerap air dari tanah:', options: ['Akar', 'Bunga', 'Buah', 'Biji'], answer: 'Akar', fact: 'Akar juga menahan pohon agar berdiri kokoh.' },
          { emoji: '🍃', q: 'Bagian hijau tempat daun memasak makanan dengan matahari:', options: ['Daun', 'Batu', 'Ranting kering', 'Pot'], answer: 'Daun', fact: 'Proses memasak makanan pada daun disebut fotosintesis.' },
          { emoji: '🌸', q: 'Bagian tanaman yang warna-warni dan sering harum:', options: ['Bunga', 'Akar', 'Batang', 'Tanah'], answer: 'Bunga', fact: 'Warna cerah bunga menarik lebah dan kupu-kupu.' },
        ],
      },
      {
        title: 'Kebutuhan Tanaman',
        questions: [
          { emoji: '☀️', q: 'Tanaman butuh cahaya apa agar tumbuh subur?', options: ['Matahari', 'Lilin', 'Lampu senter saja', 'Korek'], answer: 'Matahari', fact: 'Cahaya matahari membantu daun menghasilkan energi.' },
          { emoji: '💧', q: 'Supaya tidak layu, tanaman harus rutin diberi:', options: ['Air', 'Sirup', 'Minyak', 'Cat'], answer: 'Air', fact: 'Siram tanaman secukupnya di pagi atau sore hari.' },
          { emoji: '🪴', q: 'Tempat terbaik untuk menanam benih di pot adalah:', options: ['Tanah subur', 'Plastik saja', 'Kaca', 'Besi'], answer: 'Tanah subur', fact: 'Tanah subur berisi nutrisi untuk pertumbuhan tanaman.' },
        ],
      },
      {
        title: 'Buah & Warna',
        questions: [
          { emoji: '🍌', q: 'Buah yang melengkung dan berkulit kuning saat matang:', options: ['Pisang', 'Semangka', 'Anggur', 'Kiwi'], answer: 'Pisang', fact: 'Pisang kaya energi dan kalium untuk anak aktif.' },
          { emoji: '🍉', q: 'Buah besar berkulit hijau dan daging merah berair:', options: ['Semangka', 'Salak', 'Jeruk', 'Nanas'], answer: 'Semangka', fact: 'Semangka mengandung banyak air sehingga menyegarkan.' },
          { emoji: '🥕', q: 'Sayuran akar yang baik untuk kesehatan mata:', options: ['Wortel', 'Sawi', 'Kol', 'Jamur'], answer: 'Wortel', fact: 'Wortel kaya beta-karoten yang diubah tubuh menjadi vitamin A.' },
        ],
      },
      {
        title: 'Pohon Unik',
        questions: [
          { emoji: '🌴', q: 'Pohon tinggi di tepi pantai yang berbuah air segar:', options: ['Kelapa', 'Cemara', 'Mangga', 'Bambu'], answer: 'Kelapa', fact: 'Air kelapa segar membantu mengganti cairan tubuh.' },
          { emoji: '🌵', q: 'Tanaman berduri yang tahan di tempat panas dan kering:', options: ['Kaktus', 'Teratai', 'Lumut', 'Eceng gondok'], answer: 'Kaktus', fact: 'Kaktus menyimpan air di dalam batangnya yang tebal.' },
          { emoji: '🌺', q: 'Bunga besar yang selalu menghadap ke arah matahari:', options: ['Bunga matahari', 'Mawar', 'Melati', 'Anggrek'], answer: 'Bunga matahari', fact: 'Biji bunga matahari (kuaci) bisa menjadi camilan sehat.' },
        ],
      },
      {
        title: 'Merawat Kebun',
        questions: [
          { emoji: '🌳', q: 'Mengapa kita harus rajin menanam pohon?', options: ['Menghasilkan udara segar', 'Membuat banjir', 'Menghabiskan air', 'Mengotori udara'], answer: 'Menghasilkan udara segar', fact: 'Pohon menghasilkan oksigen yang kita hirup setiap hari.' },
          { emoji: '🌧️', q: 'Saat hujan turun, tanaman merasa...', options: ['Senang dan segar', 'Kedinginan terus', 'Mati', 'Berubah jadi batu'], answer: 'Senang dan segar', fact: 'Air hujan alami sangat baik untuk menyirami hutan dan taman.' },
          { emoji: '🍂', q: 'Daun kering yang gugur bisa diolah menjadi:', options: ['Pupuk kompos', 'Sampah plastik', 'Kaca', 'Besi'], answer: 'Pupuk kompos', fact: 'Kompos membuat tanah kembali gembur dan subur.' },
        ],
      },
    ],
  },
  {
    id: 'angkasa',
    title: 'Luar Angkasa',
    subtitle: 'Planet, bintang & roket',
    emoji: '🚀',
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#C4B5FD]',
    accent: 'bg-[#7C3AED]',
    levels: [
      {
        title: 'Siang & Malam',
        questions: [
          { emoji: '☀️', q: 'Benda langit yang menyinari bumi di siang hari:', options: ['Matahari', 'Bulan', 'Komet', 'Asteroid'], answer: 'Matahari', fact: 'Matahari adalah bintang terdekat dari bumi.' },
          { emoji: '🌙', q: 'Teman bumi yang bersinar lembut di malam hari:', options: ['Bulan', 'Pelangi', 'Awan hujan', 'Kabut'], answer: 'Bulan', fact: 'Cahaya bulan sebenarnya pantulan dari cahaya matahari.' },
          { emoji: '⭐', q: 'Benda langit berkelip-kelip kecil di malam hari:', options: ['Bintang', 'Pesawat', 'Balon', 'Layang-layang'], answer: 'Bintang', fact: 'Bintang tampak kecil karena letaknya sangat jauh sekali.' },
        ],
      },
      {
        title: 'Mengenal Planet',
        questions: [
          { emoji: '🌍', q: 'Planet tempat kita tinggal disebut planet...', options: ['Bumi', 'Mars', 'Saturnus', 'Jupiter'], answer: 'Bumi', fact: 'Bumi disebut planet biru karena sebagian besar permukaannya laut.' },
          { emoji: '🪐', q: 'Planet cantik yang dikelilingi cincin besar:', options: ['Saturnus', 'Bumi', 'Merkurius', 'Mars'], answer: 'Saturnus', fact: 'Cincin Saturnus terbuat dari jutaan potongan es dan batu.' },
          { emoji: '🔴', q: 'Planet yang sering dijuluki Planet Merah:', options: ['Mars', 'Venus', 'Neptunus', 'Bumi'], answer: 'Mars', fact: 'Warna merah Mars berasal dari tanahnya yang kaya zat besi.' },
        ],
      },
      {
        title: 'Penjelajah Antariksa',
        questions: [
          { emoji: '🚀', q: 'Kendaraan khusus untuk terbang ke luar angkasa:', options: ['Roket', 'Sepeda', 'Perahu', 'Becak'], answer: 'Roket', fact: 'Roket meluncur dengan dorongan api sangat kuat.' },
          { emoji: '👨‍🚀', q: 'Sebutan orang yang bertugas terbang ke antariksa:', options: ['Astronot', 'Koki', 'Petani', 'Pilot kapal'], answer: 'Astronot', fact: 'Astronot memakai pakaian khusus agar tetap bisa bernapas.' },
          { emoji: '🔭', q: 'Alat untuk melihat bintang dan bulan lebih dekat:', options: ['Teleskop', 'Sendok', 'Sapu', 'Penggaris'], answer: 'Teleskop', fact: 'Dengan teleskop kita bisa melihat kawah di bulan.' },
        ],
      },
      {
        title: 'Planet Terbesar & Terdekat',
        questions: [
          { emoji: '🟠', q: 'Planet paling besar di tata surya kita:', options: ['Jupiter', 'Bumi', 'Mars', 'Merkurius'], answer: 'Jupiter', fact: 'Jupiter sangat besar hingga semua planet lain bisa muat di dalamnya!' },
          { emoji: '☀️', q: 'Planet yang jaraknya paling dekat dengan matahari:', options: ['Merkurius', 'Neptunus', 'Uranus', 'Saturnus'], answer: 'Merkurius', fact: 'Merkurius adalah planet terkecil di tata surya.' },
          { emoji: '🔵', q: 'Planet biru tua yang paling jauh dari matahari:', options: ['Neptunus', 'Mars', 'Venus', 'Bumi'], answer: 'Neptunus', fact: 'Di Neptunus bertiup angin yang sangat kencang.' },
        ],
      },
      {
        title: 'Misi Rahasia Langit',
        questions: [
          { emoji: '☄️', q: 'Batu luar angkasa yang terbakar dan tampak melintas:', options: ['Bintang jatuh (meteor)', 'Pelangi', 'Awan', 'Petir'], answer: 'Bintang jatuh (meteor)', fact: 'Meteor berpijar terang saat memasuki atmosfer bumi.' },
          { emoji: '🌓', q: 'Bentuk bulan saat terlihat bulat penuh disebut:', options: ['Bulan purnama', 'Bulan sabit', 'Bulan baru', 'Gerhana'], answer: 'Bulan purnama', fact: 'Bulan purnama terjadi sekitar sebulan sekali.' },
          { emoji: '🌈', q: 'Hiasan langit warna-warni setelah hujan dan matahari:', options: ['Pelangi', 'Salju', 'Kabut', 'Topan'], answer: 'Pelangi', fact: 'Pelangi punya urutan warna mejikuhibiniu.' },
        ],
      },
    ],
  },
  {
    id: 'bumi',
    title: 'Bumi & Laut',
    subtitle: 'Cuaca, gunung & samudra',
    emoji: '🌊',
    bg: 'bg-[#E0F2FE]',
    border: 'border-[#7DD3FC]',
    accent: 'bg-[#0284C7]',
    levels: [
      {
        title: 'Awan & Hujan',
        questions: [
          { emoji: '☁️', q: 'Awan gelap di langit biasanya menandakan akan turun...', options: ['Hujan', 'Pelangi saja', 'Panas terik', 'Api'], answer: 'Hujan', fact: 'Awan berisi jutaan titik air sangat kecil.' },
          { emoji: '☂️', q: 'Alat yang kita bawa supaya tidak basah saat hujan:', options: ['Payung', 'Kipas', 'Bantal', 'Topi kertas'], answer: 'Payung', fact: 'Jas hujan juga cocok dipakai saat gerimis.' },
          { emoji: '💨', q: 'Udara yang bergerak terasa sejuk disebut:', options: ['Angin', 'Batu', 'Asap', 'Air'], answer: 'Angin', fact: 'Angin membantu layang-layang terbang tinggi.' },
        ],
      },
      {
        title: 'Daratan Bumi',
        questions: [
          { emoji: '⛰️', q: 'Daratan yang menjulang sangat tinggi di bumi:', options: ['Gunung', 'Kolam', 'Sungai', 'Pantai'], answer: 'Gunung', fact: 'Udara di pegunungan biasanya terasa sejuk dan bersih.' },
          { emoji: '🏖️', q: 'Tempat pasir bertemu air laut yang ombaknya seru:', options: ['Pantai', 'Gua', 'Hutan salju', 'Sumur'], answer: 'Pantai', fact: 'Di pantai kita bisa bermain pasir dan mendengar ombak.' },
          { emoji: '🏞️', q: 'Air tawar yang mengalir panjang dari gunung ke laut:', options: ['Sungai', 'Laut', 'Awan', 'Batu'], answer: 'Sungai', fact: 'Sungai bersih menjadi sumber air minum dan rumah ikan.' },
        ],
      },
      {
        title: 'Samudra Dalam',
        questions: [
          { emoji: '🐋', q: 'Hewan terbesar di bumi yang hidup di lautan:', options: ['Paus biru', 'Kucing', 'Gajah', 'Kuda'], answer: 'Paus biru', fact: 'Paus biru jauh lebih besar daripada gajah darat.' },
          { emoji: '🐢', q: 'Hewan bertempurung yang suka berenang di laut:', options: ['Penyu', 'Kadal', 'Kelinci', 'Bebek'], answer: 'Penyu', fact: 'Penyu betina datang ke pantai untuk bertelur.' },
          { emoji: '🪸', q: 'Tempat ikan warna-warni bersembunyi di dasar laut:', options: ['Terumbu karang', 'Rumah kayu', 'Batu bata', 'Atap'], answer: 'Terumbu karang', fact: 'Terumbu karang adalah rumah penting bagi banyak biota laut.' },
        ],
      },
      {
        title: 'Jaga Bumi Kita',
        questions: [
          { emoji: '🗑️', q: 'Di mana kita harus membuang sampah plastik?', options: ['Tempat sampah', 'Sungai', 'Selokan', 'Laut'], answer: 'Tempat sampah', fact: 'Membuang sampah pada tempatnya mencegah banjir.' },
          { emoji: '💡', q: 'Jika lampu kamar tidak dipakai siang hari, sebaiknya:', options: ['Dimatikan', 'Dibiarkan menyala', 'Ditutup selimut', 'Diketuk'], answer: 'Dimatikan', fact: 'Hemat listrik berarti ikut menjaga bumi!' },
          { emoji: '🚰', q: 'Setelah selesai cuci tangan, keran air harus:', options: ['Ditutup rapat', 'Dibiarkan mengalir', 'Dilepas', 'Dibiarkan bocor'], answer: 'Ditutup rapat', fact: 'Air bersih sangat berharga untuk semua makhluk hidup.' },
        ],
      },
      {
        title: 'Musim & Cuaca',
        questions: [
          { emoji: '🇮🇩', q: 'Indonesia memiliki dua musim utama, yaitu kemarau dan...', options: ['Hujan', 'Salju', 'Gugur', 'Semi'], answer: 'Hujan', fact: 'Indonesia berada di dekat garis khatulistiwa sehingga hangat.' },
          { emoji: '❄️', q: 'Di negara dingin, air hujan bisa berubah menjadi:', options: ['Salju', 'Madu', 'Minyak', 'Pasir'], answer: 'Salju', fact: 'Setiap kepingan salju memiliki bentuk pola yang unik.' },
          { emoji: '♻️', q: 'Botol plastik bekas yang dipakai ulang disebut:', options: ['Daur ulang', 'Dibuang jauh', 'Dibakar', 'Ditimbun'], answer: 'Daur ulang', fact: 'Kita bisa membuat pot bunga lucu dari botol bekas!' },
        ],
      },
    ],
  },
];

export const JelajahAlamGame: React.FC<GameComponentProps> = ({
  muted,
  levelMap,
  onCompleteLevel,
}) => {
  const [world, setWorld] = useState<NatureWorld | null>(null);
  const [levelIdx, setLevelIdx] = useState<number | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const openLevel = (w: NatureWorld, idx: number) => {
    sfx.tap(muted);
    setWorld(w);
    setLevelIdx(idx);
    setQIdx(0);
    setCorrect(0);
    setPicked(null);
    setFinished(false);
  };

  if (world && levelIdx !== null) {
    const level = world.levels[levelIdx];
    const q = level.questions[qIdx];
    const isCorrect = picked === q.answer;

    const handlePick = (opt: string) => {
      if (picked) return;
      setPicked(opt);
      if (opt === q.answer) {
        sfx.correct(muted);
        setCorrect((c) => c + 1);
      } else {
        sfx.wrong(muted);
      }
    };

    const handleNext = () => {
      sfx.tap(muted);
      if (qIdx + 1 >= level.questions.length) {
        setFinished(true);
        const stars = correct >= 3 ? 3 : correct === 2 ? 2 : 1;
        if (stars >= 2) sfx.win(muted);
        onCompleteLevel(`${world.id}_${levelIdx + 1}`, correct * 30, stars);
      } else {
        setPicked(null);
        setQIdx((i) => i + 1);
      }
    };

    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] max-w-2xl mx-auto space-y-6 text-center">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setLevelIdx(null)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Pilih Level
          </button>
          <span className="text-xs font-bold text-[#475569]">
            {world.title} · Level {levelIdx + 1}
          </span>
        </div>

        {!finished ? (
          <>
            <div className="flex items-center justify-between text-xs font-bold text-[#64748B]">
              <span className="font-mono-num">Misi {qIdx + 1} / {level.questions.length}</span>
              <span>{level.title}</span>
            </div>

            <div className={`${world.bg} border ${world.border} rounded-3xl p-7 space-y-3`}>
              <div className="text-6xl">{q.emoji}</div>
              <p className="text-lg sm:text-xl font-bold text-[#14283C]">{q.q}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt) => {
                let btnStyle = 'bg-[#F8FAFC] hover:bg-[#E0F2FE] border-[#DCEBFA] text-[#14283C]';
                if (picked) {
                  if (opt === q.answer) btnStyle = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]';
                  else if (opt === picked) btnStyle = 'bg-[#FFF1F2] border-[#FB7185] text-[#BE123C]';
                  else btnStyle = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handlePick(opt)}
                    className={`min-h-[54px] px-4 py-3 rounded-2xl border-2 font-bold text-sm sm:text-base transition-colors cursor-pointer ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {picked && (
              <div className="bg-[#FEF9C3] border border-[#FDE047] rounded-2xl p-4 text-left space-y-3">
                <p className="text-sm font-bold text-[#78350F]">
                  {isCorrect ? 'Hebat! Benar sekali.' : `Jawaban benar: ${q.answer}`}
                </p>
                <p className="text-xs text-[#92400E] leading-relaxed">
                  Tahukah kamu? {q.fact}
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs cursor-pointer"
                >
                  {qIdx + 1 >= level.questions.length ? 'Lihat Hasil' : 'Lanjut Misi Berikutnya'}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="py-6 space-y-4">
            <Award className="w-16 h-16 text-[#D97706] mx-auto" />
            <h3 className="text-2xl font-bold text-[#14283C]">Penjelajah Hebat!</h3>
            <p className="text-sm font-semibold text-[#475569]">
              Benar <strong className="font-mono-num text-[#0284C7]">{correct} / 3</strong> pada level {level.title}
            </p>
            <div className="flex justify-center gap-1.5">
              {[1, 2, 3].map((s) => {
                const earned = correct >= 3 ? 3 : correct === 2 ? 2 : 1;
                return <Star key={s} className={`w-8 h-8 ${s <= earned ? 'text-[#F59E0B] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />;
              })}
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button type="button" onClick={() => openLevel(world, levelIdx)} className="px-5 py-3 rounded-xl bg-white border border-[#CFE7FB] text-[#0369A1] font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer">
                <RefreshCw className="w-4 h-4" /> Ulangi
              </button>
              {levelIdx + 1 < world.levels.length && (
                <button type="button" onClick={() => openLevel(world, levelIdx + 1)} className="px-6 py-3 rounded-xl bg-[#0284C7] text-white font-bold text-sm cursor-pointer">
                  Lanjut Level {levelIdx + 2}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (world) {
    return (
      <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_14px_35px_-16px_rgba(2,132,199,0.16)] space-y-5">
        <button type="button" onClick={() => setWorld(null)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Pilih Dunia Alam
        </button>
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl ${world.bg} border ${world.border} flex items-center justify-center text-3xl`}>{world.emoji}</div>
          <div>
            <h3 className="text-2xl font-bold text-[#14283C]">{world.title}</h3>
            <p className="text-sm text-[#475569]">5 level eksplorasi penuh fakta seru!</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {world.levels.map((lvl, idx) => {
            const stars = levelMap[`${world.id}_${idx + 1}`] ?? 0;
            return (
              <button
                key={lvl.title}
                type="button"
                onClick={() => openLevel(world, idx)}
                className={`${world.bg} border ${world.border} rounded-2xl p-4 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-2`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono-num text-[#475569]">Level {idx + 1}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s <= stars ? 'text-[#D97706] fill-[#FBBF24]' : 'text-[#CBD5E1]'}`} />
                    ))}
                  </div>
                </div>
                <p className="font-bold text-base text-[#14283C]">{lvl.title}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#CFE7FB] rounded-[24px] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#14283C]">Halo, Penjelajah! Mau jelajah ke mana hari ini?</p>
        <span className="text-xs font-bold text-[#0369A1] font-mono-num">4 Dunia · 20 Level</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {NATURE_WORLDS.map((w) => {
          const done = w.levels.filter((_, i) => (levelMap[`${w.id}_${i + 1}`] ?? 0) > 0).length;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => { sfx.tap(muted); setWorld(w); }}
              className={`${w.bg} border ${w.border} rounded-[26px] p-6 text-left hover:-translate-y-0.5 transition-transform cursor-pointer space-y-4`}
            >
              <div className="flex items-center justify-between">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-4xl shadow-2xs">{w.emoji}</div>
                <span className="text-xs font-bold font-mono-num text-[#334155]">{done} / {w.levels.length} level</span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-[#14283C]">{w.title}</h4>
                <p className="text-xs text-[#475569] mt-1">{w.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

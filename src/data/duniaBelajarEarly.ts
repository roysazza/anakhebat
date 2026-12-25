import type { DuniaItem, DuniaPhase, LevelContent } from './duniaBelajarTypes';

function make5Levels(
  items: [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]
): [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent] {
  return items;
}

function makeListenItem(
  id: string,
  title: string,
  emoji: string,
  accentBg: string,
  levelSets: { title: string; objective: string; cards: { w: string; e: string; tag: string; lang?: 'id-ID' | 'en-US'; m?: string }[] }[]
): DuniaItem {
  const levels = levelSets.slice(0, 5).map((ls, idx) => ({
    level: (idx + 1) as 1 | 2 | 3 | 4 | 5,
    title: ls.title,
    objective: ls.objective,
    listenCards: ls.cards.map((c) => ({
      word: c.w,
      emoji: c.e,
      categoryTag: c.tag,
      lang: c.lang ?? 'id-ID',
      meaning: c.m,
    })),
  }));
  return {
    id,
    title,
    emoji,
    accentBg,
    levels: make5Levels(levels as [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]),
  };
}

function makeQuizItem(
  id: string,
  title: string,
  emoji: string,
  accentBg: string,
  levelSets: {
    title: string;
    objective: string;
    q: { p: string; v?: string; o: string[]; a: number; e: string }[];
  }[]
): DuniaItem {
  const levels = levelSets.slice(0, 5).map((ls, idx) => ({
    level: (idx + 1) as 1 | 2 | 3 | 4 | 5,
    title: ls.title,
    objective: ls.objective,
    questions: ls.q.map((item) => ({
      prompt: item.p,
      visual: item.v,
      options: item.o,
      answerIndex: item.a,
      explanation: item.e,
    })),
  }));
  return {
    id,
    title,
    emoji,
    accentBg,
    levels: make5Levels(levels as [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]),
  };
}

function makeDrawItem(
  id: string,
  title: string,
  emoji: string,
  accentBg: string,
  levelSets: { title: string; objective: string; guide: LevelContent['drawGuide'] }[]
): DuniaItem {
  const levels = levelSets.slice(0, 5).map((ls, idx) => ({
    level: (idx + 1) as 1 | 2 | 3 | 4 | 5,
    title: ls.title,
    objective: ls.objective,
    drawGuide: ls.guide,
  }));
  return {
    id,
    title,
    emoji,
    accentBg,
    levels: make5Levels(levels as [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]),
  };
}

function makeWorksheetItem(
  id: string,
  title: string,
  emoji: string,
  accentBg: string,
  levelSets: { title: string; objective: string; type: LevelContent['worksheetType']; rows: string[] }[]
): DuniaItem {
  const levels = levelSets.slice(0, 5).map((ls, idx) => ({
    level: (idx + 1) as 1 | 2 | 3 | 4 | 5,
    title: ls.title,
    objective: ls.objective,
    worksheetType: ls.type,
    worksheetRows: ls.rows,
  }));
  return {
    id,
    title,
    emoji,
    accentBg,
    levels: make5Levels(levels as [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]),
  };
}

export const PHASE_0_3: DuniaPhase = {
  id: '0-3',
  ageLabel: '0–3 Tahun',
  tagline: 'Fase emas tumbuh kembang balita',
  emoji: '👶',
  heroBg: 'from-[#EC4899] via-[#F472B6] to-[#FB7185]',
  cardBg: 'from-[#F472B6] to-[#EC4899]',
  accentText: 'text-[#BE185D]',
  tipText: 'Dampingi si kecil dengan suara ceria dan pelukan hangat. Cukup 5–10 menit setiap sesi agar ia tetap antusias!',
  modules: [
    {
      id: 'm03_dengar',
      kind: 'dengar_tiru',
      title: 'Dengar & Tiru',
      subtitle: 'Dengar kata, si kecil menirukan dengan ceria',
      emoji: '🎧',
      cardBg: 'from-[#10B981] to-[#059669]',
      items: [
        makeListenItem('d03_hewan', 'Hewan Sekitar', '🐱', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Hewan Rumah', objective: 'Menirukan nama hewan di dekat rumah', cards: [{ w: 'Kucing', e: '🐱', tag: 'Hewan' }, { w: 'Anjing', e: '🐶', tag: 'Hewan' }, { w: 'Ayam', e: '🐔', tag: 'Hewan' }] },
          { title: 'Level 2 · Hewan Air', objective: 'Mengenal hewan yang suka berenang', cards: [{ w: 'Ikan', e: '🐟', tag: 'Air' }, { w: 'Bebek', e: '🦆', tag: 'Air' }, { w: 'Katak', e: '🐸', tag: 'Air' }] },
          { title: 'Level 3 · Hewan Besar', objective: 'Menyebut hewan besar dengan jelas', cards: [{ w: 'Sapi', e: '🐄', tag: 'Ternak' }, { w: 'Kuda', e: '🐴', tag: 'Ternak' }, { w: 'Gajah', e: '🐘', tag: 'Hutan' }] },
          { title: 'Level 4 · Hewan Kecil', objective: 'Mengenal serangga & hewan mungil', cards: [{ w: 'Kupu-kupu', e: '🦋', tag: 'Alam' }, { w: 'Lebah', e: '🐝', tag: 'Alam' }, { w: 'Semut', e: '🐜', tag: 'Alam' }] },
          { title: 'Level 5 · Hewan Favorit', objective: 'Campuran hewan darat dan udara', cards: [{ w: 'Burung', e: '🐦', tag: 'Udara' }, { w: 'Kelinci', e: '🐰', tag: 'Darat' }, { w: 'Kambing', e: '🐐', tag: 'Ternak' }] },
        ]),
        makeListenItem('d03_rumah', 'Benda di Rumah', '🏠', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Ruang Tamu', objective: 'Menyebut benda yang sering dilihat', cards: [{ w: 'Kursi', e: '🪑', tag: 'Rumah' }, { w: 'Meja', e: '🪵', tag: 'Rumah' }, { w: 'Pintu', e: '🚪', tag: 'Rumah' }] },
          { title: 'Level 2 · Waktu Makan', objective: 'Menirukan alat makan harian', cards: [{ w: 'Sendok', e: '🥄', tag: 'Dapur' }, { w: 'Gelas', e: '🥤', tag: 'Dapur' }, { w: 'Piring', e: '🍽️', tag: 'Dapur' }] },
          { title: 'Level 3 · Kamar Tidur', objective: 'Mengenal benda sebelum tidur', cards: [{ w: 'Bantal', e: '🛏️', tag: 'Kamar' }, { w: 'Lampu', e: '💡', tag: 'Kamar' }, { w: 'Selimut', e: '🧣', tag: 'Kamar' }] },
          { title: 'Level 4 · Mainan Seru', objective: 'Menyebut mainan kesukaan', cards: [{ w: 'Bola', e: '⚽', tag: 'Mainan' }, { w: 'Boneka', e: '🧸', tag: 'Mainan' }, { w: 'Mobil', e: '🚗', tag: 'Mainan' }] },
          { title: 'Level 5 · Pakaian', objective: 'Mengenal benda yang dipakai', cards: [{ w: 'Topi', e: '🧢', tag: 'Pakaian' }, { w: 'Sepatu', e: '👟', tag: 'Pakaian' }, { w: 'Baju', e: '👕', tag: 'Pakaian' }] },
        ]),
        makeListenItem('d03_alam', 'Buah & Alam', '🍎', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Buah Merah & Kuning', objective: 'Menirukan nama buah segar', cards: [{ w: 'Apel', e: '🍎', tag: 'Buah' }, { w: 'Pisang', e: '🍌', tag: 'Buah' }, { w: 'Jeruk', e: '🍊', tag: 'Buah' }] },
          { title: 'Level 2 · Buah Manis', objective: 'Melatih pengucapan 2–3 suku kata', cards: [{ w: 'Mangga', e: '🥭', tag: 'Buah' }, { w: 'Anggur', e: '🍇', tag: 'Buah' }, { w: 'Semangka', e: '🍉', tag: 'Buah' }] },
          { title: 'Level 3 · Langit Cerah', objective: 'Mengenal benda di langit', cards: [{ w: 'Awan', e: '☁️', tag: 'Alam' }, { w: 'Matahari', e: '☀️', tag: 'Alam' }, { w: 'Bulan', e: '🌙', tag: 'Alam' }] },
          { title: 'Level 4 · Cuaca', objective: 'Menyebut keadaan cuaca', cards: [{ w: 'Hujan', e: '🌧️', tag: 'Cuaca' }, { w: 'Pelangi', e: '🌈', tag: 'Cuaca' }, { w: 'Bintang', e: '⭐', tag: 'Langit' }] },
          { title: 'Level 5 · Tumbuhan', objective: 'Mengenal bagian alam sekitar', cards: [{ w: 'Bunga', e: '🌸', tag: 'Alam' }, { w: 'Pohon', e: '🌳', tag: 'Alam' }, { w: 'Daun', e: '🍃', tag: 'Alam' }] },
        ]),
      ],
    },
    {
      id: 'm03_tebak',
      kind: 'quiz',
      title: 'Tebak Yuk',
      subtitle: 'Kenali warna, bentuk, suara & cari yang sama',
      emoji: '🧠',
      cardBg: 'from-[#EC4899] to-[#DB2777]',
      items: [
        makeQuizItem('q03_warna', 'Kenal Warna', '🎨', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Merah & Kuning', objective: 'Membedakan warna dasar cerah', q: [{ p: 'Mana buah yang berwarna merah?', v: '🍎  🍌  🍇', o: ['Apel', 'Pisang', 'Anggur'], a: 0, e: 'Apel berwarna merah cerah!' }, { p: 'Mana yang berwarna kuning?', v: '☀️  🌿  💧', o: ['Daun', 'Matahari', 'Air'], a: 1, e: 'Matahari tampak kuning bersinar.' }] },
          { title: 'Level 2 · Biru & Hijau', objective: 'Mengenal warna alam sekitar', q: [{ p: 'Warna daun pohon adalah...', v: '🌳', o: ['Hijau', 'Merah', 'Hitam'], a: 0, e: 'Daun pohon sehat berwarna hijau.' }, { p: 'Warna langit cerah adalah...', v: '🌤️', o: ['Cokelat', 'Biru', 'Pink'], a: 1, e: 'Langit cerah berwarna biru!' }] },
          { title: 'Level 3 · Oranye & Ungu', objective: 'Menambah kosakata warna', q: [{ p: 'Buah jeruk berwarna...', v: '🍊', o: ['Oranye', 'Biru', 'Putih'], a: 0, e: 'Jeruk berwarna oranye segar.' }, { p: 'Buah anggur sering berwarna...', v: '🍇', o: ['Ungu', 'Abu-abu', 'Kuning'], a: 0, e: 'Banyak buah anggur berwarna ungu.' }] },
          { title: 'Level 4 · Hitam & Putih', objective: 'Mengenal kontras warna', q: [{ p: 'Warna awan cerah adalah...', v: '☁️', o: ['Putih', 'Merah', 'Hijau'], a: 0, e: 'Awan cerah tampak putih lembut.' }, { p: 'Bulu panda berwarna hitam dan...', v: '🐼', o: ['Oranye', 'Putih', 'Biru'], a: 1, e: 'Panda berwarna hitam dan putih!' }] },
          { title: 'Level 5 · Campur Warna Yuk', objective: 'Tebak warna favorit sehari-hari', q: [{ p: 'Warna bunga sakura lembut adalah...', v: '🌸', o: ['Pink', 'Hijau', 'Hitam'], a: 0, e: 'Bunga sakura berwarna merah muda (pink).' }, { p: 'Mana yang berwarna hijau?', v: '🐸  🍎  🍌', o: ['Katak', 'Apel', 'Pisang'], a: 0, e: 'Katak berwarna hijau.' }] },
        ]),
        makeQuizItem('q03_bentuk', 'Bentuk Dasar', '🔺', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Lingkaran', objective: 'Mengenal bentuk bulat', q: [{ p: 'Benda mana yang berbentuk lingkaran?', v: '⚽  📘  🍕', o: ['Bola', 'Buku', 'Potongan pizza'], a: 0, e: 'Bola berbentuk bulat seperti lingkaran!' }, { p: 'Bentuk matahari tampak seperti...', v: '☀️', o: ['Bulat', 'Kotak', 'Garis'], a: 0, e: 'Matahari tampak bulat.' }] },
          { title: 'Level 2 · Kotak & Persegi', objective: 'Mengenal bentuk bersisi empat', q: [{ p: 'Mana benda yang berbentuk kotak?', v: '🎁  🍊  🌙', o: ['Kado', 'Jeruk', 'Bulan sabit'], a: 0, e: 'Kotak kado memiliki empat sisi lurus.' }, { p: 'Layar televisi berbentuk...', v: '📺', o: ['Persegi panjang', 'Segitiga', 'Lingkaran'], a: 0, e: 'Televisi berbentuk persegi panjang.' }] },
          { title: 'Level 3 · Segitiga', objective: 'Mengenal tiga sudut', q: [{ p: 'Potongan pizza ini berbentuk...', v: '🍕', o: ['Segitiga', 'Lingkaran', 'Kotak'], a: 0, e: 'Pizza dipotong menjadi segitiga!' }, { p: 'Atap rumah ini mirip bentuk...', v: '🏠', o: ['Segitiga', 'Bola', 'Bulan'], a: 0, e: 'Atap rumah tampak seperti segitiga.' }] },
          { title: 'Level 4 · Bintang & Hati', objective: 'Mengenal simbol bentuk lucu', q: [{ p: 'Mana yang berbentuk bintang?', v: '⭐  ❤️  ⚪', o: ['Bintang', 'Hati', 'Lingkaran'], a: 0, e: 'Bintang memiliki ujung lancip berkilau.' }, { p: 'Simbol sayang berbentuk...', v: '❤️', o: ['Hati', 'Kotak', 'Segitiga'], a: 0, e: 'Hati melambangkan rasa sayang.' }] },
          { title: 'Level 5 · Cari Bentuk Sama', objective: 'Mencocokkan benda dengan bentuk', q: [{ p: 'Jam dinding ini berbentuk...', v: '🕒', o: ['Lingkaran', 'Segitiga', 'Bintang'], a: 0, e: 'Jam dinding bulat berbentuk lingkaran.' }, { p: 'Buku gambar berbentuk...', v: '📒', o: ['Persegi panjang', 'Lingkaran', 'Segitiga'], a: 0, e: 'Buku memiliki sudut empat.' }] },
        ]),
        makeQuizItem('q03_suara', 'Suara Hewan', '🐮', 'bg-[#FEF3C7]', [
          { title: 'Level 1 · Kucing & Anjing', objective: 'Menebak suara hewan peliharaan', q: [{ p: 'Hewan mana yang berbunyi "Meong"?', v: '🐱  🐶  🦆', o: ['Kucing', 'Anjing', 'Bebek'], a: 0, e: 'Kucing bersuara meong!' }, { p: 'Suara "Guk guk" milik...', v: '🐶', o: ['Anjing', 'Sapi', 'Ikan'], a: 0, e: 'Anjing bersuara guk guk.' }] },
          { title: 'Level 2 · Sapi & Ayam', objective: 'Mengenal suara hewan ternak', q: [{ p: 'Siapa yang bersuara "Mooo"?', v: '🐄  🐱  🐸', o: ['Sapi', 'Kucing', 'Katak'], a: 0, e: 'Sapi berbunyi mooo!' }, { p: 'Ayam jago pagi berbunyi...', v: '🐓', o: ['Kukuruyuk', 'Meong', 'Cit cit'], a: 0, e: 'Ayam jago berkokok kukuruyuk.' }] },
          { title: 'Level 3 · Bebek & Katak', objective: 'Suara hewan dekat kolam', q: [{ p: 'Hewan mana yang bersuara "Kwek kwek"?', v: '🦆  🐐  🐔', o: ['Bebek', 'Kambing', 'Ayam'], a: 0, e: 'Bebek berbunyi kwek kwek!' }, { p: 'Katak bersuara...', v: '🐸', o: ['Krok krok', 'Mooo', 'Guk guk'], a: 0, e: 'Katak bersuara krok krok.' }] },
          { title: 'Level 4 · Kambing & Burung', objective: 'Suara hewan sekitar rumah', q: [{ p: 'Kambing berbunyi...', v: '🐐', o: ['Mbek', 'Meong', 'Kwek'], a: 0, e: 'Kambing berbunyi mbek!' }, { p: 'Burung kecil berkicau...', v: '🐦', o: ['Cit cit', 'Mooo', 'Guk'], a: 0, e: 'Burung berkicau cit cit.' }] },
          { title: 'Level 5 · Tebak Cepat', objective: 'Latihan mendengar dan mengingat', q: [{ p: 'Hewan yang berbunyi "Auum" adalah...', v: '🦁', o: ['Singa', 'Kelinci', 'Ikan'], a: 0, e: 'Singa mengaum auum!' }, { p: 'Siapa yang tidak bersuara keras di air?', v: '🐟', o: ['Ikan', 'Bebek', 'Sapi'], a: 0, e: 'Ikan berenang tenang di dalam air.' }] },
        ]),
      ],
    },
    {
      id: 'm03_pramat',
      kind: 'quiz',
      title: 'Pra-Matematika',
      subtitle: 'Hitung 1–5, besar–kecil & mana lebih banyak',
      emoji: '🔢',
      cardBg: 'from-[#6366F1] to-[#8B5CF6]',
      items: [
        makeQuizItem('q03_hitung', 'Hitung 1–5', '🍎', 'bg-[#EDE9FE]', [
          { title: 'Level 1 · Angka 1 & 2', objective: 'Menghitung satu dan dua benda', q: [{ p: 'Ada berapa apel di sini?', v: '🍎', o: ['1', '2', '3'], a: 0, e: 'Ada satu apel!' }, { p: 'Ada berapa bintang?', v: '⭐ ⭐', o: ['1', '2', '4'], a: 1, e: 'Yuk hitung: satu, dua!' }] },
          { title: 'Level 2 · Angka 3', objective: 'Mengenal jumlah tiga', q: [{ p: 'Hitung jumlah ikan!', v: '🐟 🐟 🐟', o: ['2', '3', '5'], a: 1, e: 'Satu, dua, tiga ikan!' }, { p: 'Mana yang berjumlah 3?', v: '🎈', o: ['🎈🎈🎈', '🎈', '🎈🎈'], a: 0, e: 'Tiga balon merah.' }] },
          { title: 'Level 3 · Angka 4', objective: 'Menghitung sampai empat', q: [{ p: 'Ada berapa mobil?', v: '🚗 🚗 🚗 🚗', o: ['3', '4', '5'], a: 1, e: 'Ada empat mobil mainan!' }, { p: 'Hitung bunga!', v: '🌸 🌸 🌸 🌸', o: ['4', '2', '1'], a: 0, e: 'Empat bunga cantik.' }] },
          { title: 'Level 4 · Angka 5', objective: 'Menghitung lima benda seperti jari', q: [{ p: 'Ada berapa pisang?', v: '🍌 🍌 🍌 🍌 🍌', o: ['4', '5', '3'], a: 1, e: 'Satu sampai lima pisang!' }, { p: 'Berapa jari di satu tangan?', v: '✋', o: ['3', '4', '5'], a: 2, e: 'Ada 5 jari di satu tangan!' }] },
          { title: 'Level 5 · Campur 1–5', objective: 'Menghitung cepat tanpa bingung', q: [{ p: 'Hitung bebek lucu ini!', v: '🦆 🦆 🦆', o: ['3', '5', '2'], a: 0, e: 'Ada 3 bebek.' }, { p: 'Hitung kado!', v: '🎁 🎁 🎁 🎁', o: ['2', '4', '5'], a: 1, e: 'Ada 4 kotak kado.' }] },
        ]),
        makeQuizItem('q03_besar', 'Besar & Kecil', '🐘', 'bg-[#DBEAFE]', [
          { title: 'Level 1 · Hewan Besar', objective: 'Membandingkan ukuran hewan', q: [{ p: 'Mana yang lebih besar?', v: '🐘  vs  🐜', o: ['Gajah', 'Semut'], a: 0, e: 'Gajah jauh lebih besar daripada semut!' }, { p: 'Mana yang lebih kecil?', v: '🐝  vs  🐄', o: ['Lebah', 'Sapi'], a: 0, e: 'Lebah bertubuh kecil.' }] },
          { title: 'Level 2 · Buah-buahan', objective: 'Membandingkan buah sehari-hari', q: [{ p: 'Mana buah yang lebih besar?', v: '🍉  vs  🍒', o: ['Semangka', 'Ceri'], a: 0, e: 'Semangka besar, ceri kecil.' }, { p: 'Mana yang lebih kecil?', v: '🍇  vs  🍉', o: ['Anggur', 'Semangka'], a: 0, e: 'Sebutir anggur lebih kecil.' }] },
          { title: 'Level 3 · Lebih Banyak', objective: 'Membedakan banyak dan sedikit', q: [{ p: 'Mana yang lebih banyak?', v: '🍎🍎🍎  vs  🍎', o: ['3 Apel', '1 Apel'], a: 0, e: '3 apel lebih banyak dari 1 apel.' }, { p: 'Mana yang lebih sedikit?', v: '⭐⭐  vs  ⭐⭐⭐⭐', o: ['2 Bintang', '4 Bintang'], a: 0, e: '2 bintang lebih sedikit.' }] },
          { title: 'Level 4 · Tinggi & Pendek', objective: 'Mengenal konsep tinggi', q: [{ p: 'Mana yang lebih tinggi?', v: '🦒  vs  🐱', o: ['Jerapah', 'Kucing'], a: 0, e: 'Jerapah memiliki leher sangat tinggi!' }, { p: 'Mana yang lebih tinggi?', v: '🌳  vs  🌱', o: ['Pohon', 'Tunas kecil'], a: 0, e: 'Pohon tumbuh tinggi.' }] },
          { title: 'Level 5 · Cepat & Lambat', objective: 'Membandingkan kecepatan gerak', q: [{ p: 'Mana yang berlari lebih cepat?', v: '🐆  vs  🐢', o: ['Harimau/Citah', 'Kura-kura'], a: 0, e: 'Kura-kura berjalan pelan.' }, { p: 'Mana yang lebih cepat di udara?', v: '✈️  vs  🚲', o: ['Pesawat', 'Sepeda'], a: 0, e: 'Pesawat melesat cepat di langit!' }] },
        ]),
        makeQuizItem('q03_pola', 'Sama & Pasangan', '🧩', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Cari yang Sama', objective: 'Mencocokkan gambar identik', q: [{ p: 'Mana pasangan yang sama dengan 🍎?', v: '🍎', o: ['🍎', '🍌', '🍊'], a: 0, e: 'Hebat, apel cocok dengan apel!' }, { p: 'Mana yang sama dengan 🚗?', v: '🚗', o: ['✈️', '🚗', '🚲'], a: 1, e: 'Mobil cocok dengan mobil!' }] },
          { title: 'Level 2 · Mana yang Berbeda?', objective: 'Melatih pengamatan visual', q: [{ p: 'Mana yang berbeda?', v: '🍌 🍌 🍎 🍌', o: ['Apel', 'Pisang'], a: 0, e: 'Apel berbeda di antara pisang.' }, { p: 'Mana yang bukan hewan?', v: '🐱 🐶 ⚽ 🦆', o: ['Bola', 'Kucing'], a: 0, e: 'Bola adalah mainan, bukan hewan.' }] },
          { title: 'Level 3 · Pasangan Benda', objective: 'Menghubungkan benda yang dipakai bersama', q: [{ p: 'Sendok dipakai bersama...', v: '🥄', o: ['Piring', 'Sepatu', 'Bantal'], a: 0, e: 'Sendok berpasangan dengan piring!' }, { p: 'Sepatu dipakai bersama...', v: '👟', o: ['Kaus kaki', 'Topi', 'Gelas'], a: 0, e: 'Kaus kaki melindungi kaki di sepatu.' }] },
          { title: 'Level 4 · Pola AB-AB', objective: 'Menebak gambar berikutnya', q: [{ p: 'Lanjutkan polanya: 🔴 🔵 🔴 ...', v: '🔴 🔵 🔴 ?', o: ['🔵', '🟢', '⭐'], a: 0, e: 'Setelah merah adalah biru!' }, { p: 'Lanjutkan: 🍎 🍌 🍎 ...', v: '🍎 🍌 🍎 ?', o: ['🍌', '🍇', '🍊'], a: 0, e: 'Setelah apel adalah pisang!' }] },
          { title: 'Level 5 · Kelompok Warna', objective: 'Mengelompokkan benda sejenis', q: [{ p: 'Teman satu kelompok untuk 🚗 adalah...', v: '🚗', o: ['🚌 Bus', '🍎 Apel', '🛏️ Bantal'], a: 0, e: 'Sama-sama kendaraan!' }, { p: 'Teman satu kelompok untuk 🐟 adalah...', v: '🐟', o: ['🐢 Kura-kura', '🪑 Kursi', '📘 Buku'], a: 0, e: 'Sama-sama hewan!' }] },
        ]),
      ],
    },
    {
      id: 'm03_gambar',
      kind: 'menggambar',
      title: 'Menggambar',
      subtitle: 'Coret bebas, tebalkan garis & bentuk seru',
      emoji: '🎨',
      cardBg: 'from-[#F43F5E] to-[#EC4899]',
      items: [
        makeDrawItem('dr03_garis', 'Garis & Lengkung', '〰️', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Garis Lurus', objective: 'Ikuti garis putus-putus lurus dari kiri ke kanan', guide: 'line' },
          { title: 'Level 2 · Ombak Pelan', objective: 'Ikuti garis gelombang naik turun', guide: 'wave' },
          { title: 'Level 3 · Lingkaran Besar', objective: 'Putar jari mengikuti lingkaran', guide: 'circle' },
          { title: 'Level 4 · Kotak Pertama', objective: 'Gambar empat sisi lurus', guide: 'square' },
          { title: 'Level 5 · Coret Bebas Ceria', objective: 'Ekspresikan warna favoritmu!', guide: 'free' },
        ]),
        makeDrawItem('dr03_bentuk', 'Tebalkan Bentuk', '⭕', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Bulat Bola', objective: 'Tebalkan bentuk lingkaran bulat', guide: 'circle' },
          { title: 'Level 2 · Atap Segitiga', objective: 'Tebalkan bentuk segitiga', guide: 'triangle' },
          { title: 'Level 3 · Jendela Kotak', objective: 'Tebalkan bentuk persegi', guide: 'square' },
          { title: 'Level 4 · Rumah Mungil', objective: 'Tebalkan garis rumah sederhana', guide: 'house' },
          { title: 'Level 5 · Warnai Pelangi', objective: 'Gambar pelangi bebas pakai banyak warna', guide: 'free' },
        ]),
        makeDrawItem('dr03_warna', 'Mewarnai Bebas', '🖌️', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Pilih 2 Warna', objective: 'Coret bebas menggunakan merah dan biru', guide: 'free' },
          { title: 'Level 2 · Isi Lingkaran', objective: 'Warnai bagian dalam lingkaran', guide: 'circle' },
          { title: 'Level 3 · Isi Kotak', objective: 'Warnai bagian dalam kotak', guide: 'square' },
          { title: 'Level 4 · Gelombang Laut', objective: 'Buat ombak warna biru', guide: 'wave' },
          { title: 'Level 5 · Karya Bebas', objective: 'Buat gambar bebas untuk MomDad!', guide: 'free' },
        ]),
      ],
    },
    {
      id: 'm03_gunting',
      kind: 'worksheet',
      title: 'Menggunting',
      subtitle: 'Latihan gunting garis & bentuk (siap cetak)',
      emoji: '✂️',
      cardBg: 'from-[#EF4444] to-[#F43F5E]',
      items: [
        makeWorksheetItem('ws03_lurus', 'Gunting Garis Lurus', '✂️', 'bg-[#FFE4E6]', [
          { title: 'Level 1 · 1 Garis Pendek', objective: 'Latih buka-tutup gunting di 1 jalur', type: 'cut_line', rows: ['Potong lurus ke bintang ⭐'] },
          { title: 'Level 2 · 2 Garis Sejajar', objective: 'Potong rapi mengikuti garis putus-putus', type: 'cut_line', rows: ['Jalur 1 → 🍎', 'Jalur 2 → 🍌'] },
          { title: 'Level 3 · 3 Garis Lurus', objective: 'Kontrol tangan makin stabil', type: 'cut_line', rows: ['Jalur 1 → 🚗', 'Jalur 2 → 🚌', 'Jalur 3 → 🚲'] },
          { title: 'Level 4 · Garis Zigzag Ringan', objective: 'Belajar memutar kertas perlahan', type: 'cut_zigzag', rows: ['Ikuti bukit kecil ⛰️'] },
          { title: 'Level 5 · Gunting Bentuk', objective: 'Potong bentuk lingkaran besar', type: 'cut_shape', rows: ['Lingkaran ○', 'Kotak □'] },
        ]),
        makeWorksheetItem('ws03_cocok', 'Cocokkan Gambar', '🔗', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Warna Sama', objective: 'Tarik garis warna yang sama', type: 'match', rows: ['🍎 — 🔴 Merah', '🍌 — 🟡 Kuning'] },
          { title: 'Level 2 · Hewan & Rumah', objective: 'Hubungkan hewan ke tempat tinggalnya', type: 'match', rows: ['🐟 — 🌊 Air', '🐦 — 🌳 Pohon'] },
          { title: 'Level 3 · Makan Apa?', objective: 'Hubungkan hewan ke makanannya', type: 'match', rows: ['🐰 — 🥕 Wortel', '🐒 — 🍌 Pisang'] },
          { title: 'Level 4 · Pasangan Benda', objective: 'Hubungkan benda yang saling butuh', type: 'match', rows: ['👟 — 🧦 Kaus kaki', '🥄 — 🍽️ Piring'] },
          { title: 'Level 5 · Siang & Malam', objective: 'Hubungkan langit dengan waktunya', type: 'match', rows: ['☀️ — Siang hari', '🌙 — Malam hari'] },
        ]),
        makeWorksheetItem('ws03_titik', 'Hubungkan Titik', '🔢', 'bg-[#FEF3C7]', [
          { title: 'Level 1 · Titik 1–3', objective: 'Sambungkan titik sederhana', type: 'dots', rows: ['1 → 2 → 3'] },
          { title: 'Level 2 · Titik 1–4', objective: 'Bentuk kotak dari 4 titik', type: 'dots', rows: ['1 → 2 → 3 → 4'] },
          { title: 'Level 3 · Titik 1–5', objective: 'Bentuk bintang sederhana', type: 'dots', rows: ['1 → 2 → 3 → 4 → 5'] },
          { title: 'Level 4 · Jalur Rumah', objective: 'Sambungkan jalan menuju rumah', type: 'dots', rows: ['👶 → 🏠'] },
          { title: 'Level 5 · Jalur Taman', objective: 'Sambungkan dari pohon ke bunga', type: 'dots', rows: ['🌳 → 🌸 → 🦋'] },
        ]),
      ],
    },
  ],
};

export const PHASE_3_6: DuniaPhase = {
  id: '3-6',
  ageLabel: '3–6 Tahun',
  tagline: 'Masa keemasan pra-sekolah',
  emoji: '🧒',
  heroBg: 'from-[#0284C7] via-[#0EA5E9] to-[#38BDF8]',
  cardBg: 'from-[#38BDF8] to-[#0284C7]',
  accentText: 'text-[#0369A1]',
  tipText: 'Ajak anak bercerita setelah menyelesaikan satu level. Puji usaha dan ketekunannya, bukan hanya nilai akhir!',
  modules: [
    {
      id: 'm36_baca',
      kind: 'quiz',
      title: 'Belajar Membaca',
      subtitle: 'Kenal huruf, suku kata & tebak kata bergambar',
      emoji: '📖',
      cardBg: 'from-[#3B82F6] to-[#4F46E5]',
      items: [
        makeQuizItem('q36_huruf', 'Huruf Vokal & ABC', '🔤', 'bg-[#DBEAFE]', [
          { title: 'Level 1 · Huruf A–E', objective: 'Mengenal bunyi awal kata', q: [{ p: 'Kata "Apel" diawali huruf...', v: '🍎 _ P E L', o: ['A', 'B', 'C'], a: 0, e: 'A untuk Apel!' }, { p: 'Kata "Bola" diawali huruf...', v: '⚽ _ O L A', o: ['B', 'D', 'E'], a: 0, e: 'B untuk Bola!' }] },
          { title: 'Level 2 · Vokal A I U E O', objective: 'Melengkapi huruf vokal', q: [{ p: 'Lengkapi kata: _ K A N', v: '🐟', o: ['I', 'U', 'E'], a: 0, e: 'I - K - A - N = Ikan!' }, { p: 'Lengkapi kata: _ L A R', v: '🐍', o: ['U', 'A', 'O'], a: 0, e: 'U - L - A - R = Ular!' }] },
          { title: 'Level 3 · Huruf F–M', objective: 'Mencocokkan huruf awal', q: [{ p: 'Kata "Gajah" diawali huruf...', v: '🐘', o: ['G', 'K', 'J'], a: 0, e: 'G untuk Gajah!' }, { p: 'Kata "Kucing" diawali huruf...', v: '🐱', o: ['K', 'M', 'H'], a: 0, e: 'K untuk Kucing!' }] },
          { title: 'Level 4 · Huruf N–Z', objective: 'Mengenal huruf lanjutan', q: [{ p: 'Kata "Rusa" diawali huruf...', v: '🦌', o: ['R', 'P', 'T'], a: 0, e: 'R untuk Rusa!' }, { p: 'Kata "Zebra" diawali huruf...', v: '🦓', o: ['Z', 'S', 'Y'], a: 0, e: 'Z untuk Zebra!' }] },
          { title: 'Level 5 · Urutan Abjad', objective: 'Menebak huruf sesudahnya', q: [{ p: 'Setelah huruf B adalah...', o: ['C', 'D', 'E'], a: 0, e: 'Urutan: A, B, C!' }, { p: 'Setelah huruf M adalah...', o: ['N', 'L', 'O'], a: 0, e: 'Urutan: L, M, N!' }] },
        ]),
        makeQuizItem('q36_suku', 'Suku Kata Seru', '🗣️', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · BA BI BU', objective: 'Membaca dua suku kata mudah', q: [{ p: 'BA + JU dibaca...', v: '👕', o: ['BAJU', 'BUKU', 'BOLA'], a: 0, e: 'BA - JU menjadi BAJU!' }, { p: 'BU + KU dibaca...', v: '📘', o: ['BUKU', 'BATU', 'BUSA'], a: 0, e: 'BU - KU menjadi BUKU!' }] },
          { title: 'Level 2 · CA CI CU & DA DI', objective: 'Menggabungkan dua bunyi', q: [{ p: 'DA + DU dibaca...', v: '🎲', o: ['DADU', 'DADA', 'DURI'], a: 0, e: 'DA - DU menjadi DADU!' }, { p: 'CU + CI dibaca...', v: '🧼', o: ['CUCI', 'CARI', 'CICI'], a: 0, e: 'CU - CI = Cuci!' }] },
          { title: 'Level 3 · MA MI MU', objective: 'Kata dekat dengan keluarga', q: [{ p: 'MA + MA dibaca...', v: '👩', o: ['MAMA', 'PAPA', 'MATA'], a: 0, e: 'MA - MA = Mama!' }, { p: 'MA + TA dibaca...', v: '👀', o: ['MATA', 'MARI', 'MADU'], a: 0, e: 'MA - TA = Mata!' }] },
          { title: 'Level 4 · SA SI SU & PA PI', objective: 'Membaca benda sekitar', q: [{ p: 'SA + PI dibaca...', v: '🐄', o: ['SAPI', 'SAPU', 'SATE'], a: 0, e: 'SA - PI = Sapi!' }, { p: 'TO + PI dibaca...', v: '🧢', o: ['TOPI', 'TALI', 'TAHU'], a: 0, e: 'TO - PI = Topi!' }] },
          { title: 'Level 5 · Tebak Suku Hilang', objective: 'Menyusun suku kata lengkap', q: [{ p: 'RO + ... = RODA', v: '🛞', o: ['DA', 'DI', 'DU'], a: 0, e: 'RO - DA = Roda!' }, { p: 'KU + ... = KUDA', v: '🐴', o: ['DA', 'KA', 'LA'], a: 0, e: 'KU - DA = Kuda!' }] },
        ]),
        makeQuizItem('q36_kata', 'Baca & Tebak Gambar', '🌟', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Kata 4 Huruf', objective: 'Membaca kata pendek bermakna', q: [{ p: 'Bacalah: P I P I', o: ['Bagian wajah', 'Kendaraan', 'Buah'], a: 0, e: 'Pipi adalah bagian wajah kita.' }, { p: 'Bacalah: K A K I', o: ['Alat berjalan', 'Alat makan', 'Mainan'], a: 0, e: 'Kaki dipakai untuk berjalan dan melompat.' }] },
          { title: 'Level 2 · Nama Buah', objective: 'Mencocokkan tulisan buah', q: [{ p: 'Tulisan yang tepat untuk 🥭 adalah...', v: '🥭', o: ['MANGGA', 'MELON', 'NANGKA'], a: 0, e: 'Hebat, itu MANGGA!' }, { p: 'Tulisan untuk 🍌 adalah...', v: '🍌', o: ['PISANG', 'PEPAYA', 'PIR'], a: 0, e: 'PISANG berwarna kuning!' }] },
          { title: 'Level 3 · Anggota Tubuh', objective: 'Membaca kata bagian tubuh', q: [{ p: 'Kita mendengar menggunakan...', v: '👂', o: ['TELINGA', 'HIDUNG', 'TANGAN'], a: 0, e: 'Telinga untuk mendengar.' }, { p: 'Kita mencium aroma dengan...', v: '👃', o: ['HIDUNG', 'KAKI', 'SIKU'], a: 0, e: 'Hidung untuk mencium bau.' }] },
          { title: 'Level 4 · Kalimat 2 Kata', objective: 'Memahami kalimat pendek', q: [{ p: '"Budi lari" artinya...', o: ['Budi sedang berlari', 'Budi sedang tidur', 'Budi makan'], a: 0, e: 'Kalimat yang menceritakan Budi berlari.' }, { p: '"Adik minum" biasanya memakai...', o: ['Gelas', 'Bantal', 'Sapu'], a: 0, e: 'Kita minum memakai gelas.' }] },
          { title: 'Level 5 · Kalimat 3 Kata', objective: 'Membaca utuh dan paham arti', q: [{ p: '"Ibu masak nasi." Siapa yang memasak?', o: ['Ibu', 'Ayah', 'Adik'], a: 0, e: 'Pelakunya adalah Ibu!' }, { p: '"Kucing makan ikan." Apa yang dimakan?', o: ['Ikan', 'Roti', 'Sayur'], a: 0, e: 'Kucing makan ikan.' }] },
        ]),
      ],
    },
    {
      id: 'm36_dengar',
      kind: 'dengar_tiru',
      title: 'Dengar & Tiru (ID–EN)',
      subtitle: 'Kosakata Indonesia & Inggris ramah anak',
      emoji: '🎙️',
      cardBg: 'from-[#10B981] to-[#0D9488]',
      items: [
        makeListenItem('d36_en_hewan', 'Hewan ID–EN', '🦁', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Cat & Dog', objective: 'Ucapkan nama hewan dalam bahasa Inggris', cards: [{ w: 'Cat', m: 'Kucing', e: '🐱', tag: 'English', lang: 'en-US' }, { w: 'Dog', m: 'Anjing', e: '🐶', tag: 'English', lang: 'en-US' }, { w: 'Bird', m: 'Burung', e: '🐦', tag: 'English', lang: 'en-US' }] },
          { title: 'Level 2 · Fish & Duck', objective: 'Hewan air dalam bahasa Inggris', cards: [{ w: 'Fish', m: 'Ikan', e: '🐟', tag: 'English', lang: 'en-US' }, { w: 'Duck', m: 'Bebek', e: '🦆', tag: 'English', lang: 'en-US' }, { w: 'Frog', m: 'Katak', e: '🐸', tag: 'English', lang: 'en-US' }] },
          { title: 'Level 3 · Cow & Horse', objective: 'Hewan ternak dalam bahasa Inggris', cards: [{ w: 'Cow', m: 'Sapi', e: '🐄', tag: 'English', lang: 'en-US' }, { w: 'Horse', m: 'Kuda', e: '🐴', tag: 'English', lang: 'en-US' }, { w: 'Goat', m: 'Kambing', e: '🐐', tag: 'English', lang: 'en-US' }] },
          { title: 'Level 4 · Lion & Elephant', objective: 'Hewan hutan dalam bahasa Inggris', cards: [{ w: 'Lion', m: 'Singa', e: '🦁', tag: 'English', lang: 'en-US' }, { w: 'Elephant', m: 'Gajah', e: '🐘', tag: 'English', lang: 'en-US' }, { w: 'Monkey', m: 'Monyet', e: '🐒', tag: 'English', lang: 'en-US' }] },
          { title: 'Level 5 · Butterfly & Bee', objective: 'Serangga lucu dalam bahasa Inggris', cards: [{ w: 'Butterfly', m: 'Kupu-kupu', e: '🦋', tag: 'English', lang: 'en-US' }, { w: 'Bee', m: 'Lebah', e: '🐝', tag: 'English', lang: 'en-US' }, { w: 'Rabbit', m: 'Kelinci', e: '🐰', tag: 'English', lang: 'en-US' }] },
        ]),
        makeListenItem('d36_en_warna', 'Warna & Angka EN', '🌈', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Red Blue Yellow', objective: 'Warna dasar bahasa Inggris', cards: [{ w: 'Red', m: 'Merah', e: '🔴', tag: 'English', lang: 'en-US' }, { w: 'Blue', m: 'Biru', e: '🔵', tag: 'English', lang: 'en-US' }, { w: 'Yellow', m: 'Kuning', e: '🟡', tag: 'English', lang: 'en-US' }] },
          { title: 'Level 2 · Green Pink Purple', objective: 'Warna ceria bahasa Inggris', cards: [{ w: 'Green', m: 'Hijau', e: '🟢', tag: 'English', lang: 'en-US' }, { w: 'Pink', m: 'Merah Muda', e: '🌸', tag: 'English', lang: 'en-US' }, { w: 'Purple', m: 'Ungu', e: '🟣', tag: 'English', lang: 'en-US' }] },
          { title: 'Level 3 · One Two Three', objective: 'Berhitung 1–3 bahasa Inggris', cards: [{ w: 'One', m: 'Satu', e: '1️⃣', tag: 'English', lang: 'en-US' }, { w: 'Two', m: 'Dua', e: '2️⃣', tag: 'English', lang: 'en-US' }, { w: 'Three', m: 'Tiga', e: '3️⃣', tag: 'English', lang: 'en-US' }] },
          { title: 'Level 4 · Four Five Six', objective: 'Berhitung 4–6 bahasa Inggris', cards: [{ w: 'Four', m: 'Empat', e: '4️⃣', tag: 'English', lang: 'en-US' }, { w: 'Five', m: 'Lima', e: '5️⃣', tag: 'English', lang: 'en-US' }, { w: 'Six', m: 'Enam', e: '6️⃣', tag: 'English', lang: 'en-US' }] },
          { title: 'Level 5 · Sapaan Sopan', objective: 'Sapaan baik setiap hari', cards: [{ w: 'Thank you', m: 'Terima kasih', e: '🙏', tag: 'English', lang: 'en-US' }, { w: 'Please', m: 'Tolong', e: '😊', tag: 'English', lang: 'en-US' }, { w: 'Sorry', m: 'Maaf', e: '💛', tag: 'English', lang: 'en-US' }] },
        ]),
        makeListenItem('d36_sopan', 'Kata Sopan Harian', '💬', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Kata Ajaib', objective: 'Membiasakan adab bicara lembut', cards: [{ w: 'Terima kasih', e: '🙏', tag: 'Adab' }, { w: 'Tolong', e: '🤝', tag: 'Adab' }, { w: 'Maaf', e: '💛', tag: 'Adab' }] },
          { title: 'Level 2 · Salam Ceria', objective: 'Menyapa saat bertemu', cards: [{ w: 'Assalamualaikum', e: '🌙', tag: 'Salam' }, { w: 'Selamat pagi', e: '☀️', tag: 'Salam' }, { w: 'Sampai jumpa', e: '👋', tag: 'Salam' }] },
          { title: 'Level 3 · Meminta Izin', objective: 'Belajar antre dan izin', cards: [{ w: 'Permisi', e: '🚪', tag: 'Adab' }, { w: 'Boleh pinjam?', e: '🧸', tag: 'Adab' }, { w: 'Silakan', e: '😊', tag: 'Adab' }] },
          { title: 'Level 4 · Semangat Baik', objective: 'Kata positif untuk teman', cards: [{ w: 'Hebat sekali', e: '⭐', tag: 'Positif' }, { w: 'Ayo bersama', e: '🤗', tag: 'Positif' }, { w: 'Aku bisa', e: '💪', tag: 'Positif' }] },
          { title: 'Level 5 · Ungkapkan Emosi', objective: 'Belajar menyebut perasaan', cards: [{ w: 'Aku senang', e: '😄', tag: 'Emosi' }, { w: 'Aku sedih', e: '😢', tag: 'Emosi' }, { w: 'Aku butuh peluk', e: '🫂', tag: 'Emosi' }] },
        ]),
      ],
    },
    {
      id: 'm36_math',
      kind: 'quiz',
      title: 'Matematika Cilik',
      subtitle: 'Hitung 1–20, tambah, kurang & pola seru',
      emoji: '➕',
      cardBg: 'from-[#8B5CF6] to-[#6366F1]',
      items: [
        makeQuizItem('q36_tambah', 'Penjumlahan Dasar', '➕', 'bg-[#EDE9FE]', [
          { title: 'Level 1 · Tambah 1', objective: 'Menambah satu benda lagi', q: [{ p: '2 + 1 = ...', v: '🍎🍎 + 🍎', o: ['3', '4', '2'], a: 0, e: '2 ditambah 1 menjadi 3!' }, { p: '3 + 1 = ...', v: '⭐⭐⭐ + ⭐', o: ['4', '5', '3'], a: 0, e: '3 ditambah 1 menjadi 4!' }] },
          { title: 'Level 2 · Hasil s.d. 6', objective: 'Penjumlahan bilangan kecil', q: [{ p: '2 + 2 = ...', o: ['3', '4', '5'], a: 1, e: 'Dua tambah dua sama dengan empat.' }, { p: '3 + 3 = ...', o: ['5', '6', '7'], a: 1, e: '3 + 3 = 6!' }] },
          { title: 'Level 3 · Hasil s.d. 10', objective: 'Pasangan angka 10', q: [{ p: '4 + 3 = ...', o: ['6', '7', '8'], a: 1, e: '4 + 3 = 7!' }, { p: '5 + 5 = ...', o: ['9', '10', '11'], a: 1, e: 'Dua tangan penuh = 10 jari!' }] },
          { title: 'Level 4 · Hasil s.d. 15', objective: 'Menghitung lanjut dari angka besar', q: [{ p: '8 + 4 = ...', o: ['11', '12', '13'], a: 1, e: '8, lalu 9, 10, 11, 12!' }, { p: '9 + 5 = ...', o: ['13', '14', '15'], a: 1, e: '9 + 5 = 14!' }] },
          { title: 'Level 5 · Cerita Tambah', objective: 'Soal cerita sehari-hari', q: [{ p: 'Dina punya 6 permen, diberi Ibu 4 lagi. Total?', o: ['9', '10', '11'], a: 1, e: '6 + 4 = 10 permen!' }, { p: 'Ada 7 burung, datang 5 lagi. Jadi berapa?', o: ['11', '12', '13'], a: 1, e: '7 + 5 = 12 burung!' }] },
        ]),
        makeQuizItem('q36_kurang', 'Pengurangan Dasar', '➖', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Kurang 1', objective: 'Mengambil satu benda', q: [{ p: '3 - 1 = ...', v: '🍪🍪🍪 - 🍪', o: ['1', '2', '3'], a: 1, e: 'Sisa 2 kue!' }, { p: '5 - 1 = ...', o: ['3', '4', '5'], a: 1, e: '5 dikurangi 1 sisa 4!' }] },
          { title: 'Level 2 · Dari Angka 5–6', objective: 'Pengurangan mudah', q: [{ p: '6 - 2 = ...', o: ['3', '4', '5'], a: 1, e: '6 - 2 = 4!' }, { p: '5 - 3 = ...', o: ['2', '3', '1'], a: 0, e: '5 - 3 = 2!' }] },
          { title: 'Level 3 · Dari Angka 10', objective: 'Mengurangi dari sepuluh', q: [{ p: '10 - 4 = ...', o: ['5', '6', '7'], a: 1, e: '10 - 4 = 6!' }, { p: '10 - 7 = ...', o: ['2', '3', '4'], a: 1, e: '10 - 7 = 3!' }] },
          { title: 'Level 4 · Dari Angka 11–15', objective: 'Hitung mundur terampil', q: [{ p: '12 - 5 = ...', o: ['6', '7', '8'], a: 1, e: '12 - 5 = 7!' }, { p: '15 - 6 = ...', o: ['8', '9', '10'], a: 1, e: '15 - 6 = 9!' }] },
          { title: 'Level 5 · Cerita Kurang', objective: 'Soal cerita pengurangan', q: [{ p: 'Ada 9 balon, pecah 3. Sisa berapa?', o: ['5', '6', '7'], a: 1, e: '9 - 3 = 6 balon.' }, { p: '10 apel dimakan 4. Sisa berapa?', o: ['5', '6', '4'], a: 1, e: '10 - 4 = 6 apel.' }] },
        ]),
        makeQuizItem('q36_angka20', 'Hitung 1–20', '🔢', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Urutan 1–10', objective: 'Melengkapi angka hilang', q: [{ p: '4, 5, ..., 7', o: ['6', '8', '3'], a: 0, e: 'Setelah 5 adalah 6!' }, { p: '8, ..., 10', o: ['7', '9', '11'], a: 1, e: 'Di antara 8 dan 10 adalah 9!' }] },
          { title: 'Level 2 · Angka 11–15', objective: 'Mengenal belasan', q: [{ p: 'Setelah 11 adalah...', o: ['12', '13', '10'], a: 0, e: '11, 12, 13!' }, { p: 'Sebelum 15 adalah...', o: ['13', '14', '16'], a: 1, e: '14 datang sebelum 15.' }] },
          { title: 'Level 3 · Angka 16–20', objective: 'Melanjutkan sampai 20', q: [{ p: '17, 18, ..., 20', o: ['19', '16', '21'], a: 0, e: '19 ada di antara 18 dan 20!' }, { p: 'Angka terbesar di sini adalah...', o: ['16', '20', '14'], a: 1, e: '20 paling besar!' }] },
          { title: 'Level 4 · Lebih Besar/Kecil', objective: 'Membandingkan dua bilangan', q: [{ p: 'Mana yang lebih besar?', o: ['13', '9'], a: 0, e: '13 lebih besar dari 9.' }, { p: 'Mana yang lebih kecil?', o: ['7', '15'], a: 0, e: '7 lebih kecil dari 15.' }] },
          { title: 'Level 5 · Loncat 2', objective: 'Pola bilangan genap awal', q: [{ p: '2, 4, 6, ...', o: ['7', '8', '10'], a: 1, e: 'Loncat dua: 2, 4, 6, 8!' }, { p: '10, 12, 14, ...', o: ['15', '16', '18'], a: 1, e: 'Setelah 14 adalah 16!' }] },
        ]),
        makeQuizItem('q36_geometri', 'Geometri & Waktu', '🕒', 'bg-[#FEF3C7]', [
          { title: 'Level 1 · Sudut Bentuk', objective: 'Menghitung jumlah sisi', q: [{ p: 'Berapa sisi segitiga?', v: '🔺', o: ['2', '3', '4'], a: 1, e: 'Segitiga punya 3 sisi.' }, { p: 'Berapa sisi persegi?', v: '🟦', o: ['3', '4', '5'], a: 1, e: 'Persegi punya 4 sisi sama panjang.' }] },
          { title: 'Level 2 · Pagi Siang Malam', objective: 'Mengenal waktu harian', q: [{ p: 'Kita sarapan pada waktu...', o: ['Pagi', 'Malam', 'Tengah malam'], a: 0, e: 'Sarapan dilakukan pagi hari!' }, { p: 'Bulan & bintang terlihat saat...', o: ['Pagi', 'Siang', 'Malam'], a: 2, e: 'Malam hari langit gelap.' }] },
          { title: 'Level 3 · Nama Hari', objective: 'Urutan hari dalam seminggu', q: [{ p: 'Setelah Senin adalah...', o: ['Selasa', 'Rabu', 'Jumat'], a: 0, e: 'Senin, Selasa, Rabu!' }, { p: 'Sehari sebelum Minggu adalah...', o: ['Sabtu', 'Jumat', 'Kamis'], a: 0, e: 'Sabtu lalu Minggu!' }] },
          { title: 'Level 4 · Jam Tepat', objective: 'Membaca jam tepat sederhana', q: [{ p: 'Jarum pendek di 7, jarum panjang di 12 artinya...', o: ['Pukul 07.00', 'Pukul 12.00', 'Pukul 05.00'], a: 0, e: 'Pukul 7 tepat!' }, { p: 'Jarum pendek di 3, jarum panjang di 12...', o: ['Pukul 03.00', 'Pukul 09.00', 'Pukul 12.00'], a: 0, e: 'Pukul 3 tepat!' }] },
          { title: 'Level 5 · Kiri & Kanan', objective: 'Orientasi arah sederhana', q: [{ p: 'Matahari terbit di arah...', o: ['Timur', 'Barat', 'Utara'], a: 0, e: 'Matahari terbit dari Timur.' }, { p: 'Saat makan tangan yang sopan dipakai adalah...', o: ['Tangan kanan', 'Tangan kiri'], a: 0, e: 'Gunakan tangan kanan saat makan.' }] },
        ]),
      ],
    },
    {
      id: 'm36_gambar',
      kind: 'menggambar',
      title: 'Menggambar & Huruf',
      subtitle: 'Tebalkan huruf, gambar rumah & jalur maze',
      emoji: '✏️',
      cardBg: 'from-[#EC4899] to-[#F43F5E]',
      items: [
        makeDrawItem('dr36_huruf', 'Tebalkan Huruf', '🅰️', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Huruf A', objective: 'Tebalkan huruf A besar', guide: 'letter_a' },
          { title: 'Level 2 · Huruf B', objective: 'Tebalkan huruf B besar', guide: 'letter_b' },
          { title: 'Level 3 · Bentuk Segitiga', objective: 'Latih sudut tajam yang rapi', guide: 'triangle' },
          { title: 'Level 4 · Gelombang Rapi', objective: 'Jaga garis tetap halus', guide: 'wave' },
          { title: 'Level 5 · Tulis Namamu', objective: 'Coba tulis namamu dengan warna ceria!', guide: 'free' },
        ]),
        makeDrawItem('dr36_alam', 'Gambar Rumah & Alam', '🏡', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Garis Lantai', objective: 'Buat garis lurus sebagai tanah', guide: 'line' },
          { title: 'Level 2 · Kotak Rumah', objective: 'Tebalkan dinding kotak', guide: 'square' },
          { title: 'Level 3 · Atap Segitiga', objective: 'Tebalkan atap segitiga', guide: 'triangle' },
          { title: 'Level 4 · Rumah Lengkap', objective: 'Tebalkan panduan rumah lengkap', guide: 'house' },
          { title: 'Level 5 · Tambah Pohon & Awan', objective: 'Hias rumahmu sekreatif mungkin!', guide: 'free' },
        ]),
        makeDrawItem('dr36_maze', 'Jalur & Fokus', '🧭', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Jalur Lurus', objective: 'Jalan tanpa menyentuh tepi', guide: 'line' },
          { title: 'Level 2 · Jalur Ombak', objective: 'Ikuti alur ombak perlahan', guide: 'wave' },
          { title: 'Level 3 · Jalur Kotak', objective: 'Belok rapi di empat sudut', guide: 'square' },
          { title: 'Level 4 · Maze Mini', objective: 'Cari jalan dari START ke bintang!', guide: 'maze' },
          { title: 'Level 5 · Buat Mazemu', objective: 'Gambar jalur rahasiamu sendiri', guide: 'free' },
        ]),
      ],
    },
    {
      id: 'm36_ws',
      kind: 'worksheet',
      title: 'Worksheet Cetak',
      subtitle: 'Tebalkan angka, titik & gunting geometri',
      emoji: '📄',
      cardBg: 'from-[#0EA5E9] to-[#0284C7]',
      items: [
        makeWorksheetItem('ws36_angka', 'Tebalkan Angka', '🔢', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Angka 1–2', objective: 'Tebalkan angka satu dan dua', type: 'trace_num', rows: ['1   1   1   1   1', '2   2   2   2   2'] },
          { title: 'Level 2 · Angka 3–4', objective: 'Tebalkan angka tiga dan empat', type: 'trace_num', rows: ['3   3   3   3   3', '4   4   4   4   4'] },
          { title: 'Level 3 · Angka 5–6', objective: 'Tebalkan angka lima dan enam', type: 'trace_num', rows: ['5   5   5   5   5', '6   6   6   6   6'] },
          { title: 'Level 4 · Angka 7–8', objective: 'Tebalkan angka tujuh dan delapan', type: 'trace_num', rows: ['7   7   7   7   7', '8   8   8   8   8'] },
          { title: 'Level 5 · Angka 9–10', objective: 'Tebalkan angka sembilan dan sepuluh', type: 'trace_num', rows: ['9   9   9   9   9', '10  10  10  10'] },
        ]),
        makeWorksheetItem('ws36_bentuk', 'Gunting Geometri', '✂️', 'bg-[#FFE4E6]', [
          { title: 'Level 1 · Lingkaran', objective: 'Potong rapi mengikuti tepi lingkaran', type: 'cut_shape', rows: ['Lingkaran besar ○'] },
          { title: 'Level 2 · Segitiga', objective: 'Putar kertas di 3 sudut segitiga', type: 'cut_shape', rows: ['Segitiga △'] },
          { title: 'Level 3 · Persegi', objective: 'Potong 4 sisi sama panjang', type: 'cut_shape', rows: ['Persegi □'] },
          { title: 'Level 4 · Zigzag Tajam', objective: 'Latih ketelitian di belokan zigzag', type: 'cut_zigzag', rows: ['Zigzag gunung /\\/\\/\\'] },
          { title: 'Level 5 · Kombinasi', objective: 'Potong & tempel jadi rumah!', type: 'cut_shape', rows: ['△ Atap + □ Dinding + ▭ Pintu'] },
        ]),
        makeWorksheetItem('ws36_match', 'Pasangkan Konsep', '🧩', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Jumlah & Angka', objective: 'Hubungkan benda ke angkanya', type: 'match', rows: ['🍎🍎 — 2', '⭐⭐⭐⭐ — 4'] },
          { title: 'Level 2 · Lawan Kata', objective: 'Pasangkan kata berlawanan', type: 'match', rows: ['Besar — Kecil', 'Panas — Dingin'] },
          { title: 'Level 3 · Profesi & Alat', objective: 'Kenali tugas profesi sekitar', type: 'match', rows: ['Dokter — Stetoskop', 'Koki — Wajan'] },
          { title: 'Level 4 · Indonesia–Inggris', objective: 'Pasangkan kosakata dua bahasa', type: 'match', rows: ['Merah — Red', 'Biru — Blue'] },
          { title: 'Level 5 · Kebiasaan Baik', objective: 'Pilih waktu yang tepat', type: 'match', rows: ['Gosok gigi — Pagi & Malam', 'Cuci tangan — Sebelum makan'] },
        ]),
      ],
    },
  ],
};

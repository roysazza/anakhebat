import type { DuniaItem, DuniaPhase, LevelContent } from './duniaBelajarTypes';

function make5(
  items: [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]
): [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent] {
  return items;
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
    levels: make5(levels as [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]),
  };
}

function makeWriteItem(
  id: string,
  title: string,
  emoji: string,
  accentBg: string,
  levelSets: { title: string; objective: string; prompt: string; starter: string; minWords: number }[]
): DuniaItem {
  const levels = levelSets.slice(0, 5).map((ls, idx) => ({
    level: (idx + 1) as 1 | 2 | 3 | 4 | 5,
    title: ls.title,
    objective: ls.objective,
    writingPrompt: ls.prompt,
    writingStarter: ls.starter,
    minWords: ls.minWords,
  }));
  return {
    id,
    title,
    emoji,
    accentBg,
    levels: make5(levels as [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]),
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
    levels: make5(levels as [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]),
  };
}

function makeScienceItem(
  id: string,
  title: string,
  emoji: string,
  accentBg: string,
  levelSets: {
    title: string;
    objective: string;
    materials: string[];
    steps: string[];
    q: string;
    options: string[];
    answer: number;
  }[]
): DuniaItem {
  const levels = levelSets.slice(0, 5).map((ls, idx) => ({
    level: (idx + 1) as 1 | 2 | 3 | 4 | 5,
    title: ls.title,
    objective: ls.objective,
    scienceMaterials: ls.materials,
    scienceSteps: ls.steps,
    scienceQuestion: ls.q,
    scienceOptions: ls.options,
    scienceAnswer: ls.answer,
  }));
  return {
    id,
    title,
    emoji,
    accentBg,
    levels: make5(levels as [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]),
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
    levels: make5(levels as [LevelContent, LevelContent, LevelContent, LevelContent, LevelContent]),
  };
}

export const PHASE_6_9: DuniaPhase = {
  id: '6-9',
  ageLabel: '6–9 Tahun',
  tagline: 'Mulai berpikir & belajar mandiri',
  emoji: '📚',
  heroBg: 'from-[#10B981] via-[#059669] to-[#0D9488]',
  cardBg: 'from-[#10B981] to-[#059669]',
  accentText: 'text-[#047857]',
  tipText: 'Belajar 15 menit tiap hari lebih ampuh daripada lama tapi jarang. Yuk konsisten kumpulkan bintang!',
  modules: [
    {
      id: 'm69_kuis',
      kind: 'quiz',
      title: 'Kuis Pengetahuan',
      subtitle: 'Pilih mata pelajaran & naik level satu per satu',
      emoji: '🧠',
      cardBg: 'from-[#0EA5E9] to-[#0284C7]',
      items: [
        makeQuizItem('q69_sains', 'Sains', '🔬', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Bagian Tumbuhan', objective: 'Mengenal akar, batang, dan daun', q: [{ p: 'Bagian tumbuhan yang menyerap air dari tanah adalah...', o: ['Akar', 'Daun', 'Bunga'], a: 0, e: 'Akar menyerap air dan zat hara dari tanah.' }, { p: 'Tumbuhan membuat makanan di bagian...', o: ['Daun', 'Akar', 'Batang'], a: 0, e: 'Proses fotosintesis utama terjadi di daun.' }] },
          { title: 'Level 2 · Wujud Benda', objective: 'Membedakan padat, cair, dan gas', q: [{ p: 'Contoh benda berwujud cair adalah...', o: ['Air minum', 'Batu', 'Udara'], a: 0, e: 'Air selalu mengikuti bentuk wadahnya.' }, { p: 'Uap air dari ketel panas termasuk wujud...', o: ['Gas', 'Padat', 'Cair'], a: 0, e: 'Uap air berwujud gas.' }] },
          { title: 'Level 3 · Hewan & Makanannya', objective: 'Herbivora, karnivora, omnivora', q: [{ p: 'Hewan pemakan tumbuhan disebut...', o: ['Herbivora', 'Karnivora', 'Omnivora'], a: 0, e: 'Contoh herbivora: sapi, kambing, kelinci.' }, { p: 'Singa adalah contoh hewan...', o: ['Karnivora', 'Herbivora', 'Insektivora'], a: 0, e: 'Karnivora memakan daging.' }] },
          { title: 'Level 4 · Panca Indera', objective: 'Fungsi alat indera manusia', q: [{ p: 'Indera yang peka terhadap rasa manis dan asin adalah...', o: ['Lidah', 'Kulit', 'Telinga'], a: 0, e: 'Lidah memiliki kuncup pengecap rasa.' }, { p: 'Kulit membantu kita merasakan...', o: ['Panas & dingin', 'Suara', 'Warna'], a: 0, e: 'Kulit adalah indera peraba.' }] },
          { title: 'Level 5 · Tata Surya Awal', objective: 'Mengenal matahari dan bumi', q: [{ p: 'Pusat tata surya kita adalah...', o: ['Matahari', 'Bulan', 'Mars'], a: 0, e: 'Semua planet mengelilingi Matahari.' }, { p: 'Bumi membutuhkan berapa lama untuk 1 kali berputar pada porosnya?', o: ['24 jam', '7 hari', '30 hari'], a: 0, e: 'Rotasi bumi 24 jam menimbulkan siang dan malam.' }] },
        ]),
        makeQuizItem('q69_geo', 'Geografi', '🌍', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Arah Mata Angin', objective: 'Mengenal 4 arah utama', q: [{ p: 'Lawan arah Utara adalah...', o: ['Selatan', 'Timur', 'Barat'], a: 0, e: 'Utara berseberangan dengan Selatan.' }, { p: 'Matahari terbenam di arah...', o: ['Barat', 'Timur', 'Utara'], a: 0, e: 'Terbit di Timur, terbenam di Barat.' }] },
          { title: 'Level 2 · Bentang Alam', objective: 'Gunung, sungai, dan laut', q: [{ p: 'Dataran tinggi yang menjulang disebut...', o: ['Gunung', 'Pantai', 'Danau'], a: 0, e: 'Gunung memiliki udara lebih sejuk.' }, { p: 'Pertemuan antara daratan dan laut adalah...', o: ['Pantai', 'Hutan', 'Gurun'], a: 0, e: 'Pantai terletak di tepi laut.' }] },
          { title: 'Level 3 · Pulau di Indonesia', objective: 'Mengenal pulau besar Nusantara', q: [{ p: 'Ibu kota negara Indonesia terletak di pulau...', o: ['Jawa', 'Bali', 'Papua'], a: 0, e: 'Jakarta berada di Pulau Jawa.' }, { p: 'Pulau terkenal dengan sebutan Pulau Dewata adalah...', o: ['Bali', 'Sulawesi', 'Sumatra'], a: 0, e: 'Bali dikenal sebagai Pulau Dewata.' }] },
          { title: 'Level 4 · Peta & Simbol', objective: 'Membaca warna dasar peta', q: [{ p: 'Warna biru pada peta umumnya menunjukkan...', o: ['Perairan/Laut', 'Pegunungan', 'Hutan'], a: 0, e: 'Biru melambangkan air, sungai, dan laut.' }, { p: 'Warna hijau pada peta biasanya berarti...', o: ['Dataran rendah', 'Laut dalam', 'Gurun'], a: 0, e: 'Hijau menunjukkan daratan rendah.' }] },
          { title: 'Level 5 · Cuaca & Musim', objective: 'Musim di Indonesia', q: [{ p: 'Indonesia memiliki dua musim utama, yaitu kemarau dan...', o: ['Hujan', 'Salju', 'Gugur'], a: 0, e: 'Karena beriklim tropis, kita punya hujan dan kemarau.' }, { p: 'Alat untuk mengukur arah angin adalah...', o: ['Penunjuk angin', 'Termometer', 'Penggaris'], a: 0, e: 'Termometer untuk suhu, penunjuk angin untuk arah.' }] },
        ]),
        makeQuizItem('q69_bahasa', 'Bahasa', '📝', 'bg-[#EDE9FE]', [
          { title: 'Level 1 · Sinonim', objective: 'Persamaan arti kata', q: [{ p: 'Persamaan kata "gembira" adalah...', o: ['Senang', 'Sedih', 'Takut'], a: 0, e: 'Gembira dan senang memiliki arti sama.' }, { p: 'Persamaan kata "pintar" adalah...', o: ['Cerdas', 'Malas', 'Lambat'], a: 0, e: 'Cerdas bersinonim dengan pintar.' }] },
          { title: 'Level 2 · Antonim', objective: 'Lawan kata sehari-hari', q: [{ p: 'Lawan kata "tinggi" adalah...', o: ['Rendah', 'Jauh', 'Besar'], a: 0, e: 'Tinggi >< Rendah.' }, { p: 'Lawan kata "rajin" adalah...', o: ['Malas', 'Cepat', 'Kuat'], a: 0, e: 'Rajin >< Malas.' }] },
          { title: 'Level 3 · Tanda Baca', objective: 'Titik, koma, dan tanda tanya', q: [{ p: 'Kalimat tanya diakhiri dengan tanda...', o: ['? (tanya)', '. (titik)', ', (koma)'], a: 0, e: 'Tanda tanya digunakan untuk bertanya.' }, { p: 'Huruf pertama di awal kalimat harus ditulis dengan huruf...', o: ['Kapital (besar)', 'Kecil', 'Miring'], a: 0, e: 'Awal kalimat selalu huruf kapital.' }] },
          { title: 'Level 4 · Kalimat Efektif', objective: 'Susunan Subjek–Predikat–Objek', q: [{ p: 'Dalam kalimat "Rina membaca buku", kata "membaca" adalah...', o: ['Predikat (kegiatan)', 'Objek', 'Tempat'], a: 0, e: 'Membaca menyatakan aktivitas/predikat.' }, { p: 'Kata yang tepat untuk melengkapi: "Ayah ... kopi."', o: ['minum', 'tidur', 'berlari'], a: 0, e: 'Kopi cocok dipasangkan dengan minum.' }] },
          { title: 'Level 5 · Kata Depan', objective: 'Penggunaan di, ke, dari', q: [{ p: 'Penulisan tempat yang benar adalah...', o: ['di rumah', 'dirumah', 'd rumah'], a: 0, e: '"di" penunjuk tempat ditulis terpisah.' }, { p: 'Adi pergi ... sekolah pukul 06.30.', o: ['ke', 'di', 'pada'], a: 0, e: 'Menuju tempat memakai kata "ke".' }] },
        ]),
        makeQuizItem('q69_membaca', 'Membaca', '📖', 'bg-[#FFE4E6]', [
          { title: 'Level 1 · Ide Pokok Mini', objective: 'Memahami inti 2 kalimat', q: [{ p: '"Siti rajin menyiram bunga setiap sore. Bunga di halamannya mekar indah." Mengapa bunga mekar?', o: ['Rajin disiram Siti', 'Dibiarkan kering', 'Disimpan di kamar'], a: 0, e: 'Teks menjelaskan Siti rajin menyiram bunga.' }, { p: 'Kapan Siti menyiram bunga?', o: ['Sore', 'Tengah malam', 'Siang terik'], a: 0, e: 'Tercantum jelas: setiap sore.' }] },
          { title: 'Level 2 · Tokoh Cerita', objective: 'Menemukan tokoh & sifatnya', q: [{ p: '"Raka membantu nenek membawa keranjang berat." Sifat Raka adalah...', o: ['Suka menolong', 'Pemarah', 'Sombong'], a: 0, e: 'Membantu orang lain tanda suka menolong.' }, { p: 'Siapa yang dibantu Raka?', o: ['Nenek', 'Adik', 'Guru'], a: 0, e: 'Tokoh yang dibantu adalah nenek.' }] },
          { title: 'Level 3 · Sebab & Akibat', objective: 'Menghubungkan kejadian', q: [{ p: '"Karena hujan turun deras, lapangan menjadi basah." Akibat dari hujan adalah...', o: ['Lapangan basah', 'Langit cerah', 'Jalan kering'], a: 0, e: 'Hujan deras menyebabkan lapangan basah.' }, { p: 'Saat lupa sarapan, biasanya perut terasa...', o: ['Lapar', 'Kenyang', 'Mengantuk saja'], a: 0, e: 'Tidak sarapan membuat tubuh lapar.' }] },
          { title: 'Level 4 · Pesan Cerita', objective: 'Menangkap amanat', q: [{ p: '"Walau kalah lari, Bima tetap memberi selamat kepada temannya." Pesan baiknya adalah...', o: ['Bersikap sportif', 'Jangan berteman', 'Menyerah selamanya'], a: 0, e: 'Menghargai pemenang adalah sikap sportif.' }, { p: 'Apa yang sebaiknya dilakukan jika berbuat salah?', o: ['Meminta maaf', 'Berbohong', 'Menyalahkan teman'], a: 0, e: 'Meminta maaf adalah sikap berani.' }] },
          { title: 'Level 5 · Fakta vs Pendapat', objective: 'Membedakan fakta nyata', q: [{ p: 'Mana kalimat fakta?', o: ['Air mendidih terasa panas', 'Bakso adalah makanan terenak', 'Warna biru paling bagus'], a: 0, e: 'Fakta dapat dibuktikan semua orang.' }, { p: 'Kalimat "Kucing itu sangat lucu" termasuk...', o: ['Pendapat', 'Fakta ilmiah', 'Angka'], a: 0, e: 'Lucu atau tidak berbeda menurut tiap orang.' }] },
        ]),
        makeQuizItem('q69_sejarah', 'Sejarah', '🏛️', 'bg-[#FEF3C7]', [
          { title: 'Level 1 · Lambang Negara', objective: 'Mengenal Garuda Pancasila', q: [{ p: 'Lambang negara Indonesia adalah...', o: ['Garuda Pancasila', 'Harimau Sumatra', 'Komodo'], a: 0, e: 'Burung Garuda Pancasila adalah lambang negara.' }, { p: 'Semboyan bangsa Indonesia adalah...', o: ['Bhinneka Tunggal Ika', 'Merdeka atau Mati', 'Bersama Kita Bisa'], a: 0, e: 'Artinya: berbeda-beda tetapi tetap satu.' }] },
          { title: 'Level 2 · Hari Kemerdekaan', objective: 'Tanggal penting Indonesia', q: [{ p: 'Indonesia merdeka pada tanggal...', o: ['17 Agustus 1945', '2 Mei 1945', '28 Oktober 1928'], a: 0, e: 'Proklamasi dibacakan 17 Agustus 1945.' }, { p: 'Warna bendera negara kita adalah...', o: ['Merah Putih', 'Merah Biru', 'Putih Hijau'], a: 0, e: 'Merah berarti berani, Putih berarti suci.' }] },
          { title: 'Level 3 · Pahlawan Pendidikan', objective: 'Tokoh teladan bangsa', q: [{ p: 'Bapak Pendidikan Nasional Indonesia adalah...', o: ['Ki Hadjar Dewantara', 'Diponegoro', 'Pattimura'], a: 0, e: 'Lahirnya 2 Mei diperingati sebagai Hardiknas.' }, { p: 'Tokoh pejuang pendidikan perempuan dari Jepara adalah...', o: ['R.A. Kartini', 'Cut Nyak Dien', 'Dewi Sartika'], a: 0, e: '21 April diperingati sebagai Hari Kartini.' }] },
          { title: 'Level 4 · Sumpah Pemuda', objective: 'Persatuan bangsa', q: [{ p: 'Hari Sumpah Pemuda diperingati setiap...', o: ['28 Oktober', '10 November', '1 Juni'], a: 0, e: 'Sumpah Pemuda diikrarkan 28 Oktober 1928.' }, { p: 'Lagu kebangsaan Indonesia adalah...', o: ['Indonesia Raya', 'Garuda Pancasila', 'Bagimu Negeri'], a: 0, e: 'Diciptakan oleh W.R. Supratman.' }] },
          { title: 'Level 5 · Peninggalan Budaya', objective: 'Warisan bersejarah Nusantara', q: [{ p: 'Candi Borobudur terletak di provinsi...', o: ['Jawa Tengah', 'Jawa Timur', 'Bali'], a: 0, e: 'Borobudur berada di Magelang, Jawa Tengah.' }, { p: 'Alat musik bambu khas Jawa Barat yang mendunia adalah...', o: ['Angklung', 'Sasando', 'Tifa'], a: 0, e: 'Angklung diakui UNESCO sebagai warisan budaya.' }] },
        ]),
        makeQuizItem('q69_waktu', 'Waktu & Jam', '⏰', 'bg-[#DBEAFE]', [
          { title: 'Level 1 · Menit & Jam', objective: 'Hubungan dasar satuan waktu', q: [{ p: '1 jam sama dengan berapa menit?', o: ['60 menit', '30 menit', '100 menit'], a: 0, e: '1 jam = 60 menit.' }, { p: 'Setengah jam sama dengan...', o: ['30 menit', '15 menit', '45 menit'], a: 0, e: 'Setengah dari 60 menit adalah 30.' }] },
          { title: 'Level 2 · Membaca Setengah Jam', objective: 'Jarum panjang di angka 6', q: [{ p: 'Jarum panjang di 6, jarum pendek di antara 2 dan 3 berarti...', o: ['02.30', '03.30', '02.06'], a: 0, e: 'Pukul setengah tiga (02.30).' }, { p: 'Jarum panjang di 3 berarti lebih berapa menit?', o: ['15 menit', '3 menit', '30 menit'], a: 0, e: 'Tiap angka bernilai 5 menit: 3×5 = 15.' }] },
          { title: 'Level 3 · Hari & Bulan', objective: 'Kalender tahunan', q: [{ p: '1 minggu terdiri dari berapa hari?', o: ['7 hari', '5 hari', '10 hari'], a: 0, e: 'Senin sampai Minggu = 7 hari.' }, { p: '1 tahun terdiri dari berapa bulan?', o: ['12 bulan', '10 bulan', '24 bulan'], a: 0, e: 'Januari sampai Desember = 12 bulan.' }] },
          { title: 'Level 4 · Lama Kegiatan', objective: 'Menghitung durasi sederhana', q: [{ p: 'Belajar mulai pukul 15.00 selesai 16.00. Berapa lama?', o: ['1 jam', '2 jam', '30 menit'], a: 0, e: '16.00 − 15.00 = 1 jam.' }, { p: 'Bermain mulai 09.00 selama 30 menit, selesai pukul...', o: ['09.30', '10.00', '09.15'], a: 0, e: '09.00 + 30 menit = 09.30.' }] },
          { title: 'Level 5 · Tantangan Waktu', objective: 'Penalaran waktu nyata', q: [{ p: 'Sekarang hari Selasa. 3 hari lagi hari...', o: ['Jumat', 'Kamis', 'Sabtu'], a: 0, e: 'Rabu (1), Kamis (2), Jumat (3)!' }, { p: 'Bulan setelah Agustus adalah...', o: ['September', 'Juli', 'Oktober'], a: 0, e: 'Urutan: Agustus, September, Oktober.' }] },
        ]),
        makeQuizItem('q69_uang', 'Uang & Belanja', '💰', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Nilai Pecahan', objective: 'Membandingkan nominal rupiah', q: [{ p: 'Mana yang nilainya lebih besar?', o: ['Rp5.000', 'Rp2.000', 'Rp1.000'], a: 0, e: 'Rp5.000 paling besar di antara pilihan.' }, { p: 'Dua lembar Rp1.000 sama dengan...', o: ['Rp2.000', 'Rp5.000', 'Rp1.500'], a: 0, e: '1.000 + 1.000 = 2.000.' }] },
          { title: 'Level 2 · Total Belanja', objective: 'Menjumlahkan harga barang', q: [{ p: 'Buku Rp3.000 + pensil Rp2.000 = ...', o: ['Rp5.000', 'Rp4.000', 'Rp6.000'], a: 0, e: '3.000 + 2.000 = Rp5.000.' }, { p: 'Roti Rp4.000 + susu Rp5.000 = ...', o: ['Rp9.000', 'Rp8.000', 'Rp10.000'], a: 0, e: '4.000 + 5.000 = Rp9.000.' }] },
          { title: 'Level 3 · Kembalian', objective: 'Menghitung sisa uang', q: [{ p: 'Bayar Rp10.000 untuk harga Rp7.000. Kembalian?', o: ['Rp3.000', 'Rp2.000', 'Rp4.000'], a: 0, e: '10.000 − 7.000 = Rp3.000.' }, { p: 'Bayar Rp5.000 untuk harga Rp3.500. Kembalian?', o: ['Rp1.500', 'Rp2.500', 'Rp500'], a: 0, e: '5.000 − 3.500 = Rp1.500.' }] },
          { title: 'Level 4 · Menabung', objective: 'Kebiasaan hemat', q: [{ p: 'Menabung Rp2.000 setiap hari selama 5 hari terkumpul...', o: ['Rp10.000', 'Rp8.000', 'Rp12.000'], a: 0, e: '5 × 2.000 = Rp10.000.' }, { p: 'Uang saku Rp5.000, dipakai Rp3.000. Yang bisa ditabung...', o: ['Rp2.000', 'Rp3.000', 'Rp1.000'], a: 0, e: '5.000 − 3.000 = Rp2.000.' }] },
          { title: 'Level 5 · Kebutuhan vs Keinginan', objective: 'Bijak memilih barang', q: [{ p: 'Mana yang termasuk kebutuhan utama?', o: ['Buku tulis & pensil sekolah', 'Stiker langka', 'Mainan terbaru'], a: 0, e: 'Alat belajar adalah kebutuhan penting.' }, { p: 'Agar uang cukup, sebaiknya kita...', o: ['Mencatat & menabung', 'Langsung habiskan', 'Tidak peduli harga'], a: 0, e: 'Menabung membantu mencapai tujuan besar.' }] },
        ]),
      ],
    },
    {
      id: 'm69_menulis',
      kind: 'menulis',
      title: 'Latihan Menulis',
      subtitle: 'Menulis kalimat & cerita singkat langsung di layar',
      emoji: '✍️',
      cardBg: 'from-[#F43F5E] to-[#E11D48]',
      items: [
        makeWriteItem('wr69_kalimat', 'Kalimat Rapi', '✍️', 'bg-[#FFE4E6]', [
          { title: 'Level 1 · Perkenalan Diri', objective: 'Tulis 2 kalimat tentang dirimu', prompt: 'Tuliskan nama panggilan, usia, dan satu hal yang paling kamu sukai!', starter: 'Halo, namaku ... Aku suka ...', minWords: 6 },
          { title: 'Level 2 · Keluarga Tercinta', objective: 'Ceritakan satu kebiasaan bersama keluarga', prompt: 'Apa kegiatan seru yang biasa kamu lakukan bersama Ayah dan Bunda?', starter: 'Di rumah, aku senang ...', minWords: 8 },
          { title: 'Level 3 · Makanan Favorit', objective: 'Gunakan kata sifat yang jelas', prompt: 'Ceritakan makanan kesukaanmu dan bagaimana rasanya.', starter: 'Makanan favoritku adalah ... rasanya ...', minWords: 8 },
          { title: 'Level 4 · Hewan Kesayangan', objective: 'Deskripsikan ciri hewan', prompt: 'Kalau punya hewan peliharaan impian, hewan apa dan mengapa?', starter: 'Aku ingin merawat ... karena ...', minWords: 10 },
          { title: 'Level 5 · Cita-Citaku', objective: 'Tulis alasan yang menginspirasi', prompt: 'Kalau sudah besar nanti, kamu ingin menjadi apa dan menolong siapa?', starter: 'Suatu hari aku ingin menjadi ...', minWords: 12 },
        ]),
        makeWriteItem('wr69_cerita', 'Cerita Pendek', '📘', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Pagi yang Cerah', objective: 'Tulis awal cerita 3 kalimat', prompt: 'Ceritakan apa yang terjadi saat kamu bangun pagi hari libur.', starter: 'Pagi itu matahari bersinar ...', minWords: 10 },
          { title: 'Level 2 · Petualangan di Taman', objective: 'Tambahkan tokoh dan kejadian', prompt: 'Buat cerita pendek tentang anak yang menemukan kupu-kupu di taman.', starter: 'Suatu sore di taman ...', minWords: 12 },
          { title: 'Level 3 · Hari Hujan', objective: 'Gunakan urutan waktu', prompt: 'Tulis kegiatan seru apa yang bisa dilakukan saat hujan turun.', starter: 'Saat hujan mulai turun ...', minWords: 12 },
          { title: 'Level 4 · Sahabat Baru', objective: 'Tunjukkan sikap baik', prompt: 'Ceritakan bagaimana caramu menyambut teman baru.', starter: 'Hari ini ada teman baru ...', minWords: 14 },
          { title: 'Level 5 · Akhir Bahagia', objective: 'Tulis cerita utuh awal–tengah–akhir', prompt: 'Buat cerita mini tentang kucing lucu yang mencari jalan pulang.', starter: 'Seekor kucing kecil berjalan ...', minWords: 16 },
        ]),
        makeWriteItem('wr69_pesan', 'Surat & Terima Kasih', '💌', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Untuk Bunda', objective: 'Tulis ucapan terima kasih hangat', prompt: 'Ucapkan terima kasih untuk satu hal baik dari Bunda hari ini.', starter: 'Terima kasih Bunda sudah ...', minWords: 8 },
          { title: 'Level 2 · Untuk Ayah', objective: 'Apresiasi kebaikan Ayah', prompt: 'Tulis pesan singkat yang bikin Ayah tersenyum sepulang kerja.', starter: 'Ayah, aku senang karena ...', minWords: 8 },
          { title: 'Level 3 · Kartu Maaf', objective: 'Belajar meminta maaf dengan tulus', prompt: 'Tulis contoh pesan maaf singkat saat tidak sengaja membuat teman sedih.', starter: 'Maaf ya tadi aku ...', minWords: 10 },
          { title: 'Level 4 · Untuk Sahabat', objective: 'Ungkapkan rasa menghargai', prompt: 'Tulis surat kecil untuk sahabat yang sering bermain bersamamu.', starter: 'Hai temanku, terima kasih karena ...', minWords: 10 },
          { title: 'Level 5 · Untuk Diriku Sendiri', objective: 'Semangat positif harian', prompt: 'Tulis pesan penyemangat untuk dirimu sendiri minggu ini!', starter: 'Aku bangga karena minggu ini aku ...', minWords: 12 },
        ]),
      ],
    },
    {
      id: 'm69_gambar',
      kind: 'menggambar',
      title: 'Menggambar Kreatif',
      subtitle: 'Simetri, pola, maze & ilustrasi bebas',
      emoji: '🎨',
      cardBg: 'from-[#EC4899] to-[#DB2777]',
      items: [
        makeDrawItem('dr69_simetri', 'Simetri & Pola', '🦋', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Garis Simetri', objective: 'Gambar sisi kanan cermin dari kiri', guide: 'symmetry' },
          { title: 'Level 2 · Segitiga Rapi', objective: 'Ulangi pola segitiga sejajar', guide: 'triangle' },
          { title: 'Level 3 · Kotak Berpola', objective: 'Buat kotak dengan warna bergantian', guide: 'square' },
          { title: 'Level 4 · Rumah Simetris', objective: 'Lengkapi rumah dengan jendela kiri-kanan', guide: 'house' },
          { title: 'Level 5 · Mandala Mini', objective: 'Buat pola lingkaran warna-warni bebas', guide: 'circle' },
        ]),
        makeDrawItem('dr69_peta', 'Peta & Maze', '🗺️', 'bg-[#DBEAFE]', [
          { title: 'Level 1 · Jalur Arah', objective: 'Tarik rute dari kiri ke kanan', guide: 'line' },
          { title: 'Level 2 · Maze Taman', objective: 'Temukan jalur menuju bintang', guide: 'maze' },
          { title: 'Level 3 · Ombak Sungai', objective: 'Gambar aliran sungai menuju laut', guide: 'wave' },
          { title: 'Level 4 · Denah Kamar', objective: 'Gambar posisi kasur, meja & pintu', guide: 'square' },
          { title: 'Level 5 · Peta Harta Karun', objective: 'Buat peta petualanganmu sendiri!', guide: 'free' },
        ]),
        makeDrawItem('dr69_poster', 'Poster Mini', '🌿', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Bumi Bersih', objective: 'Gambar lingkaran bumi & daun hijau', guide: 'circle' },
          { title: 'Level 2 · Rumah Nyaman', objective: 'Gambar rumah rapi & pohon rindang', guide: 'house' },
          { title: 'Level 3 · Huruf Inisial', objective: 'Hias huruf A besar dengan corak', guide: 'letter_a' },
          { title: 'Level 4 · Bintang Prestasi', objective: 'Gambar piala atau bintang untuk dirimu', guide: 'free' },
          { title: 'Level 5 · Karya Bebas', objective: 'Buat poster kebaikan versi kamu!', guide: 'free' },
        ]),
      ],
    },
    {
      id: 'm69_ilmuwan',
      kind: 'ilmuwan',
      title: 'Ilmuwan Cilik',
      subtitle: 'Percobaan seru aman di rumah + jurnal pengamatan',
      emoji: '🔬',
      cardBg: 'from-[#14B8A6] to-[#0D9488]',
      items: [
        makeScienceItem('sc69_air', 'Air & Benda', '💧', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Terapung vs Tenggelam', objective: 'Menguji benda rumah di air', materials: ['Baskom berisi air', 'Sendok logam', 'Daun / tutup botol plastik'], steps: ['Isi baskom setengah dengan air.', 'Masukkan tutup botol lalu amati.', 'Masukkan sendok logam lalu bandingkan.'], q: 'Mengapa tutup botol plastik mengapung?', options: ['Lebih ringan dari air', 'Warnanya cerah', 'Bentuknya selalu bulat'], answer: 0 },
          { title: 'Level 2 · Larut atau Tidak', objective: 'Menguji garam vs pasir/beras', materials: ['2 gelas air', '1 sdt garam/gula', '1 sdt beras'], steps: ['Masukkan gula/garam ke gelas 1, aduk.', 'Masukkan beras ke gelas 2, aduk.', 'Amati kejernihan kedua gelas.'], q: 'Zat yang larut sempurna di air adalah...', options: ['Gula / garam', 'Beras', 'Kelereng'], answer: 0 },
          { title: 'Level 3 · Pelangi di Gelas', objective: 'Membias cahaya sederhana', materials: ['Gelas bening berisi air', 'Kertas putih', 'Senter atau cahaya matahari'], steps: ['Letakkan gelas dekat cahaya.', 'Taro kertas putih di belakang gelas.', 'Amati garis warna yang muncul.'], q: 'Cahaya putih ternyata terdiri dari...', options: ['Banyak warna seperti pelangi', 'Hanya warna hitam', 'Tidak punya warna'], answer: 0 },
          { title: 'Level 4 · Tisu Berjalan', objective: 'Mengenal kapilaritas air', materials: ['2 gelas (1 isi air berwarna)', '1 lembar tisu dapur'], steps: ['Lipat tisu memanjang.', 'Celupkan satu ujung ke air warna, satu ke gelas kosong.', 'Tunggu 10 menit dan amati.'], q: 'Air merambat naik melalui serat tisu karena...', options: ['Gaya kapilaritas', 'Tiupan angin', 'Listrik'], answer: 0 },
          { title: 'Level 5 · Es Mencair', objective: 'Mengamati perubahan wujud', materials: ['2 es batu', '1 piring di tempat teduh', '1 piring di dekat sinar matahari'], steps: ['Letakkan es batu bersamaan.', 'Amati tiap 5 menit.', 'Catat piring mana yang lebih cepat mencair.'], q: 'Suhu hangat membuat es batu berubah dari padat menjadi...', options: ['Cair', 'Gas seketika', 'Logam'], answer: 0 },
        ]),
        makeScienceItem('sc69_tumbuh', 'Tumbuhan & Alam', '🌱', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Kecambah Kacang', objective: 'Menanam biji tanpa tanah', materials: ['Kapas basah', 'Gelas bening', '3 butir kacang hijau'], steps: ['Letakkan kapas basah di dasar gelas.', 'Taruh biji kacang di atas kapas.', 'Jaga kelembapan setiap hari selama 3 hari.'], q: 'Bagian pertama yang keluar dari biji kacang adalah...', options: ['Akar kecil', 'Bunga', 'Buah'], answer: 0 },
          { title: 'Level 2 · Arah Cahaya', objective: 'Melihat batang mencari sinar', materials: ['Tanaman pot kecil', 'Jendela bercahaya'], steps: ['Letakkan pot di dekat jendela.', 'Amati arah daun setelah 3 hari.', 'Putar pot dan lihat perubahannya.'], q: 'Tumbuhan tumbuh condong ke arah cahaya untuk...', options: ['Membuat makanan (fotosintesis)', 'Bersembunyi', 'Tidur'], answer: 0 },
          { title: 'Level 3 · Bentuk Daun', objective: 'Mengamati tulang daun sekitar', materials: ['2 lembar daun berbeda', 'Kertas & krayon'], steps: ['Letakkan daun di bawah kertas.', 'Arsir pelan dengan krayon.', 'Bandingkan pola garis kedua daun.'], q: 'Garis halus pada daun disebut...', options: ['Tulang daun', 'Akar daun', 'Batang bunga'], answer: 0 },
          { title: 'Level 4 · Bayangan Matahari', objective: 'Mengukur perubahan bayangan', materials: ['Botol mainan', 'Tempat terang halaman', 'Kapuri/penanda'], steps: ['Taruh botol di bawah matahari pagi.', 'Tandai panjang bayangannya.', 'Cek kembali saat siang hari.'], q: 'Bayangan paling pendek biasanya muncul saat...', options: ['Tengah hari', 'Sore menjelang malam', 'Subuh'], answer: 0 },
          { title: 'Level 5 · Mini Kompos', objective: 'Memahami sampah organik', materials: ['Daun kering', 'Kulit buah kecil', 'Wadah tanah'], steps: ['Campur daun kering dengan sedikit tanah.', 'Amati warna dan bau tiap beberapa hari.', 'Diskusikan manfaat bagi tanaman.'], q: 'Daun kering yang membusuk alami menjadi...', options: ['Pupuk/kompos', 'Plastik', 'Batu'], answer: 0 },
        ]),
        makeScienceItem('sc69_magnet', 'Magnet & Gerak', '🧲', 'bg-[#EDE9FE]', [
          { title: 'Level 1 · Tarik atau Tidak', objective: 'Menguji bahan logam dan non-logam', materials: ['Magnet kecil', 'Klip kertas logam', 'Karet penghapus'], steps: ['Dekatkan magnet ke klip kertas.', 'Dekatkan magnet ke penghapus.', 'Catat benda mana yang menempel.'], q: 'Benda yang dapat ditarik magnet adalah...', options: ['Besi/logam', 'Karet', 'Kertas'], answer: 0 },
          { title: 'Level 2 · Menembus Kertas', objective: 'Gaya magnet melalui tipisnya kertas', materials: ['Magnet', 'Selembar kertas', 'Klip kertas'], steps: ['Taruh klip di atas kertas.', 'Gerakkan magnet dari bawah kertas.', 'Lihat klip ikut bergerak!'], q: 'Gaya magnet tetap bekerja menembus...', options: ['Kertas tipis', 'Tidak bisa menembus apa pun', 'Hanya udara kosong'], answer: 0 },
          { title: 'Level 3 · Bidang Miring', objective: 'Menguji kecepatan benda menggelinding', materials: ['Papan/buku miring', 'Bola mainan', 'Kotak kecil'], steps: ['Letakkan bola di atas papan miring.', 'Letakkan kotak di sisi sebelah.', 'Amati mana yang lebih cepat sampai bawah.'], q: 'Benda bulat lebih mudah bergerak di papan miring karena...', options: ['Menggelinding', 'Mengambang', 'Berubah warna'], answer: 0 },
          { title: 'Level 4 · Listrik Statis Balon', objective: 'Membuat gaya tarik ringan', materials: ['Balon', 'Potongan kertas kecil', 'Kain wol/rambut kering'], steps: ['Gosok balon pelan dengan kain kering.', 'Dekatkan ke potongan kertas kecil.', 'Amati kertas menempel sesaat!'], q: 'Kertas kecil menempel ke balon karena...', options: ['Listrik statis ringan', 'Lem', 'Magnet besi'], answer: 0 },
          { title: 'Level 5 · Balap Udara Sedotan', objective: 'Mengenal dorongan angin', materials: ['Bola kapas/tisu ringan', 'Sedotan'], steps: ['Buat garis start & finish.', 'Tiup bola kapas lewat sedotan.', 'Amati seberapa kuat tiupan mempengaruhi jarak.'], q: 'Semakin kuat angin ditiupkan, benda ringan bergerak semakin...', options: ['Jauh & cepat', 'Diam', 'Berat'], answer: 0 },
        ]),
      ],
    },
  ],
};

export const PHASE_9_12: DuniaPhase = {
  id: '9-12',
  ageLabel: '9–12 Tahun',
  tagline: 'Penalaran & belajar tingkat lanjut',
  emoji: '🎓',
  heroBg: 'from-[#7C3AED] via-[#6D28D9] to-[#4F46E5]',
  cardBg: 'from-[#8B5CF6] to-[#6366F1]',
  accentText: 'text-[#6D28D9]',
  tipText: 'Coba kerjakan 1 kuis + 1 catatan refleksi setiap hari. Melatih cara berpikir bertahap jauh lebih hebat dari sekadar hafal!',
  modules: [
    {
      id: 'm912_kuis',
      kind: 'quiz',
      title: 'Kuis Lanjutan',
      subtitle: 'Pecahan, desimal, soal cerita, logika & sains',
      emoji: '🏆',
      cardBg: 'from-[#7C3AED] to-[#4F46E5]',
      items: [
        makeQuizItem('q912_pecahan', 'Pecahan & Desimal', '🍕', 'bg-[#EDE9FE]', [
          { title: 'Level 1 · Konsep Pecahan', objective: 'Mengenal bagian dari keseluruhan', q: [{ p: 'Sebuah pizza dipotong 4 bagian sama, dimakan 1. Sisanya adalah...', o: ['3/4', '1/4', '1/2'], a: 0, e: '4/4 − 1/4 = 3/4!' }, { p: 'Pecahan senilai dengan 1/2 adalah...', o: ['2/4', '1/3', '3/4'], a: 0, e: '2 dibagi 4 disederhanakan menjadi 1/2.' }] },
          { title: 'Level 2 · Tambah Pecahan Sama', objective: 'Penjumlahan penyebut sama', q: [{ p: '2/7 + 3/7 = ...', o: ['5/7', '5/14', '6/7'], a: 0, e: 'Penyebut tetap 7, pembilang dijumlah: 2+3=5.' }, { p: '5/8 − 2/8 = ...', o: ['3/8', '3/16', '7/8'], a: 0, e: '5 − 2 = 3, sehingga 3/8.' }] },
          { title: 'Level 3 · Pecahan ke Desimal', objective: 'Mengubah pecahan persepuluh', q: [{ p: 'Bentuk desimal dari 1/2 adalah...', o: ['0,5', '0,2', '0,25'], a: 0, e: '1 ÷ 2 = 0,5.' }, { p: 'Bentuk desimal dari 3/10 adalah...', o: ['0,3', '3,0', '0,03'], a: 0, e: 'Per sepuluh = 1 angka di belakang koma.' }] },
          { title: 'Level 4 · Persen Dasar', objective: 'Menghitung persen sederhana', q: [{ p: '50% sama dengan pecahan...', o: ['1/2', '1/4', '1/5'], a: 0, e: '50/100 = 1/2.' }, { p: '25% dari 40 adalah...', o: ['10', '20', '15'], a: 0, e: '1/4 × 40 = 10.' }] },
          { title: 'Level 5 · Operasi Desimal', objective: 'Menjumlah & mengurangi desimal', q: [{ p: '1,4 + 2,3 = ...', o: ['3,7', '3,6', '4,7'], a: 0, e: 'Sejajarkan koma: 1,4 + 2,3 = 3,7.' }, { p: '5,0 − 1,8 = ...', o: ['3,2', '4,2', '3,8'], a: 0, e: '5,0 − 1,8 = 3,2.' }] },
        ]),
        makeQuizItem('q912_cerita', 'Soal Cerita', '📊', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Perkalian Harian', objective: 'Menghitung jumlah kelompok', q: [{ p: 'Ada 6 kotak, tiap kotak berisi 8 pensil. Jumlah seluruh pensil?', o: ['48', '42', '54'], a: 0, e: '6 × 8 = 48 pensil.' }, { p: 'Satu minggu 7 hari. 4 minggu berapa hari?', o: ['28', '21', '35'], a: 0, e: '4 × 7 = 28 hari.' }] },
          { title: 'Level 2 · Pembagian Adil', objective: 'Membagi rata tanpa sisa', q: [{ p: '36 kelereng dibagi rata ke 4 anak. Tiap anak dapat...', o: ['9', '8', '10'], a: 0, e: '36 ÷ 4 = 9 kelereng.' }, { p: '45 kue dimasukkan ke 5 kotak sama banyak. Tiap kotak berisi...', o: ['9', '8', '7'], a: 0, e: '45 ÷ 5 = 9 kue.' }] },
          { title: 'Level 3 · Keliling & Luas', objective: 'Bangun datar sederhana', q: [{ p: 'Persegi dengan sisi 6 cm memiliki keliling...', o: ['24 cm', '36 cm', '12 cm'], a: 0, e: 'Keliling persegi = 4 × sisi = 24 cm.' }, { p: 'Persegi panjang 8 cm × 5 cm memiliki luas...', o: ['40 cm²', '26 cm²', '13 cm²'], a: 0, e: 'Luas = p × l = 8 × 5 = 40 cm².' }] },
          { title: 'Level 4 · Diskon Mini', objective: 'Matematika belanja', q: [{ p: 'Harga buku Rp20.000 diskon 10%. Potongan harganya adalah...', o: ['Rp2.000', 'Rp4.000', 'Rp1.000'], a: 0, e: '10% × 20.000 = Rp2.000.' }, { p: 'Jarak 60 km ditempuh dalam 2 jam. Kecepatan rata-rata?', o: ['30 km/jam', '120 km/jam', '40 km/jam'], a: 0, e: 'v = s ÷ t = 60 ÷ 2 = 30 km/jam.' }] },
          { title: 'Level 5 · Penalaran Dua Langkah', objective: 'Menyelesaikan 2 operasi berurutan', q: [{ p: 'Budi punya Rp50.000, beli 2 buku @Rp15.000. Sisa uang?', o: ['Rp20.000', 'Rp35.000', 'Rp15.000'], a: 0, e: '2×15.000 = 30.000; 50.000 − 30.000 = 20.000.' }, { p: 'Rata-rata dari angka 6, 8, dan 10 adalah...', o: ['8', '7', '9'], a: 0, e: '(6+8+10) ÷ 3 = 24 ÷ 3 = 8.' }] },
        ]),
        makeQuizItem('q912_sains', 'Sains & Antariksa', '🚀', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Planet Tata Surya', objective: 'Urutan planet dari matahari', q: [{ p: 'Planet terdekat dari Matahari adalah...', o: ['Merkurius', 'Venus', 'Mars'], a: 0, e: 'Merkurius adalah planet pertama.' }, { p: 'Planet terbesar di tata surya kita adalah...', o: ['Jupiter', 'Saturnus', 'Bumi'], a: 0, e: 'Jupiter adalah raksasa gas terbesar.' }] },
          { title: 'Level 2 · Energi & Gerak', objective: 'Sumber energi terbarukan', q: [{ p: 'Contoh energi terbarukan yang ramah lingkungan adalah...', o: ['Surya & angin', 'Batu bara', 'Minyak bumi'], a: 0, e: 'Energi matahari dan angin terus tersedia.' }, { p: 'Perubahan energi pada kipas angin listrik adalah listrik menjadi...', o: ['Gerak', 'Cahaya', 'Kimia'], a: 0, e: 'Motor kipas mengubah listrik menjadi gerak.' }] },
          { title: 'Level 3 · Ekosistem', objective: 'Rantai makanan sederhana', q: [{ p: 'Dalam rantai makanan: Padi → Tikus → Ular. Padi berperan sebagai...', o: ['Produsen', 'Konsumen II', 'Pengurai'], a: 0, e: 'Tumbuhan hijau menghasilkan makanan sendiri.' }, { p: 'Jamur dan bakteri pada sisa daun berperan sebagai...', o: ['Pengurai', 'Produsen', 'Karnivora'], a: 0, e: 'Pengurai mengembalikan unsur hara ke tanah.' }] },
          { title: 'Level 4 · Tubuh Manusia', objective: 'Organ peredaran & napas', q: [{ p: 'Organ yang memompa darah ke seluruh tubuh adalah...', o: ['Jantung', 'Paru-paru', 'Lambung'], a: 0, e: 'Jantung berdetak terus memompa darah.' }, { p: 'Saat bernapas, tubuh mengambil gas...', o: ['Oksigen', 'Karbon monoksida', 'Helium'], a: 0, e: 'Oksigen dibutuhkan seluruh sel tubuh.' }] },
          { title: 'Level 5 · Siklus Air', objective: 'Tahapan hujan alami', q: [{ p: 'Penguapan air laut karena panas matahari disebut...', o: ['Evaporasi', 'Presipitasi', 'Kondensasi'], a: 0, e: 'Evaporasi = penguapan air.' }, { p: 'Turunnya air hujan dari awan disebut...', o: ['Presipitasi', 'Evaporasi', 'Infiltrasi'], a: 0, e: 'Presipitasi adalah turunnya hujan.' }] },
        ]),
        makeQuizItem('q912_inggris', 'Bahasa Inggris', '🌐', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Daily Verbs', objective: 'Kata kerja sehari-hari', q: [{ p: 'Arti dari "Reading a book" adalah...', o: ['Membaca buku', 'Menulis buku', 'Membeli buku'], a: 0, e: 'Read = membaca.' }, { p: 'Bahasa Inggris untuk "Saya suka belajar" adalah...', o: ['I like studying', 'I go sleeping', 'I eat book'], a: 0, e: 'Like + verb-ing menyatakan hobi/kesukaan.' }] },
          { title: 'Level 2 · Opposite Words', objective: 'Antonim bahasa Inggris', q: [{ p: 'Lawan kata "Fast" adalah...', o: ['Slow', 'Tall', 'Happy'], a: 0, e: 'Fast (cepat) >< Slow (lambat).' }, { p: 'Lawan kata "Early" adalah...', o: ['Late', 'Soft', 'Clean'], a: 0, e: 'Early (awal) >< Late (terlambat).' }] },
          { title: 'Level 3 · Present Tense', objective: 'Kalimat fakta & kebiasaan', q: [{ p: 'She ... to school every day.', o: ['goes', 'go', 'going'], a: 0, e: 'Subjek She/He memakai akhiran -s/-es.' }, { p: 'They ... football on Sunday.', o: ['play', 'plays', 'playing'], a: 0, e: 'Subjek They memakai kata kerja dasar.' }] },
          { title: 'Level 4 · Prepositions', objective: 'In, On, At sederhana', q: [{ p: 'The cat is sleeping ... the table.', o: ['under', 'over', 'between'], a: 0, e: 'Under berarti di bawah.' }, { p: 'My birthday is ... August.', o: ['in', 'on', 'at'], a: 0, e: 'Nama bulan memakai preposisi "in".' }] },
          { title: 'Level 5 · Short Reading', objective: 'Memahami paragraf pendek', q: [{ p: '"Nina wakes up at 6 a.m. and helps her mom." When does she wake up?', o: ['At 6 a.m.', 'At 8 a.m.', 'At 7 p.m.'], a: 0, e: 'Disebutkan jelas: at 6 a.m.' }, { p: 'Who does Nina help?', o: ['Her mom', 'Her teacher', 'Her cousin'], a: 0, e: 'She helps her mom.' }] },
        ]),
        makeQuizItem('q912_logika', 'Logika & Pola', '🧩', 'bg-[#FEF3C7]', [
          { title: 'Level 1 · Deret Angka', objective: 'Menemukan pola penjumlahan', q: [{ p: '3, 6, 9, 12, ...', o: ['15', '14', '16'], a: 0, e: 'Polanya selalu +3.' }, { p: '5, 10, 20, 40, ...', o: ['80', '60', '50'], a: 0, e: 'Polanya dikalikan 2.' }] },
          { title: 'Level 2 · Analogi Kata', objective: 'Mencari hubungan serupa', q: [{ p: 'Buku : Membaca = Pensil : ...', o: ['Menulis', 'Minum', 'Berlari'], a: 0, e: 'Alat dan fungsinya.' }, { p: 'Ikan : Air = Burung : ...', o: ['Udara', 'Batu', 'Kertas'], a: 0, e: 'Hewan dan habitat utamanya.' }] },
          { title: 'Level 3 · Teka-teki Urutan', objective: 'Berpikir terstruktur', q: [{ p: 'Ani lebih tinggi dari Budi. Budi lebih tinggi dari Citra. Siapa paling tinggi?', o: ['Ani', 'Budi', 'Citra'], a: 0, e: 'Urutan: Ani > Budi > Citra.' }, { p: 'Jika hari ini Jumat, 2 hari yang lalu adalah...', o: ['Rabu', 'Kamis', 'Selasa'], a: 0, e: 'Mundur 2 hari: Kamis (1), Rabu (2).' }] },
          { title: 'Level 4 · Kelompok Logis', objective: 'Mencari yang tak sejenis', q: [{ p: 'Mana yang tidak termasuk kelompok?', o: ['Meja', 'Apel', 'Mangga', 'Jeruk'], a: 0, e: 'Lainnya adalah buah, meja perabot.' }, { p: 'Mana yang bukan bilangan prima?', o: ['9', '5', '7', '11'], a: 0, e: '9 bisa dibagi 3.' }] },
          { title: 'Level 5 · Pola Huruf', objective: 'Loncat huruf alfabet', q: [{ p: 'A, C, E, G, ...', o: ['I', 'H', 'J'], a: 0, e: 'Meloncat 1 huruf setiap langkah.' }, { p: 'Z, Y, X, W, ...', o: ['V', 'U', 'T'], a: 0, e: 'Urutan mundur dari Z.' }] },
        ]),
        makeQuizItem('q912_sejarah', 'Sejarah Nusantara', '🏰', 'bg-[#DBEAFE]', [
          { title: 'Level 1 · Kerajaan Awal', objective: 'Mengenal kerajaan bersejarah', q: [{ p: 'Kerajaan maritim besar di Sumatra pada masa lampau adalah...', o: ['Sriwijaya', 'Tarumanegara', 'Mataram'], a: 0, e: 'Sriwijaya terkenal sebagai pusat perdagangan laut.' }, { p: 'Patih terkenal dari Majapahit yang mengucapkan Sumpah Palapa adalah...', o: ['Gajah Mada', 'Hayam Wuruk', 'Diponegoro'], a: 0, e: 'Gajah Mada bertekad menyatukan Nusantara.' }] },
          { title: 'Level 2 · Tokoh Proklamasi', objective: 'Dwitunggal proklamator', q: [{ p: 'Proklamator kemerdekaan Indonesia adalah Ir. Soekarno dan...', o: ['Drs. Moh. Hatta', 'Sutan Sjahrir', 'Jenderal Sudirman'], a: 0, e: 'Soekarno–Hatta dikenal sebagai Dwitunggal.' }, { p: 'Naskah proklamasi diketik oleh...', o: ['Sayuti Melik', 'Fatmawati', 'Ahmad Soebardjo'], a: 0, e: 'Ibu Fatmawati menjahit bendera pusaka.' }] },
          { title: 'Level 3 · Hari Pahlawan', objective: 'Mengingat semangat juang', q: [{ p: 'Hari Pahlawan diperingati setiap tanggal...', o: ['10 November', '17 Agustus', '20 Mei'], a: 0, e: 'Memperingati pertempuran heroik di Surabaya.' }, { p: 'Hari Kebangkitan Nasional diperingati pada...', o: ['20 Mei', '21 April', '28 Oktober'], a: 0, e: 'Lahirnya organisasi Boedi Oetomo.' }] },
          { title: 'Level 4 · ASEAN', objective: 'Kerja sama negara tetangga', q: [{ p: 'Organisasi negara-negara Asia Tenggara disebut...', o: ['ASEAN', 'UNESCO', 'FIFA'], a: 0, e: 'Indonesia salah satu negara pendiri ASEAN.' }, { p: 'Negara tetangga yang berbatasan darat langsung di Pulau Kalimantan adalah...', o: ['Malaysia', 'Jepang', 'Australia'], a: 0, e: 'Kalimantan berbagi perbatasan dengan Malaysia & Brunei.' }] },
          { title: 'Level 5 · Wawasan Dunia', objective: 'Pengetahuan global dasar', q: [{ p: 'Benua tempat negara Indonesia berada adalah...', o: ['Asia', 'Eropa', 'Afrika'], a: 0, e: 'Indonesia terletak di Asia Tenggara.' }, { p: 'Samudra yang terletak di sebelah barat Sumatra adalah...', o: ['Samudra Hindia', 'Samudra Arktik', 'Samudra Atlantik'], a: 0, e: 'Berbatasan juga dengan Samudra Pasifik di timur.' }] },
        ]),
      ],
    },
    {
      id: 'm912_menulis',
      kind: 'menulis',
      title: 'Menulis & Esai Mini',
      subtitle: 'Ringkasan, opini logis & rencana proyek',
      emoji: '📝',
      cardBg: 'from-[#EC4899] to-[#BE185D]',
      items: [
        makeWriteItem('wr912_opini', 'Paragraf Opini', '💡', 'bg-[#FCE7F3]', [
          { title: 'Level 1 · Hemat Energi', objective: 'Tulis pendapat beserta 1 alasan', prompt: 'Mengapa penting mematikan lampu saat tidak dipakai di siang hari?', starter: 'Menurutku mematikan lampu itu penting karena ...', minWords: 15 },
          { title: 'Level 2 · Buku vs Video', objective: 'Bandingkan dua cara belajar', prompt: 'Mana yang lebih kamu sukai untuk belajar: membaca buku atau menonton video? Jelaskan alasannya.', starter: 'Aku lebih memilih ... karena ...', minWords: 18 },
          { title: 'Level 3 · Waktu Main', objective: 'Susun alasan seimbang', prompt: 'Menurutmu berapa lama waktu yang ideal untuk bermain gadget setiap hari? Mengapa?', starter: 'Waktu yang tepat menurutku adalah ...', minWords: 18 },
          { title: 'Level 4 · Menjaga Lingkungan', objective: 'Sampaikan solusi nyata', prompt: 'Sebutkan 2 langkah nyata yang bisa dilakukan anak seusiamu untuk mengurangi sampah plastik.', starter: 'Ada dua hal yang bisa aku lakukan yaitu ...', minWords: 20 },
          { title: 'Level 5 · Esai Mini Pilihan', objective: 'Tulis pembuka, isi, dan penutup', prompt: 'Tuliskan satu topik yang paling ingin kamu ubah agar sekolah/rumah makin menyenangkan.', starter: 'Ide besarku adalah ...', minWords: 24 },
        ]),
        makeWriteItem('wr912_ringkas', 'Ringkasan & Jurnal', '📓', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Ringkas Film/Cerita', objective: 'Ambil 3 poin utama', prompt: 'Pilih satu cerita/buku yang pernah kamu baca, lalu tulis 3 hal paling penting di dalamnya.', starter: 'Judul ceritanya ... Poin pentingnya adalah ...', minWords: 15 },
          { title: 'Level 2 · Refleksi Mingguan', objective: 'Evaluasi kebiasaan diri', prompt: 'Apa hal tersulit minggu ini dan bagaimana cara kamu menghadapinya?', starter: 'Minggu ini aku sempat kesulitan saat ...', minWords: 18 },
          { title: 'Level 3 · Rencana Belajar', objective: 'Buat target terukur', prompt: 'Tuliskan 3 target belajarmu untuk minggu depan beserta waktu pelaksanaannya.', starter: 'Target minggu depanku adalah ...', minWords: 16 },
          { title: 'Level 4 · Wawancara Keluarga', objective: 'Tulis hasil obrolan singkat', prompt: 'Tanya Ayah atau Bunda tentang cita-cita mereka saat kecil, lalu tuliskan ceritanya!', starter: 'Saat kecil, Ayah/Bunda ingin menjadi ...', minWords: 20 },
          { title: 'Level 5 · Surat Masa Depan', objective: 'Tulis pesan inspiratif', prompt: 'Tulis surat untuk dirimu sendiri yang berusia 15 tahun nanti.', starter: 'Hai diriku di masa depan, aku berharap ...', minWords: 24 },
        ]),
        makeWriteItem('wr912_proyek', 'Rencana Proyek', '🚀', 'bg-[#EDE9FE]', [
          { title: 'Level 1 · Ide Proyek Mini', objective: 'Tentukan tujuan jelas', prompt: 'Kalau membuat proyek mini di rumah (kebun, komik, eksperimen), apa idemu?', starter: 'Proyek yang ingin aku buat adalah ...', minWords: 15 },
          { title: 'Level 2 · Daftar Alat', objective: 'Rencanakan kebutuhan proyek', prompt: 'Alat dan bahan apa saja yang kamu perlukan dari rumah?', starter: 'Alat yang dibutuhkan antara lain ...', minWords: 12 },
          { title: 'Level 3 · Langkah Kerja', objective: 'Urutkan tahap pelaksanaan', prompt: 'Tulis 3–4 langkah pengerjaan proyekmu secara berurutan.', starter: 'Langkah pertama, ... Kedua, ...', minWords: 18 },
          { title: 'Level 4 · Tantangan & Solusi', objective: 'Pikirkan rencana cadangan', prompt: 'Apa hambatan yang mungkin terjadi dan bagaimana cara mengatasinya?', starter: 'Jika nanti terjadi kendala ..., aku akan ...', minWords: 18 },
          { title: 'Level 5 · Presentasi Singkat', objective: 'Ceritakan manfaat proyekmu', prompt: 'Tulis kalimat penutup untuk mempresentasikan proyekmu ke keluarga.', starter: 'Melalui proyek ini aku belajar bahwa ...', minWords: 20 },
        ]),
      ],
    },
    {
      id: 'm912_ws',
      kind: 'worksheet',
      title: 'Worksheet Tantangan',
      subtitle: 'Peta konsep & perencana belajar mandiri',
      emoji: '🗂️',
      cardBg: 'from-[#0284C7] to-[#2563EB]',
      items: [
        makeWorksheetItem('ws912_mindmap', 'Peta Konsep', '🗺️', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Tema Alam', objective: 'Buat cabang ide dari 1 topik utama', type: 'mindmap', rows: ['Topik: Hutan Tropis', 'Cabang: Hewan · Pohon · Oksigen · Pelestarian'] },
          { title: 'Level 2 · Tema Tata Surya', objective: 'Rangkum ciri planet', type: 'mindmap', rows: ['Topik: Tata Surya', 'Cabang: Matahari · Planet Dalam · Planet Luar'] },
          { title: 'Level 3 · Tema Indonesia', objective: 'Hubungkan budaya & geografi', type: 'mindmap', rows: ['Topik: Nusantara', 'Cabang: Pulau · Bahasa · Adat · Kuliner'] },
          { title: 'Level 4 · Tema Energi', objective: 'Bandingkan energi terbarukan', type: 'mindmap', rows: ['Topik: Energi Hijau', 'Cabang: Surya · Angin · Air · Hemat Listrik'] },
          { title: 'Level 5 · Peta Konsep Bebas', objective: 'Rangkum 1 pelajaran favoritmu', type: 'mindmap', rows: ['Topik: Pilih Sendiri', 'Minimal 4 cabang fakta penting'] },
        ]),
        makeWorksheetItem('ws912_planner', 'Jadwal & Target', '📅', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Target Harian', objective: 'Susun 3 prioritas belajar', type: 'planner', rows: ['Prioritas 1 · 15 menit membaca', 'Prioritas 2 · 15 menit latihan', 'Prioritas 3 · Istirahat & olahraga'] },
          { title: 'Level 2 · Tracker Membaca', objective: 'Catat halaman harian', type: 'planner', rows: ['Senin–Rabu: Target 10 hal/hari', 'Kamis–Minggu: Ringkas inti bab'] },
          { title: 'Level 3 · Rencana Tabungan', objective: 'Hitung target & durasi menabung', type: 'planner', rows: ['Barang/Tujuan: ...', 'Tabungan mingguan: Rp...'] },
          { title: 'Level 4 · Jadwal Ujian', objective: 'Pecah materi agar tidak menumpuk', type: 'planner', rows: ['H-3: Rangkum materi', 'H-2: Latihan soal', 'H-1: Review tenang & tidur cukup'] },
          { title: 'Level 5 · Evaluasi Bulan', objective: 'Rayakan progres terbaikmu', type: 'planner', rows: ['Hal yang berhasil: ...', 'Kebiasaan yang akan ditingkatkan: ...'] },
        ]),
      ],
    },
    {
      id: 'm912_ilmuwan',
      kind: 'ilmuwan',
      title: 'Ilmuwan & Riset',
      subtitle: 'Pengamatan mendalam & logika eksperimen',
      emoji: '🧪',
      cardBg: 'from-[#0D9488] to-[#059669]',
      items: [
        makeScienceItem('sc912_cuaca', 'Siklus Air & Cuaca', '🌦️', 'bg-[#E0F2FE]', [
          { title: 'Level 1 · Mini Siklus Air', objective: 'Amati kondensasi dalam kantong bening', materials: ['Kantong ziplock', 'Air hangat sedikit', 'Selotip jendela'], steps: ['Isi sedikit air di kantong.', 'Tempel di jendela kena matahari.', 'Amati titik embun yang turun.'], q: 'Titik air yang menempel di dinding kantong terjadi karena proses...', options: ['Kondensasi (pengembunan)', 'Pembekuan', 'Pelapukan'], answer: 0 },
          { title: 'Level 2 · Tekanan Udara', objective: 'Uji kekuatan udara di sekitar kita', materials: ['Gelas berisi air', 'Kartu tipis/karton', 'Baskom pengaman'], steps: ['Tutup mulut gelas penuh air dengan karton.', 'Balikkan pelan di atas baskom.', 'Lepas tangan bawah dengan hati-hati.'], q: 'Karton tidak jatuh karena ditahan oleh...', options: ['Tekanan udara luar', 'Lem alami', 'Gaya magnet'], answer: 0 },
          { title: 'Level 3 · Suhu Siang vs Sore', objective: 'Catat perbedaan suhu harian', materials: ['Catatan pengamatan', 'Area teduh & area terbuka'], steps: ['Rasakan suhu pagi, siang, sore.', 'Bandingkan tempat teduh vs panas.', 'Simpulkan peran pohon.'], q: 'Area di bawah pohon terasa lebih sejuk karena...', options: ['Menghalangi radiasi matahari langsung', 'Tidak ada udara', 'Tanah membeku'], answer: 0 },
          { title: 'Level 4 · Arah Angin Sederhana', objective: 'Buat penunjuk arah angin', materials: ['Pita ringan / kertas', 'Tusuk sate tumpul / pensil'], steps: ['Ikat pita di ujung pensil.', 'Bawa ke halaman rumah.', 'Amati ke arah mana pita berkibar.'], q: 'Angin bergerak dari daerah bertekanan...', options: ['Tinggi ke rendah', 'Rendah ke tinggi', 'Diam saja'], answer: 0 },
          { title: 'Level 5 · Prediksi Cuaca', objective: 'Catat awan 3 hari berturut', materials: ['Buku jurnal', 'Jendela terbuka'], steps: ['Amati warna & bentuk awan pagi hari.', 'Tulis dugaan: cerah atau hujan.', 'Cocokkan dengan cuaca sore hari.'], q: 'Awan yang tampak tebal dan abu-abu gelap biasanya menandakan...', options: ['Potensi hujan', 'Musim kemarau', 'Suhu beku'], answer: 0 },
        ]),
        makeScienceItem('sc912_energi', 'Energi & Sirkuit', '⚡', 'bg-[#FEF3C7]', [
          { title: 'Level 1 · Hemat Listrik Audit', objective: 'Hitung alat listrik di rumah', materials: ['Buku catatan', 'Pensil'], steps: ['Kelilingi 2 ruangan di rumah.', 'Catat alat yang memakai colokan.', 'Tandai mana yang bisa dimatikan saat siang.'], q: 'Mematikan lampu saat siang membantu menghemat...', options: ['Energi listrik & biaya', 'Oksigen', 'Gaya gravitasi'], answer: 0 },
          { title: 'Level 2 · Konduktor vs Isolator', objective: 'Kenali bahan penghantar panas', materials: ['Sendok logam & kayu', 'Air hangat aman'], steps: ['Celupkan ujung sendok ke air hangat.', 'Sentuh gagang setelah 1 menit.', 'Bandingkan rasa hangatnya.'], q: 'Gagang kayu lebih tidak panas karena kayu termasuk...', options: ['Isolator panas', 'Konduktor panas', 'Logam cair'], answer: 0 },
          { title: 'Level 3 · Energi Surya Mini', objective: 'Amati penyerapan panas warna', materials: ['Kertas hitam & putih', 'Sinar matahari'], steps: ['Letakkan kedua kertas di bawah matahari 5 menit.', 'Sentuh permukaannya.', 'Catat mana yang terasa lebih hangat.'], q: 'Warna yang paling cepat menyerap panas matahari adalah...', options: ['Hitam/gelap', 'Putih terang', 'Transparan'], answer: 0 },
          { title: 'Level 4 · Kincir Kertas', objective: 'Mengubah angin menjadi gerak', materials: ['Kertas origami', 'Pensil & jarum pentul (dengan pengawasan)'], steps: ['Lipat baling-baling kertas.', 'Pasang di ujung pensil.', 'Tiup atau hadapkan ke angin.'], q: 'Energi utama yang menggerakkan kincir angin adalah energi...', options: ['Gerak angin', 'Kimia', 'Listrik PLN'], answer: 0 },
          { title: 'Level 5 · Laporan Riset', objective: 'Menyimpulkan hasil uji coba', materials: ['Catatan hasil 4 eksperimen'], steps: ['Pilih 1 eksperimen favorit.', 'Tulis hipotesis awal dan hasil nyata.', 'Bagikan kesimpulan ke orang tua.'], q: 'Dalam metode ilmiah, dugaan sementara sebelum eksperimen disebut...', options: ['Hipotesis', 'Kesimpulan akhir', 'Judul'], answer: 0 },
        ]),
        makeScienceItem('sc912_eko', 'Ekosistem Sekitar', '🦋', 'bg-[#DCFCE7]', [
          { title: 'Level 1 · Peta Makhluk Hidup', objective: 'Mendata flora & fauna halaman', materials: ['Buku jurnal', 'Pensil'], steps: ['Amati 5 menit halaman atau taman.', 'Catat minimal 3 tanaman & 3 hewan kecil.', 'Kelompokkan sesuai peran.'], q: 'Tumbuhan berperan sebagai produsen karena mampu...', options: ['Berfotosintesis', 'Berburu mangsa', 'Memakan plastik'], answer: 0 },
          { title: 'Level 2 · Jaring Makanan', objective: 'Hubungkan interaksi makhluk hidup', materials: ['Kertas & alat tulis'], steps: ['Tulis: rumput, belalang, katak, burung.', 'Hubungkan dengan panah siapa memakan siapa.', 'Jelaskan apa terjadi jika rumput hilang.'], q: 'Jika produsen berkurang drastis, populasi konsumen akan...', options: ['Ikut terancam turun', 'Tetap tidak terpengaruh', 'Bertambah tanpa batas'], answer: 0 },
          { title: 'Level 3 · Polusi & Solusi', objective: 'Identifikasi sampah rumah tangga', materials: ['Catatan harian'], steps: ['Pisahkan contoh sampah organik & anorganik.', 'Hitung plastik sekali pakai hari ini.', 'Buat 1 aksi pengganti (botol minum ulang).'], q: 'Sampah yang paling mudah terurai alami adalah...', options: ['Sisa sayur & daun', 'Kantong plastik', 'Styrofoam'], answer: 0 },
          { title: 'Level 4 · Penyaring Air Sederhana', objective: 'Memahami prinsip filtrasi', materials: ['Botol bekas dipotong', 'Kapas, pasir bersih, kerikil'], steps: ['Susun lapisan kapas, pasir, lalu kerikil.', 'Tuangkan air sedikit keruh.', 'Amati kejernihan hasil saringan (jangan diminum).'], q: 'Kerikil dan pasir berfungsi untuk...', options: ['Menyaring kotoran padat', 'Membuat air asin', 'Memanaskan air'], answer: 0 },
          { title: 'Level 5 · Poster Kampanye', objective: 'Ajak keluarga peduli bumi', materials: ['Kertas gambar / Studio Poster'], steps: ['Pilih 1 pesan hijau terbaikmu.', 'Tulis fakta singkat dari risetmu.', 'Tempel di kulkas atau ruang keluarga.'], q: 'Tindakan paling baik dalam mengelola sampah adalah prinsip 3R: Reduce, Reuse, dan...', options: ['Recycle (daur ulang)', 'Remove', 'Run'], answer: 0 },
        ]),
      ],
    },
  ],
};

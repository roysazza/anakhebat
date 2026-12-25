export type WorldCurriculumId =
  | 'montessori'
  | 'cambridge'
  | 'finlandia'
  | 'reggio'
  | 'waldorf'
  | 'singapore_math';

export type AgeBandFilter = 'semua' | '0-2' | '2-4' | '4-6';

export interface WorldActivity {
  id: string;
  ageBand: '0-2' | '2-4' | '4-6';
  title: string;
  area: string;
  duration: string;
  materials: string;
  steps: string[];
  benefit: string;
}

export interface WorldCurriculum {
  id: WorldCurriculumId;
  flag: string;
  name: string;
  country: string;
  originNote: string;
  motto: string;
  pillBg: string;
  pillText: string;
  cardBg: string;
  cardBorder: string;
  accentBg: string;
  accentHover: string;
  accentText: string;
  overview: string;
  whyHome: string;
  parentRole: string;
  dailyRhythm: string;
  focusSummary: string;
  strengths: string[];
  pillars: { title: string; desc: string }[];
  activities: WorldActivity[];
  homeCornerTips: string[];
}

export const WORLD_CURRICULA: WorldCurriculum[] = [
  {
    id: 'montessori',
    flag: '🇮🇹',
    name: 'Montessori',
    country: 'Italia',
    originNote: 'Dr. Maria Montessori · Sejak 1907',
    motto: '“Bantu aku melakukannya sendiri.”',
    pillBg: 'bg-[#FEF3C7]',
    pillText: 'text-[#92400E]',
    cardBg: 'from-[#FFFBEB] to-white',
    cardBorder: 'border-[#FDE68A]',
    accentBg: 'bg-[#D97706]',
    accentHover: 'hover:bg-[#B45309]',
    accentText: 'text-[#92400E]',
    overview:
      'Pendekatan yang menghormati anak sebagai pembelajar mandiri. Anak diberi kebebasan memilih aktivitas terstruktur sesuai tahap sensitifnya menggunakan benda nyata yang mudah dipegang.',
    whyHome:
      'Sangat mudah diterapkan di rumah dengan peralatan sehari-hari seperti sendok, kain lap, jepitan baju, gelas kecil, dan rak mainan setinggi jangkauan anak.',
    parentRole:
      'Sebagai pengamat dan pemandu tenang: siapkan lingkungan rapi, peragakan cara kerja pelan-pelan tanpa banyak ceramah, lalu beri waktu anak mencoba sendiri.',
    dailyRhythm:
      'Sesi fokus 20–40 menit di pagi hari (1–2 baki aktivitas), diselingi pekerjaan rumah ringan seperti menyiram tanaman dan merapikan mainan.',
    focusSummary: 'Kemandirian, keterampilan hidup, sensori & konsep konkret',
    strengths: ['Kemandirian kuat', 'Konsentrasi panjang', 'Motorik halus terasah'],
    homeCornerTips: [
      'Gunakan rak rendah dengan 4–6 mainan terbuka agar anak tidak kewalahan.',
      'Letakkan nampan/baki terpisah untuk tiap aktivitas supaya batas awal–akhir jelas.',
      'Gunakan benda nyata sesuai ukuran tangan anak (gelas kecil, sapu mini).',
    ],
    pillars: [
      { title: 'Practical Life', desc: 'Latihan hidup sehari-hari: menuang, menyendok, melipat, mengancing, dan membersihkan tumpahan.' },
      { title: 'Sensorial', desc: 'Mengasah pancaindra melalui warna, tekstur kasar–halus, ukuran besar–kecil, dan bunyi.' },
      { title: 'Bahasa Konkret', desc: 'Mengenal benda nyata, kosa kata kaya, dan huruf raba sebelum menulis.' },
      { title: 'Matematika Nyata', desc: 'Konsep jumlah dirasakan lewat manik, stik es krim, atau kancing sebelum simbol angka.' },
      { title: 'Budaya & Alam', desc: 'Mengenal hewan, tumbuhan, siklus hidup, dan menghargai lingkungan sekitar.' },
    ],
    activities: [
      {
        id: 'mon_1',
        ageBand: '0-2',
        title: 'Menyendok Kacang atau Pasta Kering',
        area: 'Practical Life',
        duration: '10 menit',
        materials: '2 mangkuk kecil, 1 sendok teh, pasta kering / kacang hijau',
        steps: [
          'Taruh kedua mangkuk di atas baki, isi mangkuk kiri dengan pasta.',
          'Peragakan perlahan memindahkan pasta dari kiri ke kanan dengan sendok.',
          'Ajak anak mencoba sendiri; jika ada yang tumpah, ambil bersama tanpa memarahi.',
        ],
        benefit: 'Melatih koordinasi mata-tangan, posisi genggaman sendok, dan fokus.',
      },
      {
        id: 'mon_2',
        ageBand: '0-2',
        title: 'Keranjang Harta (Treasure Basket)',
        area: 'Sensorial',
        duration: '15 menit',
        materials: 'Keranjang rendah berisi sendok kayu, kain beludru, spons, cangkir logam',
        steps: [
          'Pastikan semua benda bersih, aman, dan bukan plastik identik.',
          'Biarkan bayi/batita duduk dan mengambil benda sesuka hatinya.',
          'Namai tekstur yang dipegang dengan tenang: “Ini kayu keras”, “Ini kain lembut”.',
        ],
        benefit: 'Memperkaya rangsangan taktil dan kosakata sensori sejak dini.',
      },
      {
        id: 'mon_3',
        ageBand: '2-4',
        title: 'Menuang Air Antar Teko Mini',
        area: 'Practical Life',
        duration: '15 menit',
        materials: '2 gelas/teko kecil, air hangat, lap tangan kecil',
        steps: [
          'Isi teko kiri setengah penuh dengan air (boleh ditambah sedikit pewarna makanan).',
          'Tunjukkan cara memegang gagang dengan dua tangan dan menuang pelan.',
          'Ajak anak mengelap tetesan air sendiri menggunakan kain kecil.',
        ],
        benefit: 'Menumbuhkan kontrol otot pergelangan tangan dan rasa tanggung jawab.',
      },
      {
        id: 'mon_4',
        ageBand: '2-4',
        title: 'Menjepit Warna ke Pinggir Gelas',
        area: 'Motorik Halus',
        duration: '10 menit',
        materials: 'Jepitan baju warna-warni, kertas berwarna atau wadah plastik',
        steps: [
          'Siapkan 3 warna wadah atau kartu kertas tebal.',
          'Minta anak menjepit jepitan sesuai warna pasangannya.',
          'Ulangi sambil menghitung jumlah jepitan bersama.',
        ],
        benefit: 'Menguatkan otot jari (persiapan kuat memegang pensil dengan benar).',
      },
      {
        id: 'mon_5',
        ageBand: '4-6',
        title: 'Huruf Amplas / Jejak Pasir (Sand Tray)',
        area: 'Bahasa',
        duration: '15 menit',
        materials: 'Nampan datar berisi pasir bersih atau tepung tipis, kartu huruf',
        steps: [
          'Tunjukkan satu huruf dan ucapkan bunyinya (bukan hanya nama huruf).',
          'Peragakan menulis bentuk huruf memakai jari telunjuk di atas pasir.',
          'Goyangkan nampan pelan untuk menghapus dan ganti huruf berikutnya.',
        ],
        benefit: 'Memori otot menulis huruf latin maupun hijaiyah terbentuk alami tanpa stres.',
      },
      {
        id: 'mon_6',
        ageBand: '4-6',
        title: 'Stik Hitung & Kartu Angka',
        area: 'Matematika Konkret',
        duration: '15 menit',
        materials: 'Kartu angka 1–10 dan 55 stik es krim / sedotan / kancing',
        steps: [
          'Susun kartu angka 1 sampai 5 (lanjut sampai 10 jika sudah lancar).',
          'Minta anak meletakkan jumlah stik tepat di bawah tiap kartu.',
          'Amati perbedaan tinggi tumpukan sehingga anak “merasakan” makna besar–kecil.',
        ],
        benefit: 'Menghubungkan simbol angka dengan kuantitas nyata secara kuat.',
      },
    ],
  },
  {
    id: 'cambridge',
    flag: '🇬🇧',
    name: 'Cambridge',
    country: 'Inggris',
    originNote: 'Cambridge Early Years · Standar Internasional',
    motto: '“Belajar penuh rasa ingin tahu sejak langkah pertama.”',
    pillBg: 'bg-[#EDE9FE]',
    pillText: 'text-[#5B21B6]',
    cardBg: 'from-[#F5F3FF] to-white',
    cardBorder: 'border-[#DDD6FE]',
    accentBg: 'bg-[#7C3AED]',
    accentHover: 'hover:bg-[#6D28D9]',
    accentText: 'text-[#5B21B6]',
    overview:
      'Kerangka Cambridge Early Years menyeimbangkan literasi awal (fonik & komunikasi), numerasi bermakna, pemahaman dunia (sains sederhana), ekspresi kreatif, dan perkembangan sosial.',
    whyHome:
      'Membantu orang tua mengenalkan fondasi bahasa Inggris ringan, fonik bunyi huruf, serta berpikir kritis melalui obrolan harian dan percobaan sederhana di dapur.',
    parentRole:
      'Sering mengajukan pertanyaan terbuka (“Menurutmu mengapa es mencair?”, “Kata apa yang bunyinya sama dengan cat?”) dan merespons dengan hangat.',
    dailyRhythm:
      '10 menit fonik/baca buku bergambar, 10 menit eksplorasi angka, dan 15 menit eksperimen rasa ingin tahu atau seni kreatif.',
    focusSummary: 'Literasi & fonik, numerasi kontekstual & sains rasa ingin tahu',
    strengths: ['Fondasi fonik kuat', 'Berpikir kritis', 'Siap akademik lembut'],
    homeCornerTips: [
      'Tempel label benda sederhana dua bahasa di rumah (Door / Pintu, Book / Buku).',
      'Sediakan pojok baca berisi 5–8 buku gambar berganti setiap dua minggu.',
      'Utamakan bunyi huruf (phonics: /a/, /b/, /c/) saat bermain kata awal.',
    ],
    pillars: [
      { title: 'Communication & Phonics', desc: 'Mendengar cerita, menjawab pertanyaan, dan mengenali bunyi awal kata.' },
      { title: 'Early Mathematics', desc: 'Pola, pengukuran panjang–pendek, klasifikasi bentuk, dan berhitung kontekstual.' },
      { title: 'Understanding the World', desc: 'Observasi cuaca, makhluk hidup, sifat benda (tenggelam–mengapung).' },
      { title: 'Creative Expression', desc: 'Bercerita lewat gambar, peran pura-pura, ritme musik, dan karya kolase.' },
      { title: 'Personal & Social', desc: 'Percaya diri menyampaikan ide, berbagi giliran, dan mengenali emosi.' },
    ],
    activities: [
      {
        id: 'cam_1',
        ageBand: '0-2',
        title: 'Tunjuk & Sebutkan (Point & Name)',
        area: 'Communication',
        duration: '10 menit',
        materials: 'Buku gambar warna-warni atau benda asli di rumah',
        steps: [
          'Tunjuk benda di sekitar sambil ucapkan dalam Indonesia dan Inggris pelan.',
          'Tunggu 3–5 detik agar anak mencoba meniru bunyi atau menunjuk balik.',
          'Berikan pujian hangat setiap anak merespons dengan suara atau gestur.',
        ],
        benefit: 'Membangun pemahaman bahasa dua arah dan kosakata dasar bilingual.',
      },
      {
        id: 'cam_2',
        ageBand: '0-2',
        title: 'Mencari Benda Besar & Kecil',
        area: 'Early Math',
        duration: '10 menit',
        materials: '2 bola, 2 sendok, atau 2 boneka berbeda ukuran',
        steps: [
          'Letakkan pasangan benda besar dan kecil di depan anak.',
          'Tanyakan dengan ceria: “Mana bola yang besar? Mana yang kecil?”',
          'Bandingkan dengan tangan terbuka lebar (big) dan jari rapat (small).',
        ],
        benefit: 'Memperkenalkan konsep perbandingan ukuran pertama secara visual.',
      },
      {
        id: 'cam_3',
        ageBand: '2-4',
        title: 'Berburu Bunyi Awal (I Spy Sound)',
        area: 'Phonics',
        duration: '12 menit',
        materials: 'Benda rumah tangga (Apple, Book, Cup, Ball)',
        steps: [
          'Pilih 1 bunyi huruf misalnya /b/ seperti Ball, Book, Bottle.',
          'Ajak anak mencari 3 benda di ruang tamu yang diawali bunyi /b/.',
          'Ucapkan bersama dengan penekanan bunyi awal yang jelas.',
        ],
        benefit: 'Fondasi membaca fonik yang menyenangkan tanpa mengeja paksa.',
      },
      {
        id: 'cam_4',
        ageBand: '2-4',
        title: 'Eksperimen Tenggelam & Mengapung',
        area: 'Science',
        duration: '15 menit',
        materials: 'Baskom air, batu, sendok besi, daun, tutup botol plastik, spons',
        steps: [
          'Sebelum dicelup, minta anak menebak: “Tenggelam (sink) atau mengapung (float)?”',
          'Masukkan satu per satu dan amati bersama hasilnya.',
          'Kelompokkan benda menjadi dua barisan: tim mengapung & tim tenggelam.',
        ],
        benefit: 'Melatih prediksi ilmiah, klasifikasi, dan rasa ingin tahu alami.',
      },
      {
        id: 'cam_5',
        ageBand: '4-6',
        title: 'Jurnal Cuaca Mingguan',
        area: 'Understanding World',
        duration: '10 menit/hari',
        materials: 'Kertas kalender kecil dan spidol warna',
        steps: [
          'Setiap pagi ajak anak melihat ke luar jendela dan menggambar ikon cuaca.',
          'Gunakan kosakata Sunny, Cloudy, Rainy, Windy.',
          'Di akhir minggu hitung berapa hari cerah dan berapa hari hujan.',
        ],
        benefit: 'Menggabungkan sains observasi, kosakata Inggris, dan literasi data sederhana.',
      },
      {
        id: 'cam_6',
        ageBand: '4-6',
        title: 'Membaca Gambar & Ubah Akhir Cerita',
        area: 'Literacy & Critical Thinking',
        duration: '15 menit',
        materials: '1 buku cerita bergambar favorit anak',
        steps: [
          'Baca cerita bersama hingga halaman hampir terakhir.',
          'Tutup buku sebentar dan tanya: “Kalau kamu jadi tokohnya, apa yang akan kamu lakukan?”',
          'Ajak anak menggambar akhir cerita versinya sendiri.',
        ],
        benefit: 'Mengasah daya nalar, pemahaman bacaan, dan keberanian berpendapat.',
      },
    ],
  },
  {
    id: 'finlandia',
    flag: '🇫🇮',
    name: 'Finlandia',
    country: 'Finlandia',
    originNote: 'Early Childhood Education & Care (ECEC)',
    motto: '“Bahagia dulu, bermain penuh makna, belajar mengikuti.”',
    pillBg: 'bg-[#FEF9C3]',
    pillText: 'text-[#854D0E]',
    cardBg: 'from-[#FEFCE8] to-white',
    cardBorder: 'border-[#FDE047]',
    accentBg: 'bg-[#CA8A04]',
    accentHover: 'hover:bg-[#A16207]',
    accentText: 'text-[#854D0E]',
    overview:
      'Pendidikan Finlandia terkenal menempatkan kebahagiaan, kesehatan emosional, waktu bermain bebas, dan kedekatan dengan alam di atas target calistung dini.',
    whyHome:
      'Menghilangkan stres orang tua dan anak! Anak usia 0–6 belajar paling efektif ketika merasa aman, dicintai, banyak bergerak di luar, dan diberi waktu bermain yang cukup.',
    parentRole:
      'Menjaga kehangatan hubungan, memvalidasi emosi anak, ikut bermain bersama di lantai atau halaman, dan tidak membanding-bandingkan anak dengan orang lain.',
    dailyRhythm:
      'Minimal 30–60 menit main di luar rumah (pagi/sore), jeda istirahat cukup, makan bersama tanpa gawai, dan dongeng tenang sebelum tidur.',
    focusSummary: 'Play-based learning, emosi sehat & bermain di alam terbuka',
    strengths: ['Anak bahagia & tangguh', 'Minim stres', 'Keterampilan sosial kuat'],
    homeCornerTips: [
      'Jadwalkan “jam tanpa gawai” setiap sore untuk bermain bebas atau jalan kaki santai.',
      'Biarkan anak sesekali merasa “bosan” karena dari sanalah kreativitas muncul.',
      'Gunakan papan cek perasaan sederhana (Senang, Lelah, Sedih, Semangat) tiap pagi.',
    ],
    pillars: [
      { title: 'Play-Based Learning', desc: 'Bermain bukan selingan, melainkan cara utama otak anak menyerap pengetahuan.' },
      { title: 'Kesejahteraan Emosi', desc: 'Anak yang merasa aman dan diterima lebih mudah belajar hal baru.' },
      { title: 'Outdoor Nature Time', desc: 'Matahari pagi, rumput, tanah, dan angin melatih imunitas serta koordinasi.' },
      { title: 'Kesetaraan & Tanpa Tekanan', desc: 'Setiap anak punya tempo unik—fokus pada proses usaha, bukan skor semata.' },
      { title: 'Life Skills & Empati', desc: 'Mengantre, bekerja sama, meminta maaf, dan menghargai teman.' },
    ],
    activities: [
      {
        id: 'fin_1',
        ageBand: '0-2',
        title: 'Jalan Pagi & Sentuh Tekstur Alam',
        area: 'Outdoor Nature',
        duration: '20 menit',
        materials: 'Teras/halaman/taman dekat rumah',
        steps: [
          'Ajak anak jalan santai menikmati udara pagi tanpa terburu-buru.',
          'Biarkan ia menyentuh daun, kulit pohon, rumput, atau kerikil halus.',
          'Ceritakan bunyi burung dan angin yang terdengar di sekitar.',
        ],
        benefit: 'Menstimulasi sensori alami, imunitas tubuh, dan ketenangan emosi.',
      },
      {
        id: 'fin_2',
        ageBand: '0-2',
        title: 'Cilukba Ekspresi Perasaan',
        area: 'Emosi & Bonding',
        duration: '10 menit',
        materials: 'Kain lembut / selendang tipis',
        steps: [
          'Tutup wajah dengan kain lalu buka sambil tampilkan ekspresi senang, kaget, atau lucu.',
          'Ajak anak ikut tertawa dan menirukan ekspresi wajah.',
          'Ucapkan nama ekspresi: “Wah, Bunda kaget!”, “Sekarang Adik senang!”.',
        ],
        benefit: 'Memperkuat kelekatan aman (secure attachment) dan literasi emosi dini.',
      },
      {
        id: 'fin_3',
        ageBand: '2-4',
        title: 'Berburu Harta Karun Alam (Nature Scavenger)',
        area: 'Play-Based Discovery',
        duration: '25 menit',
        materials: 'Kantung kertas atau wadah bekas',
        steps: [
          'Beri misi ringan: cari 1 daun kering, 1 ranting pendek, 1 batu mulus, dan 1 bunga gugur.',
          'Ajak anak membandingkan warna dan ukuran temuannya.',
          'Pulangnya, tata semua temuan di atas meja menjadi pola cantik.',
        ],
        benefit: 'Melatih fokus visual, gerakan aktif di luar, dan kecintaan pada alam.',
      },
      {
        id: 'fin_4',
        ageBand: '2-4',
        title: 'Main Peran Restoran / Warung Keluarga',
        area: 'Social Play',
        duration: '20 menit',
        materials: 'Mainan masak/buah plastik, piring, kertas kecil sebagai menu',
        steps: [
          'Biarkan anak menjadi koki/penjual dan orang tua menjadi pembeli.',
          'Latih sopan santun: “Selamat datang”, “Boleh pesan pisang?”, “Terima kasih”.',
          'Sesekali tukar peran agar anak belajar sudut pandang orang lain.',
        ],
        benefit: 'Mengembangkan empati, komunikasi alami, dan berhitung tanpa terasa.',
      },
      {
        id: 'fin_5',
        ageBand: '4-6',
        title: 'Lingkaran Syukur & Check-in Emosi',
        area: 'Wellbeing',
        duration: '10 menit',
        materials: 'Cukup duduk melingkar nyaman di ruang keluarga',
        steps: [
          'Sebelum tidur, masing-masing menjawab: “Hal terbaik hari ini?” dan “Apa yang bikin kesal?”.',
          'Dengarkan cerita anak tanpa memotong atau langsung menggurui.',
          'Tutup dengan pelukan dan ucapan syukur bersama.',
        ],
        benefit: 'Membangun regulasi emosi, keterbukaan kepada orang tua, dan rasa percaya diri.',
      },
      {
        id: 'fin_6',
        ageBand: '4-6',
        title: 'Tantangan Kemah Ruang Tamu',
        area: 'Problem Solving & Play',
        duration: '30 menit',
        materials: 'Selimut, bantal, kursi, senter mainan',
        steps: [
          'Tantang anak merancang tenda aman dari kursi dan selimut.',
          'Berdiskusi bersama bila tendanya roboh: “Bagaimana ya biar lebih kuat?”',
          'Nikmati sesi membaca buku atau camilan buah sehat di dalam tenda.',
        ],
        benefit: 'Mengasah rekayasa sederhana, kerja sama, dan kenangan hangat keluarga.',
      },
    ],
  },
  {
    id: 'reggio',
    flag: '🇮🇹',
    name: 'Reggio Emilia',
    country: 'Italia',
    originNote: 'Loris Malaguzzi · Italia Utara',
    motto: '“Anak memiliki 100 bahasa untuk berekspresi.”',
    pillBg: 'bg-[#FFE4E6]',
    pillText: 'text-[#9F1239]',
    cardBg: 'from-[#FFF1F2] to-white',
    cardBorder: 'border-[#FECDD3]',
    accentBg: 'bg-[#E11D48]',
    accentHover: 'hover:bg-[#BE123C]',
    accentText: 'text-[#9F1239]',
    overview:
      'Reggio Emilia memandang anak sebagai individu kreatif yang penuh potensi. Belajar muncul dari minat anak (proyek eksplorasi), bahan terbuka (loose parts), seni, serta dokumentasi karya.',
    whyHome:
      'Cukup gunakan kardus bekas, botol plastik, kancing, daun, kerang, atau batu. Rumah yang memajang karya anak membuat ia merasa sangat dihargai.',
    parentRole:
      'Sebagai mitra peneliti (co-learner): catat pertanyaan unik anak, siapkan bahan kreatif terbuka, lalu pajang dan ceritakan ulang hasil karyanya.',
    dailyRhythm:
      'Ikuti 1 topik minat anak selama beberapa hari (misalnya dinosaurus, hujan, atau semut), lalu eksplorasi lewat gambar, cerita, dan bangunan mini.',
    focusSummary: 'Kreativitas seni, loose parts, proyek minat & dokumentasi karya',
    strengths: ['Imajinasi tinggi', 'Berani bereksperimen', 'Rasa dihargai kuat'],
    homeCornerTips: [
      'Buat kotak “Loose Parts” berisi tutup botol, stik kayu, kardus, benang, dan daun kering.',
      'Sediakan 1 dinding atau tali kecil di kamar sebagai galeri mini karya si kecil.',
      'Tulis kutipan lucu/pertanyaan pintar anak di samping gambarnya sebagai dokumentasi.',
    ],
    pillars: [
      { title: '100 Bahasa Anak', desc: 'Anak berpikir lewat gambar, tari, bangunan balok, tanah liat, bayangan, dan lagu.' },
      { title: 'Lingkungan = Guru Ketiga', desc: 'Sudut rumah yang terang, rapi, dan memicu rasa ingin tahu mengundang eksplorasi.' },
      { title: 'Loose Parts', desc: 'Material terbuka tanpa satu aturan main melatih daya cipta tanpa batas.' },
      { title: 'Emergent Curriculum', desc: 'Topik belajar lahir dari rasa penasaran asli anak hari ini.' },
      { title: 'Dokumentasi Karya', desc: 'Memfoto dan memajang proses belajar meningkatkan kebanggaan & refleksi anak.' },
    ],
    activities: [
      {
        id: 'reg_1',
        ageBand: '0-2',
        title: 'Melukis dengan Air di Lantai/Kertas',
        area: 'Ekspresi Seni',
        duration: '15 menit',
        materials: 'Kuas bersih, mangkuk air, kertas karton gelap atau teras kering',
        steps: [
          'Celupkan kuas ke air lalu coret di atas kertas atau permukaan semen.',
          'Ajak anak melihat jejak basah yang muncul lalu perlahan menghilang.',
          'Bebaskan anak berkreasi tanpa perlu hasil gambar rapi.',
        ],
        benefit: 'Aman tanpa berantakan, melatih gerakan bahu dan sebab-akibat.',
      },
      {
        id: 'reg_2',
        ageBand: '0-2',
        title: 'Bermain Bayangan Cahaya Senter',
        area: 'Provocation Cahaya',
        duration: '10 menit',
        materials: 'Senter, tangan atau mainan hewan di dinding kamar redup',
        steps: [
          'Sorotkan senter ke dinding polos dan gerakkan tangan membentuk burung atau kelinci.',
          'Dekatkan dan jauhkan mainan agar anak melihat ukuran bayangan berubah.',
          'Tertawa dan beri suara lucu mengikuti gerak bayangan.',
        ],
        benefit: 'Memicu kekaguman visual dan konsep awal besar–kecil serta cahaya.',
      },
      {
        id: 'reg_3',
        ageBand: '2-4',
        title: 'Kolase Wajah dari Bahan Alam',
        area: 'Loose Parts',
        duration: '20 menit',
        materials: 'Piring kertas/karton, daun, bunga gugur, kerikil kecil, ranting',
        steps: [
          'Susun piring sebagai bingkai wajah tanpa lem dulu (agar bisa diubah-ubah).',
          'Ajak anak memilih daun sebagai rambut, kerikil sebagai mata, ranting sebagai senyum.',
          'Foto hasil karyanya lalu simpan di album perkembangan anak.',
        ],
        benefit: 'Mendorong fleksibilitas berpikir, seni rupa, dan kepekaan terhadap alam.',
      },
      {
        id: 'reg_4',
        ageBand: '2-4',
        title: 'Kota Mini dari Kardus Bekas',
        area: 'Konstruksi & Proyek',
        duration: '25 menit',
        materials: 'Kardus susu/pasta gigi bekas, selotip kertas, spidol',
        steps: [
          'Ajak anak menumpuk kardus menjadi rumah, jembatan, atau garasi mobil.',
          'Bantu menggambar pintu dan jendela sesuai ide anak.',
          'Lanjutkan permainan dengan mobil-mobilan atau boneka kecil.',
        ],
        benefit: 'Melatih imajinasi ruang, teknik konstruksi, dan cerita naratif.',
      },
      {
        id: 'reg_5',
        ageBand: '4-6',
        title: 'Proyek Mini “Dari Mana Datangnya Roti/Beras?”',
        area: 'Emergent Project',
        duration: '2–3 hari santai',
        materials: 'Segenggam beras, buku/gambar sawah, kertas gambar',
        steps: [
          'Mulai dari rasa penasaran anak di meja makan: “Beras ini asalnya dari mana ya?”',
          'Cari gambar/video singkat proses tanam padi hingga jadi nasi.',
          'Ajak anak menggambar 4 tahap versinya sendiri dan ceritakan kepada anggota keluarga.',
        ],
        benefit: 'Menumbuhkan pola pikir peneliti, rasa syukur atas makanan, dan komunikasi.',
      },
      {
        id: 'reg_6',
        ageBand: '4-6',
        title: 'Galeri Karya & Cerita di Baliknya',
        area: 'Dokumentasi',
        duration: '15 menit',
        materials: '3 karya gambar/kerajinan anak, kertas label kecil',
        steps: [
          'Ajak anak memilih 3 karya favorit minggu ini untuk dipajang di dinding.',
          'Tanyakan: “Ceritakan dong bagian mana yang paling kamu suka?”',
          'Tuliskan kalimat asli anak apa adanya di bawah gambarnya.',
        ],
        benefit: 'Meningkatkan harga diri, literasi cerita, dan kebanggaan atas usaha sendiri.',
      },
    ],
  },
  {
    id: 'waldorf',
    flag: '🇦🇹',
    name: 'Waldorf',
    country: 'Austria',
    originNote: 'Rudolf Steiner · Stuttgart & Austria',
    motto: '“Kepala, Hati, dan Tangan berkembang selaras.”',
    pillBg: 'bg-[#FFE4E6]',
    pillText: 'text-[#9F1239]',
    cardBg: 'from-[#FFF1F2] to-white',
    cardBorder: 'border-[#FECDD3]',
    accentBg: 'bg-[#BE123C]',
    accentHover: 'hover:bg-[#9F1239]',
    accentText: 'text-[#9F1239]',
    overview:
      'Waldorf menekankan masa kanak-kanak yang hangat, penuh imajinasi, minim layar, kaya dongeng, musik, gerak ritmis, serta rutinitas harian yang dapat diprediksi anak.',
    whyHome:
      'Sangat menenangkan untuk ritme rumah tangga modern. Membantu anak lebih fokus, tidur lebih nyenyak, dan menikmati aktivitas tangan nyata seperti membuat roti atau melipat kain.',
    parentRole:
      'Menjadi teladan yang tenang dan penuh irama—anak usia dini belajar terutama lewat meniru tindakan nyata orang tua di rumah.',
    dailyRhythm:
      'Pola napas harian “in-breath & out-breath”: setelah bermain lari aktif (keluar), lanjutkan dengan dongeng, menggambar, atau memanggang santai (tenang).',
    focusSummary: 'Imajinasi, dongeng, bahan alami & ritme harian tenang',
    strengths: ['Jiwa tenang & imajinatif', 'Minim ketergantungan layar', 'Motorik ritmis indah'],
    homeCornerTips: [
      'Pilih kain katun/sutra polos warna lembut yang bisa berubah jadi jubah, laut, atau atap tenda.',
      'Gunakan nyanyian singkat sebagai tanda transisi (misal lagu beres-beres sebelum makan).',
      'Jaga urutan pagi–siang–malam konsisten setiap hari agar anak merasa aman.',
    ],
    pillars: [
      { title: 'Ritme Harian Konsisten', desc: 'Urutan waktu yang berulang menenangkan sistem saraf anak tanpa perlu banyak aturan.' },
      { title: 'Bahan Main Alami', desc: 'Kayu, kain, benang wol, lilin lebah, dan pasir memberi sensasi hangat alami.' },
      { title: 'Dongeng & Lisan', desc: 'Mendongeng langsung (tanpa layar) menghidupkan bioskop imajinasi di kepala anak.' },
      { title: 'Seni, Gerak & Musik', desc: 'Bernyanyi, bertepuk ritmis, dan melukis cat air basah (wet-on-wet).' },
      { title: 'Belajar Lewat Meniru', desc: 'Melibatkan anak dalam pekerjaan rumah bermakna: mengaduk adonan, menyapu, berkebun.' },
    ],
    activities: [
      {
        id: 'wal_1',
        ageBand: '0-2',
        title: 'Lagu Gerak Jari (Fingerplay)',
        area: 'Musik & Ritme',
        duration: '10 menit',
        materials: 'Hanya tangan dan suara hangat orang tua',
        steps: [
          'Nyanyikan lagu pendek berulang sambil menggerakkan jari naik–turun.',
          'Ulangi lagu yang sama setiap hari selama seminggu agar anak hapal iramanya.',
          'Amati senyum anak saat ia mulai meniru gerakan jari Anda.',
        ],
        benefit: 'Menumbuhkan kepekaan bahasa, irama musik, dan koordinasi jari awal.',
      },
      {
        id: 'wal_2',
        ageBand: '0-2',
        title: 'Bermain Kain Sutra / Selendang Polos',
        area: 'Imajinasi Alami',
        duration: '15 menit',
        materials: '2–3 kain polos lembut warna pastel',
        steps: [
          'Biarkan anak melambai, menutup boneka, atau berjalan menarik kain lembut.',
          'Gunakan kata imajinatif: “Lihat, kain biru jadi ombak laut!”.',
          'Simpan kembali kain dengan melipat bersama setelah selesai.',
        ],
        benefit: 'Merangsang kreativitas terbuka karena satu benda bisa jadi apa saja.',
      },
      {
        id: 'wal_3',
        ageBand: '2-4',
        title: 'Membuat Adonan Roti / Plastisin Alami',
        area: 'Tangan & Kehidupan Nyata',
        duration: '25 menit',
        materials: 'Tepung terigu, air hangat, sedikit garam, minyak goreng',
        steps: [
          'Campur bahan di mangkuk besar dan ajak anak mengaduk serta meremas.',
          'Bentuk bola kecil, ular panjang, atau roti mini sambil bernyanyi pelan.',
          'Kuatkan pesan syukur atas makanan yang dibuat tangan sendiri.',
        ],
        benefit: 'Melatih kekuatan otot tangan, regulasi sensori, dan kebersamaan hangat.',
      },
      {
        id: 'wal_4',
        ageBand: '2-4',
        title: 'Lagu Transisi Rapikan Mainan',
        area: 'Ritme Harian',
        duration: '5 menit',
        materials: 'Nada sederhana ciptaan keluarga',
        steps: [
          'Ganti kalimat perintah panjang dengan nyanyian lembut: “Ayo pulang, mainan ke rumahnya...”',
          'Mulai rapikan satu mainan sambil bernyanyi tanpa nada memaksa.',
          'Biasakan lagu yang sama setiap selesai bermain.',
        ],
        benefit: 'Anak lebih kooperatif dan transisi antar aktivitas terasa lembut.',
      },
      {
        id: 'wal_5',
        ageBand: '4-6',
        title: 'Melukis Cat Air Basah (Wet-on-Wet)',
        area: 'Seni Warna',
        duration: '20 menit',
        materials: 'Kertas tebal dibasahi spons, cat air kuning & biru, kuas lebar',
        steps: [
          'Usap tipis air ke seluruh kertas dengan spons lembut.',
          'Ajak anak menyapukan warna kuning dulu lalu biru di dekatnya.',
          'Nikmati keajaiban pertemuan dua warna yang perlahan membentuk hijau alami.',
        ],
        benefit: 'Menenangkan pikiran, melatih kesabaran, dan kepekaan estetika warna.',
      },
      {
        id: 'wal_6',
        ageBand: '4-6',
        title: 'Dongeng Boneka Kain Buatan Sendiri',
        area: 'Dongeng & Bahasa',
        duration: '20 menit',
        materials: 'Kaus kaki bersih atau saputangan diikat menjadi boneka sederhana',
        steps: [
          'Ceritakan kisah singkat kebaikan (misal tupai kecil yang suka berbagi).',
          'Gunakan boneka sederhana tanpa banyak detail agar imajinasi anak tetap bekerja.',
          'Besok malam, ulangi cerita yang sama dan biarkan anak ikut menyambung dialog.',
        ],
        benefit: 'Memperkaya daya imajinasi, kosa kata lisan, dan nilai karakter mulia.',
      },
    ],
  },
  {
    id: 'singapore_math',
    flag: '🇸🇬',
    name: 'Singapore Math',
    country: 'Singapura',
    originNote: 'Kementerian Pendidikan Singapura · Metode CPA',
    motto: '“Pahami maknanya dulu, bukan sekadar hafal rumus.”',
    pillBg: 'bg-[#FFE4E6]',
    pillText: 'text-[#9F1239]',
    cardBg: 'from-[#FFF1F2] to-white',
    cardBorder: 'border-[#FECDD3]',
    accentBg: 'bg-[#DC2626]',
    accentHover: 'hover:bg-[#B91C1C]',
    accentText: 'text-[#991B1B]',
    overview:
      'Singapore Math terkenal di dunia karena melatih pemahaman matematika mendalam melalui tiga tahap CPA: Concrete (benda nyata), Pictorial (gambar/diagram), dan Abstract (angka/simbol).',
    whyHome:
      'Sangat ampuh membuat anak usia dini jatuh cinta pada angka tanpa menghafal buta! Menggunakan benda dapur seperti tutup botol, buah anggur, dan kartu sederhana.',
    parentRole:
      'Pastikan anak selalu melewati benda nyata (Concrete) dan gambar (Pictorial) terlebih dahulu sebelum menulis simbol + − = (Abstract).',
    dailyRhythm:
      'Cukup 10 menit sehari bermain Number Bonds, membandingkan panjang/banyak, atau memecahkan 2 soal cerita visual.',
    focusSummary: 'Tahap CPA, Number Bonds, model visual & logika pemecahan masalah',
    strengths: ['Nalar angka mendalam', 'Cepat paham soal cerita', 'Visual & logis'],
    homeCornerTips: [
      'Gunakan wadah telur kosong (isi 10) sebagai “Ten-Frame” gratis untuk belajar berhitung.',
      'Sering ajak anak memecah angka: “Angka 5 bisa dibuat dari 2 + 3 atau 4 + 1.”',
      'Saat anak bingung, jangan langsung beri jawaban—kembali lagi ke benda nyata!',
    ],
    pillars: [
      { title: 'Concrete (Nyata)', desc: 'Sentuh, geser, dan kelompokkan benda asli (buah, blok, kancing).' },
      { title: 'Pictorial (Gambar)', desc: 'Ubah benda asli menjadi gambar titik, lingkaran, atau kotak batang (bar model).' },
      { title: 'Abstract (Simbol)', desc: 'Setelah paham gambar, baru hubungkan ke angka 3 + 2 = 5.' },
      { title: 'Number Bonds', desc: 'Memahami bagaimana sebuah angka utuh tersusun dari dua bagian kecil.' },
      { title: 'Visual Problem Solving', desc: 'Mengajarkan anak membaca cerita dan menggambar solusinya sendiri.' },
    ],
    activities: [
      {
        id: 'sg_1',
        ageBand: '0-2',
        title: 'Satu untuk Kamu, Satu untuk Bunda',
        area: 'Concrete · Korespondensi 1-1',
        duration: '10 menit',
        materials: 'Potongan buah atau biskuit kecil dalam mangkuk',
        steps: [
          'Berikan 1 potongan ke piring anak, lalu 1 ke piring Bunda sambil berucap “satu–satu”.',
          'Ajak anak melihat piring yang lebih penuh vs sedikit.',
          'Ulangi saat merapikan mainan ke kotak satu per satu.',
        ],
        benefit: 'Fondasi logika bilangan pertama ( korespondensi satu-ke-satu ).',
      },
      {
        id: 'sg_2',
        ageBand: '0-2',
        title: 'Menumpuk Balok Besar ke Kecil',
        area: 'Perbandingan Visual',
        duration: '10 menit',
        materials: '3–4 gelas plastik berbeda ukuran atau kotak makanan',
        steps: [
          'Susun gelas dari yang paling besar hingga terkecil.',
          'Tunjukkan perbandingan tinggi: “Ini lebih tinggi”, “Ini lebih pendek”.',
          'Bongkar lalu biarkan anak mencoba menyusun kembali dengan caranya.',
        ],
        benefit: 'Membangun intuisi urutan besar–kecil dan penalaran ruang.',
      },
      {
        id: 'sg_3',
        ageBand: '2-4',
        title: 'Subitizing dengan Dadu Raksasa',
        area: 'Pictorial · Kenali Cepat',
        duration: '10 menit',
        materials: 'Dadu besar atau kartu titik (1 sampai 5)',
        steps: [
          'Tunjukkan kartu titik 1, 2, atau 3 selama 2 detik saja.',
          'Tanya: “Ada berapa titik tadi?” tanpa menghitung satu-satu.',
          'Minta anak melompat atau bertepuk sesuai jumlah titik yang terlihat.',
        ],
        benefit: 'Melatih otak mengenali kuantitas secara instan (kunci kuat Singapore Math).',
      },
      {
        id: 'sg_4',
        ageBand: '2-4',
        title: 'Ten-Frame dari Tempat Telur',
        area: 'Concrete → Pictorial',
        duration: '15 menit',
        materials: 'Karton telur (potong menjadi 10 lubang), 10 tutup botol',
        steps: [
          'Isi 4 lubang dengan tutup botol lalu tanya: “Ada berapa? Berapa lubang yang masih kosong?”',
          'Biarkan anak melihat langsung bahwa 4 dan 6 membentuk 10 penuh.',
          'Ubah jumlah menjadi 3, 5, atau 7 untuk melatih intuisi pasangan sepuluh.',
        ],
        benefit: 'Konsep puluhan dan pengurangan terasa sangat mudah dilihat mata.',
      },
      {
        id: 'sg_5',
        ageBand: '4-6',
        title: 'Mainan Gelas Number Bond',
        area: 'Number Bonds',
        duration: '15 menit',
        materials: '3 piring kecil/gelas (1 di atas sebagai “Utuh”, 2 di bawah sebagai “Bagian”), 8 kancing',
        steps: [
          'Taruh 6 kancing di piring atas (Utuh).',
          'Pisahkan menjadi 2 di piring kiri dan 4 di piring kanan.',
          'Tantang anak mencari kombinasi lain: “Bisakah jadi 3 dan 3? Atau 5 dan 1?”',
        ],
        benefit: 'Menguasai dasar penjumlahan sekaligus pengurangan dalam satu permainan.',
      },
      {
        id: 'sg_6',
        ageBand: '4-6',
        title: 'Kotak Cerita (Mini Bar Model)',
        area: 'Pictorial → Abstract',
        duration: '15 menit',
        materials: 'Kertas gambar dan 2 pensil warna (biru & kuning)',
        steps: [
          'Ceritakan: “Alya punya 3 apel biru dan 4 apel kuning. Berapa semua apel?”',
          'Gambar 1 batang biru (3 kotak) disambung 1 batang kuning (4 kotak).',
          'Baru tulis angka di bawahnya: 3 + 4 = 7.',
        ],
        benefit: 'Mengubah soal cerita membingungkan menjadi gambar yang jernih dan logis.',
      },
    ],
  },
];

export const PHONICS_CARDS = [
  { letter: 'A', sound: '/æ/', word: 'Apple', indo: 'Apel', emoji: '🍎' },
  { letter: 'B', sound: '/b/', word: 'Ball', indo: 'Bola', emoji: '⚽' },
  { letter: 'C', sound: '/k/', word: 'Cat', indo: 'Kucing', emoji: '🐱' },
  { letter: 'D', sound: '/d/', word: 'Duck', indo: 'Bebek', emoji: '🦆' },
  { letter: 'E', sound: '/ɛ/', word: 'Egg', indo: 'Telur', emoji: '🥚' },
  { letter: 'F', sound: '/f/', word: 'Fish', indo: 'Ikan', emoji: '🐟' },
];

export const REGGIO_PROMPTS = [
  '“Kalau semut punya rumah sendiri, kira-kira ruangannya seperti apa ya?”',
  '“Bagaimana ya cara air hujan naik kembali ke atas langit?”',
  '“Bisa tidak kita membuat jembatan untuk mobil mainan hanya dari kardus dan stik?”',
  '“Warna apa saja yang bisa kamu temukan di dapur selain merah dan hijau?”',
  '“Kalau bayanganmu bisa berbicara, apa yang akan dia katakan siang ini?”',
];

export const WALDORF_RHYTHMS = [
  { time: 'Pagi', label: 'Napas Keluar (Aktif)', example: 'Main di luar rumah, menyiram tanaman, membantu menata meja sarapan.' },
  { time: 'Menjelang Siang', label: 'Napas Masuk (Tenang)', example: 'Membuat adonan roti, melukis cat air basah, atau mendengar dongeng singkat.' },
  { time: 'Sore', label: 'Napas Keluar (Bebas)', example: 'Main kain & balok kayu, bernyanyi gerak jari, bersepeda santai.' },
  { time: 'Malam', label: 'Napas Masuk (Hangat)', example: 'Lagu beres-beres, sikat gigi, dongeng tanpa layar, doa & tidur nyenyak.' },
];

import type { WorldActivity, WorldCurriculumId } from './worldCurriculumData';

export interface DeepCurriculumKnowledge {
  historySummary: string;
  screenTimePolicy: string;
  calistungApproach: string;
  bestForParent: string;
  ageRoadmap: { range: string; focus: string }[];
  mythsVsFacts: { myth: string; fact: string }[];
  magicPhrases: { avoid: string; tryInstead: string }[];
  commonMistakes: string[];
  bestForChild: string[];
  furtherReading: { title: string; note: string }[];
  extraActivities: WorldActivity[];
}

export const WORLD_CURRICULUM_DEEP_DATA: Record<WorldCurriculumId, DeepCurriculumKnowledge> = {
  montessori: {
    historySummary:
      'Dikembangkan oleh dokter sekaligus pendidik Italia, Dr. Maria Montessori, pada tahun 1907 lewat sekolah pertamanya "Casa dei Bambini" (Rumah Anak-Anak) di Roma. Metode ini lahir dari pengamatan langsung terhadap kebutuhan alami anak untuk bergerak, memilih, dan mengulang pekerjaan bermakna.',
    screenTimePolicy: 'Sangat minim layar (fokus benda nyata & sentuhan fisik)',
    calistungApproach: 'Bertahap alami lewat huruf raba & manik konkret saat masa peka tiba',
    bestForParent: 'Menyukai kerapian, kemandirian & rutinitas tenang',
    ageRoadmap: [
      { range: '0–2 Tahun', focus: 'Kelekatan aman, kebebasan bergerak di lantai, eksplorasi tekstur alami, serta mulai makan dan minum sendiri.' },
      { range: '2–4 Tahun', focus: 'Masa peka keteraturan & Practical Life: menuang, menyendok, memakai sepatu, dan mengenal bunyi huruf lisan.' },
      { range: '4–6 Tahun', focus: 'Konsentrasi kerja lebih panjang, huruf amplas, matematika konkret (manik/stik), dan kepedulian merawat lingkungan.' },
    ],
    mythsVsFacts: [
      {
        myth: 'Montessori harus memakai mainan kayu impor yang mahal.',
        fact: 'Esensi Montessori adalah benda nyata di rumah: sendok, kain lap, mangkuk, jepitan baju, dan tanaman hidup.',
      },
      {
        myth: 'Anak bebas melakukan apa saja tanpa aturan sama sekali.',
        fact: 'Kebebasan dalam Montessori selalu disertai batas yang jelas (freedom within limits): aman, hormat pada diri, orang lain, dan lingkungan.',
      },
      {
        myth: 'Montessori hanya fokus akademik dini.',
        fact: 'Justru fondasi utamanya adalah kemandirian hidup, kendali emosi, sopan santun (Grace & Courtesy), dan cinta belajar.',
      },
    ],
    magicPhrases: [
      { avoid: '“Sini biar Bunda saja yang kerjakan, kamu lambat.”', tryInstead: '“Pelan-pelan ya, Bunda tunggu di sini. Kalau butuh bantuan, bilang ya.”' },
      { avoid: '“Pintar sekali! Kamu memang juara!”', tryInstead: '“Wah, kamu berhasil merapikan semua balok ke kotaknya sendiri!”' },
      { avoid: '“Jangan ditumpahkan!”', tryInstead: '“Oh, airnya tumpah sedikit. Ayo ambil lap untuk kita keringkan bersama.”' },
    ],
    commonMistakes: [
      'Menyediakan terlalu banyak mainan terbuka sekaligus hingga anak bingung dan mudah bosan.',
      'Terlalu cepat mengoreksi kesalahan anak padahal benda itu sendiri bisa memberi umpan balik (control of error).',
      'Memaksakan anak menyelesaikan aktivitas saat ia sudah tampak lelah atau kehilangan minat.',
    ],
    bestForChild: [
      'Senang meniru pekerjaan orang dewasa di dapur atau ruang tamu.',
      'Suka keteraturan, mengelompokkan benda, dan melakukan hal sendiri.',
      'Mudah fokus ketika diberi 1 tugas nyata yang jelas awal dan akhirnya.',
    ],
    furtherReading: [
      { title: 'The Montessori Toddler — Simone Davies', note: 'Panduan paling praktis untuk orang tua usia 1–3 tahun di rumah.' },
      { title: 'The Absorbent Mind — Maria Montessori', note: 'Buku klasik tentang cara otak anak usia 0–6 menyerap lingkungan.' },
      { title: 'Grace and Courtesy di Rumah', note: 'Konsep latihan adab harian seperti mengantre, menyapa, dan meminta tolong.' },
    ],
    extraActivities: [
      {
        id: 'mon_7',
        ageBand: '0-2',
        title: 'Membuka & Menutup Tutup Wadah',
        area: 'Koordinasi Tangan',
        duration: '10 menit',
        materials: '3–4 botol/toples plastik bersih dengan ukuran tutup berbeda',
        steps: [
          'Lepas semua tutup dan taruh acak di sebelah wadahnya.',
          'Peragakan pelan cara mencocokkan ukuran tutup dan memutarnya.',
          'Beri kesempatan anak mencoba sendiri sampai menemukan pasangan yang pas.',
        ],
        benefit: 'Melatih kekuatan pergelangan tangan, logika ukuran, dan kesabaran.',
      },
      {
        id: 'mon_8',
        ageBand: '2-4',
        title: 'Melipat Kain Lap & Saputangan',
        area: 'Practical Life',
        duration: '10 menit',
        materials: '3 kain lap kotak kecil (bisa diberi garis tengah tipis)',
        steps: [
          'Tunjukkan cara menyatukan dua ujung kain menjadi bentuk persegi panjang.',
          'Ratakah lipatan dengan telapak tangan secara lembut.',
          'Tumpuk hasil lipatan rapi di keranjang kecil bersama anak.',
        ],
        benefit: 'Membangun urutan langkah kerja (sekuensing) dan kebanggaan membantu rumah.',
      },
      {
        id: 'mon_9',
        ageBand: '4-6',
        title: 'Peta Mini Rumah & Kamar Tidur',
        area: 'Budaya & Spasial',
        duration: '20 menit',
        materials: 'Kertas gambar lebar, spidol, stiker kecil',
        steps: [
          'Gambar kotak sederhana sebagai denah kamar anak dari tampak atas.',
          'Ajak anak menandai posisi kasur, meja, pintu, dan jendela.',
          'Mainkan “cari harta karun”: sembunyikan stiker lalu tandai titiknya di peta.',
        ],
        benefit: 'Memperkenalkan geografi dasar, arah ruang, dan pemetaan simbolik.',
      },
    ],
  },
  cambridge: {
    historySummary:
      'Cambridge Early Years dikembangkan oleh Cambridge University Press & Assessment (Inggris) untuk menjembatani pembelajaran berbasis bermain menuju kurikulum sekolah dasar internasional dengan keseimbangan literasi, numerasi, sains, dan kreativitas.',
    screenTimePolicy: 'Terbatas & selektif (audio fonik/cerita bermutu dengan pendampingan)',
    calistungApproach: 'Fonik terstruktur ringan, numerasi kontekstual & pemahaman bacaan lisan',
    bestForParent: 'Ingin fondasi bilingual, fonik Inggris & berpikir kritis sejak dini',
    ageRoadmap: [
      { range: '0–2 Tahun', focus: 'Pengayaan kosakata dua bahasa, lagu ritmik Inggris sederhana, kontak mata, dan mengenali benda sekitar.' },
      { range: '2–4 Tahun', focus: 'Pengenalan bunyi huruf (phonics) awal, rima kata, warna–bentuk, dan pengamatan sifat benda sehari-hari.' },
      { range: '4–6 Tahun', focus: 'Merangkai bunyi menjadi kata sederhana (CVC: cat, dog, sun), jurnal gambar, serta soal prediksi sains sederhana.' },
    ],
    mythsVsFacts: [
      {
        myth: 'Cambridge berarti anak usia 3 tahun harus menghafal ujian dan buku tebal.',
        fact: 'Cambridge Early Years sepenuhnya menekankan eksplorasi aktif, obrolan kaya kosakata, dan bermain yang terarah.',
      },
      {
        myth: 'Orang tua wajib fasih berbahasa Inggris seperti penutur asli.',
        fact: 'Cukup kenalkan kata sehari-hari (water, apple, open, close) dan dengarkan audio fonik bersama—rasa ingin tahu jauh lebih penting.',
      },
      {
        myth: 'Fokus utamanya hanya bahasa Inggris.',
        fact: 'Tersedia 6 area seimbang: komunikasi, matematika, pemahaman dunia, kreativitas, fisik, dan sosial-emosional.',
      },
    ],
    magicPhrases: [
      { avoid: '“Ini huruf B, dibaca Be.” (tanpa bunyi)', tryInstead: '“Huruf ini bunyinya /b/ seperti Ball dan Buku.”' },
      { avoid: '“Salah! Itu bukan begitu caranya.”', tryInstead: '“Menarik sekali idemu! Bagaimana kalau kita coba uji bersama?”' },
      { avoid: '“Ini namanya hujan, sudah.”', tryInstead: '“Menurutmu ke mana perginya genangan air setelah matahari bersinar?”' },
    ],
    commonMistakes: [
      'Mengenalkan terlalu banyak flashcard Inggris cepat tanpa konteks benda nyata.',
      'Melewatkan tahap kesadaran bunyi (phonological awareness) dan langsung meminta anak membaca suku kata panjang.',
      'Terlalu sering menjawab pertanyaan anak sendiri sebelum ia sempat menebak.',
    ],
    bestForChild: [
      'Suka bertanya “kenapa?” dan “bagaimana?” sepanjang hari.',
      'Senang mendengarkan lagu, rima kata, dan cerita bergambar.',
      'Tertarik mencoba eksperimen dapur atau mengamati serangga dan cuaca.',
    ],
    furtherReading: [
      { title: 'Cambridge Early Years Curriculum Framework', note: 'Kerangka resmi 6 domain perkembangan anak usia 3–6 tahun.' },
      { title: 'Jolly Phonics / Letters and Sounds', note: 'Referensi bunyi huruf menyenangkan untuk literasi awal.' },
      { title: 'Dialogic Reading (PEER Method)', note: 'Teknik membaca interaktif: Prompt, Evaluate, Expand, Repeat.' },
    ],
    extraActivities: [
      {
        id: 'cam_7',
        ageBand: '0-2',
        title: 'Lagu Gerak “Head, Shoulders, Knees & Toes”',
        area: 'Communication & Physical',
        duration: '8 menit',
        materials: 'Tanpa alat — cukup gerak ceria bersama',
        steps: [
          'Nyanyikan versi pelan dulu sambil menyentuh kepala, pundak, lutut, dan kaki.',
          'Ulangi dalam tempo sedikit lebih cepat agar anak tertawa senang.',
          'Tanyakan bergantian: “Where is your nose?” sambil menunjuk hidung.',
        ],
        benefit: 'Menggabungkan koordinasi tubuh, pendengaran ritmik, dan kosakata Inggris.',
      },
      {
        id: 'cam_8',
        ageBand: '2-4',
        title: 'Mencari Pasangan Kata Berima (Rhyming)',
        area: 'Early Literacy',
        duration: '12 menit',
        materials: 'Kartu gambar sederhana (cat–hat, sun–run, dog–frog)',
        steps: [
          'Ucapkan dua kata pelan dan tonjolkan bunyi akhirnya (-at, -un, -og).',
          'Ajak anak bertepuk tangan jika bunyi akhirnya terdengar sama.',
          'Lanjutkan bermain rima lucu dalam Bahasa Indonesia (buku–kuku, bola–kola).',
        ],
        benefit: 'Melatih kepekaan bunyi yang sangat mempercepat kemampuan membaca.',
      },
      {
        id: 'cam_9',
        ageBand: '4-6',
        title: 'Mini Ilmuwan: Mencampur Air & Warna',
        area: 'Understanding the World',
        duration: '20 menit',
        materials: '3 gelas bening, air, pewarna merah–kuning–biru, pipet/sendok',
        steps: [
          'Tanya anak: “Apa yang terjadi kalau kuning bertemu biru?”',
          'Catat atau gambar tebakan anak dulu di kertas.',
          'Campurkan bersama, lihat hasilnya, lalu beri label warna baru dalam dua bahasa.',
        ],
        benefit: 'Menumbuhkan pola pikir saintifik (hipotesis → uji → simpulan sederhana).',
      },
    ],
  },
  finlandia: {
    historySummary:
      'Sistem pendidikan usia dini Finlandia (ECEC / Varhaiskasvatus) dibangun di atas kepercayaan penuh terhadap anak, guru, dan keluarga. Anak mulai masuk sekolah dasar formal pada usia 7 tahun dengan bekal kesehatan mental, rasa aman, dan keterampilan sosial yang sangat matang.',
    screenTimePolicy: 'Sangat rendah; prioritaskan gerak fisik & bermain bebas di luar',
    calistungApproach: 'Tidak memaksa calistung dini; literasi tumbuh lewat cinta cerita & permainan',
    bestForParent: 'Ingin rumah bebas tekanan, fokus kebahagiaan & kedekatan emosional',
    ageRoadmap: [
      { range: '0–2 Tahun', focus: 'Kelekatan hangat, tidur cukup, eksplorasi luar ruang setiap hari, dan respons lembut terhadap tangisan.' },
      { range: '2–4 Tahun', focus: 'Permainan pura-pura bebas, belajar menunggu giliran, mengenali emosi dasar, dan gerak aktif tanpa takut kotor.' },
      { range: '4–6 Tahun', focus: 'Kolaborasi proyek kecil dengan teman/saudara, resolusi konflik damai, serta tanggung jawab merawat diri dan alam.' },
    ],
    mythsVsFacts: [
      {
        myth: 'Anak Finlandia dibiarkan malas dan tidak belajar apa-apa sampai umur 7 tahun.',
        fact: 'Mereka belajar sangat aktif lewat bermain terarah, proyek alam, musik, sosialisasi, dan keterampilan hidup.',
      },
      {
        myth: 'Tanpa PR dan nilai, anak jadi tidak punya daya juang.',
        fact: 'Rasa ingin tahu intrinsik justru melahirkan pembelajar sepanjang hayat yang tahan banting dan minim kecemasan.',
      },
      {
        myth: 'Harus punya halaman hutan bersalju untuk meniru Finlandia.',
        fact: 'Cukup taman kompleks, teras rumah, menyiram pot, atau jalan kaki pagi tanpa gawai setiap hari.',
      },
    ],
    magicPhrases: [
      { avoid: '“Jangan cengeng, anak besar tidak boleh menangis.”', tryInstead: '“Wajar kok merasa sedih. Bunda temani sampai hatimu lebih tenang ya.”' },
      { avoid: '“Lihat kakakmu sudah bisa, kamu kok belum?”', tryInstead: '“Setiap anak punya waktunya sendiri. Hari ini kamu sudah berani mencoba!”' },
      { avoid: '“Cepat habiskan waktu mainnya, ayo belajar!”', tryInstead: '“Lewat permainan ini kamu sedang berlatih hal hebat. Yuk cerita ke Bunda!”' },
    ],
    commonMistakes: [
      'Menjadwalkan hari anak terlalu padat dengan les hingga tidak ada waktu istirahat dan main bebas.',
      'Langsung turun tangan menyelesaikan konflik kecil antar saudara tanpa melatih mereka bernegosiasi.',
      'Mengukur keberhasilan parenting hanya dari seberapa cepat anak bisa membaca/berhitung.',
    ],
    bestForChild: [
      'Mudah cemas atau lelah jika diberi target yang terlalu kaku.',
      'Aktif bergerak, suka bermain peran, dan bersemangat saat berada di luar ruang.',
      'Memiliki rasa empati tinggi dan suka bekerja sama dalam kelompok.',
    ],
    furtherReading: [
      { title: 'Teach Like Finland — Timothy D. Walker', note: '33 strategi menghadirkan kebahagiaan dalam proses belajar harian.' },
      { title: 'Balanced and Barefoot — Angela J. Hanscom', note: 'Pentingnya bermain di luar ruang bagi otak, fokus, dan emosi anak.' },
      { title: 'The Nordic Theory of Everything', note: 'Menjelaskan budaya kepercayaan, kesetaraan, dan keseimbangan hidup.' },
    ],
    extraActivities: [
      {
        id: 'fin_7',
        ageBand: '0-2',
        title: 'Main Hujan Gerimis / Percikan Air Hangat',
        area: 'Sensori & Alam',
        duration: '15 menit',
        materials: 'Ember kecil air hangat, saringan dapur, cangkir di kamar mandi/teras',
        steps: [
          'Biarkan anak menuang air melewati saringan untuk melihat efek rintik hujan.',
          'Ucapkan kata “gerimis”, “deras”, “basah”, dan “kering”.',
          'Segera keringkan tubuh dengan handuk hangat setelah bermain.',
        ],
        benefit: 'Menghadirkan kegembiraan sensori sederhana dan rasa aman mencoba hal baru.',
      },
      {
        id: 'fin_8',
        ageBand: '2-4',
        title: 'Pesta Piknik Buah di Teras',
        area: 'Kebersamaan & Kemandirian',
        duration: '20 menit',
        materials: 'Tikar kecil, potongan buah warna-warni, botol air minum',
        steps: [
          'Ajak anak membantu menggelar tikar dan membawa piring buahnya sendiri.',
          'Nikmati camilan bersama sambil menebak bentuk awan di langit.',
          'Berikan tugas ringan merapikan tikar setelah selesai.',
        ],
        benefit: 'Membangun ikatan keluarga hangat dan kebiasaan makan tenang tanpa gawai.',
      },
      {
        id: 'fin_9',
        ageBand: '4-6',
        title: 'Kartu Solusi Damai (Peace Corner)',
        area: 'Regulasi Emosi',
        duration: '15 menit',
        materials: 'Kertas gambar dan krayon untuk membuat 4 pilihan menenangkan diri',
        steps: [
          'Diskusikan bersama: “Kalau lagi kesal, hal baik apa yang bisa menolongmu?”',
          'Gambar 4 pilihan: minum air putih, tarik napas 3×, peluk bantal, atau cerita ke Bunda.',
          'Pajang di sudut tenang kamar dan praktikkan bersama saat emosi memuncak.',
        ],
        benefit: 'Mengajarkan anak mengelola stres dan konflik dengan sehat sejak dini.',
      },
    ],
  },
  reggio: {
    historySummary:
      'Lahir di kota Reggio Emilia, Italia Utara, pasca Perang Dunia II di bawah kepemimpinan pendidik Loris Malaguzzi bersama para orang tua setempat. Mereka percaya pendidikan terbaik lahir dari kerja sama komunitas, seni, penelitian rasa ingin tahu, dan penghargaan tinggi atas suara anak.',
    screenTimePolicy: 'Minimal; utamakan media seni tangan, cahaya, bayangan & bahan terbuka',
    calistungApproach: 'Tumbuh organik saat anak memberi label karya, cerita, atau proyeknya',
    bestForParent: 'Kreatif, suka kerajinan, menghargai ekspresi unik & ide bebas anak',
    ageRoadmap: [
      { range: '0–2 Tahun', focus: 'Eksplorasi cahaya, bayangan, bunyi, kertas, air, dan gerak ekspresif dengan pengawasan aman.' },
      { range: '2–4 Tahun', focus: 'Bermain material terbuka (loose parts), kolase bahan alam, dan mulai bercerita tentang makna karyanya.' },
      { range: '4–6 Tahun', focus: 'Proyek investigasi beberapa hari dari minat anak, dokumentasi foto/tulisan bersama, dan kolaborasi kreatif.' },
    ],
    mythsVsFacts: [
      {
        myth: 'Reggio Emilia hanya untuk anak yang berbakat melukis saja.',
        fact: '“100 bahasa anak” mencakup gerak, bangunan balok, bercerita, sains, musik, hingga bermain peran.',
      },
      {
        myth: 'Orang tua harus menjadi desainer studio seni di rumah.',
        fact: 'Cukup sediakan satu nampan berisi barang bekas bersih (kardus, tutup botol, ranting) dan pencahayaan nyaman.',
      },
      {
        myth: 'Tidak ada arah belajar karena semuanya mengikuti kemauan anak.',
        fact: 'Orang tua justru jeli menangkap minat anak lalu memberi pertanyaan pemantik (provocation) untuk memperdalam pemahaman.',
      },
    ],
    magicPhrases: [
      { avoid: '“Gambar rumah itu harus segitiga di atas kotak.”', tryInstead: '“Ceritakan yuk, rumah yang sedang kamu buat ini ada ruangan apa saja?”' },
      { avoid: '“Sudah, jangan pakai kardus bekas, kotor.”', tryInstead: '“Menurutmu kardus ini bisa berubah jadi benda seru apa ya hari ini?”' },
      { avoid: '“Kok langitnya warna ungu?”', tryInstead: '“Wah, menarik sekali memilih ungu! Kenapa kamu memilih warna itu?”' },
    ],
    commonMistakes: [
      'Menuntut hasil karya anak terlihat “bagus” menurut standar orang dewasa.',
      'Terlalu banyak memakai lembar mewarnai cetak (coloring sheet) dibanding kertas kosong untuk ekspresi bebas.',
      'Membuang semua karya anak tanpa sempat berdiskusi atau mendokumentasikan ceritanya.',
    ],
    bestForChild: [
      'Sangat imajinatif, penuh ide tak terduga, dan senang berkreasi dengan tangan.',
      'Mudah tertarik pada topik mendalam (misalnya terus bertanya soal dinosaurus atau kereta).',
      'Lebih ekspresif lewat menggambar atau membangun sesuatu daripada sekadar menjawab soal.',
    ],
    furtherReading: [
      { title: 'The Hundred Languages of Children', note: 'Buku rujukan utama tentang filosofi Reggio Emilia dari sumber aslinya.' },
      { title: 'Loose Parts — Lisa Daly & Miriam Beloglovsky', note: 'Ratusan inspirasi permainan terbuka dari barang sekitar.' },
      { title: 'Atelierista di Rumah', note: 'Konsep ruang berkarya sederhana penuh cahaya dan bahan eksplorasi.' },
    ],
    extraActivities: [
      {
        id: 'reg_7',
        ageBand: '0-2',
        title: 'Mencap dengan Sayuran (Potato/Okra Stamp)',
        area: 'Ekspresi Seni',
        duration: '15 menit',
        materials: 'Potongan kentang/wortel, cat aman anak atau pewarna alami, kertas',
        steps: [
          'Potong ujung sayur lalu celupkan sedikit ke warna aman anak.',
          'Tekan di atas kertas dan ajak anak melihat pola unik yang muncul.',
          'Ulangi bebas sambil menyebut warna dan bunyi “tap, tap!”.',
        ],
        benefit: 'Mengenal pola, tekstur alam, dan genggaman motorik kasar-halus.',
      },
      {
        id: 'reg_8',
        ageBand: '2-4',
        title: 'Pola Mandala dari Tutup Botol & Batu',
        area: 'Loose Parts & Estetika',
        duration: '15 menit',
        materials: 'Tutup botol beragam warna, daun kecil, batu halus, kancing besar',
        steps: [
          'Mulai letakkan satu benda di tengah meja sebagai pusat lingkaran.',
          'Ajak anak menambahkan lingkaran di sekelilingnya sesuai seleranya.',
          'Foto hasilnya dari atas sebelum membereskan bersama.',
        ],
        benefit: 'Melatih simetri, keseimbangan visual, fokus tenang, dan seni.',
      },
      {
        id: 'reg_9',
        ageBand: '4-6',
        title: 'Membuat Buku Cerita Karya Sendiri',
        area: '100 Bahasa & Literasi',
        duration: '30 menit',
        materials: '4 lembar kertas dilipat dua, tali pita, spidol warna',
        steps: [
          'Biarkan anak menciptakan tokoh dan jalan cerita 4 halaman.',
          'Anak menggambar tiap halaman, lalu orang tua menuliskan kalimat ceritanya persis seperti ucapan anak.',
          'Bacakan buku tersebut bersama anggota keluarga di malam hari.',
        ],
        benefit: 'Membentuk rasa percaya diri sebagai “penulis kecil” dan melatih alur cerita.',
      },
    ],
  },
  waldorf: {
    historySummary:
      'Pendidikan Waldorf (Steiner) dimulai di Stuttgart, Jerman pada tahun 1919 dan berkembang pesat di Austria serta seluruh dunia. Pendekatan ini memandang perkembangan anak secara utuh: Kepala (pikiran), Hati (perasaan), dan Tangan (kemauan/karya) melalui irama kehidupan yang hangat.',
    screenTimePolicy: 'Sangat dihindari pada usia dini (0–6) demi melindungi imajinasi',
    calistungApproach: 'Menunda akademik kaku; utamakan bahasa lisan, dongeng & kesiapan fisik',
    bestForParent: 'Mendambakan suasana rumah hangat, tenang, minim layar & penuh tradisi',
    ageRoadmap: [
      { range: '0–2 Tahun', focus: 'Lingkungan lembut, hangat, ritme makan–tidur yang tenang, serta keteladanan gerak orang tua.' },
      { range: '2–4 Tahun', focus: 'Meniru pekerjaan rumah, lagu transisi, mainan kain polos/kayu, dan dongeng sederhana berulang.' },
      { range: '4–6 Tahun', focus: 'Karya tangan bermakna (menjahit jelujur aman, membuat roti), melukis cat air basah, dan drama dongeng.' },
    ],
    mythsVsFacts: [
      {
        myth: 'Waldorf melarang semua mainan modern dan teknologi selamanya.',
        fact: 'Pada usia 0–6, Waldorf hanya menjaga agar sensori dan imajinasi anak tumbuh kuat dulu sebelum diperkenalkan layar.',
      },
      {
        myth: 'Anak Waldorf jadi sulit memahami dunia nyata.',
        fact: 'Justru mereka sangat sering memasak, berkebun, membersihkan, dan merakit benda nyata dengan tangan sendiri.',
      },
      {
        myth: 'Harus bisa main harpa atau piano untuk menerapkan Waldorf.',
        fact: 'Suara hangat orang tua menyanyikan lagu sederhana sudah menjadi musik paling indah bagi telinga anak.',
      },
    ],
    magicPhrases: [
      { avoid: '“Cepat bereskan sekarang!”', tryInstead: '“🎶 Mari kita pulang, mainan tidur di keranjang...” (nyanyian transisi)' },
      { avoid: '“Nonton dulu supaya diam.”', tryInstead: '“Dengarkan yuk, Bunda punya cerita kelinci kecil yang pergi ke bukit.”' },
      { avoid: '“Main yang benar seperti contoh di kotak!”', tryInstead: '“Kain ini bisa jadi selimut bayi, sungai, atau sayap burung—terserah kamu!”' },
    ],
    commonMistakes: [
      'Menjelaskan alasan logis yang terlalu panjang saat anak usia balita sedang tantrum.',
      'Sering mengganti jadwal rutinitas harian secara mendadak tanpa tanda transisi yang lembut.',
      'Memilih mainan penuh lampu dan suara otomatis yang mengambil alih peran imajinasi anak.',
    ],
    bestForChild: [
      'Mudah terstimulasi berlebihan oleh suara keras, layar cepat, atau keramaian.',
      'Suka sekali didongengi, bernyanyi, dan memeluk boneka kain lembut.',
      'Menikmati kegiatan tangan tenang seperti meremas adonan dan melukis.',
    ],
    furtherReading: [
      { title: 'Simplicity Parenting — Kim John Payne', note: 'Panduan menyederhanakan mainan, jadwal, dan ritme rumah.' },
      { title: 'Heaven on Earth — Sharifa Oppenheimer', note: 'Cara membangun kehangatan dan tradisi keluarga ala Waldorf.' },
      { title: 'Ritme Napas Harian', note: 'Keseimbangan aktivitas aktif (keluar) dan aktivitas tenang (masuk).' },
    ],
    extraActivities: [
      {
        id: 'wal_7',
        ageBand: '0-2',
        title: 'Ayunan Kain Lembut & Nyanyian Tidur',
        area: 'Ritme & Kelekatan',
        duration: '10 menit',
        materials: 'Selimut/gendongan kain lembut, suara tenang orang tua',
        steps: [
          'Duduk tenang sambil mengayun pelan mengikuti irama napas teratur.',
          'Senandungkan melodi lembut yang sama setiap menjelang tidur.',
          'Redupkan cahaya kamar secara bertahap sebagai sinyal alami beristirahat.',
        ],
        benefit: 'Menenangkan sistem saraf anak dan memperbaiki kualitas tidur malam.',
      },
      {
        id: 'wal_8',
        ageBand: '2-4',
        title: 'Meronce Manik Kayu / Pasta Besar',
        area: 'Karya Tangan & Fokus',
        duration: '15 menit',
        materials: 'Tali katun kaku ujungnya, pasta pipa (penne) atau manik kayu besar',
        steps: [
          'Ikat satu ujung tali pada manik pembatas agar tidak jatuh.',
          'Tunjukkan cara memasukkan pasta pelan sambil bersenandung.',
          'Jadikan gelang cantik atau hiasan meja makan keluarga.',
        ],
        benefit: 'Melatih kesabaran, koordinasi dua tangan, dan rasa bangga berkarya.',
      },
      {
        id: 'wal_9',
        ageBand: '4-6',
        title: 'Meja Musim & Cerita Alam',
        area: 'Tradisi & Kepekaan Alam',
        duration: '20 menit',
        materials: 'Kain alas warna cerah/lembut, daun gugur, bunga, kerang, batu',
        steps: [
          'Pilih 1 sudut meja kecil untuk dihias sesuai cuaca minggu ini (hujan/cerah).',
          'Ajak anak meletakkan temuan alam kecilnya di atas kain alas.',
          'Buat cerita pendek tentang hewan atau peri kecil yang tinggal di meja itu.',
        ],
        benefit: 'Menumbuhkan rasa kagum pada pergantian alam, ketenangan, dan rasa syukur.',
      },
    ],
  },
  singapore_math: {
    historySummary:
      'Dikembangkan Kementerian Pendidikan Singapura sejak awal 1980-an dengan menggabungkan teori psikologi belajar Jerome Bruner (Concrete–Pictorial–Abstract) serta latihan pemecahan masalah visual. Metode ini mengantar Singapura konsisten menjadi salah satu negara terbaik dunia dalam literasi matematika.',
    screenTimePolicy: 'Utamakan manipulasi benda nyata & gambar kertas; aplikasi hanya pelengkap',
    calistungApproach: 'Fokus penguasaan konsep angka mendalam (mastery), bukan hafalan cepat',
    bestForParent: 'Ingin anak paham matematika sejak dini tanpa takut atau menghafal buta',
    ageRoadmap: [
      { range: '0–2 Tahun', focus: 'Korespondensi satu-ke-satu, konsep penuh–kosong, besar–kecil, dan lagu berhitung jari.' },
      { range: '2–4 Tahun', focus: 'Subitizing (mengenali jumlah 1–4 sekejap), Ten-Frame sederhana, pola warna, dan membandingkan panjang.' },
      { range: '4–6 Tahun', focus: 'Number Bonds (kombinasi angka sampai 10), penjumlahan–pengurangan visual, serta Mini Bar Model soal cerita.' },
    ],
    mythsVsFacts: [
      {
        myth: 'Singapore Math berarti banyak sekali soal hitung berlembar-lembar.',
        fact: 'Justru lebih sedikit soal, namun tiap soal mengajak anak memahami “mengapa” lewat benda dan gambar.',
      },
      {
        myth: 'Anak yang belajar Singapore Math tidak boleh pakai jari atau benda.',
        fact: 'Tahap Concrete (jari, buah, kancing, blok) adalah fondasi WAJIB sebelum beralih ke gambar dan angka.',
      },
      {
        myth: 'Hanya cocok untuk anak yang sudah masuk SD.',
        fact: 'Konsep Number Sense dini (subitizing, ten-frame, number bond) sangat mudah dan seru dimainkan sejak usia 2–6 tahun.',
      },
    ],
    magicPhrases: [
      { avoid: '“Ayo hafalkan saja: 3 + 4 itu 7!”', tryInstead: '“Yuk kita taruh 3 kancing di kiri dan 4 di kanan. Bagaimana cara menghitungnya?”' },
      { avoid: '“Salah, bukan itu angkanya.”', tryInstead: '“Boleh tunjukkan ke Bunda bagaimana kamu mendapatkan angka itu?”' },
      { avoid: '“Ini soal cerita susah, tunggu besar dulu.”', tryInstead: '“Ayo kita gambar kotaknya dulu biar ceritanya jadi kelihatan jelas!”' },
    ],
    commonMistakes: [
      'Melompati tahap Concrete dan Pictorial sehingga anak hanya menghafal simbol tanpa mengerti nilainya.',
      'Terburu-buru mengenalkan angka 1–100 sebelum anak benar-benar paham makna mendalam angka 1–10.',
      'Membahas soal dengan nada tegang saat anak salah menebak.',
    ],
    bestForChild: [
      'Suka permainan pola, balok bangunan, dadu, dan teka-teki visual.',
      'Sering bingung jika hanya melihat deretan angka di atas kertas putih.',
      'Menyukai tantangan kecil bertahap yang terasa seperti permainan logika.',
    ],
    furtherReading: [
      { title: 'Why Before How — Jana Hazekamp', note: 'Memahami kekuatan metode visual Singapore Math untuk orang tua.' },
      { title: 'Pendekatan CPA (Jerome Bruner)', note: 'Tiga tahap emas belajar matematika: Concrete → Pictorial → Abstract.' },
      { title: 'Number Sense Routines', note: 'Latihan 5 menit harian seperti subitizing dan memecah bilangan.' },
    ],
    extraActivities: [
      {
        id: 'sg_7',
        ageBand: '0-2',
        title: 'Memasukkan Bola ke Kotak (In & Out)',
        area: 'Concrete · Konsep Tambah/Kurang',
        duration: '10 menit',
        materials: '1 mangkuk besar dan 3 bola lembut',
        steps: [
          'Masukkan 1 bola sambil ucap “satu”, tambah 1 lagi “jadi dua”.',
          'Keluarkan 1 bola sambil ucap “diambil satu, tinggal satu”.',
          'Biarkan anak memegang kendali memasukkan dan mengeluarkan bola.',
        ],
        benefit: 'Menanamkan rasa awal penambahan dan pengurangan secara alami.',
      },
      {
        id: 'sg_8',
        ageBand: '2-4',
        title: 'Mengukur Panjang dengan Balok/Lego',
        area: 'Pengukuran Non-Standar',
        duration: '15 menit',
        materials: '10 balok ukuran sama, sendok, buku, dan sandal',
        steps: [
          'Ajak anak menyejajarkan balok di samping sendok untuk mengukur panjangnya.',
          'Hitung bersama: “Sendok ini panjangnya 5 balok!”.',
          'Bandingkan dengan buku: mana yang membutuhkan lebih banyak balok?',
        ],
        benefit: 'Mengenalkan pengukuran panjang dan perbandingan angka tanpa penggaris.',
      },
      {
        id: 'sg_9',
        ageBand: '4-6',
        title: 'Membuat Angka 10 dengan Kartu Pasangan',
        area: 'Number Bonds to 10',
        duration: '15 menit',
        materials: 'Kartu angka 1 sampai 9 (boleh tulis tangan di kertas bekas)',
        steps: [
          'Sebar kartu menghadap atas di lantai.',
          'Ajak anak mencari pasangan kartu yang jika digabung tepat menjadi 10 (1+9, 2+8, 3+7, 4+6, 5+5).',
          'Cek kebenarannya bersama memakai jari tangan (total 10 jari).',
        ],
        benefit: 'Kunci emas berhitung mental cepat saat masuk jenjang sekolah dasar.',
      },
    ],
  },
};

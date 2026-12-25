import {
  OLDER_ACTIVITY_POOLS,
  OLDER_DAILY_SCHEDULES,
  OLDER_SCHEDULE_AGE_OPTIONS,
} from './yearlyScheduleOlderData';

export type ScheduleAgeGroup = '1-2' | '2-3' | '3-4' | '5-6' | '7-8' | '9-10';
export type DailySlotKind = 'bonding' | 'aktif' | 'tenang' | 'makan' | 'istirahat' | 'kreatif';
export type DayName = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';

export const DAY_NAMES: DayName[] = [
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
  'Minggu',
];

export const SCHEDULE_AGE_OPTIONS: {
  id: ScheduleAgeGroup;
  label: string;
  subtitle: string;
  sessionTarget: string;
  napNote: string;
  toneBg: string;
  toneText: string;
  accentBg: string;
}[] = [
  {
    id: '1-2',
    label: '1–2 Tahun',
    subtitle: 'Eksplorasi Awal & Sensori',
    sessionTarget: '10–15 menit per sesi main',
    napNote: '1–2× tidur siang · Fokus gerak & bonding hangat',
    toneBg: 'bg-[#E0F2FE]',
    toneText: 'text-[#075985]',
    accentBg: 'bg-[#0284C7]',
  },
  {
    id: '2-3',
    label: '2–3 Tahun',
    subtitle: 'Batita Aktif & Kosakata',
    sessionTarget: '15–20 menit per sesi main',
    napNote: '1× tidur siang · Fokus mandiri, bicara & pura-pura',
    toneBg: 'bg-[#FEF9C3]',
    toneText: 'text-[#854D0E]',
    accentBg: 'bg-[#CA8A04]',
  },
  {
    id: '3-4',
    label: '3–4 Tahun',
    subtitle: 'Pra-Sekolah Kreatif',
    sessionTarget: '20–30 menit per sesi main',
    napNote: 'Istirahat tenang/tidur siang · Fokus logika, seni & adab',
    toneBg: 'bg-[#ECFDF5]',
    toneText: 'text-[#065F46]',
    accentBg: 'bg-[#059669]',
  },
  ...OLDER_SCHEDULE_AGE_OPTIONS,
];

export interface DailySlot {
  id: string;
  time: string;
  title: string;
  kind: DailySlotKind;
  summary: string;
  momDadTip: string;
  antiBoredomTip: string;
  linksToPlayPlan?: boolean;
}

export const DAILY_SCHEDULES: Record<ScheduleAgeGroup, DailySlot[]> = {
  '1-2': [
    {
      id: 'd12_1',
      time: '06.30–07.30',
      title: 'Bangun, Peluk Pagi & Sapa Matahari',
      kind: 'bonding',
      summary: 'Pelukan 8 detik, salam ceria, buka jendela, dan doa pagi singkat.',
      momDadTip: 'Tatap mata dan sebut nama anak dengan lembut agar mood pagi stabil.',
      antiBoredomTip: 'Ganti lagu pagi tiap beberapa hari atau main cilukba tirai jendela.',
    },
    {
      id: 'd12_2',
      time: '07.30–08.30',
      title: 'Sarapan Bergizi & Latihan Minum Gelas',
      kind: 'makan',
      summary: 'Sarapan hangat tanpa layar; biarkan anak memegang sendok atau potongan buah sendiri.',
      momDadTip: 'Ajak anak menunjuk warna makanan di piringnya.',
      antiBoredomTip: 'Gunakan mangkuk berbeda atau bentuk potongan buah yang lucu (bintang/stik).',
    },
    {
      id: 'd12_3',
      time: '08.30–09.30',
      title: 'Main Aktif Pagi & Cahaya Matahari',
      kind: 'aktif',
      summary: 'Jalan pagi di teras/halaman, dorong bola lembut, atau rintangan bantal aman.',
      momDadTip: 'Biarkan anak bergerak bebas tanpa terlalu sering dibatasi.',
      antiBoredomTip: 'Ambil rute baru tiap hari: lihat pot bunga, bayangan daun, atau burung lewat.',
      linksToPlayPlan: true,
    },
    {
      id: 'd12_4',
      time: '09.30–10.30',
      title: 'Camilan Sehat & Tidur Siang Pertama',
      kind: 'istirahat',
      summary: 'Buah lembut atau yogurt, lalu istirahat/tidur pagi bila anak tampak mengucek mata.',
      momDadTip: 'Untuk usia 18–24 bulan yang sudah 1× tidur siang, ubah jadi main tenang di karpet.',
      antiBoredomTip: 'Gunakan boneka lembut favorit sebagai tanda waktu tenang.',
    },
    {
      id: 'd12_5',
      time: '10.30–11.30',
      title: 'Sesi Main Inti Bersama MomDad (Sensori)',
      kind: 'kreatif',
      summary: 'Ikuti 1 aktivitas harian dari Jadwal Mingguan selama 10–15 menit penuh hadir.',
      momDadTip: 'Simpan HP sejenak dan berhenti ketika anak masih terlihat senang.',
      antiBoredomTip: 'Jika anak bosan di menit ke-5, simpan mainannya dan pindah ke aktivitas air/musik.',
      linksToPlayPlan: true,
    },
    {
      id: 'd12_6',
      time: '11.30–12.30',
      title: 'Makan Siang & Main Bebas Tenang',
      kind: 'makan',
      summary: 'Makan siang keluarga lalu menyusun 2–3 balok atau membalik buku bergambar.',
      momDadTip: 'Ucapkan terima kasih saat anak mencoba menyuap sendiri.',
      antiBoredomTip: 'Rotasi 1 buku baru setiap 3 hari agar anak selalu penasaran.',
    },
    {
      id: 'd12_7',
      time: '12.30–14.30',
      title: 'Tidur Siang Nyenyak',
      kind: 'istirahat',
      summary: 'Kamar redup sejuk, senandung lembut, dan rutinitas penenang yang konsisten.',
      momDadTip: 'Hindari aktivitas kejar-kejaran 20 menit sebelum jam tidur siang.',
      antiBoredomTip: 'Putar suara hujan pelan atau nina bobo lembut sebagai transisi.',
    },
    {
      id: 'd12_8',
      time: '15.00–16.30',
      title: 'Snack Sore, Main Musik & Udara Segar',
      kind: 'aktif',
      summary: 'Main drum panci lembut, joget ceria, lalu siram tanaman sore di halaman.',
      momDadTip: 'Ajak anak meniru bunyi hewan, mobil, dan tepuk tangan berirama.',
      antiBoredomTip: 'Ganti alat musik dadakan: sendok kayu, botol beras, atau selendang menari.',
    },
    {
      id: 'd12_9',
      time: '16.30–17.30',
      title: 'Rapi Bareng, Mandi Air Hangat & Main Air',
      kind: 'bonding',
      summary: 'Masukkan 3 mainan ke keranjang bersama, lalu mandi hangat dengan mainan cangkir.',
      momDadTip: 'Jadikan beres-beres seperti permainan “mainannya mau bobo”.',
      antiBoredomTip: 'Tambahkan saringan dapur saat mandi agar air turun seperti hujan.',
    },
    {
      id: 'd12_10',
      time: '18.00–20.00',
      title: 'Makan Malam, Doa & Dongeng Pengantar Tidur',
      kind: 'tenang',
      summary: 'Makan malam santai, sikat gigi ceria, peluk hangat, dan 1 buku pendek sebelum tidur.',
      momDadTip: 'Ucapkan 1 kalimat afirmasi positif: “Terima kasih sudah jadi anak ceria hari ini.”',
      antiBoredomTip: 'Ubah suara tokoh binatang saat membaca buku agar anak selalu tertawa.',
    },
  ],
  '2-3': [
    {
      id: 'd23_1',
      time: '06.30–07.30',
      title: 'Bangun, Merapikan Bantal & Sapa Pagi',
      kind: 'bonding',
      summary: 'Salam, doa pagi, buka tirai, dan bantu menarik selimut bersama.',
      momDadTip: 'Beri 2 pilihan ringan (“Pakai kaos biru atau kuning?”) agar anak merasa dihargai.',
      antiBoredomTip: 'Jadikan bangun tidur misi kecil: “Ayo cari di mana bersembunyinya matahari!”',
    },
    {
      id: 'd23_2',
      time: '07.30–08.30',
      title: 'Sarapan Mandiri & Cuci Tangan',
      kind: 'makan',
      summary: 'Latih makan sendiri, minum dari gelas, lalu antar piring plastik ke meja dapur.',
      momDadTip: 'Hindari gawai di meja makan agar kosakata anak berkembang pesat.',
      antiBoredomTip: 'Ajak menebak nama bahan makanan: “Ini wortel oranye yang renyah!”',
    },
    {
      id: 'd23_3',
      time: '08.30–09.30',
      title: 'Main Gerak & Eksplorasi Outdoor',
      kind: 'aktif',
      summary: 'Lompat katak, menendang bola, bersepeda dorong, atau berburu daun di halaman.',
      momDadTip: 'Ganti peringatan “Hati-hati!” dengan “Cek pijakan kakimu ya.”',
      antiBoredomTip: 'Ganti tantangan gerak: jalan jinjit, mundur pelan, atau melompati garis kapur.',
    },
    {
      id: 'd23_4',
      time: '09.30–10.15',
      title: 'Sesi Main Inti MomDad (Tema Mingguan)',
      kind: 'kreatif',
      summary: 'Mainkan aktivitas hari ini dari Jadwal Mingguan selama 15–20 menit fokus penuh.',
      momDadTip: 'Ikuti alur bermain anak; jangan terburu-buru mengoreksi hasil karyanya.',
      antiBoredomTip: 'Kalau anak mulai melamun, tekan tombol “Acak Ide Lain” untuk variasi segar.',
      linksToPlayPlan: true,
    },
    {
      id: 'd23_5',
      time: '10.15–11.30',
      title: 'Snack Buah & Main Mandiri Tenang',
      kind: 'tenang',
      summary: 'Buah potong, lalu waktu main sendiri dengan kotak rotasi (balok/boneka/puzzle kayu).',
      momDadTip: 'Sediakan maksimal 3 jenis mainan terbuka supaya anak betah dan fokus.',
      antiBoredomTip: 'Tukar 1 kotak mainan dengan kotak yang disimpan tiap Senin pagi.',
    },
    {
      id: 'd23_6',
      time: '11.30–12.30',
      title: 'Makan Siang & Transisi Cerita',
      kind: 'makan',
      summary: 'Makan siang bersama lalu baca 1–2 cerita pendek untuk menurunkan tempo energi.',
      momDadTip: 'Tanyakan 1 pertanyaan mudah: “Kucingnya lagi senang atau sedih ya?”',
      antiBoredomTip: 'Biarkan anak menunjuk benda tersembunyi di ilustrasi buku.',
    },
    {
      id: 'd23_7',
      time: '12.30–14.30',
      title: 'Tidur Siang & Istirahat Tenang',
      kind: 'istirahat',
      summary: 'Tidur siang 1,5–2 jam agar emosi sore hari tetap ceria dan tidak mudah tantrum.',
      momDadTip: 'Jika menolak tidur, cukup istirahat santai 30 menit dengan buku dan pelukan.',
      antiBoredomTip: 'Gunakan aba-aba lembut 5 menit sebelum naik ke tempat tidur.',
    },
    {
      id: 'd23_8',
      time: '15.00–16.30',
      title: 'Snack Sore & Main Peran / Kreatif',
      kind: 'kreatif',
      summary: 'Warung-warungan, dapur kardus, plastisin buatan rumah, atau mewarnai bebas.',
      momDadTip: 'Biarkan anak jadi “koki” atau “dokter” dan orang tua menjadi pelanggannya.',
      antiBoredomTip: 'Selipkan 1 alat dapur aman baru (corong/centong/spons) agar ide langsung meledak!',
      linksToPlayPlan: true,
    },
    {
      id: 'd23_9',
      time: '16.30–17.30',
      title: 'Osoji 10 Menit & Mandi Sore',
      kind: 'bonding',
      summary: 'Beres-beres mainan sambil menyanyi, menyusun sandal, lalu mandi bersih.',
      momDadTip: 'Fokus pada kerjasama ceria, bukan kerapian sempurna ala orang dewasa.',
      antiBoredomTip: 'Pasang lagu berdurasi 3 menit: “Ayo kita selesaikan sebelum lagunya habis!”',
    },
    {
      id: 'd23_10',
      time: '18.00–20.30',
      title: 'Makan Malam, Syukur & Dongeng Malam',
      kind: 'tenang',
      summary: 'Makan malam, sikat gigi, obrolan “hal paling seru hari ini”, doa & tidur.',
      momDadTip: 'Ceritakan 1 hal kecil yang membuat MomDad bangga pada usahanya hari ini.',
      antiBoredomTip: 'Ajak anak menambahkan 1 tokoh lucu di dongeng sebelum tidur.',
    },
  ],
  '3-4': [
    {
      id: 'd34_1',
      time: '06.30–07.30',
      title: 'Bangun, Sholat/Doa Pagi & Mandiri Berpakaian',
      kind: 'bonding',
      summary: 'Rapikan selimut, pakai baju sendiri, minum air putih, dan sarapan keluarga.',
      momDadTip: 'Apresiasi usaha mandiri anak saat berhasil mengancing atau memakai celana.',
      antiBoredomTip: 'Gunakan tantangan ramah: “Coba cek apakah baju ini menghadap depan atau belakang?”',
    },
    {
      id: 'd34_2',
      time: '07.30–08.30',
      title: 'Sarapan Bergizi & Asisten Dapur Kecil',
      kind: 'makan',
      summary: 'Bantu menaruh sendok di meja makan dan mengupas pisang/telur rebus sendiri.',
      momDadTip: 'Ajak menghitung berapa piring dan gelas yang dibutuhkan hari ini.',
      antiBoredomTip: 'Sesekali buat “piring pelangi” berisi 3 warna buah & sayur berbeda.',
    },
    {
      id: 'd34_3',
      time: '08.30–09.30',
      title: 'Olahraga Ceria & Waktu Alam Pagi',
      kind: 'aktif',
      summary: 'Lari kecil, engklek angka, lempar-tangkap bola, atau menjelajah tanaman sekitar.',
      momDadTip: 'Gerak aktif pagi meningkatkan fokus anak saat sesi kreatif berikutnya.',
      antiBoredomTip: 'Ubah halaman menjadi “hutan petualangan” atau “lintasan roket”.',
    },
    {
      id: 'd34_4',
      time: '09.30–10.30',
      title: 'Sesi Main Inti MomDad (Plan–Do–Review)',
      kind: 'kreatif',
      summary: 'Tanya rencana main (Plan), lakukan aktivitas mingguan 20–30 menit (Do), ceritakan hasil (Review).',
      momDadTip: 'Gunakan pertanyaan terbuka: “Menurutmu bagaimana cara membuatnya lebih kuat?”',
      antiBoredomTip: 'Padukan aktivitas meja dengan gerak berdiri agar anak tidak merasa seperti sekolah kaku.',
      linksToPlayPlan: true,
    },
    {
      id: 'd34_5',
      time: '10.30–11.45',
      title: 'Snack Sehat & Proyek Kreatif Mandiri',
      kind: 'tenang',
      summary: 'Menggunting kertas garis lurus, origami mudah, balok konstruksi, atau puzzle 6–12 keping.',
      momDadTip: 'Jangan ikut mengambil alih karya anak walau terlihat miring.',
      antiBoredomTip: 'Beri 1 bahan daur ulang baru (gulungan tisu/kardus bekas/tutup botol).',
    },
    {
      id: 'd34_6',
      time: '11.45–13.00',
      title: 'Makan Siang & Waktu Baca / Cerita Islami',
      kind: 'makan',
      summary: 'Makan siang tenang, lanjut kisah teladan nabi/fabel atau doa pendek 5 menit.',
      momDadTip: 'Diskusikan pesan kebaikan singkat di akhir cerita.',
      antiBoredomTip: 'Gantian biarkan anak yang menceritakan ulang gambar di halaman terakhir.',
    },
    {
      id: 'd34_7',
      time: '13.00–14.30',
      title: 'Tidur Siang / Waktu Hening (Quiet Time)',
      kind: 'istirahat',
      summary: 'Tidur siang atau istirahat tenang di kamar redup (dengar audio cerita/menggambar santai).',
      momDadTip: 'Tubuh dan otak butuh jeda hening di tengah hari agar tetap kreatif.',
      antiBoredomTip: 'Sediakan keranjang khusus “Buku & Mainan Tenang” untuk waktu hening.',
    },
    {
      id: 'd34_8',
      time: '15.00–16.30',
      title: 'Snack Sore, Eksperimen Ringan & Permainan',
      kind: 'aktif',
      summary: 'Sains dapur, permainan tradisional (engklek/congklak), atau sesi Taman Game Edukasi terpantau.',
      momDadTip: 'Jika memakai layar/game edukasi, dampingi bersama maksimal 15–20 menit.',
      antiBoredomTip: 'Pindah lokasi main: dari ruang tamu ke teras atau bawah pohon!',
      linksToPlayPlan: true,
    },
    {
      id: 'd34_9',
      time: '16.30–17.30',
      title: 'Tugas Rumah Kecil (Osoji) & Mandi Sore',
      kind: 'bonding',
      summary: 'Menyiram tanaman, melipat saputangan, merapikan mainan, dan mandi bersih.',
      momDadTip: 'Beri peran kebanggaan sebagai “kapten kerapian” atau “penjaga tanaman”.',
      antiBoredomTip: 'Ubah tugas menjadi misi waktu singkat yang seru tanpa nada marah.',
    },
    {
      id: 'd34_10',
      time: '18.00–20.30',
      title: 'Makan Malam, Refleksi & Tidur Nyenyak',
      kind: 'tenang',
      summary: 'Obrolan keluarga tanpa layar, sikat gigi mandiri, doa malam, dan tidur cukup.',
      momDadTip: 'Tanyakan: “1 hal yang membuatmu senang hari ini apa? Besok mau main apa?”',
      antiBoredomTip: 'Buat malam spesial Jumat/Sabtu: dongeng senter bayangan di dinding kamar!',
    },
  ],
  ...OLDER_DAILY_SCHEDULES,
};

export interface YearlyMonthTheme {
  month: number;
  label: string;
  title: string;
  emoji: string;
  focus: string;
  materials: string;
  weekTitles: string[];
}

export const YEARLY_MONTH_THEMES: YearlyMonthTheme[] = [
  {
    month: 1,
    label: 'Bulan 1',
    title: 'Kenal Diri, Tubuh & Emosi',
    emoji: '😊',
    focus: 'Rasa aman, mengenali bagian tubuh, ekspresi perasaan & ikatan hangat keluarga.',
    materials: 'Cermin aman, bantal lembut, foto keluarga, kertas gambar wajah',
    weekTitles: [
      'Halo Tubuh Hebatku',
      'Senyum, Kaget & Peluk Hangat',
      'Tangan & Kakiku yang Aktif',
      'Cerita Cermin & Nama-Nama Indah',
    ],
  },
  {
    month: 2,
    label: 'Bulan 2',
    title: 'Rumah Hangat & Keluarga',
    emoji: '🏡',
    focus: 'Kemandirian ruang rumah, merapikan barang, mengenal anggota keluarga & sopan santun.',
    materials: 'Kain lap kecil, kaus kaki bersih, wadah plastik, album foto',
    weekTitles: [
      'Sudut Favorit di Rumah',
      'Asisten Kecil Ayah & Bunda',
      'Foto & Kisah Keluarga Tersayang',
      'Pekan Rapikan Mainan Ceria',
    ],
  },
  {
    month: 3,
    label: 'Bulan 3',
    title: 'Warna, Bentuk & Cahaya',
    emoji: '🌈',
    focus: 'Persepsi visual, warna dasar, bentuk 2D, dan eksplorasi bayangan cahaya.',
    materials: 'Senter, bola warna, tutup botol warna-warni, kertas lipat',
    weekTitles: [
      'Berburu Merah, Kuning & Biru',
      'Lingkaran, Kotak & Segitiga',
      'Pesta Cahaya & Bayangan Dinding',
      'Pelangi dari Benda di Rumah',
    ],
  },
  {
    month: 4,
    label: 'Bulan 4',
    title: 'Hewan Sahabat & Suara',
    emoji: '🐾',
    focus: 'Meniru gerak & suara hewan, kasih sayang makhluk hidup, dan kosakata bilingual.',
    materials: 'Boneka/figur hewan, buku gambar satwa, selendang',
    weekTitles: [
      'Hewan Peliharaan & Kucing Lucu',
      'Suara Hewan di Kebun & Peternakan',
      'Hewan Laut yang Berenang',
      'Burung Terbang & Kupu-Kupu',
    ],
  },
  {
    month: 5,
    label: 'Bulan 5',
    title: 'Kebun, Daun & Alam Pagi',
    emoji: '🌿',
    focus: 'Sensori luar ruang, merawat tanaman, tekstur daun, batu & sinar matahari.',
    materials: 'Pot kecil, biji kacang hijau, kapas, daun gugur, batu halus',
    weekTitles: [
      'Sentuh Daun, Tanah & Rumput',
      'Menanam Biji Kacang Hijau',
      'Harta Karun Taman & Halaman',
      'Sahabat Pohon & Serangga Kecil',
    ],
  },
  {
    month: 6,
    label: 'Bulan 6',
    title: 'Dapur Sehat, Buah & Sayur',
    emoji: '🥕',
    focus: 'Menghargai makanan (Shokuiku), mencuci/mengupas mandiri, dan aroma rempah dapur.',
    materials: 'Buah segar, sayur, sendok kayu, baskom air, bumbu aroma',
    weekTitles: [
      'Warna-Warni Buah Segar',
      'Tebak Aroma Rempah & Dapur',
      'Koki Cilik Cuci & Kupas',
      'Piknik Camilan Sehat Keluarga',
    ],
  },
  {
    month: 7,
    label: 'Bulan 7',
    title: 'Air, Cuaca & Eksperimen Ringan',
    emoji: '💧',
    focus: 'Sains sebab-akibat sederhana, menuang air, tenggelam–mengapung & mengenal cuaca.',
    materials: 'Baskom air, corong, saringan dapur, sendok takar, es batu',
    weekTitles: [
      'Main Tuang, Corong & Saringan',
      'Tenggelam atau Mengapung?',
      'Cerah, Berawan & Rintik Hujan',
      'Sihir Es Batu & Campur Warna',
    ],
  },
  {
    month: 8,
    label: 'Bulan 8',
    title: 'Transportasi & Gerak Seru',
    emoji: '🚂',
    focus: 'Motorik kasar, arah kanan–kiri, suara kendaraan, dan permainan jalanan kardus.',
    materials: 'Mobil mainan, lakban kertas jalanan, kardus bekas, bola',
    weekTitles: [
      'Mobil, Motor & Jalan Lakban',
      'Kereta Api Panjang di Ruang Tamu',
      'Perahu Kertas & Kapal Laut',
      'Pesawat Terbang & Roket Imajinasi',
    ],
  },
  {
    month: 9,
    label: 'Bulan 9',
    title: 'Musik, Irama & Dongeng',
    emoji: '🎵',
    focus: 'Kepekaan ritme, bahasa lisan, imajinasi dongeng & keberanian bercerita.',
    materials: 'Sendok kayu, botol beras marakas, selimut panggung, buku cerita',
    weekTitles: [
      'Alat Musik dari Dapur Rumah',
      'Lagu Gerak & Tarian Keluarga',
      'Wayang Tangan & Cerita Hewan',
      'Pekan Dongeng Sebelum Tidur',
    ],
  },
  {
    month: 10,
    label: 'Bulan 10',
    title: 'Seni Kardus & Karya Tangan',
    emoji: '🎨',
    focus: 'Kreativitas loose parts, melukis bebas, merobek/menempel & gunting aman.',
    materials: 'Kardus bersih, gulungan tisu, cat aman anak, krayon, lem',
    weekTitles: [
      'Istana & Garasi dari Kardus',
      'Mencap Sayur & Melukis Jari',
      'Kolase Kertas & Bahan Alam',
      'Pameran Galeri Karya di Dinding',
    ],
  },
  {
    month: 11,
    label: 'Bulan 11',
    title: 'Hitung Ceria, Pola & Logika',
    emoji: '🔢',
    focus: 'Number sense konkret, besar–kecil, pola warna berulang & puzzle ringan.',
    materials: 'Kancing besar, balok, wadah telur (ten-frame), dadu besar',
    weekTitles: [
      'Besar–Kecil & Penuh–Kosong',
      'Menghitung Buah & Balok Harian',
      'Pola Warna Kereta Tutup Botol',
      'Kotak Misteri & Tebak Bentuk',
    ],
  },
  {
    month: 12,
    label: 'Bulan 12',
    title: 'Profesi, Berbagi & Adab Mulia',
    emoji: '🌟',
    focus: 'Empati, berbagi, mengenal profesi sekitar, ucapan terima kasih & cinta ibadah.',
    materials: 'Mainan peran (stetoskop/buku/uang mainan), kartu ucapan buatan tangan',
    weekTitles: [
      'Dokter, Koki & Pemadam Cilik',
      'Belajar Antre & Berbagi Adil',
      'Tiga Kata Ajaib: Tolong, Maaf, Terima Kasih',
      'Misi Rahasia Kebaikan untuk Keluarga',
    ],
  },
  {
    month: 13,
    label: 'Bonus Akhir Tahun',
    title: 'Pekan Spesial & Festival Rumah',
    emoji: '🎉',
    focus: 'Menutup 1 tahun penuh dengan permainan tradisional, piknik, karya & syukur keluarga.',
    materials: 'Tikar, kapur tulis, buah potong, kertas ucapan, kain tenda',
    weekTitles: [
      'Pekan Kemah & Tenda Ruang Tamu',
      'Pekan Permainan Tradisional (Engklek & Petak Umpet)',
      'Pekan Karya Ulang Favorit Setahun',
      'Pekan Syukur, Pelukan & Rencana Baru',
    ],
  },
];

export interface YearlyWeekMeta {
  week: number;
  month: number;
  monthLabel: string;
  monthTitle: string;
  weekTitle: string;
  emoji: string;
  focus: string;
  materials: string;
}

export const YEARLY_WEEKS: YearlyWeekMeta[] = YEARLY_MONTH_THEMES.flatMap((m) =>
  m.weekTitles.map((weekTitle, idx) => ({
    week: (m.month - 1) * 4 + idx + 1,
    month: m.month,
    monthLabel: m.label,
    monthTitle: m.title,
    weekTitle,
    emoji: m.emoji,
    focus: m.focus,
    materials: m.materials,
  }))
);

export interface DayPillarMeta {
  day: DayName;
  pillar: string;
  badgeTone: string;
  durationHint: string;
}

export const DAY_PILLARS: DayPillarMeta[] = [
  { day: 'Senin', pillar: 'Gerak & Motorik', badgeTone: 'bg-[#E0F2FE] text-[#075985]', durationHint: '15–20 mnt' },
  { day: 'Selasa', pillar: 'Sensori & Tangan', badgeTone: 'bg-[#FEF9C3] text-[#854D0E]', durationHint: '12–20 mnt' },
  { day: 'Rabu', pillar: 'Bahasa & Cerita', badgeTone: 'bg-[#F3E8FF] text-[#6B21A8]', durationHint: '12–18 mnt' },
  { day: 'Kamis', pillar: 'Logika & Sains', badgeTone: 'bg-[#ECFDF5] text-[#065F46]', durationHint: '15–20 mnt' },
  { day: 'Jumat', pillar: 'Adab & Empati', badgeTone: 'bg-[#FCE7F3] text-[#9D174D]', durationHint: '10–15 mnt' },
  { day: 'Sabtu', pillar: 'Seni & Dapur', badgeTone: 'bg-[#FFEDD5] text-[#9A3412]', durationHint: '20–30 mnt' },
  { day: 'Minggu', pillar: 'Alam & Keluarga', badgeTone: 'bg-[#CCFBF1] text-[#115E59]', durationHint: '20–30 mnt' },
];

interface ActivitySeed {
  title: string;
  materials: string;
  steps: string;
  benefit: string;
}

const ACTIVITY_POOLS: Record<ScheduleAgeGroup, ActivitySeed[][]> = {
  '1-2': [
    // Senin: Gerak & Motorik
    [
      { title: 'Rintangan Bantal Empuk', materials: '2–3 bantal sofa di lantai', steps: 'Susun bantal rendah, ajak anak memanjat dan melangkah melewati sambil tersenyum.', benefit: 'Kuat otot inti & keseimbangan.' },
      { title: 'Gelinding Bola Berdua', materials: '1 bola kain/karet lembut', steps: 'Duduk berhadapan di lantai, gelindingkan bola pelan sambil menyebut nama anak.', benefit: 'Koordinasi mata–tangan & giliran.' },
      { title: 'Jalan Kucing & Katak Lucu', materials: 'Ruang karpet aman', steps: 'Tirukan jalan merangkak pelan dan lompatan kecil sambil bersuara hewan.', benefit: 'Motorik kasar & imajinasi.' },
      { title: 'Dorong Kotak Kardus Berisi Boneka', materials: 'Kardus kecil ringan & 2 boneka', steps: 'Biarkan anak mendorong “mobil boneka” keliling ruang tamu dengan aman.', benefit: 'Kekuatan dorong & percaya diri.' },
      { title: 'Menari Selendang Angin', materials: 'Kain tipis/selendang polos', steps: 'Putar lagu ceria lalu lambaikan selendang naik–turun mengikuti irama.', benefit: 'Kelenturan bahu & rasa ritme.' },
      { title: 'Berjalan di Atas Garis Lakban', materials: 'Lakban kertas lurus di lantai', steps: 'Tempel 2 meter lakban dan ajak anak melangkah mengikutinya sambil berpegangan.', benefit: 'Keseimbangan langkah dini.' },
      { title: 'Meraih Gelembung Sabun', materials: 'Air sabun aman & peniup', steps: 'Tiup beberapa gelembung dan biarkan anak mengejar serta menepuknya.', benefit: 'Fokus gerak visual & tawa ceria.' },
      { title: 'Lompat Mini dari Ubin ke Bantal', materials: '1 bantal tipis anti-selip', steps: 'Pegang kedua tangan anak saat melompat kecil bersama ke atas bantal.', benefit: 'Koordinasi lutut & keberanian.' },
    ],
    // Selasa: Sensori & Tangan
    [
      { title: 'Tarik Pita dari Toples', materials: 'Toples berlubang & 4 pita lembut', steps: 'Simpul ujung pita di dalam wadah, ajak anak menariknya satu per satu.', benefit: 'Genggaman menjepit halus.' },
      { title: 'Keranjang Harta Benda Rumah', materials: 'Sendok kayu, spons, kain lembut, mangkuk', steps: 'Duduk mengamati saat anak meraba, mengetuk, dan memasukkan benda ke keranjang.', benefit: 'Eksplorasi indra sentuh & dengar.' },
      { title: 'Melukis dengan Air di Kertas', materials: 'Mangkuk air & kuas besar', steps: 'Celup kuas ke air lalu goreskan di lantai teras atau kertas gelap.', benefit: 'Sensasi sebab-akibat tanpa berantakan.' },
      { title: 'Memasukkan Bola ke Kotak (Posting)', materials: 'Kardus berlubang & 3 bola besar', steps: 'Peragakan menjatuhkan bola ke lubang, lalu buka kotak agar anak melihat isinya.', benefit: 'Konsep object permanence.' },
      { title: 'Mencocokkan Tutup Wadah Besar', materials: '3 wadah plastik berbeda ukuran', steps: 'Buka semua tutup lalu ajak anak menempelkan kembali tutup yang pas.', benefit: 'Logika ukuran & otot tangan.' },
      { title: 'Main Spons Peras Air Hangat', materials: '2 mangkuk & 1 spons lembut', steps: 'Celupkan spons lalu peras bersama ke mangkuk satunya.', benefit: 'Kekuatan telapak & jari tangan.' },
      { title: 'Botol Beras Warna-Warni', materials: 'Botol bening tertutup rapat & beras', steps: 'Kocok botol pelan, dengarkan bunyi “srek-srek” dan amati butiran bergerak.', benefit: 'Fokus tenang & sensori audio.' },
      { title: 'Meraba Kain Halus vs Bertekstur', materials: 'Handuk, katun, satin', steps: 'Sentuhkan lembut di pipi/tangan sambil mengucapkan “halus”, “empuk”, “kasar”.', benefit: 'Kosakata sensori alami.' },
    ],
    // Rabu: Bahasa & Cerita
    [
      { title: 'Tunjuk & Sebutkan 5 Benda Sekitar', materials: 'Benda nyata di ruang tamu', steps: 'Gendong anak berkeliling sambil menunjuk dan menamai benda dengan suara jelas.', benefit: 'Tabungan kosakata harian.' },
      { title: 'Cilukba Ekspresi Perasaan', materials: 'Kain lembut / kedua tangan', steps: 'Muncul bergantian dengan wajah senang, kaget, dan mengantuk.', benefit: 'Membaca ekspresi wajah & humor.' },
      { title: 'Membaca Buku Gambar Interaktif', materials: '1 buku boardbook tebal', steps: 'Biarkan anak membalik halaman; cukup ceritakan gambar yang sedang ia tunjuk.', benefit: 'Cinta buku sejak usia dini.' },
      { title: 'Tebak Suara Hewan Lucu', materials: 'Tanpa alat — cukup suara MomDad', steps: 'Tirukan suara kucing, sapi, ayam, bebek sambil menunjuk gambar atau boneka.', benefit: 'Pendengaran & dorongan meniru kata.' },
      { title: 'Album Foto Wajah Tersayang', materials: 'Foto cetak atau album keluarga', steps: 'Tunjuk wajah Ayah, Bunda, Kakek, Nenek sambil cerita pendek penuh senyum.', benefit: 'Rasa memiliki & memori sosial.' },
      { title: 'Lagu Gerak Tangan & Bagian Wajah', materials: 'Lagu anak ceria', steps: 'Nyanyikan “Kepala Pundak” versi lambat sambil menyentuh tiap bagian bersama.', benefit: 'Pemahaman instruksi pendek.' },
      { title: 'Telepon Pura-Pura', materials: 'Sendok atau botol kecil', steps: 'Ucapkan “Halo! Apa kabar?” lalu serahkan ke telinga anak sambil tersenyum.', benefit: 'Latihan giliran berbicara.' },
      { title: 'Kotak Kejutan Bunyi', materials: 'Kantong kain & 3 mainan bersuara', steps: 'Keluarkan satu mainan pelan sambil berbisik “Apa ya ini?” untuk memicu respons.', benefit: 'Antusiasme komunikasi lisan.' },
    ],
    // Kamis: Logika & Sains
    [
      { title: 'Pilah Bola Besar vs Kecil', materials: '2 mangkuk & mainan besar/kecil', steps: 'Taruh satu contoh besar dan kecil, ajak anak mengelompokkan sisanya.', benefit: 'Dasar konsep perbandingan ukuran.' },
      { title: 'Satu Masuk, Satu Keluar', materials: 'Mangkuk besar & 3 bola lembut', steps: 'Masukkan bola sambil hitung “1, 2, 3”, keluarkan satu per satu sambil tersenyum.', benefit: 'Pengenalan awal tambah–kurang.' },
      { title: 'Main Corong & Tuang Air', materials: 'Corong kecil & cangkir air', steps: 'Tunjukkan air mengalir lewat corong ke botol bening.', benefit: 'Pemahaman sebab-akibat & gravitasi.' },
      { title: 'Tumpuk 3–4 Gelas Plastik', materials: '4 gelas plastik ringan', steps: 'Tumpuk bersama membentuk menara mini lalu tepuk tangan saat dirobohkan pelan.', benefit: 'Keseimbangan ruang & kontrol gerak.' },
      { title: 'Tebak Mainan di Balik Kain', materials: '1 mainan favorit & saputangan', steps: 'Tutup setengah bagian mainan dan tanya “Di mana mobilnya?” agar anak membuka.', benefit: 'Logika pencarian & ketekunan.' },
      { title: 'Lampu Senter di Dinding Redup', materials: '1 senter aman', steps: 'Sorot dinding dan biarkan anak mengikuti titik cahaya dengan tangan/pandangan.', benefit: 'Pelacakan visual & rasa ingin tahu.' },
      { title: 'Cocokkan Kaus Kaki Sama Warna', materials: '3 pasang kaus kaki bersih', steps: 'Pegang satu kaus kaki lalu bantu anak menemukan yang sama motifnya.', benefit: 'Dasar pengenalan pola & pasangan.' },
      { title: 'Cangkir Penuh vs Kosong', materials: '2 gelas bening & pasta besar', steps: 'Tunjukkan gelas kosong lalu isi penuh sambil berkata “kosong” dan “penuh”.', benefit: 'Konsep volume awal.' },
    ],
    // Jumat: Adab & Empati
    [
      { title: 'Pelukan 8 Detik & Bisikan Cinta', materials: 'Tanpa alat', steps: 'Peluk hangat sambil berhitung 1–8 dan bisikkan kalimat kasih sayang.', benefit: 'Rasa aman batin & regulasi emosi.' },
      { title: 'Latihan Melambai Salam & Saliman', materials: 'Tanpa alat', steps: 'Contohkan mengucap salam/assalamualaikum sambil melambai ceria tiap bertemu.', benefit: 'Kebiasaan sapaan hangat.' },
      { title: 'Memberi Minum / Memeluk Boneka', materials: '1 boneka kain lembut', steps: 'Ajak anak menyayangi, mengusap lembut, dan menyelimuti bonekanya.', benefit: 'Benih empati & kelembutan hati.' },
      { title: 'Merapikan Sandal ke Rak Rendah', materials: 'Rak sandal dekat pintu', steps: 'Taruh sandal bersama sambil bilang “Sepatunya tidur rapi ya.”', benefit: 'Kebiasaan rapi sejak langkah pertama.' },
      { title: 'Berbagi Buah ke Piring Ayah/Bunda', materials: 'Potongan buah di piring', steps: 'Minta anak memberikan 1 potong buah untuk Bunda, lalu rayakan dengan terima kasih.', benefit: 'Kegembiraan berbagi.' },
      { title: 'Senandung Doa Pendek Sebelum Makan', materials: 'Tanpa alat', steps: 'Tadahkan tangan bersama dengan nada tenang sebelum menyuap makanan.', benefit: 'Ritual syukur sejak dini.' },
      { title: 'Mengelap Tumpahan Bersama', materials: 'Kain lap lembut', steps: 'Saat air tumpah, senyum dan ajak anak ikut mengusap ringan dengan lap.', benefit: 'Tanggung jawab tanpa rasa takut.' },
      { title: 'Tepuk Terima Kasih Keluarga', materials: 'Tanpa alat', steps: 'Ucapkan terima kasih pada satu anggota keluarga sambil bertepuk tangan 3×.', benefit: 'Iklim rumah penuh syukur.' },
    ],
    // Sabtu: Seni & Dapur
    [
      { title: 'Mencuci Buah/Sayur di Baskom', materials: 'Baskom air bersih, apel/tomat', steps: 'Biarkan anak membasuh lembut buah sebelum disantap keluarga.', benefit: 'Anak lebih lahap makan buah sehat.' },
      { title: 'Mencap Tangan / Jari Cat Aman', materials: 'Cat aman anak & kertas tebal', steps: 'Celup jari ke warna lalu tekan di kertas membuat pola bunga atau hujan.', benefit: 'Ekspresi warna & sensori tangan.' },
      { title: 'Merobek Kertas Majalah Bekas', materials: 'Kertas tipis bekas & keranjang', steps: 'Biarkan anak merobek bebas jadi potongan kecil sambil menikmati suaranya.', benefit: 'Kekuatan jari kedua tangan.' },
      { title: 'Mencoret Bebas dengan Krayon Besar', materials: 'Krayon chunky & kertas lebar', steps: 'Dampingi anak menggambar garis bebas tanpa menuntut bentuk tertentu.', benefit: 'Kesiapan awal memegang alat tulis.' },
      { title: 'Mengaduk Adonan Tepung & Air', materials: 'Mangkuk, tepung, sedikit air', steps: 'Biarkan anak meremas adonan lembut seperti plastisin alami buatan rumah.', benefit: 'Koordinasi tangan & relaksasi.' },
      { title: 'Stiker Tempel Bebas di Kardus', materials: 'Stiker bulat besar & kotak', steps: 'Longgarkan ujung stiker agar anak bisa menarik dan menempelkan sendiri.', benefit: 'Presisi jari jempol–telunjuk.' },
      { title: 'Drum Panci & Sendok Kayu', materials: '2 panci terbalik & sendok kayu', steps: 'Mainkan ketukan lambat dan cepat bersama mengikuti lagu favorit.', benefit: 'Pengenalan tempo & koordinasi.' },
      { title: 'Mengupas Pisang Matang Sendiri', materials: '1 pisang matang', steps: 'Buka sedikit ujungnya lalu ajak anak menarik kulitnya sampai selesai.', benefit: 'Kemandirian makan yang membanggakan.' },
    ],
    // Minggu: Alam & Keluarga
    [
      { title: 'Piknik Tikar di Halaman Teduh', materials: 'Tikar kecil & air minum/buah', steps: 'Duduk santai mengamati bayangan daun bergerak tertiup angin pagi.', benefit: 'Menenangkan saraf & bonding alami.' },
      { title: 'Menyentuh Rumput & Daun Pagi', materials: 'Area halaman/taman aman', steps: 'Tunjukkan perbedaan tekstur daun halus, batang pohon, dan rumput hijau.', benefit: 'Kepekaan alam & pengamatan.' },
      { title: 'Bermain Bayangan di Teras', materials: 'Cahaya matahari pagi', steps: 'Lambaikan tangan bersama dan lihat bayangannya ikut bergerak di lantai.', benefit: 'Rasa takjub & humor keluarga.' },
      { title: 'Kemah Selimut Ruang Tamu', materials: 'Kursi & selimut tipis', steps: 'Buat atap kain lembut lalu masuk bersama membaca 1 buku pendek.', benefit: 'Rasa aman & imajinasi hangat.' },
      { title: 'Jalan Pagi Sapa Tetangga & Tanaman', materials: 'Sepatu nyaman / stroller', steps: 'Beri salam ramah pada lingkungan sekitar dan hitung bunga yang terlihat.', benefit: 'Keterampilan sosial & udara segar.' },
      { title: 'Menyiram Pot dengan Botol Kecil', materials: 'Botol minum berlubang kecil', steps: 'Siram pelan satu pot bunga bersama setiap akhir pekan.', benefit: 'Cinta alam sejak kecil.' },
      { title: 'Ayunan Kain Lembut Berdua', materials: 'Kain selimut kuat (2 orang tua)', steps: 'Ayun lembut anak dekat permukaan kasur sambil bernyanyi pelan.', benefit: 'Stimulasi keseimbangan vestibular.' },
      { title: 'Pesta Gelembung Sore Keluarga', materials: 'Cairan gelembung aman', steps: 'Main kejar gelembung bersama Ayah, Bunda, dan saudara.', benefit: 'Tawa lepas & energi positif.' },
    ],
  ],
  '2-3': [
    // Senin: Gerak & Motorik
    [
      { title: 'Lompat Katak ke Bantal Target', materials: '3 bantal lantai berjarak 40 cm', steps: 'Tantang anak melompat dari satu “daun teratai” ke bantal berikutnya.', benefit: 'Kekuatan kaki & koordinasi.' },
      { title: 'Menendang Bola ke Gawang Kardus', materials: 'Bola sedang & kotak kardus terbuka', steps: 'Buat gawang di ruang tamu, hitung bersama setiap gol yang masuk.', benefit: 'Keseimbangan satu kaki & fokus.' },
      { title: 'Berjalan Meniti Tali Panjang', materials: 'Tali/lakban berkelok 3 meter', steps: 'Rentangkan tangan seperti pesawat saat melangkah mengikuti garis.', benefit: 'Keseimbangan dinamis & konsentrasi.' },
      { title: 'Estafet Bawa Bola di Sendok', materials: 'Sendok makan besar & bola pingpong/jeruk', steps: 'Berjalan pelan dari sofa ke meja tanpa menjatuhkan bola.', benefit: 'Koordinasi mata–tangan & kesabaran.' },
      { title: 'Lari Pelan Saat “Hujan”, Beku Saat “Pelangi”', materials: 'Ruang kosong aman', steps: 'Ubah aba-aba suara ceria dan bergantian biarkan anak memberi komando.', benefit: 'Kontrol impuls & pendengaran.' },
      { title: 'Rintangan Terowongan Kursi', materials: '4 kursi & selimut tipis', steps: 'Merangkak melewati terowongan untuk menyelamatkan boneka di ujung sana.', benefit: 'Ketangkasan gerak & imajinasi.' },
      { title: 'Melempar Kaus Kaki ke Keranjang', materials: '5 gulungan kaus kaki & keranjang baju', steps: 'Berdiri 1 meter dari keranjang dan lempar masuk satu per satu.', benefit: 'Estimasi jarak & fokus bidik.' },
      { title: 'Tirukan Gerak 5 Hewan', materials: 'Tanpa alat', steps: 'Terbang seperti burung, jalan kepiting, lompat kanguru, merayap ular.', benefit: 'Kelenturan seluruh otot tubuh.' },
    ],
    // Selasa: Sensori & Tangan
    [
      { title: 'Menyendok Kacang / Pasta Kering', materials: '2 mangkuk, sendok, pasta pipa', steps: 'Pindahkan semua pasta dari mangkuk kiri ke kanan tanpa tumpah.', benefit: 'Kesiapan makan mandiri & fokus.' },
      { title: 'Menjepit Warna ke Pinggir Gelas', materials: 'Jepitan jemuran & cangkir plastik', steps: 'Jepitkan warna merah ke gelas merah, kuning ke gelas kuning.', benefit: 'Kekuatan otot jari menulis.' },
      { title: 'Meronce Pasta Pipa Besar', materials: 'Tali kaku ujungnya & pasta penne', steps: 'Masukkan pasta membentuk kalung/gelang cantik untuk dihadiahkan ke Bunda.', benefit: 'Koordinasi dua tangan & sabar.' },
      { title: 'Melipat Saputangan Jadi Kotak', materials: '3 saputangan/lap kecil', steps: 'Satukan dua ujung kain dan ratakan dengan telapak tangan.', benefit: 'Urutan kerja & kerapian.' },
      { title: 'Jejak Daun pada Adonan Plastisin', materials: 'Plastisin/adonan tepung & daun', steps: 'Tekan daun berurat ke adonan lalu angkat untuk melihat motif indahnya.', benefit: 'Detail pengamatan & jari kuat.' },
      { title: 'Memasukkan Kancing ke Celengan', materials: 'Kotak bercelah & kancing besar', steps: 'Selipkan kancing vertikal menggunakan tiga jari sambil berhitung.', benefit: 'Grip tripod & konsentrasi.' },
      { title: 'Botol Aroma Rempah Dapur', materials: 'Wadah kecil kopi, pandan, kayu manis', steps: 'Cium bergantian sambil menebak nama aroma bersama dengan mata tertutup.', benefit: 'Kepekaan penciuman & bahasa.' },
      { title: 'Melukis dengan Kuas Daun', materials: 'Ranting diikat daun & cat aman', steps: 'Gunakan kuas alami untuk menyapu warna bebas di atas kertas lebar.', benefit: 'Kreativitas alat seni & motorik.' },
    ],
    // Rabu: Bahasa & Cerita
    [
      { title: 'Tebak Benda Hilang di Nampan', materials: '4 mainan kecil & kain penutup', steps: 'Amati 10 detik, tutup mata, sembunyikan 1 benda lalu tebak apa yang hilang.', benefit: 'Memori visual & kosakata.' },
      { title: 'Main Peran Warung / Dokter', materials: 'Alat dapur plastik / boneka', steps: 'Layani pembeli: “Mau pesan apa? Berapa harganya? Terima kasih!”', benefit: 'Kalimat aktif & sopan santun.' },
      { title: 'Mencari Kata Berima Lucu', materials: 'Kartu gambar sederhana / lisan', steps: 'Tepuk tangan kalau akhir katanya sama: buku–kuku, bola–kola, cat–hat.', benefit: 'Kesadaran bunyi awal membaca.' },
      { title: 'Boneka Bicara (Talking Stick)', materials: '1 boneka tangan/boneka kecil', steps: 'Hanya pemegang boneka yang berbicara; lainnya mendengarkan penuh senyum.', benefit: 'Sabar menunggu giliran bicara.' },
      { title: 'Ubah Akhir Cerita Favorit', materials: '1 buku cerita bergambar', steps: 'Berhenti sebelum halaman akhir dan tanya: “Kalau menurutmu, kelincinya pergi ke mana?”', benefit: 'Imajinasi & percaya diri bercerita.' },
      { title: 'Berburu Benda Awal Bunyi', materials: 'Benda rumah sekitar', steps: 'Cari benda yang bunyi depannya /b/: Bola, Buku, Bantal, Botol!', benefit: 'Fonik awal tanpa tekanan.' },
      { title: 'Lagu Aksi “Action Verb Game”', materials: 'Ruang tamu', steps: 'Ucapkan bergantian: Jump, Clap, Spin, Sit Down sambil diperagakan.', benefit: 'Bahasa Inggris kontekstual.' },
      { title: 'Ceritakan 3 Foto Hari Ini', materials: '3 foto aktivitas anak di HP', steps: 'Tunjukkan 3 foto sambil bertanya apa yang sedang ia lakukan di tiap gambar.', benefit: 'Kemampuan bercerita runtut.' },
    ],
    // Kamis: Logika & Sains
    [
      { title: 'Eksperimen Tenggelam & Mengapung', materials: 'Baskom air, sendok, daun, batu, bola', steps: 'Tebak dulu sebelum mencemplungkan benda, lalu pisahkan jadi 2 kelompok.', benefit: 'Pola pikir ilmiah sederhana.' },
      { title: 'Pola Kereta Tutup Botol (AB)', materials: 'Tutup botol 2 warna', steps: 'Susun Merah–Biru–Merah–Biru lalu minta anak menentukan gerbong berikutnya.', benefit: 'Logika pola & prediksi.' },
      { title: 'Berburu Bentuk 2D di Rumah', materials: 'Contoh lingkaran, kotak, segitiga', steps: 'Cari benda rumah yang bentuknya sama seperti jam, pintu, atau hanger.', benefit: 'Geometri nyata sehari-hari.' },
      { title: 'Ten-Frame dari Tempat Telur', materials: 'Karton 10 lubang & kancing besar', steps: 'Isi 1–5 kancing sambil menyebut jumlahnya dengan cepat dan ceria.', benefit: 'Fondasi number sense visual.' },
      { title: 'Menara Gelas Plastik Terkokoh', materials: '6–8 gelas plastik ringan', steps: 'Bandingkan alas 1 gelas vs 3 gelas untuk melihat mana yang lebih kuat.', benefit: 'Konsep stabilitas rekayasa.' },
      { title: 'Mengukur Sendok dengan Balok', materials: 'Balok sama ukuran, sendok, buku', steps: 'Sejajarkan balok di samping sendok lalu hitung: “Panjangnya 5 balok!”', benefit: 'Pengukuran tanpa penggaris.' },
      { title: 'Pencampuran Warna di Gelas Bening', materials: 'Air, pewarna kuning–biru–merah', steps: 'Teteskan kuning + biru lalu lihat keajaiban warna hijau muncul!', benefit: 'Rasa ingin tahu sains warna.' },
      { title: 'Lebih Banyak atau Lebih Sedikit?', materials: '2 piring & potongan buah', steps: 'Taruh 2 vs 4 potong lalu sejajarkan untuk melihat piring mana lebih banyak.', benefit: 'Intuisi perbandingan jumlah.' },
    ],
    // Jumat: Adab & Empati
    [
      { title: 'Osoji 10 Menit Sambil Bernyanyi', materials: 'Lagu ceria & kotak mainan', steps: 'Bereskan sudut main bersama sebelum lagu berdurasi 3 menit selesai.', benefit: 'Disiplin ceria & rasa memiliki.' },
      { title: 'Misi Kebaikan untuk Anggota Rumah', materials: 'Tanpa alat', steps: 'Ajak memilih 1 kebaikan: mengambilkan sandal Ayah atau menyiapkan sendok.', benefit: 'Empati & kebahagiaan membantu.' },
      { title: 'Menyiram & Menyapa Tanaman', materials: 'Botol penyiram kecil', steps: 'Siram lembut sambil mengucapkan terima kasih pada daun hijau.', benefit: 'Kasih sayang pada makhluk hidup.' },
      { title: 'Kartu Emosi: Bagaimana Hatimu?', materials: 'Kertas gambar 4 ekspresi wajah', steps: 'Tunjuk wajah yang sesuai perasaan hari ini lalu beri pelukan hangat.', benefit: 'Kecerdasan mengenali emosi.' },
      { title: 'Latihan 3 Kata Ajaib Bermain Peran', materials: '2 mainan mobil/boneka', steps: 'Peragakan boneka meminjam mainan memakai kata Tolong, Maaf, Terima Kasih.', benefit: 'Adab sosial yang mendarah daging.' },
      { title: 'Mengelap Daun Tanaman Lembap', materials: 'Spons lembut & air sedikit', steps: 'Usap lembut permukaan daun satu per satu bersama penuh kehati-hatian.', benefit: 'Kelembutan sikap & fokus.' },
      { title: 'Menyiapkan Sendok di Meja Makan', materials: 'Sendok & serbet plastik', steps: 'Hitung jumlah orang di rumah lalu letakkan sendok sesuai jumlahnya.', benefit: 'Tanggung jawab & hitung alami.' },
      { title: 'Berdoa Sebelum & Sesudah Main', materials: 'Tanpa alat', steps: 'Biasakan ucap Bismillah sebelum bermain dan Alhamdulillah sesudahnya.', benefit: 'Kebiasaan baik Islami ringan.' },
    ],
    // Sabtu: Seni & Dapur
    [
      { title: 'Mencuci Sayur & Kenali Teksturnya', materials: 'Baskom air, brokoli/wortel/tomat', steps: 'Cuci bersama, amati warnanya, lalu ikut menaruh di piring sayur.', benefit: 'Semangat makan sayur (Shokuiku).' },
      { title: 'Pola Mandala dari Tutup Botol', materials: 'Tutup botol, daun, batu halus', steps: 'Mulai dari 1 benda di tengah lalu kembangkan lingkaran di sekelilingnya.', benefit: 'Estetika simetri & ketenangan.' },
      { title: 'Mencap Sayuran (Potato Stamp)', materials: 'Potongan kentang/wortel & cat aman', steps: 'Celupkan ke warna lalu tekan di kertas untuk membuat motif unik.', benefit: 'Eksplorasi pola & genggaman.' },
      { title: 'Patung Gulungan Tisu & Selotip', materials: 'Gulungan karton, tutup, selotip', steps: 'Gabungkan bahan bebas tanpa contoh baku—biarkan anak menamai karyanya.', benefit: 'Kreativitas orisinal tanpa batas.' },
      { title: 'Mengoles Roti Pisang Sendiri', materials: 'Roti tawar, pisang iris, sendok', steps: 'Biarkan anak mengoles selai/menata irisan pisang untuk camilan sore.', benefit: 'Kemandirian dapur & bangga diri.' },
      { title: 'Tenda Hangat dari Kursi & Selimut', materials: '2 kursi & kain lebar', steps: 'Bangun rumah kecil bersama, masukkan bantal dan undang boneka favorit.', benefit: 'Imajinasi & ruang aman kreatif.' },
      { title: 'Kolase Wajah dari Bahan Alam', materials: 'Daun, ranting kecil, kertas', steps: 'Susun daun menjadi rambut, mata, dan senyum lucu di atas kertas.', benefit: 'Seni terbuka & pengenalan wajah.' },
      { title: 'Membangun Kota Jalanan Lakban', materials: 'Lakban kertas & mobil mainan', steps: 'Buat lintasan jalanan di lantai lengkap dengan garasi dari kardus.', benefit: 'Spasial & bermain pura-pura lama.' },
    ],
    // Minggu: Alam & Keluarga
    [
      { title: 'Berburu Harta Karun Alam (3 Benda)', materials: 'Kantong kain kecil', steps: 'Cari 1 daun lebar, 1 batu halus, dan 1 bunga gugur di sekitar rumah.', benefit: 'Pengamatan alam & gerak aktif.' },
      { title: 'Piknik Buah Santai di Teras', materials: 'Tikar kecil & potongan buah', steps: 'Nikmati camilan sambil menebak bentuk awan yang lewat di langit.', benefit: 'Waktu tenang keluarga tanpa gawai.' },
      { title: 'Jalan Tanpa Alas Kaki di Tekstur Aman', materials: 'Rumput bersih, keset, ubin', steps: 'Rasakan tiap permukaan dengan telapak kaki dan sebut sensasinya.', benefit: 'Stimulasi saraf sensori alami.' },
      { title: 'Main Hujan Gerimis Air Saringan', materials: 'Ember air hangat & saringan dapur', steps: 'Tuang air melewati saringan dan nikmati efek rintik hujan.', benefit: 'Sensori menyenangkan & kosakata cuaca.' },
      { title: 'Lagu Daerah & Cerita Masa Kecil', materials: 'Tanpa alat', steps: 'Nyanyikan lagu tradisional keluarga dan mainkan permainan masa kecil MomDad.', benefit: 'Akar budaya & kehangatan lintas generasi.' },
      { title: 'Jejak Bayangan di Lantai Teras', materials: 'Matahari pagi/sore', steps: 'Ajak anak membuat bayangan kelinci, menari, atau melihat bayangan kecil–panjang.', benefit: 'Rasa ingin tahu cahaya.' },
      { title: 'Menanam Kacang Hijau di Kapas', materials: 'Gelas bening, kapas basah, biji', steps: 'Letakkan biji di tepi gelas agar akarnya mudah diamati tiap pagi.', benefit: 'Kesabaran & kagum pada kehidupan.' },
      { title: 'Lingkaran Syukur & Peluk Keluarga', materials: 'Karpet ruang tamu', steps: 'Tiap orang sebut 1 hal yang membuatnya tersenyum minggu ini.', benefit: 'Tangki cinta penuh untuk minggu baru.' },
    ],
  ],
  '3-4': [
    // Senin: Gerak & Motorik
    [
      { title: 'Engklek Angka 1–5 di Teras', materials: 'Kapur tulis atau lakban kertas', steps: 'Gambar 5 kotak bernomor lalu lompat satu kaki/dua kaki sambil menyebut angka.', benefit: 'Keseimbangan & hitung konkret.' },
      { title: 'Lintasan Rintangan Kardus & Bantal', materials: 'Bantal, kursi, lakban lantai', steps: 'Rancang jalur: merangkak → melompat → berjalan lurus → tepuk target.', benefit: 'Perencanaan gerak & ketangkasan.' },
      { title: 'Estafet Kancing dengan Penjepit', materials: '2 wadah, penjepit kecil, kancing', steps: 'Pindahkan semua kancing cepat tapi rapi melewati meja.', benefit: 'Otot jemari halus & fokus.' },
      { title: 'Lempar Tangkap Bola Berirama', materials: '1 bola ringan sedang', steps: 'Lempar berdua sambil berhitung 1 sampai 10 tanpa jatuh.', benefit: 'Koordinasi mata–tangan & kerja sama.' },
      { title: 'Lompat Garis Bilangan (0–10)', materials: 'Lakban kertas bernomor 0–10', steps: 'Berdiri di 2 lalu lompat maju 3 langkah: “Sekarang sampai angka berapa?”', benefit: 'Penjumlahan lewat gerak fisik.' },
      { title: 'Jalan Kepiting & Melompat Seperti Kodok', materials: 'Ruang kosong / halaman', steps: 'Lakukan perjalanan antar ujung ruangan meniru gerakan hewan.', benefit: 'Kekuatan lengan, punggung & kaki.' },
      { title: 'Bowling Botol Plastik Kosong', materials: '5 botol plastik & bola sedang', steps: 'Susun botol, gelindingkan bola lalu hitung berapa botol yang tumbang!', benefit: 'Estimasi gaya & pengurangan nyata.' },
      { title: 'Balapan Pesawat Kertas Keluarga', materials: 'Kertas bekas dilipat pesawat', steps: 'Lipat bersama lalu uji lempar: pesawat siapa yang meluncur paling jauh?', benefit: 'Motorik bahu & semangat sportivitas.' },
    ],
    // Selasa: Sensori & Tangan
    [
      { title: 'Gunting Garis Lurus & Berkelok', materials: 'Gunting aman anak & kertas garis', steps: 'Buat jalur jalan di kertas, minta anak menggunting rapi mengikuti jalurnya.', benefit: 'Kematangan otot tulis & fokus.' },
      { title: 'Menjahit Jelujur Karton Berlubang', materials: 'Karton berlubang tepi & tali sepatu', steps: 'Jahit pola naik–turun mengelilingi bentuk ikan atau buah.', benefit: 'Presisi bilateral & kesabaran panjang.' },
      { title: 'Origami Segitiga Jadi Perahu/Topi', materials: 'Kertas lipat persegi', steps: 'Lipat 1 persegi jadi 2 segitiga sambil berhitung bagiannya.', benefit: 'Geometri & koordinasi jemari.' },
      { title: 'Menyapu Remah di Bingkai Lakban', materials: 'Sapu kecil, pengki, kotak lakban', steps: 'Sapu seluruh serpihan kertas masuk ke dalam kotak target lalu serok rapi.', benefit: 'Kendali lengan & tanggung jawab.' },
      { title: 'Menganyam Pita Kertas 2 Warna', materials: 'Kertas berbelah & pita kertas', steps: 'Anyam berirama “atas – bawah – atas – bawah” sampai penuh.', benefit: 'Fokus ritmis & pola matematika.' },
      { title: 'Mengurutkan Pensil Pendek ke Panjang', materials: '6 pensil/sedotan berbeda panjang', steps: 'Susun rapi menyerupai tangga dari terpendek hingga terpanjang.', benefit: 'Perbandingan dimensi seriasi.' },
      { title: 'Huruf Raba dari Pasir/Tepung', materials: 'Baki dangkal berisi tepung/pasir', steps: 'Tulis bentuk huruf awal nama anak dengan jari lalu goyang untuk menghapus.', benefit: 'Memori otot pra-menulis.' },
      { title: 'Menggambar di Atas Kertas Amplas/Tekstur', materials: 'Kertas, krayon, daun/koin di bawah', steps: 'Letakkan daun di bawah kertas lalu gosok krayon hingga polanya muncul!', benefit: 'Keterampilan tekan jari & rasa takjub.' },
    ],
    // Rabu: Bahasa & Cerita
    [
      { title: 'Membuat Buku Cerita 4 Halaman', materials: '2 kertas lipat, pita, spidol', steps: 'Anak menggambar tiap halaman, MomDad menuliskan kalimat cerita aslinya.', benefit: 'Percaya diri sebagai penulis kecil.' },
      { title: 'Cerita Rantai Lucu (Linking Story)', materials: '4 gambar acak', steps: 'Rangkai 4 benda menjadi 1 cerita konyol lalu ingat kembali urutannya.', benefit: 'Memori asosiatif & kreativitas.' },
      { title: 'Wawancara “My Favourite Things”', materials: 'Sendok sebagai mikrofon', steps: 'Tanya makanan, hewan, dan warna favorit dengan 2 bahasa bergantian.', benefit: 'Keberanian bicara kalimat utuh.' },
      { title: 'Membangun Kata dengan Tutup Botol', materials: 'Tutup botol bertuliskan huruf', steps: 'Susun kata pendek seperti I-B-U, B-O-L-A, atau C-A-T bersama.', benefit: 'Jembatan fonik menuju membaca.' },
      { title: 'Teater Wayang Bayangan Kardus', materials: 'Kardus berlubang kertas minyak & senter', steps: 'Buat tokoh dari kertas di stik lalu pentaskan dongeng di ruang redup.', benefit: 'Ekspresi drama, cahaya & alur.' },
      { title: 'Rutinitas Lihat–Pikir–Penasaran', materials: '1 tanaman, awan, atau gambar buku', steps: 'Ajak menjawab: “Apa yang kamu lihat? Kamu pikir apa? Penasaran apa?”', benefit: 'Berpikir kritis & bertanya aktif.' },
      { title: 'Misi Peta Kamar Tidur', materials: 'Kertas gambar & stiker', steps: 'Gambar denah kamar sederhana, sembunyikan stiker, tandai lokasinya di peta.', benefit: 'Literasi simbol & arah spasial.' },
      { title: 'Mendongeng Bergiliran 1 Kalimat', materials: 'Tanpa alat', steps: 'MomDad mulai 1 kalimat, anak melanjutkan 1 kalimat—lihat cerita lucunya!', benefit: 'Fleksibilitas bahasa & humor.' },
    ],
    // Kamis: Logika & Sains
    [
      { title: 'Perahu Foil Penahan Koin', materials: 'Baskom air, aluminium foil, koin', steps: 'Tebak berapa koin yang muat, uji satu per satu, lalu perbaiki desain perahu.', benefit: 'Pemikiran insinyur & berhitung.' },
      { title: 'Kotak Misteri “Berapa yang Sembunyi?”', materials: '5 kancing & 1 mangkuk tertutup', steps: 'Sembunyikan sebagian: “Terlihat 3, berarti berapa yang di bawah mangkuk?”', benefit: 'Aljabar dini (3 + ? = 5).' },
      { title: 'Sains Magnet: Menarik atau Tidak?', materials: 'Magnet kulkas aman & 6 benda', steps: 'Prediksi dulu tiap benda lalu kelompokkan yang menempel vs tidak.', benefit: 'Klasifikasi & metode ilmiah.' },
      { title: 'Kartu Pasangan Angka 10', materials: 'Kartu angka 1–9 tulis tangan', steps: 'Cari pasangan kartu yang jika digabung tepat menjadi 10 (misal 4+6, 3+7).', benefit: 'Number Bonds cepat mental.' },
      { title: 'Belanja Mainan Koin 1-an', materials: '10 kancing koin & label harga 2–6', steps: 'Berikan modal 6 koin untuk membeli mainan dan hitung sisa kembaliannya.', benefit: 'Soal cerita sangat nyata.' },
      { title: 'Membagi Rata Camilan (Pecahan)', materials: '6–8 buah kecil & 2 piring', steps: 'Bagi sama banyak ke 2 piring, lalu coba belah 1 roti menjadi dua setengah.', benefit: 'Intuisi bagi & konsep 1/2.' },
      { title: 'Peta Langkah Arah 4×4', materials: 'Kertas kotak 4×4 & figur mainan', steps: 'Beri aba-aba: “Maju 2, belok kanan 1!” untuk mencapai stiker bintang.', benefit: 'Coding dasar tanpa layar.' },
      { title: 'Menjiplak Bayangan Matahari', materials: 'Kertas, pensil, mainan hewan', steps: 'Gambar garis bayangan pagi/sore lalu cek pergeserannya 30 menit kemudian.', benefit: 'Observasi sains gerak matahari.' },
    ],
    // Jumat: Adab & Empati
    [
      { title: 'Membuat Kartu Solusi Damai', materials: 'Kertas & krayon', steps: 'Gambar 4 cara menenangkan diri: minum air, tarik napas, peluk, cerita.', benefit: 'Regulasi emosi sehat jangka panjang.' },
      { title: 'Mini Proyek Pengingat Hemat Air', materials: 'Kertas stiker kecil & spidol', steps: 'Gambar tanda “Tutup keran ya!” lalu tempel bersama di dekat wastafel.', benefit: 'Peduli lingkungan lewat aksi nyata.' },
      { title: 'Rapat Kecil Keluarga (Family Council)', materials: 'Kertas catatan', steps: 'Diskusikan bersama 1 rencana seru akhir pekan dan hargai tiap usulan.', benefit: 'Komunikasi demokratis & empati.' },
      { title: 'Estafet Kebaikan Rahasia', materials: 'Stiker hati kecil', steps: 'Lakukan 1 hal baik diam-diam untuk anggota keluarga lalu ceritakan malamnya.', benefit: 'Kebahagiaan tulus memberi.' },
      { title: 'Belajar Batas Tubuh & Izin Sentuh', materials: 'Obrolan santai hangat', steps: 'Latih kalimat sopan “Boleh aku peluk?” dan hak berkata “tidak” jika tak nyaman.', benefit: 'Perlindungan diri & hormat sesama.' },
      { title: 'Kisah Nabi / Fabel & Pesan Hikmah', materials: 'Cerita Islami/Nusantara', steps: 'Baca 1 kisah singkat lalu tanya sifat baik apa yang ingin ditiru hari ini.', benefit: 'Penanaman akhlak mulia.' },
      { title: 'Merawat Baju & Lipat Rapi Sendiri', materials: '3 potong baju/saputangan', steps: 'Latih melipat rapi dan menaruhnya ke laci pakaian sendiri.', benefit: 'Kemandirian & kerapian hidup.' },
      { title: 'Jurnal Ucapan Terima Kasih', materials: 'Kertas gambar & pensil warna', steps: 'Gambar 1 orang yang berjasa hari ini lalu sampaikan langsung terima kasih.', benefit: 'Rasa syukur mendalam.' },
    ],
    // Sabtu: Seni & Dapur
    [
      { title: 'Membuat Sandwich / Roti Oles Sendiri', materials: 'Roti, pisang/keju/selai, sendok', steps: 'Biarkan anak meracik dan menghias menu sarapan/sore untuk keluarga.', benefit: 'Kemandirian & selera makan sehat.' },
      { title: 'Memanggang Pisang Kukus Bersama', materials: 'Pisang matang, tepung, susu/madu', steps: 'Libatkan melumat pisang, mengaduk adonan, dan mencicipi hangat sore.', benefit: 'Kerja sama dapur & matematika takar.' },
      { title: 'Lentera Kertas Sore & Lampu LED', materials: 'Kertas tipis, krayon, toples, LED kecil', steps: 'Warnai gradasi hangat lalu pasang melingkari toples untuk cerita malam.', benefit: 'Seni hangat & tradisi keluarga.' },
      { title: 'Boneka Kain Ikatan Sederhana', materials: 'Saputangan polos, kapas, tali', steps: 'Ikat lembut kepala dan tangan boneka tanpa wajah kaku agar bebas berimajinasi.', benefit: 'Karya tangan & empati.' },
      { title: 'Proyek Museum Benda Alam', materials: 'Baki rendah, temuan alam, kertas label', steps: 'Tata koleksi daun/batu/kerang dan biarkan anak jadi pemandu museum.', benefit: 'Dokumentasi & percaya diri.' },
      { title: 'Membuat Kota / Garasi dari Kardus', materials: 'Kardus bekas, selotip, spidol', steps: 'Rancang jalan, jembatan, dan rambu lalu lintas mini bersama.', benefit: 'Rekayasa desain & imajinasi.' },
      { title: 'Mengecat Warna Basah (Wet-on-Wet)', materials: 'Kertas basah, cat air tipis, kuas', steps: 'Amati bagaimana warna mengalir lembut dan berpadu di atas kertas lembap.', benefit: 'Ketenangan & kepekaan warna.' },
      { title: 'Congklak Mini / Bagi Rata Biji', materials: 'Karton telur & biji jagung/kancing', steps: 'Bagikan biji bergantian sambil berhitung dan berlatih sikap sportif.', benefit: 'Budaya Nusantara & hitung seru.' },
    ],
    // Minggu: Alam & Keluarga
    [
      { title: 'Detektif Peta Harta di Halaman', materials: 'Sketsa peta halaman & stiker hadiah', steps: 'Sembunyikan benda kecil lalu beri 3 petunjuk gambar untuk dicari anak.', benefit: 'Navigasi ruang & petualangan seru.' },
      { title: 'Jurnal Pengamatan Cuaca Mingguan', materials: 'Kertas gambar & pensil warna', steps: 'Catat cuaca hari ini (cerah/berawan/hujan) dan gambar baju yang cocok.', benefit: 'Sains alam & rutinitas observasi.' },
      { title: 'Mengukur Tunas Kacang Hijau', materials: 'Pot kecambah & stik es krim', steps: 'Tandai tinggi batang tanaman tiap akhir pekan dan bandingkan pertumbuhannya.', benefit: 'Kesabaran & konsep pengukuran.' },
      { title: 'Perayaan Mini Akhir Pekan', materials: 'Buah potong & tepuk apresiasi', steps: 'Tiap anggota menyebut 1 usaha baik orang lain sepanjang minggu ini.', benefit: 'Atmosfer keluarga suportif.' },
      { title: 'Piknik & Tebak Bentuk Awan', materials: 'Tikar teduh & botol minum', steps: 'Berbaring bersama dan karang cerita tentang hewan yang terlihat di awan.', benefit: 'Imajinasi luas & waktu istirahat.' },
      { title: 'Menyusuri Rute Jalan Pagi Baru', materials: 'Sepatu jalan nyaman', steps: 'Amati tanda penting di lingkungan sekitar (pohon besar, toko, jembatan).', benefit: 'Memori spasial & kebugaran.' },
      { title: 'Eksperimen Gunung Soda Kue di Teras', materials: 'Botol kecil, soda kue, cuka sedikit', steps: 'Tonton busa meluap seru sambil menebak apa yang terjadi saat dicampur.', benefit: 'Kecintaan pada eksplorasi sains.' },
      { title: 'Panggung Lagu & Permainan Tradisional', materials: 'Ruang tamu/halaman', steps: 'Main ular naga, petak umpet, atau cublak-cublak suweng bersama keluarga.', benefit: 'Tawa lepas & budaya Nusantara.' },
    ],
  ],
  ...OLDER_ACTIVITY_POOLS,
};

export interface PlannedDayActivity {
  day: DayName;
  pillar: string;
  badgeTone: string;
  durationHint: string;
  title: string;
  materials: string;
  steps: string;
  benefit: string;
  variantIndex: number;
  poolSize: number;
}

export function getActivitiesForWeek(
  age: ScheduleAgeGroup,
  weekNumber: number,
  swaps: Record<string, number> = {}
): PlannedDayActivity[] {
  const safeWeek = Math.max(1, Math.min(52, weekNumber));
  return DAY_PILLARS.map((meta, dayIdx) => {
    const pool = ACTIVITY_POOLS[age][dayIdx];
    const swapKey = `${age}_${safeWeek}_${dayIdx}`;
    const swapOffset = swaps[swapKey] || 0;
    // Rotate with different primes per day so consecutive weeks never repeat the same combination
    const baseIndex = (safeWeek - 1 + dayIdx * 3) % pool.length;
    const finalIndex = (baseIndex + swapOffset) % pool.length;
    const item = pool[finalIndex];
    return {
      day: meta.day,
      pillar: meta.pillar,
      badgeTone: meta.badgeTone,
      durationHint: meta.durationHint,
      title: item.title,
      materials: item.materials,
      steps: item.steps,
      benefit: item.benefit,
      variantIndex: finalIndex + 1,
      poolSize: pool.length,
    };
  });
}

export const ANTI_BOREDOM_RULES: { title: string; desc: string }[] = [
  {
    title: 'Aturan 15 Menit Penuh Hadir',
    desc: 'Lebih baik 15 menit bermain fokus tanpa HP lalu berhenti saat anak masih senang, daripada 1 jam terpaksa hingga rewel.',
  },
  {
    title: 'Rotasi 3 Kotak Mainan',
    desc: 'Simpan 70% mainan di lemari. Keluarkan hanya 3 jenis tiap Senin—mainan lama terasa seperti hadiah baru!',
  },
  {
    title: 'Selang-Seling Gerak & Tenang',
    desc: 'Setelah sesi lari atau melompat, lanjutkan dengan kegiatan tenang (air, buku, atau balok) agar energi seimbang.',
  },
  {
    title: 'Pindah Lokasi Main',
    desc: 'Aktivitas sederhana seperti membaca atau mewarnai langsung terasa seru bila dipindah ke teras, bawah meja, atau tenda selimut.',
  },
];

export type AspectId =
  | 'moral'
  | 'sosial'
  | 'bahasa'
  | 'kognitif'
  | 'motorik'
  | 'seni';

export interface ChecklistAspectGroup {
  aspectId: AspectId;
  aspectName: string;
  items: {
    id: string;
    subSection: string;
    text: string;
  }[];
}

export interface AgeMilestoneBracket {
  id: '0-1y' | '1-2y' | '2-3y' | '3-4y' | '4-5y' | '5-6y';
  label: string;
  subtitle: string;
  aspects: ChecklistAspectGroup[];
}

export const MILESTONE_BRACKETS: AgeMilestoneBracket[] = [
  {
    id: '0-1y',
    label: 'Usia 0–1 Tahun',
    subtitle: 'Fondasi sensorik, kelekatan, doa, dan gerak dasar bayi',
    aspects: [
      {
        aspectId: 'moral',
        aspectName: 'Moral & Nilai Agama',
        items: [
          { id: '01_m1', subSection: 'Merespon perilaku keagamaan', text: 'Bereaksi ketika mendengarkan senandung lagu bernuansa keagamaan (mengangguk, tersenyum, tenang)' },
          { id: '01_m2', subSection: 'Merespon perilaku keagamaan', text: 'Bereaksi ketika mendengar doa yang dibacakan' },
          { id: '01_m3', subSection: 'Merespon perilaku keagamaan', text: 'Bereaksi ketika mendengarkan cerita bernuansa keagamaan' },
          { id: '01_m4', subSection: 'Merespon rasa sayang', text: 'Merespon rasa sayang dan cinta kasih melalui belaian, sentuhan, dan senyuman' },
        ],
      },
      {
        aspectId: 'sosial',
        aspectName: 'Sosial, Emosional & Kemandirian',
        items: [
          { id: '01_s1', subSection: 'Interaksi keluarga', text: 'Menatap wajah orang yang mengajak berkomunikasi' },
          { id: '01_s2', subSection: 'Interaksi keluarga', text: 'Merespon dengan senyum terhadap orang yang mengajak berkomunikasi' },
          { id: '01_s3', subSection: 'Interaksi keluarga', text: 'Menunjukkan reaksi berbeda terhadap orang yang dikenal dan tidak dikenal' },
          { id: '01_s4', subSection: 'Interaksi keluarga', text: 'Mengulurkan tangan untuk diangkat dan melambaikan tangan' },
          { id: '01_s5', subSection: 'Interaksi keluarga', text: 'Menutup muka / bermain cilukba' },
          { id: '01_s6', subSection: 'Mengenal diri & kemandirian', text: 'Mulai melihat bayangan di cermin dan tersenyum' },
          { id: '01_s7', subSection: 'Mengenal diri & kemandirian', text: 'Mulai berlatih minum menggunakan gelas' },
        ],
      },
      {
        aspectId: 'bahasa',
        aspectName: 'Bahasa',
        items: [
          { id: '01_b1', subSection: 'Memahami isyarat', text: 'Bereaksi terhadap isyarat sederhana (kedipan mata, anggukan, gerakan tangan)' },
          { id: '01_b2', subSection: 'Memahami isyarat', text: 'Bereaksi terhadap sumber suara dan merespon bila dipanggil namanya' },
          { id: '01_b3', subSection: 'Mengungkapkan keinginan', text: 'Mengoceh, meniru suara, dan mengucapkan kata sederhana seperti papa/mama' },
          { id: '01_b4', subSection: 'Pramembaca', text: 'Memperhatikan buku bergambar dengan warna yang menarik' },
        ],
      },
      {
        aspectId: 'kognitif',
        aspectName: 'Kognitif',
        items: [
          { id: '01_k1', subSection: 'Keberadaan benda', text: 'Mengamati anggota tubuh sendiri (tangan, kaki, jari) dan benda terdekat' },
          { id: '01_k2', subSection: 'Keberadaan benda', text: 'Mengamati gerakan benda dan mencari benda yang disembunyikan' },
          { id: '01_k3', subSection: 'Eksplorasi benda', text: 'Menyentuh, mengetuk-ngetuk, dan mengeksplorasi benda di sekitarnya' },
        ],
      },
      {
        aspectId: 'motorik',
        aspectName: 'Fisik / Motorik',
        items: [
          { id: '01_f1', subSection: 'Gerakan tangan', text: 'Meraih, memegang, memindahkan, dan melempar benda/mainan' },
          { id: '01_f2', subSection: 'Gerakan tubuh', text: 'Berguling ke kanan dan kiri serta mengangkat kepala dan dada bila ditengkurapkan' },
          { id: '01_f3', subSection: 'Gerakan tubuh', text: 'Merayap, merangkak, dan duduk tanpa bantuan' },
          { id: '01_f4', subSection: 'Koordinasi & kesehatan', text: 'Berdiri berpegangan, berjalan beberapa langkah, serta pertumbuhan BB & TB ideal' },
        ],
      },
      {
        aspectId: 'seni',
        aspectName: 'Seni',
        items: [
          { id: '01_sn1', subSection: 'Bereaksi terhadap irama', text: 'Bertepuk tangan saat mendengar irama atau lagu' },
          { id: '01_sn2', subSection: 'Bereaksi terhadap irama', text: 'Menggerakkan tangan, kepala, atau kaki ketika mendengar irama' },
        ],
      },
    ],
  },
  {
    id: '1-2y',
    label: 'Usia 1–2 Tahun',
    subtitle: 'Meniru ibadah, kata dua suku, koordinasi jari, dan eksplorasi aktif',
    aspects: [
      {
        aspectId: 'moral',
        aspectName: 'Moral & Nilai Agama',
        items: [
          { id: '12_m1', subSection: 'Meniru perilaku keagamaan', text: 'Mendengarkan dan menirukan senandung lagu bernuansa keagamaan' },
          { id: '12_m2', subSection: 'Meniru perilaku keagamaan', text: 'Mengikuti/menirukan bacaan doa sebelum dan sesudah kegiatan' },
          { id: '12_m3', subSection: 'Meniru perilaku keagamaan', text: 'Menirukan sebagian gerakan ibadah dan sebutan nama Allah' },
          { id: '12_m4', subSection: 'Rasa sayang', text: 'Menunjukkan rasa sayang dan cinta kasih melalui belaian/rangkulan' },
        ],
      },
      {
        aspectId: 'sosial',
        aspectName: 'Sosial, Emosional & Kemandirian',
        items: [
          { id: '12_s1', subSection: 'Interaksi & humor', text: 'Mulai berminat bermain bersama anak lain dan tertawa pada hal lucu' },
          { id: '12_s2', subSection: 'Kebutuhan & kepemilikan', text: 'Menyatakan kepemilikan (bonekaku, mainanku) dan meminta bantuan orang dikenal' },
          { id: '12_s3', subSection: 'Kemandirian & emosi', text: 'Mulai makan sendiri, berlatih toilet training, dan bermain pura-pura' },
        ],
      },
      {
        aspectId: 'bahasa',
        aspectName: 'Bahasa',
        items: [
          { id: '12_b1', subSection: 'Memahami perkataan', text: 'Melaksanakan beberapa perintah sederhana dan bereaksi terhadap larangan' },
          { id: '12_b2', subSection: 'Ungkapan 2 kata', text: 'Mengucapkan kalimat 2 kata (contoh: mama makan), menggunakan kata tanya apa/di mana' },
          { id: '12_b3', subSection: 'Pramembaca & menulis', text: 'Membawa buku untuk dibacakan, membalik halaman, dan mencoret-coret bebas' },
        ],
      },
      {
        aspectId: 'kognitif',
        aspectName: 'Kognitif',
        items: [
          { id: '12_k1', subSection: 'Mengenal benda', text: 'Menunjuk & menyebut nama benda sederhana serta membedakan besar-kecil' },
          { id: '12_k2', subSection: 'Anggota tubuh', text: 'Menunjuk dan menyebutkan minimal 4 anggota tubuh' },
          { id: '12_k3', subSection: 'Eksplorasi', text: 'Mulai banyak bertanya dan menemukan benda yang disembunyikan' },
        ],
      },
      {
        aspectId: 'motorik',
        aspectName: 'Fisik / Motorik',
        items: [
          { id: '12_f1', subSection: 'Otot tangan', text: 'Memegang benda kecil dengan telunjuk & jempol, merobek kertas, meraup biji-bijian' },
          { id: '12_f2', subSection: 'Otot kaki', text: 'Berlari ke berbagai arah, melompat, menaiki tangga dengan bantuan, menendang bola' },
          { id: '12_f3', subSection: 'Kebiasaan sehat', text: 'Mengonsumsi beragam makanan bergizi dan belajar kebiasaan gosok gigi & cuci tangan' },
        ],
      },
      {
        aspectId: 'seni',
        aspectName: 'Seni',
        items: [
          { id: '12_sn1', subSection: 'Suara & gerak', text: 'Menirukan suara-suara di sekitarnya dan bergerak bebas sesuai irama musik' },
        ],
      },
    ],
  },
  {
    id: '2-3y',
    label: 'Usia 2–3 Tahun',
    subtitle: 'Adab salam, kalimat 2–3 kata, puzzle 3 keping, dan koordinasi motorik',
    aspects: [
      {
        aspectId: 'moral',
        aspectName: 'Moral & Nilai Agama',
        items: [
          { id: '23_m1', subSection: 'Perilaku keagamaan', text: 'Mengikuti doa sebelum/sesudah kegiatan, menyanyi lagu religi, mengucapkan salam' },
          { id: '23_m2', subSection: 'Cinta ciptaan Tuhan', text: 'Menyayangi binatang, memelihara tanaman, dan suka menolong teman' },
          { id: '23_m3', subSection: 'Sopan santun', text: 'Mengucapkan salam, terima kasih, minta tolong secara sederhana serta menjawab sapaan ramah' },
        ],
      },
      {
        aspectId: 'sosial',
        aspectName: 'Sosial, Emosional & Kemandirian',
        items: [
          { id: '23_s1', subSection: 'Interaksi & kemandirian', text: 'Senang bermain dengan teman, makan/minum sendiri, mulai ke toilet dengan diingatkan' },
          { id: '23_s2', subSection: 'Kedisiplinan', text: 'Menyimpan mainannya sendiri dan mulai belajar sabar menunggu giliran' },
        ],
      },
      {
        aspectId: 'bahasa',
        aspectName: 'Bahasa',
        items: [
          { id: '23_b1', subSection: 'Berbicara', text: 'Mengucapkan kalimat 2–3 kata dengan kata ganti "aku" dan menceritakan pengalaman harian' },
          { id: '23_b2', subSection: 'Pramembaca & menulis', text: 'Mengenal lambang/logo benda dan membuat coretan dengan berbagai alat tulis' },
        ],
      },
      {
        aspectId: 'kognitif',
        aspectName: 'Kognitif',
        items: [
          { id: '23_k1', subSection: 'Mengenal benda', text: 'Membedakan warna dasar (merah, kuning, biru), ukuran, rasa, bau, serta buka-tutup' },
          { id: '23_k2', subSection: 'Menggunakan benda', text: 'Memasang puzzle 3 keping, membilang 1–5, dan membuang sampah pada tempatnya' },
        ],
      },
      {
        aspectId: 'motorik',
        aspectName: 'Fisik / Motorik',
        items: [
          { id: '23_f1', subSection: 'Motorik kasar', text: 'Melompat ke depan dengan dua kaki, menangkap/menendang bola, menuang air/beras' },
          { id: '23_f2', subSection: 'Motorik halus', text: 'Menggunting kertas tak beraturan, meronce manik-manik besar, menggosok gigi dengan pengawasan' },
        ],
      },
      {
        aspectId: 'seni',
        aspectName: 'Seni',
        items: [
          { id: '23_sn1', subSection: 'Irama & gambar', text: 'Bertepuk tangan/menari mengikuti irama dan menggambar bebas mengekspresikan perasaan' },
        ],
      },
    ],
  },
  {
    id: '3-4y',
    label: 'Usia 3–4 Tahun',
    subtitle: 'Empati, pola warna, membilang dengan benda, geometri, dan kemandirian diri',
    aspects: [
      {
        aspectId: 'moral',
        aspectName: 'Moral & Nilai Agama',
        items: [
          { id: '34_m1', subSection: 'Doa & ibadah', text: 'Menirukan sikap berdoa, gerakan ibadah sederhana, serta lagu keagamaan' },
          { id: '34_m2', subSection: 'Sopan santun & empati', text: 'Mengucapkan salam, terima kasih, minta tolong, minta maaf, tidak mengganggu teman & mau mengalah' },
        ],
      },
      {
        aspectId: 'sosial',
        aspectName: 'Sosial, Emosional & Kemandirian',
        items: [
          { id: '34_s1', subSection: 'Interaksi & percaya diri', text: 'Meminta izin saat meminjam, bekerja dalam kelompok, bangga atas hasil karya' },
          { id: '34_s2', subSection: 'Kemandirian & tanggung jawab', text: 'Berpisah dengan orang tua tanpa menangis, menjaga kebersihan diri, merapikan alat setelah main' },
        ],
      },
      {
        aspectId: 'bahasa',
        aspectName: 'Bahasa',
        items: [
          { id: '34_b1', subSection: 'Komunikasi jelas', text: 'Menggunakan 3–4 kata dalam kalimat, menyebut nama diri & orang tua, mengenali tulisan namanya' },
          { id: '34_b2', subSection: 'Pramembaca & menulis', text: 'Mengidentifikasi huruf pada namanya, memegang buku & alat tulis dengan benar' },
        ],
      },
      {
        aspectId: 'kognitif',
        aspectName: 'Kognitif',
        items: [
          { id: '34_k1', subSection: 'Bilangan & geometri', text: 'Membilang 1–10, mengenal konsep 1–3, menunjuk bentuk lingkaran/segiempat/segitiga' },
          { id: '34_k2', subSection: 'Ukuran, waktu & pola', text: 'Mengenal pagi-siang-malam, menyusun puzzle 5 keping, mengurutkan pola warna AB-AB' },
        ],
      },
      {
        aspectId: 'motorik',
        aspectName: 'Fisik / Motorik',
        items: [
          { id: '34_f1', subSection: 'Koordinasi gerak', text: 'Berdiri satu kaki, naik turun tangga tanpa berpegangan, mengendarai sepeda roda tiga' },
          { id: '34_f2', subSection: 'Motorik halus', text: 'Memotong garis lurus dengan gunting, membuka risleting, membuat bentuk dari plastisin/playdough' },
        ],
      },
      {
        aspectId: 'seni',
        aspectName: 'Seni',
        items: [
          { id: '34_sn1', subSection: 'Ekspresi & karya', text: 'Senam irama, menyanyikan beberapa lagu, melukis jari (finger painting), dan mencetak adonan' },
        ],
      },
    ],
  },
  {
    id: '4-5y',
    label: 'Usia 4–5 Tahun',
    subtitle: 'Sains sederhana, konsep bilangan & pola, tanggung jawab, dan kelenturan motorik',
    aspects: [
      {
        aspectId: 'moral',
        aspectName: 'Moral & Nilai Agama',
        items: [
          { id: '45_m1', subSection: 'Doa & ibadah', text: 'Berdoa sebelum & sesudah kegiatan serta melaksanakan gerakan ibadah dengan bimbingan' },
          { id: '45_m2', subSection: 'Ciptaan Tuhan & akhlak', text: 'Menyebutkan ciptaan Tuhan, menyiram tanaman, berbagi makanan/mainan, dan bersikap ramah' },
          { id: '45_m3', subSection: 'Sopan santun', text: 'Mendengarkan orang tua/teman berbicara, berbahasa sopan, dan menghormati sesama' },
        ],
      },
      {
        aspectId: 'sosial',
        aspectName: 'Sosial, Emosional & Kemandirian',
        items: [
          { id: '45_s1', subSection: 'Kemandirian', text: 'Memasang kancing/risleting & tali sepatu sendiri, makan sendiri, mengerjakan tugas mandiri' },
          { id: '45_s2', subSection: 'Disiplin & tanggung jawab', text: 'Melaksanakan tata tertib, berhenti bermain tepat waktu, dan menjaga barang milik sendiri & orang lain' },
        ],
      },
      {
        aspectId: 'bahasa',
        aspectName: 'Bahasa',
        items: [
          { id: '45_b1', subSection: 'Bunyi & kosakata', text: 'Menirukan 3–4 urutan kata, melakukan 2–3 perintah, menyebut suku kata awal/akhir yang sama' },
          { id: '45_b2', subSection: 'Gambar seri & simbol', text: 'Mengurutkan & menceritakan 3–4 gambar seri serta menghubungkan tulisan dengan simbolnya' },
        ],
      },
      {
        aspectId: 'kognitif',
        aspectName: 'Kognitif',
        items: [
          { id: '45_k1', subSection: 'Sains & bilangan', text: 'Menceritakan percobaan sains (campur warna, terapung/tenggelam, magnet), penjumlahan/pengurangan benda hingga 5' },
          { id: '45_k2', subSection: 'Masalah, waktu & profesi', text: 'Mengerjakan maze sederhana, puzzle 4–6 keping, mengenal hari dalam seminggu, dan mengenal profesi' },
        ],
      },
      {
        aspectId: 'motorik',
        aspectName: 'Fisik / Motorik',
        items: [
          { id: '45_f1', subSection: 'Lokomotor & keseimbangan', text: 'Berjalan di papan titian, meloncat ketinggian 20–30 cm, bersepeda roda dua dengan roda bantu' },
          { id: '45_f2', subSection: 'Motorik halus', text: 'Menggunting bentuk melingkar/zigzag, menjahit jelujur 10 lubang, memantulkan dan menangkap bola' },
        ],
      },
      {
        aspectId: 'seni',
        aspectName: 'Seni',
        items: [
          { id: '45_sn1', subSection: 'Gambar & musik', text: 'Menggambar orang lengkap, membatik/jumputan sederhana, bertepuk 2 pola irama, memainkan alat perkusi' },
        ],
      },
    ],
  },
  {
    id: '5-6y',
    label: 'Usia 5–6 Tahun',
    subtitle: 'Kesiapan masuk SD: ibadah berurutan, kalimat 5–6 kata, bilangan 1–20, dan karya kolase',
    aspects: [
      {
        aspectId: 'moral',
        aspectName: 'Moral & Nilai Agama',
        items: [
          { id: '56_m1', subSection: 'Ibadah & keagamaan', text: 'Mengenal tempat ibadah & hari besar agama, berdoa & gerakan ibadah secara berurutan' },
          { id: '56_m2', subSection: 'Akhlak & membedakan benar/salah', text: 'Menghormati yang lebih tua, menutup mulut saat bersin/batuk, membedakan perbuatan benar dan salah' },
        ],
      },
      {
        aspectId: 'sosial',
        aspectName: 'Sosial, Emosional & Kemandirian',
        items: [
          { id: '56_s1', subSection: 'Interaksi & empati', text: 'Bermain bersama tanpa membeda-bedakan, berani berpendapat, mau memberi & meminta maaf' },
          { id: '56_s2', subSection: 'Tanggung jawab', text: 'Menghemat air & listrik, memelihara lingkungan, menyelesaikan tugas hingga selesai' },
        ],
      },
      {
        aspectId: 'bahasa',
        aspectName: 'Bahasa',
        items: [
          { id: '56_b1', subSection: 'Lisan runtut', text: 'Menirukan 4–5 urutan kata, melakukan 3–5 perintah berurutan, berbicara lancar kalimat 5–6 kata' },
          { id: '56_b2', subSection: 'Pramembaca & menulis', text: 'Mengurutkan 4–6 gambar seri, membaca beberapa kata bermakna, menulis huruf/kata dari gambarnya' },
        ],
      },
      {
        aspectId: 'kognitif',
        aspectName: 'Kognitif',
        items: [
          { id: '56_k1', subSection: 'Bilangan 1–20 & sains', text: 'Membilang 1–20, penjumlahan & pengurangan benda hingga 10, melakukan eksperimen sains sederhana' },
          { id: '56_k2', subSection: 'Pola, waktu & sosial', text: 'Memperkirakan pola 3–4 urutan, menggunakan konsep kemarin/hari ini/besok, memerankan profesi' },
        ],
      },
      {
        aspectId: 'motorik',
        aspectName: 'Fisik / Motorik',
        items: [
          { id: '56_f1', subSection: 'Motorik kasar', text: 'Berdiri di atas satu kaki seimbang, meloncat 30–40 cm, naik otopet, bermain simpai' },
          { id: '56_f2', subSection: 'Motorik halus & kesehatan', text: 'Memegang pensil dengan benar (tripod), melipat 5–6 lipatan, meronce sesuai pola, mandiri toilet & merawat diri' },
        ],
      },
      {
        aspectId: 'seni',
        aspectName: 'Seni',
        items: [
          { id: '56_sn1', subSection: 'Karya kompleks & sajak', text: 'Menggambar orang proporsional, membuat kolase/mozaik/anyaman, bertepuk 3 pola, menyanyi 20+ lagu & bersajak' },
        ],
      },
    ],
  },
];

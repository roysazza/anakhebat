export interface SdidtkItem {
  id: string;
  text: string;
  domain: 'motorik_kasar' | 'motorik_halus' | 'bahasa' | 'sosial';
}

export interface SdidtkStage {
  id: string;
  ageLabel: string;
  shortLabel: string;
  kiaPage: string;
  minMonths: number;
  maxMonths: number;
  items: SdidtkItem[];
  stimulationTips: string[];
  consultReminder: string;
}

export const SDIDTK_STAGES: SdidtkStage[] = [
  {
    id: 'sdidtk_0_3m',
    ageLabel: 'Usia 29 Hari – 3 Bulan',
    shortLabel: '29 Hr–3 Bln',
    kiaPage: 'Hal. 53',
    minMonths: 1,
    maxMonths: 3,
    items: [
      {
        id: 'sdidtk_3m_1',
        text: 'Mengangkat kepala mandiri hingga setinggi 45 derajat',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_3m_2',
        text: 'Menggerakkan kepala dari kiri/kanan ke tengah',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_3m_3',
        text: 'Melihat dan menatap wajah Anda',
        domain: 'sosial',
      },
      {
        id: 'sdidtk_3m_4',
        text: 'Mengoceh spontan atau bereaksi dengan mengoceh',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_3m_5',
        text: 'Suka tertawa keras',
        domain: 'sosial',
      },
      {
        id: 'sdidtk_3m_6',
        text: 'Bereaksi terkejut terhadap suara keras',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_3m_7',
        text: 'Membalas tersenyum ketika diajak bicara/tersenyum',
        domain: 'sosial',
      },
      {
        id: 'sdidtk_3m_8',
        text: 'Mengenal ibu dengan penglihatan, penciuman, pendengaran, dan kontak',
        domain: 'sosial',
      },
    ],
    stimulationTips: [
      'Lakukan tummy time 2–3 kali sehari sambil meletakkan mainan kontras atau wajah MomDad di depan bayi.',
      'Ajak bayi bicara lembut, tersenyum, dan beri jeda agar bayi belajar membalas dengan ocehan.',
      'Gerakkan mainan berwarna cerah perlahan dari kiri ke kanan untuk melatih fokus mata dan kontrol leher.',
    ],
    consultReminder:
      'Segera konsultasikan ke Puskesmas/Posyandu jika di usia 3 bulan bayi belum menatap wajah, tidak bereaksi terhadap suara keras, atau kepala masih sangat lunglai saat ditengkurapkan.',
  },
  {
    id: 'sdidtk_3_6m',
    ageLabel: 'Usia 3 – 6 Bulan',
    shortLabel: '3–6 Bln',
    kiaPage: 'Hal. 55',
    minMonths: 3,
    maxMonths: 6,
    items: [
      {
        id: 'sdidtk_6m_1',
        text: 'Berbalik dari telungkup ke telentang',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_6m_2',
        text: 'Mengangkat kepala secara mandiri hingga tegak 90 derajat',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_6m_3',
        text: 'Mempertahankan posisi kepala tetap tegak dan stabil',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_6m_4',
        text: 'Menggenggam mainan kecil atau mainan bertangkai',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_6m_5',
        text: 'Meraih benda yang ada dalam jangkauannya',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_6m_6',
        text: 'Mengamati tangannya sendiri & memperluas pandangan',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_6m_7',
        text: 'Mengarahkan mata pada benda-benda kecil',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_6m_8',
        text: 'Mengeluarkan suara gembira bernada tinggi atau memekik',
        domain: 'bahasa',
      },
    ],
    stimulationTips: [
      'Letakkan mainan ringan sedikit di samping bayi untuk mendorong gerakan berguling dan meraih.',
      'Berikan rattle atau mainan bertangkai aman yang mudah digenggam dan dipindah-pindahkan.',
      'Tirukan suara tawa dan pekikan ceria bayi sambil menyebut namanya secara rutin.',
    ],
    consultReminder:
      'Periksakan ke Puskesmas atau dokter anak jika di usia 6 bulan bayi belum bisa mengangkat kepala tegak, tidak berusaha meraih benda, atau tidak mengeluarkan suara gembira.',
  },
  {
    id: 'sdidtk_6_9m',
    ageLabel: 'Usia 6 – 9 Bulan',
    shortLabel: '6–9 Bln',
    kiaPage: 'Hal. 62',
    minMonths: 6,
    maxMonths: 9,
    items: [
      {
        id: 'sdidtk_9m_1',
        text: 'Duduk secara mandiri tanpa disangga',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_9m_2',
        text: 'Belajar berdiri dengan kedua kaki menyangga sebagian berat badan',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_9m_3',
        text: 'Merangkak meraih mainan atau mendekati seseorang',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_9m_4',
        text: 'Memindahkan benda dari satu tangan ke tangan lainnya',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_9m_5',
        text: 'Memungut 2 benda (kedua tangan pegang 2 benda bersamaan)',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_9m_6',
        text: 'Memungut benda sebesar kacang dengan cara meraup',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_9m_7',
        text: 'Bersuara tanpa arti (mamama, bababa, dadada, tatata)',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_9m_8',
        text: 'Bermain tepuk tangan/Cilukba dan makan kue sendiri',
        domain: 'sosial',
      },
    ],
    stimulationTips: [
      'Ajak bermain Cilukba dan tepuk tangan sambil bernyanyi untuk mengasah komunikasi sosial.',
      'Berikan finger food lembut (seperti potongan pisang/biskuit bayi) di bawah pengawasan untuk latihan meraup.',
      'Berikan dua balok atau mainan ringan sekaligus agar bayi terbiasa memindahkan benda antar tangan.',
    ],
    consultReminder:
      'Kunjungi Puskesmas jika di usia 9 bulan bayi belum bisa duduk tanpa disangga, tidak menoleh saat dipanggil, atau belum mengeluarkan celoteh suku kata berulang.',
  },
  {
    id: 'sdidtk_9_12m',
    ageLabel: 'Usia 9 – 12 Bulan',
    shortLabel: '9–12 Bln',
    kiaPage: 'Hal. 63',
    minMonths: 9,
    maxMonths: 12,
    items: [
      {
        id: 'sdidtk_12m_1',
        text: 'Mengangkat badannya ke posisi berdiri',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_12m_2',
        text: 'Belajar berdiri selama 30 detik atau berpegangan di kursi',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_12m_3',
        text: 'Dapat berjalan dengan dituntun',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_12m_4',
        text: 'Mengulurkan lengan/badan untuk meraih mainan',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_12m_5',
        text: 'Menggenggam erat pensil',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_12m_6',
        text: 'Mengulang menirukan bunyi yang didengar & menyebut 2–3 suku kata',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_12m_7',
        text: 'Bereaksi terhadap suara perlahan atau bisikan',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_12m_8',
        text: 'Mengenal anggota keluarga & takut pada orang belum dikenal',
        domain: 'sosial',
      },
    ],
    stimulationTips: [
      'Latih bayi merambat di tepi sofa atau berjalan dituntun dengan kedua tangan secara bertahap.',
      'Sering sebutkan nama benda dan anggota keluarga (“Ini mama”, “Ini ayah”) dengan pelafalan jelas.',
      'Bermain bisik-bisik lembut dari sisi kiri/kanan untuk melatih kepekaan pendengaran.',
    ],
    consultReminder:
      'Konsultasikan ke Puskesmas bila di usia 12 bulan bayi belum bisa berdiri berpegangan, tidak merespons suara pelan/nama, atau belum menirukan suku kata sederhana.',
  },
  {
    id: 'sdidtk_12_18m',
    ageLabel: 'Usia 12 – 18 Bulan',
    shortLabel: '12–18 Bln',
    kiaPage: 'Hal. 68',
    minMonths: 12,
    maxMonths: 18,
    items: [
      {
        id: 'sdidtk_18m_1',
        text: 'Berdiri sendiri tanpa berpegangan',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_18m_2',
        text: 'Membungkuk memungut mainan lalu berdiri kembali',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_18m_3',
        text: 'Berjalan mundur lima langkah',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_18m_4',
        text: 'Memanggil ayah ("papa") dan ibu ("mama")',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_18m_5',
        text: 'Menumpuk dua kubus & memasukkan kubus ke kotak',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_18m_6',
        text: 'Menunjuk apa yang diinginkan tanpa menangis/merengek',
        domain: 'sosial',
      },
      {
        id: 'sdidtk_18m_7',
        text: 'Memperlihatkan rasa cemburu/bersaing',
        domain: 'sosial',
      },
    ],
    stimulationTips: [
      'Ajak anak bermain memasukkan balok ke kotak dan menumpuk 2–3 kubus sambil menghitung ceria.',
      'Dorong anak menunjuk dan menyebut kata sederhana daripada langsung menebak saat ia merengek.',
      'Berikan permainan dorong/tarik aman agar keseimbangan berjalan maju dan mundur makin mantap.',
    ],
    consultReminder:
      'Segera ke Puskesmas jika di usia 18 bulan anak belum bisa berjalan mandiri, belum bisa menunjuk benda yang diinginkan, atau belum punya kata bermakna.',
  },
  {
    id: 'sdidtk_18_24m',
    ageLabel: 'Usia 18 – 24 Bulan',
    shortLabel: '18–24 Bln',
    kiaPage: 'Hal. 69',
    minMonths: 18,
    maxMonths: 24,
    items: [
      {
        id: 'sdidtk_24m_1',
        text: 'Berdiri sendiri tanpa berpegangan 30 detik & berjalan tanpa terhuyung',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_24m_2',
        text: 'Menumpuk 4 buah kubus',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_24m_3',
        text: 'Memungut benda kecil dengan ibu jari dan jari telunjuk',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_24m_4',
        text: 'Menggelindingkan bola ke arah sasaran',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_24m_5',
        text: 'Menyebut 3–6 kata yang mempunyai arti',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_24m_6',
        text: 'Membantu/menirukan pekerjaan rumah tangga & memegang cangkir sendiri',
        domain: 'sosial',
      },
    ],
    stimulationTips: [
      'Libatkan anak dalam tugas ringan seperti memasukkan mainan ke keranjang atau mengelap meja.',
      'Mainkan bowling botol plastik atau menggelindingkan bola ke arah sasaran bersama MomDad.',
      'Bacakan buku bergambar setiap hari dan minta anak menunjuk serta menyebut nama gambarnya.',
    ],
    consultReminder:
      'Periksakan ke Puskesmas bila di usia 24 bulan anak belum bisa berjalan stabil, belum mengerti perintah sederhana, atau kosakata bermakna masih kurang dari 6 kata.',
  },
  {
    id: 'sdidtk_2_3y',
    ageLabel: 'Usia 2 – 3 Tahun',
    shortLabel: '2–3 Th',
    kiaPage: 'Hal. 79',
    minMonths: 24,
    maxMonths: 36,
    items: [
      {
        id: 'sdidtk_3y_1',
        text: 'Jalan naik tangga sendiri & menendang bola kecil',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_3y_2',
        text: 'Mencoret-coret pensil pada kertas',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_3y_3',
        text: 'Bicara dengan baik menggunakan 2 kata',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_3y_4',
        text: 'Menunjuk 1 atau lebih bagian tubuhnya ketika diminta',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_3y_5',
        text: 'Menyebut dengan benar nama 2 benda atau lebih pada gambar',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_3y_6',
        text: 'Makan nasi sendiri tanpa banyak tumpah & melepas pakaian sendiri',
        domain: 'sosial',
      },
    ],
    stimulationTips: [
      'Ajak anak bermain “Mana hidungmu?” dan menyanyikan lagu anggota tubuh.',
      'Sediakan krayon besar/pensil warna agar anak bebas mencoret dan melatih otot jari.',
      'Latih kemandirian dengan membiasakan anak makan menggunakan sendok sendiri dan melepas kaus sederhana.',
    ],
    consultReminder:
      'Konsultasikan ke Puskesmas apabila di usia 3 tahun anak belum bisa merangkai kalimat 2 kata, sulit memahami perintah sederhana, atau sering terjatuh saat berjalan.',
  },
  {
    id: 'sdidtk_3_4y',
    ageLabel: 'Usia 3 – 4 Tahun',
    shortLabel: '3–4 Th',
    kiaPage: 'Hal. 81',
    minMonths: 36,
    maxMonths: 48,
    items: [
      {
        id: 'sdidtk_4y_1',
        text: 'Berdiri 1 kaki selama 2 detik & melompat dengan kedua kaki diangkat',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_4y_2',
        text: 'Mengayuh sepeda roda tiga & menggambar garis lurus',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_4y_3',
        text: 'Menumpuk 8 buah kubus & mengenal 2–4 warna',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_4y_4',
        text: 'Menyebut nama, usia, dan tempat; mengerti arti di atas/bawah/depan',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_4y_5',
        text: 'Mencuci dan mengeringkan tangan sendiri & memakai baju/sepatu sendiri',
        domain: 'sosial',
      },
    ],
    stimulationTips: [
      'Bermain menaruh mainan “di atas meja”, “di bawah kursi”, atau “di depan pintu” agar anak paham konsep posisi.',
      'Ajak berlomba berdiri satu kaki seperti burung bangau dan menyusun menara 8 balok warna-warni.',
      'Jadikan rutinitas cuci tangan dan memakai sepatu sendiri sebagai momen pujian positif.',
    ],
    consultReminder:
      'Kunjungi Puskesmas jika di usia 4 tahun ucapan anak masih sulit dipahami orang lain, belum bisa melompat dua kaki, atau belum mampu mengikuti instruksi posisi sederhana.',
  },
  {
    id: 'sdidtk_4_5y',
    ageLabel: 'Usia 4 – 5 Tahun',
    shortLabel: '4–5 Th',
    kiaPage: 'Hal. 82',
    minMonths: 48,
    maxMonths: 60,
    items: [
      {
        id: 'sdidtk_5y_1',
        text: 'Berdiri 1 kaki 6 detik & melompat-lompat 1 kaki',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_5y_2',
        text: 'Menggambar tanda silang, lingkaran, dan orang dengan 3 bagian tubuh',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_5y_3',
        text: 'Mengancing baju, berpakaian sendiri & menggosok gigi tanpa dibantu',
        domain: 'sosial',
      },
      {
        id: 'sdidtk_5y_4',
        text: 'Menyebut nama lengkap, angka/menghitung jari, dan nama-nama hari',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_5y_5',
        text: 'Bereaksi tenang dan tidak rewel ketika ditinggal ibu',
        domain: 'sosial',
      },
    ],
    stimulationTips: [
      'Ajak bermain engklek (lompat 1 kaki) di halaman atau lantai dengan selotip warna.',
      'Nyanyikan lagu nama-nama hari dan ajak anak berlatih menggambar keluarga sederhana.',
      'Latih mengancing baju berukuran besar dan gosok gigi mandiri dengan timer 2 menit.',
    ],
    consultReminder:
      'Segera ke Puskesmas apabila di usia 5 tahun anak belum bisa menggambar bentuk sederhana, belum bisa berpakaian dengan sedikit bantuan, atau sangat cemas berlebihan saat berpisah.',
  },
  {
    id: 'sdidtk_5_6y',
    ageLabel: 'Usia 5 – 6 Tahun',
    shortLabel: '5–6 Th',
    kiaPage: 'Hal. 83',
    minMonths: 60,
    maxMonths: 72,
    items: [
      {
        id: 'sdidtk_6y_1',
        text: 'Berjalan lurus & berdiri 1 kaki selama 11 detik',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_6y_2',
        text: 'Menggambar orang lengkap dengan 6 bagian & menggambar segi empat',
        domain: 'motorik_halus',
      },
      {
        id: 'sdidtk_6y_3',
        text: 'Menangkap bola kecil dengan kedua tangan',
        domain: 'motorik_kasar',
      },
      {
        id: 'sdidtk_6y_4',
        text: 'Mengerti arti lawan kata & pembicaraan menggunakan >= 7 kata',
        domain: 'bahasa',
      },
      {
        id: 'sdidtk_6y_5',
        text: 'Mengenal warna-warni, angka 5–10, mengungkapkan simpati & mengikuti aturan permainan',
        domain: 'sosial',
      },
    ],
    stimulationTips: [
      'Main tebak lawan kata (besar–kecil, panas–dingin, cepat–lambat) saat perjalanan atau santai di rumah.',
      'Bermain lempar-tangkap bola kecil dan board game sederhana agar anak belajar menunggu giliran dan menaati aturan.',
      'Ajak anak bercerita lengkap tentang kegiatannya hari ini dan menggambar tokoh lengkap 6 bagian tubuh.',
    ],
    consultReminder:
      'Konsultasikan ke Puskesmas bila di usia 6 tahun anak kesulitan menangkap bola, kalimat masih sangat pendek, atau sulit mengikuti aturan permainan kelompok.',
  },
];

export const SDIDTK_TOTAL_ITEMS = SDIDTK_STAGES.reduce((acc, s) => acc + s.items.length, 0);

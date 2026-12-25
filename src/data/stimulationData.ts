export interface StimulationDomain {
  title: string;
  points: string[];
}

export interface ObservationItem {
  id: string;
  no: number;
  text: string;
}

export interface DailyPlaySlot {
  id: string;
  dayOrTime: string;
  pagi?: string;
  siang?: string;
  sore?: string;
  malam?: string;
  aktivitas?: string;
  catatan?: string;
}

export interface StimulationStageData {
  id: '0-6m' | '6-12m' | '1-2y' | '2-3y' | '3-4y' | '4-5y';
  label: string;
  summary: string;
  domains: StimulationDomain[];
  normalSigns: string[];
  redFlags: string[];
  parentTips: string[];
  observationScaleMode: 'binary' | 'abc';
  observationTotal: number;
  observationGuidance: {
    delayed: string;
    slightlyDelayed: string;
    satisfactory: string;
  };
  observations: ObservationItem[];
  scheduleType: 'weekly' | 'daily';
  schedule: DailyPlaySlot[];
}

export const STIMULATION_STAGES: StimulationStageData[] = [
  {
    id: '0-6m',
    label: 'Usia 0–6 Bulan',
    summary:
      'Periode emas awal perkembangan bayi di mana refleks bawaan berkembang menjadi gerakan sadar, respons sensorik, dan ikatan emosional hangat dengan orang tua.',
    domains: [
      {
        title: 'Perkembangan Fisik',
        points: [
          'Refleks: Bayi memiliki refleks menghisap, menggenggam, dan mencari sumber sentuhan.',
          'Gerakan: Mulai mencoba mengangkat kepala saat tengkurap (tummy time) serta menggerakkan tangan dan kaki.',
          'Panca Indera: Merespons suara lembut, cahaya, sentuhan, dan mulai mengenali wajah orang tua.',
        ],
      },
      {
        title: 'Perkembangan Kognitif',
        points: [
          'Perhatian: Fokus pada wajah orang terdekat dan objek yang bergerak perlahan.',
          'Memori: Mengenali suara ibu/ayah serta aroma yang familiar.',
          'Belajar Sensorik: Belajar melalui penglihatan, pendengaran, dan rabaan lembut.',
        ],
      },
      {
        title: 'Perkembangan Sosial & Emosional',
        points: [
          'Komunikasi: Berkomunikasi melalui tangisan, senyuman sosial, dan ekspresi wajah.',
          'Ikatan (Bonding): Membentuk kelekatan aman dengan orang tua melalui pelukan dan respons cepat.',
          'Emosi: Mulai menunjukkan rasa senang, tidak nyaman, dan marah.',
        ],
      },
    ],
    normalSigns: [
      'Menatap wajah orang tua dan mengikuti gerakan wajah.',
      'Menggerakkan tangan dan kaki secara sadar dan seimbang.',
      'Menyusui dengan efektif dan mengalami kenaikan berat badan yang baik.',
      'Tidur nyenyak sesuai kebutuhan tumbuh kembang bayi.',
    ],
    redFlags: [
      'Bayi tidak merespons suara keras atau cahaya.',
      'Bayi tidak mengikuti objek bergerak dengan matanya.',
      'Bayi tidak menunjukkan ketertarikan pada lingkungan sekitar.',
      'Kesulitan menyusu atau mengalami penurunan berat badan.',
      'Terus-menerus menangis dan sangat sulit ditenangkan.',
    ],
    parentTips: [
      'Berinteraksi secara teratur: Ajak bicara, nyanyikan lagu lembut, dan bacakan buku kontras tinggi.',
      'Tummy Time rutin: Tengkurapkan bayi secara bertahap untuk melatih otot leher dan punggung.',
      'Mainan aman: Berikan mainan bertekstur lembut atau kerincingan aman untuk eksplorasi.',
      'Sentuhan kulit (skin-to-skin): Pelukan dan pijat bayi mempererat ikatan dan menenangkan sistem saraf.',
      'Perhatikan tanda kelelahan: Hentikan stimulasi bila bayi mulai menguap atau memalingkan wajah.',
    ],
    observationScaleMode: 'binary',
    observationTotal: 20,
    observationGuidance: {
      delayed: '≤ 10 aktivitas tercapai: Perkembangan perlu evaluasi & konsultasi dokter anak.',
      slightlyDelayed: '11–15 aktivitas tercapai: Perkembangan agak terlambat, tingkatkan stimulasi harian.',
      satisfactory: '16–20 aktivitas tercapai: Perkembangan memuaskan sesuai usia.',
    },
    observations: [
      { id: '06m_1', no: 1, text: 'Memperlihatkan ketertarikannya pada wajah orang' },
      { id: '06m_2', no: 2, text: 'Merespon bunyi' },
      { id: '06m_3', no: 3, text: 'Merespon cahaya' },
      { id: '06m_4', no: 4, text: 'Memutar kepala ke arah samping' },
      { id: '06m_5', no: 5, text: 'Mengikuti arah benda bergerak' },
      { id: '06m_6', no: 6, text: 'Tersenyum' },
      { id: '06m_7', no: 7, text: 'Tertawa' },
      { id: '06m_8', no: 8, text: 'Kepala dan lengan bergerak bersamaan' },
      { id: '06m_9', no: 9, text: 'Mendengarkan suara atau bunyi' },
      { id: '06m_10', no: 10, text: 'Mengangkat kepala beberapa saat' },
      { id: '06m_11', no: 11, text: 'Kaki semakin menjulur panjang' },
      { id: '06m_12', no: 12, text: 'Mendorong kakinya ketika mengangkat kepala' },
      { id: '06m_13', no: 13, text: 'Fokus pada benda jarak dekat' },
      { id: '06m_14', no: 14, text: 'Bermain dengan tangannya' },
      { id: '06m_15', no: 15, text: 'Mencari benda dengan tangannya' },
      { id: '06m_16', no: 16, text: 'Senang melihat wajahnya di kaca' },
      { id: '06m_17', no: 17, text: 'Mendorong benda dengan telunjuknya' },
      { id: '06m_18', no: 18, text: 'Bermain dengan kakinya' },
      { id: '06m_19', no: 19, text: 'Fokus pada benda bergerak dan mencoba meraihnya' },
      { id: '06m_20', no: 20, text: 'Mulai menahan berat badan pada kaki saat ditopang' },
    ],
    scheduleType: 'weekly',
    schedule: [
      { id: '06m_sen', dayOrTime: 'Senin', pagi: 'Pijat bayi, ajak bicara dengan suara lembut', siang: 'Tummy time, main dengan mainan gantung di atas', sore: 'Nyanyikan lagu atau shalawat sebelum tidur', malam: 'Susui, peluk dengan hangat' },
      { id: '06m_sel', dayOrTime: 'Selasa', pagi: 'Bercermin, biarkan bayi melihat refleksinya', siang: 'Biarkan bayi menjelajahi sekitar di playmat', sore: 'Baca buku bergambar dengan intonasi bervariasi', malam: 'Susui, ayun dengan lembut' },
      { id: '06m_rab', dayOrTime: 'Rabu', pagi: 'Beri mainan bertekstur seperti kain lembut atau teether', siang: 'Tummy time di atas playmat', sore: 'Dengarkan murottal/musik tenang, gerakkan tangan dan kaki mengikuti irama', malam: 'Susui, peluk dengan hangat' },
      { id: '06m_kam', dayOrTime: 'Kamis', pagi: 'Bermain cilukba ceria', siang: 'Biarkan bayi bermain dengan mainan kesayangan', sore: 'Nyanyikan lagu pengantar tidur', malam: 'Susui, ayun dengan lembut' },
      { id: '06m_jum', dayOrTime: 'Jumat', pagi: 'Pijat bayi fokus pada tangan dan kaki', siang: 'Tummy time di atas bantal menyusui', sore: 'Baca buku bergambar kontras tinggi', malam: 'Susui, peluk dengan hangat' },
      { id: '06m_sab', dayOrTime: 'Sabtu', pagi: 'Main dengan mainan gantung, ganti posisi secara berkala', siang: 'Biarkan bayi mengamati lingkungan sekitar taman/rumah', sore: 'Gerakkan tangan dan kaki mengikuti irama lembut', malam: 'Susui, ayun dengan lembut' },
      { id: '06m_min', dayOrTime: 'Minggu', pagi: 'Bercermin, biarkan bayi melihat refleksinya', siang: 'Tummy time santai bersama Ayah dan Bunda', sore: 'Nyanyikan lagu/doa pengantar tidur', malam: 'Susui, peluk dengan hangat' },
    ],
  },
  {
    id: '6-12m',
    label: 'Usia 6–12 Bulan',
    summary:
      'Bayi mulai duduk mandiri, merangkak, belajar menggenggam benda kecil (pincer grasp), mengoceh suku kata, dan memahami sebab-akibat sederhana.',
    domains: [
      {
        title: 'Perkembangan Fisik',
        points: [
          'Gerakan: Mulai berguling, duduk tanpa bantuan, merangkak, hingga berdiri berpegangan.',
          'Koordinasi Tangan: Mengambil benda kecil dengan ibu jari dan telunjuk lalu memasukkannya ke wadah.',
        ],
      },
      {
        title: 'Perkembangan Kognitif',
        points: [
          'Pemecahan Masalah: Menarik selimut atau menyingkirkan penghalang untuk meraih mainan.',
          'Memori (Object Permanence): Mengingat benda yang disembunyikan.',
          'Sebab-Akibat: Memahami bahwa menjatuhkan atau memukul mainan akan menimbulkan bunyi.',
        ],
      },
      {
        title: 'Perkembangan Bahasa & Sosial',
        points: [
          'Babbling: Mengucapkan suku kata berulang seperti "mama", "papa", "dada".',
          'Menunjuk: Menunjuk benda yang diinginkan dan menoleh ketika namanya dipanggil.',
          'Interaksi: Senang bermain cilukba, melambaikan tangan, dan meniru ekspresi orang dewasa.',
        ],
      },
    ],
    normalSigns: [
      'Duduk stabil dan mulai merangkak atau merayap.',
      'Berdiri sambil berpegangan pada perabot aman.',
      'Mengucapkan beberapa kata sederhana dan merespons panggilan nama.',
    ],
    redFlags: [
      'Belum menunjukkan tanda-tanda duduk, merangkak, atau menumpu berat pada kaki.',
      'Tidak merespons suara keras atau ketika dipanggil namanya.',
      'Sulit fokus atau tidak melakukan kontak mata saat berinteraksi.',
    ],
    parentTips: [
      'Berikan mainan yang dapat digenggam, diketuk, atau ditumpuk seperti cangkir susun.',
      'Bacakan buku papan (board book) sambil menunjuk gambar dan menirukan suara hewan.',
      'Ajak bayi mengeksplorasi lingkungan taman atau tekstur alami dengan pengawasan.',
    ],
    observationScaleMode: 'binary',
    observationTotal: 20,
    observationGuidance: {
      delayed: '≤ 10 aktivitas tercapai: Perkembangan terlambat, konsultasikan dengan tenaga kesehatan.',
      slightlyDelayed: '11–15 aktivitas tercapai: Agak terlambat, perbanyak stimulasi interaktif.',
      satisfactory: '16–20 aktivitas tercapai: Perkembangan memuaskan.',
    },
    observations: [
      { id: '612m_1', no: 1, text: 'Berguling-guling' },
      { id: '612m_2', no: 2, text: 'Mencoba maju dengan cara menyorongkan tubuhnya' },
      { id: '612m_3', no: 3, text: 'Meniru mimik muka' },
      { id: '612m_4', no: 4, text: 'Meraih dan mencoba menggenggam benda yang besar' },
      { id: '612m_5', no: 5, text: 'Menggaruk benda kecil dalam usaha menggenggamnya' },
      { id: '612m_6', no: 6, text: 'Menggenggam benda kecil dengan ibu jari dan telunjuknya' },
      { id: '612m_7', no: 7, text: 'Memindahkan benda dari tangan satu ke tangan lainnya' },
      { id: '612m_8', no: 8, text: 'Merangkak atau merayap' },
      { id: '612m_9', no: 9, text: 'Menjatuhkan dan membungkuk untuk mengambil benda kecil' },
      { id: '612m_10', no: 10, text: 'Merespon bila namanya dipanggil dan mengenal beberapa kata' },
      { id: '612m_11', no: 11, text: 'Bermain Cilukba' },
      { id: '612m_12', no: 12, text: 'Meniru bunyi yang didengarnya dan menciptakan bunyi baru' },
      { id: '612m_13', no: 13, text: 'Menyelesaikan persoalan sederhana (menyingkirkan penghalang mainan)' },
      { id: '612m_14', no: 14, text: 'Merespon lagu dan irama' },
      { id: '612m_15', no: 15, text: 'Mencoba berdiri' },
      { id: '612m_16', no: 16, text: 'Memperhatikan suatu benda untuk beberapa saat (melihat buku)' },
      { id: '612m_17', no: 17, text: 'Bertepuk tangan atau melambai saat diajak bermain' },
      { id: '612m_18', no: 18, text: 'Memasukkan dan mengeluarkan benda dari wadah' },
      { id: '612m_19', no: 19, text: 'Mengucapkan kata sederhana seperti mama, papa' },
      { id: '612m_20', no: 20, text: 'Mulai melangkah dengan berpegangan atau berjalan sendiri' },
    ],
    scheduleType: 'weekly',
    schedule: [
      { id: '612m_sen', dayOrTime: 'Senin', pagi: 'Tummy time & eksplorasi mainan berbeda tekstur', siang: 'Main bola besar, ajak bayi mendorong atau melempar', sore: 'Mandi sambil bernyanyi lagu ceria', malam: 'Bacakan doa & peluk sebelum tidur' },
      { id: '612m_sel', dayOrTime: 'Selasa', pagi: 'Mainan susun seperti balok lembut atau donat ring', siang: 'Biarkan bayi merangkak menjelajahi area aman', sore: 'Dengarkan musik/nasyid, ajak bayi bergoyang', malam: 'Rutinitas tenang sebelum tidur' },
      { id: '612m_rab', dayOrTime: 'Rabu', pagi: 'Main petak umpet mainan di balik selimut', siang: 'Latih duduk/tummy time sambil menunjukkan gambar', sore: 'Main boneka jari dengan cerita sederhana', malam: 'Usapan lembut & doa tidur' },
      { id: '612m_kam', dayOrTime: 'Kamis', pagi: 'Mainan berbunyi (drum kecil/kerincingan)', siang: 'Eksplorasi mainan kesayangan', sore: 'Baca buku cerita interaktif, ajak menunjuk gambar', malam: 'Senandung doa & tidur nyenyak' },
      { id: '612m_jum', dayOrTime: 'Jumat', pagi: 'Mainan yang bisa didorong seperti mobil kayu kecil', siang: 'Latihan meraih benda di atas playmat', sore: 'Main air aman di bak mandi', malam: 'Pelukan hangat & murottal tenang' },
      { id: '612m_sab', dayOrTime: 'Sabtu', pagi: 'Jalan pagi di taman, eksplorasi rumput/daun', siang: 'Bermain bola bersama Ayah dan Bunda', sore: 'Bernyanyi bersama keluarga', malam: 'Istirahat malam teratur' },
      { id: '612m_min', dayOrTime: 'Minggu', pagi: 'Main menumpuk cangkir/mangkuk warna-warni', siang: 'Bermain bebas di ruang keluarga', sore: 'Mandi sore ceria & pijat ringan', malam: 'Doa & cerita pengantar tidur' },
    ],
  },
  {
    id: '1-2y',
    label: 'Usia 1–2 Tahun',
    summary:
      'Anak mulai berjalan mantap, berlari kecil, menumpuk balok, memahami perintah sederhana, menyebutkan nama benda, serta menumbuhkan rasa ingin tahu dan kemandirian.',
    domains: [
      {
        title: 'Motorik Halus & Kasar',
        points: [
          'Motorik Halus: Menumpuk 2–3 balok, membuat coretan krayon, memegang sendok, membuka/menutup wadah.',
          'Motorik Kasar: Berjalan mantap, berlari kecil, menendang bola, menaiki tangga dengan bantuan, melompat kecil.',
        ],
      },
      {
        title: 'Kognitif & Bahasa',
        points: [
          'Kognitif: Memahami konsep besar-kecil, atas-bawah, dalam-luar, dan imajinasi bermain pura-pura.',
          'Bahasa: Kosakata bertambah pesat, menyusun 2 kata, memahami perintah sederhana.',
        ],
      },
      {
        title: 'Sosial & Kemandirian',
        points: [
          'Meniru aktivitas orang dewasa (menyapu, menelepon, menyuapi boneka).',
          'Mulai menunjukkan keinginan makan dan berpakaian sendiri serta mengekspresikan emosi dengan lebih jelas.',
        ],
      },
    ],
    normalSigns: [
      'Berjalan mandiri dan mulai berlari.',
      'Menunjuk benda untuk menyatakan keinginan.',
      'Mengucapkan minimal 5–20 kata bermakna dan memahami instruksi 1 langkah.',
    ],
    redFlags: [
      'Belum bisa berjalan mandiri hingga usia 18 bulan.',
      'Tidak menunjuk untuk menunjukkan ketertarikan atau tidak meniru kata.',
      'Kehilangan kemampuan bicara atau motorik yang sebelumnya sudah dikuasai.',
    ],
    parentTips: [
      'Sediakan krayon besar dan kertas agar anak bebas mencoret untuk melatih otot jari.',
      'Ajak berbicara setiap hari dengan kalimat jelas dan sebutkan nama benda di sekitar.',
      'Berikan pujian tulus setiap kali anak mencoba melakukan hal baru secara mandiri.',
    ],
    observationScaleMode: 'binary',
    observationTotal: 17,
    observationGuidance: {
      delayed: '≤ 10 aktivitas tercapai: Perkembangan terlambat, disarankan konsultasi dokter anak.',
      slightlyDelayed: '11–15 aktivitas tercapai: Agak terlambat, maksimalkan jadwal main harian.',
      satisfactory: '16–17 aktivitas tercapai: Perkembangan memuaskan.',
    },
    observations: [
      { id: '12y_1', no: 1, text: 'Merangkak menaiki anak tangga' },
      { id: '12y_2', no: 2, text: 'Menumpuk 2 atau 3 benda' },
      { id: '12y_3', no: 3, text: 'Menunjuk untuk menyatakan keinginannya' },
      { id: '12y_4', no: 4, text: 'Mengikuti petunjuk sederhana' },
      { id: '12y_5', no: 5, text: 'Memegang pensil warna dan membuat garis' },
      { id: '12y_6', no: 6, text: 'Menaruh benda dalam wadah' },
      { id: '12y_7', no: 7, text: 'Mengguncangkan benda keluar dari wadahnya' },
      { id: '12y_8', no: 8, text: 'Melempar benda keluar dari wadahnya' },
      { id: '12y_9', no: 9, text: 'Mengikuti perintah sederhana' },
      { id: '12y_10', no: 10, text: 'Menyebutkan nama benda sederhana (misal: Bola, Rumah)' },
      { id: '12y_11', no: 11, text: 'Mulai berlari' },
      { id: '12y_12', no: 12, text: 'Mampu mengingat gambar satu benda' },
      { id: '12y_13', no: 13, text: 'Membuka laci atau keranjang karena rasa ingin tahu' },
      { id: '12y_14', no: 14, text: 'Duduk dengan tenang mendengar cerita sederhana' },
      { id: '12y_15', no: 15, text: 'Melempar bola ke arah orang lain' },
      { id: '12y_16', no: 16, text: 'Menendang bola' },
      { id: '12y_17', no: 17, text: 'Berjalan mundur' },
    ],
    scheduleType: 'daily',
    schedule: [
      { id: '12y_p1', dayOrTime: 'Pagi (09.00–10.00)', aktivitas: 'Bermain dengan balok susun', catatan: 'Stimulasi motorik halus dan pemecahan masalah' },
      { id: '12y_s1', dayOrTime: 'Siang (11.00–12.00)', aktivitas: 'Membaca buku bergambar', catatan: 'Merangsang perkembangan bahasa dan imajinasi' },
      { id: '12y_so1', dayOrTime: 'Sore (15.00–16.00)', aktivitas: 'Bermain di luar ruangan', catatan: 'Olahraga ringan seperti bermain bola atau berlari' },
      { id: '12y_so2', dayOrTime: 'Sore (16.00–17.00)', aktivitas: 'Bermain sensori air atau pasir', catatan: 'Eksplorasi sensori tekstur dan koordinasi tangan' },
      { id: '12y_m1', dayOrTime: 'Malam (Sebelum Tidur)', aktivitas: 'Cerita pendek & doa tidur', catatan: 'Menenangkan dan mempererat ikatan emosional' },
    ],
  },
  {
    id: '2-3y',
    label: 'Usia 2–3 Tahun',
    summary:
      'Masa transisi menuju kemandirian lebih besar: menumpuk menara 6+ balok, membuat kalimat 2–3 kata, bermain peran, mengenal identitas diri, dan mulai berlatih toilet training.',
    domains: [
      {
        title: 'Motorik Halus & Kasar',
        points: [
          'Motorik Halus: Membuat lingkaran sederhana, menumpuk 6+ balok, makan sendiri dengan sendok/garpu.',
          'Motorik Kasar: Berlari stabil, menaiki tangga bergantian kaki, melompat dengan dua kaki.',
        ],
      },
      {
        title: 'Kognitif & Bahasa',
        points: [
          'Kognitif: Memahami konsep tinggi-rendah, banyak-sedikit, panas-dingin, buka-tutup.',
          'Bahasa: Menggunakan kata ganti "aku", "kamu", dan merangkai kalimat 2–3 kata.',
        ],
      },
      {
        title: 'Sosial & Emosional',
        points: [
          'Mulai bermain bersama teman sebaya dan menyukai permainan pura-pura (dokter, memasak).',
          'Mengenali emosi dasar (senang, sedih, marah) serta ikut membereskan mainan.',
        ],
      },
    ],
    normalSigns: [
      'Menyusun kalimat 2–3 kata yang dipahami orang tua.',
      'Mengikuti instruksi 2 langkah sederhana.',
      'Menunjukkan minat bermain bersama anak lain.',
    ],
    redFlags: [
      'Bicara belum jelas atau belum bisa merangkai 2 kata.',
      'Sering jatuh atau kesulitan menaiki tangga.',
      'Tidak tertarik berinteraksi atau bermain pura-pura.',
    ],
    parentTips: [
      'Ajak anak membantu tugas ringan rumah tangga seperti merapikan mainan ke keranjang.',
      'Sediakan puzzle 3–4 keping, playdough aman, dan balok kayu untuk melatih fokus.',
      'Validasi emosi anak ketika marah atau sedih sambil membimbing cara mengungkapkannya.',
    ],
    observationScaleMode: 'binary',
    observationTotal: 20,
    observationGuidance: {
      delayed: '≤ 10 aktivitas tercapai: Perkembangan terlambat, konsultasikan dengan ahli tumbuh kembang.',
      slightlyDelayed: '11–15 aktivitas tercapai: Agak terlambat, perbanyak stimulasi bermain peran & bahasa.',
      satisfactory: '16–20 aktivitas tercapai: Perkembangan memuaskan.',
    },
    observations: [
      { id: '23y_1', no: 1, text: 'Membuka dan menutup pintu' },
      { id: '23y_2', no: 2, text: 'Berlari dengan baik' },
      { id: '23y_3', no: 3, text: 'Senang memanjat dengan pengawasan' },
      { id: '23y_4', no: 4, text: 'Menuruni anak tangga satu demi satu secara perlahan' },
      { id: '23y_5', no: 5, text: 'Menumpuk benda lebih tinggi (6 benda atau lebih)' },
      { id: '23y_6', no: 6, text: 'Menggunakan pensil warna untuk membuat coretan terarah' },
      { id: '23y_7', no: 7, text: 'Dapat melipat kertas bila dicontohkan terlebih dahulu' },
      { id: '23y_8', no: 8, text: 'Mencoba memakai dan mencopot baju sendiri' },
      { id: '23y_9', no: 9, text: 'Menggunakan dua kata atau lebih ketika berbicara' },
      { id: '23y_10', no: 10, text: 'Mulai senang mendengarkan cerita bergambar' },
      { id: '23y_11', no: 11, text: 'Melompat dari tempat lebih tinggi ke tempat lebih rendah' },
      { id: '23y_12', no: 12, text: 'Ikut aktif dalam permainan' },
      { id: '23y_13', no: 13, text: 'Ikut membereskan mainan' },
      { id: '23y_14', no: 14, text: 'Hapal nama lengkapnya' },
      { id: '23y_15', no: 15, text: 'Tahu jenis kelaminnya' },
      { id: '23y_16', no: 16, text: 'Tahu berapa umurnya' },
      { id: '23y_17', no: 17, text: 'Meniru tingkah laku dan suara' },
      { id: '23y_18', no: 18, text: 'Berdiri seimbang di atas satu kaki untuk beberapa saat' },
      { id: '23y_19', no: 19, text: 'Mengerti konsep sederhana (atas/bawah, panas/dingin, kecil/besar)' },
      { id: '23y_20', no: 20, text: 'Terlibat dalam permainan konsentrasi (memilah/memasangkan)' },
    ],
    scheduleType: 'daily',
    schedule: [
      { id: '23y_p1', dayOrTime: 'Pagi (09.00–10.00)', aktivitas: 'Bermain di luar ruangan', catatan: 'Olahraga ringan seperti bermain bola atau berlari' },
      { id: '23y_s1', dayOrTime: 'Siang (11.00–12.00)', aktivitas: 'Menggambar dan mewarnai', catatan: 'Mengembangkan kreativitas dan pegangan pensil' },
      { id: '23y_so1', dayOrTime: 'Sore (15.00–16.00)', aktivitas: 'Bermain peran (pretend play)', catatan: 'Berpura-pura menjadi dokter, koki, atau meniru hewan' },
      { id: '23y_so2', dayOrTime: 'Sore (16.00–17.00)', aktivitas: 'Menyanyi lagu anak & bergerak', catatan: 'Merangsang motorik dan kekayaan kosakata' },
      { id: '23y_m1', dayOrTime: 'Malam (Sebelum Tidur)', aktivitas: 'Membaca kisah teladan & doa', catatan: 'Menenangkan pikiran dan memperkuat bonding' },
    ],
  },
  {
    id: '3-4y',
    label: 'Usia 3–4 Tahun',
    summary:
      'Anak mulai menggunting, mengayuh sepeda roda tiga, mengenal 8 warna dasar dan bentuk geometri, menghitung benda 1–4, serta belajar berbagi dan bergiliran.',
    domains: [
      {
        title: 'Motorik Halus & Kasar',
        points: [
          'Motorik Halus: Menggambar orang dengan bagian tubuh, memakai gunting anak, memakai/melepas sepatu.',
          'Motorik Kasar: Mengendarai sepeda roda tiga, naik turun tangga bergantian kaki, melompat satu kaki.',
        ],
      },
      {
        title: 'Kognitif & Bahasa',
        points: [
          'Berpikir Simbolis: Memahami gambar/kata mewakili benda nyata, mengenal 8 warna & bentuk geometri.',
          'Komunikasi: Menceritakan kembali cerita sederhana dan bercakap-cakap aktif.',
        ],
      },
      {
        title: 'Sosial & Empati',
        points: [
          'Belajar bermain kooperatif, menunggu giliran, dan memahami aturan permainan.',
          'Menunjukkan rasa empati saat teman atau anggota keluarga bersedih.',
        ],
      },
    ],
    normalSigns: [
      'Berbicara dengan kalimat lengkap yang mudah dipahami orang lain.',
      'Mengenal minimal beberapa warna dan bentuk dasar.',
      'Dapat berpisah sejenak dari orang tua tanpa menangis berlebihan.',
    ],
    redFlags: [
      'Sulit memahami perintah sederhana atau berbicara kurang jelas.',
      'Tidak bisa melompat di tempat atau sangat canggung memegang krayon.',
      'Menghindari kontak mata dan tidak mau berinteraksi dengan sebaya.',
    ],
    parentTips: [
      'Ajak bermain eksperimen sains sederhana seperti benda tenggelam dan mengambang.',
      'Berikan pujian atas usaha anak dan jangan membandingkan dengan anak lain.',
      'Latih anak mengancingkan baju atau merapikan peralatan setelah bermain.',
    ],
    observationScaleMode: 'binary',
    observationTotal: 20,
    observationGuidance: {
      delayed: '≤ 10 aktivitas tercapai: Perkembangan terlambat, evaluasi bersama dokter anak.',
      slightlyDelayed: '11–15 aktivitas tercapai: Agak terlambat, perlu stimulasi terarah.',
      satisfactory: '16–20 aktivitas tercapai: Perkembangan memuaskan.',
    },
    observations: [
      { id: '34y_1', no: 1, text: 'Naik turun tangga dengan kaki kiri dan kanan bergantian' },
      { id: '34y_2', no: 2, text: 'Mencoba mencontoh bentuk lingkaran, kotak, segitiga, dan oval' },
      { id: '34y_3', no: 3, text: 'Memasang dan mencopot sepatu' },
      { id: '34y_4', no: 4, text: 'Menghitung 1 sampai 4 benda yang sama' },
      { id: '34y_5', no: 5, text: 'Mengulang sedikitnya 3 benda terakhir yang berurutan disebutkan' },
      { id: '34y_6', no: 6, text: 'Mampu menceritakan kembali cerita sederhana atau pengalaman' },
      { id: '34y_7', no: 7, text: 'Bermain permainan individu sederhana di antara teman lain' },
      { id: '34y_8', no: 8, text: 'Mencopot kancing baju sendiri' },
      { id: '34y_9', no: 9, text: 'Mengendarai sepeda roda tiga dengan koordinasi baik' },
      { id: '34y_10', no: 10, text: 'Berbicara kalimat pendek dan sederhana' },
      { id: '34y_11', no: 11, text: 'Tampak mengerti aturan permainan' },
      { id: '34y_12', no: 12, text: 'Bermain lompat engklek/satu kaki' },
      { id: '34y_13', no: 13, text: 'Memotong kertas dengan gunting anak dengan arahan' },
      { id: '34y_14', no: 14, text: 'Mengenali 8 warna dasar' },
      { id: '34y_15', no: 15, text: 'Memecahkan persoalan sederhana (tenggelam/mengambang, puzzle)' },
      { id: '34y_16', no: 16, text: 'Mengenal bentuk lingkaran, kotak, segitiga, dan oval' },
      { id: '34y_17', no: 17, text: 'Mengenal beberapa huruf alfabet' },
      { id: '34y_18', no: 18, text: 'Mampu berjalan seimbang pada titian sempit' },
      { id: '34y_19', no: 19, text: 'Menyelesaikan perintah sederhana' },
      { id: '34y_20', no: 20, text: 'Melompat satu kaki dengan teknik yang lebih seimbang' },
    ],
    scheduleType: 'daily',
    schedule: [
      { id: '34y_p1', dayOrTime: 'Pagi (09.00–10.00)', aktivitas: 'Bermain imajinasi & balok', catatan: 'Sediakan mainan yang merangsang kreativitas & cerita' },
      { id: '34y_s1', dayOrTime: 'Siang (11.00–12.00)', aktivitas: 'Camilan sehat & mendengarkan cerita', catatan: 'Pilih buku cerita sesuai usia lalu diskusikan' },
      { id: '34y_so1', dayOrTime: 'Sore (15.00–16.00)', aktivitas: 'Kerajinan tangan / adonan playdough', catatan: 'Melatih kelenturan jari dengan bahan aman' },
      { id: '34y_so2', dayOrTime: 'Sore (16.00–17.00)', aktivitas: 'Bermain peran & gerak aktif', catatan: 'Mengasah empati, koordinasi tubuh, dan kerja sama' },
      { id: '34y_m1', dayOrTime: 'Malam (Sebelum Tidur)', aktivitas: 'Membaca doa & bercerita', catatan: 'Menenangkan anak sebelum tidur malam' },
    ],
  },
  {
    id: '4-5y',
    label: 'Usia 4–5 Tahun',
    summary:
      'Persiapan prasekolah: mengancingkan baju sendiri, menulis huruf & angka awal, berpikir logis konsep waktu, melompat satu kaki seimbang, serta siap berinteraksi sosial secara mandiri.',
    domains: [
      {
        title: 'Motorik Halus & Kasar',
        points: [
          'Motorik Halus: Menggambar rumah/manusia lebih detail, menggunting rapi, mengancingkan baju, mencoba menulis huruf & angka.',
          'Motorik Kasar: Melompat tali, menendang bola tepat sasaran, menjaga keseimbangan berdiri satu kaki.',
        ],
      },
      {
        title: 'Kognitif & Bahasa',
        points: [
          'Berpikir Logis: Memahami sebab-akibat, konsep waktu (kemarin, hari ini, besok), dan ruang.',
          'Bahasa: Bercerita secara runtut, mengikuti instruksi kompleks, tertarik membaca kata sederhana.',
        ],
      },
      {
        title: 'Sosial & Kemandirian',
        points: [
          'Mandiri dalam aktivitas toilet, mandi, makan, dan berpakaian.',
          'Memahami aturan kelompok, sabar menunggu giliran, dan mulai bersemangat bersekolah.',
        ],
      },
    ],
    normalSigns: [
      'Menceritakan pengalaman sehari-hari dengan kalimat runtut.',
      'Mengenal huruf, angka 1–5+, dan delapan warna dasar.',
      'Dapat bekerja sama dalam permainan kelompok.',
    ],
    redFlags: [
      'Tidak mampu mengikuti instruksi 2–3 langkah atau bercerita secara runtut.',
      'Sangat cemas saat berpisah atau kesulitan berinteraksi dengan teman sebaya.',
      'Tidak mampu memegang pensil atau melompat dengan kedua kaki.',
    ],
    parentTips: [
      'Gunakan metode observasi skala A (Sering), B (Jarang), C (Hampir Tidak Pernah) untuk melihat kebiasaan nyata anak.',
      'Latih kemandirian kecil setiap hari seperti memakai sepatu dan membereskan peralatan makan.',
      'Diskusikan cerita yang dibaca atau ditonton bersama untuk melatih nalar kritis dan nilai adab.',
    ],
    observationScaleMode: 'abc',
    observationTotal: 36,
    observationGuidance: {
      delayed: '≥ 20 aktivitas bernilai C (Hampir Tidak Pernah) atau ≤ 19 bernilai A: Perlu perhatian khusus.',
      slightlyDelayed: '20–29 aktivitas bernilai A (Sering): Perkembangan cukup baik, teruskan stimulasi rutin.',
      satisfactory: '30–36 aktivitas bernilai A (Sering): Perkembangan sangat memuaskan.',
    },
    observations: [
      { id: '45y_1', no: 1, text: 'Toilet training' },
      { id: '45y_2', no: 2, text: 'Makan dengan sendok dan garpu' },
      { id: '45y_3', no: 3, text: 'Duduk tenang untuk beberapa saat' },
      { id: '45y_4', no: 4, text: 'Senang bila mendengarkan cerita' },
      { id: '45y_5', no: 5, text: 'Memakai jaket sendiri tanpa bantuan' },
      { id: '45y_6', no: 6, text: 'Mampu mengancingkan jaket sendiri' },
      { id: '45y_7', no: 7, text: 'Mampu memakai sepatu sendiri dengan benar' },
      { id: '45y_8', no: 8, text: 'Membereskan mainan bila diminta' },
      { id: '45y_9', no: 9, text: 'Senang berada di antara orang lain' },
      { id: '45y_10', no: 10, text: 'Memperhatikan/merawat barangnya sendiri' },
      { id: '45y_11', no: 11, text: 'Berbagi dan mau bergiliran' },
      { id: '45y_12', no: 12, text: 'Biasanya menerima apa yang dibatasi orang tua' },
      { id: '45y_13', no: 13, text: 'Berbagi perhatian orang tua dengan saudara' },
      { id: '45y_14', no: 14, text: 'Mengikuti petunjuk sederhana' },
      { id: '45y_15', no: 15, text: 'Berkunjung ke kerabat tanpa orang tua untuk waktu pendek' },
      { id: '45y_16', no: 16, text: 'Mampu menyebut nama lengkap dirinya' },
      { id: '45y_17', no: 17, text: 'Mengerti konsep besar/kecil, keluar/masuk, naik/turun, buka/tutup' },
      { id: '45y_18', no: 18, text: 'Mengenali benda yang biasa ditemui di rumah' },
      { id: '45y_19', no: 19, text: 'Memperlihatkan citra diri yang positif' },
      { id: '45y_20', no: 20, text: 'Bertanya untuk memperoleh informasi' },
      { id: '45y_21', no: 21, text: 'Mengerti konsep angka (1–5)' },
      { id: '45y_22', no: 22, text: 'Mengenali suara-suara yang biasa ada di rumah' },
      { id: '45y_23', no: 23, text: 'Menceritakan pengalamannya' },
      { id: '45y_24', no: 24, text: 'Menyebutkan kegunaan benda di rumah (jaket dipakai, pisang dimakan)' },
      { id: '45y_25', no: 25, text: 'Mengenali delapan warna dasar' },
      { id: '45y_26', no: 26, text: 'Mengenali huruf dan suara' },
      { id: '45y_27', no: 27, text: 'Mengulang 2–3 hal dalam konsep sama: (5,7,9), (merah,biru,kuning)' },
      { id: '45y_28', no: 28, text: 'Melompat 2–3 kali dengan satu kaki dalam satu garis' },
      { id: '45y_29', no: 29, text: 'Mampu menangkap bola yang cukup besar' },
      { id: '45y_30', no: 30, text: 'Mampu berlari atau berhenti dengan perintah' },
      { id: '45y_31', no: 31, text: 'Mampu menggambar gambar sederhana' },
      { id: '45y_32', no: 32, text: 'Mampu membedakan bentuk-bentuk yang berlainan' },
      { id: '45y_33', no: 33, text: 'Mampu mencontoh gambar lingkaran atau kotak' },
      { id: '45y_34', no: 34, text: 'Berdiskusi cerita yang didengar atau dilihat' },
      { id: '45y_35', no: 35, text: 'Memilah objek atau gambar yang hampir sama' },
      { id: '45y_36', no: 36, text: 'Memperlihatkan keinginannya untuk bersekolah' },
    ],
    scheduleType: 'daily',
    schedule: [
      { id: '45y_p1', dayOrTime: 'Pagi (09.00–10.00)', aktivitas: 'Camilan sehat & mendengarkan cerita', catatan: 'Diskusikan hikmah cerita untuk melatih pemahaman' },
      { id: '45y_s1', dayOrTime: 'Siang (11.00–12.00)', aktivitas: 'Bermain mainan konstruktif / menggambar', catatan: 'Merangsang imajinasi, huruf awal, dan angka' },
      { id: '45y_so1', dayOrTime: 'Sore (15.00–16.00)', aktivitas: 'Kerajinan tangan menggunting & menempel', catatan: 'Gunakan bahan aman untuk koordinasi mata-tangan' },
      { id: '45y_so2', dayOrTime: 'Sore (16.00–17.00)', aktivitas: 'Bermain peran & olahraga luar ruang', catatan: 'Dokter-dokteran, menendang bola sasaran, melompat' },
      { id: '45y_m1', dayOrTime: 'Malam (Sebelum Tidur)', aktivitas: 'Membaca buku, puzzle tenang, atau murottal', catatan: 'Ciptakan suasana kamar yang tenang dan nyaman' },
    ],
  },
];

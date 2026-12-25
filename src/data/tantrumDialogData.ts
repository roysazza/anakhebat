export type TantrumCategoryId =
  | 'validasi'
  | 'memukul'
  | 'larangan'
  | 'tempat_umum'
  | 'kakak_adik'
  | 'transisi'
  | 'menenangkan'
  | 'setelah';

export interface TantrumDialogCard {
  id: string;
  category: TantrumCategoryId;
  situation: string;
  ageRange: string;
  avoidPhrase: string;
  sayPhrase: string;
  toneHint: string;
  followUpAction: string;
}

export const TANTRUM_CATEGORIES: {
  id: TantrumCategoryId;
  label: string;
  shortDesc: string;
  badgeTone: string;
}[] = [
  {
    id: 'validasi',
    label: 'Validasi Emosi',
    shortDesc: 'Saat tangis meledak & anak merasa tidak didengar',
    badgeTone: 'bg-[#FCE7F3] text-[#9D174D] border-[#F9A8D4]',
  },
  {
    id: 'memukul',
    label: 'Memukul & Melempar',
    shortDesc: 'Batasan fisik tegas tanpa ikut berteriak',
    badgeTone: 'bg-[#FFE4E6] text-[#9F1239] border-[#FDA4AF]',
  },
  {
    id: 'larangan',
    label: 'Menolak Larangan',
    shortDesc: 'Saat keinginan tidak dituruti atau stop gadget',
    badgeTone: 'bg-[#E0F2FE] text-[#0369A1] border-[#7DD3FC]',
  },
  {
    id: 'tempat_umum',
    label: 'Di Tempat Umum',
    shortDesc: 'Tetap tenang di toko, mal, atau rumah kerabat',
    badgeTone: 'bg-[#EDE9FE] text-[#5B21B6] border-[#C4B5FD]',
  },
  {
    id: 'kakak_adik',
    label: 'Rebutan & Konflik',
    shortDesc: 'Saat bertengkar dengan saudara atau teman',
    badgeTone: 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]',
  },
  {
    id: 'transisi',
    label: 'Transisi Rutinitas',
    shortDesc: 'Susah mandi, pulang main, atau jam tidur',
    badgeTone: 'bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]',
  },
  {
    id: 'menenangkan',
    label: 'Mengajak Tenang',
    shortDesc: 'Napas bersama, pelukan & regulasi diri',
    badgeTone: 'bg-[#DCFCE7] text-[#047857] border-[#86EFAC]',
  },
  {
    id: 'setelah',
    label: 'Setelah Reda',
    shortDesc: 'Refleksi hangat & mencari solusi bersama',
    badgeTone: 'bg-[#F0F9FF] text-[#0C4A6E] border-[#BAE6FD]',
  },
];

export const QUICK_CALM_STEPS = [
  {
    step: '1',
    title: 'Tenangkan Diri Dulu',
    desc: 'Tarik napas 3 detik, hembuskan pelan. Nada suara MomDad yang rendah membantu meredam badai emosi anak.',
  },
  {
    step: '2',
    title: 'Sejajarkan Mata & Jaga Aman',
    desc: 'Duduk atau berlutut setinggi anak. Pastikan tidak ada benda keras di dekatnya tanpa menahan tubuhnya secara kasar.',
  },
  {
    step: '3',
    title: 'Validasi Dulu, Batasan Tetap',
    desc: 'Sebutkan perasaan anak dengan kalimat pendek. Perasaan marah itu boleh, tapi perilaku menyakiti tetap tidak boleh.',
  },
];

export const TANTRUM_DIALOGS: TantrumDialogCard[] = [
  // 1. Validasi Emosi (6)
  {
    id: 'val_1',
    category: 'validasi',
    situation: 'Anak menangis keras dan menjerit tanpa mau menjelaskan',
    ageRange: '1–6 Th',
    avoidPhrase: '"Sudah! Berisik sekali, jangan nangis terus!"',
    sayPhrase:
      '"Kamu lagi kesal banget ya, Nak. Bunda dengar kamu marah. Bunda temani di sini sampai hatimu lebih tenang."',
    toneHint: 'Suara pelan, lambat, tubuh rileks menghadap anak.',
    followUpAction: 'Berikan ruang sebentar lalu tawarkan pelukan jika anak sudah membuka tangan.',
  },
  {
    id: 'val_2',
    category: 'validasi',
    situation: 'Anak frustrasi karena mainan atau baloknya runtuh',
    ageRange: '1–5 Th',
    avoidPhrase: '"Alah cuma gitu doang kok nangis, sini Ayah yang bikin."',
    sayPhrase:
      '"Yah, menaranya jatuh ya. Kamu pasti kecewa karena sudah susah payah menyusunnya. Mau peluk dulu atau coba bangun lagi bareng?"',
    toneHint: 'Tunjukkan empati lewat ekspresi wajah yang hangat.',
    followUpAction: 'Biarkan anak memilih kapan siap mencoba kembali.',
  },
  {
    id: 'val_3',
    category: 'validasi',
    situation: 'Anak berkata "Aku benci Bunda/Ayah!" saat marah',
    ageRange: '3–10 Th',
    avoidPhrase: '"Nggak boleh ngomong gitu! Anak durhaka ya!"',
    sayPhrase:
      '"Kamu lagi sangat marah sama keputusan Bunda sekarang, ya. Bunda mengerti kamu kesal, tapi Bunda tetap sayang kamu."',
    toneHint: 'Jangan terpancing tersinggung; tetap kokoh dan tenang.',
    followUpAction: 'Setelah reda, bahas kata yang lebih aman untuk mengungkapkan rasa kesal.',
  },
  {
    id: 'val_4',
    category: 'validasi',
    situation: 'Anak berteriak "Bunda nggak pernah dengerin aku!"',
    ageRange: '4–10 Th',
    avoidPhrase: '"Kapan sih Bunda nggak dengerin kamu? Kamu yang ngeyel!"',
    sayPhrase:
      '"Maaf kalau tadi kamu merasa tidak didengarkan. Sekarang Bunda berhenti sebentar dan siap dengar ceritamu. Pelan-pelan ya, Nak."',
    toneHint: 'Letakkan ponsel/pekerjaan, tatap mata anak penuh perhatian.',
    followUpAction: 'Ulangi inti ceritanya agar anak yakin ia benar-benar dipahami.',
  },
  {
    id: 'val_5',
    category: 'validasi',
    situation: 'Anak mengamuk karena keinginan sepele (warna gelas/piring salah)',
    ageRange: '1–4 Th',
    avoidPhrase: '"Kan isinya sama aja! Jangan manja!"',
    sayPhrase:
      '"Kamu tadi maunya gelas yang biru ya, bukan yang hijau. Wajar kok kamu kecewa. Hari ini gelas birunya lagi dicuci, kamu mau pilih hijau atau kuning?"',
    toneHint: 'Tetap lembut sambil memberi dua pilihan sederhana.',
    followUpAction: 'Fokuskan perhatian anak pada pilihan yang bisa ia kendalikan.',
  },
  {
    id: 'val_6',
    category: 'validasi',
    situation: 'Anak marah dan menutup telinga atau menolak diajak bicara',
    ageRange: '3–10 Th',
    avoidPhrase: '"Kalau diajak ngomong tuh dijawab, lihat sini!"',
    sayPhrase:
      '"Sepertinya kamu butuh waktu sendiri dulu untuk menenangkan diri. Bunda tunggu di sebelah sini ya. Kalau sudah siap, panggil Bunda."',
    toneHint: 'Pendek, tidak memaksa, memberi rasa aman.',
    followUpAction: 'Tetap berada dalam jangkauan pandang sampai anak mendekat sendiri.',
  },

  // 2. Memukul & Melempar (5)
  {
    id: 'muk_1',
    category: 'memukul',
    situation: 'Anak memukul atau mencubit orang tua saat marah',
    ageRange: '1–6 Th',
    avoidPhrase: '"Sini Bunda pukul balik biar tahu rasanya sakit!"',
    sayPhrase:
      '"Stop. Bunda tahu kamu marah, tapi Bunda tidak boleh membiarkan kamu memukul. Tangan untuk memeluk dan menyayangi, bukan menyakiti."',
    toneHint: 'Tegas, singkat, tenang—tahan tangan anak dengan lembut namun mantap.',
    followUpAction: 'Berikan alternatif aman: "Kalau marah, boleh injak bantal atau bilang aku kesal."',
  },
  {
    id: 'muk_2',
    category: 'memukul',
    situation: 'Anak melempar mainan keras ke lantai atau orang lain',
    ageRange: '1–7 Th',
    avoidPhrase: '"Awas ya kalau dilempar lagi, Bunda buang semua mainannya!"',
    sayPhrase:
      '"Mainan ini keras, kalau dilempar bisa melukai orang. Bunda simpan dulu ya sementara. Kalau mau melempar, kita pakai bola lembut ini."',
    toneHint: 'Konsisten dan tanpa ancaman berlebihan.',
    followUpAction: 'Ambil mainan tanpa marah; kembalikan ketika anak sudah tenang.',
  },
  {
    id: 'muk_3',
    category: 'memukul',
    situation: 'Anak menendang atau menggigit saat dipeluk paksa',
    ageRange: '1–5 Th',
    avoidPhrase: '"Nakal banget sih suka nendang!"',
    sayPhrase:
      '"Kaki tidak untuk menendang. Bunda mundur satu langkah supaya kita sama-sama aman. Kamu boleh teriak di bantal kalau lagi penuh rasa marah."',
    toneHint: 'Jaga jarak aman tanpa meninggalkan anak sendirian dengan rasa takut.',
    followUpAction: 'Tunggu sampai tubuh anak tidak tegang sebelum mendekat lagi.',
  },
  {
    id: 'muk_4',
    category: 'memukul',
    situation: 'Anak merusak kertas, coretan, atau barangnya sendiri karena kesal',
    ageRange: '3–10 Th',
    avoidPhrase: '"Buang-buang kertas aja! Nggak bersyukur!"',
    sayPhrase:
      '"Rasanya jengkel sekali ya sampai ingin merobek semuanya. Merasa marah itu boleh, tapi barang-barang kita perlu dijaga. Yuk tarik napas bareng."',
    toneHint: 'Kalimat tenang membantu menurunkan ledakan adrenalin anak.',
    followUpAction: 'Ajak merapikan sisa kertas bersama setelah emosinya turun.',
  },
  {
    id: 'muk_5',
    category: 'memukul',
    situation: 'Anak berteriak kasar dengan kata tidak pantas',
    ageRange: '4–10 Th',
    avoidPhrase: '"Mulutnya ya! Cuci mulut pakai sabun nanti!"',
    sayPhrase:
      '"Bunda dengar kamu sedang sangat marah, tapi kata itu tidak kita pakai di rumah ini. Coba bilang ke Bunda: Aku lagi kesal sekali karena..."',
    toneHint: 'Ajarkan pengganti kata secara konkret tanpa mempermalukan.',
    followUpAction: 'Apresiasi jika anak mencoba mengulang kalimat dengan kata yang lebih baik.',
  },

  // 3. Menolak Larangan (5)
  {
    id: 'lar_1',
    category: 'larangan',
    situation: 'Waktu layar/gadget habis tapi anak menolak berhenti',
    ageRange: '2–10 Th',
    avoidPhrase: '"Kasih sini! Nanti matamu rusak baru tahu rasa!"',
    sayPhrase:
      '"Waktunya sudah bunyi, berarti layar istirahat sekarang. Kamu pasti masih seru mainnya, ya. Mau kamu yang tekan tombol matikan atau Bunda yang bantu?"',
    toneHint: 'Tegas pada aturan waktu, lembut pada perasaan kecewa anak.',
    followUpAction: 'Langsung alihkan ke aktivitas nyata singkat (minum, camilan, atau main bareng).',
  },
  {
    id: 'lar_2',
    category: 'larangan',
    situation: 'Anak merengek minta permen/es krim sebelum makan utama',
    ageRange: '2–7 Th',
    avoidPhrase: '"Nggak boleh! Titik! Jangan tanya lagi!"',
    sayPhrase:
      '"Kamu pengin sekali makan es krim ya, rasanya memang enak. Sekarang waktunya makan nasi dulu supaya badan kuat. Es krimnya kita simpan untuk camilan sore nanti."',
    toneHint: 'Ucapkan "boleh, nanti" bila memang sesuai jadwal—konsisten dan jujur.',
    followUpAction: 'Jika tetap menangis: "Tidak apa-apa kalau kamu sedih, Bunda tetap temani."',
  },
  {
    id: 'lar_3',
    category: 'larangan',
    situation: 'Anak minta dibelikan mainan yang tidak direncanakan',
    ageRange: '2–8 Th',
    avoidPhrase: '"Uang Ayah habis! Jangan maksa!"',
    sayPhrase:
      '"Wah, mainan itu keren banget ya. Hari ini kita tidak beli mainan, tapi kita boleh foto dan masukkan ke daftar keinginan untuk ulang tahunmu nanti."',
    toneHint: 'Menghormati keinginan anak tanpa memicu rasa bersalah soal uang.',
    followUpAction: 'Bantu anak melambaikan tangan "dadah mainan" sebelum melangkah keluar.',
  },
  {
    id: 'lar_4',
    category: 'larangan',
    situation: 'Anak ingin bermain benda berbahaya (kompor, colokan, gunting dewasa)',
    ageRange: '1–5 Th',
    avoidPhrase: '"Jangan bandel! Nanti kesetrum!"',
    sayPhrase:
      '"Ini panas/berbahaya, tugas Bunda menjaga kamu tetap aman. Jadi ini tidak boleh dipegang. Kalau mau main putar-putar atau potong, kita pakai alat mainmu yang ini."',
    toneHint: 'Pendek, langsung ke alasan keselamatan, tanpa menakut-nakuti.',
    followUpAction: 'Segera arahkan tangan anak ke alternatif benda yang aman.',
  },
  {
    id: 'lar_5',
    category: 'larangan',
    situation: 'Anak memaksa keluar rumah saat hujan deras atau sudah malam',
    ageRange: '2–7 Th',
    avoidPhrase: '"Mana mungkin main di luar malam-malam! Aneh banget!"',
    sayPhrase:
      '"Kamu lagi semangat banget ingin main di luar ya. Di luar sedang hujan/gelap jadi tidak aman. Yuk kita bikin tenda bantal atau main senter di dalam rumah."',
    toneHint: 'Terima energinya, arahkan ke versi dalam ruangan yang seru.',
    followUpAction: 'Buat satu kegiatan 5 menit bersama agar emosi anak cepat teralihkan.',
  },

  // 4. Di Tempat Umum (5)
  {
    id: 'umu_1',
    category: 'tempat_umum',
    situation: 'Anak berguling di lantai toko/mal karena tidak dituruti',
    ageRange: '1–5 Th',
    avoidPhrase: '"Bangun! Malu dilihatin orang banyak!"',
    sayPhrase:
      '"Kamu marah banget ya karena kita belum jadi beli itu. Bunda bawa sebentar ke tempat yang lebih tenang di samping sini supaya kamu aman dan nyaman."',
    toneHint: 'Fokus pada anak, bukan pandangan orang sekitar.',
    followUpAction: 'Gendong atau tuntun lembut ke sudut sepi sampai tangisnya mereda.',
  },
  {
    id: 'umu_2',
    category: 'tempat_umum',
    situation: 'Anak berteriak dan tidak mau duduk tenang di restoran',
    ageRange: '2–7 Th',
    avoidPhrase: '"Duduk diam! Kalau ribut nggak usah ikut lagi!"',
    sayPhrase:
      '"Lama menunggu makanan memang bikin bosan ya. Suara di dalam restoran kita kecilkan dulu. Yuk kita keluar 2 menit untuk tarik napas dan jalan sebentar."',
    toneHint: 'Bisikkan di dekat telinga anak agar ia ikut merendahkan suara.',
    followUpAction: 'Setelah kembali, siapkan tebak-tebakan atau kertas coretan sederhana.',
  },
  {
    id: 'umu_3',
    category: 'tempat_umum',
    situation: 'Anak rewel saat kunjungan di rumah nenek/kerabat',
    ageRange: '1–6 Th',
    avoidPhrase: '"Ih, kok nangis terus sih di rumah orang!"',
    sayPhrase:
      '"Ruangannya ramai jadi kamu capek atau tidak nyaman ya. Kita masuk kamar sebentar yuk buat peluk dan minum air, nanti kalau sudah siap baru main lagi."',
    toneHint: 'Lindungi privasi anak; jangan memarahinya di depan orang lain.',
    followUpAction: 'Cek apakah anak lapar, haus, mengantuk, atau kewalahan oleh keramaian.',
  },
  {
    id: 'umu_4',
    category: 'tempat_umum',
    situation: 'Anak tantrum di parkiran atau dekat jalan raya',
    ageRange: '1–5 Th',
    avoidPhrase: '"Ya udah Bunda tinggal aja ya biar kapok!"',
    sayPhrase:
      '"Di sini banyak mobil lewat, jadi tugas Bunda menggandeng atau menggendong kamu supaya aman. Kita jalan dulu sampai tempat aman, baru kita ngobrol."',
    toneHint: 'Prioritaskan keselamatan fisik dulu tanpa ancaman meninggalkan anak.',
    followUpAction: 'Turunkan anak di trotoar/area aman, lalu validasi perasaannya.',
  },
  {
    id: 'umu_5',
    category: 'tempat_umum',
    situation: 'Anak tidak mau pulang dari playground atau taman bermain',
    ageRange: '2–7 Th',
    avoidPhrase: '"Ayo pulang sekarang! Nggak pernah bisa diajak baik-baik!"',
    sayPhrase:
      '"Main di sini seru banget ya, pasti berat rasanya harus berhenti. Waktunya pulang sudah tiba. Mau jalan kayak robot atau lompat kayak kelinci menuju mobil?"',
    toneHint: 'Gunakan nada ceria ringan untuk memecah ketegangan transisi.',
    followUpAction: 'Beri peringatan 5 menit sebelum benar-benar beranjak pulang.',
  },

  // 5. Rebutan & Konflik (5)
  {
    id: 'kak_1',
    category: 'kakak_adik',
    situation: 'Dua anak berebut satu mainan yang sama',
    ageRange: '2–9 Th',
    avoidPhrase: '"Kamu kan lebih besar, mengalah dong sama adiknya!"',
    sayPhrase:
      '"Kalian berdua sama-sama ingin main mobil ini sekarang. Bunda pegang sebentar ya biar adil. Adik boleh main 5 menit dulu atau mau cari cara bergantian?"',
    toneHint: 'Netral, tidak menyalahkan salah satu atau memaksa selalu mengalah.',
    followUpAction: 'Pasang timer sederhana agar anak merasa aturannya adil dan jelas.',
  },
  {
    id: 'kak_2',
    category: 'kakak_adik',
    situation: 'Anak marah karena barangnya disentuh tanpa izin oleh saudara',
    ageRange: '3–10 Th',
    avoidPhrase: '"Cuma dipinjam sebentar aja pelit banget sih!"',
    sayPhrase:
      '"Wajar kamu kesal kalau barangmu diambil tanpa izin. Adik, lain kali minta izin dulu ya. Kakak, mau dipinjamkan nanti setelah kamu selesai?"',
    toneHint: 'Hormati batas milik pribadi agar anak belajar menghargai milik orang lain.',
    followUpAction: 'Ajarkan kalimat izin sederhana: "Boleh aku pinjam sebentar?"',
  },
  {
    id: 'kak_3',
    category: 'kakak_adik',
    situation: 'Anak cemburu saat orang tua lebih sibuk mengurus adik/bayi',
    ageRange: '2–8 Th',
    avoidPhrase: '"Jangan iri terus, adikmu kan masih kecil belum bisa apa-apa!"',
    sayPhrase:
      '"Kamu kangen main berdua sama Bunda ya. Bunda juga kangen sekali. Tunggu Bunda selesaikan ini 5 menit, habis itu 15 menit penuh khusus untuk kita berdua."',
    toneHint: 'Tatap mata dengan penuh kasih dan tepati janji waktunya.',
    followUpAction: 'Berikan sentuhan ringan di bahu atau pelukan singkat di sela aktivitas.',
  },
  {
    id: 'kak_4',
    category: 'kakak_adik',
    situation: 'Anak kalah dalam permainan dan marah menyalahkan teman',
    ageRange: '4–10 Th',
    avoidPhrase: '"Gitu aja marah, cengeng! Nggak usah main lagi!"',
    sayPhrase:
      '"Rasanya memang nggak enak ya kalau kalah. Semua orang pernah kesal saat kalah. Tarik napas dulu, kalau sudah siap kita boleh coba main lagi atau istirahat sebentar."',
    toneHint: 'Latih sportivitas dimulai dari penerimaan rasa kecewa.',
    followUpAction: 'Puji usaha dan semangat bermainnya, bukan hanya menang atau kalah.',
  },
  {
    id: 'kak_5',
    category: 'kakak_adik',
    situation: 'Anak memukul saudara karena merasa diganggu lebih dulu',
    ageRange: '3–9 Th',
    avoidPhrase: '"Siapa yang mulai duluan? Dasar sama-sama nakal!"',
    sayPhrase:
      '"Bunda dengar kalian berdua lagi kesal. Memukul tetap tidak boleh, dan menggoda sampai marah juga tidak baik. Yuk pisah 2 menit untuk tenang, lalu kita cari solusi."',
    toneHint: 'Hentikan konflik dulu, baru dengarkan kedua sisi bergantian.',
    followUpAction: 'Berikan giliran bicara masing-masing tanpa memotong.',
  },

  // 6. Transisi Rutinitas (5)
  {
    id: 'tra_1',
    category: 'transisi',
    situation: 'Anak menolak mandi dan berteriak kabur',
    ageRange: '1–6 Th',
    avoidPhrase: '"Bau tahu nggak! Mandi sekarang atau nggak dapat makan!"',
    sayPhrase:
      '"Kamu lagi asyik main ya, jadi belum mau mandi. Tapi badan kita perlu bersih dan segar. Mau mandi pakai sabun wangi stroberi atau bawa bebek kuningmu ke kamar mandi?"',
    toneHint: 'Sertakan dua pilihan kecil agar anak merasa tetap punya kendali.',
    followUpAction: 'Beri hitungan santai atau lagu pendek menuju kamar mandi.',
  },
  {
    id: 'tra_2',
    category: 'transisi',
    situation: 'Anak menangis saat diminta merapikan mainan',
    ageRange: '2–7 Th',
    avoidPhrase: '"Berantakan banget kayak kapal pecah! Cepat beresin semua!"',
    sayPhrase:
      '"Mainannya banyak sekali jadi kelihatan capek ya kalau dibereskan sendiri. Yuk kita balapan ringan: Bunda bereskan balok merah, kamu bereskan yang biru!"',
    toneHint: 'Pecah tugas besar menjadi langkah kecil yang terasa ringan.',
    followUpAction: 'Ucapkan terima kasih spesifik saat anak mulai memasukkan mainan.',
  },
  {
    id: 'tra_3',
    category: 'transisi',
    situation: 'Anak menolak berangkat sekolah atau bangun pagi sambil marah',
    ageRange: '3–10 Th',
    avoidPhrase: '"Ayo cepat! Nanti telat! Bunda capek nungguin!"',
    sayPhrase:
      '"Pagi ini rasanya masih ngantuk dan berat ya untuk bangun. Bunda peluk 10 detik dulu, habis itu kita jalan ke kamar mandi bersama ya."',
    toneHint: 'Koneksi singkat di pagi hari sering kali lebih cepat dari teriakan.',
    followUpAction: 'Siapkan baju dan tas sejak malam supaya pagi tidak penuh tekanan.',
  },
  {
    id: 'tra_4',
    category: 'transisi',
    situation: 'Anak marah dan menawar terus saat jam tidur malam',
    ageRange: '2–8 Th',
    avoidPhrase: '"Tidur sekarang! Jangan banyak alasan!"',
    sayPhrase:
      '"Kamu masih ingin main ya karena harinya seru sekali. Sekarang tubuh dan otakmu butuh istirahat. Pilih satu buku cerita untuk Bunda bacakan, lalu lampu kita redupkan."',
    toneHint: 'Suara tenang dan berulang dengan pola rutinitas yang sama tiap malam.',
    followUpAction: 'Redupkan lampu dan jauhkan mainan ramai 30 menit sebelum tidur.',
  },
  {
    id: 'tra_5',
    category: 'transisi',
    situation: 'Anak menolak memakai baju atau sepatu tertentu',
    ageRange: '2–6 Th',
    avoidPhrase: '"Udah pakai aja yang ini, nggak usah rewel!"',
    sayPhrase:
      '"Kamu belum sreg sama baju yang ini ya. Di sini ada dua baju yang cocok untuk pergi hari ini. Kamu pilih yang bergambar bintang atau yang polos biru?"',
    toneHint: 'Batasi pilihan cukup dua agar anak tidak bingung.',
    followUpAction: 'Pastikan label baju atau kaus kaki tidak terasa gatal di kulit anak.',
  },

  // 7. Mengajak Tenang (5)
  {
    id: 'ten_1',
    category: 'menenangkan',
    situation: 'Mengajak anak mengatur napas di tengah tangis tersedu',
    ageRange: '2–10 Th',
    avoidPhrase: '"Jangan ngos-ngosan, berhenti nangis!"',
    sayPhrase:
      '"Yuk kita tiup bunga pelan-pelan bareng Bunda. Cium wanginya lewat hidung... satu, dua, tiga... lalu tiup lewat mulut pelan... huuu. Sekali lagi ya."',
    toneHint: 'Peragakan langsung di depan anak dengan suara lembut dan lambat.',
    followUpAction: 'Ulangi 3–4 kali sampai bahu anak tampak turun lebih rileks.',
  },
  {
    id: 'ten_2',
    category: 'menenangkan',
    situation: 'Menawarkan pelukan tanpa memaksa saat emosi masih tinggi',
    ageRange: '1–10 Th',
    avoidPhrase: '"Sini peluk dulu baru Bunda maafin!"',
    sayPhrase:
      '"Kalau kamu mau peluk erat, tangan Bunda selalu terbuka di sini. Kalau belum mau dipeluk, nggak apa-apa, Bunda duduk tenang di sebelahmu."',
    toneHint: 'Buka lengan pelan sebagai undangan, bukan paksaan.',
    followUpAction: 'Peluk cukup erat (jika diterima) selama 10–20 detik agar anak merasa aman.',
  },
  {
    id: 'ten_3',
    category: 'menenangkan',
    situation: 'Menggunakan segelas air untuk membantu tubuh anak reset',
    ageRange: '2–10 Th',
    avoidPhrase: '"Nangis mulu nanti haus sendiri!"',
    sayPhrase:
      '"Tenggorokanmu pasti capek setelah menangis keras. Kita minum air putih pelan-pelan dulu ya, tiga teguk saja biar tubuhmu lebih adem."',
    toneHint: 'Sederhana, menenangkan, membantu anak beralih dari emosi ke sensasi tubuh.',
    followUpAction: 'Pegang gelas bersama jika tangan anak masih gemetar atau kesal.',
  },
  {
    id: 'ten_4',
    category: 'menenangkan',
    situation: 'Mengecek tubuh dan kebutuhan dasar saat anak terus rewel',
    ageRange: '1–6 Th',
    avoidPhrase: '"Kenapa sih nggak jelas banget maunya?"',
    sayPhrase:
      '"Kadang kalau perut lapar, badan capek, atau kepanasan, hati ikut gampang marah ya. Yuk cek bareng: kamu lagi lapar, ngantuk, atau ingin dipeluk?"',
    toneHint: 'Bantu anak mengenali sinyal tubuhnya sendiri dengan penuh rasa ingin tahu.',
    followUpAction: 'Segera penuhi kebutuhan fisik sebelum melanjutkan diskusi aturan.',
  },
  {
    id: 'ten_5',
    category: 'menenangkan',
    situation: 'Mengajak pindah ke sudut tenang di rumah',
    ageRange: '2–10 Th',
    avoidPhrase: '"Masuk kamar sana! Jangan keluar sebelum insaf!"',
    sayPhrase:
      '"Di sini agak ramai dan bikin kepala makin penuh. Kita pindah sebentar ke bantal pojok tenang yuk, biar kamu bisa istirahat sampai enakan."',
    toneHint: 'Sudut tenang adalah tempat memulihkan diri, bukan tempat hukuman.',
    followUpAction: 'Sediakan bantal empuk, boneka, atau buku gambar tenang di sudut tersebut.',
  },

  // 8. Setelah Reda (5)
  {
    id: 'set_1',
    category: 'setelah',
    situation: 'Membuka obrolan singkat setelah tangis benar-benar berhenti',
    ageRange: '3–10 Th',
    avoidPhrase: '"Nah, sekarang sadar kan kalau tadi kamu salah?"',
    sayPhrase:
      '"Terima kasih sudah berusaha tenang ya, Nak. Sekarang hatimu sudah lebih ringan? Cerita yuk tadi sebenarnya apa yang paling bikin kamu kesal?"',
    toneHint: 'Hangat dan penasaran, bukan menginterogasi atau menceramahi.',
    followUpAction: 'Dengarkan utuh tanpa memotong sampai anak selesai bicara.',
  },
  {
    id: 'set_2',
    category: 'setelah',
    situation: 'Mengajarkan kalimat pengganti saat anak mulai marah lagi nanti',
    ageRange: '3–10 Th',
    avoidPhrase: '"Awas ya kalau diulangi lagi besok!"',
    sayPhrase:
      '"Lain kali kalau perasaan marah datang besar lagi, kira-kira kita bisa bilang apa ya selain memukul? Coba latih sekali bareng Bunda: Aku lagi marah, aku butuh..."',
    toneHint: 'Jadikan latihan singkat seperti permainan ringan.',
    followUpAction: 'Puji begitu anak berhasil mempraktikkannya di hari lain.',
  },
  {
    id: 'set_3',
    category: 'setelah',
    situation: 'Mengajak bertanggung jawab memperbaiki dampak (tanggung jawab ramah)',
    ageRange: '3–10 Th',
    avoidPhrase: '"Ayo minta maaf sekarang juga kalau nggak Bunda marah!"',
    sayPhrase:
      '"Tadi mainannya sempat terlempar dan adik kaget ya. Sekarang kamu sudah tenang, yuk kita cek keadaan adik sama-sama dan bereskan mainannya berdua."',
    toneHint: 'Fokus pada perbaikan hubungan, bukan memaksa permintaan maaf palsu.',
    followUpAction: 'Beri contoh meminta maaf tulus dari orang tua saat kita juga berbuat salah.',
  },
  {
    id: 'set_4',
    category: 'setelah',
    situation: 'Orang tua terlanjur ikut terpancing emosi dan membentak anak',
    ageRange: '1–10 Th',
    avoidPhrase: '"Bunda bentak tadi kan gara-gara kamu duluan!"',
    sayPhrase:
      '"Maafkan Bunda ya, Nak. Tadi suara Bunda terlalu keras. Kamu tidak pantas dibentak begitu. Bunda lagi belajar lebih tenang juga supaya bisa menemani kamu dengan lebih baik."',
    toneHint: 'Rendah hati dan tulus—memulihkan rasa aman anak secepat mungkin.',
    followUpAction: 'Tutup dengan pelukan hangat dan sampaikan bahwa cinta orang tua tidak berubah.',
  },
  {
    id: 'set_5',
    category: 'setelah',
    situation: 'Menguatkan rasa percaya diri anak setelah melewati emosi berat',
    ageRange: '2–10 Th',
    avoidPhrase: '"Jangan kayak tadi lagi ya, malu-maluin."',
    sayPhrase:
      '"Tadi marahmu besar sekali, tapi kamu berhasil melewatinya dan kembali tenang. Bunda bangga sama usaha kamu. Kita semua masih belajar mengelola marah, termasuk Bunda."',
    toneHint: 'Penutup positif agar anak tidak menyimpan label "anak nakal".',
    followUpAction: 'Lanjutkan aktivitas normal tanpa mengungkit kejadian lama terus-menerus.',
  },
];

export type LearningPlanTopicId =
  | 'fiqih'
  | 'aqidah'
  | 'kisah'
  | 'anatomi'
  | 'antariksa'
  | 'sains';

export interface LearningPlanQA {
  id: string;
  topic: LearningPlanTopicId;
  question: string;
  answer: string;
  practice: string;
}

export interface LearningPlanTopicMeta {
  id: LearningPlanTopicId;
  group: 'agama' | 'umum';
  label: string;
  icon: string;
  desc: string;
  tone: 'sky' | 'pink' | 'lavender' | 'aqua' | 'peach' | 'butter';
}

export const LEARNING_PLAN_TOPICS: LearningPlanTopicMeta[] = [
  {
    id: 'fiqih',
    group: 'agama',
    label: 'Fiqih & Adab',
    icon: '🕌',
    desc: '30 tanya jawab ibadah harian, thaharah, shalat, zakat, puasa & akhlak sopan.',
    tone: 'sky',
  },
  {
    id: 'aqidah',
    group: 'agama',
    label: 'Aqidah & Tauhid',
    icon: '💛',
    desc: '30 tanya jawab lembut menanamkan iman dan cinta kepada Allah SWT sejak dini.',
    tone: 'pink',
  },
  {
    id: 'kisah',
    group: 'agama',
    label: "Kisah Al-Qur'an",
    icon: '📖',
    desc: '12 cerita nabi & keajaiban Al-Qur’an lengkap panduan aktivitas mendongeng.',
    tone: 'lavender',
  },
  {
    id: 'anatomi',
    group: 'umum',
    label: 'Anatomi Tubuh',
    icon: '🫀',
    desc: '29 tanya jawab organ tubuh, tulang, saraf, dan panca indera amanah Allah.',
    tone: 'peach',
  },
  {
    id: 'antariksa',
    group: 'umum',
    label: 'Antariksa',
    icon: '🪐',
    desc: '19 tanya jawab tata surya, bintang, planet, galaksi & kaitannya dengan Al-Qur’an.',
    tone: 'aqua',
  },
  {
    id: 'sains',
    group: 'umum',
    label: 'Sains Seru',
    icon: '🔬',
    desc: '34 tanya jawab hewan, tumbuhan, habitat, nutrisi, gravitasi, gaya gesek & listrik.',
    tone: 'butter',
  },
];

export const LEARNING_PLAN_QA_LIST: LearningPlanQA[] = [
  // ===================== FIQIH (30) =====================
  { id: 'fiqih_1', topic: 'fiqih', question: 'Siapa yang wajib kita sembah?', answer: 'Kita hanya menyembah Allah SWT melalui ibadah Shalat.', practice: 'Ajak anak berdiri di samping saat kita shalat agar ia terbiasa melihat gerakannya.' },
  { id: 'fiqih_2', topic: 'fiqih', question: 'Bagaimana cara bersuci sebelum Shalat?', answer: 'Menggunakan air yang bersih untuk berwudhu.', practice: 'Praktikkan urutan wudhu bersama anak sambil bernyanyi atau menyebutkan bagian tubuh yang dibasuh.' },
  { id: 'fiqih_3', topic: 'fiqih', question: 'Apa itu Thaharah (Bersuci)?', answer: 'Menghilangkan kotoran dan najis dari badan, baju, dan tempat shalat.', practice: 'Ajarkan cara cebok (Istinja) yang benar dan bersih setelah buang air kecil/besar.' },
  { id: 'fiqih_4', topic: 'fiqih', question: 'Berapa kali kita Shalat sehari semalam?', answer: '5 waktu: Subuh, Dzuhur, Ashar, Maghrib, dan Isya.', practice: 'Gunakan poster jam shalat atau ceklis harian sebagai motivasi anak.' },
  { id: 'fiqih_5', topic: 'fiqih', question: 'Bolehkah makan sambil berdiri?', answer: 'Sebaiknya makan sambil duduk sesuai sunnah Nabi.', practice: 'Membiasakan duduk manis sebelum menyentuh makanan, gunakan tangan kanan.' },
  { id: 'fiqih_6', topic: 'fiqih', question: 'Apa yang dibaca sebelum makan?', answer: 'Membaca "Bismillah" agar setan tidak ikut makan.', practice: 'Mengajak anak membaca doa makan bersama-sama dengan suara jelas.' },
  { id: 'fiqih_7', topic: 'fiqih', question: 'Ke arah mana kita menghadap saat Shalat?', answer: 'Menghadap ke Ka’bah di Mekah (disebut Kiblat).', practice: 'Tunjukkan arah kiblat di rumah dan ajak anak menata sajadahnya sendiri.' },
  { id: 'fiqih_8', topic: 'fiqih', question: 'Apa itu Puasa?', answer: 'Menahan lapar dan haus dari subuh sampai maghrib karena Allah.', practice: 'Latihan "Puasa Bedug" (setengah hari) untuk anak di bawah 7 tahun agar tidak terlalu berat.' },
  { id: 'fiqih_9', topic: 'fiqih', question: 'Kenapa kita harus bayar Zakat?', answer: 'Untuk membersihkan harta dan membantu orang miskin.', practice: 'Ajak anak langsung saat menyerahkan zakat fitrah atau bersedekah ke kotak amal.' },
  { id: 'fiqih_10', topic: 'fiqih', question: 'Bagaimana cara menutup aurat?', answer: 'Memakai baju yang sopan (laki-laki tutup pusar-lutut, perempuan seluruh badan kecuali muka & telapak tangan).', practice: 'Belikan baju muslim/muslimah yang nyaman dan beri pujian saat mereka memakainya.' },
  { id: 'fiqih_11', topic: 'fiqih', question: 'Boleh tidak Shalat sambil bercanda?', answer: 'Tidak boleh. Shalat itu sedang bicara dengan Allah, harus tenang (Khusyuk).', practice: 'Bermain peran "Patung Shalat": Siapa yang paling tenang saat gerakan shalat, dia yang hebat.' },
  { id: 'fiqih_12', topic: 'fiqih', question: 'Kaki mana yang masuk Masjid duluan?', answer: 'Masuk pakai kaki kanan, keluar pakai kaki kiri.', practice: 'Pasang stiker tanda "Kanan" di dekat pintu masuk rumah atau mushola sebagai latihan.' },
  { id: 'fiqih_13', topic: 'fiqih', question: 'Apa yang dilakukan di dalam Masjid?', answer: 'Shalat, mengaji, dan tidak boleh lari-larian atau teriak.', practice: 'Mengajak anak ke masjid saat waktu luang (bukan waktu shalat jamaah) untuk mengenalkan suasana masjid yang tenang.' },
  { id: 'fiqih_14', topic: 'fiqih', question: 'Bolehkah kita menyakiti kucing atau semut?', answer: 'Tidak boleh. Islam mengajarkan kita sayang kepada semua makhluk ciptaan Allah.', practice: 'Memberi makan kucing jalanan bersama anak atau menaruh air minum untuk burung.' },
  { id: 'fiqih_15', topic: 'fiqih', question: 'Bagaimana cara bersin yang baik?', answer: 'Menutup mulut, lalu mengucap "Alhamdulillah".', practice: 'Orang tua memberikan contoh langsung dengan suara lembut agar anak meniru ucapannya.' },
  { id: 'fiqih_16', topic: 'fiqih', question: 'Kenapa kita harus berkata jujur?', answer: 'Allah sayang anak jujur. Berbohong itu dosa dan membuat hati tidak tenang.', practice: 'Memberikan pujian yang sangat besar saat anak mengaku melakukan kesalahan tanpa berbohong.' },
  { id: 'fiqih_17', topic: 'fiqih', question: 'Apa itu Shalat Berjamaah?', answer: 'Shalat bersama-sama (ada Imam dan Makmum). Pahalanya jauh lebih besar.', practice: 'Mengajak anak shalat bersama di rumah, ayah sebagai Imam dan anak menjadi Makmum.' },
  { id: 'fiqih_18', topic: 'fiqih', question: 'Boleh tidak memakai baju yang ada gambar hewannya saat shalat?', answer: 'Sebaiknya memakai baju polos agar tidak mengganggu orang lain yang sedang shalat.', practice: 'Biarkan anak memilih "Baju Khusus Shalat" yang bersih dan tidak bergambar mencolok.' },
  { id: 'fiqih_19', topic: 'fiqih', question: 'Bagaimana cara menghargai makanan?', answer: 'Mengambil secukupnya dan dihabiskan. Makanan adalah rezeki yang tidak boleh dibuang.', practice: 'Mengajarkan anak mengambil porsi kecil dulu; jika kurang, baru boleh nambah (agar tidak tersisa).' },
  { id: 'fiqih_20', topic: 'fiqih', question: 'Kapan kita harus bilang "Tabarakallah"?', answer: 'Saat melihat sesuatu yang indah atau bagus agar kita ingat itu semua pemberian Allah.', practice: 'Saat melihat bunga yang cantik atau mainan yang bagus, ajak anak mengucap "Masya Allah, Tabarakallah".' },
  { id: 'fiqih_21', topic: 'fiqih', question: 'Boleh tidak membuang sampah sembarangan?', answer: 'Tidak boleh. Menyingkirkan duri atau sampah dari jalan adalah bagian dari Iman.', practice: 'Lomba "Berburu Sampah": Siapa yang paling cepat membuang sampah ke tempatnya, dia pahlawan kebersihan.' },
  { id: 'fiqih_22', topic: 'fiqih', question: 'Bagaimana cara memotong kuku?', answer: 'Memotong kuku di hari Jumat agar bersih dan mengikuti sunnah Nabi.', practice: 'Jadikan "Jumat Bersih" sebagai waktu memotong kuku bersama sambil bercerita tentang kebersihan.' },
  { id: 'fiqih_23', topic: 'fiqih', question: 'Apa yang dilakukan jika ingin masuk kamar orang lain?', answer: 'Mengetuk pintu dan mengucap Salam sebanyak 3 kali.', practice: 'Praktikkan "Izin Masuk": Anak harus mengetuk pintu kamar orang tua sebelum masuk.' },
  { id: 'fiqih_24', topic: 'fiqih', question: 'Boleh tidak mengejek teman?', answer: 'Tidak boleh. Semua manusia ciptaan Allah itu baik. Mengejek bisa menyakiti hati.', practice: 'Jika anak tidak sengaja mengejek, ajak dia membayangkan perasaan temannya dan minta maaf.' },
  { id: 'fiqih_25', topic: 'fiqih', question: 'Kapan kita mengucap "Astaghfirullah"?', answer: 'Saat kita melakukan kesalahan atau melihat sesuatu yang tidak baik.', practice: 'Ajarkan bahwa Allah Maha Pengampun, jadi jangan takut mengakui kesalahan dengan beristighfar.' },
  { id: 'fiqih_26', topic: 'fiqih', question: 'Kaki mana yang dipakai saat memakai sepatu?', answer: 'Pakai sepatu mulai dari kaki kanan, lepas mulai dari kaki kiri.', practice: 'Sambil memakai sepatu di pagi hari, ingatkan: "Kanan dulu untuk kebaikan, kiri dulu saat melepas."' },
  { id: 'fiqih_27', topic: 'fiqih', question: 'Kenapa kita harus mengaji?', answer: 'Al-Qur’an adalah surat cinta dari Allah agar kita tahu jalan yang benar.', practice: 'Buat waktu mengaji menjadi menyenangkan, misalnya dengan suara yang merdu atau buku iqra berwarna.' },
  { id: 'fiqih_28', topic: 'fiqih', question: 'Apa yang dilakukan saat bertemu guru atau teman?', answer: "Mengucap salam (Assalamu'alaikum) dan tersenyum.", practice: 'Bermain peran bertemu orang di jalan dan cara menyapa yang sopan.' },
  { id: 'fiqih_29', topic: 'fiqih', question: 'Boleh tidak mengambil barang orang lain tanpa izin?', answer: 'Tidak boleh. Itu namanya mencuri dan Allah tidak suka.', practice: 'Ajarkan konsep milik sendiri dan milik orang lain. Harus minta izin meski hanya meminjam pensil.' },
  { id: 'fiqih_30', topic: 'fiqih', question: 'Bagaimana cara bersyukur setiap hari?', answer: 'Mengucap "Alhamdulillah" atas kesehatan, makanan, dan mainan.', practice: 'Sebelum tidur, ajak anak menyebutkan 3 hal yang membuatnya senang hari ini lalu ucapkan Alhamdulillah.' },

  // ===================== AQIDAH (30) =====================
  { id: 'aqidah_1', topic: 'aqidah', question: 'Siapa yang menciptakan kita?', answer: 'Allah yang menciptakan kita.', practice: 'Ajak anak memegang tangan dan matanya, lalu katakan "Terima kasih Allah sudah beri aku mata".' },
  { id: 'aqidah_2', topic: 'aqidah', question: 'Di mana Allah?', answer: 'Allah Maha Melihat kita di mana pun kita berada.', practice: 'Katakan: "Allah melihat saat adik makan, saat adik main, dan saat adik baik."' },
  { id: 'aqidah_3', topic: 'aqidah', question: 'Siapa Tuhan kita?', answer: 'Tuhan kita adalah Allah.', practice: 'Biasakan mengucap "Lailahaillallah" (Tidak ada Tuhan selain Allah) bersama-sama.' },
  { id: 'aqidah_4', topic: 'aqidah', question: 'Siapa yang menciptakan bunga?', answer: 'Allah yang menumbuhkan bunga.', practice: 'Ajak anak menyiram tanaman dan tunjukkan keindahan warnanya sebagai ciptaan Allah.' },
  { id: 'aqidah_5', topic: 'aqidah', question: 'Siapa yang memberi kita makan?', answer: 'Allah yang memberi kita rezeki.', practice: 'Sebelum makan, ingatkan: "Allah yang kasih kita nasi ini, ayo baca Bismillah."' },
  { id: 'aqidah_6', topic: 'aqidah', question: 'Siapa Nabi kita?', answer: 'Nabi kita Muhammad SAW.', practice: 'Ceritakan bahwa Nabi Muhammad adalah orang yang paling baik dan sayang anak kecil.' },
  { id: 'aqidah_7', topic: 'aqidah', question: 'Apa kitab suci kita?', answer: 'Al-Qur’an adalah kitab kita.', practice: 'Tunjukkan Al-Qur’an dan biarkan anak menciumnya sebagai tanda hormat dan cinta.' },
  { id: 'aqidah_8', topic: 'aqidah', question: 'Apa agama kita?', answer: 'Agama kita adalah Islam.', practice: 'Saat ditanya orang, ajarkan anak menjawab dengan bangga: "Agamaku Islam!"' },
  { id: 'aqidah_9', topic: 'aqidah', question: 'Siapa yang menciptakan kucing?', answer: 'Allah yang menciptakan hewan.', practice: 'Saat melihat kucing, ajarkan anak untuk sayang dan tidak menyakiti ciptaan Allah.' },
  { id: 'aqidah_10', topic: 'aqidah', question: 'Apa itu Rukun Iman?', answer: 'Ada 6 hal yang harus kita percaya.', practice: 'Bernyanyi lagu "Rukun Iman ada enam" agar anak mudah menghafal urutannya.' },
  { id: 'aqidah_11', topic: 'aqidah', question: 'Siapa itu Malaikat?', answer: 'Makhluk Allah yang taat dan hebat.', practice: 'Ceritakan Malaikat Jibril yang membawa pesan dari Allah dengan bahasa dongeng.' },
  { id: 'aqidah_12', topic: 'aqidah', question: 'Bolehkah kita minta pada patung?', answer: 'Tidak boleh, kita hanya minta pada Allah.', practice: 'Ajarkan anak berdoa "Ya Allah, minta sehat dan kebaikan" langsung kepada Allah.' },
  { id: 'aqidah_13', topic: 'aqidah', question: 'Siapa yang menciptakan matahari?', answer: 'Allah yang menerangi bumi.', practice: 'Saat pagi hari, tunjukkan matahari dan katakan "Matahari terbit karena perintah Allah."' },
  { id: 'aqidah_14', topic: 'aqidah', question: 'Allah itu ada berapa?', answer: 'Allah itu Satu (Esa).', practice: 'Tunjukkan satu jari telunjuk dan katakan "Allah itu Ahad, Allah itu Satu."' },
  { id: 'aqidah_15', topic: 'aqidah', question: 'Apakah Allah tidur?', answer: 'Allah tidak pernah tidur, selalu menjaga kita.', practice: 'Saat anak takut tidur sendiri, katakan "Jangan takut, Allah menjagamu meski Ibu tidur."' },
  { id: 'aqidah_16', topic: 'aqidah', question: 'Siapa orang pertama di bumi?', answer: 'Nabi Adam AS.', practice: 'Ceritakan kisah singkat Nabi Adam sebagai manusia pertama yang diciptakan Allah.' },
  { id: 'aqidah_17', topic: 'aqidah', question: 'Apa itu Surga?', answer: 'Tempat yang sangat indah bagi anak baik.', practice: 'Katakan: "Di surga ada banyak kebahagiaan, makanan lezat, dan sungai madu."' },
  { id: 'aqidah_18', topic: 'aqidah', question: 'Bagaimana Allah bicara pada kita?', answer: 'Melalui Al-Qur’an.', practice: 'Baca satu ayat pendek dan artinya agar anak tahu itu pesan dari Allah.' },
  { id: 'aqidah_19', topic: 'aqidah', question: 'Siapa yang menciptakan hujan?', answer: 'Allah yang menurunkan air dari langit.', practice: 'Saat hujan, ajak anak mengucap "Allahumma shoyyiban nafi’an" (Ya Allah jadikan hujan ini berkah).' },
  { id: 'aqidah_20', topic: 'aqidah', question: 'Allah sayang kita atau tidak?', answer: 'Allah sangat sayang pada kita.', practice: 'Peluk anak dan katakan "Ibu sayang adik, tapi Allah lebih sayang lagi."' },
  { id: 'aqidah_21', topic: 'aqidah', question: 'Bolehkah kita berbohong pada Allah?', answer: 'Tidak boleh, Allah tahu isi hati kita.', practice: 'Ingatkan anak bahwa meski tidak ada orang, Allah tahu apa yang kita lakukan.' },
  { id: 'aqidah_22', topic: 'aqidah', question: 'Kenapa kita harus mengucap Alhamdulillah?', answer: 'Karena kita berterima kasih pada Allah.', practice: 'Setiap mendapat hadiah atau kenyang, biasakan mengucap Alhamdulillah.' },
  { id: 'aqidah_23', topic: 'aqidah', question: 'Apa itu Syahadat?', answer: 'Janji bahwa Allah Tuhan kita.', practice: 'Tuntun anak mengucapkan "Asyhadu alla ilaha illallah" pelan-pelan.' },
  { id: 'aqidah_24', topic: 'aqidah', question: 'Siapa yang menciptakan bintang?', answer: 'Allah yang menghias langit malam.', practice: 'Lihat bintang bersama dan ucapkan "Subhanallah" (Maha Suci Allah).' },
  { id: 'aqidah_25', topic: 'aqidah', question: 'Siapa musuh kita yang nakal?', answer: 'Setan yang suka menggoda.', practice: 'Ajarkan mengucap "A’udzubillah" agar terlindung dari godaan setan.' },
  { id: 'aqidah_26', topic: 'aqidah', question: 'Apa itu Ka’bah?', answer: 'Rumah Allah tempat kita hadap shalat.', practice: 'Tunjukkan gambar Ka’bah dan katakan suatu saat kita akan ke sana bersama.' },
  { id: 'aqidah_27', topic: 'aqidah', question: 'Kenapa kita harus berbuat baik?', answer: 'Agar Allah senang dan sayang.', practice: 'Berikan pujian: "Allah pasti senang lihat adik berbagi mainan."' },
  { id: 'aqidah_28', topic: 'aqidah', question: 'Allah punya Ayah dan Ibu tidak?', answer: 'Tidak, Allah tidak punya Ayah atau Ibu.', practice: 'Jelaskan bahwa Allah berbeda dengan manusia, Allah Maha Besar.' },
  { id: 'aqidah_29', topic: 'aqidah', question: 'Siapa yang memberi kita kesehatan?', answer: 'Allah yang menyembuhkan.', practice: 'Saat anak sakit, ajak dia berdoa: "Ya Allah, sembuhkan aku ya."' },
  { id: 'aqidah_30', topic: 'aqidah', question: 'Apa tujuan kita hidup?', answer: 'Untuk beribadah dan cinta Allah.', practice: 'Ajarkan bahwa setiap hal baik (senyum, bantu ibu) adalah ibadah untuk Allah.' },

  // ===================== KISAH AL-QUR'AN (12) =====================
  { id: 'kisah_1', topic: 'kisah', question: 'Siapa Nabi yang membuat perahu besar?', answer: 'Nabi Nuh AS.', practice: 'Diceritakan sambil membuat media perahu kertas atau balok serta dibacakan ayat Al-Qur’an kisahnya.' },
  { id: 'kisah_2', topic: 'kisah', question: 'Perahu Nabi Nuh tingkat berapa?', answer: 'Tingkat tiga.', practice: 'Gambar 3 tingkat perahu bersama anak untuk mempermudah ingatan visual.' },
  { id: 'kisah_3', topic: 'kisah', question: 'Setiap tingkat perahu Nabi Nuh untuk siapa saja?', answer: 'Tingkat pertama untuk hewan, kedua untuk Nabi Nuh & orang beriman, ketiga untuk burung.', practice: 'Tempel stiker atau gambar hewan, manusia, dan burung pada tiap tingkat perahu.' },
  { id: 'kisah_4', topic: 'kisah', question: 'Banjir zaman Nabi Nuh berlangsung berapa lama?', answer: 'Selama ± 150 hari, yang mana 40 harinya tawaf di Ka’bah (dalam kisah tafsir).', practice: 'Hitung hari di kalender bersama agar anak mengenal durasi waktu lama.' },
  { id: 'kisah_5', topic: 'kisah', question: 'Apa mukjizat Nabi Musa saat dikejar Fir’aun?', answer: 'Membelah laut dengan izin Allah.', practice: 'Dijelaskan lewat eksperimen sederhana "air terbelah" di piring & membaca ayat Al-Qur’an.' },
  { id: 'kisah_6', topic: 'kisah', question: 'Nabi Musa membelah laut menggunakan apa?', answer: 'Menggunakan tongkat atas izin Allah.', practice: 'Ceritakan juga mukjizat Nabi Musa lainnya seperti tongkat berubah menjadi ular.' },
  { id: 'kisah_7', topic: 'kisah', question: 'Apa nama laut yang dibelah Nabi Musa?', answer: 'Laut Merah.', practice: 'Tunjukkan letak Laut Merah pada peta dunia atau globe.' },
  { id: 'kisah_8', topic: 'kisah', question: 'Bagaimana keadaan Fir’aun saat itu?', answer: 'Fir’aun dan tentaranya tenggelam.', practice: 'Ambil hikmah agar tidak bersikap sombong dan selalu taat kepada Allah.' },
  { id: 'kisah_9', topic: 'kisah', question: 'Ceritakan kisah teladan Nabi Muhammad SAW!', answer: 'Nabi Muhammad SAW adalah teladan terbaik (Al-Amin / terpercaya) yang penyayang anak-anak.', practice: 'Diceritakan dari buku Sirah Nabawiyah serta hadits pendek ramah anak.' },
  { id: 'kisah_10', topic: 'kisah', question: 'Bagaimana kisah Nabi Daud melawan Raja Jalut?', answer: 'Dengan keberanian & pertolongan Allah, Nabi Daud yang masih muda mengalahkan Jalut.', practice: 'Dijelaskan melalui buku cerita bergambar serta ayat Al-Qur’an (QS. Al-Baqarah: 251).' },
  { id: 'kisah_11', topic: 'kisah', question: 'Siapa burung utusan Nabi Sulaiman AS?', answer: 'Burung Hud-Hud yang pintar menyampaikan berita.', practice: 'Ajak anak melihat gambar burung Hud-Hud dan membaca kisah di QS. An-Naml.' },
  { id: 'kisah_12', topic: 'kisah', question: 'Apa keajaiban kisah Ashabul Kahfi?', answer: 'Pemuda beriman yang ditidurkan Allah ratusan tahun di dalam gua agar imannya terjaga.', practice: 'Diceritakan sambil membangun "gua selimut" nyaman di ruang tamu dan membaca QS. Al-Kahfi.' },

  // ===================== ANATOMI (29) =====================
  { id: 'anatomi_1', topic: 'anatomi', question: 'Organ apa yang mengendalikan tubuh?', answer: 'Otak.', practice: 'Ajak anak menepuk kepala lembut sambil bersyukur atas kecerdasan.' },
  { id: 'anatomi_2', topic: 'anatomi', question: 'Otak ada di mana?', answer: 'Di dalam kepala.', practice: 'Jelaskan mengapa memakai helm penting saat bersepeda untuk melindungi kepala.' },
  { id: 'anatomi_3', topic: 'anatomi', question: 'Apa nama kerangka kepala?', answer: 'Tengkorak.', practice: 'Raba pelan dahi dan kepala untuk merasakan tulang yang melindungi otak.' },
  { id: 'anatomi_4', topic: 'anatomi', question: 'Tulang apa yang melindungi jantung & paru-paru?', answer: 'Tulang rusuk.', practice: 'Minta anak meraba dada sambil menarik napas dalam.' },
  { id: 'anatomi_5', topic: 'anatomi', question: 'Tulang apa yang paling panjang?', answer: 'Tulang paha.', practice: 'Bandingkan panjang lengan dan paha bersama anak.' },
  { id: 'anatomi_6', topic: 'anatomi', question: 'Organ apa yang memompa darah?', answer: 'Jantung.', practice: 'Mendengarkan detak jantung setelah melompat 10 kali!' },
  { id: 'anatomi_7', topic: 'anatomi', question: 'Organ apa untuk bernapas?', answer: 'Paru-paru.', practice: 'Menarik dan menghembuskan napas pelan sambil mengamati dada mengembang.' },
  { id: 'anatomi_8', topic: 'anatomi', question: 'Organ apa yang mengolah makanan?', answer: 'Lambung.', practice: 'Jelaskan fungsi mengunyah makanan pelan agar lambung tidak bekerja terlalu keras.' },
  { id: 'anatomi_9', topic: 'anatomi', question: 'Organ apa yang menawar racun?', answer: 'Hati (Liver).', practice: 'Ingatkan pentingnya makan sayur dan buah sehat untuk menjaga hati.' },
  { id: 'anatomi_10', topic: 'anatomi', question: 'Organ apa yang mengolah limbah?', answer: 'Usus.', practice: 'Jelaskan pentingnya serat buah & sayur agar pencernaan lancar.' },
  { id: 'anatomi_11', topic: 'anatomi', question: 'Organ apa yang memfilter cairan/racun dalam darah?', answer: 'Ginjal.', practice: 'Ajak anak minum air putih cukup setiap hari untuk menyehatkan ginjal.' },
  { id: 'anatomi_12', topic: 'anatomi', question: 'Bagian tubuh mana yang menyimpan urine/pipis?', answer: 'Kandung kemih.', practice: 'Biasakan tidak menahan pipis agar kandung kemih tetap sehat.' },
  { id: 'anatomi_13', topic: 'anatomi', question: 'Pembuluh darah ada apa saja?', answer: 'Vena dan arteri.', practice: 'Amati pembuluh berwarna kebiruan halus di punggung tangan.' },
  { id: 'anatomi_14', topic: 'anatomi', question: 'Bagian tubuh mana yang terbuat dari serat?', answer: 'Otot.', practice: 'Menampilkan otot lengan bersama Ayah/Bunda seperti superhero sehat!' },
  { id: 'anatomi_15', topic: 'anatomi', question: 'Otot disatukan dengan tulang oleh apa?', answer: 'Tendon.', practice: 'Ajak menekuk dan meluruskan siku untuk merasakan gerakan tendon.' },
  { id: 'anatomi_16', topic: 'anatomi', question: 'Otot yang paling besar ada di mana?', answer: 'Di bokong (Gluteus maximus).', practice: 'Ajak melakukan gerakan squat ceria bersama.' },
  { id: 'anatomi_17', topic: 'anatomi', question: 'Lapisan luar yang melindungi tubuh disebut apa?', answer: 'Kulit.', practice: 'Basuh tangan & kulit bersih lalu ucapkan syukur atas perlindungan kulit.' },
  { id: 'anatomi_18', topic: 'anatomi', question: 'Kulit dilengkapi sel khusus yang disebut apa?', answer: 'Sensor (reseptor saraf).', practice: 'Merasakan panas hangat, dingin es batu, dan tekstur lembut/kasar.' },
  { id: 'anatomi_19', topic: 'anatomi', question: 'Kulit bisa mengeluarkan cairan bernama apa?', answer: 'Keringat.', practice: 'Perhatikan keringat saat bermain aktif di halaman.' },
  { id: 'anatomi_20', topic: 'anatomi', question: 'Lapisan gigi ada apa saja?', answer: 'Pulpa, dentin, dan enamel.', practice: 'Ajak sikat gigi 2 kali sehari agar lapisan enamel gigi tetap kuat.' },
  { id: 'anatomi_21', topic: 'anatomi', question: 'Saraf yang mengirim pesan disebut apa?', answer: 'Akson.', practice: 'Menjelaskan cara kerja sistem saraf seperti kabel listrik super cepat.' },
  { id: 'anatomi_22', topic: 'anatomi', question: 'Saraf yang menerima pesan disebut apa?', answer: 'Dendrit.', practice: 'Main permainan "kirim pesan berantai" untuk menirukan cara kerja saraf.' },
  { id: 'anatomi_23', topic: 'anatomi', question: 'Otak terdiri dari jutaan sel saraf yang disebut apa?', answer: 'Neuron.', practice: 'Ceritakan bahwa membaca & bermain puzzle membuat neuron semakin terhubung!' },
  { id: 'anatomi_24', topic: 'anatomi', question: 'Rambut dan kuku tumbuh dari bagian yang sama bernama?', answer: 'Folikel (berbahan dasar keratin).', practice: 'Bandingkan tekstur rambut dan kuku saat sesi potong kuku Jumat.' },
  { id: 'anatomi_25', topic: 'anatomi', question: 'Indra penglihatan adalah?', answer: 'Mata.', practice: 'Ajak bermain "Aku Melihat Warna..." di dalam ruangan.' },
  { id: 'anatomi_26', topic: 'anatomi', question: 'Indra pendengaran adalah?', answer: 'Telinga.', practice: 'Tutup mata lalu tebak sumber suara tepuk tangan atau bel.' },
  { id: 'anatomi_27', topic: 'anatomi', question: 'Indra penciuman adalah?', answer: 'Hidung.', practice: 'Main tebak aroma jeruk, kayu manis, atau sabun wangi.' },
  { id: 'anatomi_28', topic: 'anatomi', question: 'Indra pengecap adalah?', answer: 'Lidah.', practice: 'Cicipi sedikit madu (manis), garam (asin), dan jeruk (asam).' },
  { id: 'anatomi_29', topic: 'anatomi', question: 'Indra peraba adalah?', answer: 'Kulit.', practice: 'Tebak benda dalam kantong tertutup hanya dengan merabanya.' },

  // ===================== ANTARIKSA (19) =====================
  { id: 'antariksa_1', topic: 'antariksa', question: 'Bintang yang paling dekat dengan bumi adalah?', answer: 'Matahari.', practice: 'Menghubungkan materi bintang dengan Surat Al-Buruj ayat 1 tentang gugusan bintang.' },
  { id: 'antariksa_2', topic: 'antariksa', question: 'Bagaimana ciri matahari (warna & suhu)?', answer: 'Berwarna kuning cerah & sangat panas.', practice: 'Menghubungkan materi meteor dengan Surat Ash-Shaffat ayat 10 tentang bintang obor.' },
  { id: 'antariksa_3', topic: 'antariksa', question: 'Supaya terhindar dari dampak jahat sinar matahari kita pakai apa?', answer: 'Pakai topi dan sunscreen.', practice: 'Biasakan memakai topi saat bermain siang hari di luar ruangan.' },
  { id: 'antariksa_4', topic: 'antariksa', question: 'Planet apa yang paling dekat dengan matahari?', answer: 'Merkurius dan Venus.', practice: 'Susun urutan planet memakai buah atau bola kertas berwarna.' },
  { id: 'antariksa_5', topic: 'antariksa', question: 'Kita hidup di planet apa?', answer: 'Planet Bumi.', practice: 'Tunjuk warna biru laut dan hijau daratan di globe atau gambar bumi.' },
  { id: 'antariksa_6', topic: 'antariksa', question: 'Benua dan negara apa tempat kita tinggal?', answer: 'Benua Asia, negara Indonesia.', practice: 'Cari kepulauan Indonesia pada peta dunia bersama anak.' },
  { id: 'antariksa_7', topic: 'antariksa', question: 'Apa satelit alami bumi yang ada di malam hari?', answer: 'Bulan.', practice: 'Amati bentuk bulan (sabit / purnama) di jendela saat malam hari.' },
  { id: 'antariksa_8', topic: 'antariksa', question: 'Planet apa yang berwarna merah?', answer: 'Mars.', practice: 'Buat gambar Mars dari krayon merah/oranye.' },
  { id: 'antariksa_9', topic: 'antariksa', question: 'Planet apa yang paling besar?', answer: 'Jupiter.', practice: 'Bandingkan bola besar (Jupiter) dengan bola kecil (Bumi).' },
  { id: 'antariksa_10', topic: 'antariksa', question: 'Planet apa yang memiliki cincin?', answer: 'Saturnus.', practice: 'Buat kerajinan Saturnus memakai bola kertas dan gelang karton.' },
  { id: 'antariksa_11', topic: 'antariksa', question: 'Planet apa yang berwarna biru dan jauh dari matahari?', answer: 'Neptunus dan Uranus.', practice: 'Tebak apakah planet jauh terasa sangat panas atau sangat dingin.' },
  { id: 'antariksa_12', topic: 'antariksa', question: 'Kumpulan besar dari bintang-bintang disebut apa?', answer: 'Galaksi.', practice: 'Gambar titik-titik bintang berkilau dengan cat putih di kertas hitam.' },
  { id: 'antariksa_13', topic: 'antariksa', question: 'Kita ada di galaksi apa?', answer: 'Milky Way (Bima Sakti).', practice: 'Ceritakan bahwa Bima Sakti berbentuk spiral indah ciptaan Allah.' },
  { id: 'antariksa_14', topic: 'antariksa', question: 'Jalur yang dilintasi planet-planet disebut apa?', answer: 'Orbit.', practice: 'Berlari pelan mengelilingi kursi sebagai simulasi bumi mengorbit matahari.' },
  { id: 'antariksa_15', topic: 'antariksa', question: 'Benda langit yang terbuat dari es dan debu disebut?', answer: 'Komet.', practice: 'Gambar komet dengan ekor panjang bercahaya.' },
  { id: 'antariksa_16', topic: 'antariksa', question: 'Bongkahan batu atau logam yang melayang di angkasa disebut?', answer: 'Meteor.', practice: 'Ajak bersyukur karena bumi dilindungi atmosfer dari meteor.' },
  { id: 'antariksa_17', topic: 'antariksa', question: 'Orang yang pergi ke luar angkasa disebut?', answer: 'Astronot.', practice: 'Bermain peran astronot melompat pelan seperti tanpa gravitasi.' },
  { id: 'antariksa_18', topic: 'antariksa', question: 'Pesawat luar angkasa disebut apa?', answer: 'Roket.', practice: 'Buat roket mainan dari gulungan tisu bekas dan kertas warna.' },
  { id: 'antariksa_19', topic: 'antariksa', question: 'Apa alat untuk melihat benda-benda langit?', answer: 'Teleskop.', practice: 'Buat teropong pura-pura dari gulungan kertas untuk mengamati langit.' },

  // ===================== SAINS (34) =====================
  { id: 'sains_1', topic: 'sains', question: 'Makhluk hidup bisa bergerak karena punya apa?', answer: 'Energi.', practice: 'Hubungkan energi manusia dengan makanan sehat bergizi.' },
  { id: 'sains_2', topic: 'sains', question: 'Apa saja bagian-bagian tumbuhan?', answer: 'Akar, batang, daun, bunga, dan buah.', practice: 'Melihat secara langsung bagian-bagian tumbuhan di taman atau pot rumah.' },
  { id: 'sains_3', topic: 'sains', question: 'Apa fungsi tiap bagian tumbuhan?', answer: 'Akar menyerap air, batang menopang, daun memasak makanan, bunga & buah berkembang biak.', practice: 'Jelaskan fungsi setiap bagian sambil menyiram tanaman.' },
  { id: 'sains_4', topic: 'sains', question: 'Harimau, sapi, dan kambing termasuk hewan apa?', answer: 'Mamalia.', practice: 'Ajak menyebutkan contoh mamalia lain seperti kucing dan kelinci.' },
  { id: 'sains_5', topic: 'sains', question: 'Hewan-hewan itu termasuk mamalia karena punya apa?', answer: 'Kelenjar susu untuk menyusui anaknya (melahirkan).', practice: 'Melihat secara langsung atau lewat buku/video anak kucing menyusu.' },
  { id: 'sains_6', topic: 'sains', question: 'Burung termasuk golongan hewan apa?', answer: 'Aves (Unggas).', practice: 'Amati bulu dan paruh burung di halaman atau buku gambar.' },
  { id: 'sains_7', topic: 'sains', question: 'Ikan termasuk golongan hewan apa?', answer: 'Pisces.', practice: 'Perhatikan sirip dan cara ikan bernapas dengan insang di air.' },
  { id: 'sains_8', topic: 'sains', question: 'Katak termasuk golongan hewan apa?', answer: 'Amfibi.', practice: 'Cari gambar katak di dekat kolam bersama anak.' },
  { id: 'sains_9', topic: 'sains', question: 'Katak termasuk amfibi karena apa?', answer: 'Bisa hidup di darat dan di air.', practice: 'Tirukan suara dan lompatan katak ke dalam lingkaran.' },
  { id: 'sains_10', topic: 'sains', question: 'Ular termasuk golongan hewan apa?', answer: 'Reptil.', practice: 'Sebutkan reptil lain seperti buaya, kura-kura, dan cicak.' },
  { id: 'sains_11', topic: 'sains', question: 'Kupu-kupu, capung, dan belalang termasuk golongan apa?', answer: 'Serangga (Insekta).', practice: 'Hitung jumlah kaki serangga (6 kaki) dari gambar.' },
  { id: 'sains_12', topic: 'sains', question: 'Siklus kehidupan kupu-kupu disebut apa?', answer: 'Metamorfosis.', practice: 'Melihat proses metamorfosis kupu-kupu melalui buku atau video edukatif.' },
  { id: 'sains_13', topic: 'sains', question: 'Metamorfosis kupu-kupu dimulai dari apa sampai apa?', answer: 'Telur → Ulat → Pupa (Kepompong) → Kupu-kupu.', practice: 'Gambar lingkaran urutan 4 tahap metamorfosis bersama anak.' },
  { id: 'sains_14', topic: 'sains', question: 'Tempat tinggal bagi tumbuhan dan hewan disebut apa?', answer: 'Habitat.', practice: 'Cocokkan stiker hewan ke habitatnya (hutan, laut, gurun).' },
  { id: 'sains_15', topic: 'sains', question: 'Habitat yang dipenuhi salju dan es disebut apa?', answer: 'Kutub.', practice: 'Melihat foto wilayah kutub putih dari buku atau video.' },
  { id: 'sains_16', topic: 'sains', question: 'Contoh hewan yang tinggal di kutub?', answer: 'Penguin dan beruang kutub.', practice: 'Main es batu di wadah air sambil menirukan penguin berjalan.' },
  { id: 'sains_17', topic: 'sains', question: 'Habitat yang sangat kering dan panas disebut apa?', answer: 'Gurun.', practice: 'Sentuh pasir kering sebagai gambaran padang pasir gurun.' },
  { id: 'sains_18', topic: 'sains', question: 'Contoh hewan yang tinggal di gurun?', answer: 'Unta.', practice: 'Ceritakan juga ayat Al-Qur’an yang mengajak memperhatikan unta (QS. Al-Ghasyiyah).' },
  { id: 'sains_19', topic: 'sains', question: 'Unta bisa tinggal di gurun panas karena punya apa?', answer: 'Punuk di punggungnya.', practice: 'Gambar unta dengan punuknya bersama anak.' },
  { id: 'sains_20', topic: 'sains', question: 'Punuk unta digunakan untuk apa?', answer: 'Untuk menyimpan cadangan energi (lemak) saat berjalan jauh di gurun.', practice: 'Jelaskan betapa hebatnya Allah merancang tubuh unta sesuai habitatnya.' },
  { id: 'sains_21', topic: 'sains', question: 'Nasi, umbi-umbian, dan roti mengandung zat apa?', answer: 'Karbohidrat (sumber tenaga).', practice: 'Jelaskan langsung saat makan siang sambil menunjuk nasi di piring.' },
  { id: 'sains_22', topic: 'sains', question: 'Makanan yang mengandung protein apa saja?', answer: 'Ayam, daging, telur, ikan, tahu & tempe.', practice: 'Ajak anak menunjuk lauk protein di piring makannya.' },
  { id: 'sains_23', topic: 'sains', question: 'Apakah boleh anak kecil tidur larut malam?', answer: 'Tidak boleh, anak butuh tidur cukup agar tumbuh tinggi & sehat.', practice: 'Buat rutinitas jam tidur malam yang nyaman tanpa gadget.' },
  { id: 'sains_24', topic: 'sains', question: 'Sisa-sisa tulang belulang yang terkubur lama disebut?', answer: 'Fosil.', practice: 'Buat cetakan mainan dino di adonan tepung/playdough seperti fosil!' },
  { id: 'sains_25', topic: 'sains', question: 'Sebutkan contoh material yang bermanfaat di sekitar kita!', answer: 'Kayu (meja), kaca (jendela), kain (baju), logam (sendok), plastik (botol).', practice: 'Berburu 5 benda di rumah lalu sebutkan bahan pembuatnya satu per satu.' },
  { id: 'sains_26', topic: 'sains', question: 'Gaya tarik menarik yang terjadi pada objek ke bumi disebut?', answer: 'Gaya Gravitasi.', practice: 'Jatuhkan tisu & bola mainan bersama untuk melihat benda jatuh ke bawah.' },
  { id: 'sains_27', topic: 'sains', question: 'Berikan contoh gaya gravitasi di rumah!', answer: 'Buah jatuh dari pohon, mainan jatuh ke lantai, air mengalir ke bawah.', practice: 'Minta anak menjelaskan dengan bahasa sendiri saat bermain lempar tangkap.' },
  { id: 'sains_28', topic: 'sains', question: 'Gaya yang dapat memperlambat/menghentikan gerak disebut?', answer: 'Gaya Gesek.', practice: 'Gosok kedua telapak tangan sampai terasa hangat!' },
  { id: 'sains_29', topic: 'sains', question: 'Berikan contoh gaya gesek di sekitar kita!', answer: 'Rem sepeda, alas sepatu agar tidak terpeleset, mendorong kotak di lantai.', practice: 'Coba luncurkan mobil mainan di karpet vs lantai licin dan bandingkan.' },
  { id: 'sains_30', topic: 'sains', question: 'Bagaimana cara kerja mesin derek atau crane?', answer: 'Menggunakan katrol dan tali untuk mengangkat benda berat.', practice: 'Buat katrol mini pakai benang dan gagang kursi untuk mengangkat mainan kecil.' },
  { id: 'sains_31', topic: 'sains', question: 'Bagaimana cara kerja gerobak dorong (arco)?', answer: 'Memakai roda di depan dan tuas pegangan agar beban berat terasa ringan.', practice: 'Praktik mendorong kotak mainan menggunakan papan/gerobak.' },
  { id: 'sains_32', topic: 'sains', question: 'Bagaimana cara membuat bayangan dari tangan?', answer: 'Halangi cahaya senter dengan tangan di depan dinding.', practice: 'Membuat bayangan burung, kelinci, atau kupu-kupu di kamar gelap.' },
  { id: 'sains_33', topic: 'sains', question: 'Energi yang terbentuk dari aliran elektron disebut apa?', answer: 'Listrik.', practice: 'Tunjukkan lampu dan kipas menyala karena listrik & ajarkan hemat energi.' },
  { id: 'sains_34', topic: 'sains', question: 'Makhluk hidup mikro bernama bakteri dapat dilihat pakai apa?', answer: 'Mikroskop.', practice: 'Ingatkan pentingnya cuci tangan pakai sabun agar kuman & bakteri pergi!' },
];

export interface MomDadTipSection {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  tone: 'sky' | 'pink' | 'lavender' | 'butter';
  tips: { heading: string; body: string }[];
  closing?: string;
}

export const MOMDAD_ISLAMIC_TIPS: MomDadTipSection[] = [
  {
    id: 'tips_fiqih',
    title: 'Tips Tambahan Mengajar Fiqih untuk Anak',
    subtitle: 'Pendekatan ceria agar ibadah terasa menjadi kebutuhan alami sejak usia 1–10 tahun.',
    badge: 'Fiqih & Adab',
    tone: 'sky',
    tips: [
      {
        heading: 'Gunakan Metode "Imitasi" (Meniru)',
        body: 'Anak umur 1–10 tahun adalah peniru yang hebat. Jika orang tua rajin berwudhu dan shalat tepat waktu, anak akan menganggap itu sebagai kebutuhan alami.',
      },
      {
        heading: 'Jangan Memaksa',
        body: 'Terutama untuk anak di bawah 7 tahun, fokuslah pada keceriaan ibadah, bukan kesempurnaan gerakan.',
      },
      {
        heading: 'Berikan Hadiah (Reward)',
        body: 'Beri stiker atau pujian ketika mereka berhasil menyelesaikan wudhu tanpa basah kuyup atau shalat tanpa bercanda.',
      },
      {
        heading: 'Gunakan Media Visual',
        body: 'Buku bergambar atau video animasi tentang tata cara shalat sangat membantu anak memahami konsep abstrak menjadi nyata.',
      },
    ],
    closing: 'Semoga panduan ini membantu si kecil menjadi generasi yang paham agama dengan cara yang menyenangkan!',
  },
  {
    id: 'tips_spiritual',
    title: 'Membangun Kedekatan Spiritual',
    subtitle: 'Rutinitas hangat harian yang menguatkan hati dan akhlak buah hati.',
    badge: 'Bonding Harian',
    tone: 'pink',
    tips: [
      {
        heading: 'Dongeng Sebelum Tidur',
        body: 'Gunakan kisah para Nabi sebagai ganti penjelasan fiqih yang kaku. Misalnya, cerita Nabi Ibrahim saat mencari Tuhan untuk mengenalkan konsep Tauhid.',
      },
      {
        heading: 'Doa Pendek',
        body: 'Hafalkan satu doa baru setiap minggu (doa masuk masjid, doa bercermin, dll.). Beri apresiasi jika anak berhasil menggunakannya tanpa diminta.',
      },
      {
        heading: 'Adab Lebih Utama',
        body: 'Untuk anak usia di bawah 7 tahun, ajarkan Adab (perilaku) terlebih dahulu sebelum menuntut Fiqih (aturan) yang terlalu detail. Jika adabnya sudah baik, belajar fiqih akan jauh lebih mudah.',
      },
    ],
    closing: 'Semoga tambahan materi ini semakin melengkapi bekal pendidikan agama si kecil!',
  },
  {
    id: 'tips_penutup',
    title: 'Strategi Penutup untuk Orang Tua',
    subtitle: '3 kunci konsistensi agar 30 materi Fiqih & Adab tertanam kuat.',
    badge: 'Strategi MomDad',
    tone: 'lavender',
    tips: [
      {
        heading: 'Konsistensi',
        body: 'Anak akan lebih cepat hafal jika melihat orang tuanya juga melakukan hal yang sama (seperti masuk masjid kaki kanan atau mengucap salam).',
      },
      {
        heading: 'Cerita Tokoh',
        body: 'Gunakan kisah-kisah sahabat Nabi yang masih kecil (seperti Ali bin Abi Thalib atau Anas bin Malik) untuk menunjukkan bahwa anak kecil pun bisa hebat dalam ibadah.',
      },
      {
        heading: 'Lingkungan Positif',
        body: 'Jika memungkinkan, ajak anak bermain dengan teman-teman yang juga sedang belajar hal yang sama agar mereka merasa memiliki "teman berjuang".',
      },
    ],
    closing: 'Dengan total 30 materi ini, si kecil sudah memiliki fondasi Fiqih dan Adab yang sangat kuat untuk tumbuh menjadi pribadi yang berakhlak mulia.',
  },
  {
    id: 'tips_aqidah',
    title: 'Tips Mengajar Aqidah untuk Anak 1–6 Tahun',
    subtitle: 'Menanamkan rasa cinta kepada Allah Yang Maha Baik dan Maha Penyayang.',
    badge: 'Aqidah Usia Dini',
    tone: 'butter',
    tips: [
      {
        heading: 'Gunakan Perasaan (Emosi)',
        body: 'Pada usia ini, anak belum paham logika yang rumit. Tanamkan bahwa Allah itu "Maha Baik" dan "Maha Penyayang" agar mereka cinta, bukan takut.',
      },
      {
        heading: 'Melalui Alam',
        body: 'Jadikan setiap fenomena alam (pelangi, semut, gunung) sebagai sarana mengenalkan kehebatan Allah.',
      },
      {
        heading: 'Kata-Kata Thayyibah',
        body: 'Biasakan telinga mereka mendengar Bismillah, Alhamdulillah, Subhanallah, dan Allahu Akbar dalam percakapan sehari-hari.',
      },
      {
        heading: 'Dongeng & Visual',
        body: 'Gunakan buku bergambar atau boneka jari untuk menceritakan kebesaran Allah agar imajinasi mereka bekerja.',
      },
      {
        heading: 'Teladan',
        body: 'Anak adalah peniru. Jika mereka melihat orang tuanya selalu bersandar pada Allah, mereka akan melakukan hal yang sama secara otomatis.',
      },
    ],
  },
];

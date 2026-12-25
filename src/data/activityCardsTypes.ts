export type ActivityCardCategoryId =
  | 'rumah'
  | 'profesi'
  | 'kendaraan'
  | 'hewan'
  | 'buah_sayur'
  | 'makanan'
  | 'tubuh_emosi'
  | 'alam'
  | 'sekolah_olahraga'
  | 'dasar_aktivitas'
  | 'pakaian';

export interface ActivityCardRaw {
  category: ActivityCardCategoryId;
  idWord: string;
  enWord: string;
  pronunciation: string;
  icon: string;
  tip?: string;
}

export interface ActivityCard extends ActivityCardRaw {
  id: string;
  number: number;
  tip: string;
  tone: 'pink' | 'sky' | 'lavender' | 'aqua' | 'peach' | 'butter';
}

export interface ActivityCardCategoryMeta {
  id: ActivityCardCategoryId;
  label: string;
  enLabel: string;
  icon: string;
  desc: string;
  image?: string;
  badgeBg: string;
  cardBg: string;
  stageBg: string;
  accentText: string;
  defaultTip: (idWord: string, enWord: string) => string;
}

export const ACTIVITY_CARD_CATEGORIES: ActivityCardCategoryMeta[] = [
  {
    id: 'rumah',
    label: 'Benda di Rumah',
    enLabel: 'Home Items',
    icon: '🏠',
    desc: 'Kenali benda sehari-hari di ruang tamu, dapur, kamar tidur & kamar mandi.',
    image: '/src/assets/images/category_home_items_1797874169084.jpg',
    badgeBg: 'bg-[#E0F2FE] text-[#0369A1]',
    cardBg: 'from-[#E0F2FE] via-[#F0F9FF] to-[#FFFFFF]',
    stageBg: 'from-[#BAE6FD] to-[#E0F2FE]',
    accentText: 'text-[#0284C7]',
    defaultTip: (id, en) =>
      `Ajak si kecil mencari "${id}" (${en}) sungguhan di rumah lalu sebutkan warna dan kegunaannya bersama!`,
  },
  {
    id: 'profesi',
    label: 'Profesi & Pekerjaan',
    enLabel: 'Professions',
    icon: '👩‍⚕️',
    desc: 'Berbagai cita-cita hebat dan peran bermanfaat di sekitar kita.',
    image: '/src/assets/images/category_professions_1797874170624.jpg',
    badgeBg: 'bg-[#FCE7F3] text-[#BE185D]',
    cardBg: 'from-[#FCE7F3] via-[#FFF1F7] to-[#FFFFFF]',
    stageBg: 'from-[#FBCFE8] to-[#FCE7F3]',
    accentText: 'text-[#DB2777]',
    defaultTip: (id, en) =>
      `Bermain peran seolah-olah menjadi "${id}" (${en}) selama 3 menit, lalu tanyakan apa alat kerjanya!`,
  },
  {
    id: 'kendaraan',
    label: 'Kendaraan',
    enLabel: 'Vehicles',
    icon: '🚗',
    desc: 'Alat transportasi darat, laut, udara, konstruksi & layanan darurat.',
    image: '/src/assets/images/category_vehicles_1797874190754.jpg',
    badgeBg: 'bg-[#CFFAFE] text-[#0E7490]',
    cardBg: 'from-[#CFFAFE] via-[#ECFEFF] to-[#FFFFFF]',
    stageBg: 'from-[#A5F3FC] to-[#CFFAFE]',
    accentText: 'text-[#0891B2]',
    defaultTip: (id, en) =>
      `Tirukan suara dan gerakan "${id}" (${en}), lalu tebak apakah ia berjalan di darat, laut, atau udara!`,
  },
  {
    id: 'hewan',
    label: 'Hewan',
    enLabel: 'Animals',
    icon: '🐼',
    desc: 'Satwa peliharaan, hutan, laut, serangga, dan burung yang menggemaskan.',
    image: '/src/assets/images/category_animals_1797874172094.jpg',
    badgeBg: 'bg-[#EDE9FE] text-[#6D28D9]',
    cardBg: 'from-[#EDE9FE] via-[#F5F3FF] to-[#FFFFFF]',
    stageBg: 'from-[#DDD6FE] to-[#EDE9FE]',
    accentText: 'text-[#7C3AED]',
    defaultTip: (id, en) =>
      `Ajak si kecil menirukan suara atau cara berjalan "${id}" (${en}) sambil berhitung kakinya!`,
  },
  {
    id: 'buah_sayur',
    label: 'Buah & Sayur',
    enLabel: 'Fruits & Veggies',
    icon: '🍓',
    desc: 'Buah segar dan sayuran sehat penuh vitamin untuk tumbuh kembang anak.',
    badgeBg: 'bg-[#FFE4E6] text-[#BE123C]',
    cardBg: 'from-[#FFE4E6] via-[#FFF1F2] to-[#FFFFFF]',
    stageBg: 'from-[#FECDD3] to-[#FFE4E6]',
    accentText: 'text-[#E11D48]',
    defaultTip: (id, en) =>
      `Cicipi atau tebak rasa "${id}" (${en})—manis, asam, atau renyah—dan sebutkan warna kulitnya!`,
  },
  {
    id: 'makanan',
    label: 'Makanan & Minuman',
    enLabel: 'Food & Drinks',
    icon: '🍱',
    desc: 'Hidangan lezat, camilan favorit, dan minuman sehari-hari di meja makan.',
    badgeBg: 'bg-[#FEF3C7] text-[#B45309]',
    cardBg: 'from-[#FEF3C7] via-[#FFFBEB] to-[#FFFFFF]',
    stageBg: 'from-[#FDE68A] to-[#FEF3C7]',
    accentText: 'text-[#D97706]',
    defaultTip: (id, en) =>
      `Biasakan membaca doa sebelum menikmati "${id}" (${en}) dan ceritakan bahan utamanya.`,
  },
  {
    id: 'tubuh_emosi',
    label: 'Tubuh & Emosi',
    enLabel: 'Body & Feelings',
    icon: '😊',
    desc: 'Mengenal anggota tubuh dan mengekspresikan perasaan dengan sehat.',
    badgeBg: 'bg-[#F5D0FE] text-[#A21CAF]',
    cardBg: 'from-[#FAE8FF] via-[#FDF4FF] to-[#FFFFFF]',
    stageBg: 'from-[#F5D0FE] to-[#FAE8FF]',
    accentText: 'text-[#C026D3]',
    defaultTip: (id, en) =>
      `Sentuh atau peragakan ekspresi "${id}" (${en}) di depan cermin bersama MomDad sambil tertawa!`,
  },
  {
    id: 'alam',
    label: 'Alam & Antariksa',
    enLabel: 'Nature & Space',
    icon: '🌈',
    desc: 'Cuaca, bentang alam, tumbuhan, hingga keajaiban langit dan planet.',
    badgeBg: 'bg-[#DBEAFE] text-[#1D4ED8]',
    cardBg: 'from-[#DBEAFE] via-[#EFF6FF] to-[#FFFFFF]',
    stageBg: 'from-[#BFDBFE] to-[#DBEAFE]',
    accentText: 'text-[#2563EB]',
    defaultTip: (id, en) =>
      `Lihat keluar jendela atau gambar di kertas tentang "${id}" (${en}), lalu bersyukur atas ciptaan Tuhan.`,
  },
  {
    id: 'sekolah_olahraga',
    label: 'Sekolah & Olahraga',
    enLabel: 'School & Sports',
    icon: '🎒',
    desc: 'Perlengkapan belajar, seni musik, sains mini, dan olahraga aktif.',
    badgeBg: 'bg-[#E0E7FF] text-[#4338CA]',
    cardBg: 'from-[#E0E7FF] via-[#EEF2FF] to-[#FFFFFF]',
    stageBg: 'from-[#C7D2FE] to-[#E0E7FF]',
    accentText: 'text-[#4F46E5]',
    defaultTip: (id, en) =>
      `Ajak anak mempraktikkan cara memakai "${id}" (${en}) dengan rapi dan meletakkannya kembali ke tempatnya.`,
  },
  {
    id: 'dasar_aktivitas',
    label: 'Warna, Bentuk & Aksi',
    enLabel: 'Colors, Shapes & Verbs',
    icon: '🎨',
    desc: 'Warna dasar, bentuk geometri, hitungan, dan kebiasaan baik harian.',
    badgeBg: 'bg-[#FCE7F3] text-[#9D174D]',
    cardBg: 'from-[#FCE7F3] via-[#F0F9FF] to-[#FFFFFF]',
    stageBg: 'from-[#FBCFE8] to-[#BAE6FD]',
    accentText: 'text-[#DB2777]',
    defaultTip: (id, en) =>
      `Cari 3 contoh atau peragakan "${id}" (${en}) sekarang bersama Ayah/Bunda secara bergantian!`,
  },
  {
    id: 'pakaian',
    label: 'Pakaian & Aksesori',
    enLabel: 'Clothes & Gear',
    icon: '👕',
    desc: 'Baju, alas kaki, perlengkapan ibadah, dan pelindung cuaca anak.',
    badgeBg: 'bg-[#CCFBF1] text-[#0F766E]',
    cardBg: 'from-[#CCFBF1] via-[#F0FDFA] to-[#FFFFFF]',
    stageBg: 'from-[#99F6E4] to-[#CCFBF1]',
    accentText: 'text-[#0D9488]',
    defaultTip: (id, en) =>
      `Latih kemandirian si kecil mengenali, melipat, atau merapikan "${id}" (${en}) miliknya sendiri!`,
  },
];

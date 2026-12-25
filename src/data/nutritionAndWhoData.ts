import { MPASI_RECIPES_PART_A } from './mpasiRecipesPartA';
import { MPASI_RECIPES_PART_B } from './mpasiRecipesPartB';
import { MPASI_RECIPES_PART_C } from './mpasiRecipesPartC';

export interface WhoPoint {
  month: number;
  p3: number;
  p15: number;
  p50: number;
  p85: number;
  p97: number;
}

// Reference WHO Child Growth Standards (0-60 months + 72m extension)
// Weight-for-age (kg)
export const WHO_WEIGHT_BOYS: WhoPoint[] = [
  { month: 0, p3: 2.5, p15: 2.9, p50: 3.3, p85: 3.9, p97: 4.3 },
  { month: 3, p3: 5.1, p15: 5.7, p50: 6.4, p85: 7.2, p97: 7.9 },
  { month: 6, p3: 6.4, p15: 7.1, p50: 7.9, p85: 8.8, p97: 9.7 },
  { month: 9, p3: 7.2, p15: 8.0, p50: 8.9, p85: 9.9, p97: 10.9 },
  { month: 12, p3: 7.8, p15: 8.6, p50: 9.6, p85: 10.8, p97: 11.8 },
  { month: 18, p3: 8.9, p15: 9.8, p50: 10.9, p85: 12.2, p97: 13.5 },
  { month: 24, p3: 9.8, p15: 10.8, p50: 12.2, p85: 13.6, p97: 15.1 },
  { month: 36, p3: 11.4, p15: 12.7, p50: 14.3, p85: 16.2, p97: 18.0 },
  { month: 48, p3: 12.9, p15: 14.4, p50: 16.3, p85: 18.6, p97: 20.9 },
  { month: 60, p3: 14.3, p15: 16.0, p50: 18.3, p85: 21.0, p97: 23.8 },
  { month: 72, p3: 15.9, p15: 17.8, p50: 20.5, p85: 23.6, p97: 26.8 },
];

export const WHO_WEIGHT_GIRLS: WhoPoint[] = [
  { month: 0, p3: 2.4, p15: 2.8, p50: 3.2, p85: 3.7, p97: 4.2 },
  { month: 3, p3: 4.6, p15: 5.2, p50: 5.8, p85: 6.6, p97: 7.4 },
  { month: 6, p3: 5.8, p15: 6.5, p50: 7.3, p85: 8.2, p97: 9.2 },
  { month: 9, p3: 6.6, p15: 7.3, p50: 8.2, p85: 9.3, p97: 10.4 },
  { month: 12, p3: 7.1, p15: 7.9, p50: 8.9, p85: 10.1, p97: 11.3 },
  { month: 18, p3: 8.2, p15: 9.1, p50: 10.2, p85: 11.6, p97: 13.0 },
  { month: 24, p3: 9.2, p15: 10.2, p50: 11.5, p85: 13.0, p97: 14.6 },
  { month: 36, p3: 11.0, p15: 12.2, p50: 13.9, p85: 15.8, p97: 17.8 },
  { month: 48, p3: 12.5, p15: 14.0, p50: 16.1, p85: 18.5, p97: 21.1 },
  { month: 60, p3: 14.0, p15: 15.8, p50: 18.2, p85: 21.2, p97: 24.4 },
  { month: 72, p3: 15.6, p15: 17.6, p50: 20.2, p85: 23.6, p97: 27.5 },
];

// Height/Length-for-age (cm)
export const WHO_HEIGHT_BOYS: WhoPoint[] = [
  { month: 0, p3: 46.3, p15: 48.0, p50: 49.9, p85: 51.7, p97: 53.4 },
  { month: 3, p3: 57.6, p15: 59.4, p50: 61.4, p85: 63.5, p97: 65.3 },
  { month: 6, p3: 63.6, p15: 65.5, p50: 67.6, p85: 69.8, p97: 71.6 },
  { month: 9, p3: 67.7, p15: 69.7, p50: 72.0, p85: 74.2, p97: 76.2 },
  { month: 12, p3: 71.3, p15: 73.4, p50: 75.7, p85: 78.1, p97: 80.2 },
  { month: 18, p3: 77.2, p15: 79.6, p50: 82.3, p85: 85.0, p97: 87.3 },
  { month: 24, p3: 82.1, p15: 84.8, p50: 87.8, p85: 90.9, p97: 93.6 },
  { month: 36, p3: 89.0, p15: 92.4, p50: 96.1, p85: 99.8, p97: 103.1 },
  { month: 48, p3: 95.4, p15: 99.1, p50: 103.3, p85: 107.5, p97: 111.2 },
  { month: 60, p3: 101.2, p15: 105.3, p50: 110.0, p85: 114.6, p97: 118.7 },
  { month: 72, p3: 106.4, p15: 111.0, p50: 116.0, p85: 121.0, p97: 125.6 },
];

export const WHO_HEIGHT_GIRLS: WhoPoint[] = [
  { month: 0, p3: 45.6, p15: 47.2, p50: 49.1, p85: 51.0, p97: 52.7 },
  { month: 3, p3: 55.8, p15: 57.7, p50: 59.8, p85: 61.9, p97: 63.8 },
  { month: 6, p3: 61.5, p15: 63.5, p50: 65.7, p85: 68.0, p97: 70.0 },
  { month: 9, p3: 65.6, p15: 67.7, p50: 70.1, p85: 72.6, p97: 74.7 },
  { month: 12, p3: 69.2, p15: 71.4, p50: 74.0, p85: 76.6, p97: 78.9 },
  { month: 18, p3: 75.2, p15: 77.8, p50: 80.7, p85: 83.6, p97: 86.2 },
  { month: 24, p3: 80.3, p15: 83.2, p50: 86.4, p85: 89.6, p97: 92.5 },
  { month: 36, p3: 87.9, p15: 91.3, p50: 95.1, p85: 98.9, p97: 102.2 },
  { month: 48, p3: 94.6, p15: 98.4, p50: 102.7, p85: 107.0, p97: 110.8 },
  { month: 60, p3: 100.5, p15: 104.7, p50: 109.4, p85: 114.2, p97: 118.4 },
  { month: 72, p3: 105.6, p15: 110.2, p50: 115.1, p85: 120.2, p97: 124.8 },
];

export function interpolateWho(points: WhoPoint[], month: number): WhoPoint {
  const clamped = Math.max(0, Math.min(72, month));
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (clamped >= a.month && clamped <= b.month) {
      const t = (clamped - a.month) / (b.month - a.month || 1);
      return {
        month: clamped,
        p3: +(a.p3 + (b.p3 - a.p3) * t).toFixed(1),
        p15: +(a.p15 + (b.p15 - a.p15) * t).toFixed(1),
        p50: +(a.p50 + (b.p50 - a.p50) * t).toFixed(1),
        p85: +(a.p85 + (b.p85 - a.p85) * t).toFixed(1),
        p97: +(a.p97 + (b.p97 - a.p97) * t).toFixed(1),
      };
    }
  }
  return points[points.length - 1];
}

export function evaluateGrowthStatus(
  gender: 'L' | 'P',
  ageMonths: number,
  weightKg: number,
  heightCm: number
): {
  weightLabel: string;
  weightTone: 'good' | 'warn' | 'alert';
  heightLabel: string;
  heightTone: 'good' | 'warn' | 'alert';
  weightMedian: number;
  heightMedian: number;
} {
  const wRef = interpolateWho(gender === 'L' ? WHO_WEIGHT_BOYS : WHO_WEIGHT_GIRLS, ageMonths);
  const hRef = interpolateWho(gender === 'L' ? WHO_HEIGHT_BOYS : WHO_HEIGHT_GIRLS, ageMonths);

  let weightLabel = 'Berat Badan Normal (Ideal)';
  let weightTone: 'good' | 'warn' | 'alert' = 'good';
  if (weightKg < wRef.p3) {
    weightLabel = 'Berat Badan Kurang (Konsultasi Dokter/Gizi)';
    weightTone = 'alert';
  } else if (weightKg < wRef.p15) {
    weightLabel = 'Waspada Berat Badan Mendekati Batas Bawah';
    weightTone = 'warn';
  } else if (weightKg > wRef.p97) {
    weightLabel = 'Risiko Berat Badan Lebih';
    weightTone = 'warn';
  }

  let heightLabel = 'Tinggi Badan Normal Sesuai Usia';
  let heightTone: 'good' | 'warn' | 'alert' = 'good';
  if (heightCm < hRef.p3) {
    heightLabel = 'Perawakan Pendek (Perlu Evaluasi Dokter Anak)';
    heightTone = 'alert';
  } else if (heightCm < hRef.p15) {
    heightLabel = 'Tinggi Badan Mendekati Batas Bawah';
    heightTone = 'warn';
  } else if (heightCm > hRef.p97) {
    heightLabel = 'Tinggi Badan di Atas Rata-Rata';
    heightTone = 'good';
  }

  return {
    weightLabel,
    weightTone,
    heightLabel,
    heightTone,
    weightMedian: wRef.p50,
    heightMedian: hRef.p50,
  };
}

export interface NutritionStageGuide {
  id: string;
  ageLabel: string;
  texture: string;
  frequency: string;
  portion: string;
  keyFocus: string;
}

export const NUTRITION_STAGE_GUIDES: NutritionStageGuide[] = [
  {
    id: 'nut_0_6',
    ageLabel: '0–6 Bulan',
    texture: 'Cair (ASI Eksklusif / sesuai anjuran dokter)',
    frequency: 'Sesuai permintaan bayi (on demand, 8–12x sehari)',
    portion: 'Mengikuti rasa kenyang bayi',
    keyFocus: 'ASI eksklusif mencukupi seluruh kebutuhan cairan, imunitas, dan nutrisi otak bayi.',
  },
  {
    id: 'nut_6_8',
    ageLabel: '6–8 Bulan',
    texture: 'Bubur kental / lumat (disaring, tidak terlalu encer)',
    frequency: '2–3 kali makan utama + 1–2 kali selingan',
    portion: '2–3 sendok makan bertahap hingga 1/2 mangkuk (125 ml)',
    keyFocus: 'Prioritaskan protein hewani (hati ayam, telur, ikan, daging) sejak hari pertama MPASI untuk mencegah anemia zat besi & stunting.',
  },
  {
    id: 'nut_9_11',
    ageLabel: '9–11 Bulan',
    texture: 'Cincang halus / tim kasar & finger food lunak',
    frequency: '3–4 kali makan utama + 1–2 kali selingan',
    portion: '1/2 hingga 3/4 mangkuk kecil (125–200 ml)',
    keyFocus: 'Latih mengunyah dan menjimpit (pincer grasp) dengan potongan kukus lembut serta lemak sehat (santan, mentega, minyak zaitun).',
  },
  {
    id: 'nut_12_23',
    ageLabel: '12–23 Bulan',
    texture: 'Makanan keluarga (cincang/potong kecil mudah kunyah)',
    frequency: '3–4 kali makan utama + 2 kali selingan bergizi',
    portion: '3/4 hingga 1 mangkuk penuh (200–250 ml)',
    keyFocus: 'Variasi menu seimbang, hindari gula/garam berlebih, dan teruskan pemberian ASI hingga 2 tahun.',
  },
  {
    id: 'nut_2_6y',
    ageLabel: '2–6 Tahun',
    texture: 'Makanan keluarga padat gizi seimbang',
    frequency: '3 kali makan utama + 2 kali camilan sehat',
    portion: '1 piring kecil anak (karbohidrat, protein hewani, nabati, sayur, buah)',
    keyFocus: 'Penuhi kebutuhan kalsium, protein, Omega-3, serta zat besi untuk energi bermain, fokus belajar, dan daya tahan tubuh.',
  },
];

export type MpasiAgeGroup =
  | 'pilihan'
  | '6-7m'
  | '8m'
  | '9m'
  | '10m'
  | '11m'
  | '12m'
  | '13m'
  | '14m'
  | '15m'
  | '16m'
  | '17m'
  | '18m';

export type MpasiCategory =
  | 'Bubur & Puree'
  | 'Nasi Tim & Sup'
  | 'Finger Food & Camilan'
  | 'Jus & Smoothie'
  | 'Puding & Dessert'
  | 'Menu Spesial'
  | 'Vegetarian'
  | 'Booster BB';

export const MPASI_AGE_FILTERS: { id: MpasiAgeGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'pilihan', label: 'Pilihan MomDad' },
  { id: '6-7m', label: '6–7 Bln' },
  { id: '8m', label: '8 Bln' },
  { id: '9m', label: '9 Bln' },
  { id: '10m', label: '10 Bln' },
  { id: '11m', label: '11 Bln' },
  { id: '12m', label: '12 Bln' },
  { id: '13m', label: '13 Bln' },
  { id: '14m', label: '14 Bln' },
  { id: '15m', label: '15 Bln' },
  { id: '16m', label: '16 Bln' },
  { id: '17m', label: '17 Bln' },
  { id: '18m', label: '18 Bln' },
];

export const MPASI_CATEGORIES: MpasiCategory[] = [
  'Bubur & Puree',
  'Nasi Tim & Sup',
  'Finger Food & Camilan',
  'Jus & Smoothie',
  'Puding & Dessert',
  'Menu Spesial',
  'Vegetarian',
  'Booster BB',
];

export interface HealthyRecipe {
  id: string;
  bookNo?: number;
  title: string;
  ageTarget: string;
  ageGroup?: MpasiAgeGroup;
  category?: MpasiCategory;
  benefitTag: string;
  prepTime: string;
  keyNutrients: string[];
  ingredients: string[];
  steps: string[];
  note?: string;
}

const CURATED_RECIPES: HealthyRecipe[] = [
  {
    id: 'rec_salmon_brokoli',
    title: 'Nasi Tim Salmon Brokoli & Telur Orak-Arik',
    ageTarget: '9 Bulan – 6 Tahun',
    ageGroup: 'pilihan',
    category: 'Nasi Tim & Sup',
    benefitTag: 'Tinggi Omega-3 & DHA Otak',
    prepTime: '20 menit',
    keyNutrients: ['Omega-3 DHA', 'Protein Hewani', 'Vitamin C & K'],
    ingredients: [
      '50 gr fillet salmon segar (atau ikan kembung sebagai alternatif lokal)',
      '1 butir telur ayam kampung',
      '3 kuntum kecil brokoli hijau',
      '3 sdm nasi putih hangat atau beras untuk tim',
      '1 sdt unsalted butter & bawang putih parut',
    ],
    steps: [
      'Tumis bawang putih dengan unsalted butter hingga harum, masukkan salmon yang sudah dicincang halus hingga matang.',
      'Kukus brokoli hingga empuk lalu cincang sesuai usia anak.',
      'Buat telur orak-arik lembut di wajan terpisah.',
      'Sajikan bersama nasi hangat dan potongan mangga/stroberi segar sebagai pencuci mulut.',
    ],
  },
  {
    id: 'rec_hati_bayam',
    title: 'Bubur Hati Ayam Bayam Booster Zat Besi',
    ageTarget: '6–12 Bulan',
    ageGroup: 'pilihan',
    category: 'Bubur & Puree',
    benefitTag: 'Pencegahan Anemia & Penambah BB',
    prepTime: '25 menit',
    keyNutrients: ['Zat Besi Heme', 'Lemak Sehat', 'Folat'],
    ingredients: [
      '2 potong hati ayam segar (rendam jeruk nipis sebentar lalu bilas)',
      '3 sdm beras putih',
      '1 genggam daun bayam segar',
      '1 sdm santan kental atau minyak kelapa murni',
      '1 lembar daun salam & 1 siung bawang merah',
    ],
    steps: [
      'Masak beras dengan air kaldu ayam, daun salam, dan bawang merah hingga menjadi bubur.',
      'Masukkan hati ayam cincang hingga matang sempurna.',
      'Tambahkan daun bayam di 3 menit terakhir, lalu saring atau haluskan sesuai tekstur usia bayi.',
      'Tambahkan santan/lemak sehat sebelum disajikan hangat.',
    ],
  },
  {
    id: 'rec_bola_daging_keju',
    title: 'Bola Daging Sapi Tahu Keju',
    ageTarget: '1–6 Tahun',
    ageGroup: 'pilihan',
    category: 'Finger Food & Camilan',
    benefitTag: 'Booster BB & Protein Ganda',
    prepTime: '25 menit',
    keyNutrients: ['Protein Ganda', 'Zink', 'Kalsium'],
    ingredients: [
      '100 gr daging sapi giling tanpa lemak',
      '1 buah tahu putih halus',
      '2 sdm keju cheddar parut',
      '1 butir telur kocok',
      '1 sdm wortel parut halus',
    ],
    steps: [
      'Campur daging giling, tahu lumat, wortel parut, keju, dan telur hingga rata.',
      'Bentuk bulat kecil seukuran gigitan anak (finger food).',
      'Kukus selama 15 menit hingga matang sempurna, atau panggang sebentar dengan sedikit minyak zaitun.',
    ],
  },
  {
    id: 'rec_sup_labu_ayam',
    title: 'Sup Krim Labu Kuning & Ayam Suwir',
    ageTarget: '8 Bulan – 5 Tahun',
    ageGroup: 'pilihan',
    category: 'Nasi Tim & Sup',
    benefitTag: 'Vitamin A & Imunitas Tubuh',
    prepTime: '20 menit',
    keyNutrients: ['Beta-Karoten', 'Vitamin A', 'Protein'],
    ingredients: [
      '100 gr labu kuning kupas potong dadu',
      '60 gr dada ayam rebus, suwir halus',
      '150 ml kaldu ayam hangat',
      '2 sdm susu UHT full cream (untuk >1 tahun) atau santan encer',
    ],
    steps: [
      'Kukus labu kuning hingga empuk lalu haluskan bersama kaldu ayam.',
      'Masak kembali dengan api kecil bersama susu/santan dan ayam suwir selama 5 menit.',
      'Sajikan hangat dengan taburan seledri halus.',
    ],
  },
  {
    id: 'rec_puding_alpukat',
    title: 'Camilan Alpukat Susu Kurma Lembut',
    ageTarget: '8 Bulan – 6 Tahun',
    ageGroup: 'pilihan',
    category: 'Puding & Dessert',
    benefitTag: 'Lemak Sehat & Energi Alami',
    prepTime: '10 menit',
    keyNutrients: ['Lemak Tak Jenuh', 'Kalium', 'Serat Alami'],
    ingredients: [
      '1/2 buah alpukat mentega matang',
      '2 buah kurma lembut (buang biji & kulit arinya, rendam air hangat)',
      '50 ml ASI/sufor atau yogurt plain tanpa gula',
    ],
    steps: [
      'Haluskan kurma bersama sedikit air hangat hingga menjadi pasta manis alami.',
      'Lumatkan alpukat dan campurkan dengan pasta kurma serta susu/yogurt.',
      'Sajikan segera sebagai camilan sore penuh nutrisi.',
    ],
  },
];

export const HEALTHY_RECIPES: HealthyRecipe[] = [
  ...CURATED_RECIPES,
  ...MPASI_RECIPES_PART_A,
  ...MPASI_RECIPES_PART_B,
  ...MPASI_RECIPES_PART_C,
];

export const DAILY_NUTRITION_CHECKLIST = [
  { id: 'meal_karbo', title: 'Karbohidrat Cukup (Nasi / Kentang / Ubi / Oat)', detail: 'Sumber energi utama aktivitas bermain' },
  { id: 'meal_hewani', title: 'Protein Hewani di Setiap Makan (Telur / Ikan / Ayam / Daging)', detail: 'Kunci pertumbuhan tinggi badan & otak' },
  { id: 'meal_nabati', title: 'Protein Nabati (Tahu / Tempe / Kacang Hijau)', detail: 'Pelengkap asam amino & serat' },
  { id: 'meal_sayur_buah', title: 'Sayur & Buah Segar Warna-Warni', detail: 'Vitamin, mineral, & pencernaan sehat' },
  { id: 'meal_lemak_air', title: 'Lemak Sehat (Butter/Minyak/Santan) & Air Putih/ASI Cukup', detail: 'Mendukung penyerapan vitamin & berat badan ideal' },
];

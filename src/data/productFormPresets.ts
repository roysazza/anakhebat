import type { LucideIcon } from 'lucide-react';
import {
  Baby,
  Bookmark,
  BookOpen,
  Calculator,
  CalendarHeart,
  Camera,
  FileText,
  Gift,
  Handshake,
  Headphones,
  Heart,
  HeartHandshake,
  Image as ImageIcon,
  Info,
  Music,
  Palette,
  Rocket,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Users,
  Video,
  Wallet,
  GraduationCap,
} from 'lucide-react';
import type { DigitalProduct } from '../types';

export const DEFAULT_APP_CATEGORIES: string[] = [
  'Tumbuh Kembang',
  'Cuan IRT',
  'Edukasi Anak',
  'Keuangan Keluarga',
  'Konten & Affiliate',
  'Parenting',
  'Tools Terbaik',
  'Website',
  'Kelas Premium',
  'Perpustakaan',
];

export const DEFAULT_ACCESS_TYPES: string[] = [
  'Gratis (Free)',
  'Berbayar / Eksklusif',
  'Bonus Member',
  'Freemium',
];

export const QUICK_EMOJIS: string[] = [
  '🍼',
  '🧸',
  '💰',
  '📚',
  '🎨',
  '🚀',
  '🛍️',
  '🌟',
  '💡',
  '🎀',
  '🥗',
  '📱',
];

export interface BuiltinIconOption {
  name: string;
  label: string;
  Icon: LucideIcon;
}

export const BUILTIN_ICONS: BuiltinIconOption[] = [
  { name: 'Baby', label: 'Bayi', Icon: Baby },
  { name: 'TrendingUp', label: 'Grafik', Icon: TrendingUp },
  { name: 'BookOpen', label: 'Buku', Icon: BookOpen },
  { name: 'Wallet', label: 'Dompet', Icon: Wallet },
  { name: 'Sparkles', label: 'Bintang Kecil', Icon: Sparkles },
  { name: 'HeartHandshake', label: 'Peduli', Icon: HeartHandshake },
  { name: 'GraduationCap', label: 'Edukasi', Icon: GraduationCap },
  { name: 'Video', label: 'Video', Icon: Video },
  { name: 'ShoppingBag', label: 'Belanja', Icon: ShoppingBag },
  { name: 'CalendarHeart', label: 'Kalender', Icon: CalendarHeart },
  { name: 'Palette', label: 'Kreatif', Icon: Palette },
  { name: 'Rocket', label: 'Roket', Icon: Rocket },
  { name: 'Heart', label: 'Hati', Icon: Heart },
  { name: 'Star', label: 'Bintang', Icon: Star },
  { name: 'Gift', label: 'Hadiah', Icon: Gift },
  { name: 'Camera', label: 'Kamera', Icon: Camera },
  { name: 'Music', label: 'Musik', Icon: Music },
  { name: 'Calculator', label: 'Kalkulator', Icon: Calculator },
  { name: 'Bookmark', label: 'Penanda', Icon: Bookmark },
  { name: 'Store', label: 'Toko', Icon: Store },
  { name: 'Info', label: 'Info', Icon: Info },
  { name: 'Users', label: 'Komunitas', Icon: Users },
  { name: 'Headphones', label: 'Audio', Icon: Headphones },
  { name: 'Handshake', label: 'Kerja Sama', Icon: Handshake },
  { name: 'FileText', label: 'Dokumen', Icon: FileText },
  { name: 'Image', label: 'Gambar', Icon: ImageIcon },
];

export const BUILTIN_ICON_MAP: Record<string, LucideIcon> = Object.fromEntries(
  BUILTIN_ICONS.map((opt) => [opt.name.toLowerCase(), opt.Icon])
);

export interface CardColorOption {
  id: string;
  name: string;
  hex: string;
  iconBg: string;
  softBg: string;
  borderHex: string;
  isDarkText: boolean;
  group: 'vibrant' | 'pastel';
  coverTone: DigitalProduct['coverTone'];
}

export const CARD_COLORS: CardColorOption[] = [
  // 20 Warna Cerah
  { id: 'biru_langit', name: 'Biru Langit Cerah', hex: '#2B95EC', iconBg: '#2B95EC', softBg: '#EFF8FF', borderHex: '#BAE6FD', isDarkText: false, group: 'vibrant', coverTone: 'sky' },
  { id: 'biru_cyan', name: 'Cyan Segar', hex: '#4DC4F0', iconBg: '#1CA9E3', softBg: '#ECFEFF', borderHex: '#A5F3FC', isDarkText: false, group: 'vibrant', coverTone: 'sky' },
  { id: 'toska_ceria', name: 'Toska Ceria', hex: '#4DD8C3', iconBg: '#1FB8A2', softBg: '#F0FDFA', borderHex: '#99F6E4', isDarkText: false, group: 'vibrant', coverTone: 'mint' },
  { id: 'hijau_mint', name: 'Hijau Mint Segar', hex: '#52D99B', iconBg: '#22B573', softBg: '#ECFDF5', borderHex: '#A7F3D0', isDarkText: false, group: 'vibrant', coverTone: 'mint' },
  { id: 'hijau_daun', name: 'Hijau Daun Cerah', hex: '#63DC6F', iconBg: '#2FB941', softBg: '#F0FDF4', borderHex: '#BBF7D0', isDarkText: false, group: 'vibrant', coverTone: 'mint' },
  { id: 'hijau_apel', name: 'Hijau Apel', hex: '#86DF72', iconBg: '#50B93B', softBg: '#F7FEE7', borderHex: '#D9F99D', isDarkText: false, group: 'vibrant', coverTone: 'mint' },
  { id: 'kuning_limau', name: 'Kuning Limau', hex: '#B4E85B', iconBg: '#78B61E', softBg: '#F7FEE7', borderHex: '#D9F99D', isDarkText: true, group: 'vibrant', coverTone: 'yellow' },
  { id: 'kuning_mentega', name: 'Kuning Cerah', hex: '#FCE84D', iconBg: '#E4B308', softBg: '#FEFCE8', borderHex: '#FDE047', isDarkText: true, group: 'vibrant', coverTone: 'yellow' },
  { id: 'kuning_emas', name: 'Kuning Emas', hex: '#FFD34E', iconBg: '#E6A100', softBg: '#FFFBEB', borderHex: '#FDE68A', isDarkText: true, group: 'vibrant', coverTone: 'yellow' },
  { id: 'oranye_madu', name: 'Oranye Madu', hex: '#FFA940', iconBg: '#EB8205', softBg: '#FFF7ED', borderHex: '#FED7AA', isDarkText: false, group: 'vibrant', coverTone: 'peach' },
  { id: 'oranye_jeruk', name: 'Oranye Jeruk', hex: '#FF9A4D', iconBg: '#EA701A', softBg: '#FFF7ED', borderHex: '#FDBA74', isDarkText: false, group: 'vibrant', coverTone: 'peach' },
  { id: 'coral_hangat', name: 'Coral Hangat', hex: '#FF916B', iconBg: '#E85D35', softBg: '#FFF5F0', borderHex: '#FECBA1', isDarkText: false, group: 'vibrant', coverTone: 'peach' },
  { id: 'merah_jambu_coral', name: 'Salmon Ceria', hex: '#FF8585', iconBg: '#E64956', softBg: '#FFF1F2', borderHex: '#FECDD3', isDarkText: false, group: 'vibrant', coverTone: 'peach' },
  { id: 'pink_ceria', name: 'Pink Ceria', hex: '#FF7EB6', iconBg: '#E6428A', softBg: '#FDF2F8', borderHex: '#FBCFE8', isDarkText: false, group: 'vibrant', coverTone: 'peach' },
  { id: 'pink_rose', name: 'Pink Rose', hex: '#EC76B0', iconBg: '#CF3A82', softBg: '#FDF2F8', borderHex: '#F9A8D4', isDarkText: false, group: 'vibrant', coverTone: 'peach' },
  { id: 'magenta_lembut', name: 'Magenta Manis', hex: '#E87BD8', iconBg: '#C13CB0', softBg: '#FDF4FF', borderHex: '#F5D0FE', isDarkText: false, group: 'vibrant', coverTone: 'peach' },
  { id: 'ungu_orchid', name: 'Ungu Orchid', hex: '#CB82F2', iconBg: '#9B42CC', softBg: '#FAF5FF', borderHex: '#E9D5FF', isDarkText: false, group: 'vibrant', coverTone: 'sky' },
  { id: 'ungu_lavender', name: 'Ungu Lavender', hex: '#A98EF6', iconBg: '#7350DB', softBg: '#F5F3FF', borderHex: '#DDD6FE', isDarkText: false, group: 'vibrant', coverTone: 'sky' },
  { id: 'biru_indigo', name: 'Biru Periwinkle', hex: '#8FA4FA', iconBg: '#516AE0', softBg: '#EEF2FF', borderHex: '#C7D2FE', isDarkText: false, group: 'vibrant', coverTone: 'sky' },
  { id: 'biru_cerulean', name: 'Biru Azure', hex: '#71AAFF', iconBg: '#3174E0', softBg: '#EFF6FF', borderHex: '#BFDBFE', isDarkText: false, group: 'vibrant', coverTone: 'sky' },

  // 10 Warna Pastel Lembut
  { id: 'pastel_biru', name: 'Pastel Biru Awan', hex: '#CBE4FA', iconBg: '#60A5FA', softBg: '#F0F9FF', borderHex: '#CBE4FA', isDarkText: true, group: 'pastel', coverTone: 'sky' },
  { id: 'pastel_mint', name: 'Pastel Mint', hex: '#C6F0D8', iconBg: '#34D399', softBg: '#ECFDF5', borderHex: '#C6F0D8', isDarkText: true, group: 'pastel', coverTone: 'mint' },
  { id: 'pastel_sage', name: 'Pastel Sage', hex: '#D0E3C8', iconBg: '#6FA360', softBg: '#F4F9F2', borderHex: '#D0E3C8', isDarkText: true, group: 'pastel', coverTone: 'mint' },
  { id: 'pastel_kuning', name: 'Pastel Vanila', hex: '#FCEFBE', iconBg: '#EAB308', softBg: '#FEFCE8', borderHex: '#FCEFBE', isDarkText: true, group: 'pastel', coverTone: 'yellow' },
  { id: 'pastel_persik', name: 'Pastel Persik', hex: '#FAD6BA', iconBg: '#F59E0B', softBg: '#FFF7ED', borderHex: '#FAD6BA', isDarkText: true, group: 'pastel', coverTone: 'peach' },
  { id: 'pastel_pink', name: 'Pastel Sakura', hex: '#FBD2E1', iconBg: '#EC4899', softBg: '#FDF2F8', borderHex: '#FBD2E1', isDarkText: true, group: 'pastel', coverTone: 'peach' },
  { id: 'pastel_mawar', name: 'Pastel Mawar', hex: '#F2CAC8', iconBg: '#E15A64', softBg: '#FFF1F2', borderHex: '#F2CAC8', isDarkText: true, group: 'pastel', coverTone: 'peach' },
  { id: 'pastel_lilac', name: 'Pastel Lilac', hex: '#DED2F7', iconBg: '#8B5CF6', softBg: '#F5F3FF', borderHex: '#DED2F7', isDarkText: true, group: 'pastel', coverTone: 'sky' },
  { id: 'pastel_slate', name: 'Pastel Langit Abu', hex: '#CEDCEE', iconBg: '#64748B', softBg: '#F8FAFC', borderHex: '#CEDCEE', isDarkText: true, group: 'pastel', coverTone: 'sky' },
  { id: 'pastel_krem', name: 'Pastel Krem Hangat', hex: '#E8D9C5', iconBg: '#A67C52', softBg: '#FAF6F0', borderHex: '#E8D9C5', isDarkText: true, group: 'pastel', coverTone: 'yellow' },
];

export const DEFAULT_CARD_COLOR = CARD_COLORS[0];

export function resolveCardColor(cardColor?: string, coverTone?: DigitalProduct['coverTone']): CardColorOption {
  if (cardColor) {
    const byIdOrHex = CARD_COLORS.find(
      (c) => c.id === cardColor || c.hex.toLowerCase() === cardColor.toLowerCase()
    );
    if (byIdOrHex) return byIdOrHex;
  }
  if (coverTone === 'yellow') return CARD_COLORS.find((c) => c.id === 'pastel_kuning') ?? DEFAULT_CARD_COLOR;
  if (coverTone === 'mint') return CARD_COLORS.find((c) => c.id === 'pastel_mint') ?? DEFAULT_CARD_COLOR;
  if (coverTone === 'peach') return CARD_COLORS.find((c) => c.id === 'pastel_persik') ?? DEFAULT_CARD_COLOR;
  return DEFAULT_CARD_COLOR;
}

export function isImageUrl(val: string): boolean {
  const trimmed = val.trim();
  return /^https?:\/\//i.test(trimmed) || trimmed.startsWith('/') || trimmed.startsWith('data:image/');
}

export function getDefaultIconForCategory(category: string): string {
  const c = category.toLowerCase();
  if (c.includes('e-book') || c.includes('perpustakaan')) return 'BookOpen';
  if (c.includes('worksheet') || c.includes('planner')) return 'FileText';
  if (c.includes('flashcard')) return 'Sparkles';
  if (c.includes('video') || c.includes('audio')) return 'Video';
  if (c.includes('tumbuh')) return 'Baby';
  if (c.includes('cuan') || c.includes('keuangan')) return 'Wallet';
  if (c.includes('edukasi') || c.includes('kelas')) return 'GraduationCap';
  if (c.includes('parenting')) return 'HeartHandshake';
  if (c.includes('affiliate') || c.includes('konten')) return 'ShoppingBag';
  return 'Sparkles';
}

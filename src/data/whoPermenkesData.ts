export type WhoMetricId = 'bb_u' | 'tb_u' | 'bb_tb' | 'lk_u' | 'imt_u';
export type WhoAgeRange = '0-2' | '2-5' | '0-5';

export interface WhoSdPoint {
  x: number; // month (0-60) for age curves, or height/length (cm, 45-120) for BB/PB-TB
  sd3n: number; // -3 SD
  sd2n: number; // -2 SD
  sd1n: number; // -1 SD
  sd0: number; // 0 SD (Median)
  sd1p: number; // +1 SD
  sd2p: number; // +2 SD
  sd3p: number; // +3 SD
}

// Reference WHO 2006 & Permenkes No. 2 Tahun 2020
// 1) Berat Badan menurut Usia (BB/U) — kg, 0-60 bulan
export const WHO_BBU_BOYS: WhoSdPoint[] = [
  { x: 0, sd3n: 2.1, sd2n: 2.5, sd1n: 2.9, sd0: 3.3, sd1p: 3.9, sd2p: 4.4, sd3p: 5.0 },
  { x: 1, sd3n: 2.9, sd2n: 3.4, sd1n: 3.9, sd0: 4.5, sd1p: 5.1, sd2p: 5.8, sd3p: 6.6 },
  { x: 2, sd3n: 3.8, sd2n: 4.3, sd1n: 4.9, sd0: 5.6, sd1p: 6.3, sd2p: 7.1, sd3p: 8.0 },
  { x: 3, sd3n: 4.4, sd2n: 5.0, sd1n: 5.7, sd0: 6.4, sd1p: 7.2, sd2p: 8.0, sd3p: 9.0 },
  { x: 4, sd3n: 4.9, sd2n: 5.6, sd1n: 6.2, sd0: 7.0, sd1p: 7.8, sd2p: 8.7, sd3p: 9.7 },
  { x: 5, sd3n: 5.3, sd2n: 6.0, sd1n: 6.7, sd0: 7.5, sd1p: 8.4, sd2p: 9.3, sd3p: 10.4 },
  { x: 6, sd3n: 5.7, sd2n: 6.4, sd1n: 7.1, sd0: 7.9, sd1p: 8.8, sd2p: 9.8, sd3p: 10.9 },
  { x: 9, sd3n: 6.4, sd2n: 7.1, sd1n: 8.0, sd0: 8.9, sd1p: 9.9, sd2p: 11.0, sd3p: 12.3 },
  { x: 12, sd3n: 6.9, sd2n: 7.7, sd1n: 8.6, sd0: 9.6, sd1p: 10.8, sd2p: 12.0, sd3p: 13.3 },
  { x: 15, sd3n: 7.4, sd2n: 8.3, sd1n: 9.2, sd0: 10.3, sd1p: 11.5, sd2p: 12.8, sd3p: 14.3 },
  { x: 18, sd3n: 7.8, sd2n: 8.8, sd1n: 9.8, sd0: 10.9, sd1p: 12.2, sd2p: 13.7, sd3p: 15.3 },
  { x: 21, sd3n: 8.2, sd2n: 9.2, sd1n: 10.3, sd0: 11.5, sd1p: 12.9, sd2p: 14.5, sd3p: 16.2 },
  { x: 24, sd3n: 8.6, sd2n: 9.7, sd1n: 10.8, sd0: 12.2, sd1p: 13.6, sd2p: 15.3, sd3p: 17.1 },
  { x: 30, sd3n: 9.4, sd2n: 10.5, sd1n: 11.8, sd0: 13.3, sd1p: 15.0, sd2p: 16.9, sd3p: 19.0 },
  { x: 36, sd3n: 10.0, sd2n: 11.3, sd1n: 12.7, sd0: 14.3, sd1p: 16.2, sd2p: 18.3, sd3p: 20.7 },
  { x: 42, sd3n: 10.6, sd2n: 12.0, sd1n: 13.6, sd0: 15.3, sd1p: 17.4, sd2p: 19.7, sd3p: 22.4 },
  { x: 48, sd3n: 11.2, sd2n: 12.7, sd1n: 14.4, sd0: 16.3, sd1p: 18.6, sd2p: 21.2, sd3p: 24.2 },
  { x: 54, sd3n: 11.8, sd2n: 13.4, sd1n: 15.2, sd0: 17.3, sd1p: 19.8, sd2p: 22.7, sd3p: 26.0 },
  { x: 60, sd3n: 12.4, sd2n: 14.1, sd1n: 16.0, sd0: 18.3, sd1p: 21.0, sd2p: 24.2, sd3p: 27.9 },
];

export const WHO_BBU_GIRLS: WhoSdPoint[] = [
  { x: 0, sd3n: 2.0, sd2n: 2.4, sd1n: 2.8, sd0: 3.2, sd1p: 3.7, sd2p: 4.2, sd3p: 4.8 },
  { x: 1, sd3n: 2.7, sd2n: 3.2, sd1n: 3.6, sd0: 4.2, sd1p: 4.8, sd2p: 5.5, sd3p: 6.2 },
  { x: 2, sd3n: 3.4, sd2n: 3.9, sd1n: 4.5, sd0: 5.1, sd1p: 5.8, sd2p: 6.6, sd3p: 7.5 },
  { x: 3, sd3n: 4.0, sd2n: 4.5, sd1n: 5.2, sd0: 5.8, sd1p: 6.6, sd2p: 7.5, sd3p: 8.5 },
  { x: 4, sd3n: 4.4, sd2n: 5.0, sd1n: 5.7, sd0: 6.4, sd1p: 7.3, sd2p: 8.2, sd3p: 9.3 },
  { x: 5, sd3n: 4.8, sd2n: 5.4, sd1n: 6.1, sd0: 6.9, sd1p: 7.8, sd2p: 8.8, sd3p: 10.0 },
  { x: 6, sd3n: 5.1, sd2n: 5.7, sd1n: 6.5, sd0: 7.3, sd1p: 8.2, sd2p: 9.3, sd3p: 10.6 },
  { x: 9, sd3n: 5.8, sd2n: 6.5, sd1n: 7.3, sd0: 8.2, sd1p: 9.3, sd2p: 10.5, sd3p: 12.0 },
  { x: 12, sd3n: 6.3, sd2n: 7.0, sd1n: 7.9, sd0: 8.9, sd1p: 10.1, sd2p: 11.5, sd3p: 13.1 },
  { x: 15, sd3n: 6.7, sd2n: 7.6, sd1n: 8.5, sd0: 9.6, sd1p: 10.9, sd2p: 12.4, sd3p: 14.1 },
  { x: 18, sd3n: 7.2, sd2n: 8.1, sd1n: 9.1, sd0: 10.2, sd1p: 11.6, sd2p: 13.2, sd3p: 15.1 },
  { x: 21, sd3n: 7.6, sd2n: 8.6, sd1n: 9.6, sd0: 10.9, sd1p: 12.3, sd2p: 14.0, sd3p: 16.0 },
  { x: 24, sd3n: 8.1, sd2n: 9.0, sd1n: 10.2, sd0: 11.5, sd1p: 13.0, sd2p: 14.8, sd3p: 17.0 },
  { x: 30, sd3n: 8.8, sd2n: 10.0, sd1n: 11.2, sd0: 12.7, sd1p: 14.4, sd2p: 16.5, sd3p: 18.9 },
  { x: 36, sd3n: 9.6, sd2n: 10.8, sd1n: 12.2, sd0: 13.9, sd1p: 15.8, sd2p: 18.1, sd3p: 20.9 },
  { x: 42, sd3n: 10.2, sd2n: 11.6, sd1n: 13.1, sd0: 15.0, sd1p: 17.2, sd2p: 19.8, sd3p: 22.9 },
  { x: 48, sd3n: 10.9, sd2n: 12.3, sd1n: 14.0, sd0: 16.1, sd1p: 18.5, sd2p: 21.5, sd3p: 25.0 },
  { x: 54, sd3n: 11.5, sd2n: 13.0, sd1n: 14.9, sd0: 17.2, sd1p: 19.9, sd2p: 23.2, sd3p: 27.2 },
  { x: 60, sd3n: 12.1, sd2n: 13.7, sd1n: 15.8, sd0: 18.2, sd1p: 21.2, sd2p: 24.9, sd3p: 29.5 },
];

// 2) Panjang / Tinggi Badan menurut Usia (PB/U atau TB/U) — cm, 0-60 bulan
export const WHO_TBU_BOYS: WhoSdPoint[] = [
  { x: 0, sd3n: 44.2, sd2n: 46.1, sd1n: 48.0, sd0: 49.9, sd1p: 51.8, sd2p: 53.7, sd3p: 55.6 },
  { x: 1, sd3n: 48.9, sd2n: 50.8, sd1n: 52.8, sd0: 54.7, sd1p: 56.7, sd2p: 58.6, sd3p: 60.6 },
  { x: 2, sd3n: 52.4, sd2n: 54.4, sd1n: 56.4, sd0: 58.4, sd1p: 60.4, sd2p: 62.4, sd3p: 64.4 },
  { x: 3, sd3n: 55.3, sd2n: 57.3, sd1n: 59.4, sd0: 61.4, sd1p: 63.5, sd2p: 65.5, sd3p: 67.6 },
  { x: 4, sd3n: 57.6, sd2n: 59.7, sd1n: 61.8, sd0: 63.9, sd1p: 66.0, sd2p: 68.0, sd3p: 70.1 },
  { x: 5, sd3n: 59.6, sd2n: 61.7, sd1n: 63.8, sd0: 65.9, sd1p: 68.0, sd2p: 70.1, sd3p: 72.2 },
  { x: 6, sd3n: 61.2, sd2n: 63.3, sd1n: 65.5, sd0: 67.6, sd1p: 69.8, sd2p: 71.9, sd3p: 74.0 },
  { x: 9, sd3n: 65.2, sd2n: 67.5, sd1n: 69.7, sd0: 72.0, sd1p: 74.2, sd2p: 76.5, sd3p: 78.7 },
  { x: 12, sd3n: 68.6, sd2n: 71.0, sd1n: 73.4, sd0: 75.7, sd1p: 78.1, sd2p: 80.5, sd3p: 82.9 },
  { x: 15, sd3n: 71.6, sd2n: 74.1, sd1n: 76.6, sd0: 79.1, sd1p: 81.7, sd2p: 84.2, sd3p: 86.7 },
  { x: 18, sd3n: 74.2, sd2n: 76.9, sd1n: 79.6, sd0: 82.3, sd1p: 85.0, sd2p: 87.7, sd3p: 90.4 },
  { x: 21, sd3n: 76.5, sd2n: 79.4, sd1n: 82.3, sd0: 85.1, sd1p: 88.0, sd2p: 90.9, sd3p: 93.8 },
  { x: 24, sd3n: 78.7, sd2n: 81.7, sd1n: 84.8, sd0: 87.8, sd1p: 90.9, sd2p: 93.9, sd3p: 97.0 },
  { x: 30, sd3n: 81.9, sd2n: 85.2, sd1n: 88.5, sd0: 91.9, sd1p: 95.3, sd2p: 98.7, sd3p: 102.0 },
  { x: 36, sd3n: 85.0, sd2n: 88.7, sd1n: 92.4, sd0: 96.1, sd1p: 99.8, sd2p: 103.5, sd3p: 107.2 },
  { x: 42, sd3n: 87.8, sd2n: 91.9, sd1n: 95.9, sd0: 99.9, sd1p: 103.9, sd2p: 107.9, sd3p: 111.9 },
  { x: 48, sd3n: 90.7, sd2n: 94.9, sd1n: 99.1, sd0: 103.3, sd1p: 107.5, sd2p: 111.7, sd3p: 115.9 },
  { x: 54, sd3n: 93.4, sd2n: 97.8, sd1n: 102.3, sd0: 106.7, sd1p: 111.1, sd2p: 115.5, sd3p: 119.9 },
  { x: 60, sd3n: 96.1, sd2n: 100.7, sd1n: 105.3, sd0: 110.0, sd1p: 114.6, sd2p: 119.2, sd3p: 123.9 },
];

export const WHO_TBU_GIRLS: WhoSdPoint[] = [
  { x: 0, sd3n: 43.6, sd2n: 45.4, sd1n: 47.3, sd0: 49.1, sd1p: 51.0, sd2p: 52.9, sd3p: 54.7 },
  { x: 1, sd3n: 47.8, sd2n: 49.8, sd1n: 51.7, sd0: 53.7, sd1p: 55.6, sd2p: 57.6, sd3p: 59.5 },
  { x: 2, sd3n: 51.0, sd2n: 53.0, sd1n: 55.0, sd0: 57.1, sd1p: 59.1, sd2p: 61.1, sd3p: 63.2 },
  { x: 3, sd3n: 53.5, sd2n: 55.6, sd1n: 57.7, sd0: 59.8, sd1p: 61.9, sd2p: 64.0, sd3p: 66.1 },
  { x: 4, sd3n: 55.6, sd2n: 57.8, sd1n: 59.9, sd0: 62.1, sd1p: 64.3, sd2p: 66.4, sd3p: 68.6 },
  { x: 5, sd3n: 57.4, sd2n: 59.6, sd1n: 61.8, sd0: 64.0, sd1p: 66.2, sd2p: 68.5, sd3p: 70.7 },
  { x: 6, sd3n: 58.9, sd2n: 61.2, sd1n: 63.5, sd0: 65.7, sd1p: 68.0, sd2p: 70.3, sd3p: 72.5 },
  { x: 9, sd3n: 62.9, sd2n: 65.3, sd1n: 67.7, sd0: 70.1, sd1p: 72.6, sd2p: 75.0, sd3p: 77.4 },
  { x: 12, sd3n: 66.3, sd2n: 68.9, sd1n: 71.4, sd0: 74.0, sd1p: 76.6, sd2p: 79.2, sd3p: 81.7 },
  { x: 15, sd3n: 69.3, sd2n: 72.0, sd1n: 74.8, sd0: 77.5, sd1p: 80.2, sd2p: 83.0, sd3p: 85.7 },
  { x: 18, sd3n: 72.0, sd2n: 74.9, sd1n: 77.8, sd0: 80.7, sd1p: 83.6, sd2p: 86.5, sd3p: 89.4 },
  { x: 21, sd3n: 74.5, sd2n: 77.5, sd1n: 80.6, sd0: 83.7, sd1p: 86.7, sd2p: 89.8, sd3p: 92.9 },
  { x: 24, sd3n: 76.0, sd2n: 79.3, sd1n: 82.5, sd0: 85.7, sd1p: 88.9, sd2p: 92.2, sd3p: 95.4 },
  { x: 30, sd3n: 80.0, sd2n: 83.6, sd1n: 87.1, sd0: 90.7, sd1p: 94.2, sd2p: 97.7, sd3p: 101.3 },
  { x: 36, sd3n: 83.6, sd2n: 87.4, sd1n: 91.2, sd0: 95.1, sd1p: 98.9, sd2p: 102.7, sd3p: 106.5 },
  { x: 42, sd3n: 86.8, sd2n: 90.9, sd1n: 95.0, sd0: 99.0, sd1p: 103.1, sd2p: 107.2, sd3p: 111.2 },
  { x: 48, sd3n: 89.8, sd2n: 94.1, sd1n: 98.4, sd0: 102.7, sd1p: 107.0, sd2p: 111.3, sd3p: 115.7 },
  { x: 54, sd3n: 92.6, sd2n: 97.1, sd1n: 101.6, sd0: 106.2, sd1p: 110.7, sd2p: 115.2, sd3p: 119.8 },
  { x: 60, sd3n: 95.2, sd2n: 99.9, sd1n: 104.7, sd0: 109.4, sd1p: 114.2, sd2p: 118.9, sd3p: 123.7 },
];

// 3) Berat Badan menurut Panjang/Tinggi Badan (BB/PB atau BB/TB) — kg vs cm (45-120 cm)
export const WHO_BBTB_BOYS: WhoSdPoint[] = [
  { x: 45, sd3n: 1.9, sd2n: 2.0, sd1n: 2.2, sd0: 2.4, sd1p: 2.7, sd2p: 3.0, sd3p: 3.3 },
  { x: 50, sd3n: 2.6, sd2n: 2.8, sd1n: 3.0, sd0: 3.3, sd1p: 3.6, sd2p: 4.0, sd3p: 4.4 },
  { x: 55, sd3n: 3.6, sd2n: 3.8, sd1n: 4.2, sd0: 4.5, sd1p: 5.0, sd2p: 5.4, sd3p: 6.0 },
  { x: 60, sd3n: 4.7, sd2n: 5.1, sd1n: 5.5, sd0: 5.9, sd1p: 6.4, sd2p: 7.0, sd3p: 7.6 },
  { x: 65, sd3n: 5.7, sd2n: 6.2, sd1n: 6.6, sd0: 7.2, sd1p: 7.8, sd2p: 8.5, sd3p: 9.2 },
  { x: 67, sd3n: 6.1, sd2n: 6.6, sd1n: 7.1, sd0: 7.7, sd1p: 8.4, sd2p: 9.1, sd3p: 9.9 },
  { x: 70, sd3n: 6.6, sd2n: 7.2, sd1n: 7.8, sd0: 8.4, sd1p: 9.1, sd2p: 9.9, sd3p: 10.7 },
  { x: 75, sd3n: 7.5, sd2n: 8.1, sd1n: 8.7, sd0: 9.5, sd1p: 10.3, sd2p: 11.2, sd3p: 12.1 },
  { x: 80, sd3n: 8.3, sd2n: 9.0, sd1n: 9.7, sd0: 10.5, sd1p: 11.4, sd2p: 12.3, sd3p: 13.4 },
  { x: 85, sd3n: 9.2, sd2n: 10.0, sd1n: 10.8, sd0: 11.7, sd1p: 12.7, sd2p: 13.7, sd3p: 14.9 },
  { x: 90, sd3n: 10.2, sd2n: 11.0, sd1n: 11.9, sd0: 12.9, sd1p: 14.0, sd2p: 15.2, sd3p: 16.5 },
  { x: 95, sd3n: 11.1, sd2n: 12.0, sd1n: 13.0, sd0: 14.1, sd1p: 15.3, sd2p: 16.6, sd3p: 18.1 },
  { x: 100, sd3n: 12.1, sd2n: 13.1, sd1n: 14.2, sd0: 15.4, sd1p: 16.7, sd2p: 18.2, sd3p: 19.9 },
  { x: 105, sd3n: 13.2, sd2n: 14.3, sd1n: 15.5, sd0: 16.8, sd1p: 18.3, sd2p: 20.0, sd3p: 21.8 },
  { x: 110, sd3n: 14.4, sd2n: 15.6, sd1n: 17.0, sd0: 18.5, sd1p: 20.2, sd2p: 22.1, sd3p: 24.2 },
  { x: 115, sd3n: 15.7, sd2n: 17.1, sd1n: 18.6, sd0: 20.4, sd1p: 22.3, sd2p: 24.5, sd3p: 27.0 },
  { x: 120, sd3n: 17.1, sd2n: 18.6, sd1n: 20.4, sd0: 22.4, sd1p: 24.6, sd2p: 27.2, sd3p: 30.1 },
];

export const WHO_BBTB_GIRLS: WhoSdPoint[] = [
  { x: 45, sd3n: 1.9, sd2n: 2.1, sd1n: 2.3, sd0: 2.5, sd1p: 2.7, sd2p: 3.0, sd3p: 3.3 },
  { x: 50, sd3n: 2.6, sd2n: 2.8, sd1n: 3.1, sd0: 3.4, sd1p: 3.7, sd2p: 4.0, sd3p: 4.5 },
  { x: 55, sd3n: 3.5, sd2n: 3.8, sd1n: 4.1, sd0: 4.5, sd1p: 4.9, sd2p: 5.5, sd3p: 6.1 },
  { x: 60, sd3n: 4.5, sd2n: 4.9, sd1n: 5.3, sd0: 5.8, sd1p: 6.3, sd2p: 6.9, sd3p: 7.6 },
  { x: 65, sd3n: 5.5, sd2n: 6.0, sd1n: 6.5, sd0: 7.1, sd1p: 7.7, sd2p: 8.4, sd3p: 9.2 },
  { x: 67, sd3n: 5.9, sd2n: 6.4, sd1n: 6.9, sd0: 7.5, sd1p: 8.2, sd2p: 9.0, sd3p: 9.8 },
  { x: 70, sd3n: 6.4, sd2n: 7.0, sd1n: 7.6, sd0: 8.2, sd1p: 9.0, sd2p: 9.8, sd3p: 10.7 },
  { x: 75, sd3n: 7.2, sd2n: 7.8, sd1n: 8.5, sd0: 9.2, sd1p: 10.0, sd2p: 10.9, sd3p: 11.9 },
  { x: 80, sd3n: 8.0, sd2n: 8.7, sd1n: 9.4, sd0: 10.2, sd1p: 11.1, sd2p: 12.1, sd3p: 13.3 },
  { x: 85, sd3n: 8.9, sd2n: 9.6, sd1n: 10.4, sd0: 11.4, sd1p: 12.4, sd2p: 13.5, sd3p: 14.8 },
  { x: 90, sd3n: 9.8, sd2n: 10.6, sd1n: 11.5, sd0: 12.6, sd1p: 13.7, sd2p: 15.0, sd3p: 16.4 },
  { x: 95, sd3n: 10.8, sd2n: 11.7, sd1n: 12.7, sd0: 13.9, sd1p: 15.2, sd2p: 16.6, sd3p: 18.2 },
  { x: 100, sd3n: 11.7, sd2n: 12.7, sd1n: 13.9, sd0: 15.2, sd1p: 16.6, sd2p: 18.2, sd3p: 20.1 },
  { x: 105, sd3n: 12.8, sd2n: 14.0, sd1n: 15.3, sd0: 16.7, sd1p: 18.3, sd2p: 20.2, sd3p: 22.3 },
  { x: 110, sd3n: 14.0, sd2n: 15.3, sd1n: 16.8, sd0: 18.5, sd1p: 20.3, sd2p: 22.5, sd3p: 25.0 },
  { x: 115, sd3n: 15.3, sd2n: 16.8, sd1n: 18.5, sd0: 20.4, sd1p: 22.5, sd2p: 25.1, sd3p: 28.0 },
  { x: 120, sd3n: 16.8, sd2n: 18.4, sd1n: 20.3, sd0: 22.5, sd1p: 25.0, sd2p: 27.9, sd3p: 31.3 },
];

// 4) Lingkar Kepala menurut Usia (LK/U) — cm, 0-60 bulan
export const WHO_LKU_BOYS: WhoSdPoint[] = [
  { x: 0, sd3n: 30.7, sd2n: 31.9, sd1n: 33.2, sd0: 34.5, sd1p: 35.7, sd2p: 37.0, sd3p: 38.3 },
  { x: 3, sd3n: 36.8, sd2n: 38.1, sd1n: 39.3, sd0: 40.5, sd1p: 41.7, sd2p: 42.9, sd3p: 44.1 },
  { x: 6, sd3n: 39.7, sd2n: 40.9, sd1n: 42.1, sd0: 43.3, sd1p: 44.6, sd2p: 45.8, sd3p: 47.0 },
  { x: 9, sd3n: 41.3, sd2n: 42.6, sd1n: 43.8, sd0: 45.0, sd1p: 46.3, sd2p: 47.5, sd3p: 48.8 },
  { x: 12, sd3n: 42.2, sd2n: 43.5, sd1n: 44.8, sd0: 46.1, sd1p: 47.4, sd2p: 48.6, sd3p: 49.9 },
  { x: 18, sd3n: 43.4, sd2n: 44.7, sd1n: 46.1, sd0: 47.4, sd1p: 48.7, sd2p: 50.0, sd3p: 51.3 },
  { x: 24, sd3n: 44.2, sd2n: 45.5, sd1n: 46.9, sd0: 48.3, sd1p: 49.6, sd2p: 51.0, sd3p: 52.3 },
  { x: 36, sd3n: 45.2, sd2n: 46.6, sd1n: 48.0, sd0: 49.5, sd1p: 50.9, sd2p: 52.3, sd3p: 53.7 },
  { x: 48, sd3n: 45.9, sd2n: 47.3, sd1n: 48.8, sd0: 50.2, sd1p: 51.7, sd2p: 53.1, sd3p: 54.6 },
  { x: 60, sd3n: 46.3, sd2n: 47.8, sd1n: 49.3, sd0: 50.7, sd1p: 52.2, sd2p: 53.7, sd3p: 55.2 },
];

export const WHO_LKU_GIRLS: WhoSdPoint[] = [
  { x: 0, sd3n: 30.3, sd2n: 31.5, sd1n: 32.7, sd0: 33.9, sd1p: 35.1, sd2p: 36.2, sd3p: 37.4 },
  { x: 3, sd3n: 35.6, sd2n: 36.9, sd1n: 38.2, sd0: 39.5, sd1p: 40.8, sd2p: 42.1, sd3p: 43.4 },
  { x: 6, sd3n: 38.3, sd2n: 39.6, sd1n: 40.9, sd0: 42.2, sd1p: 43.5, sd2p: 44.8, sd3p: 46.1 },
  { x: 9, sd3n: 39.9, sd2n: 41.2, sd1n: 42.5, sd0: 43.8, sd1p: 45.1, sd2p: 46.4, sd3p: 47.7 },
  { x: 12, sd3n: 40.9, sd2n: 42.2, sd1n: 43.5, sd0: 44.9, sd1p: 46.2, sd2p: 47.5, sd3p: 48.8 },
  { x: 18, sd3n: 42.2, sd2n: 43.6, sd1n: 44.9, sd0: 46.2, sd1p: 47.6, sd2p: 48.9, sd3p: 50.3 },
  { x: 24, sd3n: 43.1, sd2n: 44.5, sd1n: 45.8, sd0: 47.2, sd1p: 48.6, sd2p: 49.9, sd3p: 51.3 },
  { x: 36, sd3n: 44.3, sd2n: 45.7, sd1n: 47.1, sd0: 48.5, sd1p: 50.0, sd2p: 51.4, sd3p: 52.8 },
  { x: 48, sd3n: 45.0, sd2n: 46.5, sd1n: 47.9, sd0: 49.3, sd1p: 50.8, sd2p: 52.2, sd3p: 53.7 },
  { x: 60, sd3n: 45.5, sd2n: 47.0, sd1n: 48.4, sd0: 49.9, sd1p: 51.4, sd2p: 52.8, sd3p: 54.3 },
];

// 5) Indeks Massa Tubuh menurut Usia (IMT/U) — kg/m², 0-60 bulan
export const WHO_IMTU_BOYS: WhoSdPoint[] = [
  { x: 0, sd3n: 10.2, sd2n: 11.1, sd1n: 12.2, sd0: 13.4, sd1p: 14.8, sd2p: 16.3, sd3p: 18.1 },
  { x: 3, sd3n: 13.1, sd2n: 14.3, sd1n: 15.5, sd0: 16.9, sd1p: 18.4, sd2p: 20.0, sd3p: 21.8 },
  { x: 6, sd3n: 13.6, sd2n: 14.7, sd1n: 16.0, sd0: 17.3, sd1p: 18.8, sd2p: 20.5, sd3p: 22.3 },
  { x: 9, sd3n: 13.5, sd2n: 14.7, sd1n: 15.9, sd0: 17.2, sd1p: 18.7, sd2p: 20.3, sd3p: 22.1 },
  { x: 12, sd3n: 13.4, sd2n: 14.4, sd1n: 15.6, sd0: 16.8, sd1p: 18.2, sd2p: 19.8, sd3p: 21.6 },
  { x: 18, sd3n: 12.9, sd2n: 13.9, sd1n: 15.0, sd0: 16.2, sd1p: 17.5, sd2p: 19.0, sd3p: 20.6 },
  { x: 24, sd3n: 12.9, sd2n: 13.8, sd1n: 14.8, sd0: 16.0, sd1p: 17.3, sd2p: 18.9, sd3p: 20.6 },
  { x: 36, sd3n: 12.4, sd2n: 13.4, sd1n: 14.4, sd0: 15.6, sd1p: 16.9, sd2p: 18.4, sd3p: 20.0 },
  { x: 48, sd3n: 12.1, sd2n: 13.1, sd1n: 14.1, sd0: 15.3, sd1p: 16.7, sd2p: 18.2, sd3p: 19.9 },
  { x: 60, sd3n: 12.0, sd2n: 12.9, sd1n: 14.0, sd0: 15.2, sd1p: 16.6, sd2p: 18.3, sd3p: 20.3 },
];

export const WHO_IMTU_GIRLS: WhoSdPoint[] = [
  { x: 0, sd3n: 10.1, sd2n: 11.1, sd1n: 12.2, sd0: 13.3, sd1p: 14.6, sd2p: 16.1, sd3p: 17.7 },
  { x: 3, sd3n: 12.4, sd2n: 13.6, sd1n: 14.9, sd0: 16.4, sd1p: 17.9, sd2p: 19.7, sd3p: 21.7 },
  { x: 6, sd3n: 12.7, sd2n: 13.9, sd1n: 15.3, sd0: 16.9, sd1p: 18.6, sd2p: 20.5, sd3p: 22.7 },
  { x: 9, sd3n: 12.8, sd2n: 14.0, sd1n: 15.3, sd0: 16.8, sd1p: 18.5, sd2p: 20.4, sd3p: 22.6 },
  { x: 12, sd3n: 12.7, sd2n: 13.9, sd1n: 15.1, sd0: 16.4, sd1p: 18.0, sd2p: 19.8, sd3p: 21.9 },
  { x: 18, sd3n: 12.5, sd2n: 13.5, sd1n: 14.7, sd0: 15.9, sd1p: 17.3, sd2p: 18.9, sd3p: 20.8 },
  { x: 24, sd3n: 12.4, sd2n: 13.5, sd1n: 14.6, sd0: 15.7, sd1p: 17.1, sd2p: 18.7, sd3p: 20.6 },
  { x: 36, sd3n: 12.1, sd2n: 13.1, sd1n: 14.2, sd0: 15.4, sd1p: 16.8, sd2p: 18.4, sd3p: 20.3 },
  { x: 48, sd3n: 11.8, sd2n: 12.8, sd1n: 14.0, sd0: 15.3, sd1p: 16.8, sd2p: 18.5, sd3p: 20.6 },
  { x: 60, sd3n: 11.6, sd2n: 12.7, sd1n: 13.9, sd0: 15.2, sd1p: 16.9, sd2p: 18.8, sd3p: 21.1 },
];

export const WHO_METRIC_META: Record<
  WhoMetricId,
  {
    tabLabel: string;
    title: string;
    yUnit: string;
    xAxisLabel: string;
    minVal: number;
    maxVal: number;
    yStep: number;
    isAgeBased: boolean;
  }
> = {
  bb_u: {
    tabLabel: 'BB / Usia (KMS)',
    title: 'Berat Badan menurut Usia (BB/U & KMS)',
    yUnit: 'kg',
    xAxisLabel: 'Umur (Bulan Penuh)',
    minVal: 0,
    maxVal: 28,
    yStep: 2,
    isAgeBased: true,
  },
  tb_u: {
    tabLabel: 'PB atau TB / Usia',
    title: 'Panjang/Tinggi Badan menurut Usia (PB/TB-U)',
    yUnit: 'cm',
    xAxisLabel: 'Umur (Bulan Penuh)',
    minVal: 40,
    maxVal: 128,
    yStep: 10,
    isAgeBased: true,
  },
  bb_tb: {
    tabLabel: 'BB / PB atau TB',
    title: 'Berat Badan menurut Panjang/Tinggi (BB/PB atau BB/TB)',
    yUnit: 'kg',
    xAxisLabel: 'Panjang / Tinggi Badan (cm)',
    minVal: 0,
    maxVal: 32,
    yStep: 4,
    isAgeBased: false,
  },
  lk_u: {
    tabLabel: 'Lingkar Kepala / Usia',
    title: 'Lingkar Kepala menurut Usia (LK/U)',
    yUnit: 'cm',
    xAxisLabel: 'Umur (Bulan Penuh)',
    minVal: 28,
    maxVal: 58,
    yStep: 4,
    isAgeBased: true,
  },
  imt_u: {
    tabLabel: 'IMT / Usia',
    title: 'Indeks Massa Tubuh menurut Usia (IMT/U)',
    yUnit: 'kg/m²',
    xAxisLabel: 'Umur (Bulan Penuh)',
    minVal: 9,
    maxVal: 24,
    yStep: 2,
    isAgeBased: true,
  },
};

export function getWhoSdCurve(metric: WhoMetricId, gender: 'L' | 'P'): WhoSdPoint[] {
  if (metric === 'bb_u') return gender === 'L' ? WHO_BBU_BOYS : WHO_BBU_GIRLS;
  if (metric === 'tb_u') return gender === 'L' ? WHO_TBU_BOYS : WHO_TBU_GIRLS;
  if (metric === 'bb_tb') return gender === 'L' ? WHO_BBTB_BOYS : WHO_BBTB_GIRLS;
  if (metric === 'lk_u') return gender === 'L' ? WHO_LKU_BOYS : WHO_LKU_GIRLS;
  return gender === 'L' ? WHO_IMTU_BOYS : WHO_IMTU_GIRLS;
}

export function interpolateSdPoint(points: WhoSdPoint[], x: number): WhoSdPoint {
  const minX = points[0].x;
  const maxX = points[points.length - 1].x;
  const clamped = Math.max(minX, Math.min(maxX, x));

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (clamped >= a.x && clamped <= b.x) {
      const t = (clamped - a.x) / (b.x - a.x || 1);
      const lerp = (v1: number, v2: number) => +(v1 + (v2 - v1) * t).toFixed(2);
      return {
        x: clamped,
        sd3n: lerp(a.sd3n, b.sd3n),
        sd2n: lerp(a.sd2n, b.sd2n),
        sd1n: lerp(a.sd1n, b.sd1n),
        sd0: lerp(a.sd0, b.sd0),
        sd1p: lerp(a.sd1p, b.sd1p),
        sd2p: lerp(a.sd2p, b.sd2p),
        sd3p: lerp(a.sd3p, b.sd3p),
      };
    }
  }
  return points[points.length - 1];
}

export function computeZScore(ref: WhoSdPoint, value: number): number {
  const anchors = [
    { z: -3, v: ref.sd3n },
    { z: -2, v: ref.sd2n },
    { z: -1, v: ref.sd1n },
    { z: 0, v: ref.sd0 },
    { z: 1, v: ref.sd1p },
    { z: 2, v: ref.sd2p },
    { z: 3, v: ref.sd3p },
  ];

  if (value <= anchors[0].v) {
    const step = anchors[1].v - anchors[0].v || 1;
    return Number(Math.max(-5, -3 + (value - anchors[0].v) / step).toFixed(2));
  }
  if (value >= anchors[6].v) {
    const step = anchors[6].v - anchors[5].v || 1;
    return Number(Math.min(5, 3 + (value - anchors[6].v) / step).toFixed(2));
  }

  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    if (value >= a.v && value <= b.v) {
      const t = (value - a.v) / (b.v - a.v || 1);
      return Number((a.z + t).toFixed(2));
    }
  }
  return 0;
}

export function getKbmMinGrams(ageMonths: number): number {
  if (ageMonths <= 1) return 800;
  if (ageMonths === 2) return 900;
  if (ageMonths === 3) return 800;
  if (ageMonths === 4) return 600;
  if (ageMonths === 5) return 500;
  if (ageMonths === 6) return 400;
  if (ageMonths <= 11) return 300;
  return 200;
}

export type EvalTone = 'good' | 'warn' | 'alert';

export interface PermenkesEvaluation {
  bbu: { z: number; label: string; tone: EvalTone };
  tbu: { z: number; label: string; tone: EvalTone };
  bbtb: { z: number; label: string; tone: EvalTone };
  lku: { z: number; label: string; tone: EvalTone } | null;
  imtu: { z: number; label: string; tone: EvalTone; bmi: number };
  lila: { label: string; tone: EvalTone } | null;
  kbmMinGrams: number;
}

export function evaluatePermenkes(
  gender: 'L' | 'P',
  ageMonths: number,
  weightKg: number,
  heightCm: number,
  headCm?: number,
  lilaCm?: number
): PermenkesEvaluation {
  const bbuRef = interpolateSdPoint(getWhoSdCurve('bb_u', gender), ageMonths);
  const bbuZ = computeZScore(bbuRef, weightKg);
  const bbu =
    bbuZ < -3
      ? { z: bbuZ, label: 'Berat Badan Sangat Kurang', tone: 'alert' as const }
      : bbuZ < -2
        ? { z: bbuZ, label: 'Berat Badan Kurang', tone: 'warn' as const }
        : bbuZ <= 1
          ? { z: bbuZ, label: 'Berat Badan Normal', tone: 'good' as const }
          : { z: bbuZ, label: 'Risiko Berat Badan Lebih', tone: 'warn' as const };

  const tbuRef = interpolateSdPoint(getWhoSdCurve('tb_u', gender), ageMonths);
  const tbuZ = computeZScore(tbuRef, heightCm);
  const tbu =
    tbuZ < -3
      ? { z: tbuZ, label: 'Sangat Pendek (Severely Stunted)', tone: 'alert' as const }
      : tbuZ < -2
        ? { z: tbuZ, label: 'Pendek (Stunted)', tone: 'warn' as const }
        : tbuZ <= 3
          ? { z: tbuZ, label: 'Tinggi Badan Normal', tone: 'good' as const }
          : { z: tbuZ, label: 'Tinggi', tone: 'good' as const };

  const bbtbRef = interpolateSdPoint(getWhoSdCurve('bb_tb', gender), heightCm);
  const bbtbZ = computeZScore(bbtbRef, weightKg);
  const bbtb =
    bbtbZ < -3
      ? { z: bbtbZ, label: 'Gizi Buruk (Severely Wasted)', tone: 'alert' as const }
      : bbtbZ < -2
        ? { z: bbtbZ, label: 'Gizi Kurang (Wasted)', tone: 'warn' as const }
        : bbtbZ <= 1
          ? { z: bbtbZ, label: 'Gizi Baik', tone: 'good' as const }
          : bbtbZ <= 2
            ? { z: bbtbZ, label: 'Berisiko Gizi Lebih', tone: 'warn' as const }
            : bbtbZ <= 3
              ? { z: bbtbZ, label: 'Gizi Lebih', tone: 'warn' as const }
              : { z: bbtbZ, label: 'Obesitas', tone: 'alert' as const };

  let lku: PermenkesEvaluation['lku'] = null;
  if (headCm !== undefined && headCm >= 20 && headCm <= 70) {
    const lkuRef = interpolateSdPoint(getWhoSdCurve('lk_u', gender), ageMonths);
    const lkuZ = computeZScore(lkuRef, headCm);
    lku =
      lkuZ < -2
        ? { z: lkuZ, label: 'Mikrosefali (Perlu Evaluasi)', tone: 'alert' }
        : lkuZ <= 2
          ? { z: lkuZ, label: 'Normal', tone: 'good' }
          : { z: lkuZ, label: 'Makrosefali (Perlu Evaluasi)', tone: 'warn' };
  }

  const heightM = Math.max(0.3, heightCm / 100);
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(2));
  const imtuRef = interpolateSdPoint(getWhoSdCurve('imt_u', gender), ageMonths);
  const imtuZ = computeZScore(imtuRef, bmi);
  const imtu =
    imtuZ < -3
      ? { z: imtuZ, bmi, label: 'Gizi Buruk', tone: 'alert' as const }
      : imtuZ < -2
        ? { z: imtuZ, bmi, label: 'Gizi Kurang', tone: 'warn' as const }
        : imtuZ <= 1
          ? { z: imtuZ, bmi, label: 'Gizi Baik', tone: 'good' as const }
          : imtuZ <= 2
            ? { z: imtuZ, bmi, label: 'Berisiko Gizi Lebih', tone: 'warn' as const }
            : imtuZ <= 3
              ? { z: imtuZ, bmi, label: 'Gizi Lebih', tone: 'warn' as const }
              : { z: imtuZ, bmi, label: 'Obesitas', tone: 'alert' as const };

  let lila: PermenkesEvaluation['lila'] = null;
  if (lilaCm !== undefined && lilaCm > 0) {
    lila =
      lilaCm < 11.5
        ? { label: 'Gizi Buruk', tone: 'alert' }
        : lilaCm < 12.5
          ? { label: 'Gizi Kurang', tone: 'warn' }
          : { label: 'Gizi Baik', tone: 'good' };
  }

  return {
    bbu,
    tbu,
    bbtb,
    lku,
    imtu,
    lila,
    kbmMinGrams: getKbmMinGrams(ageMonths),
  };
}

// constants/theme.js
// Design tokens: satu sumber nilai warna, tipografi, spacing,
// radius, dan bayangan untuk seluruh komponen aplikasi.
 
// 1. Warna
export const COLORS = {
  primary: '#2F6FED',
  primaryLight: '#EAF1FE',
  dark: '#12203D',
  text: '#3D4759',
  muted: '#6B7690',
  background: '#F7F8FA',
  card: '#FFFFFF',
  white: '#FFFFFF',
  border: '#E2E6ED',
  danger: '#D64545',
  dangerLight: '#FDECEC',
  success: '#18794E',
  successLight: '#E6F6EC',
  warning: '#9A5B00',
  warningLight: '#FFF4E0',
};
 
// 2. Tipografi (skala ukuran huruf)
export const TYPOGRAPHY = {
  title: { fontSize: 24, lineHeight: 32, fontWeight: 'bold' },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: 'bold' },
  body: { fontSize: 16, lineHeight: 24 },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  caption: { fontSize: 12, lineHeight: 16 },
};
 
// 3. Spacing (kelipatan 4)
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};
 
// 4. Radius sudut
export const RADIUS = {
  sm: 6,
  md: 10,
  lg: 12,
  pill: 999,
};
 
// 5. Bayangan
export const SHADOWS = {
  card: { boxShadow: '0px 2px 8px rgba(18, 32, 61, 0.08)' },
};
 
// Token lama (Pertemuan 3-4) tetap ada agar komponen lama tidak
// rusak. Nilainya kini diambil dari token baru.
export const SIZES = {
  iconSm: 16,
  iconMd: 20,
  iconLg: 28,
  radius: RADIUS.lg,
  padding: SPACING.lg,
};
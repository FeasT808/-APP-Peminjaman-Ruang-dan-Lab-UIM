// constants/theme.js
// Design tokens: satu sumber nilai warna, tipografi, spacing,
// radius, dan bayangan untuk seluruh komponen aplikasi.

// 1. Warna
// Baru (Pertemuan 9): dua palet, terang dan gelap. Nama token sama,
// hanya nilainya yang berbeda, sehingga komponen cukup memakai
// colors.primary, colors.card, dan seterusnya dari ThemeContext.
export const LIGHT_COLORS = {
  primary: '#001166',
  brand: '#001166',
  primaryAccent: '#001166',
  primaryLight: '#D9DEEC',
  secondary: '#243A78',
  softBlue: '#D9DEEC',
  dark: '#17213F',
  text: '#17213F',
  muted: '#687087',
  disabled: '#A0A5B2',
  background: '#F0F0E7',
  card: '#FFFFFF',
  white: '#FFFFFF',
  border: '#E3E5DB',
  danger: '#B84C4C',
  dangerLight: '#F4E4E4',
  success: '#3F795B',
  successLight: '#E5EFE8',
  warning: '#D69A36',
  warningLight: '#F7EBDD',
  info: '#426C9B',
  infoLight: '#E4EBF3',
  onPrimary: '#FFFFFF',
};
 
export const DARK_COLORS = {
  primary: '#7187E8',
  brand: '#001166',
  primaryAccent: '#7187E8',
  primaryLight: '#25304D',
  secondary: '#243A78',
  softBlue: '#25304D',
  dark: '#F0F0E7',
  text: '#F0F0E7',
  muted: '#AAB5D0',
  disabled: '#66718C',
  background: '#080D24',
  card: '#111B3A',
  white: '#FFFFFF',
  border: '#25304D',
  danger: '#F08080',
  dangerLight: '#432A3A',
  success: '#70C99A',
  successLight: '#1E3A35',
  warning: '#F2BD62',
  warningLight: '#46391F',
  info: '#83B6EB',
  infoLight: '#243650',
  onPrimary: '#080D24',
};
 
// Token lama tetap ada agar file yang belum diubah tidak rusak.
// Nilainya sama dengan palet terang.
export const COLORS = LIGHT_COLORS;
 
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
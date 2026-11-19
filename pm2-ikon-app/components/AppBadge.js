// components/AppBadge.js
// Presentational component: label kecil berbentuk kapsul untuk
// menandai status, kategori, atau jumlah.
 
import { StyleSheet, Text, View } from 'react-native';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
 
// Pasangan warna latar (bg) dan warna teks (text) setiap variant
const VARIANTS = {
  neutral: { bg: COLORS.border, text: COLORS.text },
  primary: { bg: COLORS.primaryLight, text: COLORS.primary },
  success: { bg: COLORS.successLight, text: COLORS.success },
  warning: { bg: COLORS.warningLight, text: COLORS.warning },
  danger: { bg: COLORS.dangerLight, text: COLORS.danger },
};
 
const BADGE_SIZES = {
  sm: { paddingV: 2, paddingH: SPACING.sm, fontSize: 11, icon: 10 },
  md: { paddingV: SPACING.xs, paddingH: 10, fontSize: 12, icon: 12 },
};
 
export default function AppBadge({
  label,
  variant = 'neutral',
  size = 'md',
  icon,
  solid = false,
  style,
}) {
  const v = VARIANTS[variant] ?? VARIANTS.neutral;
  const s = BADGE_SIZES[size] ?? BADGE_SIZES.md;
 
  // solid: latar berwarna penuh dan teks putih
  const bg = solid ? v.text : v.bg;
  const fg = solid ? COLORS.white : v.text;
 
  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: bg,
          paddingVertical: s.paddingV,
          paddingHorizontal: s.paddingH,
        },
        style,
      ]}
    >
      {icon ? <FaSolid name={icon} size={s.icon} color={fg} /> : null}
      <Text style={[styles.label, { fontSize: s.fontSize, color: fg }]}>
        {label}
      </Text>
    </View>
  );
}
 
const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    borderRadius: RADIUS.pill,
  },
  label: {
    fontWeight: 'bold',
  },
});
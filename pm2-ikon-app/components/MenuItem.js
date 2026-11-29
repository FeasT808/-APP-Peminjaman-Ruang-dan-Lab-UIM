// components/MenuItem.js
// Presentational component: satu baris menu yang dapat ditekan,
// kini dapat menampilkan badge (misalnya jumlah notifikasi).
// Pertemuan 9: warna diambil dari tema aktif melalui useTheme().
 
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import IconCircle from './IconCircle';
import AppBadge from './AppBadge';
import { SIZES, SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
 
export default function MenuItem({
  icon,
  label,
  color,
  badge,
  isLast = false,
  onPress,
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  // Warna bawaan diambil dari tema aktif
  const warna = color ?? colors.primary;
 
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      android_ripple={{ color: colors.border }}
      style={({ pressed }) => [
        styles.row,
        isLast ? styles.noBorder : null,
        pressed ? styles.pressed : null,
      ]}
    >
      <IconCircle
        icon={icon}
        diameter={36}
        size={SIZES.iconSm}
        background={warna}
      />
      <Text
        style={[
          styles.label,
          warna === colors.danger ? styles.danger : null,
        ]}
      >
        {label}
      </Text>
      {badge ? (
        <AppBadge
          label={badge}
          variant="danger"
          solid
          size="sm"
          style={styles.badge}
        />
      ) : null}
      <FaSolid name="chevron-right" size={14} color={colors.muted} />
    </Pressable>
  );
}
 
const makeStyles = (colors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.md,
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    noBorder: {
      borderBottomWidth: 0,
    },
    pressed: {
      backgroundColor: colors.background,
    },
    label: {
      flex: 1,
      ...TYPOGRAPHY.body,
      color: colors.dark,
    },
    danger: {
      color: colors.danger,
    },
    badge: {
      alignSelf: 'center',
    },
  });

// components/MenuItem.js
// Presentational component: satu baris menu yang dapat ditekan,
// kini dapat menampilkan badge (misalnya jumlah notifikasi).
 
import { Pressable, StyleSheet, Text } from 'react-native';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import IconCircle from './IconCircle';
import AppBadge from './AppBadge';
import { COLORS, SIZES, SPACING, TYPOGRAPHY } from '../constants/theme';
 
export default function MenuItem({
  icon,
  label,
  color = COLORS.primary,
  badge,
  isLast = false,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      android_ripple={{ color: COLORS.border }}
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
        background={color}
      />
      <Text
        style={[
          styles.label,
          color === COLORS.danger ? styles.danger : null,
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
      <FaSolid name="chevron-right" size={14} color={COLORS.muted} />
    </Pressable>
  );
}
 
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  pressed: {
    backgroundColor: COLORS.background,
  },
  label: {
    flex: 1,
    ...TYPOGRAPHY.body,
    color: COLORS.dark,
  },
  danger: {
    color: COLORS.danger,
  },
  badge: {
    alignSelf: 'center',
  },
});
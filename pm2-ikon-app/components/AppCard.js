// components/AppCard.js
// Presentational component: wadah konten dengan tiga variant.
// Jika diberi props onPress, kartu dapat ditekan.
 
import { Pressable, StyleSheet, Text, View } from 'react-native';
import IconCircle from './IconCircle';
import {
  COLORS,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
 
const VARIANTS = {
  outlined: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  elevated: { backgroundColor: COLORS.card, ...SHADOWS.card },
  filled: { backgroundColor: COLORS.primaryLight },
};
 
export default function AppCard({
  title,
  subtitle,
  icon,
  right,
  variant = 'outlined',
  padded = true,
  onPress,
  accessibilityLabel,
  children,
  style,
}) {
  // Bagian kepala kartu hanya dibuat jika ada title
  const header = title ? (
    <View style={styles.header}>
      {icon ? (
        <IconCircle icon={icon} diameter={40} size={SIZES.iconSm} />
      ) : null}
      <View style={styles.headerText}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {/* View pembungkus agar elemen kanan rata tengah vertikal */}
      {right ? <View>{right}</View> : null}
    </View>
  ) : null;
 
  const cardStyle = [
    styles.base,
    VARIANTS[variant] ?? VARIANTS.outlined,
    padded ? styles.padded : null,
    style,
  ];
 
  // Kartu yang dapat ditekan memakai Pressable
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? title}
        style={({ pressed }) => [
          ...cardStyle,
          pressed ? styles.pressed : null,
        ]}
      >
        {header}
        {children}
      </Pressable>
    );
  }
 
  // Kartu biasa memakai View
  return (
    <View style={cardStyle}>
      {header}
      {children}
    </View>
  );
}
 
const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.lg,
    gap: SPACING.md,
    overflow: 'hidden',
  },
  padded: {
    padding: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  headerText: {
    flex: 1,
  },
  title: {
    ...TYPOGRAPHY.heading,
    color: COLORS.dark,
  },
  subtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.muted,
  },
  pressed: {
    opacity: 0.85,
  },
});
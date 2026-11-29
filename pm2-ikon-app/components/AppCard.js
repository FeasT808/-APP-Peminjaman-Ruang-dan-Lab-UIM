// components/AppCard.js
// Presentational component: wadah konten dengan tiga variant.
// Jika diberi props onPress, kartu dapat ditekan.
// Pertemuan 9: warna diambil dari tema aktif melalui useTheme().
 
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import IconCircle from './IconCircle';
import {
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
 
const makeVariants = (colors) => ({
  outlined: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  elevated: { backgroundColor: colors.card, ...SHADOWS.card },
  filled: { backgroundColor: colors.primaryLight },
});
 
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
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const variants = useMemo(() => makeVariants(colors), [colors]);
 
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
    variants[variant] ?? variants.outlined,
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
 
const makeStyles = (colors) =>
  StyleSheet.create({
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
      color: colors.dark,
    },
    subtitle: {
      ...TYPOGRAPHY.caption,
      color: colors.muted,
    },
    pressed: {
      opacity: 0.85,
    },
  });

// components/ErrorBanner.js
// Presentational component: pita peringatan kecil, dipakai saat
// refresh gagal tetapi data lama masih ditampilkan.
 
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import { RADIUS, SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
 
export default function ErrorBanner({ message }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  if (!message) return null;
 
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <FaSolid
        name="triangle-exclamation"
        size={14}
        color={colors.warning}
      />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}
 
const makeStyles = (colors) =>
  StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: colors.warningLight,
  },
  text: {
    flex: 1,
    ...TYPOGRAPHY.caption,
    color: colors.warning,
  },
});

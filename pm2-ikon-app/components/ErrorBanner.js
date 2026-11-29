// components/ErrorBanner.js
// Presentational component: pita peringatan kecil, dipakai saat
// refresh gagal tetapi data lama masih ditampilkan.
 
import { StyleSheet, Text, View } from 'react-native';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../constants/theme';
 
export default function ErrorBanner({ message }) {
  if (!message) return null;
 
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <FaSolid
        name="triangle-exclamation"
        size={14}
        color={COLORS.warning}
      />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}
 
const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.warningLight,
  },
  text: {
    flex: 1,
    ...TYPOGRAPHY.caption,
    color: COLORS.warning,
  },
});

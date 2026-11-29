// components/SkeletonCard.js
// Presentational component: kerangka abu-abu berbentuk kartu yang
// tampil selama data dimuat (skeleton loading).
 
import { StyleSheet, View } from 'react-native';
import AppCard from './AppCard';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
 
// Satu batang abu-abu dengan lebar dan tinggi tertentu
function Bar({ width, height = 12 }) {
  return <View style={[styles.bar, { width, height }]} />;
}
 
export default function SkeletonCard() {
  return (
    <AppCard>
      <View style={styles.header}>
        <View style={styles.circle} />
        <View style={styles.headerText}>
          <Bar width="70%" height={16} />
          <Bar width="35%" />
        </View>
      </View>
      <Bar width="100%" />
      <Bar width="85%" />
      <Bar width={72} height={18} />
    </AppCard>
  );
}
 
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  headerText: {
    flex: 1,
    gap: SPACING.sm,
  },
  circle: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.border,
  },
  bar: {
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.border,
  },
});

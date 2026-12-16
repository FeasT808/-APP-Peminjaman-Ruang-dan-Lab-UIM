// components/SkeletonCard.js
// Presentational component: kerangka abu-abu berbentuk kartu yang
// tampil selama data dimuat (skeleton loading).
// Pertemuan 9: warna kerangka mengikuti tema aktif.
 
import { StyleSheet, View } from 'react-native';
import AppCard from './AppCard';
import PulseView from './PulseView';
import { RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
 
// Satu batang dengan lebar dan tinggi tertentu.
// Bar ikut membaca tema sendiri, sehingga tidak perlu props warna.
function Bar({ width, height = 12 }) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.bar,
        { width, height, backgroundColor: colors.border },
      ]}
    />
  );
}
 
export default function SkeletonCard() {
  const { colors } = useTheme();
 
  return (
    <PulseView>
      <AppCard>
        <View style={styles.header}>
          <View
            style={[styles.circle, { backgroundColor: colors.border }]}
          />
          <View style={styles.headerText}>
            <Bar width="70%" height={16} />
            <Bar width="35%" />
          </View>
        </View>
        <Bar width="100%" />
        <Bar width="85%" />
        <Bar width={72} height={18} />
      </AppCard>
    </PulseView>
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
  },
  bar: {
    borderRadius: RADIUS.sm,
  },
});

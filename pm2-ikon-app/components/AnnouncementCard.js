// components/AnnouncementCard.js
// Presentational component: satu pengumuman, disusun dari AppCard
// dan AppBadge. Data diterima melalui props dari layar.
 
import { StyleSheet, Text, View } from 'react-native';
import AppCard from './AppCard';
import AppBadge from './AppBadge';
import { formatTanggal } from '../utils/format';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';
 
// Kategori pengumuman menentukan ikon dan warna badge
const KATEGORI = {
  Akademik: { icon: 'graduation-cap', variant: 'primary' },
  Beasiswa: { icon: 'award', variant: 'success' },
  Kegiatan: { icon: 'calendar-days', variant: 'warning' },
};
const LAINNYA = { icon: 'bullhorn', variant: 'neutral' };
 
export default function AnnouncementCard({ item }) {
  const k = KATEGORI[item.kategori] ?? LAINNYA;
 
  return (
    <AppCard
      title={item.judul}
      subtitle={formatTanggal(item.tanggal)}
      icon={k.icon}
      right={
        item.penting ? (
          <AppBadge label="Penting" variant="danger" size="sm" solid />
        ) : null
      }
    >
      <Text style={styles.isi}>{item.isi}</Text>
      <View style={styles.footer}>
        <AppBadge label={item.kategori} variant={k.variant} size="sm" />
      </View>
    </AppCard>
  );
}
 
const styles = StyleSheet.create({
  isi: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
  },
  footer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
});

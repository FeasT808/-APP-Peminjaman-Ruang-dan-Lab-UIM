// components/AnnouncementCard.js
// Presentational component: satu pengumuman, disusun dari AppCard
// dan AppBadge. Data diterima melalui props dari layar. Jika diberi
// onPress, kartu dapat ditekan (membuka halaman detail). Pertemuan 14:
// onPress menerima objek item, agar layar cukup mengirim satu fungsi.
 
import { memo, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppCard from './AppCard';
import AppBadge from './AppBadge';
import { formatTanggal } from '../utils/format';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
 
// Kategori pengumuman menentukan ikon dan warna badge
const KATEGORI = {
  Akademik: { icon: 'graduation-cap', variant: 'primary' },
  Beasiswa: { icon: 'award', variant: 'success' },
  Kegiatan: { icon: 'calendar-days', variant: 'warning' },
};
const LAINNYA = { icon: 'bullhorn', variant: 'neutral' };
 
function AnnouncementCard({ item, onPress }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const k = KATEGORI[item.kategori] ?? LAINNYA;
 
  return (
    <AppCard
      title={item.judul}
      subtitle={formatTanggal(item.tanggal)}
      icon={k.icon}
      onPress={onPress ? () => onPress(item) : undefined}
      accessibilityLabel={`Buka pengumuman ${item.judul}`}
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
 
// memo: kartu tidak digambar ulang jika item dan onPress tidak berubah
export default memo(AnnouncementCard);

const makeStyles = (colors) =>
  StyleSheet.create({
  isi: {
    ...TYPOGRAPHY.body,
    color: colors.text,
  },
  footer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  });

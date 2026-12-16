// components/AgendaItem.js
// Presentational component: satu agenda kegiatan, disusun dari AppCard
// dan IconLabel. Komponen ini tidak membaca context data: semua data
// diterima lewat props (daftar props ada di docs/ARSITEKTUR.md).

import { StyleSheet, View } from 'react-native';
import AppCard from './AppCard';
import IconLabel from './IconLabel';
import { formatTanggal } from '../utils/format';
import { SPACING } from '../constants/theme';

// agenda: objek dari API (wajib), onPress: fungsi (wajib),
// compact: true menyembunyikan nama penyelenggara (bawaan false)
export default function AgendaItem({ agenda, onPress, compact = false }) {
  return (
    <AppCard
      title={agenda.judul}
      subtitle={`${formatTanggal(agenda.tanggal)}, ${agenda.jam}`}
      icon="calendar-days"
      onPress={onPress}
      accessibilityLabel={`Buka agenda ${agenda.judul}`}
    >
      <View style={styles.info}>
        <IconLabel icon="location-dot" label={agenda.lokasi} />
        {compact ? null : (
          <IconLabel icon="users" label={agenda.penyelenggara} />
        )}
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  info: {
    gap: SPACING.xs,
  },
});

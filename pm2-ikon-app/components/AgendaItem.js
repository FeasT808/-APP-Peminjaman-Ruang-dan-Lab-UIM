// components/AgendaItem.js
// Presentational component: satu agenda kegiatan, disusun dari AppCard
// dan IconLabel. Komponen ini tidak membaca context data: semua data
// diterima lewat props (daftar props ada di docs/ARSITEKTUR.md).

import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppCard from './AppCard';
import HeaderIconButton from './HeaderIconButton';
import IconLabel from './IconLabel';
import { formatTanggal } from '../utils/format';
import { SPACING } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';

// agenda: objek dari API (wajib), onPress: fungsi (wajib),
// compact: true menyembunyikan nama penyelenggara (bawaan false),
// favorit: true jika agenda ditandai, onToggleFavorit: fungsi (opsional)
// Pertemuan 14: onPress menerima objek agenda dan onToggleFavorit
// menerima id agenda, sehingga layar cukup mengirim satu fungsi yang
// sama untuk semua baris. Fungsi yang stabil membuat memo efektif.
function AgendaItem({
  agenda,
  onPress,
  compact = false,
  favorit = false,
  onToggleFavorit,
}) {
  const { colors } = useTheme();

  return (
    <AppCard
      title={agenda.judul}
      subtitle={`${formatTanggal(agenda.tanggal)}, ${agenda.jam}`}
      icon="calendar-days"
      onPress={() => onPress(agenda)}
      accessibilityLabel={`Buka agenda ${agenda.judul}`}
      right={
        onToggleFavorit ? (
          <HeaderIconButton
            icon="star"
            color={favorit ? colors.warning : colors.muted}
            onPress={() => onToggleFavorit(agenda.id)}
            accessibilityLabel={
              favorit
                ? `Hapus ${agenda.judul} dari favorit`
                : `Tandai ${agenda.judul} sebagai favorit`
            }
          />
        ) : null
      }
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

// memo: render ulang hanya jika salah satu props berubah nilainya
export default memo(AgendaItem);

const styles = StyleSheet.create({
  info: {
    gap: SPACING.xs,
  },
});

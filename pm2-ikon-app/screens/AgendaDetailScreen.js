// screens/AgendaDetailScreen.js
// Layar detail satu agenda. Data tidak diambil dari API lagi, tetapi
// diterima dari layar daftar melalui route.params.

import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppBadge from '../components/AppBadge';
import AppCard from '../components/AppCard';
import HeaderIconButton from '../components/HeaderIconButton';
import { formatTanggal } from '../utils/format';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useFavorit } from '../contexts/FavoritContext';
import { useTheme } from '../contexts/ThemeContext';

export default function AgendaDetailScreen({ route }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  // params dikirim oleh navigation.navigate('DetailAgenda', { agenda })
  const { agenda } = route.params;
  const { isFavorit, toggleFavorit } = useFavorit();
  const favorit = isFavorit(agenda.id);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <View style={styles.titleRow}>
        <Text style={styles.title}>{agenda.judul}</Text>
        <HeaderIconButton
          icon="star"
          color={favorit ? colors.warning : colors.muted}
          onPress={() => toggleFavorit(agenda.id)}
          accessibilityLabel={
            favorit ? 'Hapus dari favorit' : 'Tandai sebagai favorit'
          }
        />
      </View>

      <View style={styles.badges}>
        <AppBadge
          label={agenda.penyelenggara}
          variant="primary"
          icon="users"
          size="sm"
        />
      </View>

      <AppCard title="Waktu" icon="clock">
        <Text style={styles.body}>
          {formatTanggal(agenda.tanggal)}, pukul {agenda.jam}
        </Text>
      </AppCard>

      <AppCard title="Lokasi" icon="location-dot">
        <Text style={styles.body}>{agenda.lokasi}</Text>
      </AppCard>

      <AppCard title="Tentang Kegiatan" icon="circle-info">
        <Text style={styles.body}>{agenda.deskripsi}</Text>
      </AppCard>

      <Text style={styles.muted}>Nomor agenda: {agenda.id}</Text>
    </ScrollView>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: SPACING.lg,
      paddingBottom: SPACING.xxl,
      gap: SPACING.lg,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: SPACING.sm,
    },
    title: {
      flex: 1,
      ...TYPOGRAPHY.title,
      color: colors.dark,
    },
    badges: {
      flexDirection: 'row',
      gap: SPACING.sm,
    },
    body: {
      ...TYPOGRAPHY.body,
      color: colors.text,
    },
    muted: {
      ...TYPOGRAPHY.label,
      color: colors.muted,
    },
  });

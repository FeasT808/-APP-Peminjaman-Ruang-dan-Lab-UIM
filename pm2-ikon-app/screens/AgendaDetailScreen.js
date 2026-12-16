// screens/AgendaDetailScreen.js
// Layar detail satu agenda. Data tidak diambil dari API lagi, tetapi
// diterima dari layar daftar melalui route.params.

import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppBadge from '../components/AppBadge';
import AppCard from '../components/AppCard';
import { formatTanggal } from '../utils/format';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';

export default function AgendaDetailScreen({ route }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  // params dikirim oleh navigation.navigate('DetailAgenda', { agenda })
  const { agenda } = route.params;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>{agenda.judul}</Text>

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
    title: {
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

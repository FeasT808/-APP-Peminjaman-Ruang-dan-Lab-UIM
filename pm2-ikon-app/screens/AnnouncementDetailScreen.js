// screens/AnnouncementDetailScreen.js
// Layar detail satu pengumuman. Data tidak diambil dari API lagi,
// tetapi diterima dari layar daftar melalui route.params.

import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppBadge from '../components/AppBadge';
import AppCard from '../components/AppCard';
import { formatTanggal } from '../utils/format';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';

export default function AnnouncementDetailScreen({ route }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  // params dikirim oleh navigation.navigate('Detail', { item })
  const { item } = route.params;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>{item.judul}</Text>

      <View style={styles.badges}>
        <AppBadge label={item.kategori} variant="primary" size="sm" />
        {item.penting ? (
          <AppBadge label="Penting" variant="danger" size="sm" solid />
        ) : null}
      </View>

      <AppCard title="Diumumkan" icon="calendar-days">
        <Text style={styles.body}>{formatTanggal(item.tanggal)}</Text>
      </AppCard>

      <AppCard title="Isi Pengumuman" icon="bullhorn">
        <Text style={styles.body}>{item.isi}</Text>
      </AppCard>

      <Text style={styles.muted}>Nomor pengumuman: {item.id}</Text>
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
      ...TYPOGRAPHY.caption,
      color: colors.muted,
    },
  });

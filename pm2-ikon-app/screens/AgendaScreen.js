// screens/AgendaScreen.js
// Container component: daftar agenda dari REST API dengan empat
// kondisi tampilan (loading, error, kosong, berhasil) dan
// pull-to-refresh. Polanya sama dengan AnnouncementScreen.

import { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import AgendaItem from '../components/AgendaItem';
import AppButton from '../components/AppButton';
import ErrorBanner from '../components/ErrorBanner';
import FadeInView from '../components/FadeInView';
import SkeletonCard from '../components/SkeletonCard';
import StateMessage from '../components/StateMessage';
import { useAgendaData } from '../contexts/AgendaContext';
import { useFavorit } from '../contexts/FavoritContext';
import { formatJam } from '../utils/format';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';

export default function AgendaScreen({ navigation }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { isFavorit, toggleFavorit } = useFavorit();

  const { items, status, error, refreshing, updatedAt, reload, refresh } =
    useAgendaData();

  // Fungsi dibuat sekali dengan useCallback agar props AgendaItem tidak
  // berubah pada setiap render, dan memo dapat melewati baris yang sama
  const bukaDetail = useCallback(
    (agenda) => navigation.navigate('DetailAgenda', { agenda }),
    [navigation],
  );
  const renderItem = useCallback(
    ({ item, index }) => (
      <FadeInView delay={Math.min(index, 6) * 80}>
        <AgendaItem
          agenda={item}
          favorit={isFavorit(item.id)}
          onToggleFavorit={toggleFavorit}
          onPress={bukaDetail}
        />
      </FadeInView>
    ),
    [isFavorit, toggleFavorit, bukaDetail],
  );
  // Refresh gagal: data lama tetap tampil, pesan muncul di atas
  const refreshError = status === 'success' ? error : null;

  const header = (
    <View style={styles.header}>
      <AppButton
        title="Tambah Agenda"
        icon="plus"
        onPress={() => navigation.navigate('TambahAgenda')}
      />
      {updatedAt ? (
        <Text style={styles.muted}>
          {items.length} agenda, diperbarui pukul {formatJam(updatedAt)}
        </Text>
      ) : null}
      <ErrorBanner message={refreshError} />
    </View>
  );

  // 1. Loading pertama: kerangka kartu (skeleton)
  if (status === 'loading') {
    return (
      <View style={[styles.screen, styles.content]}>
        {header}
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </View>
    );
  }

  // 2. Error: pesan yang mudah dipahami dan tombol coba lagi
  if (status === 'error') {
    return (
      <View style={[styles.screen, styles.content]}>
        {header}
        <StateMessage
          tone="danger"
          icon="wifi"
          title="Gagal memuat agenda"
          message={error}
          actionTitle="Coba Lagi"
          actionIcon="rotate-right"
          onAction={reload}
        />
      </View>
    );
  }

  // 3. Berhasil (dan 4. kosong): daftar dengan pull-to-refresh
  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListHeaderComponent={header}
      ListEmptyComponent={
        <StateMessage
          icon="calendar-xmark"
          title="Belum ada agenda"
          message="Tarik layar ke bawah untuk memeriksa lagi."
        />
      }
      extraData={isFavorit}
      refreshing={refreshing}
      onRefresh={refresh}
    />
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingTop: SPACING.lg,
      paddingHorizontal: SPACING.lg,
      paddingBottom: SPACING.xxl,
      gap: SPACING.md,
    },
    header: {
      gap: SPACING.sm,
      marginBottom: SPACING.xs,
    },
    muted: {
      ...TYPOGRAPHY.label,
      color: colors.muted,
    },
  });

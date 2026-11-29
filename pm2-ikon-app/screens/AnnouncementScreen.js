// screens/AnnouncementScreen.js
// Container component: daftar pengumuman dari REST API dengan empat
// kondisi tampilan (loading, error, kosong, berhasil) dan
// pull-to-refresh.
 
import { FlatList, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AnnouncementCard from '../components/AnnouncementCard';
import ErrorBanner from '../components/ErrorBanner';
import SkeletonCard from '../components/SkeletonCard';
import StateMessage from '../components/StateMessage';
import useAnnouncements from '../hooks/useAnnouncements';
import { formatJam } from '../utils/format';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
import { useSession } from '../contexts/SessionContext';
 
export default function AnnouncementScreen({ onBack }) {
  const { items, status, error, refreshing, updatedAt, reload, refresh } =
    useAnnouncements();
  // Refresh gagal: data lama tetap tampil, pesan muncul di bagian atas
  const refreshError = status === 'success' ? error : null;
  const { colors } = useTheme();
  const { user } = useSession();
 
  const header = (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <AppButton
          icon="arrow-left"
          variant="ghost"
          size="sm"
          accessibilityLabel="Kembali"
          onPress={onBack}
        />
        <Text style={styles.title}>Pengumuman</Text>
        <Text style={styles.greeting}>Halo, {user.name}!</Text>
      </View>
      {updatedAt ? (
        <Text style={styles.muted}>
          {items.length} pengumuman, diperbarui pukul {formatJam(updatedAt)}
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
          title="Gagal memuat pengumuman"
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
      renderItem={({ item }) => <AnnouncementCard item={item} />}
      ListHeaderComponent={header}
      ListEmptyComponent={
        <StateMessage
          icon="inbox"
          title="Belum ada pengumuman"
          message="Tarik layar ke bawah untuk memeriksa lagi."
        />
      }
      refreshing={refreshing}
      onRefresh={refresh}
    />
  );
}
 
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingTop: 64,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  header: {
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  title: {
    ...TYPOGRAPHY.title,
    color: COLORS.dark,
  },
  muted: {
    ...TYPOGRAPHY.label,
    color: COLORS.muted,
  },
  greeting: {
    ...TYPOGRAPHY.body,
    color: colors.text,
  },
});

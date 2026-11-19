// screens/AnnouncementScreen.js
// Container component: mengambil daftar pengumuman dari REST API
// lalu menampilkannya dengan FlatList.
 
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import AnnouncementCard from '../components/AnnouncementCard';
import useAnnouncements from '../hooks/useAnnouncements';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';
 
export default function AnnouncementScreen({ onBack }) {
  const { items, loading, error } = useAnnouncements();
 
  // Bagian atas daftar: tombol kembali, judul, dan jumlah data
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
      </View>
      {loading ? null : (
        <Text style={styles.muted}>
          {items.length} pengumuman dari server
        </Text>
      )}
    </View>
  );
 
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.muted}>Mengambil data dari server...</Text>
      </View>
    );
  }
 
  // Penanganan error sederhana (dilengkapi pada Pertemuan 7)
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Gagal memuat data: {error}</Text>
        <AppButton title="Kembali" variant="outline" onPress={onBack} />
      </View>
    );
  }
 
  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <AnnouncementCard item={item} />}
      ListHeaderComponent={header}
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
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    gap: SPACING.md,
    padding: SPACING.xl,
  },
  header: {
    gap: SPACING.xs,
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
  error: {
    ...TYPOGRAPHY.body,
    color: COLORS.danger,
    textAlign: 'center',
  },
});

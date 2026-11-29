// screens/ProfileScreen.js
// Container component: menyusun halaman profil dari komponen UI kit
// dan menangani aksi tombol. Data profil diterima dari App.js.
// Pertemuan 7: tampilan error dengan coba lagi dan pull-to-refresh.

import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import FaBrands from '@react-native-vector-icons/fontawesome-free-brands';
import ProfileCard from '../components/ProfileCard';
import MenuItem from '../components/MenuItem';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import StateMessage from '../components/StateMessage';
import ErrorBanner from '../components/ErrorBanner';
import SettingSwitch from '../components/SettingSwitch';
import { SIZES, SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
import { formatJam } from '../utils/format';
import { useSession } from '../contexts/SessionContext';

// Data global dari Context: tidak perlu dikirim lewat props App.js
const { colors, isDark, toggleTheme } = useTheme();
const { user, logout } = useSession();
const styles = useMemo(() => makeStyles(colors), [colors]);

 
const MENU = [
  { icon: 'bullhorn', label: 'Pengumuman', key: 'pengumuman' },
  { icon: 'palette', label: 'Katalog UI Kit', key: 'uikit' },
  { icon: 'bell', label: 'Notifikasi', key: 'notif', badge: '3' },
  { icon: 'lock', label: 'Keamanan Akun', key: 'keamanan' },
  { icon: 'circle-question', label: 'Bantuan', key: 'bantuan' },
];
 
const SOSMED = ['github', 'instagram', 'whatsapp', 'linkedin'];
 
export default function ProfileScreen({
  profile,
  status,
  error,
  refreshing,
  onRetry,
  onRefresh,
  onEditProfile,
  onOpenUIKit,
  onOpenAnnouncements,
}) {
  const [loggingOut, setLoggingOut] = useState(false);
 
  const segera = (fitur) => {
    Alert.alert(fitur, 'Fitur ini akan dibuat pada pertemuan berikutnya.');
  };
 
  const bukaMenu = (item) => {
    if (item.key === 'uikit') {
      onOpenUIKit();
    } else if (item.key === 'pengumuman') {
      onOpenAnnouncements();
    } else {
      segera(item.label);
    }
  };

  // Keluar sungguhan melalui SessionContext. Setelah sesi dihapus,
  // App.js otomatis menampilkan LoginScreen.
  const keluar = async () => {
    setLoggingOut(true);
    await logout();
  };

 
  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.muted}>Memuat profil...</Text>
      </View>
    );
  }
 
  if (status === 'error') {
    return (
      <View style={styles.center}>
        <StateMessage
          tone="danger"
          icon="wifi"
          title="Gagal memuat profil"
          message={error}
          actionTitle="Coba Lagi"
          actionIcon="rotate-right"
          onAction={onRetry}
        />
      </View>
    );
  }
 
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[COLORS.primary]}
          tintColor={COLORS.primary}
        />
      }
    >
      <View style={styles.titleRow}>
        <Text style={styles.title}>Profil Saya</Text>
        <AppButton
          icon="gear"
          variant="ghost"
          size="sm"
          accessibilityLabel="Pengaturan"
          onPress={() => segera('Pengaturan')}
        />
      <Text style={styles.sessionInfo}>
        Masuk sebagai {user.name} sejak pukul{' '}
        {formatJam(new Date(user.loginAt))}
      </Text>

      </View>
 
      {/* Refresh gagal: data lama tetap tampil dengan peringatan */}
      <ErrorBanner message={error} />
 
      <ProfileCard
        name={profile.name}
        nim={profile.nim}
        prodi={profile.prodi}
        email={profile.email}
        phone={profile.phone}
        status={profile.status}
      />
 
      <View style={styles.actionRow}>
        <AppButton
          title="Edit Profil"
          icon="pen-to-square"
          style={styles.actionButton}
          onPress={onEditProfile}
        />
        <AppButton
          title="Bagikan"
          icon="share-nodes"
          variant="outline"
          style={styles.actionButton}
          onPress={() => segera('Bagikan')}
        />
      </View>
      <Text style={styles.section}>Tampilan</Text>
      <SettingSwitch
        icon="moon"
        label="Mode Gelap"
        description="Tema berlaku di semua layar"
        value={isDark}
        onValueChange={toggleTheme}
      />
 
      <Text style={styles.section}>Pengaturan Akun</Text>
      <AppCard padded={false}>
        {MENU.map((item, index) => (
          <MenuItem
            key={item.key}
            icon={item.icon}
            label={item.label}
            badge={item.badge}
            isLast={index === MENU.length - 1}
            onPress={() => bukaMenu(item)}
          />
        ))}
      </AppCard>
 
      <Text style={styles.section}>Media Sosial</Text>
      <AppCard style={styles.sosmedRow}>
        {SOSMED.map((name) => (
          <FaBrands
            key={name}
            name={name}
            size={SIZES.iconLg}
            color={COLORS.dark}
          />
        ))}
      </AppCard>
 
      <AppButton
        title={loggingOut ? 'Memproses...' : 'Keluar'}
        icon="right-from-bracket"
        variant="danger"
        size="lg"
        fullWidth
        loading={loggingOut}
        onPress={keluar}
      />
    </ScrollView>
  );
}
 
const makeStyles = (colors) =>
  StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingTop: 64,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.lg,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    gap: SPACING.md,
    padding: SPACING.xl,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    ...TYPOGRAPHY.title,
    color: COLORS.dark,
  },
  actionRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  actionButton: {
    flex: 1,
  },
  section: {
    ...TYPOGRAPHY.label,
    color: COLORS.muted,
  },
  sosmedRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  muted: {
    ...TYPOGRAPHY.body,
    color: COLORS.muted,
    textAlign: 'center',
  },
  sessionInfo: {
    ...TYPOGRAPHY.caption,
    color: colors.muted,
    marginTop: -SPACING.sm,
  },

});

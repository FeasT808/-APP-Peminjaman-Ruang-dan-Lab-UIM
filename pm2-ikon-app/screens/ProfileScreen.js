// screens/ProfileScreen.js
// Container component: menyusun halaman profil dari komponen UI kit
// dan menangani aksi tombol. Data profil diterima dari App.js.
 
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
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
import { COLORS, SIZES, SPACING, TYPOGRAPHY } from '../constants/theme';
 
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
  loading,
  error,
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
 
  // Simulasi proses keluar akun selama 1,5 detik
  const keluar = () => {
    setLoggingOut(true);
    setTimeout(() => {
      setLoggingOut(false);
      Alert.alert('Keluar', 'Anda berhasil keluar (simulasi).');
    }, 1500);
  };
 
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.muted}>Memuat profil...</Text>
      </View>
    );
  }
 
  // Penanganan error sederhana (dilengkapi pada Pertemuan 7)
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Gagal memuat profil: {error}</Text>
        <Text style={styles.muted}>
          Periksa json-server dan API_URL di constants/api.js
        </Text>
      </View>
    );
  }
 
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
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
      </View>
 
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
 
const styles = StyleSheet.create({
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
  error: {
    ...TYPOGRAPHY.body,
    color: COLORS.danger,
    textAlign: 'center',
  },
});

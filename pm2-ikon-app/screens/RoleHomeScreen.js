import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppBadge from '../components/AppBadge';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import ErrorBanner from '../components/ErrorBanner';
import StateMessage from '../components/StateMessage';
import ThemeToggleButton from '../components/ThemeToggleButton';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import useHomeDashboard from '../hooks/useHomeDashboard';
import { formatTanggal } from '../utils/format';

const STATUS = {
  menunggu: { label: 'Menunggu', variant: 'warning' },
  disetujui: { label: 'Disetujui', variant: 'success' },
  ditolak: { label: 'Ditolak', variant: 'danger' },
  dibatalkan: { label: 'Dibatalkan', variant: 'neutral' },
};

export default function RoleHomeScreen({ profile }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { logout } = useSession();
  const [logoutError, setLogoutError] = useState('');
  const [loggingOut, setLoggingOut] = useState(false);
  const isAdmin = profile.role === 'admin';
  const { dashboard, status, error, refreshing, reload, refresh } =
    useHomeDashboard(profile.id, profile.role);

  const keluar = async () => {
    setLogoutError('');
    setLoggingOut(true);
    try {
      await logout();
    } catch (logoutError) {
      setLogoutError(logoutError.message || 'Gagal keluar dari akun.');
    } finally {
      setLoggingOut(false);
    }
  };

  const bookings = dashboard?.bookings ?? [];
  const refreshError = status === 'success' ? error : '';

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={refresh}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
    >
      <View style={styles.topBar}>
        <View style={styles.brand}>
          <Text style={styles.eyebrow}>PEMINJAMAN RUANG & LAB</Text>
          <Text style={styles.greeting}>Selamat datang,</Text>
          <Text style={styles.name}>{profile.nama}</Text>
          <AppBadge
            label={isAdmin ? 'Admin' : 'Mahasiswa'}
            variant="primary"
            style={styles.roleBadge}
          />
        </View>
        <ThemeToggleButton />
      </View>

      <AppCard variant="filled" style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>
          {isAdmin ? 'Ringkasan pengelolaan' : 'Ringkasan peminjaman'}
        </Text>
        <Text style={styles.welcomeText}>
          {isAdmin
            ? 'Pantau ruang aktif dan pengajuan yang perlu diproses.'
            : 'Pantau ketersediaan ruang dan status pengajuan peminjamanmu.'}
        </Text>
      </AppCard>

      {status === 'loading' ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.muted}>Memuat ringkasan...</Text>
        </View>
      ) : status === 'error' ? (
        <StateMessage
          tone="danger"
          icon="wifi"
          title="Ringkasan belum dapat dimuat"
          message={error}
          actionTitle="Coba Lagi"
          actionIcon="rotate-right"
          onAction={reload}
        />
      ) : (
        <>
          <ErrorBanner message={refreshError} />
          <View style={styles.stats}>
            <AppCard style={styles.statCard}>
              <Text style={styles.statValue}>{dashboard.roomCount}</Text>
              <Text style={styles.statLabel}>Ruang aktif</Text>
            </AppCard>
            <AppCard style={styles.statCard}>
              <Text style={styles.statValue}>{dashboard.pendingCount}</Text>
              <Text style={styles.statLabel}>
                {isAdmin ? 'Perlu diproses' : 'Menunggu'}
              </Text>
            </AppCard>
          </View>

          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>
              {isAdmin ? 'Pengajuan menunggu' : 'Peminjaman terbaru'}
            </Text>
            <Text style={styles.muted}>
              {isAdmin ? 'Perlu tindak lanjut' : 'Milik akun ini'}
            </Text>
          </View>

          {bookings.length ? (
            bookings.map((booking) => {
              const badge = STATUS[booking.status] ?? STATUS.menunggu;
              return (
                <AppCard
                  key={booking.id}
                  title={booking.ruang?.nama ?? 'Ruang'}
                  subtitle={formatTanggal(booking.tanggal)}
                  icon="door-open"
                  right={
                    <AppBadge label={badge.label} variant={badge.variant} />
                  }
                >
                  <Text style={styles.bookingDetail}>
                    {booking.jam_mulai.slice(0, 5)}–
                    {booking.jam_selesai.slice(0, 5)}
                    {'  ·  '}
                    {booking.jumlah_peserta} peserta
                  </Text>
                </AppCard>
              );
            })
          ) : (
            <StateMessage
              icon="calendar-xmark"
              title={
                isAdmin ? 'Tidak ada pengajuan baru' : 'Belum ada peminjaman'
              }
              message={
                isAdmin
                  ? 'Pengajuan yang menunggu persetujuan akan tampil di sini.'
                  : 'Pengajuan yang kamu buat akan tampil di sini.'
              }
            />
          )}
        </>
      )}

      <ErrorBanner message={logoutError} />
      <AppButton
        title="Keluar"
        icon="right-from-bracket"
        variant="outline"
        onPress={keluar}
        loading={loggingOut}
        disabled={loggingOut}
      />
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
      gap: SPACING.lg,
      padding: SPACING.lg,
      paddingTop: SPACING.xl,
      paddingBottom: SPACING.xxl,
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    },
    brand: {
      flex: 1,
      gap: SPACING.xs,
    },
    eyebrow: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: 'bold',
      letterSpacing: 1,
    },
    greeting: {
      ...TYPOGRAPHY.body,
      color: colors.muted,
      marginTop: SPACING.sm,
    },
    name: {
      ...TYPOGRAPHY.title,
      color: colors.dark,
    },
    roleBadge: {
      marginTop: SPACING.xs,
    },
    welcomeCard: {
      gap: SPACING.xs,
    },
    welcomeTitle: {
      ...TYPOGRAPHY.heading,
      color: colors.dark,
    },
    welcomeText: {
      ...TYPOGRAPHY.body,
      color: colors.text,
    },
    loading: {
      alignItems: 'center',
      gap: SPACING.md,
      paddingVertical: SPACING.xxl,
    },
    muted: {
      ...TYPOGRAPHY.caption,
      color: colors.muted,
    },
    stats: {
      flexDirection: 'row',
      gap: SPACING.md,
    },
    statCard: {
      flex: 1,
      alignItems: 'flex-start',
    },
    statValue: {
      ...TYPOGRAPHY.title,
      color: colors.primary,
    },
    statLabel: {
      ...TYPOGRAPHY.caption,
      color: colors.muted,
    },
    sectionHeading: {
      gap: SPACING.xs,
      marginTop: SPACING.sm,
    },
    sectionTitle: {
      ...TYPOGRAPHY.heading,
      color: colors.dark,
    },
    bookingDetail: {
      ...TYPOGRAPHY.body,
      color: colors.text,
    },
  });

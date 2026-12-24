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
import AppBadge from '../components/AppBadge';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import ConfirmationModal from '../components/ConfirmationModal';
import ErrorBanner from '../components/ErrorBanner';
import StateMessage from '../components/StateMessage';
import { getRoomTypeIcon } from '../constants/roomTypes';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
import { useSession } from '../contexts/SessionContext';
import useHomeDashboard from '../hooks/useHomeDashboard';
import { cancelBooking } from '../services/bookings';
import { getErrorMessage } from '../utils/errorMessage';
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
  const [loggingOut, setLoggingOut] = useState(false);
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState(null);
  const [cancelingBooking, setCancelingBooking] = useState(false);
  const { dashboard, status, error, refreshing, reload, refresh } =
    useHomeDashboard(profile.id, profile.role);

  const bookings = dashboard?.bookings ?? [];
  const refreshError =
    status === 'success' && error
      ? getErrorMessage(
          error,
          'Ringkasan gagal diperbarui. Periksa koneksi lalu coba lagi.',
        )
      : '';

  const performLogout = async () => {
    setShowLogoutConfirmation(false);
    setLoggingOut(true);
    try {
      await logout();
    } catch (logoutError) {
      Alert.alert(
        'Gagal keluar',
        getErrorMessage(logoutError, 'Tidak dapat keluar dari akun. Coba lagi.'),
      );
      setLoggingOut(false);
    }
  };

  const performCancelBooking = async () => {
    if (!bookingToCancel) return;

    setCancelingBooking(true);
    try {
      await cancelBooking(bookingToCancel.id, profile.id);
      setBookingToCancel(null);
      await refresh();
    } catch (cancelError) {
      Alert.alert(
        'Gagal membatalkan',
        getErrorMessage(cancelError, 'Tidak dapat membatalkan pengajuan. Coba lagi.'),
      );
    } finally {
      setCancelingBooking(false);
    }
  };

  return (
    <>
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
          <Text style={styles.eyebrow}>DASHBOARD SAYA</Text>
          <Text style={styles.greeting}>Selamat datang kembali,</Text>
          <Text style={styles.name}>{profile.nama}</Text>
          <AppBadge
            label="Mahasiswa"
            variant="primary"
            style={styles.roleBadge}
          />
        </View>
      </View>

      <AppCard variant="filled" padded={false} style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>Ringkasan peminjaman</Text>
        <Text style={styles.welcomeText}>
          Pantau pengajuan dan riwayat peminjamanmu.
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
          message={getErrorMessage(
            error,
            'Ringkasan gagal dimuat. Periksa koneksi lalu coba lagi.',
          )}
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
              <Text style={styles.statLabel}>Menunggu</Text>
            </AppCard>
          </View>

          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>
              Peminjaman terbaru
            </Text>
            <Text style={styles.muted}>Milik akun ini</Text>
          </View>

          {bookings.length ? (
            bookings.map((booking) => {
              const badge = STATUS[booking.status] ?? STATUS.menunggu;
              return (
                <AppCard
                  key={booking.id}
                  title={booking.ruang?.nama ?? 'Ruang'}
                  subtitle={formatTanggal(booking.tanggal)}
                  icon={getRoomTypeIcon(booking.ruang?.jenis)}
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
                  {booking.status === 'ditolak' && booking.catatan_admin ? (
                    <Text style={styles.rejectionNote}>
                      Catatan admin: {booking.catatan_admin}
                    </Text>
                  ) : null}
                  {booking.status === 'menunggu' ? (
                    <AppButton
                      title="Batalkan pengajuan"
                      icon="xmark"
                      variant="outline"
                      size="sm"
                      onPress={() => setBookingToCancel(booking)}
                    />
                  ) : null}
                </AppCard>
              );
            })
          ) : (
            <StateMessage
              icon="calendar-xmark"
              title="Belum ada peminjaman"
              message="Pengajuan yang kamu buat akan tampil di sini."
            />
          )}
        </>
      )}

      <AppButton
        title={loggingOut ? 'Memproses...' : 'Keluar dari akun'}
        icon="right-from-bracket"
        variant="outline"
        fullWidth
        loading={loggingOut}
        disabled={loggingOut}
        onPress={() => setShowLogoutConfirmation(true)}
      />
      </ScrollView>

      <ConfirmationModal
        visible={showLogoutConfirmation}
        loading={loggingOut}
        onCancel={() => setShowLogoutConfirmation(false)}
        onConfirm={performLogout}
      />
      <ConfirmationModal
        visible={Boolean(bookingToCancel)}
        loading={cancelingBooking}
        icon="calendar-xmark"
        title="Batalkan pengajuan?"
        message="Pengajuan peminjaman ini akan dibatalkan. Tindakan ini tidak dapat diurungkan."
        cancelLabel="Jangan batalkan"
        confirmLabel="Ya, batalkan"
        onCancel={() => setBookingToCancel(null)}
        onConfirm={performCancelBooking}
      />
    </>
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
      padding: SPACING.md,
    },
    welcomeTitle: {
      ...TYPOGRAPHY.label,
      color: colors.dark,
    },
    welcomeText: {
      ...TYPOGRAPHY.caption,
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
    rejectionNote: {
      ...TYPOGRAPHY.caption,
      color: colors.danger,
    },
  });

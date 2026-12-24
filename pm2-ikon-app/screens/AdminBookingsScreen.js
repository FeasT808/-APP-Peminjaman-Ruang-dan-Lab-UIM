import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import AppBadge from '../components/AppBadge';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import ConfirmationModal from '../components/ConfirmationModal';
import ErrorBanner from '../components/ErrorBanner';
import StateMessage from '../components/StateMessage';
import { getRoomTypeIcon } from '../constants/roomTypes';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import { decideBooking, getPendingBookings } from '../services/adminBookings';
import { getErrorMessage } from '../utils/errorMessage';
import { formatTanggal } from '../utils/format';

export default function AdminBookingsScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { profile } = useSession();
  const focused = useIsFocused();
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [processingId, setProcessingId] = useState(null);
  const [approvalConfirmation, setApprovalConfirmation] = useState(null);
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectionNote, setRejectionNote] = useState('');

  const load = useCallback(async (mode = 'load') => {
    if (mode === 'refresh') {
      setRefreshing(true);
    } else {
      setStatus('loading');
    }
    setError('');

    try {
      setBookings(await getPendingBookings());
      setStatus('success');
    } catch (loadError) {
      setError(
        getErrorMessage(
          loadError,
          'Daftar pengajuan gagal dimuat. Periksa koneksi lalu coba lagi.',
        ),
      );
      if (mode !== 'refresh') setStatus('error');
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (!focused) return undefined;
    const timeout = setTimeout(() => load(), 0);
    return () => clearTimeout(timeout);
  }, [focused, load]);

  const processDecision = async (booking, decision, note = null) => {
    setProcessingId(booking.id);
    setError('');
    try {
      await decideBooking(booking.id, decision, note);
      setRejectingId(null);
      setRejectionNote('');
      await load();
    } catch (decisionError) {
      setError(
        getErrorMessage(
          decisionError,
          'Pengajuan gagal diproses. Periksa koneksi lalu coba lagi.',
        ),
      );
    } finally {
      setProcessingId(null);
    }
  };

  const confirmApproval = (booking) => {
    setApprovalConfirmation(booking);
  };

  const beginRejection = (bookingId) => {
    setRejectingId(bookingId);
    setRejectionNote('');
    setError('');
  };

  const submitRejection = (booking) => {
    const note = rejectionNote.trim();
    if (!note) {
      setError('Alasan penolakan wajib diisi.');
      return;
    }
    processDecision(booking, 'ditolak', note);
  };

  if (profile.role !== 'admin') {
    return (
      <StateMessage
        tone="danger"
        title="Akses khusus admin"
        message="Akun ini tidak memiliki izin untuk memproses pengajuan."
      />
    );
  }

  return (
    <>
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => load('refresh')}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
    >
      <View style={styles.heading}>
        <Text style={styles.eyebrow}>PENGELOLAAN</Text>
        <Text style={styles.title}>Persetujuan pengajuan</Text>
        <Text style={styles.description}>
          Tinjau detail peminjaman sebelum menyetujui atau menolaknya.
        </Text>
      </View>

      {status === 'loading' ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.description}>Memuat pengajuan...</Text>
        </View>
      ) : status === 'error' ? (
        <StateMessage
          tone="danger"
          icon="wifi"
          title="Pengajuan gagal dimuat"
          message={error}
          actionTitle="Coba Lagi"
          actionIcon="rotate-right"
          onAction={load}
        />
      ) : (
        <>
          <ErrorBanner message={error} />
          {bookings.length ? (
            bookings.map((booking) => {
              const room = booking.ruang;
              const isRejecting = rejectingId === booking.id;
              const isProcessing = processingId === booking.id;

              return (
                <AppCard
                  key={booking.id}
                  title={room?.nama ?? 'Ruang'}
                  subtitle={`${room?.kampus ?? 'Kampus'} · ${formatTanggal(
                    booking.tanggal,
                  )}`}
                  icon={getRoomTypeIcon(room?.jenis)}
                  right={<AppBadge label="Menunggu" variant="warning" />}
                >
                  <Text style={styles.detail}>
                    Pemohon: {booking.profiles?.nama ?? 'Mahasiswa'}
                  </Text>
                  <Text style={styles.detail}>
                    {booking.jam_mulai.slice(0, 5)}–
                    {booking.jam_selesai.slice(0, 5)}
                    {' · '}
                    {booking.jumlah_peserta} peserta
                    {room?.kapasitas
                      ? ` dari kapasitas ${room.kapasitas}`
                      : ''}
                  </Text>
                  <Text style={styles.detail}>
                    Lokasi: {room?.lokasi ?? 'Tidak tersedia'}
                  </Text>
                  <Text style={styles.reasonLabel}>Keperluan</Text>
                  <Text style={styles.detail}>{booking.keperluan}</Text>

                  {isRejecting ? (
                    <>
                      <AppInput
                        label="Alasan penolakan (wajib)"
                        placeholder="Contoh: jadwal ruang bentrok"
                        value={rejectionNote}
                        onChangeText={setRejectionNote}
                        maxLength={200}
                        editable={!processingId}
                      />
                      <View style={styles.actionRow}>
                        <AppButton
                          title="Batal"
                          variant="outline"
                          disabled={Boolean(processingId)}
                          onPress={() => {
                            setRejectingId(null);
                            setRejectionNote('');
                          }}
                          style={styles.actionButton}
                        />
                        <AppButton
                          title="Kirim penolakan"
                          icon="xmark"
                          variant="danger"
                          loading={isProcessing}
                          disabled={!rejectionNote.trim() || Boolean(processingId)}
                          onPress={() => submitRejection(booking)}
                          style={styles.actionButton}
                        />
                      </View>
                    </>
                  ) : (
                    <View style={styles.actionRow}>
                      <AppButton
                        title="Setujui"
                        icon="check"
                        loading={isProcessing && processingId === booking.id}
                        disabled={Boolean(processingId)}
                        onPress={() => confirmApproval(booking)}
                        style={styles.actionButton}
                      />
                      <AppButton
                        title="Tolak"
                        icon="xmark"
                        variant="outline"
                        disabled={Boolean(processingId)}
                        onPress={() => beginRejection(booking.id)}
                        style={styles.actionButton}
                      />
                    </View>
                  )}
                </AppCard>
              );
            })
          ) : (
            <StateMessage
              icon="circle-check"
              title="Tidak ada pengajuan menunggu"
              message="Pengajuan baru dari mahasiswa akan muncul di sini."
            />
          )}
        </>
      )}
    </ScrollView>
    <ConfirmationModal
      visible={Boolean(approvalConfirmation)}
      loading={Boolean(
        approvalConfirmation &&
          processingId === approvalConfirmation.id,
      )}
      icon="clipboard-check"
      title="Setujui pengajuan ini?"
      message={
        approvalConfirmation
          ? `Kamu akan menyetujui peminjaman ${approvalConfirmation.ruang?.nama ?? 'ruang'} oleh ${approvalConfirmation.profiles?.nama ?? 'mahasiswa'}. Pastikan jadwal dan detailnya sudah sesuai.`
          : ''
      }
      cancelLabel="Periksa lagi"
      confirmLabel="Ya, setujui"
      confirmVariant="primary"
      onCancel={() => setApprovalConfirmation(null)}
      onConfirm={() => {
        if (!approvalConfirmation) return;
        const booking = approvalConfirmation;
        setApprovalConfirmation(null);
        processDecision(booking, 'disetujui');
      }}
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
      paddingBottom: SPACING.xxl,
    },
    heading: {
      gap: SPACING.xs,
    },
    eyebrow: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: 'bold',
      letterSpacing: 1,
    },
    title: {
      ...TYPOGRAPHY.title,
      color: colors.dark,
    },
    description: {
      ...TYPOGRAPHY.body,
      color: colors.muted,
    },
    loading: {
      alignItems: 'center',
      gap: SPACING.md,
      paddingVertical: SPACING.xxl,
    },
    detail: {
      ...TYPOGRAPHY.body,
      color: colors.text,
    },
    reasonLabel: {
      ...TYPOGRAPHY.label,
      color: colors.dark,
    },
    actionRow: {
      flexDirection: 'row',
      gap: SPACING.sm,
    },
    actionButton: {
      flex: 1,
    },
  });

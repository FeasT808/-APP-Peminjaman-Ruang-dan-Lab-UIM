import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import ErrorBanner from '../components/ErrorBanner';
import StateMessage from '../components/StateMessage';
import { getRoomTypeIcon } from '../constants/roomTypes';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
import { createRoomBooking } from '../services/rooms';
import { getErrorMessage } from '../utils/errorMessage';
import { formatTanggal } from '../utils/format';

export default function RoomBookingForm({
  profile,
  room,
  tanggal,
  jamMulai,
  jamSelesai,
  onCancel,
  onBooked,
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [keperluan, setKeperluan] = useState('');
  const [jumlahPeserta, setJumlahPeserta] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const peserta = Number(jumlahPeserta);
  let formError = '';
  if (!keperluan.trim()) {
    formError = 'Keperluan wajib diisi';
  } else if (!Number.isInteger(peserta) || peserta < 1) {
    formError = 'Jumlah peserta harus berupa angka lebih dari 0';
  } else if (peserta > room.kapasitas) {
    formError = `Kapasitas ruang maksimal ${room.kapasitas} orang`;
  }

  const submit = async () => {
    setTouched(true);
    setError('');
    if (formError) return;

    setLoading(true);
    try {
      await createRoomBooking({
        userId: profile.id,
        roomId: room.id,
        tanggal,
        jamMulai,
        jamSelesai,
        keperluan,
        jumlahPeserta: peserta,
      });
      onBooked();
      setSubmitted(true);
    } catch (bookingError) {
      setError(
        getErrorMessage(
          bookingError,
          'Pengajuan gagal dikirim. Periksa koneksi lalu coba lagi.',
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <StateMessage
        icon="circle-check"
        title="Pengajuan berhasil dikirim"
        message="Pengajuanmu menunggu persetujuan admin."
        actionTitle="Kembali ke daftar ruang"
        actionIcon="arrow-left"
        onAction={onCancel}
      />
    );
  }

  return (
    <View style={styles.content}>
      <AppButton
        title="Kembali ke daftar ruang"
        icon="arrow-left"
        variant="ghost"
        onPress={onCancel}
      />
      <AppCard
        title={room.nama}
        subtitle={`${room.kampus} · kapasitas maksimal ${room.kapasitas} orang`}
        icon={getRoomTypeIcon(room.jenis)}
      >
        <Text style={styles.detail}>
          {formatTanggal(tanggal)} · {jamMulai}–{jamSelesai}
        </Text>
        <Text style={styles.detail}>{room.lokasi}</Text>
      </AppCard>

      <AppCard
        title="Ajukan peminjaman"
        subtitle="Pengajuan akan berstatus menunggu persetujuan."
        icon="clipboard-list"
      >
        <AppInput
          label="Keperluan"
          icon="pen"
          placeholder="Contoh: seminar atau praktikum"
          value={keperluan}
          onChangeText={setKeperluan}
          onBlur={() => setTouched(true)}
          error={touched && formError && !keperluan.trim() ? formError : ''}
          maxLength={120}
        />
        <AppInput
          label="Jumlah peserta"
          icon="users"
          placeholder={`Maksimal ${room.kapasitas}`}
          value={jumlahPeserta}
          onChangeText={(value) => setJumlahPeserta(value.replace(/[^0-9]/g, ''))}
          onBlur={() => setTouched(true)}
          error={
            touched && formError && keperluan.trim() ? formError : ''
          }
          keyboardType="number-pad"
          maxLength={String(room.kapasitas).length}
        />
        <ErrorBanner message={error} />
        <AppButton
          title="Kirim pengajuan"
          icon="paper-plane"
          fullWidth
          loading={loading}
          disabled={loading}
          onPress={submit}
        />
      </AppCard>
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    content: {
      gap: SPACING.lg,
    },
    detail: {
      ...TYPOGRAPHY.body,
      color: colors.text,
    },
  });

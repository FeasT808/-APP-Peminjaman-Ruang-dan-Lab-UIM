import { useMemo, useState } from 'react';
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
import ErrorBanner from '../components/ErrorBanner';
import StateMessage from '../components/StateMessage';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import useRoomAvailability from '../hooks/useRoomAvailability';
import RoomBookingForm from './RoomBookingForm';
import { formatTanggal } from '../utils/format';
import { getDefaultRoomSlot, validateRoomSlot } from '../utils/roomSlot';
import { isJam, isTanggal } from '../utils/validators';

const JENIS_LABEL = {
  kelas: 'Ruang kelas',
  lab: 'Laboratorium',
  aula: 'Aula',
};

export default function RoomAvailabilityScreen({ navigation }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { profile } = useSession();
  const focused = useIsFocused();
  const [slot, setSlot] = useState(getDefaultRoomSlot);
  const [bookingRoom, setBookingRoom] = useState(null);
  const slotError = validateRoomSlot(
    slot.tanggal,
    slot.jamMulai,
    slot.jamSelesai,
  );
  const { rooms, status, error, refreshing, reload, refresh } =
    useRoomAvailability({
      ...slot,
      enabled: !slotError,
      focused,
    });

  const dateError = isTanggal(slot.tanggal);
  const startError = isJam(slot.jamMulai);
  const endError =
    isJam(slot.jamSelesai) ||
    (!isJam(slot.jamMulai) &&
    !isJam(slot.jamSelesai) &&
    slot.jamSelesai <= slot.jamMulai
      ? 'Jam selesai harus setelah jam mulai'
      : '');
  const timeHasNoError = !dateError && !startError && !endError;
  const startFutureError =
    timeHasNoError &&
    slotError === 'Waktu mulai harus di masa depan'
      ? slotError
      : '';

  const updateSlot = (field) => (value) =>
    setSlot((current) => ({ ...current, [field]: value }));

  const buildings = [...new Set((rooms ?? []).map((room) => room.gedung))];

  const renderRoom = (room) => {
    const available = room.dalam_jam_operasional && !room.sudah_dipesan;
    const badge = room.sudah_dipesan
      ? { label: 'Sudah dipesan', variant: 'warning' }
      : room.dalam_jam_operasional
        ? { label: 'Bisa dibooking', variant: 'success' }
        : { label: 'Di luar jam aktif', variant: 'neutral' };

    return (
      <AppCard
        key={room.id}
        title={room.nama}
        subtitle={`${JENIS_LABEL[room.jenis] ?? room.jenis} · maksimal ${
          room.kapasitas
        } orang`}
        icon="door-open"
        right={<AppBadge label={badge.label} variant={badge.variant} />}
      >
        <Text style={styles.roomLocation}>{room.lokasi}</Text>
        {available && profile.role !== 'admin' ? (
          <AppButton
            title="Ajukan peminjaman"
            icon="calendar-plus"
            onPress={() => setBookingRoom(room)}
          />
        ) : null}
      </AppCard>
    );
  };

  const renderRoomSection = (title, items) =>
    items.length ? (
      <View style={styles.roomSection} key={title}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {items.map(renderRoom)}
      </View>
    ) : null;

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
      <View style={styles.heading}>
        <Text style={styles.eyebrow}>PEMINJAMAN RUANG & LAB</Text>
        <Text style={styles.title}>Halo, {profile.nama}</Text>
        <Text style={styles.description}>
          Pilih hari dan waktu untuk melihat ruang yang tersedia.
        </Text>
      </View>

      <AppCard
        title="Cek ketersediaan"
        subtitle="Status diperbarui otomatis setiap 30 detik."
        icon="calendar-check"
      >
        <AppInput
          label="Tanggal (YYYY-MM-DD)"
          icon="calendar-days"
          value={slot.tanggal}
          onChangeText={updateSlot('tanggal')}
          error={dateError}
          autoCapitalize="none"
          maxLength={10}
        />
        <View style={styles.timeFields}>
          <AppInput
            label="Jam mulai (HH.MM)"
            icon="clock"
            value={slot.jamMulai}
            onChangeText={updateSlot('jamMulai')}
            error={startError || startFutureError}
            keyboardType="numbers-and-punctuation"
            autoCapitalize="none"
            maxLength={5}
            style={styles.timeField}
          />
          <AppInput
            label="Jam selesai (HH.MM)"
            icon="clock"
            value={slot.jamSelesai}
            onChangeText={updateSlot('jamSelesai')}
            error={endError}
            keyboardType="numbers-and-punctuation"
            autoCapitalize="none"
            maxLength={5}
            style={styles.timeField}
          />
        </View>
      </AppCard>

      {bookingRoom ? (
        <RoomBookingForm
          profile={profile}
          room={bookingRoom}
          {...slot}
          onCancel={() => setBookingRoom(null)}
          onBooked={refresh}
        />
      ) : (
        <>
          <ErrorBanner message={status === 'success' ? error : ''} />
          {slotError ? (
            <StateMessage
              icon="calendar-xmark"
              title="Periksa format jadwal"
              message={slotError}
            />
          ) : status === 'loading' ? (
            <View style={styles.loading}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={styles.description}>
                Memeriksa ruang untuk {formatTanggal(slot.tanggal)}...
              </Text>
            </View>
          ) : status === 'error' ? (
            <StateMessage
              tone="danger"
              icon="wifi"
              title="Gagal memeriksa ketersediaan"
              message={error}
              actionTitle="Coba Lagi"
              actionIcon="rotate-right"
              onAction={reload}
            />
          ) : status === 'idle' ? null : rooms.length === 0 ? (
            <StateMessage
              icon="door-closed"
              title="Belum ada ruang aktif"
              message="Admin dapat menambahkan ruang melalui tab Kelola Ruang."
            />
          ) : (
            <>
              {buildings.map((building) => {
                const items = rooms.filter((room) => room.gedung === building);
                const available = items.filter(
                  (room) =>
                    room.dalam_jam_operasional && !room.sudah_dipesan,
                );
                const unavailable = items.filter(
                  (room) =>
                    !room.dalam_jam_operasional || room.sudah_dipesan,
                );

                return (
                  <View key={building} style={styles.buildingSection}>
                    <Text style={styles.buildingTitle}>{building}</Text>
                    {renderRoomSection('Bisa dibooking', available)}
                    {renderRoomSection(
                      'Tidak tersedia pada waktu ini',
                      unavailable,
                    )}
                  </View>
                );
              })}
              {profile.role === 'admin' ? (
                <AppButton
                  title="Kelola ruang"
                  icon="gear"
                  variant="outline"
                  onPress={() => navigation.navigate('Kelola Ruang')}
                />
              ) : null}
            </>
          )}
        </>
      )}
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
    timeFields: {
      flexDirection: 'row',
      gap: SPACING.md,
    },
    timeField: {
      flex: 1,
    },
    loading: {
      alignItems: 'center',
      gap: SPACING.md,
      paddingVertical: SPACING.xxl,
    },
    buildingSection: {
      gap: SPACING.md,
    },
    buildingTitle: {
      ...TYPOGRAPHY.heading,
      color: colors.dark,
    },
    roomSection: {
      gap: SPACING.md,
    },
    sectionTitle: {
      ...TYPOGRAPHY.label,
      color: colors.muted,
    },
    roomLocation: {
      ...TYPOGRAPHY.body,
      color: colors.text,
    },
  });

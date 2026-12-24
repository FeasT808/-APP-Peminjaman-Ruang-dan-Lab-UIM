import { useCallback, useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppBadge from '../components/AppBadge';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import ErrorBanner from '../components/ErrorBanner';
import StateMessage from '../components/StateMessage';
import { getRoomTypeIcon } from '../constants/roomTypes';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import { getManagedRooms, saveRoom } from '../services/rooms';
import { getErrorMessage } from '../utils/errorMessage';
import { isJam } from '../utils/validators';

const HARI = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];
const JENIS = [
  { value: 'kelas', label: 'Kelas' },
  { value: 'lab', label: 'Laboratorium' },
  { value: 'aula', label: 'Aula' },
];
const KAMPUS = ['Kampus 1 Sekar Kemuning', 'Kampus 2 Maja Asem'];

const roomForm = (room) => {
  const hours = room?.ruang_jam_operasional ?? [];
  return {
    id: room?.id ?? null,
    nama: room?.nama ?? '',
    kampus: room?.kampus ?? KAMPUS[0],
    jenis: room?.jenis ?? 'kelas',
    kapasitas: room ? String(room.kapasitas) : '',
    lokasi: room?.lokasi ?? '',
    aktif: room?.aktif ?? true,
    jadwal: HARI.map((label, hari) => {
      const match = hours.find((item) => item.hari === hari);
      return {
        hari,
        label,
        aktif: Boolean(match),
        jam_buka: match?.jam_buka?.slice(0, 5).replace(':', '.') ?? '08.00',
        jam_tutup: match?.jam_tutup?.slice(0, 5).replace(':', '.') ?? '17.00',
      };
    }),
  };
};

function roomHoursText(room) {
  return (room.ruang_jam_operasional ?? [])
    .map(
      (item) =>
        `${HARI[item.hari]} ${item.jam_buka.slice(0, 5).replace(':', '.')}–${item.jam_tutup
          .slice(0, 5)
          .replace(':', '.')}`,
    )
    .join(' · ');
}

function RoomForm({ room, onCancel, onSaved }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [form, setForm] = useState(() => roomForm(room));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const update = (field) => (value) =>
    setForm((current) => ({ ...current, [field]: value }));
  const updateSchedule = (index, field, value) =>
    setForm((current) => ({
      ...current,
      jadwal: current.jadwal.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));

  const submit = async () => {
    setError('');
    if (!form.nama.trim() || !form.lokasi.trim()) {
      setError('Nama ruang dan lokasi wajib diisi.');
      return;
    }
    if (!Number.isInteger(Number(form.kapasitas)) || Number(form.kapasitas) < 1) {
      setError('Kapasitas maksimum harus berupa angka lebih dari 0.');
      return;
    }

    const jadwal = form.jadwal.filter((item) => item.aktif);
    if (!jadwal.length) {
      setError('Pilih setidaknya satu hari dan jam operasional.');
      return;
    }
    for (const item of jadwal) {
      if (isJam(item.jam_buka) || isJam(item.jam_tutup)) {
        setError(`Isi jam buka dan tutup hari ${item.label} dengan format HH.MM.`);
        return;
      }
      if (item.jam_tutup <= item.jam_buka) {
        setError(`Jam tutup hari ${item.label} harus setelah jam buka.`);
        return;
      }
    }

    setSaving(true);
    try {
      await saveRoom({
        ...form,
        kapasitas: Number(form.kapasitas),
        jadwal,
      });
      await onSaved();
    } catch (saveError) {
      setError(
        getErrorMessage(
          saveError,
          'Data ruang gagal disimpan. Periksa koneksi lalu coba lagi.',
        ),
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.content}>
      <AppButton
        title="Kembali ke daftar ruang"
        icon="arrow-left"
        variant="ghost"
        onPress={onCancel}
      />
      <AppCard
        title={room ? 'Ubah detail ruang' : 'Tambah ruang'}
        subtitle="Isi kampus, kapasitas maksimum, dan jadwal mingguan."
        icon="building"
      >
        <AppInput
          label="Nama ruang"
          icon="door-open"
          placeholder="Contoh: Lab IoT"
          value={form.nama}
          onChangeText={update('nama')}
          maxLength={80}
        />

        <Text style={styles.label}>Kampus</Text>
        <View style={styles.optionRow}>
          {KAMPUS.map((kampus) => (
            <AppButton
              key={kampus}
              title={kampus}
              size="sm"
              variant={form.kampus === kampus ? 'primary' : 'outline'}
              onPress={() => update('kampus')(kampus)}
            />
          ))}
        </View>

        <Text style={styles.label}>Jenis ruang</Text>
        <View style={styles.optionRow}>
          {JENIS.map((jenis) => (
            <AppButton
              key={jenis.value}
              title={jenis.label}
              size="sm"
              variant={form.jenis === jenis.value ? 'primary' : 'outline'}
              onPress={() => update('jenis')(jenis.value)}
            />
          ))}
        </View>

        <AppInput
          label="Kapasitas maksimum (orang)"
          icon="users"
          placeholder="Contoh: 60"
          value={form.kapasitas}
          onChangeText={(value) =>
            update('kapasitas')(value.replace(/[^0-9]/g, ''))
          }
          keyboardType="number-pad"
          maxLength={4}
        />
        <AppInput
          label="Lokasi detail"
          icon="location-dot"
          placeholder="Contoh: Lantai 2"
          value={form.lokasi}
          onChangeText={update('lokasi')}
          maxLength={100}
        />

        <View style={styles.activeRow}>
          <View style={styles.activeText}>
            <Text style={styles.label}>Status ruang</Text>
            <Text style={styles.help}>
              Ruang nonaktif tidak muncul di katalog peminjaman.
            </Text>
          </View>
          <AppButton
            title={form.aktif ? 'Aktif' : 'Nonaktif'}
            size="sm"
            variant={form.aktif ? 'primary' : 'outline'}
            onPress={() => update('aktif')(!form.aktif)}
          />
        </View>
      </AppCard>

      <AppCard
        title="Jadwal operasional mingguan"
        subtitle="Atur jam buka dan tutup untuk setiap hari."
        icon="clock"
      >
        {form.jadwal.map((item, index) => (
          <View key={item.hari} style={styles.dayCard}>
            <View style={styles.dayHeader}>
              <Text style={styles.dayTitle}>{item.label}</Text>
              <AppButton
                title={item.aktif ? 'Buka' : 'Tutup'}
                size="sm"
                variant={item.aktif ? 'primary' : 'outline'}
                onPress={() =>
                  updateSchedule(index, 'aktif', !item.aktif)
                }
              />
            </View>
            {item.aktif ? (
              <View style={styles.timeRow}>
                <AppInput
                  label="Buka (HH.MM)"
                  icon="clock"
                  value={item.jam_buka}
                  onChangeText={(value) =>
                    updateSchedule(index, 'jam_buka', value)
                  }
                  keyboardType="numbers-and-punctuation"
                  maxLength={5}
                  style={styles.timeInput}
                />
                <AppInput
                  label="Tutup (HH.MM)"
                  icon="clock"
                  value={item.jam_tutup}
                  onChangeText={(value) =>
                    updateSchedule(index, 'jam_tutup', value)
                  }
                  keyboardType="numbers-and-punctuation"
                  maxLength={5}
                  style={styles.timeInput}
                />
              </View>
            ) : null}
          </View>
        ))}
      </AppCard>

      <ErrorBanner message={error} />
      <View style={styles.actionRow}>
        <AppButton
          title="Batal"
          variant="outline"
          onPress={onCancel}
          disabled={saving}
          style={styles.flex}
        />
        <AppButton
          title="Simpan ruang"
          icon="floppy-disk"
          onPress={submit}
          loading={saving}
          disabled={saving}
          style={styles.flex}
        />
      </View>
    </View>
  );
}

export default function AdminRoomsScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { profile } = useSession();
  const [rooms, setRooms] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    setStatus('loading');
    setError('');
    try {
      setRooms(await getManagedRooms());
      setStatus('success');
    } catch (loadError) {
      setError(
        getErrorMessage(
          loadError,
          'Daftar ruang gagal dimuat. Periksa koneksi lalu coba lagi.',
        ),
      );
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    const timeout = setTimeout(load, 0);
    return () => clearTimeout(timeout);
  }, [load]);

  const closeForm = () => {
    setShowForm(false);
    setSelectedRoom(null);
  };
  const handleSaved = async () => {
    closeForm();
    await load();
  };

  if (profile.role !== 'admin') {
    return (
      <StateMessage
        tone="danger"
        title="Akses khusus admin"
        message="Akun ini tidak memiliki izin untuk mengelola ruang."
      />
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      {showForm ? (
        <RoomForm
          key={selectedRoom?.id ?? 'new-room'}
          room={selectedRoom}
          onCancel={closeForm}
          onSaved={handleSaved}
        />
      ) : (
        <>
          <View style={styles.heading}>
            <Text style={styles.eyebrow}>PENGELOLAAN</Text>
            <Text style={styles.title}>Kelola ruang</Text>
            <Text style={styles.help}>
              Halo, {profile.nama}. Tambahkan atau perbarui fasilitas kampus.
            </Text>
          </View>
          <AppButton
            title="Tambah ruang"
            icon="plus"
            onPress={() => {
              setSelectedRoom(null);
              setShowForm(true);
            }}
          />
          {status === 'loading' ? (
            <Text style={styles.help}>Memuat daftar ruang...</Text>
          ) : status === 'error' ? (
            <StateMessage
              tone="danger"
              title="Daftar ruang gagal dimuat"
              message={error}
              actionTitle="Coba Lagi"
              actionIcon="rotate-right"
              onAction={load}
            />
          ) : rooms.length ? (
            rooms.map((room) => (
              <AppCard
                key={room.id}
                title={room.nama}
                subtitle={`${room.kampus} · maksimal ${room.kapasitas} orang`}
                icon={getRoomTypeIcon(room.jenis)}
                right={
                  <AppBadge
                    label={room.aktif ? 'Aktif' : 'Nonaktif'}
                    variant={room.aktif ? 'success' : 'neutral'}
                  />
                }
                onPress={() => {
                  setSelectedRoom(room);
                  setShowForm(true);
                }}
                accessibilityLabel={`Ubah detail ${room.nama}`}
              >
                <Text style={styles.roomDetail}>
                  {JENIS.find((item) => item.value === room.jenis)?.label ??
                    room.jenis}
                  {' · '}
                  {room.lokasi}
                </Text>
                <Text style={styles.roomDetail}>
                  {roomHoursText(room) || 'Belum ada jadwal operasional'}
                </Text>
              </AppCard>
            ))
          ) : (
            <StateMessage
              icon="door-closed"
              title="Belum ada ruang"
              message="Gunakan tombol Tambah ruang untuk memasukkan fasilitas kampus."
            />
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
    help: {
      ...TYPOGRAPHY.body,
      color: colors.muted,
    },
    label: {
      ...TYPOGRAPHY.label,
      color: colors.dark,
    },
    optionRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: SPACING.sm,
    },
    activeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: SPACING.md,
    },
    activeText: {
      flex: 1,
      gap: SPACING.xs,
    },
    dayCard: {
      gap: SPACING.sm,
      paddingVertical: SPACING.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    dayHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    dayTitle: {
      ...TYPOGRAPHY.label,
      color: colors.dark,
    },
    timeRow: {
      flexDirection: 'row',
      gap: SPACING.md,
    },
    timeInput: {
      flex: 1,
    },
    actionRow: {
      flexDirection: 'row',
      gap: SPACING.md,
    },
    flex: {
      flex: 1,
    },
    roomDetail: {
      ...TYPOGRAPHY.caption,
      color: colors.text,
    },
  });

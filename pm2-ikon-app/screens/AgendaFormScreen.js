// screens/AgendaFormScreen.js
// Container component: form tambah agenda. Data divalidasi di klien,
// dikirim lewat POST /agendas (addAgenda dari AgendaContext), lalu
// layar ditutup. Daftar di layar sebelumnya otomatis ikut diperbarui
// karena memakai state yang sama.

import { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import { useAgendaData } from '../contexts/AgendaContext';
import { isFormValid, validateAgenda } from '../utils/validators';
import { getErrorMessage } from '../utils/errorMessage';
import { SPACING } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';

const FORM_AWAL = {
  judul: '',
  tanggal: '',
  jam: '',
  lokasi: '',
  penyelenggara: '',
  deskripsi: '',
};

const SEMUA_DISENTUH = {
  judul: true,
  tanggal: true,
  jam: true,
  lokasi: true,
  penyelenggara: true,
  deskripsi: true,
};

export default function AgendaFormScreen({ navigation }) {
  const { addAgenda } = useAgendaData();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const [form, setForm] = useState(FORM_AWAL);
  const [touched, setTouched] = useState({});
  const [saving, setSaving] = useState(false);

  const errors = validateAgenda(form);
  const valid = isFormValid(errors);

  const ubah = (field) => (text) => {
    setForm((lama) => ({ ...lama, [field]: text }));
  };
  const sentuh = (field) => () => {
    setTouched((lama) => ({ ...lama, [field]: true }));
  };
  const errorOf = (field) => (touched[field] ? errors[field] : '');

  const simpan = async () => {
    setTouched(SEMUA_DISENTUH);
    if (!valid) return;

    setSaving(true);
    try {
      await addAgenda({
        judul: form.judul.trim(),
        tanggal: form.tanggal.trim(),
        jam: form.jam.trim(),
        lokasi: form.lokasi.trim(),
        penyelenggara: form.penyelenggara.trim(),
        deskripsi: form.deskripsi.trim(),
      });
      navigation.goBack();
    } catch (err) {
      Alert.alert('Gagal menyimpan', getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <AppCard
        title="Data Kegiatan"
        subtitle="Semua kolom wajib diisi"
        icon="calendar-plus"
      >
        <AppInput
          label="Judul Kegiatan"
          icon="heading"
          value={form.judul}
          onChangeText={ubah('judul')}
          onBlur={sentuh('judul')}
          error={errorOf('judul')}
          maxLength={80}
        />
        <AppInput
          label="Tanggal"
          icon="calendar-days"
          value={form.tanggal}
          onChangeText={ubah('tanggal')}
          onBlur={sentuh('tanggal')}
          error={errorOf('tanggal')}
          helper="Format YYYY-MM-DD, contoh 2026-12-05"
          maxLength={10}
          autoCapitalize="none"
        />
        <AppInput
          label="Jam"
          icon="clock"
          value={form.jam}
          onChangeText={ubah('jam')}
          onBlur={sentuh('jam')}
          error={errorOf('jam')}
          helper="Format HH.MM, contoh 08.30"
          maxLength={5}
          autoCapitalize="none"
        />
      </AppCard>

      <AppCard title="Penyelenggaraan" icon="location-dot">
        <AppInput
          label="Lokasi"
          icon="location-dot"
          value={form.lokasi}
          onChangeText={ubah('lokasi')}
          onBlur={sentuh('lokasi')}
          error={errorOf('lokasi')}
          maxLength={60}
        />
        <AppInput
          label="Penyelenggara"
          icon="users"
          value={form.penyelenggara}
          onChangeText={ubah('penyelenggara')}
          onBlur={sentuh('penyelenggara')}
          error={errorOf('penyelenggara')}
          maxLength={60}
        />
        <AppInput
          label="Deskripsi Singkat"
          icon="align-left"
          value={form.deskripsi}
          onChangeText={ubah('deskripsi')}
          onBlur={sentuh('deskripsi')}
          error={errorOf('deskripsi')}
          helper="Satu kalimat, minimal 10 karakter"
          maxLength={120}
        />
      </AppCard>

      <View style={styles.actionRow}>
        <AppButton
          title="Batal"
          variant="outline"
          style={styles.flex}
          onPress={() => navigation.goBack()}
        />
        <AppButton
          title={saving ? 'Menyimpan...' : 'Simpan'}
          icon="floppy-disk"
          loading={saving}
          style={styles.flex}
          onPress={simpan}
        />
      </View>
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
      paddingTop: SPACING.lg,
      paddingHorizontal: SPACING.lg,
      paddingBottom: SPACING.xxl,
      gap: SPACING.lg,
    },
    actionRow: {
      flexDirection: 'row',
      gap: SPACING.md,
    },
    flex: {
      flex: 1,
    },
  });

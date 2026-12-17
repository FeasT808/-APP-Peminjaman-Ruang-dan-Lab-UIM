// screens/EditProfileScreen.js
// Container component: form edit profil dengan validasi, disusun
// dari AppCard, AppInput, AppBadge, dan AppButton. Pertemuan 10:
// data dibaca dan disimpan lewat ProfileContext, lalu layar ditutup
// dengan navigation.goBack().
 
import { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import AppBadge from '../components/AppBadge';
import { isFormValid, validateProfile } from '../utils/validators';
import { getErrorMessage } from '../utils/errorMessage';
import { SPACING } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
import { useProfileData } from '../contexts/ProfileContext';
 
const SEMUA_DISENTUH = {
  name: true,
  npm: true,
  email: true,
  phone: true,
  password: true,
};
 
export default function EditProfileScreen({ navigation }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { profile, saveProfile } = useProfileData();
  // Isi awal form diambil dari data profil
  const [form, setForm] = useState({
    name: profile.name,
    npm: profile.npm,
    email: profile.email,
    phone: profile.phone,
    password: '',
  });
  // Kolom yang sudah pernah disentuh (agar error tidak muncul di awal)
  const [touched, setTouched] = useState({});
  const [saving, setSaving] = useState(false);
 
  // Error dihitung ulang dari isi form setiap kali layar dirender
  const errors = validateProfile(form);
  const valid = isFormValid(errors);
 
  const ubah = (field) => (text) => {
    setForm((lama) => ({ ...lama, [field]: text }));
  };
  const sentuh = (field) => () => {
    setTouched((lama) => ({ ...lama, [field]: true }));
  };
  const errorOf = (field) => (touched[field] ? errors[field] : '');
 
  const simpan = async () => {
    setTouched(SEMUA_DISENTUH); // tampilkan semua error
    if (!valid) return;
 
    // Kirim data ke server melalui onSave (PUT /profile)
    setSaving(true);
    try {
      await saveProfile({
        ...profile,
        name: form.name.trim(),
        npm: form.npm,
        email: form.email.trim(),
        phone: form.phone,
      });
      navigation.goBack();
      Alert.alert('Berhasil', 'Profil tersimpan di server.');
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
        title="Data Diri"
        subtitle="Sesuaikan dengan data di KTM"
        icon="user-pen"
        right={
          <AppBadge
            label={valid ? 'Valid' : 'Periksa'}
            variant={valid ? 'success' : 'warning'}
            icon={valid ? 'circle-check' : 'triangle-exclamation'}
            size="sm"
          />
        }
      >
        <AppInput
          label="Nama Lengkap"
          icon="user"
          value={form.name}
          onChangeText={ubah('name')}
          onBlur={sentuh('name')}
          error={errorOf('name')}
          maxLength={50}
          autoCapitalize="words"
        />
        <AppInput
          label="NPM"
          icon="id-card"
          value={form.npm}
          onChangeText={(teks) => ubah('npm')(teks.toUpperCase())}
          onBlur={sentuh('npm')}
          error={errorOf('npm')}
          maxLength={8}
          autoCapitalize="characters"
          autoCorrect={false}
        />
        <AppInput
          label="Program Studi"
          icon="graduation-cap"
          value={profile.prodi}
          editable={false}
          helper="Program studi tidak dapat diubah dari aplikasi"
        />
      </AppCard>
 
      <AppCard title="Kontak" icon="address-book">
        <AppInput
          label="Email"
          icon="envelope"
          value={form.email}
          onChangeText={ubah('email')}
          onBlur={sentuh('email')}
          error={errorOf('email')}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <AppInput
          label="Nomor HP"
          icon="phone"
          value={form.phone}
          onChangeText={ubah('phone')}
          onBlur={sentuh('phone')}
          error={errorOf('phone')}
          helper="Contoh: 0812-3456-7890"
          keyboardType="phone-pad"
        />
      </AppCard>
 
      <AppCard title="Keamanan" icon="lock">
        <AppInput
          label="Kata Sandi Baru"
          icon="key"
          value={form.password}
          onChangeText={ubah('password')}
          onBlur={sentuh('password')}
          error={errorOf('password')}
          helper="Kosongkan jika tidak ingin mengganti"
          secureTextEntry
          autoCapitalize="none"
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

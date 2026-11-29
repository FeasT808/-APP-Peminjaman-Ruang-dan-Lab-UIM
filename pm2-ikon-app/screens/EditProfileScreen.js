// screens/EditProfileScreen.js
// Container component: form edit profil dengan validasi, disusun
// dari AppCard, AppInput, AppBadge, dan AppButton. Data dikirim
// ke server melalui fungsi onSave dari App.js.
 
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import AppBadge from '../components/AppBadge';
import { isFormValid, validateProfile } from '../utils/validators';
import { getErrorMessage } from '../utils/errorMessage';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';
 
const SEMUA_DISENTUH = {
  name: true,
  nim: true,
  email: true,
  phone: true,
  password: true,
};
 
export default function EditProfileScreen({ profile, onCancel, onSave }) {
  // Isi awal form diambil dari data profil
  const [form, setForm] = useState({
    name: profile.name,
    nim: profile.nim,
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
      await onSave({
        ...profile,
        name: form.name.trim(),
        nim: form.nim,
        email: form.email.trim(),
        phone: form.phone,
      });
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
      <View style={styles.titleRow}>
        <AppButton
          icon="arrow-left"
          variant="ghost"
          size="sm"
          accessibilityLabel="Kembali"
          onPress={onCancel}
        />
        <Text style={styles.title}>Edit Profil</Text>
      </View>
 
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
          label="NIM"
          icon="id-card"
          value={form.nim}
          onChangeText={ubah('nim')}
          onBlur={sentuh('nim')}
          error={errorOf('nim')}
          maxLength={10}
          keyboardType="number-pad"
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
          onPress={onCancel}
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  title: {
    ...TYPOGRAPHY.title,
    color: COLORS.dark,
  },
  actionRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  flex: {
    flex: 1,
  },
});

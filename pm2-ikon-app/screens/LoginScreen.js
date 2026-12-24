// screens/LoginScreen.js
// Form masuk dan pendaftaran email melalui Supabase Auth.
 
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import ErrorBanner from '../components/ErrorBanner';
import IconCircle from '../components/IconCircle';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import { getErrorMessage } from '../utils/errorMessage';
import { isEmail, minLength, required } from '../utils/validators';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
 
export default function LoginScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { login, register, supabaseConfigError } = useSession();
 
  const [email, setEmail] = useState('');
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [notice, setNotice] = useState('');
 
  const namaError = isRegistering ? required(nama, 'Nama lengkap') : '';
  const emailError = required(email, 'Email') || isEmail(email);
  const passwordError =
    required(password, 'Kata sandi') ||
    (isRegistering ? minLength(password, 6, 'Kata sandi') : '');
  let confirmPasswordError = '';
  if (isRegistering) {
    confirmPasswordError =
      required(confirmPassword, 'Ulangi kata sandi') ||
      (password === confirmPassword ? '' : 'Kata sandi tidak sama');
  }
 
  const submit = async () => {
    setTouched(true);
    if (namaError || emailError || passwordError || confirmPasswordError) {
      return;
    }
    setLoading(true);
    setServerError('');
    setNotice('');
    try {
      if (isRegistering) {
        const needsEmailConfirmation = await register(email, password, nama);
        if (needsEmailConfirmation) {
          setNotice(
            'Jika pendaftaran berhasil, periksa email untuk tautan konfirmasi. Setelah dikonfirmasi, silakan masuk.',
          );
        }
      } else {
        await login(email, password);
      }
    } catch (error) {
      setServerError(
        getErrorMessage(
          error,
          isRegistering
            ? 'Pendaftaran gagal. Periksa data dan coba lagi.'
            : 'Gagal masuk. Periksa koneksi lalu coba lagi.',
        ),
      );
    } finally {
      setLoading(false);
    }
  };
 
  const toggleRegistration = () => {
    setIsRegistering((value) => !value);
    setConfirmPassword('');
    setTouched(false);
    setServerError('');
    setNotice('');
  };

  return (
    <View style={styles.screen}>
      {/* Tombol tema di pojok kanan atas, di luar ScrollView */}
      <AppButton
        icon={isDark ? 'sun' : 'moon'}
        variant="ghost"
        size="sm"
        accessibilityLabel="Ganti tema"
        onPress={toggleTheme}
        style={styles.themeButton}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logo}>
          <IconCircle icon="graduation-cap" diameter={88} size={36} />
        </View>
        <Text style={styles.title}>
          {isRegistering ? 'Daftar' : 'Masuk'}
        </Text>
        <Text style={styles.subtitle}>
          {isRegistering
            ? 'Daftar dengan nama lengkap, email, dan kata sandi.'
            : 'Masuk menggunakan email dan kata sandi.'}
        </Text>
 
        <ErrorBanner message={supabaseConfigError} />
        <ErrorBanner message={serverError} />
        {notice ? <Text style={styles.notice}>{notice}</Text> : null}
 
        {isRegistering ? (
          <AppInput
            label="Nama Lengkap"
            icon="user"
            placeholder="Nama sesuai identitas mahasiswa"
            value={nama}
            onChangeText={setNama}
            onBlur={() => setTouched(true)}
            error={touched ? namaError : ''}
            autoCapitalize="words"
            autoCorrect={false}
            maxLength={50}
          />
        ) : null}

        <AppInput
          label="Email"
          icon="envelope"
          placeholder="nama@kampus.ac.id"
          value={email}
          onChangeText={setEmail}
          onBlur={() => setTouched(true)}
          error={touched ? emailError : ''}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
        />

        <AppInput
          label="Kata sandi"
          icon="lock"
          placeholder="Kata sandi akun"
          value={password}
          onChangeText={setPassword}
          onBlur={() => setTouched(true)}
          helper={isRegistering ? 'Minimal 6 karakter' : ''}
          error={touched ? passwordError : ''}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry
        />

        {isRegistering ? (
          <AppInput
            label="Ulangi kata sandi"
            icon="lock"
            placeholder="Ketik ulang kata sandi"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            onBlur={() => setTouched(true)}
            error={touched ? confirmPasswordError : ''}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry
          />
        ) : null}
 
        <AppButton
          title={isRegistering ? 'Daftar' : 'Masuk'}
          icon={isRegistering ? 'user-plus' : 'right-to-bracket'}
          size="lg"
          fullWidth
          loading={loading}
          disabled={Boolean(supabaseConfigError)}
          onPress={submit}
        />
        <AppButton
          title={
            isRegistering
              ? 'Sudah punya akun? Masuk'
              : 'Belum punya akun? Daftar'
          }
          variant="ghost"
          fullWidth
          disabled={loading || Boolean(supabaseConfigError)}
          onPress={toggleRegistration}
        />
      </ScrollView>
    </View>
  );
}
 
const makeStyles = (colors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: SPACING.xl,
      paddingVertical: SPACING.xxl,
      gap: SPACING.lg,
    },
    themeButton: {
      position: 'absolute',
      top: 56,
      right: SPACING.lg,
      zIndex: 1,
    },
    title: {
      ...TYPOGRAPHY.title,
      color: colors.dark,
      textAlign: 'center',
    },
    subtitle: {
      ...TYPOGRAPHY.body,
      color: colors.muted,
      textAlign: 'center',
    },
    notice: {
      ...TYPOGRAPHY.body,
      color: colors.success,
      textAlign: 'center',
    },
    logo: {
      alignItems: 'center',
    },
  });

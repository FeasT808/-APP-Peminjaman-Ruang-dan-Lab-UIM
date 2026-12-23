// screens/LoginScreen.js
// Form masuk Supabase. Akun dibuat oleh admin melalui dashboard Supabase.
 
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import ErrorBanner from '../components/ErrorBanner';
import IconCircle from '../components/IconCircle';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import { getErrorMessage } from '../utils/errorMessage';
import { isEmail, required } from '../utils/validators';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
 
export default function LoginScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { login, supabaseConfigError } = useSession();
 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
 
  const emailError = required(email, 'Email') || isEmail(email);
  const passwordError = required(password, 'Kata sandi');
 
  const masuk = async () => {
    setTouched(true);
    if (emailError || passwordError) return;
    setLoading(true);
    setServerError('');
    try {
      await login(email, password);
    } catch (error) {
      setServerError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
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
        <Text style={styles.title}>Masuk</Text>
        <Text style={styles.subtitle}>
          Masuk menggunakan akun yang sudah dibuat di Supabase.
        </Text>
 
        <ErrorBanner message={supabaseConfigError} />
        <ErrorBanner message={serverError} />
 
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
          error={touched ? passwordError : ''}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry
        />
 
        <AppButton
          title="Masuk"
          icon="right-to-bracket"
          size="lg"
          fullWidth
          loading={loading}
          disabled={Boolean(supabaseConfigError)}
          onPress={masuk}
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
    logo: {
      alignItems: 'center',
    },
  });

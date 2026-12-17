// screens/LoginScreen.js
// Container component: form masuk (simulasi) dengan NPM. Fungsi login
// diambil dari SessionContext, sehingga layar lain langsung tahu
// siapa yang sedang masuk tanpa dikirimi props.
 
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import ErrorBanner from '../components/ErrorBanner';
import IconCircle from '../components/IconCircle';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import { getErrorMessage } from '../utils/errorMessage';
import { isNpm, required } from '../utils/validators';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
 
export default function LoginScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { login } = useSession();
 
  const [npm, setNpm] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
 
  // Validasi format NPM di HP sebelum bertanya ke server
  const npmError = required(npm, 'NPM') || isNpm(npm);
 
  const masuk = async () => {
    setTouched(true);
    if (npmError) return;
    setLoading(true);
    setServerError('');
    try {
      await login(npm);
      // Berhasil: App.js otomatis berganti ke halaman utama
    } catch (err) {
      setServerError(
        err.code === 'NPM_SALAH' ? err.message : getErrorMessage(err),
      );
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
          Gunakan NPM yang terdaftar pada server pm2-api.
        </Text>
 
        <ErrorBanner message={serverError} />
 
        <AppInput
          label="NPM"
          icon="id-card"
          placeholder="Contoh 623C0001"
          value={npm}
          onChangeText={(teks) => setNpm(teks.toUpperCase())}
          onBlur={() => setTouched(true)}
          error={touched ? npmError : ''}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={8}
        />
 
        <AppButton
          title="Masuk"
          icon="right-to-bracket"
          size="lg"
          fullWidth
          loading={loading}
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

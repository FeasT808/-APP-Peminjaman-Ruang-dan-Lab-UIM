import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import ErrorBanner from '../components/ErrorBanner';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { getErrorMessage } from '../utils/errorMessage';

export default function RoleHomeScreen({ profile }) {
  const { colors } = useTheme();
  const { logout } = useSession();
  const [error, setError] = useState('');
  const isAdmin = profile.role === 'admin';

  const keluar = async () => {
    setError('');
    try {
      await logout();
    } catch (logoutError) {
      setError(getErrorMessage(logoutError));
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.dark }]}>
        Peminjaman Ruang dan Lab
      </Text>
      <Text style={[styles.heading, { color: colors.dark }]}>
        {isAdmin ? 'Kerangka Admin' : 'Kerangka Mahasiswa'}
      </Text>
      <Text style={[styles.body, { color: colors.muted }]}>
        {profile.nama} · {isAdmin ? 'Admin' : 'Mahasiswa'}
      </Text>
      <Text style={[styles.body, { color: colors.muted }]}>
        Fondasi autentikasi dan pemisahan role siap. Fitur berikutnya akan
        dikembangkan bertahap.
      </Text>
      <ErrorBanner message={error} />
      <AppButton title="Keluar" icon="right-from-bracket" onPress={keluar} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    gap: SPACING.lg,
    padding: SPACING.xl,
  },
  title: {
    ...TYPOGRAPHY.title,
  },
  heading: {
    ...TYPOGRAPHY.heading,
  },
  body: {
    ...TYPOGRAPHY.body,
  },
});

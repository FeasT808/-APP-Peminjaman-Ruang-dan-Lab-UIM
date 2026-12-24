import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import StateMessage from '../components/StateMessage';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import { getErrorMessage } from '../utils/errorMessage';

export default function SessionIssueScreen() {
  const { colors } = useTheme();
  const { profileError, logout } = useSession();
  const [logoutError, setLogoutError] = useState('');

  const keluar = async () => {
    setLogoutError('');
    try {
      await logout();
    } catch (error) {
      setLogoutError(getErrorMessage(error));
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <StateMessage
        icon="database"
        title="Profil belum dapat dimuat"
        message={
          logoutError ||
          (profileError
            ? getErrorMessage(
                profileError,
                'Profil gagal dimuat. Periksa koneksi lalu coba lagi.',
              )
            : 'Periksa konfigurasi Supabase dan jalankan migrasi database.')
        }
        tone="danger"
        actionTitle="Keluar"
        actionIcon="right-from-bracket"
        onAction={keluar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
  },
});

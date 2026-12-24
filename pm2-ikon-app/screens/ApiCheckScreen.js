// screens/ApiCheckScreen.js
// Layar uji koneksi: memanggil REST API dengan fetch secara langsung
// dan menampilkan status serta isi respons JSON   apa adanya.
 
import { useMemo, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import AppBadge from '../components/AppBadge';
import { API_URL } from '../constants/api';
import { RADIUS, SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
import { getErrorMessage } from '../utils/errorMessage';
 
export default function ApiCheckScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [status, setStatus] = useState(null);
  const [hasil, setHasil] = useState('');
  const [loading, setLoading] = useState(false);
 
  const ambilData = async () => {
    setLoading(true);
    try {
      // 1. Kirim request GET ke endpoint /profile
      const response = await fetch(`${API_URL}/profile`);
      // 2. Ubah isi respons dari teks JSON menjadi objek JavaScript
      const data = await response.json();
      setStatus(response.status);
      setHasil(JSON.stringify(data, null, 2));
    } catch (err) {
      setStatus('Gagal');
      setHasil(getErrorMessage(err, 'Tidak dapat mengambil data. Coba lagi.'));
    } finally {
      setLoading(false);
    }
  };
 
  const berhasil = status === 200;
 
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Uji Koneksi API</Text>
      <AppCard
        title="GET /profile"
        subtitle={API_URL}
        icon="server"
        right={
          status ? (
            <AppBadge
              label={`Status ${status}`}
              variant={berhasil ? 'success' : 'danger'}
              size="sm"
            />
          ) : null
        }
      >
        <AppButton
          title={loading ? 'Mengambil...' : 'Ambil Data'}
          icon="cloud-arrow-down"
          loading={loading}
          fullWidth
          onPress={ambilData}
        />
      </AppCard>
      {hasil ? (
        <View style={styles.box}>
          <Text style={styles.code}>{hasil}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}
 
const makeStyles = (colors) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: 64,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.lg,
  },
  title: {
    ...TYPOGRAPHY.title,
    color: colors.dark,
  },
  box: {
    backgroundColor: colors.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: SPACING.lg,
  },
  code: {
    fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }),
    fontSize: 13,
    lineHeight: 20,
    color: colors.text,
  },
});

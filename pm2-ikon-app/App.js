// App.js
// Pertemuan 9: App.js kini hanya memasang Provider (state global),
// lalu memilih tampilan berdasarkan sesi: memuat, masuk, atau utama.
 
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { SessionProvider, useSession } from './contexts/SessionContext';
import LoginScreen from './screens/LoginScreen';
import MainApp from './navigation/MainApp';
 
export default function App() {
  return (
    <ThemeProvider>
      <SessionProvider>
        <Root />
      </SessionProvider>
    </ThemeProvider>
  );
}
 
// Root berada DI DALAM kedua Provider, sehingga boleh memakai
// useTheme dan useSession. App sendiri berada di luar Provider.
function Root() {
  const { colors, isDark } = useTheme();
  const { user, restoring } = useSession();
 
  let content = <MainApp />;
  if (restoring) {
    // Sesi lama sedang dibaca dari AsyncStorage
    content = (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  } else if (!user) {
    content = <LoginScreen />;
  }
 
  return (
    <>
      {content}
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </>
  );
}
 
const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

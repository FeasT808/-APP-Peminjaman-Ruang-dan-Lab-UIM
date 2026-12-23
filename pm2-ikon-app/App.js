// App.js
// Pertemuan 9: App.js kini hanya memasang Provider (state global),
// lalu memilih tampilan berdasarkan sesi: memuat, masuk, atau utama.
 
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { SessionProvider, useSession } from './contexts/SessionContext';
import LoginScreen from './screens/LoginScreen';
import RoleHomeScreen from './screens/RoleHomeScreen';
import SessionIssueScreen from './screens/SessionIssueScreen';
 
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
  const {
    session,
    profile,
    restoring,
    profileLoading,
    profileError,
  } = useSession();

  let content;
  if (
    restoring ||
    (session && (profileLoading || (!profile && !profileError)))
  ) {
    content = (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  } else if (!session) {
    content = <LoginScreen />;
  } else if (profileError || !profile) {
    content = <SessionIssueScreen />;
  } else {
    content = <RoleHomeScreen profile={profile} />;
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

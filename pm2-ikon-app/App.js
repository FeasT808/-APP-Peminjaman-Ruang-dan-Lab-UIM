// App.js
// Pertemuan 9 (tahap 2): memasang ThemeProvider di paling luar,
// sehingga semua layar di dalamnya dapat membaca tema.
 
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import MainApp from './navigation/MainApp';
 
export default function App() {
  return (
    <ThemeProvider>
      <Root />
    </ThemeProvider>
  );
}
 
// Root berada DI DALAM ThemeProvider, sehingga boleh memakai useTheme
function Root() {
  const { isDark } = useTheme();
 
  return (
    <>
      <MainApp />
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </>
  );
}

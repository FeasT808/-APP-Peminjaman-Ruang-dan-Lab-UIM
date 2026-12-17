// contexts/ThemeContext.js
// State global tema (terang atau gelap). Komponen mana pun dapat
// membaca warna aktif dengan useTheme(), tanpa props berantai.
 
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Appearance } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DARK_COLORS, LIGHT_COLORS } from '../constants/theme';
 
// 1. Membuat context. Nilai awal null menandai "belum ada Provider".
const ThemeContext = createContext(null);
 
// Kunci penyimpanan pilihan tema di AsyncStorage
const STORAGE_KEY = 'pm2:tema';
 
// 2. Provider: menyimpan state tema dan membagikannya ke anak-anaknya
export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('light');
 
  // Membaca pilihan tema terakhir saat aplikasi dibuka
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((tersimpan) => {
      if (tersimpan === 'light' || tersimpan === 'dark') {
        setMode(tersimpan);
      }
    });
  }, []);
 
  // Elemen asli HP (bar, keyboard, dialog) ikut tema aplikasi
  useEffect(() => {
    Appearance.setColorScheme(mode);
  }, [mode]);

  // Mengganti tema, lalu menyimpannya agar tetap dipakai esok hari
  const toggleTheme = useCallback(() => {
    const baru = mode === 'dark' ? 'light' : 'dark';
    setMode(baru);
    AsyncStorage.setItem(STORAGE_KEY, baru);
  }, [mode]);
 
  // useMemo: objek value hanya dibuat ulang jika mode berubah
  const value = useMemo(
    () => ({
      mode,
      isDark: mode === 'dark',
      colors: mode === 'dark' ? DARK_COLORS : LIGHT_COLORS,
      toggleTheme,
    }),
    [mode, toggleTheme],
  );
 
  return <ThemeContext value={value}>{children}</ThemeContext>;
}
 
// 3. Custom hook: cara singkat dan aman membaca ThemeContext
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme harus dipakai di dalam ThemeProvider');
  }
  return context;
}

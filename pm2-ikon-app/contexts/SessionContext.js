// contexts/SessionContext.js
// State global sesi pengguna: siapa yang sedang masuk, fungsi masuk
// (login), dan fungsi keluar (logout). Sesi disimpan di AsyncStorage
// sehingga pengguna tidak perlu masuk ulang setiap membuka aplikasi.
 
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getProfile } from '../services/api';
 
const SessionContext = createContext(null);
const STORAGE_KEY = 'pm2:sesi';
 
export function SessionProvider({ children }) {
  // user: data pengguna yang masuk, atau null jika belum masuk
  const [user, setUser] = useState(null);
  // restoring: true selama sesi lama dibaca dari AsyncStorage
  const [restoring, setRestoring] = useState(true);
 
  // Memulihkan sesi yang tersimpan saat aplikasi pertama dibuka
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((teks) => {
        if (teks) {
          setUser(JSON.parse(teks));
        }
      })
      .finally(() => setRestoring(false));
  }, []);
 
  // Masuk (simulasi): NIM dicocokkan dengan profil di REST API
  const login = useCallback(async (nim) => {
    const profile = await getProfile();
    if (profile.nim !== nim.trim()) {
      const error = new Error('NIM tidak terdaftar di server.');
      error.code = 'NIM_SALAH';
      throw error;
    }
    const sesi = {
      name: profile.name,
      nim: profile.nim,
      loginAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sesi));
    setUser(sesi);
  }, []);
 
  // Keluar: hapus sesi tersimpan dan kosongkan state
  const logout = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);
 
  const value = useMemo(
    () => ({ user, restoring, login, logout }),
    [user, restoring, login, logout],
  );
 
  return <SessionContext value={value}>{children}</SessionContext>;
}
 
export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession harus dipakai di dalam SessionProvider');
  }
  return context;
}

// contexts/FavoritContext.js
// State global daftar id agenda favorit. Disimpan di AsyncStorage
// agar tetap ada setelah aplikasi ditutup (pola sama dengan tema).

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FavoritContext = createContext(null);

// Kunci penyimpanan daftar id favorit di AsyncStorage
const STORAGE_KEY = 'pm2:favorit-agenda';

export function FavoritProvider({ children }) {
  const [ids, setIds] = useState([]);

  // Membaca favorit tersimpan saat aplikasi dibuka
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((tersimpan) => {
      if (tersimpan) {
        setIds(JSON.parse(tersimpan));
      }
    });
  }, []);

  // Menambah atau mencabut favorit, lalu menyimpan hasilnya
  const toggleFavorit = useCallback((id) => {
    setIds((lama) => {
      const baru = lama.includes(id)
        ? lama.filter((x) => x !== id)
        : [...lama, id];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(baru));
      return baru;
    });
  }, []);

  const value = useMemo(
    () => ({
      ids,
      isFavorit: (id) => ids.includes(id),
      toggleFavorit,
    }),
    [ids, toggleFavorit],
  );

  return <FavoritContext value={value}>{children}</FavoritContext>;
}

export function useFavorit() {
  const context = useContext(FavoritContext);
  if (!context) {
    throw new Error('useFavorit harus dipakai di dalam FavoritProvider');
  }
  return context;
}

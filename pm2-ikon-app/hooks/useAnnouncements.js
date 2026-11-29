// hooks/useAnnouncements.js
// Custom hook: daftar pengumuman dari REST API. Pertemuan 7: cukup
// memanggil useApi dengan fungsi getAnnouncements.
 
import useApi from './useApi';
import { getAnnouncements } from '../services/api';
 
export default function useAnnouncements() {
  const api = useApi(getAnnouncements);
  // Selama data belum ada, kembalikan array kosong agar aman dipakai
  return { ...api, items: api.data ?? [] };
}

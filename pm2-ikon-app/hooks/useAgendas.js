// hooks/useAgendas.js
// Custom hook: daftar agenda dari REST API. Sama seperti
// useAnnouncements, cukup memanggil useApi dengan fungsi dari
// services/api.js.

import useApi from './useApi';
import { getAgendas } from '../services/api';

export default function useAgendas() {
  const api = useApi(getAgendas);
  // Selama data belum ada, kembalikan array kosong agar aman dipakai
  return { ...api, items: api.data ?? [] };
}

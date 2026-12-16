import useApi from './useApi';
import { createAgenda, getAgendas } from '../services/api';

// Urutkan berdasarkan tanggal, lalu jam (format HH.MM)
function urutkan(daftar) {
  return [...daftar].sort((a, b) =>
    `${a.tanggal} ${a.jam}`.localeCompare(`${b.tanggal} ${b.jam}`),
  );
}

export default function useAgendas() {
  const api = useApi(getAgendas);
  // Selama data belum ada, kembalikan array kosong agar aman dipakai
  const items = api.data ?? [];

  // Kirim agenda baru ke server (POST), lalu masukkan balasan server
  // (yang sudah memiliki id) ke daftar tanpa memuat ulang semuanya
  const addAgenda = async (data) => {
    const created = await createAgenda(data);
    api.setData(urutkan([...items, created]));
    return created;
  };

  return { ...api, items, addAgenda };
}

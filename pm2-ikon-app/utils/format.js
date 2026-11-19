// utils/format.js
// Fungsi bantu untuk mengubah format data dari API agar mudah dibaca.
 
const BULAN = 'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split(' ');
 
// '2026-10-20' menjadi '20 Okt 2026'
export function formatTanggal(iso) {
  const [tahun, bulan, hari] = iso.split('-');
  return `${Number(hari)} ${BULAN[Number(bulan) - 1]} ${tahun}`;
}

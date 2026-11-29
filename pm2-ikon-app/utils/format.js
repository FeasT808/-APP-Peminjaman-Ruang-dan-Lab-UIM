// utils/format.js
// Fungsi bantu untuk mengubah format data dari API agar mudah dibaca.
 
const BULAN = 'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split(' ');
 
// '2026-10-20' menjadi '20 Okt 2026'
export function formatTanggal(iso) {
  const [tahun, bulan, hari] = iso.split('-');
  return `${Number(hari)} ${BULAN[Number(bulan) - 1]} ${tahun}`;
}
 
// Baru (Pertemuan 7): objek Date menjadi jam, misalnya '09.05'
export function formatJam(date) {
  const jam = String(date.getHours()).padStart(2, '0');
  const menit = String(date.getMinutes()).padStart(2, '0');
  return `${jam}.${menit}`;
}

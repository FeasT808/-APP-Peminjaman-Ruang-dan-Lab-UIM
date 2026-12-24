import { isJam, isTanggal } from './validators';

export function validateRoomSlot(tanggal, jamMulai, jamSelesai, now = new Date()) {
  const validationError =
    isTanggal(tanggal) ||
    isJam(jamMulai) ||
    isJam(jamSelesai) ||
    (jamSelesai <= jamMulai ? 'Jam selesai harus setelah jam mulai' : '');

  if (validationError) return validationError;

  const tanggalParts = tanggal.split('-').map(Number);
  const jamParts = jamMulai.split('.').map(Number);
  const [tahun, bulan, hari] = tanggalParts;
  const [jam, menit] = jamParts;
  const targetDate = tahun * 10000 + bulan * 100 + hari;
  const currentDate =
    now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const targetMinutes = jam * 60 + menit;
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  return targetDate < currentDate ||
    (targetDate === currentDate && targetMinutes <= currentMinutes)
    ? 'Waktu mulai harus di masa depan'
    : '';
}

export function toSqlTime(jam) {
  return jam.replace('.', ':');
}

export function getDefaultRoomSlot(now = new Date()) {
  const mulai = new Date(now);
  mulai.setSeconds(0, 0);
  mulai.setMinutes(mulai.getMinutes() + 30 - (mulai.getMinutes() % 30));

  const selesai = new Date(mulai.getTime() + 60 * 60 * 1000);
  if (
    selesai.getFullYear() !== mulai.getFullYear() ||
    selesai.getMonth() !== mulai.getMonth() ||
    selesai.getDate() !== mulai.getDate()
  ) {
    mulai.setDate(mulai.getDate() + 1);
    mulai.setHours(9, 0, 0, 0);
    selesai.setTime(mulai.getTime() + 60 * 60 * 1000);
  }

  const tanggal = [
    mulai.getFullYear(),
    String(mulai.getMonth() + 1).padStart(2, '0'),
    String(mulai.getDate()).padStart(2, '0'),
  ].join('-');
  const jam = (date) =>
    `${String(date.getHours()).padStart(2, '0')}.${String(
      date.getMinutes(),
    ).padStart(2, '0')}`;

  return { tanggal, jamMulai: jam(mulai), jamSelesai: jam(selesai) };
}

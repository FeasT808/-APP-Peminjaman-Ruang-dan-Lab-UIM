import { isJam, isTanggal } from './validators';

export function validateRoomSlot(tanggal, jamMulai, jamSelesai, now = new Date()) {
  return (
    isTanggal(tanggal) ||
    isJam(jamMulai) ||
    isJam(jamSelesai) ||
    (jamSelesai <= jamMulai ? 'Jam selesai harus setelah jam mulai' : '') ||
    (new Date(`${tanggal}T${jamMulai.replace('.', ':')}:00`) <= now
      ? 'Waktu mulai harus di masa depan'
      : '')
  );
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

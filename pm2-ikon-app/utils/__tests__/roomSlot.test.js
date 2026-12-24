import {
  getDefaultRoomSlot,
  toSqlTime,
  validateRoomSlot,
} from '../roomSlot';

describe('validasi slot ruang', () => {
  const now = new Date(2026, 11, 23, 10, 0, 0);

  test('menerima slot valid yang akan datang', () => {
    expect(
      validateRoomSlot('2026-12-23', '10.30', '11.30', now),
    ).toBe('');
  });

  test('menolak jam selesai yang tidak setelah jam mulai', () => {
    expect(
      validateRoomSlot('2026-12-23', '11.00', '11.00', now),
    ).toBe('Jam selesai harus setelah jam mulai');
  });

  test('menolak slot yang sudah lewat', () => {
    expect(
      validateRoomSlot('2026-12-23', '09.00', '10.00', now),
    ).toBe('Waktu mulai harus di masa depan');
  });

  test('menerima jadwal di tanggal berikutnya tanpa membandingkan jam lokal ke UTC', () => {
    expect(
      validateRoomSlot('2026-12-24', '08.00', '09.00', now),
    ).toBe('');
  });

  test('menolak waktu mulai pada menit yang sedang berjalan', () => {
    const nowWithSeconds = new Date(2026, 11, 23, 10, 30, 59);
    expect(
      validateRoomSlot(
        '2026-12-23',
        '10.30',
        '11.30',
        nowWithSeconds,
      ),
    ).toBe('Waktu mulai harus di masa depan');
  });

  test('menghasilkan default slot berikutnya dan format waktu database', () => {
    expect(getDefaultRoomSlot(now)).toEqual({
      tanggal: '2026-12-23',
      jamMulai: '10.30',
      jamSelesai: '11.30',
    });
    expect(toSqlTime('10.30')).toBe('10:30');
  });
});

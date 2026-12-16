// utils/__tests__/format.test.js
// Pengujian fungsi pemformat tanggal dan jam.

import { formatJam, formatTanggal } from '../format';

describe('formatTanggal', () => {
  test('mengubah ISO menjadi tanggal singkat', () => {
    expect(formatTanggal('2026-10-20')).toBe('20 Okt 2026');
  });

  test('menghapus angka nol di depan hari', () => {
    expect(formatTanggal('2026-01-05')).toBe('5 Jan 2026');
  });
});

describe('formatJam', () => {
  test('memberi angka nol di depan jam dan menit', () => {
    const date = new Date(2026, 0, 1, 9, 5);
    expect(formatJam(date)).toBe('09.05');
  });

  test('jam dua digit tetap utuh', () => {
    const date = new Date(2026, 0, 1, 18, 45);
    expect(formatJam(date)).toBe('18.45');
  });
});

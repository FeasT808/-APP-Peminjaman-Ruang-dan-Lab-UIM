// utils/__tests__/validators.test.js
// Tes pertama: memastikan Jest dan Babel berjalan dengan benar.

import { isJam } from '../validators';

describe('isJam', () => {
  test('jam yang benar mengembalikan string kosong', () => {
    expect(isJam('08.30')).toBe('');
  });

  test('format salah mengembalikan pesan error', () => {
    expect(isJam('8.30')).toBe('Format jam HH.MM, contoh 08.30');
  });
});

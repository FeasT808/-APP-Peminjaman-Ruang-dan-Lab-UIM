// constants/__tests__/api.test.js
// Memastikan alamat API dan jeda uji sesuai untuk build yang dirilis.

const ASLI = process.env.EXPO_PUBLIC_API_URL;

afterEach(() => {
  // Kembalikan variabel lingkungan dan muat ulang modul di tes lain
  if (ASLI === undefined) {
    delete process.env.EXPO_PUBLIC_API_URL;
  } else {
    process.env.EXPO_PUBLIC_API_URL = ASLI;
  }
  jest.resetModules();
});

describe('constants/api', () => {
  test('memakai EXPO_PUBLIC_API_URL jika variabel diisi', () => {
    process.env.EXPO_PUBLIC_API_URL = 'https://api.contoh.id';
    const { API_URL } = require('../api');
    expect(API_URL).toBe('https://api.contoh.id');
  });

  test('memakai alamat bawaan jika variabel kosong', () => {
    delete process.env.EXPO_PUBLIC_API_URL;
    const { API_URL } = require('../api');
    expect(API_URL).toBe('http://192.168.1.10:3000');
  });

  test('DEMO_DELAY harus 0 pada build yang diserahkan', () => {
    const { DEMO_DELAY } = require('../api');
    expect(DEMO_DELAY).toBe(0);
  });
});

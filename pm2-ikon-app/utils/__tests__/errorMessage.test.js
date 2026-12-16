// utils/__tests__/errorMessage.test.js
// Setiap jenis error teknis harus berubah menjadi pesan yang ramah.

import { getErrorMessage } from '../errorMessage';

function errorStatus(status) {
  const error = new Error('gagal');
  error.status = status;
  return error;
}

describe('getErrorMessage', () => {
  test('AbortError berarti server terlalu lama', () => {
    const error = new Error('dibatalkan');
    error.name = 'AbortError';
    expect(getErrorMessage(error)).toContain('terlalu lama');
  });

  test('status 404 berarti data tidak ditemukan', () => {
    expect(getErrorMessage(errorStatus(404))).toContain('tidak ditemukan');
  });

  test('status 500 berarti server bermasalah', () => {
    expect(getErrorMessage(errorStatus(500))).toContain('bermasalah');
  });

  test('status 400 menyebut kode status', () => {
    expect(getErrorMessage(errorStatus(400))).toContain('400');
  });

  test('TypeError berarti server tidak dapat dihubungi', () => {
    const pesan = getErrorMessage(new TypeError('Network request failed'));
    expect(pesan).toContain('Tidak dapat terhubung');
  });

  test('error lain memakai pesan umum', () => {
    expect(getErrorMessage(new Error('aneh'))).toContain('tidak terduga');
  });
});

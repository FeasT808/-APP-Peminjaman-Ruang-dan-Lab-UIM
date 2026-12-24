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

  test('status 400 meminta pengguna memeriksa isian', () => {
    expect(getErrorMessage(errorStatus(400))).toContain('Periksa isian');
  });

  test('kegagalan jaringan mendapat pesan ramah untuk koneksi terputus', () => {
    const pesan = getErrorMessage(new TypeError('Network request failed'));
    expect(pesan).toContain('Koneksi internet terputus');
  });

  test('kredensial masuk salah mendapat petunjuk yang sesuai', () => {
    const error = new Error('Invalid login credentials');
    error.code = 'invalid_credentials';
    expect(getErrorMessage(error)).toContain('Email atau kata sandi salah');
  });

  test('konflik jadwal peminjaman dijelaskan tanpa pesan database', () => {
    const error = new Error('conflicting key violates exclusion constraint');
    error.code = '23P01';
    expect(getErrorMessage(error)).toContain('Jadwal ruang bertabrakan');
  });

  test('jumlah peserta yang melebihi kapasitas dijelaskan', () => {
    expect(
      getErrorMessage(new Error('Jumlah peserta melebihi kapasitas ruang')),
    ).toContain('Jumlah peserta melebihi kapasitas ruang');
  });

  test('jam peminjaman di luar operasional dijelaskan', () => {
    expect(
      getErrorMessage(
        new Error('Waktu peminjaman berada di luar jam operasional ruang'),
      ),
    ).toContain('di luar jam operasional');
  });

  test('akses yang ditolak dijelaskan tanpa istilah kebijakan database', () => {
    const error = new Error('new row violates row-level security policy');
    error.code = '42501';
    expect(getErrorMessage(error)).toContain('tidak memiliki izin');
  });

  test('pesan fallback dapat menjelaskan operasi yang gagal', () => {
    expect(
      getErrorMessage(new Error('unexpected internal value'), 'Gagal memuat ruang.'),
    ).toBe('Gagal memuat ruang.');
  });

  test('error lain memakai pesan umum', () => {
    expect(getErrorMessage(new Error('aneh'))).toContain('tidak terduga');
  });
});

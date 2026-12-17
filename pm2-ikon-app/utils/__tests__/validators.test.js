// utils/__tests__/validators.test.js
// Pengujian unit untuk fungsi validasi. Setiap test mengikuti pola
// AAA: Arrange (siapkan data), Act (panggil fungsi), Assert (periksa).

import {
  isEmail,
  isFormValid,
  isJam,
  isNpm,
  isPhone,
  isTanggal,
  minLength,
  required,
  validateAgenda,
} from '../validators';

describe('required dan minLength', () => {
  test('required menolak teks yang hanya berisi spasi', () => {
    expect(required('   ', 'Judul')).toBe('Judul wajib diisi');
  });

  test('required menerima teks yang terisi', () => {
    expect(required('Rapat', 'Judul')).toBe('');
  });

  test('minLength menolak teks yang terlalu pendek', () => {
    const pesan = minLength('abc', 5, 'Judul');
    expect(pesan).toBe('Judul minimal 5 karakter');
  });
});

describe('isEmail dan isPhone', () => {
  test('isEmail menerima alamat yang benar', () => {
    expect(isEmail('mhs@mahardika.ac.id')).toBe('');
  });

  test('isEmail menolak alamat tanpa tanda @', () => {
    expect(isEmail('mhs.mahardika.ac.id')).not.toBe('');
  });

  test('isPhone mengabaikan tanda hubung', () => {
    expect(isPhone('0812-3456-7890')).toBe('');
  });

  test('isPhone menolak nomor yang tidak diawali 08', () => {
    expect(isPhone('+628123456789')).not.toBe('');
  });
});

describe('isNpm', () => {
  test.each(['623C0001', '999C9999'])('menerima %s', (npm) => {
    expect(isNpm(npm)).toBe('');
  });

  test.each(['9995556966', '623c0001', '623 C0001', '623C001'])(
    'menolak %s',
    (npm) => {
      expect(isNpm(npm)).not.toBe('');
    },
  );
});

describe('isTanggal', () => {
  test('menerima tanggal yang ada di kalender', () => {
    expect(isTanggal('2026-12-05')).toBe('');
  });

  test('menerima 29 Februari pada tahun kabisat', () => {
    expect(isTanggal('2028-02-29')).toBe('');
  });

  test('menolak 29 Februari pada tahun biasa', () => {
    expect(isTanggal('2026-02-29')).not.toBe('');
  });

  test('menolak 31 April', () => {
    expect(isTanggal('2026-04-31')).not.toBe('');
  });

  test('menolak bulan 13', () => {
    expect(isTanggal('2026-13-01')).not.toBe('');
  });

  test('menolak format selain YYYY-MM-DD', () => {
    expect(isTanggal('05-12-2026')).toContain('YYYY-MM-DD');
  });
});

describe('isJam', () => {
  test.each(['00.00', '08.30', '23.59'])('menerima %s', (jam) => {
    expect(isJam(jam)).toBe('');
  });

  test.each(['24.00', '8.30', '08:30', '12.60'])('menolak %s', (jam) => {
    expect(isJam(jam)).not.toBe('');
  });
});

describe('validateAgenda', () => {
  const formBenar = {
    judul: 'Seminar Nasional',
    tanggal: '2026-12-05',
    jam: '09.00',
    lokasi: 'Aula Utama',
    penyelenggara: 'Prodi Informatika',
    deskripsi: 'Seminar tentang pengembangan aplikasi mobile.',
  };

  test('form yang benar tidak menghasilkan error', () => {
    const errors = validateAgenda(formBenar);
    expect(isFormValid(errors)).toBe(true);
  });

  test('form kosong menghasilkan error pada semua kolom', () => {
    const kosong = {
      judul: '',
      tanggal: '',
      jam: '',
      lokasi: '',
      penyelenggara: '',
      deskripsi: '',
    };
    const errors = validateAgenda(kosong);
    expect(isFormValid(errors)).toBe(false);
    expect(Object.values(errors).every(Boolean)).toBe(true);
  });

  test('satu kolom salah hanya menandai kolom itu', () => {
    const errors = validateAgenda({ ...formBenar, jam: '25.00' });
    expect(errors.jam).not.toBe('');
    expect(errors.judul).toBe('');
    expect(errors.tanggal).toBe('');
  });
});

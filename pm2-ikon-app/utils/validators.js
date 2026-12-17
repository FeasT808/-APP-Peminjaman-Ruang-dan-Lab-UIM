// utils/validators.js
// Kumpulan fungsi validasi. Setiap fungsi mengembalikan pesan error
// (string), atau string kosong '' jika nilainya valid.
 
export function required(value, label) {
  return value.trim() ? '' : `${label} wajib diisi`;
}
 
export function minLength(value, min, label) {
  const ok = value.trim().length >= min;
  return ok ? '' : `${label} minimal ${min} karakter`;
}
 
export function isEmail(value) {
  const pola = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pola.test(value.trim()) ? '' : 'Format email tidak valid';
}
 
// NPM: 3 angka, 1 huruf kapital, 4 angka, contoh 623C0001
export function isNpm(value) {
  const pola = /^[0-9]{3}[A-Z][0-9]{4}$/;
  return pola.test(value) ? '' : 'Format NPM salah, contoh 623C0001';
}
 
export function isPhone(value) {
  // Tanda hubung dan spasi diabaikan: 0812-3456-7890 tetap valid
  const angka = value.replace(/[^0-9]/g, '');
  const pola = /^08[0-9]{8,11}$/;
  return pola.test(angka) ? '' : 'Nomor HP diawali 08, 10-13 digit';
}
 
// Memvalidasi seluruh isian form profil sekaligus.
// Operator || mengambil pesan error pertama yang tidak kosong.
export function validateProfile(form) {
  return {
    name: required(form.name, 'Nama') || minLength(form.name, 3, 'Nama'),
    npm: required(form.npm, 'NPM') || isNpm(form.npm),
    email: required(form.email, 'Email') || isEmail(form.email),
    phone: required(form.phone, 'Nomor HP') || isPhone(form.phone),
    password: form.password
      ? minLength(form.password, 8, 'Kata sandi')
      : '',
  };
}
 
// Form valid jika semua pesan error kosong
export function isFormValid(errors) {
  return Object.values(errors).every((pesan) => pesan === '');
}

// Tanggal harus berformat YYYY-MM-DD dan benar-benar ada di kalender
export function isTanggal(value) {
  const teks = value.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(teks)) {
    return 'Format tanggal YYYY-MM-DD, contoh 2026-12-05';
  }
  const tanggal = new Date(`${teks}T00:00:00Z`);
  if (Number.isNaN(tanggal.getTime())) {
    return 'Tanggal tidak ada di kalender';
  }
  // Tanggal 2026-02-31 akan bergeser ke Maret, jadi dibandingkan balik
  const sama = tanggal.toISOString().slice(0, 10) === teks;
  return sama ? '' : 'Tanggal tidak ada di kalender';
}

// Jam berformat HH.MM (24 jam), contoh 08.30
export function isJam(value) {
  const pola = /^([01][0-9]|2[0-3])\.[0-5][0-9]$/;
  return pola.test(value.trim()) ? '' : 'Format jam HH.MM, contoh 08.30';
}

// Memvalidasi seluruh isian form agenda sekaligus
export function validateAgenda(form) {
  return {
    judul:
      required(form.judul, 'Judul') || minLength(form.judul, 5, 'Judul'),
    tanggal: required(form.tanggal, 'Tanggal') || isTanggal(form.tanggal),
    jam: required(form.jam, 'Jam') || isJam(form.jam),
    lokasi: required(form.lokasi, 'Lokasi'),
    penyelenggara: required(form.penyelenggara, 'Penyelenggara'),
    deskripsi:
      required(form.deskripsi, 'Deskripsi') ||
      minLength(form.deskripsi, 10, 'Deskripsi'),
  };
}
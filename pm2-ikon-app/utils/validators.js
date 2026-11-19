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
 
export function isDigits(value, length, label) {
  const pola = new RegExp(`^[0-9]{${length}}$`);
  return pola.test(value) ? '' : `${label} harus ${length} digit angka`;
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
    nim: required(form.nim, 'NIM') || isDigits(form.nim, 10, 'NIM'),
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
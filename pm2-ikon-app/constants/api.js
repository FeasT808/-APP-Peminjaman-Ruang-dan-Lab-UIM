// constants/api.js
// Alamat server REST API. Pertemuan 14: nilainya dibaca dari variabel
// lingkungan EXPO_PUBLIC_API_URL, sehingga alamat berbeda untuk
// pengembangan (file .env) dan untuk build (eas.json) tanpa mengubah
// kode. Jika variabel tidak diisi, dipakai alamat bawaan di bawah.

// HP dan laptop harus terhubung ke jaringan Wi-Fi yang sama.
// Jangan memakai localhost: di HP, localhost berarti HP itu sendiri.
const ALAMAT_BAWAAN = 'http://192.168.1.10:3000';

// Penulisan process.env.EXPO_PUBLIC_API_URL harus utuh, karena Expo
// mengganti teks ini dengan nilainya saat aplikasi dibundel.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? ALAMAT_BAWAAN;

// Baru (Pertemuan 7): batas waktu request dalam milidetik
export const TIMEOUT = 8000;

// Baru (Pertemuan 7): jeda buatan untuk menguji tampilan loading.
// Isi 2000 saat menguji, kembalikan ke 0 setelah selesai.
// Pertemuan 14: wajib 0 pada build yang diserahkan.
export const DEMO_DELAY = 0;

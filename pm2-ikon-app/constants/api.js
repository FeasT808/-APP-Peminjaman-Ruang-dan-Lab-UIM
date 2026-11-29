// constants/api.js
// Alamat server REST API. Ganti dengan alamat IP laptop Anda
// (lihat dengan ipconfig di Windows atau ifconfig di macOS/Linux).
 
// HP dan laptop harus terhubung ke jaringan Wi-Fi yang sama.
// Jangan memakai localhost: di HP, localhost berarti HP itu sendiri.
export const API_URL = 'http://0.0.0.0:3000';
 
// Baru (Pertemuan 7): batas waktu request dalam milidetik
export const TIMEOUT = 8000;
 
// Baru (Pertemuan 7): jeda buatan untuk menguji tampilan loading.
// Isi 2000 saat menguji, kembalikan ke 0 setelah selesai.
export const DEMO_DELAY = 0;

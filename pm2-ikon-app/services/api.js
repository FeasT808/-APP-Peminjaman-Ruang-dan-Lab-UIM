// services/api.js
// Lapisan layanan (service layer): semua komunikasi dengan REST API
// dikumpulkan di sini, sehingga layar tidak perlu tahu detail URL.
// Pertemuan 7: ditambah batas waktu (timeout), kode status pada
// error, dan jeda buatan untuk pengujian.
 
import { API_URL, DEMO_DELAY, TIMEOUT } from '../constants/api';
 
const tunggu = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
 
// Fungsi umum untuk mengirim request dan membaca respons JSON
async function request(endpoint, options = {}) {
  // AbortController membatalkan request yang melewati batas waktu
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
 
  try {
    // Jeda buatan untuk pengujian (ikut dihitung dalam batas waktu)
    if (DEMO_DELAY > 0) {
      await tunggu(DEMO_DELAY);
    }
 
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
      signal: controller.signal,
    });
 
    // fetch tidak melempar error untuk status 404 atau 500,
    // jadi status respons diperiksa sendiri dan disimpan di error
    if (!response.ok) {
      const error = new Error(
        `Request gagal dengan status ${response.status}`,
      );
      error.status = response.status;
      throw error;
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
 
// GET /profile: mengambil data profil
export function getProfile() {
  return request('/profile');
}
 
// PUT /profile: mengganti seluruh data profil
export function updateProfile(data) {
  return request('/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}
 
// GET /announcements: mengambil daftar pengumuman, terbaru di atas
export function getAnnouncements() {
  return request('/announcements?_sort=-tanggal');
}

// GET /agendas: mengambil daftar agenda, tanggal terdekat di atas
export function getAgendas() {
  return request('/agendas?_sort=tanggal');
}

// POST /agendas: menambah satu agenda, server membalas dengan data
// lengkap termasuk id yang dibuat server
export function createAgenda(data) {
  return request('/agendas', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

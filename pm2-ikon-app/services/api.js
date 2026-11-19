// services/api.js
// Lapisan layanan (service layer): semua komunikasi dengan REST API
// dikumpulkan di sini, sehingga layar tidak perlu tahu detail URL.
 
import { API_URL } from '../constants/api';
 
// Fungsi umum untuk mengirim request dan membaca respons JSON
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
 
  // fetch tidak melempar error untuk status 404 atau 500,
  // jadi status respons harus diperiksa sendiri
  if (!response.ok) {
    throw new Error(`Request gagal dengan status ${response.status}`);
  }
  return response.json();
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

// services/api.js (versi axios)
// Fungsi yang sama dengan versi fetch, ditulis memakai pustaka axios.
 
import axios from 'axios';
import { API_URL } from '../constants/api';
 
// Instance axios dengan alamat dasar dan batas waktu 10 detik
const client = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});
 
// axios otomatis mengubah respons menjadi objek (response.data)
// dan otomatis melempar error untuk status 4xx dan 5xx
export async function getProfile() {
  const response = await client.get('/profile');
  return response.data;
}
 
export async function updateProfile(data) {
  const response = await client.put('/profile', data);
  return response.data;
}
 
export async function getAnnouncements() {
  const response = await client.get('/announcements', {
    params: { _sort: '-tanggal' },
  });
  return response.data;
}

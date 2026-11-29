// hooks/useProfile.js
// Custom hook: data profil dari REST API. Pertemuan 7: memakai
// useApi sehingga otomatis mendukung loading, error, dan refresh.
 
import useApi from './useApi';
import { getProfile, updateProfile } from '../services/api';
 
export default function useProfile() {
  const api = useApi(getProfile);
 
  // Mengirim data baru ke server, lalu menyimpan balasan server
  const saveProfile = async (data) => {
    const updated = await updateProfile(data);
    api.setData(updated);
  };
 
  return { ...api, profile: api.data, saveProfile };
}

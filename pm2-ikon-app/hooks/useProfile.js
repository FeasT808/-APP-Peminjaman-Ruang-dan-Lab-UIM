// hooks/useProfile.js
// Custom hook: mengambil dan menyimpan data profil melalui REST API.
 
import { useEffect, useState } from 'react';
import { getProfile, updateProfile } from '../services/api';
 
export default function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    // Fungsi async dibuat di dalam useEffect, lalu langsung dipanggil
    const muatProfil = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    muatProfil();
  }, []);
 
  // Mengirim data baru ke server, lalu menyimpan balasan server
  const saveProfile = async (data) => {
    const updated = await updateProfile(data);
    setProfile(updated);
  };
 
  return { profile, loading, error, saveProfile };
}

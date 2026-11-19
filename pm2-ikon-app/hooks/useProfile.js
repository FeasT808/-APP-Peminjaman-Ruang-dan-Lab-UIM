// hooks/useProfile.js
// Custom hook: logic pengambilan dan penyimpanan data profil.
 
import { useEffect, useState } from 'react';
 
export default function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    // Simulasi mengambil data selama 1 detik.
    // Pada Pertemuan 6, bagian ini diganti pengambilan data REST API.
    const timer = setTimeout(() => {
      setProfile({
        name: 'Ahmad Ngiliyun',
        nim: '999C9999',
        prodi: 'Informatika',
        email: 'ahmad@ngiliyun.my.id',
        phone: '0812-3456-7890',
        status: 'Aktif',
      });
      setLoading(false);
    }, 1000);
 
    return () => clearTimeout(timer);
  }, []);
 
  // Baru (Pertemuan 5): menyimpan data hasil form Edit Profil
  const saveProfile = (data) => {
    setProfile(data);
  };
 
  return { profile, loading, saveProfile };
}
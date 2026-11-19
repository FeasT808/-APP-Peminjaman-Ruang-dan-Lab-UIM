import { useEffect, useState } from "react";

export default function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi mengambil data selama 1 detik.
    // Pada Pertemuan 6, bagian ini diganti pengambilan data REST API.
    const timer = setTimeout(() => {
      setProfile({
        name: "Ahmad Mahasiswa",
        nim: "2301010001",
        prodi: "Informatika",
        email: "ahmad@example.com",
        phone: "0812-3456-7890",
      });
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return { profile, loading };
}

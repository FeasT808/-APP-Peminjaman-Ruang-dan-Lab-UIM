// hooks/useAnnouncements.js
// Custom hook: mengambil daftar pengumuman dari REST API.
 
import { useEffect, useState } from 'react';
import { getAnnouncements } from '../services/api';
 
export default function useAnnouncements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    const muat = async () => {
      try {
        const data = await getAnnouncements();
        setItems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    muat();
  }, []);
 
  return { items, loading, error };
}

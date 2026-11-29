// hooks/useApi.js
// Custom hook reusable: mengelola state data dari REST API
// (loading, success, error), muat ulang, dan pull-to-refresh.
 
import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../utils/errorMessage';
 
// fetcher: fungsi dari services/api.js, misalnya getAnnouncements
export default function useApi(fetcher) {
  const [data, setData] = useState(null);
  // status: 'loading' | 'success' | 'error'
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [updatedAt, setUpdatedAt] = useState(null);
 
  // mode 'load': tampilkan loading penuh (data lama disembunyikan)
  // mode 'refresh': data lama tetap tampil, hanya indikator di atas
  const load = useCallback(
    async (mode = 'load') => {
      if (mode === 'refresh') {
        setRefreshing(true);
      } else {
        setStatus('loading');
      }
      setError(null);
 
      try {
        const result = await fetcher();
        setData(result);
        setStatus('success');
        setUpdatedAt(new Date());
      } catch (err) {
        setError(getErrorMessage(err));
        // Jika refresh gagal, data lama tetap ditampilkan
        if (mode !== 'refresh') {
          setStatus('error');
        }
      } finally {
        setRefreshing(false);
      }
    },
    [fetcher],
  );
 
  // Ambil data sekali saat komponen pertama kali tampil
  useEffect(() => {
    load();
  }, [load]);
 
  return {
    data,
    setData,
    status,
    error,
    refreshing,
    updatedAt,
    reload: () => load('load'),
    refresh: () => load('refresh'),
  };
}

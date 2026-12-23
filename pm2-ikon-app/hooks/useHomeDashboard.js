import { useCallback, useEffect, useState } from 'react';
import { getHomeDashboard } from '../services/dashboard';

export default function useHomeDashboard(userId, role) {
  const [dashboard, setDashboard] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(
    async (mode = 'load') => {
      if (mode === 'refresh') {
        setRefreshing(true);
      } else {
        setStatus('loading');
      }
      setError('');

      try {
        const result = await getHomeDashboard(userId, role);
        setDashboard(result);
        setStatus('success');
      } catch (loadError) {
        setError(loadError.message || 'Gagal memuat ringkasan dashboard.');
        if (mode !== 'refresh') setStatus('error');
      } finally {
        setRefreshing(false);
      }
    },
    [userId, role],
  );

  useEffect(() => {
    load();
  }, [load]);

  return {
    dashboard,
    status,
    error,
    refreshing,
    reload: () => load('load'),
    refresh: () => load('refresh'),
  };
}

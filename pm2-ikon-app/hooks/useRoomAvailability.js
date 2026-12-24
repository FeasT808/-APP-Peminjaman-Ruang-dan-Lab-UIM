import { useCallback, useEffect, useRef, useState } from 'react';
import { getRoomAvailability } from '../services/rooms';
import { getErrorMessage } from '../utils/errorMessage';

const EMPTY_STATE = {
  key: '',
  rooms: null,
  status: 'idle',
  error: '',
  refreshing: false,
};

export default function useRoomAvailability({
  tanggal,
  jamMulai,
  jamSelesai,
  enabled,
  focused,
}) {
  const [state, setState] = useState(EMPTY_STATE);
  const requestId = useRef(0);
  const key = JSON.stringify([tanggal, jamMulai, jamSelesai]);

  const load = useCallback(
    async (mode = 'load') => {
      if (!enabled || !focused) return;

      const id = ++requestId.current;
      setState((current) => {
        const sameQuery = current.key === key;
        const keepResults = mode === 'refresh' && sameQuery;
        return {
          key,
          rooms: keepResults ? current.rooms : null,
          status: keepResults ? current.status : 'loading',
          error: '',
          refreshing: keepResults,
        };
      });

      try {
        const result = await getRoomAvailability(
          tanggal,
          jamMulai,
          jamSelesai,
        );
        if (id === requestId.current) {
          setState({
            key,
            rooms: result,
            status: 'success',
            error: '',
            refreshing: false,
          });
        }
      } catch (loadError) {
        if (id === requestId.current) {
          setState((current) => ({
            key,
            rooms: current.key === key ? current.rooms : null,
            status:
              mode === 'refresh' && current.key === key
                ? current.status
                : 'error',
            error: getErrorMessage(
              loadError,
              'Ketersediaan ruang gagal dimuat. Periksa koneksi lalu coba lagi.',
            ),
            refreshing: false,
          }));
        }
      }
    },
    [enabled, focused, key, tanggal, jamMulai, jamSelesai],
  );

  useEffect(() => {
    if (!enabled || !focused) return undefined;

    const timeout = setTimeout(() => load(), 350);
    const interval = setInterval(() => load('refresh'), 30000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
      requestId.current += 1;
    };
  }, [enabled, focused, load]);

  const matchesQuery = state.key === key;
  return {
    rooms: matchesQuery ? state.rooms : null,
    status:
      !enabled || !focused
        ? 'idle'
        : matchesQuery
          ? state.status
          : 'loading',
    error: matchesQuery ? state.error : '',
    refreshing: matchesQuery && state.refreshing,
    reload: () => load(),
    refresh: () => load('refresh'),
  };
}

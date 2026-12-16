// contexts/AgendaContext.js
// State global daftar agenda dari REST API. Layar daftar dan layar
// form memakai data yang sama, jadi state-nya dinaikkan ke sini
// (pola yang sama dengan ProfileContext).

import { createContext, useContext } from 'react';
import useAgendas from '../hooks/useAgendas';

const AgendaContext = createContext(null);

export function AgendaProvider({ children }) {
  // useAgendas mengembalikan items, status, error, refreshing,
  // reload, refresh, dan addAgenda
  const value = useAgendas();
  return <AgendaContext value={value}>{children}</AgendaContext>;
}

export function useAgendaData() {
  const context = useContext(AgendaContext);
  if (!context) {
    throw new Error('useAgendaData harus dipakai di dalam AgendaProvider');
  }
  return context;
}

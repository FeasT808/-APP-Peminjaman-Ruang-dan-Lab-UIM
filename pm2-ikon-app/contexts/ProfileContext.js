// contexts/ProfileContext.js
// State global data profil dari REST API. Beberapa layar (Profil dan
// Edit Profil) memakai data yang sama, jadi state-nya dinaikkan ke
// sini agar tidak perlu dikirim lewat props antar layar.

import { createContext, useContext } from 'react';
import useProfile from '../hooks/useProfile';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  // useProfile mengembalikan profile, status, error, refreshing,
  // reload, refresh, dan saveProfile
  const value = useProfile();
  return <ProfileContext value={value}>{children}</ProfileContext>;
}

export function useProfileData() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error(
      'useProfileData harus dipakai di dalam ProfileProvider',
    );
  }
  return context;
}

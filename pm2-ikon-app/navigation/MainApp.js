// navigation/MainApp.js
// Pertemuan 10: pintu masuk navigasi setelah pengguna login.
// Pertemuan 13: AgendaProvider ikut membungkus navigator.
// ProfileProvider membungkus navigator agar semua layar memakai
// data profil yang sama, dan tema navigasi mengikuti ThemeContext.

import { useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainTabs from './MainTabs';
import { AgendaProvider } from '../contexts/AgendaContext';
import { FavoritProvider } from '../contexts/FavoritContext';
import { ProfileProvider } from '../contexts/ProfileContext';
import { useTheme } from '../contexts/ThemeContext';
import { makeNavigationTheme } from './navigationTheme';

export default function MainApp() {
  const { colors, isDark } = useTheme();
  const theme = useMemo(
    () => makeNavigationTheme(colors, isDark),
    [colors, isDark],
  );

  return (
    <ProfileProvider>
      <AgendaProvider>
        <FavoritProvider>
          <NavigationContainer theme={theme}>
            <MainTabs />
          </NavigationContainer>
        </FavoritProvider>
      </AgendaProvider>
    </ProfileProvider>
  );
}

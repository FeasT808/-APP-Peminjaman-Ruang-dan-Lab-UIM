// navigation/navigationTheme.js
// Menyelaraskan warna React Navigation (header, tab bar, latar layar)
// dengan palet tema aplikasi dari ThemeContext.

import { DarkTheme, DefaultTheme } from '@react-navigation/native';

export function makeNavigationTheme(colors, isDark) {
  // Mulai dari tema bawaan agar properti fonts tetap lengkap
  const base = isDark ? DarkTheme : DefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.dark,
      border: colors.border,
      notification: colors.danger,
    },
  };
}

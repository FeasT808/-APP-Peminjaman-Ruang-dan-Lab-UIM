// components/ThemeToggleButton.js
// Tombol header untuk mengganti tema terang dan gelap. Ikon berubah
// mengikuti tema aktif (bulan di tema terang, matahari di tema gelap).

import HeaderIconButton from './HeaderIconButton';
import { useTheme } from '../contexts/ThemeContext';

export default function ThemeToggleButton() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <HeaderIconButton
      icon={isDark ? 'sun' : 'moon'}
      accessibilityLabel={isDark ? 'Pakai tema terang' : 'Pakai tema gelap'}
      onPress={toggleTheme}
    />
  );
}

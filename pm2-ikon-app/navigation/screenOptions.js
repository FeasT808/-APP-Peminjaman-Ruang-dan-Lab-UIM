// navigation/screenOptions.js
// Opsi header yang dipakai bersama oleh semua Stack Navigator, agar
// tampilan header seragam dan tidak ditulis berulang.

import HeaderIconButton from '../components/HeaderIconButton';
import ThemeToggleButton from '../components/ThemeToggleButton';

// Dipakai sebagai headerRight di Stack maupun header Tab
export const headerRightTema = () => <ThemeToggleButton />;

// screenOptions sebagai fungsi: menerima navigation milik layar
export const stackScreenOptions = ({ navigation }) => ({
  headerRight: headerRightTema,
  // Tombol kembali kustom, hanya muncul jika ada layar sebelumnya
  headerLeft: ({ canGoBack }) =>
    canGoBack ? (
      <HeaderIconButton
        icon="arrow-left"
        accessibilityLabel="Kembali"
        onPress={navigation.goBack}
      />
    ) : null,
});

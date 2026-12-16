// components/HeaderIconButton.js
// Presentational component: tombol ikon kecil untuk header navigasi
// (tombol kembali, ganti tema, dan sejenisnya).

import { Pressable, StyleSheet } from 'react-native';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import { useTheme } from '../contexts/ThemeContext';

export default function HeaderIconButton({
  icon,
  onPress,
  accessibilityLabel,
  color,
}) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      // hitSlop memperluas area sentuh tanpa mengubah ukuran tampilan
      hitSlop={8}
      style={({ pressed }) => [
        styles.button,
        pressed ? styles.pressed : null,
      ]}
    >
      <FaSolid name={icon} size={18} color={color ?? colors.dark} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.5,
  },
});

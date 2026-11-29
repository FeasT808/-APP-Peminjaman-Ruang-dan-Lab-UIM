// components/IconLabel.js
// Presentational component: ikon di kiri dan teks di kanan.
// Pertemuan 9: warna diambil dari tema aktif melalui useTheme().
 
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import { SIZES } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
 
export default function IconLabel({ icon, label, color }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
 
  return (
    <View style={styles.row}>
      <View style={styles.iconBox}>
        <FaSolid
          name={icon}
          size={SIZES.iconSm}
          color={color ?? colors.primary}
        />
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
 
const makeStyles = (colors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    iconBox: {
      width: 20,
      alignItems: 'center',
    },
    label: {
      fontSize: 14,
      color: colors.text,
    },
  });

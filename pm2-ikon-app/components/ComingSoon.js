// components/ComingSoon.js
// Presentational component: penanda layar yang belum dibangun. Dipakai
// pada kerangka proyek agar tab bar dan navigasi sudah lengkap sejak
// awal, sementara isi layar menyusul sesuai jadwal tim.

import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import StateMessage from './StateMessage';
import { useTheme } from '../contexts/ThemeContext';

export default function ComingSoon({ title, owner, week }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <StateMessage
        icon="hammer"
        title={title}
        message={`Layar ini dikerjakan ${owner} pada Pertemuan ${week}.`}
      />
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: colors.background,
    },
  });

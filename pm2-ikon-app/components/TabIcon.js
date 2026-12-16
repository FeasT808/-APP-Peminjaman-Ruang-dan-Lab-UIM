// components/TabIcon.js
// Presentational component: ikon kustom untuk tab bar. Tab yang
// aktif (focused) diberi latar bulat lonjong berwarna lembut.

import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import { RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';

export default function TabIcon({ name, focused, color, size }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={[styles.wrap, focused ? styles.wrapActive : null]}>
      <FaSolid name={name} size={size - 4} color={color} />
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    wrap: {
      paddingHorizontal: SPACING.lg,
      paddingVertical: SPACING.xs,
      borderRadius: RADIUS.pill,
    },
    wrapActive: {
      backgroundColor: colors.primaryLight,
    },
  });

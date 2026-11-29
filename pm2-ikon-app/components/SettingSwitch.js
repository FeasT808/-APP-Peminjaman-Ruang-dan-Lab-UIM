// components/SettingSwitch.js
// Presentational component: satu baris pengaturan berisi ikon, teks,
// dan sakelar (Switch). Nilai dan aksi diterima melalui props.
// Pertemuan 9: warna diambil dari tema aktif melalui useTheme().
 
import { useMemo } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import AppCard from './AppCard';
import IconCircle from './IconCircle';
import { SIZES, SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
 
export default function SettingSwitch({
  icon,
  label,
  description,
  value,
  onValueChange,
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
 
  return (
    <AppCard style={styles.row}>
      <IconCircle icon={icon} diameter={36} size={SIZES.iconSm} />
      <View style={styles.text}>
        <Text style={styles.label}>{label}</Text>
        {description ? (
          <Text style={styles.description}>{description}</Text>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={colors.white}
        accessibilityLabel={label}
      />
    </AppCard>
  );
}
 
const makeStyles = (colors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.md,
    },
    text: {
      flex: 1,
    },
    label: {
      ...TYPOGRAPHY.body,
      color: colors.dark,
    },
    description: {
      ...TYPOGRAPHY.caption,
      color: colors.muted,
    },
  });

// components/StateMessage.js
// Presentational component: pesan kondisi kosong (empty) atau error
// lengkap dengan ikon, judul, keterangan, dan tombol aksi.
 
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import IconCircle from './IconCircle';
import AppButton from './AppButton';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
 
const makeTones = (colors) => ({
  neutral: { fg: colors.primary, bg: colors.primaryLight },
  danger: { fg: colors.danger, bg: colors.dangerLight },
});
 
export default function StateMessage({
  icon = 'circle-info',
  title,
  message,
  tone = 'neutral',
  actionTitle,
  actionIcon,
  onAction,
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const t = makeTones(colors)[tone] ?? makeTones(colors).neutral;
 
  return (
    <View style={styles.wrapper}>
      <IconCircle
        icon={icon}
        diameter={72}
        size={28}
        color={t.fg}
        background={t.bg}
      />
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionTitle ? (
        <AppButton
          title={actionTitle}
          icon={actionIcon}
          variant={tone === 'danger' ? 'primary' : 'outline'}
          onPress={onAction}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}
 
const makeStyles = (colors) =>
  StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  title: {
    ...TYPOGRAPHY.heading,
    color: colors.dark,
    textAlign: 'center',
  },
  message: {
    ...TYPOGRAPHY.body,
    color: colors.muted,
    textAlign: 'center',
  },
  button: {
    alignSelf: 'center',
    marginTop: SPACING.sm,
  },
});

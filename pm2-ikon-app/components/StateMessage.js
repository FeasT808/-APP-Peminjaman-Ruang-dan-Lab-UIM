// components/StateMessage.js
// Presentational component: pesan kondisi kosong (empty) atau error
// lengkap dengan ikon, judul, keterangan, dan tombol aksi.
 
import { StyleSheet, Text, View } from 'react-native';
import IconCircle from './IconCircle';
import AppButton from './AppButton';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';
 
const TONES = {
  neutral: { fg: COLORS.primary, bg: COLORS.primaryLight },
  danger: { fg: COLORS.danger, bg: COLORS.dangerLight },
};
 
export default function StateMessage({
  icon = 'circle-info',
  title,
  message,
  tone = 'neutral',
  actionTitle,
  actionIcon,
  onAction,
}) {
  const t = TONES[tone] ?? TONES.neutral;
 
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
 
const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  title: {
    ...TYPOGRAPHY.heading,
    color: COLORS.dark,
    textAlign: 'center',
  },
  message: {
    ...TYPOGRAPHY.body,
    color: COLORS.muted,
    textAlign: 'center',
  },
  button: {
    alignSelf: 'center',
    marginTop: SPACING.sm,
  },
});

import { useMemo } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import AppButton from './AppButton';
import IconCircle from './IconCircle';
import { SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';

export default function ConfirmationModal({
  visible,
  loading = false,
  icon = 'right-from-bracket',
  title = 'Mau keluar dulu?',
  message = 'Tenang, data peminjamanmu tetap tersimpan. Kamu bisa masuk lagi kapan saja.',
  cancelLabel = 'Tetap di sini',
  confirmLabel = 'Ya, keluar',
  confirmVariant = 'danger',
  onCancel,
  onConfirm,
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.modalRoot}>
        <Pressable
          style={styles.modalBackdrop}
          onPress={onCancel}
          accessibilityLabel="Tutup konfirmasi"
          accessibilityRole="button"
        />
        <View
          style={styles.confirmationCard}
          accessibilityViewIsModal
          accessibilityRole="alert"
        >
          <IconCircle
            icon={icon}
            diameter={64}
            size={24}
            color={colors.primary}
            background={colors.primaryLight}
          />
          <Text style={styles.confirmationTitle}>{title}</Text>
          <Text style={styles.confirmationText}>{message}</Text>
          <View style={styles.confirmationActions}>
            <AppButton
              title={cancelLabel}
              variant="outline"
              disabled={loading}
              onPress={onCancel}
              style={styles.confirmationButton}
            />
            <AppButton
              title={confirmLabel}
              icon="check"
              variant={confirmVariant}
              loading={loading}
              disabled={loading}
              onPress={onConfirm}
              style={styles.confirmationButton}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    modalRoot: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: SPACING.xl,
    },
    modalBackdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.48)',
    },
    confirmationCard: {
      width: '100%',
      maxWidth: 400,
      alignItems: 'center',
      gap: SPACING.md,
      padding: SPACING.xl,
      borderRadius: 20,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
    },
    confirmationTitle: {
      ...TYPOGRAPHY.heading,
      color: colors.dark,
      textAlign: 'center',
    },
    confirmationText: {
      ...TYPOGRAPHY.body,
      color: colors.muted,
      textAlign: 'center',
    },
    confirmationActions: {
      flexDirection: 'row',
      alignSelf: 'stretch',
      gap: SPACING.sm,
      marginTop: SPACING.sm,
    },
    confirmationButton: {
      flex: 1,
    },
  });

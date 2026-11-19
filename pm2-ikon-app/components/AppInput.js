// components/AppInput.js
// Presentational component: kolom isian dengan label, ikon, pesan
// bantuan atau error, penghitung karakter, dan tombol lihat sandi.
 
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../constants/theme';
 
export default function AppInput({
  label,
  value = '',
  onChangeText,
  onBlur,
  icon,
  error,
  helper,
  secureTextEntry = false,
  editable = true,
  maxLength,
  style,
  ...rest
}) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);
 
  // Warna garis tepi dan ikon: error > fokus > normal
  let accent = COLORS.border;
  if (error) {
    accent = COLORS.danger;
  } else if (focused) {
    accent = COLORS.primary;
  }
  const iconColor = accent === COLORS.border ? COLORS.muted : accent;
 
  const handleBlur = (event) => {
    setFocused(false);
    onBlur?.(event);
  };
 
  // Baris bawah tampil jika ada error, helper, atau maxLength
  const showFooter = Boolean(error || helper || maxLength);
 
  return (
    <View style={[styles.wrapper, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
 
      <View
        style={[
          styles.field,
          { borderColor: accent },
          editable ? null : styles.fieldDisabled,
        ]}
      >
        {icon ? <FaSolid name={icon} size={16} color={iconColor} /> : null}
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
          editable={editable}
          maxLength={maxLength}
          secureTextEntry={secureTextEntry ? hidden : false}
          placeholderTextColor={COLORS.muted}
          accessibilityLabel={label}
          {...rest}
        />
        {secureTextEntry ? (
          <Pressable
            onPress={() => setHidden(!hidden)}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={
              hidden ? 'Tampilkan kata sandi' : 'Sembunyikan kata sandi'
            }
          >
            <FaSolid
              name={hidden ? 'eye' : 'eye-slash'}
              size={16}
              color={COLORS.muted}
            />
          </Pressable>
        ) : null}
      </View>
 
      {showFooter ? (
        <View style={styles.footer}>
          {error ? (
            <View style={styles.errorRow}>
              <FaSolid
                name="circle-exclamation"
                size={12}
                color={COLORS.danger}
              />
              <Text style={styles.error}>{error}</Text>
            </View>
          ) : (
            <Text style={styles.helper}>{helper}</Text>
          )}
          {maxLength ? (
            <Text style={styles.helper}>
              {value.length}/{maxLength}
            </Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}
 
const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.xs,
  },
  label: {
    ...TYPOGRAPHY.label,
    color: COLORS.dark,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    height: 48,
    paddingHorizontal: SPACING.md,
    borderWidth: 1.5,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
  },
  fieldDisabled: {
    backgroundColor: COLORS.background,
    opacity: 0.7,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.dark,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  errorRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  error: {
    ...TYPOGRAPHY.caption,
    color: COLORS.danger,
  },
  helper: {
    ...TYPOGRAPHY.caption,
    color: COLORS.muted,
  },
});
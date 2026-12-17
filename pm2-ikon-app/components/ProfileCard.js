// components/ProfileCard.js
// Presentational component: kartu profil yang kini disusun dari
// AppCard, AppBadge, dan design tokens.
 
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppCard from './AppCard';
import AppBadge from './AppBadge';
import IconCircle from './IconCircle';
import IconLabel from './IconLabel';
import { SIZES, SPACING, TYPOGRAPHY } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
 
export default function ProfileCard({
  name,
  npm,
  prodi,
  email,
  phone,
  status,
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <AppCard variant="elevated">
      <View style={styles.header}>
        <IconCircle icon="user" diameter={64} size={SIZES.iconLg} />
        <View style={styles.headerText}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.prodi}>Program Studi {prodi}</Text>
          {status ? (
            <AppBadge
              label={`Mahasiswa ${status}`}
              variant="success"
              icon="circle-check"
              size="sm"
            />
          ) : null}
        </View>
      </View>
 
      <View style={styles.divider} />
 
      <IconLabel icon="id-card" label={npm} />
      <IconLabel icon="envelope" label={email} />
      <IconLabel icon="phone" label={phone} />
    </AppCard>
  );
}
 
const makeStyles = (colors) =>
  StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...TYPOGRAPHY.heading,
    color: colors.dark,
  },
  prodi: {
    ...TYPOGRAPHY.caption,
    color: colors.muted,
    marginBottom: SPACING.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
});
// screens/UIKitScreen.js
// Katalog UI kit: menampilkan design tokens dan komponen reusable
// dalam satu layar untuk pengujian dan dokumentasi Tugas 1.
 
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../constants/theme';
 
const WARNA = [
  'primary',
  'dark',
  'text',
  'muted',
  'success',
  'warning',
  'danger',
  'border',
];
const HURUF = ['title', 'heading', 'body', 'label', 'caption'];
const JARAK = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'];
 
// Komponen kecil untuk judul setiap bagian katalog
function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}
 
export default function UIKitScreen({ onBack }) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.titleRow}>
        <AppButton
          icon="arrow-left"
          variant="ghost"
          size="sm"
          accessibilityLabel="Kembali"
          onPress={onBack}
        />
        <Text style={styles.title}>Katalog UI Kit</Text>
      </View>
 
      <Section title="1. Warna">
        <View style={styles.wrap}>
          {WARNA.map((nama) => (
            <View key={nama} style={styles.swatch}>
              <View
                style={[
                  styles.swatchColor,
                  { backgroundColor: COLORS[nama] },
                ]}
              />
              <Text style={styles.caption}>{nama}</Text>
            </View>
          ))}
        </View>
      </Section>
 
      <Section title="2. Tipografi">
        {HURUF.map((nama) => (
          <Text key={nama} style={[TYPOGRAPHY[nama], styles.dark]}>
            {nama} ({TYPOGRAPHY[nama].fontSize})
          </Text>
        ))}
      </Section>
 
      <Section title="3. Spacing">
        {JARAK.map((nama) => (
          <View key={nama} style={styles.spaceRow}>
            <Text style={styles.spaceLabel}>
              {nama} ({SPACING[nama]})
            </Text>
            {/* Lebar batang = nilai spacing x 4 agar mudah dibandingkan */}
            <View style={[styles.spaceBar, { width: SPACING[nama] * 4 }]} />
          </View>
        ))}
      </Section>
 
      <Section title="4. Button">
        <View style={styles.wrap}>
          <AppButton title="Primary" />
          <AppButton title="Secondary" variant="secondary" />
          <AppButton title="Outline" variant="outline" />
          <AppButton title="Ghost" variant="ghost" />
          <AppButton title="Danger" variant="danger" icon="trash" />
          <AppButton
            icon="heart"
            variant="secondary"
            accessibilityLabel="Suka"
          />
        </View>
      </Section>
 
      {/* SECTION BERIKUTNYA: tempel di atas baris ini */}
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingTop: 64,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.xl,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  title: {
    ...TYPOGRAPHY.title,
    color: COLORS.dark,
  },
  section: {
    gap: SPACING.md,
  },
  sectionTitle: {
    ...TYPOGRAPHY.label,
    color: COLORS.muted,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  swatch: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  swatchColor: {
    width: 64,
    height: 40,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  caption: {
    ...TYPOGRAPHY.caption,
    color: COLORS.text,
  },
  dark: {
    color: COLORS.dark,
  },
  spaceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  spaceLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.text,
    width: 64,
  },
  spaceBar: {
    height: 12,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primary,
  },
});
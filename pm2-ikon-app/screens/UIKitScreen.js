// screens/UIKitScreen.js
// Katalog UI kit: menampilkan design tokens dan komponen reusable
// dalam satu layar untuk pengujian dan dokumentasi Tugas 1.
 
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import SkeletonCard from '../components/SkeletonCard';
import StateMessage from '../components/StateMessage';
import ErrorBanner from '../components/ErrorBanner';
import AppBadge from '../components/AppBadge';
import AppCard from '../components/AppCard';
import { useState } from 'react';
import AppInput from '../components/AppInput';
import { isEmail } from '../utils/validators';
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
const BADGE = ['neutral', 'primary', 'success', 'warning', 'danger'];
 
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
      <Section title="5. Badge">
        <View style={styles.wrap}>
          {BADGE.map((nama) => (
            <AppBadge key={nama} label={nama} variant={nama} />
          ))}
        </View>
        <View style={styles.wrap}>
          {BADGE.map((nama) => (
            <AppBadge key={nama} label={nama} variant={nama} solid />
          ))}
        </View>
        <View style={styles.wrap}>
          <AppBadge label="Lunas" variant="success" icon="circle-check" />
          <AppBadge label="Menunggu" variant="warning" icon="clock" />
          <AppBadge label="Ditolak" variant="danger" icon="circle-xmark" />
          <AppBadge label="Baru" variant="primary" size="sm" solid />
          <AppBadge label="99+" variant="danger" size="sm" solid />
        </View>
      </Section>
      <Section title="6. Card">
        <AppCard title="Outlined" subtitle="Variant bawaan" icon="square">
          <Text style={styles.caption}>Garis tepi tanpa bayangan.</Text>
        </AppCard>
        <AppCard
          variant="elevated"
          title="Elevated"
          subtitle="Dengan bayangan"
          icon="layer-group"
        >
          <Text style={styles.caption}>Untuk konten utama di layar.</Text>
        </AppCard>
        <AppCard
          variant="filled"
          title="Filled"
          subtitle="Latar berwarna"
          icon="fill-drip"
        >
          <Text style={styles.caption}>Untuk info atau pengumuman.</Text>
        </AppCard>
        <AppCard
          title="Tugas 1: Mini UI Kit"
          subtitle="Dikumpulkan Minggu ke-5"
          icon="clipboard-list"
          right={<AppBadge label="Aktif" variant="primary" size="sm" />}
          onPress={() => console.log('Card Tugas 1 ditekan')}
        >
          <Text style={styles.caption}>Kartu ini dapat ditekan.</Text>
        </AppCard>
      </Section>
      <Section title="7. Input">
        <InputShowcase />
      </Section>
      <Section title="8. Status Data">
        <SkeletonCard />
        <AppCard>
          <StateMessage
            icon="inbox"
            title="Belum ada data"
            message="Tarik layar ke bawah untuk memeriksa lagi."
          />
        </AppCard>
        <AppCard>
          <StateMessage
            tone="danger"
            icon="wifi"
            title="Gagal memuat data"
            message="Tidak dapat terhubung ke server."
            actionTitle="Coba Lagi"
            actionIcon="rotate-right"
            onAction={() => console.log('Coba Lagi ditekan')}
          />
        </AppCard>
        <ErrorBanner message="Gagal memperbarui. Data lama ditampilkan." />
      </Section>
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
// Contoh pemakaian AppInput (memiliki state sendiri)
function InputShowcase() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('ahmad@');
  const [sandi, setSandi] = useState('');
 
  return (
    <>
      <AppInput
        label="Nama"
        icon="user"
        placeholder="Tulis nama Anda"
        value={nama}
        onChangeText={setNama}
        helper="Teks bantuan tampil di sini"
        maxLength={30}
      />
      <AppInput
        label="Email"
        icon="envelope"
        value={email}
        onChangeText={setEmail}
        error={isEmail(email)}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <AppInput
        label="Kata Sandi"
        icon="lock"
        value={sandi}
        onChangeText={setSandi}
        helper="Minimal 8 karakter"
        secureTextEntry
      />
      <AppInput
        label="Program Studi"
        icon="graduation-cap"
        value="Informatika"
        editable={false}
      />
    </>
  );
}
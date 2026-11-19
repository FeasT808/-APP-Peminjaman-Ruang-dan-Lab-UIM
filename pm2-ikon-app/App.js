// App.js
// Titik awal aplikasi: menyimpan data profil dan memilih layar
// yang tampil (sementara, sebelum memakai pustaka navigasi).
 
import { useState } from 'react';
import { Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import ProfileScreen from './screens/ProfileScreen';
import EditProfileScreen from './screens/EditProfileScreen';
import UIKitScreen from './screens/UIKitScreen';
import useProfile from './hooks/useProfile';
 
export default function App() {
  const { profile, loading, saveProfile } = useProfile();
  // Layar yang sedang tampil: 'profile', 'edit', atau 'uikit'
  const [screen, setScreen] = useState('profile');
 
  const kembali = () => setScreen('profile');
 
  const simpanProfil = (data) => {
    saveProfile(data);
    setScreen('profile');
    Alert.alert('Berhasil', 'Profil berhasil diperbarui.');
  };
 
  let content = (
    <ProfileScreen
      profile={profile}
      loading={loading}
      onEditProfile={() => setScreen('edit')}
      onOpenUIKit={() => setScreen('uikit')}
    />
  );
  if (screen === 'edit') {
    content = (
      <EditProfileScreen
        profile={profile}
        onCancel={kembali}
        onSave={simpanProfil}
      />
    );
  } else if (screen === 'uikit') {
    content = <UIKitScreen onBack={kembali} />;
  }
 
  return (
    <>
      {content}
      <StatusBar style="dark" />
    </>
  );
}
// App.js
// Titik awal aplikasi: menyimpan data profil dari REST API dan memilih
// layar yang tampil (sementara, sebelum memakai pustaka navigasi).
 
import { useState } from 'react';
import { Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import ProfileScreen from './screens/ProfileScreen';
import EditProfileScreen from './screens/EditProfileScreen';
import UIKitScreen from './screens/UIKitScreen';
import AnnouncementScreen from './screens/AnnouncementScreen';
import useProfile from './hooks/useProfile';
 
export default function App() {
  const {
    profile,
    status,
    error,
    refreshing,
    reload,
    refresh,
    saveProfile,
  } = useProfile();
  // Layar yang tampil: 'profile', 'edit', 'uikit', atau 'pengumuman'
  const [screen, setScreen] = useState('profile');
 
  const kembali = () => setScreen('profile');
 
  // Menunggu server selesai menyimpan data (Pertemuan 6)
  const simpanProfil = async (data) => {
    await saveProfile(data);
    setScreen('profile');
    Alert.alert('Berhasil', 'Profil tersimpan di server.');
  };
 
  let content = (
    <ProfileScreen
      profile={profile}
      status={status}
      error={error}
      refreshing={refreshing}
      onRetry={reload}
      onRefresh={refresh}
      onEditProfile={() => setScreen('edit')}
      onOpenUIKit={() => setScreen('uikit')}
      onOpenAnnouncements={() => setScreen('pengumuman')}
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
  } else if (screen === 'pengumuman') {
    content = <AnnouncementScreen onBack={kembali} />;
  }
 
  return (
    <>
      {content}
      <StatusBar style="dark" />
    </>
  );
}

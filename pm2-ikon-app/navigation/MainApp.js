// navigation/MainApp.js
// Pertemuan 10: setState layar manual diganti React Navigation.
// ProfileProvider membungkus navigator agar semua layar memakai
// data profil yang sama, dan tema navigasi mengikuti ThemeContext.

import { useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import UIKitScreen from '../screens/UIKitScreen';
import AnnouncementScreen from '../screens/AnnouncementScreen';
import AnnouncementDetailScreen from '../screens/AnnouncementDetailScreen';
import { ProfileProvider } from '../contexts/ProfileContext';
import { useTheme } from '../contexts/ThemeContext';
import { makeNavigationTheme } from './navigationTheme';

// createNativeStackNavigator menghasilkan Navigator dan Screen
const Stack = createNativeStackNavigator();

export default function MainApp() {
  const { colors, isDark } = useTheme();
  const theme = useMemo(
    () => makeNavigationTheme(colors, isDark),
    [colors, isDark],
  );

  return (
    <ProfileProvider>
      <NavigationContainer theme={theme}>
        <Stack.Navigator initialRouteName="Profil">
          <Stack.Screen
            name="Profil"
            component={ProfileScreen}
            options={{ title: 'Profil Saya' }}
          />
          <Stack.Screen
            name="EditProfil"
            component={EditProfileScreen}
            options={{ title: 'Edit Profil' }}
          />
          <Stack.Screen name="Pengumuman" component={AnnouncementScreen} />
          <Stack.Screen
            name="Detail"
            component={AnnouncementDetailScreen}
            // options sebagai fungsi: judul header mengikuti params
            options={({ route }) => ({
              title: route.params.item.kategori,
            })}
          />
          <Stack.Screen
            name="Katalog"
            component={UIKitScreen}
            options={{ title: 'Katalog UI Kit' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ProfileProvider>
  );
}

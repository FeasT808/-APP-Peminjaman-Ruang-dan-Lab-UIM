// navigation/MainTabs.js
// Bottom Tab Navigator: tiga tab utama. Tab Pengumuman dan Profil
// masing-masing berisi Stack Navigator (kombinasi Tab + Stack).

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import PengumumanStack from './PengumumanStack';
import ProfilStack from './ProfilStack';
import UIKitScreen from '../screens/UIKitScreen';
import TabIcon from '../components/TabIcon';
import { headerRightTema } from './screenOptions';
import { useTheme } from '../contexts/ThemeContext';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      initialRouteName="PengumumanTab"
      screenOptions={{
        // Perpindahan tab: layar lama memudar, layar baru muncul
        animation: 'fade',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
      }}
    >
      <Tab.Screen
        name="PengumumanTab"
        component={PengumumanStack}
        options={{
          title: 'Pengumuman',
          // Stack di dalamnya sudah punya header sendiri
          headerShown: false,
          tabBarIcon: (props) => <TabIcon name="bullhorn" {...props} />,
        }}
      />
      <Tab.Screen
        name="Katalog"
        component={UIKitScreen}
        options={{
          title: 'Katalog',
          headerTitle: 'Katalog UI Kit',
          headerRight: headerRightTema,
          tabBarIcon: (props) => <TabIcon name="palette" {...props} />,
        }}
      />
      <Tab.Screen
        name="ProfilTab"
        component={ProfilStack}
        options={{
          title: 'Profil',
          headerShown: false,
          tabBarIcon: (props) => <TabIcon name="user" {...props} />,
        }}
      />
    </Tab.Navigator>
  );
}

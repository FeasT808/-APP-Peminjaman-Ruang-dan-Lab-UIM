// navigation/MainTabs.js
// Bottom Tab Navigator: tiga tab utama. Tab Pengumuman dan Profil
// masing-masing berisi Stack Navigator (kombinasi Tab + Stack).

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FaSolid from '@react-native-vector-icons/fontawesome-free-solid';
import PengumumanStack from './PengumumanStack';
import ProfilStack from './ProfilStack';
import UIKitScreen from '../screens/UIKitScreen';
import { useTheme } from '../contexts/ThemeContext';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      initialRouteName="PengumumanTab"
      screenOptions={{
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
          tabBarIcon: ({ color, size }) => (
            <FaSolid name="bullhorn" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Katalog"
        component={UIKitScreen}
        options={{
          title: 'Katalog',
          headerTitle: 'Katalog UI Kit',
          tabBarIcon: ({ color, size }) => (
            <FaSolid name="palette" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfilTab"
        component={ProfilStack}
        options={{
          title: 'Profil',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <FaSolid name="user" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

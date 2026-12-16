// navigation/MainTabs.js
// Bottom Tab Navigator. Daftar tab dibaca dari TAB_ROUTES (routes.js),
// sehingga file ini tidak perlu diubah saat tab baru ditambahkan.

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TabIcon from '../components/TabIcon';
import { headerRightTema } from './screenOptions';
import { INITIAL_TAB, TAB_ROUTES } from './routes';
import { useTheme } from '../contexts/ThemeContext';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      initialRouteName={INITIAL_TAB}
      screenOptions={{
        // Perpindahan tab: layar lama memudar, layar baru muncul
        animation: 'fade',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
      }}
    >
      {TAB_ROUTES.map((route) => (
        <Tab.Screen
          key={route.name}
          name={route.name}
          component={route.component}
          options={{
            title: route.title,
            headerTitle: route.headerTitle,
            // Stack di dalam tab sudah punya header sendiri
            headerShown: !route.hasOwnHeader,
            headerRight: headerRightTema,
            tabBarIcon: (props) => <TabIcon name={route.icon} {...props} />,
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

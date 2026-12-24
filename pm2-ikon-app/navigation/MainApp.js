// navigation/MainApp.js
import { useMemo } from 'react';
import { Alert, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HeaderIconButton from '../components/HeaderIconButton';
import TabIcon from '../components/TabIcon';
import ThemeToggleButton from '../components/ThemeToggleButton';
import AdminBookingsScreen from '../screens/AdminBookingsScreen';
import AdminRoomsScreen from '../screens/AdminRoomsScreen';
import RoleHomeScreen from '../screens/RoleHomeScreen';
import RoomAvailabilityScreen from '../screens/RoomAvailabilityScreen';
import { useSession } from '../contexts/SessionContext';
import { useTheme } from '../contexts/ThemeContext';
import { getErrorMessage } from '../utils/errorMessage';
import { makeNavigationTheme } from './navigationTheme';

const Tab = createBottomTabNavigator();

function HeaderActions() {
  const { logout } = useSession();

  const keluar = async () => {
    try {
      await logout();
    } catch (error) {
      Alert.alert(
        'Gagal keluar',
        getErrorMessage(error, 'Tidak dapat keluar dari akun. Coba lagi.'),
      );
    }
  };

  return (
    <View style={styles.headerActions}>
      <ThemeToggleButton />
      <HeaderIconButton
        icon="right-from-bracket"
        accessibilityLabel="Keluar"
        onPress={keluar}
      />
    </View>
  );
}

function StudentDashboardScreen() {
  const { profile } = useSession();
  return <RoleHomeScreen profile={profile} />;
}

export default function MainApp({ profile }) {
  const { colors, isDark } = useTheme();
  const theme = useMemo(
    () => makeNavigationTheme(colors, isDark),
    [colors, isDark],
  );

  return (
    <NavigationContainer theme={theme}>
      <Tab.Navigator
        initialRouteName="Ruangan"
        screenOptions={{
          headerRight: () => <HeaderActions />,
          headerTitleAlign: 'left',
          headerShadowVisible: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.muted,
        }}
      >
        <Tab.Screen
          name="Ruangan"
          component={RoomAvailabilityScreen}
          options={{
            title: 'Pilih Ruangan',
            tabBarLabel: 'Ruangan',
            tabBarIcon: (props) => <TabIcon name="door-open" {...props} />,
          }}
        />
        {profile.role === 'admin' ? (
          <Tab.Screen
            name="Persetujuan"
            component={AdminBookingsScreen}
            options={{
              title: 'Persetujuan Pengajuan',
              tabBarLabel: 'Persetujuan',
              tabBarIcon: (props) => (
                <TabIcon name="clipboard-check" {...props} />
              ),
            }}
          />
        ) : null}
        {profile.role === 'admin' ? (
          <Tab.Screen
            name="Kelola Ruang"
            component={AdminRoomsScreen}
            options={{
              title: 'Kelola Ruang',
              tabBarLabel: 'Kelola',
              tabBarIcon: (props) => <TabIcon name="building" {...props} />,
            }}
          />
        ) : (
          <Tab.Screen
            name="Dashboard Saya"
            component={StudentDashboardScreen}
            options={{
              title: 'Dashboard Saya',
              tabBarLabel: 'Dashboard',
              tabBarIcon: (props) => <TabIcon name="chart-line" {...props} />,
            }}
          />
        )}
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
});

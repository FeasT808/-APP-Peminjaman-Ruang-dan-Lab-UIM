// navigation/PengumumanStack.js
// Stack untuk tab Pengumuman: daftar, lalu detail satu pengumuman.

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AnnouncementScreen from '../screens/AnnouncementScreen';
import AnnouncementDetailScreen from '../screens/AnnouncementDetailScreen';
import { stackScreenOptions } from './screenOptions';

const Stack = createNativeStackNavigator();

export default function PengumumanStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen
        name="DaftarPengumuman"
        component={AnnouncementScreen}
        options={{ title: 'Pengumuman' }}
      />
      <Stack.Screen
        name="Detail"
        component={AnnouncementDetailScreen}
        // options sebagai fungsi: judul header mengikuti params
        options={({ route }) => ({
          title: route.params.item.kategori,
          // Detail naik perlahan dari bawah sambil memudar masuk
          animation: 'fade_from_bottom',
        })}
      />
    </Stack.Navigator>
  );
}

// navigation/AgendaStack.js
// Stack untuk tab Agenda: daftar agenda, lalu detail satu agenda.

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AgendaScreen from '../screens/AgendaScreen';
import AgendaDetailScreen from '../screens/AgendaDetailScreen';
import AgendaFormScreen from '../screens/AgendaFormScreen';
import { stackScreenOptions } from './screenOptions';

const Stack = createNativeStackNavigator();

export default function AgendaStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen
        name="DaftarAgenda"
        component={AgendaScreen}
        options={{ title: 'Agenda Kegiatan' }}
      />
      <Stack.Screen
        name="DetailAgenda"
        component={AgendaDetailScreen}
        options={{
          title: 'Detail Agenda',
          animation: 'fade_from_bottom',
        }}
      />
      <Stack.Screen
        name="TambahAgenda"
        component={AgendaFormScreen}
        options={{ title: 'Tambah Agenda' }}
      />
    </Stack.Navigator>
  );
}

// navigation/ProfilStack.js
// Stack untuk tab Profil: profil saya, lalu form edit profil.

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';

const Stack = createNativeStackNavigator();

export default function ProfilStack() {
  return (
    <Stack.Navigator>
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
    </Stack.Navigator>
  );
}

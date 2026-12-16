// navigation/routes.js
// Peta rute: satu daftar yang menjadi sumber kebenaran untuk tab bar.
// Menambah fitur baru cukup menambah satu objek di TAB_ROUTES, tanpa
// menyentuh MainTabs.js.

import PengumumanStack from './PengumumanStack';
import ProfilStack from './ProfilStack';
import UIKitScreen from '../screens/UIKitScreen';
import AgendaStack from './AgendaStack';

// hasOwnHeader: true jika layar berisi Stack Navigator yang sudah
// memiliki header sendiri, sehingga header Tab dimatikan.
export const TAB_ROUTES = [
  {
    name: 'PengumumanTab',
    component: PengumumanStack,
    title: 'Pengumuman',
    icon: 'bullhorn',
    hasOwnHeader: true,
  },
  {
    name: 'AgendaTab',
    component: AgendaStack,
    title: 'Agenda',
    icon: 'calendar-days',
    hasOwnHeader: true,
  },
  {
    name: 'Katalog',
    component: UIKitScreen,
    title: 'Katalog',
    headerTitle: 'Katalog UI Kit',
    icon: 'palette',
    hasOwnHeader: false,
  },
  {
    name: 'ProfilTab',
    component: ProfilStack,
    title: 'Profil',
    icon: 'user',
    hasOwnHeader: true,
  },
];

export const INITIAL_TAB = 'PengumumanTab';

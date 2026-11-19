// App.js (sementara)
// Menampilkan Katalog UI Kit selama komponen sedang dibangun.
 
import { StatusBar } from 'expo-status-bar';
import UIKitScreen from './screens/UIKitScreen';
 
export default function App() {
  return (
    <>
      <UIKitScreen />
      <StatusBar style="dark" />
    </>
  );
}
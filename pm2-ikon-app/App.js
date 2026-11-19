// App.js (sementara)
// Menampilkan layar Uji Koneksi API.
 
import { StatusBar } from 'expo-status-bar';
import ApiCheckScreen from './screens/ApiCheckScreen';
 
export default function App() {
  return (
    <>
      <ApiCheckScreen />
      <StatusBar style="dark" />
    </>
  );
}
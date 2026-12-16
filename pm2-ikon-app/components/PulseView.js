// components/PulseView.js
// Pembungkus animasi: isi berkedip lembut tanpa henti. Dipakai pada
// skeleton agar pengguna tahu data sedang dimuat.

import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export default function PulseView({ style, children }) {
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // sequence: redup dulu, lalu terang lagi. loop: ulang selamanya.
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    // Cleanup: hentikan loop saat komponen dilepas dari layar
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View style={[style, { opacity }]}>{children}</Animated.View>
  );
}

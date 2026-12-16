// components/PulseView.js
// Pembungkus animasi: isi berkedip lembut tanpa henti. Dipakai pada
// skeleton agar pengguna tahu data sedang dimuat.

import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import useReduceMotion from '../hooks/useReduceMotion';

export default function PulseView({ style, children }) {
  const opacity = useRef(new Animated.Value(1)).current;
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    // Reduce Motion aktif: skeleton diam, tanpa berkedip
    if (reduceMotion) return;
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
  }, [opacity, reduceMotion]);

  return (
    <Animated.View style={[style, { opacity }]}>{children}</Animated.View>
  );
}

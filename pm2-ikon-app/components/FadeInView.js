// components/FadeInView.js
// Pembungkus animasi: isi muncul perlahan (fade-in) saat pertama kali
// ditampilkan. Dipakai untuk kartu pengumuman.

import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export default function FadeInView({ duration = 400, style, children }) {
  // Animated.Value disimpan di useRef agar tidak dibuat ulang
  // setiap render. Nilai awal 0 berarti transparan penuh.
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration,
      useNativeDriver: true,
    }).start();
  }, [opacity, duration]);

  return (
    <Animated.View style={[style, { opacity }]}>{children}</Animated.View>
  );
}

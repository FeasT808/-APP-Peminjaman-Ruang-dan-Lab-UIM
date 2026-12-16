// components/FadeInView.js
// Pembungkus animasi: isi muncul perlahan (fade-in) sambil bergeser
// naik. Prop delay membuat kartu muncul bergantian (stagger).

import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import useReduceMotion from '../hooks/useReduceMotion';

export default function FadeInView({
  duration = 400,
  delay = 0,
  style,
  children,
}) {
  // Satu nilai progres 0 sampai 1 mengendalikan dua efek sekaligus
  const progress = useRef(new Animated.Value(0)).current;
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    // Reduce Motion aktif: langsung tampil penuh tanpa animasi
    if (reduceMotion) {
      progress.setValue(1);
      return;
    }
    Animated.timing(progress, {
      toValue: 1,
      duration,
      delay,
      useNativeDriver: true,
    }).start();
  }, [progress, duration, delay, reduceMotion]);

  // interpolate: progres 0 sampai 1 diubah menjadi 24 sampai 0 piksel
  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [24, 0],
  });

  return (
    <Animated.View
      style={[style, { opacity: progress, transform: [{ translateY }] }]}
    >
      {children}
    </Animated.View>
  );
}

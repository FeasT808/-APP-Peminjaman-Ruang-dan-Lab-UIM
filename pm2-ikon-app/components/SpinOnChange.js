// components/SpinOnChange.js
// Pembungkus animasi: isi berputar satu putaran penuh setiap kali
// nilai trigger berubah (bukan saat pertama kali tampil).

import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import useReduceMotion from '../hooks/useReduceMotion';

export default function SpinOnChange({ trigger, children }) {
  const turn = useRef(new Animated.Value(0)).current;
  const firstRender = useRef(true);
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    // Lewati render pertama agar ikon tidak berputar saat dibuka
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (reduceMotion) return;
    turn.setValue(0);
    Animated.timing(turn, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [trigger, turn, reduceMotion]);

  // 0 sampai 1 dipetakan ke 0 derajat sampai 360 derajat
  const rotate = turn.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View style={{ transform: [{ rotate }] }}>
      {children}
    </Animated.View>
  );
}

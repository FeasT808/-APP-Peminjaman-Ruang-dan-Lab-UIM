// components/PressableScale.js
// Pengganti Pressable: komponen mengecil sedikit saat ditekan dan
// kembali membesar dengan efek pegas (spring) saat dilepas.

import { useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import useReduceMotion from '../hooks/useReduceMotion';

// Pressable dijadikan komponen yang dapat dianimasikan
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function PressableScale({
  scaleTo = 0.96,
  style,
  onPressIn,
  onPressOut,
  children,
  ...rest
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const reduceMotion = useReduceMotion();

  const animateTo = (toValue) => {
    if (reduceMotion) return;
    Animated.spring(scale, {
      toValue,
      speed: 40,
      bounciness: 6,
      useNativeDriver: true,
    }).start();
  };

  return (
    <AnimatedPressable
      {...rest}
      onPressIn={(e) => {
        animateTo(scaleTo);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        animateTo(1);
        onPressOut?.(e);
      }}
      style={[style, { transform: [{ scale }] }]}
    >
      {children}
    </AnimatedPressable>
  );
}

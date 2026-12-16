// hooks/useReduceMotion.js
// Custom hook: true jika pengguna mengaktifkan pengaturan "Reduce
// Motion" di HP. Animasi dilewati agar nyaman bagi pengguna yang
// sensitif terhadap gerakan.

import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

export default function useReduceMotion() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    // Baca pengaturan saat ini, lalu pantau jika pengguna mengubahnya
    AccessibilityInfo.isReduceMotionEnabled().then(setReduce);
    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduce,
    );
    return () => subscription.remove();
  }, []);

  return reduce;
}

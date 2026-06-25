'use client';

import { useEffect, useState } from 'react';
import { MotionValue, useSpring } from 'framer-motion';
import { supportsDesktopEffects } from '@/lib/device-capabilities';
import { usePerformance } from './usePerformance';

type SpringConfig = {
  stiffness?: number;
  damping?: number;
  mass?: number;
  restDelta?: number;
};

const MOBILE_SPRING: SpringConfig = {
  stiffness: 40,
  damping: 20,
  mass: 0.08,
  restDelta: 0.0005,
};

const TABLET_SPRING: SpringConfig = {
  stiffness: 80,
  damping: 25,
  mass: 0.5,
  restDelta: 0.001,
};

/**
 * Scroll-linked motion tuned for Lenis on desktop.
 * Desktop + Lenis: raw progress (Lenis already smooths — extra spring causes judder).
 * Tablet/mobile: spring for native scroll.
 */
export function useScrollProgress(
  scrollYProgress: MotionValue<number>,
  config?: SpringConfig
): MotionValue<number> {
  const { isMobile } = usePerformance();
  const [desktopEffects, setDesktopEffects] = useState(() =>
    typeof window !== 'undefined' ? supportsDesktopEffects() : false
  );

  useEffect(() => {
    const update = () => setDesktopEffects(supportsDesktopEffects());
    update();
    window.addEventListener('resize', update);

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(pointer: coarse)');
    motionMq.addEventListener('change', update);
    pointerMq.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      motionMq.removeEventListener('change', update);
      pointerMq.removeEventListener('change', update);
    };
  }, []);

  const springConfig = config ?? (isMobile ? MOBILE_SPRING : TABLET_SPRING);
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  return desktopEffects ? scrollYProgress : smoothProgress;
}

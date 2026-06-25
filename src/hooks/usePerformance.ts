'use client';

import { useState, useEffect } from 'react';
import { getDeviceCapabilities, type DeviceCapabilities } from '@/lib/device-capabilities';

const DESKTOP_DEFAULT: DeviceCapabilities = {
  isMobile: false,
  isTablet: false,
  isDesktop: true,
  isLowPowerMode: false,
  prefersReducedMotion: false,
};

/**
 * Detects device tier for animation / WebGL gating.
 * - isMobile: < 768px
 * - isTablet: 768px – 1023px
 * - isDesktop: >= 1024px
 * - isLowPowerMode: phones only (+ prefers-reduced-motion). Desktop keeps full effects.
 */
export function usePerformance() {
  const [state, setState] = useState<DeviceCapabilities>(() =>
    typeof window !== 'undefined' ? getDeviceCapabilities() : DESKTOP_DEFAULT
  );

  useEffect(() => {
    const update = () => setState(getDeviceCapabilities());

    update();
    window.addEventListener('resize', update);

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => update();
    motionMq.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', update);
      motionMq.removeEventListener('change', onMotionChange);
    };
  }, []);

  return state;
}

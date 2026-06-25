export type DeviceCapabilities = {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLowPowerMode: boolean;
  prefersReducedMotion: boolean;
};

/** Client-only device tier detection for animation / effect gating. */
export function getDeviceCapabilities(): DeviceCapabilities {
  if (typeof window === 'undefined') {
    return {
      isMobile: false,
      isTablet: false,
      isDesktop: true,
      isLowPowerMode: false,
      prefersReducedMotion: false,
    };
  }

  const width = window.innerWidth;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Phones: lite mode. Tablets & desktop: full effects unless user prefers reduced motion.
  const isLowPowerMode = prefersReducedMotion || isMobile;

  return { isMobile, isTablet, isDesktop, isLowPowerMode, prefersReducedMotion };
}

/** Lenis, click sparks, and other pointer-heavy desktop polish. */
export function supportsDesktopEffects(): boolean {
  if (typeof window === 'undefined') return true;

  const { isDesktop, prefersReducedMotion } = getDeviceCapabilities();
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

  return isDesktop && !prefersReducedMotion && !coarsePointer;
}

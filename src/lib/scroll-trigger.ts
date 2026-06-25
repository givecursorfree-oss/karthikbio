import { ScrollTrigger } from 'gsap/ScrollTrigger';

let refreshTimer: ReturnType<typeof setTimeout> | null = null;

/** Debounced ScrollTrigger.refresh — avoids layout thrash during animations. */
export function scheduleScrollTriggerRefresh(delayMs = 400) {
  if (typeof window === 'undefined') return;

  if (refreshTimer) clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => {
    refreshTimer = null;
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, delayMs);
}

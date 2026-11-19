import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * One easing language for the whole film:
 * - EASE.out   : entrances, things arriving
 * - EASE.inOut : things travelling from A to B
 * - EASE.none  : scrubbed scroll timelines (scroll position IS the easing)
 */
export const EASE = {
  out: 'expo.out',
  soft: 'power3.out',
  inOut: 'power2.inOut',
  none: 'none',
} as const;

export const DURATION = {
  quick: 0.45,
  base: 0.8,
  slow: 1.2,
} as const;

gsap.defaults({ ease: EASE.soft, duration: DURATION.base });

// Avoid jumpy refreshes when mobile browser chrome shows/hides.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

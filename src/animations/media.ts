/**
 * Responsive animation conditions for gsap.matchMedia().
 * Every scene receives these booleans and picks its variant:
 *   desktop  → full cinematic version (pinned scenes, scrubbing)
 *   tablet   → simplified, no pinning
 *   mobile   → simple reveals that keep the story
 *   reduced  → no motion; final states only
 */
export const MOTION_QUERIES = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  tablet: '(min-width: 768px) and (max-width: 1023.98px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 767.98px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
} as const;

export type MotionConditions = Record<keyof typeof MOTION_QUERIES, boolean>;

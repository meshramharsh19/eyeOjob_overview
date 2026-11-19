import { useLayoutEffect, type DependencyList, type RefObject } from 'react';
import { gsap } from '../animations/gsap';
import { MOTION_QUERIES, type MotionConditions } from '../animations/media';

export type SceneBuilder<T extends HTMLElement> = (
  root: T,
  motion: MotionConditions,
) => void | (() => void);

/**
 * Runs a GSAP scene scoped to `scope`.
 *
 * - Uses gsap.matchMedia so the scene is rebuilt for desktop / tablet / mobile /
 *   reduced-motion, and everything it created is reverted on breakpoint change.
 * - String selectors inside the builder are scoped to the root element.
 * - Fully reverted on unmount (React 18/19 strict mode safe).
 *
 * Animation code lives in `*.anim.ts` files next to each section; components only
 * attach refs and data-attributes.
 */
export function useScene<T extends HTMLElement>(
  scope: RefObject<T | null>,
  build: SceneBuilder<T>,
  deps: DependencyList = [],
) {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add(
      MOTION_QUERIES,
      (context) => {
        const motion = context.conditions as MotionConditions;
        return build(root, motion);
      },
      root,
    );

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

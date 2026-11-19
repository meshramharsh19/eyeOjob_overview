import { gsap } from './gsap';

/** Elements inside root matching a data-attribute selector. */
export const q = <T extends Element = HTMLElement>(root: Element, selector: string) =>
  gsap.utils.toArray<T>(root.querySelectorAll(selector));

/** Count a number up inside an element (keeps tabular width stable). */
export function countUp(
  el: HTMLElement,
  to: number,
  opts: { duration?: number; delay?: number; format?: (n: number) => string } = {},
) {
  const state = { value: 0 };
  const format = opts.format ?? ((n: number) => Math.round(n).toString());
  el.textContent = format(0);
  return gsap.to(state, {
    value: to,
    duration: opts.duration ?? 1.4,
    delay: opts.delay ?? 0,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = format(state.value);
    },
  });
}

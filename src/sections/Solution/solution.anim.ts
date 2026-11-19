import { gsap, EASE } from '../../animations/gsap';
import { countUp, q } from '../../animations/utils';
import type { SceneBuilder } from '../../hooks/useScene';

/**
 * Signature moment 3 — the dashboard reveals itself.
 * The frame opens like an aperture (clip-path mask) as it scrolls in, then the
 * interface assembles: sidebar, counters, rows, status badges, activity.
 */
export const solutionScene: SceneBuilder<HTMLElement> = (root, motion) => {
  if (motion.reduced) return;

  const visibleDash = q(root, '[data-dashboard]').find((d) => d.offsetParent !== null);
  if (!visibleDash) return;

  const mask = root.querySelector<HTMLElement>('[data-solution-mask]');
  const lens = root.querySelector<HTMLElement>('[data-solution-lens]');

  // 1. Aperture: scrubbed so it reverses naturally.
  if (mask && lens && !motion.mobile) {
    gsap.fromTo(
      mask,
      { clipPath: 'inset(9% 13% 9% 13% round 32px)' },
      {
        // Ends slightly outside the frame so its shadow isn't clipped.
        clipPath: 'inset(-6% -4% -9% -4% round 0px)',
        ease: EASE.none,
        scrollTrigger: { trigger: mask, start: 'top 92%', end: 'top 28%', scrub: 0.6 },
      },
    );
    gsap.fromTo(
      lens,
      { scale: 1.08 },
      { scale: 1, ease: EASE.none, scrollTrigger: { trigger: mask, start: 'top 92%', end: 'top 28%', scrub: 0.6 } },
    );
  }

  // 2. Interface assembly: plays once when the dashboard is well in view.
  const sidebar = visibleDash.querySelector('[data-dash-sidebar]');
  const navItems = q(visibleDash, '[data-dash-nav]');
  const stats = q(visibleDash, '[data-stat]');
  const counters = q(visibleDash, '[data-count-to]');
  const rows = q(visibleDash, '[data-row]');
  const badges = q(visibleDash, '[data-row] [data-badge]');
  const bars = q(visibleDash, '[data-breakdown-bar]');
  const panels = q(visibleDash, '[data-dash-breakdown], [data-dash-activity]');
  const activity = q(visibleDash, '[data-activity]');

  const tl = gsap.timeline({
    defaults: { ease: EASE.out, duration: 0.9 },
    scrollTrigger: { trigger: visibleDash, start: motion.mobile ? 'top 75%' : 'top 55%', once: true },
  });

  if (sidebar) tl.from(sidebar, { x: -36, autoAlpha: 0 }, 0);
  if (navItems.length) tl.from(navItems, { x: -12, autoAlpha: 0, stagger: 0.05, duration: 0.6 }, 0.15);
  tl.from(stats, { y: 18, autoAlpha: 0, stagger: 0.07 }, 0.1);
  counters.forEach((el, i) => {
    tl.add(countUp(el, Number(el.dataset.countTo ?? 0), { duration: 1.3 }), 0.25 + i * 0.07);
  });
  tl.from(rows, { y: 14, autoAlpha: 0, stagger: 0.06, duration: 0.7 }, 0.35);
  tl.from(badges, { scale: 0.6, autoAlpha: 0, stagger: 0.06, duration: 0.5, ease: 'back.out(1.6)' }, 0.6);
  if (panels.length) tl.from(panels, { y: 16, autoAlpha: 0, stagger: 0.1 }, 0.3);
  if (bars.length) tl.from(bars, { scaleX: 0, stagger: 0.06, duration: 0.8, ease: EASE.inOut }, 0.6);
  if (activity.length) tl.from(activity, { y: 8, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, 0.7);

  gsap.from(q(root, '[data-solution-note]'), {
    y: 18,
    autoAlpha: 0,
    stagger: 0.1,
    duration: 0.8,
    ease: EASE.soft,
    scrollTrigger: { trigger: root.querySelector('[data-solution-note]'), start: 'top 88%', once: true },
  });
};

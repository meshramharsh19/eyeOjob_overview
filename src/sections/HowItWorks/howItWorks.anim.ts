import { gsap, EASE } from '../../animations/gsap';
import { q } from '../../animations/utils';
import type { SceneBuilder } from '../../hooks/useScene';

/**
 * The connector draws itself as you scroll; each stage lights up when the line
 * reaches it, and the email's key phrases get outlined as they are "found".
 */
export const howItWorksScene: SceneBuilder<HTMLElement> = (root, motion) => {
  if (motion.reduced) return;

  const horizontal = motion.desktop;
  const line = root.querySelector<HTMLElement>(`[data-flow-line="${horizontal ? 'x' : 'y'}"]`);
  const steps = q(root, '[data-flow-step]');
  const list = root.querySelector('ol');
  if (!line || !list) return;

  const tl = gsap.timeline({
    defaults: { ease: EASE.none },
    scrollTrigger: { trigger: list, start: 'top 72%', end: horizontal ? 'top 22%' : 'bottom 70%', scrub: 0.5 },
  });

  tl.fromTo(line, horizontal ? { scaleX: 0 } : { scaleY: 0 }, horizontal ? { scaleX: 1, duration: 3 } : { scaleY: 1, duration: 3 }, 0);

  steps.forEach((step, i) => {
    const at = i * 1.0;
    const dot = step.querySelector('[data-flow-dot]');
    const visual = step.querySelector('[data-flow-visual]');
    tl.fromTo(
      dot,
      { backgroundColor: '#FFFFFF', color: '#111827' },
      { backgroundColor: '#2563EB', color: '#FFFFFF', duration: 0.2 },
      at,
    );
    tl.fromTo(visual, { autoAlpha: 0.25, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE.soft }, at + 0.05);

    if (i === 1) {
      tl.fromTo(q(step, '[data-flow-tag]'), { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.2 }, at + 0.4);
      q(step, '[data-flow-mark]').forEach((mark, j) => {
        tl.fromTo(
          mark,
          { backgroundColor: 'rgba(37, 99, 235, 0)', boxShadow: '0 0 0 1px rgba(37, 99, 235, 0)' },
          { backgroundColor: 'rgba(37, 99, 235, 0.08)', boxShadow: '0 0 0 1px rgba(37, 99, 235, 0.55)', duration: 0.2 },
          at + 0.55 + j * 0.12,
        );
      });
    }
  });
};

import { gsap, EASE } from '../../animations/gsap';
import { q } from '../../animations/utils';
import type { SceneBuilder } from '../../hooks/useScene';

const CORNER_OFFSET: Record<string, [number, number]> = {
  tl: [-28, -28],
  tr: [28, -28],
  br: [28, 28],
  bl: [-28, 28],
};

/**
 * Closing shot: the night panel widens from an inset card to full bleed (scrubbed),
 * then the focus brackets lock onto the headline — the hero's gesture, one last time.
 */
export const ctaScene: SceneBuilder<HTMLElement> = (root, motion) => {
  if (motion.reduced) return;
  const panel = root.querySelector<HTMLElement>('[data-cta-panel]');
  if (!panel) return;

  if (!motion.mobile) {
    gsap.fromTo(
      panel,
      { clipPath: 'inset(0% 3.5% 0% 3.5% round 40px 40px 0px 0px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 32px 32px 0px 0px)',
        ease: EASE.none,
        scrollTrigger: { trigger: panel, start: 'top 95%', end: 'top 35%', scrub: 0.6 },
      },
    );
  }

  const corners = q(root, '[data-brackets="cta"] [data-corner]');
  const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: 'top 55%', once: true } });
  corners.forEach((c) => {
    const [x, y] = CORNER_OFFSET[c.dataset.corner ?? 'tl'];
    tl.fromTo(c, { x, y, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.8, ease: EASE.out }, 0);
  });
  tl.from(q(root, '[data-cta-copy], [data-cta-actions]'), { y: 16, autoAlpha: 0, stagger: 0.1, duration: 0.8, ease: EASE.soft }, 0.2);
};

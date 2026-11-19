import { gsap, EASE } from '../../animations/gsap';
import { q } from '../../animations/utils';
import type { SceneBuilder } from '../../hooks/useScene';

/** The featured film unmasks from its centre; the playlist follows in order. */
export const galleryScene: SceneBuilder<HTMLElement> = (root, motion) => {
  if (motion.reduced) return;
  const featured = root.querySelector<HTMLElement>('[data-gallery-featured]');
  const items = q(root, '[data-gallery-item]');
  if (!featured) return;

  const tl = gsap.timeline({
    defaults: { ease: EASE.out },
    scrollTrigger: { trigger: featured, start: 'top 80%', once: true },
  });

  tl.fromTo(
    featured,
    { clipPath: 'inset(6% 6% 6% 6% round 28px)', autoAlpha: 0.001 },
    { clipPath: 'inset(0% 0% 0% 0% round 20px)', autoAlpha: 1, duration: 1.2, clearProps: 'clipPath' },
  ).from(items, { x: motion.mobile ? 0 : 24, y: motion.mobile ? 16 : 0, autoAlpha: 0, stagger: 0.09, duration: 0.8 }, 0.25);
};

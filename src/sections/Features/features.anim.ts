import { gsap, EASE } from '../../animations/gsap';
import { q } from '../../animations/utils';
import type { SceneBuilder } from '../../hooks/useScene';

/** Quiet by design: only the data in the miniatures moves (bars grow, inbox sorts). */
export const featuresScene: SceneBuilder<HTMLElement> = (root, motion) => {
  if (motion.reduced) return;

  const vertical = q(root, '[data-bar].origin-bottom');
  const horizontal = q(root, '[data-bar].origin-left');
  const inbox = q(root, '[data-inbox-row]');

  if (vertical.length) {
    gsap.from(vertical, {
      scaleY: 0,
      stagger: 0.06,
      duration: 0.9,
      ease: EASE.out,
      scrollTrigger: { trigger: vertical[0].closest('[data-tile]'), start: 'top 75%', once: true },
    });
  }
  if (horizontal.length) {
    gsap.from(horizontal, {
      scaleX: 0,
      stagger: 0.08,
      duration: 0.9,
      ease: EASE.out,
      scrollTrigger: { trigger: horizontal[0].closest('[data-tile]'), start: 'top 75%', once: true },
    });
  }
  if (inbox.length) {
    gsap.from(inbox, {
      autoAlpha: 0,
      x: -10,
      stagger: 0.07,
      duration: 0.6,
      ease: EASE.soft,
      scrollTrigger: { trigger: inbox[0], start: 'top 85%', once: true },
    });
  }
};

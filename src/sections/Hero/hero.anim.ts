import { gsap, EASE } from '../../animations/gsap';
import { q } from '../../animations/utils';
import type { SceneBuilder } from '../../hooks/useScene';

const CORNER_OFFSET: Record<string, [number, number]> = {
  tl: [-12, -12],
  tr: [12, -12],
  br: [12, 12],
  bl: [-12, 12],
};

/**
 * Signature moment 1 — hero dashboard entrance.
 * Navbar → headline lines → copy → CTAs → dashboard rises → email cards arrive
 * and focus brackets lock onto each one. Then the dashboard flattens and the
 * cards drift as the visitor scrolls.
 */
export const heroScene: SceneBuilder<HTMLElement> = (root, motion) => {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const lines = q(root, '[data-line-inner]');
  const focusLine = root.querySelector<HTMLElement>('[data-focus-line]');
  const copy = root.querySelector<HTMLElement>('[data-hero-copy]');
  const ctas = q(root, '[data-hero-ctas] > *');
  const dash = root.querySelector<HTMLElement>('[data-hero-dashboard]');
  const tilt = root.querySelector<HTMLElement>('[data-hero-tilt]');
  const cards = q(root, '[data-hero-card]');
  const everything = [nav, ...lines, copy, ...ctas, dash, ...cards].filter(Boolean) as HTMLElement[];

  if (motion.reduced) {
    gsap.set(everything, { autoAlpha: 1 });
    return;
  }

  const cinematic = motion.desktop;
  const tl = gsap.timeline({ delay: 0.1, defaults: { ease: EASE.out, duration: 1 } });

  tl.fromTo(nav, { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
    .fromTo(lines, { yPercent: 108, autoAlpha: 1 }, { yPercent: 0, autoAlpha: 1, duration: 1.15, stagger: 0.13 }, 0.15);

  // The second line is pulled into focus — the product's promise, in type.
  if (focusLine && !motion.mobile) {
    tl.fromTo(
      focusLine,
      { filter: 'blur(14px)' },
      { filter: 'blur(0px)', duration: 1.1, ease: EASE.soft, clearProps: 'filter' },
      0.32,
    );
  }

  tl.fromTo(copy, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.62)
    .fromTo(ctas, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.74)
    .fromTo(
      dash,
      { autoAlpha: 0, y: cinematic ? 140 : 60 },
      { autoAlpha: 1, y: 0, duration: 1.5, ease: 'expo.out' },
      0.82,
    );

  // Email cards arrive one by one; brackets lock onto each.
  cards.forEach((card, i) => {
    const at = 1.35 + i * 0.22;
    tl.fromTo(card, { autoAlpha: 0, y: 36, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1 }, at);
    q(card, '[data-corner]').forEach((corner) => {
      const [x, y] = CORNER_OFFSET[corner.dataset.corner ?? 'tl'];
      tl.fromTo(corner, { x, y, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.55, ease: EASE.soft }, at + 0.35);
    });
    tl.to(q(card, '[data-corner]'), { opacity: 0.45, duration: 0.6, ease: 'power1.out' }, at + 1.0);
  });

  if (motion.mobile) return;

  // Scroll reaction: the dashboard flattens toward the viewer, cards drift at
  // different depths. Scrubbed, so it reverses cleanly.
  if (tilt) {
    gsap.fromTo(
      tilt,
      { rotateX: cinematic ? 11 : 6, scale: cinematic ? 0.95 : 0.97 },
      {
        rotateX: 0,
        scale: 1,
        ease: EASE.none,
        scrollTrigger: { trigger: tilt, start: 'top 92%', end: 'top 22%', scrub: 0.6 },
      },
    );
  }

  q(root, '[data-hero-card]').forEach((card) => {
    const depth = Number(card.dataset.depth ?? 1);
    const layer = card.querySelector<HTMLElement>('[data-parallax]');
    if (!layer) return;
    gsap.fromTo(
      layer,
      { y: 0 },
      {
        y: -90 * depth,
        ease: EASE.none,
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.4 },
      },
    );
  });
};

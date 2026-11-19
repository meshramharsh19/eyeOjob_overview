import { gsap, EASE } from '../../animations/gsap';
import type { SceneBuilder } from '../../hooks/useScene';

/**
 * Signature moment 5 — application pipeline progression.
 * A highlighted card travels Applied → Assessment → Interview → Offer as the
 * board scrolls through the viewport (scrubbed, no pin). The email that would
 * cause each move appears under the column as the card arrives.
 * It is labelled as an illustration in the UI.
 */
export const pipelineScene: SceneBuilder<HTMLElement> = (root, motion) => {
  const board = root.querySelector<HTMLElement>('[data-board]');
  const traveler = root.querySelector<HTMLElement>('[data-traveler]');
  if (!board || !traveler) return;

  const slots = [0, 1, 2, 3].map((i) => root.querySelector<HTMLElement>(`[data-slot="${i}"]`)!).filter(Boolean);
  const offerStatic = slots[3]?.querySelector<HTMLElement>('[data-slot-static]');

  // Without the cinematic version, show the final state: card sitting in Offer.
  if (!motion.desktop || motion.reduced) {
    gsap.set(traveler, { autoAlpha: 0 });
    if (offerStatic) gsap.set(offerStatic, { visibility: 'visible' });
    return;
  }

  const badges = ['Applied', 'Assessment', 'Interview', 'Offer'].map((s) =>
    traveler.querySelector<HTMLElement>(`[data-traveler-badge="${s}"]`),
  );
  const events = [0, 1, 2, 3].map((i) => root.querySelector<HTMLElement>(`[data-event="${i}"]`));

  const pos = (i: number, axis: 'x' | 'y') => {
    const b = board.getBoundingClientRect();
    const s = slots[i].getBoundingClientRect();
    return axis === 'x' ? s.left - b.left : s.top - b.top;
  };

  gsap.set(badges.slice(1), { autoAlpha: 0 });
  gsap.set(events.filter(Boolean), { autoAlpha: 0 });

  const tl = gsap.timeline({
    defaults: { ease: EASE.none },
    scrollTrigger: { trigger: board, start: 'top 78%', end: 'bottom 28%', scrub: 0.6, invalidateOnRefresh: true },
  });

  tl.fromTo(
    traveler,
    { width: () => slots[0].offsetWidth, x: () => pos(0, 'x'), y: () => pos(0, 'y'), rotation: 0 },
    { width: () => slots[0].offsetWidth, x: () => pos(0, 'x'), y: () => pos(0, 'y'), rotation: 0, duration: 0.01 },
    0,
  );
  if (events[0]) tl.to(events[0], { autoAlpha: 1, duration: 0.2 }, 0.2);

  for (let i = 1; i < slots.length; i++) {
    const at = i;
    tl.to(traveler, { x: () => pos(i, 'x'), y: () => pos(i, 'y'), duration: 0.7, ease: EASE.inOut }, at)
      .to(traveler, { rotation: -2.5, duration: 0.35, ease: 'power1.out' }, at)
      .to(traveler, { rotation: 0, duration: 0.35, ease: 'power1.in' }, at + 0.35)
      .to(badges[i - 1], { autoAlpha: 0, duration: 0.12 }, at + 0.35)
      .to(badges[i], { autoAlpha: 1, duration: 0.12 }, at + 0.4);
    if (events[i]) tl.to(events[i], { autoAlpha: 1, duration: 0.2 }, at + 0.65);
  }

  tl.to({}, { duration: 0.3 });
};

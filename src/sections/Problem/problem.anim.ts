import { gsap, EASE } from '../../animations/gsap';
import { q } from '../../animations/utils';
import type { SceneBuilder } from '../../hooks/useScene';

const GROUPS = ['platform', 'email', 'ping'] as const;
/** Which rows of the organized card appear as each group resolves. */
const REVEAL_PLAN: Record<(typeof GROUPS)[number], number[]> = {
  platform: [0, 1],
  email: [2, 3, 4],
  ping: [5],
};

/**
 * Signature moment 2 — chaos to clarity.
 * Desktop: the section pins and each problem's fragments (platform tabs, emails,
 * reminders) fly into an organized application list as that problem is read.
 * Tablet/mobile: same story, scrubbed through normal scrolling, no pin.
 */
export const problemScene: SceneBuilder<HTMLElement> = (root, motion) => {
  const stage = root.querySelector<HTMLElement>('[data-problem-stage]');
  const card = root.querySelector<HTMLElement>('[data-clarity-card]');
  const header = root.querySelector<HTMLElement>('[data-clarity-header]');
  const pinEl = root.querySelector<HTMLElement>('[data-problem-pin]');
  if (!stage || !card || !header || !pinEl) return;

  const rows = q(root, '[data-clarity-row]');
  const items = q(root, '[data-problem-item]');
  const fragments = q(root, '[data-fragment]');

  if (motion.reduced) {
    // Final, organized state only.
    gsap.set(fragments, { autoAlpha: 0 });
    return;
  }

  // Measure with layout offsets (unaffected by transforms) so values stay
  // correct on refresh and backwards scrolling.
  const targetOf = (frag: HTMLElement) =>
    frag.dataset.target === 'header' ? header : rows[Number(frag.dataset.target)] ?? header;

  const delta = (frag: HTMLElement, axis: 'x' | 'y') => {
    const t = targetOf(frag);
    if (axis === 'x') {
      const cardLeft = stage.offsetWidth / 2 - card.offsetWidth / 2;
      return cardLeft + t.offsetLeft + t.offsetWidth / 2 - (frag.offsetLeft + frag.offsetWidth / 2);
    }
    const cardTop = stage.offsetHeight / 2 - card.offsetHeight / 2;
    return cardTop + t.offsetTop + t.offsetHeight / 2 - (frag.offsetTop + frag.offsetHeight / 2);
  };

  const pinned = motion.desktop;
  const tl = gsap.timeline({
    defaults: { ease: EASE.none },
    scrollTrigger: pinned
      ? { trigger: pinEl, start: 'top top', end: '+=170%', pin: pinEl, scrub: 0.8, invalidateOnRefresh: true }
      : { trigger: stage, start: 'top 85%', end: 'bottom 45%', scrub: 0.6, invalidateOnRefresh: true },
  });

  // Initial (chaos) state. Recorded by the matchMedia context, so it is reverted cleanly.
  fragments.forEach((f) => gsap.set(f, { rotation: Number(f.dataset.rot ?? 0) }));
  gsap.set(rows, { autoAlpha: 0, y: 10 });
  gsap.set(header, { autoAlpha: 0 });

  // The organized card sharpens over the whole scene.
  tl.fromTo(
    card,
    { autoAlpha: 0.4, scale: 0.94, filter: pinned ? 'blur(6px)' : 'blur(0px)' },
    { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 3 },
    0,
  );

  GROUPS.forEach((group, gi) => {
    const item = items[gi];
    // Highlighting the problem being 'read' only makes sense when copy and stage share the screen.
    if (!pinned) {
      /* stacked layout: copy stays fully visible */
    } else if (item && gi === 0) {
      gsap.set(item, { borderLeftColor: '#2563EB' });
    } else if (item) {
      tl.fromTo(
        item,
        { opacity: 0.38, borderLeftColor: '#E5E7EB' },
        { opacity: 1, borderLeftColor: '#2563EB', duration: 0.25 },
        gi,
      );
      if (gi > 0 && items[gi - 1]) tl.to(items[gi - 1], { borderLeftColor: '#E5E7EB', duration: 0.25 }, gi);
    }

    const groupFrags = fragments.filter((f) => f.dataset.group === group);
    groupFrags.forEach((frag, j) => {
      tl.to(
        frag,
        {
          x: () => delta(frag, 'x'),
          y: () => delta(frag, 'y'),
          rotation: 0,
          scale: 0.45,
          autoAlpha: 0,
          ease: EASE.inOut,
          duration: 0.6,
        },
        gi + 0.1 + j * 0.1,
      );
    });

    const landAt = gi + 0.1 + groupFrags.length * 0.1 + 0.35;
    const toReveal = REVEAL_PLAN[group].map((i) => rows[i]).filter(Boolean);
    tl.to(toReveal, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.08, ease: EASE.soft }, landAt);
    if (group === 'ping') tl.to(header, { autoAlpha: 1, duration: 0.3 }, landAt);
  });

  // Hold the clean state for a beat before releasing the pin.
  tl.to({}, { duration: 0.5 });
};

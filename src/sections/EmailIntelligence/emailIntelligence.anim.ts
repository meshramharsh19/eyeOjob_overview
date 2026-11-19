import { gsap, EASE } from '../../animations/gsap';
import { q } from '../../animations/utils';
import type { SceneBuilder } from '../../hooks/useScene';

const ORDER = ['header', 'company', 'role', 'platform', 'status', 'record'] as const;
const CORNER = 14;

/**
 * Signature moment 4 — an email becomes an application record.
 * Desktop: pinned. Focus brackets travel across the email (classification →
 * company → role → platform → status) while each extracted value lands in the
 * record panel; finally the brackets frame the whole email and it's saved.
 * Smaller screens: no pin, the panel fills in once it's in view.
 */
export const emailIntelligenceScene: SceneBuilder<HTMLElement> = (root, motion) => {
  if (motion.reduced) return;

  const pinEl = root.querySelector<HTMLElement>('[data-ei-pin]');
  const email = root.querySelector<HTMLElement>('[data-ei-email]');
  if (!pinEl || !email) return;

  const step = (id: string) => root.querySelector<HTMLElement>(`[data-ei-step="${id}"]`);
  const valueOf = (id: string) => step(id)?.querySelector<HTMLElement>('[data-ei-value]') ?? null;
  const marks = q(root, '[data-ei-mark]');

  if (!motion.desktop) {
    const values = ORDER.map(valueOf).filter(Boolean) as HTMLElement[];
    gsap.from(values, {
      autoAlpha: 0,
      y: 8,
      stagger: 0.14,
      duration: 0.6,
      ease: EASE.soft,
      scrollTrigger: { trigger: root.querySelector('[data-ei-panel]'), start: 'top 75%', once: true },
    });
    return;
  }

  const corners = q(root, '[data-ei-corner]');

  /** Target box for the brackets, relative to the email card. */
  const box = (id: string) => {
    const e = email.getBoundingClientRect();
    const el = id === 'record' ? email : email.querySelector<HTMLElement>(`[data-ei-target="${id}"]`) ?? email;
    const r = el.getBoundingClientRect();
    const pad = id === 'record' ? 10 : id === 'header' ? 8 : 5;
    return { l: r.left - e.left - pad, t: r.top - e.top - pad, r: r.right - e.left + pad, b: r.bottom - e.top + pad };
  };
  const cornerXY = (corner: HTMLElement, id: string, axis: 'x' | 'y') => {
    const b = box(id);
    const c = corner.dataset.eiCorner ?? 'tl';
    if (axis === 'x') return c[1] === 'l' ? b.l : b.r - CORNER;
    return c[0] === 't' ? b.t : b.b - CORNER;
  };

  // Initial state.
  const steps = ORDER.map(step).filter(Boolean) as HTMLElement[];
  const values = ORDER.map(valueOf).filter(Boolean) as HTMLElement[];
  gsap.set(steps, { opacity: 0.35 });
  gsap.set(values, { autoAlpha: 0, y: 6 });
  gsap.set(marks, { backgroundColor: 'rgba(37, 99, 235, 0)' });
  corners.forEach((c) => gsap.set(c, { x: cornerXY(c, 'record', 'x'), y: cornerXY(c, 'record', 'y'), opacity: 0 }));

  const tl = gsap.timeline({
    defaults: { ease: EASE.none },
    scrollTrigger: {
      trigger: pinEl,
      start: 'top top',
      end: '+=230%',
      pin: pinEl,
      scrub: 0.8,
      invalidateOnRefresh: true,
    },
  });

  ORDER.forEach((id, i) => {
    const at = i;
    corners.forEach((c) => {
      tl.to(
        c,
        {
          x: () => cornerXY(c, id, 'x'),
          y: () => cornerXY(c, id, 'y'),
          opacity: 1,
          duration: 0.55,
          ease: EASE.inOut,
        },
        at,
      );
    });

    const mark = email.querySelector<HTMLElement>(`[data-ei-target="${id}"][data-ei-mark]`);
    if (mark) tl.to(mark, { backgroundColor: 'rgba(37, 99, 235, 0.14)', duration: 0.2 }, at + 0.45);

    const s = step(id);
    const v = valueOf(id);
    if (s) tl.to(s, { opacity: 1, duration: 0.2 }, at + 0.45);
    if (v) tl.to(v, { autoAlpha: 1, y: 0, duration: 0.3, ease: EASE.soft }, at + 0.5);
  });

  // Saved: brackets settle and fade back.
  tl.to(corners, { opacity: 0.35, duration: 0.3 }, ORDER.length - 0.2);
  tl.to({}, { duration: 0.4 });
};

import { useRef } from 'react';
import { ButtonLink } from '../../components/common/Button';
import { BrowserFrame } from '../../components/common/BrowserFrame';
import { ScaledCanvas } from '../../components/mockups/ScaledCanvas';
import { Dashboard, DASHBOARD_SIZE } from '../../components/mockups/Dashboard';
import { MailNotification } from '../../components/mockups/MailNotification';
import { HERO_NOTIFICATIONS } from '../../data/emails';
import { REGISTER_URL } from '../../config/site';
import { useScene } from '../../hooks/useScene';
import { heroScene } from './hero.anim';

// Where each notification card sits around the dashboard (desktop/tablet).
const CARD_POSITIONS = [
  'left-3 -top-10 md:left-[-4%] md:top-[14%]',
  'right-[-5%] top-[34%]',
  'left-[6%] bottom-[-6%]',
];
const CARD_VISIBILITY = ['block', 'hidden md:block', 'hidden lg:block'];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  useScene(root, heroScene);

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-white pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44"
    >
      {/* Soft floor so the white hero settles into the paper-grey page. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-b from-white to-paper" />

      <div className="shell relative">
        <div className="mx-auto max-w-[62rem] text-center">
          <h1 id="hero-title" className="text-display text-ink">
            <span className="block overflow-hidden pb-[0.06em]" data-line>
              <span className="block" data-line-inner data-hero-enter>
                Your Job Hunt,
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]" data-line>
              <span className="block" data-line-inner data-hero-enter data-focus-line>
                Our Tracking
              </span>
            </span>
          </h1>

          <p data-hero-copy data-hero-enter className="text-lede mx-auto mt-7 max-w-[34rem] text-balance text-muted">
            Every application. Every update. One intelligent workspace.
          </p>

          <div data-hero-ctas className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink
              href={REGISTER_URL}
              size="lg"
              data-hero-enter
              trackEvent="hero_cta_click"
              trackProps={{ cta: 'get_started' }}
              className="w-full sm:w-auto"
            >
              Get started
            </ButtonLink>
            <ButtonLink
              href="#solution"
              size="lg"
              variant="secondary"
              data-hero-enter
              trackEvent="hero_cta_click"
              trackProps={{ cta: 'explore_product' }}
              className="w-full sm:w-auto"
            >
              Explore the product
            </ButtonLink>
          </div>
        </div>

        {/* Product stage */}
        <div className="relative mx-auto mt-16 max-w-[1120px] sm:mt-20 lg:mt-24 [perspective:1800px]">
          <div data-hero-tilt className="origin-[50%_0%] will-change-transform">
            <div data-hero-dashboard data-hero-enter className="relative">
              <BrowserFrame>
                <ScaledCanvas designWidth={DASHBOARD_SIZE.width} designHeight={DASHBOARD_SIZE.height}>
                  <Dashboard />
                </ScaledCanvas>
              </BrowserFrame>
            </div>
          </div>

          {/* Email notifications. Phones get one card, tablets two, desktop all three. */}
          {HERO_NOTIFICATIONS.map((n, i) => (
            <div
              key={n.id}
              data-hero-card
              data-hero-enter
              data-depth={[0.9, 1.4, 0.6][i]}
              className={`absolute z-10 ${CARD_POSITIONS[i]} ${CARD_VISIBILITY[i]}`}
            >
              <div data-parallax>
                <div className={i === 0 ? 'origin-top-left scale-[0.78] sm:scale-90 md:scale-100' : ''}>
                  <MailNotification from={n.from} subject={n.subject} meta={n.meta} status={n.status} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

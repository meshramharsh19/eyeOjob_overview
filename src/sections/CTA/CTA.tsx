import { useRef } from 'react';
import { ButtonLink } from '../../components/common/Button';
import { FocusBrackets } from '../../components/common/FocusBrackets';
import { LOGIN_URL, REGISTER_URL } from '../../config/site';
import { useScene } from '../../hooks/useScene';
import { track } from '../../lib/analytics';
import { ctaScene } from './cta.anim';

export function CTA() {
  const root = useRef<HTMLElement>(null);
  useScene(root, ctaScene);

  return (
    <section ref={root} aria-labelledby="cta-title" className="relative bg-paper">
      {/* The night panel opens out to full width and becomes the footer's ground. */}
      <div
        data-cta-panel
        className="dot-grid-night relative overflow-hidden rounded-t-[32px] bg-night pb-28 pt-28 text-white sm:pb-36 sm:pt-36"
      >
        <div className="shell text-center">
          <div className="relative mx-auto inline-block px-4 py-3 sm:px-8 sm:py-5">
            <FocusBrackets name="cta" size={22} thickness={2.5} color="#3B82F6" />
            <h2 id="cta-title" className="text-headline max-w-[52rem] text-white">
              Take control of your job search.
            </h2>
          </div>
          <p data-cta-copy className="text-lede mx-auto mt-7 max-w-[34rem] text-[#94A3B8]">
            Spend less time tracking applications. Spend more time preparing for opportunities.
          </p>
          <div data-cta-actions className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink
              href={REGISTER_URL}
              size="lg"
              variant="inverse"
              trackEvent="signup_click"
              trackProps={{ location: 'final_cta' }}
              className="w-full sm:w-auto"
            >
              Get started
            </ButtonLink>
            <a
              href={LOGIN_URL}
              className="text-[0.975rem] text-[#CBD5E1] underline-offset-4 hover:text-white hover:underline"
              onClick={() => track('login_click', { location: 'final_cta' })}
            >
              I already have an account
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Logo } from '../common/Logo';
import { LOGIN_URL, NAV_LINKS, REGISTER_URL } from '../../config/site';
import { track } from '../../lib/analytics';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night text-[#94A3B8]" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Footer
      </h2>
      <div className="shell">
        <div className="grid gap-10 border-t border-white/10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo tone="white" />
            <p className="mt-4 max-w-[22rem] text-[0.95rem] leading-relaxed">
              Your Job Hunt, Our Tracking. EyeOJob turns job emails in your Gmail into one organized application tracker.
            </p>
          </div>
          <nav aria-label="Footer: product">
            <p className="text-[0.875rem] font-semibold text-white">Product</p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer: account">
            <p className="text-[0.875rem] font-semibold text-white">Account</p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              <li>
                <a href={REGISTER_URL} onClick={() => track('signup_click', { location: 'footer' })} className="transition-colors hover:text-white">
                  Create an account
                </a>
              </li>
              <li>
                <a href={LOGIN_URL} onClick={() => track('login_click', { location: 'footer' })} className="transition-colors hover:text-white">
                  Log in
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-[0.85rem] sm:flex-row sm:justify-between">
          <p>© {year} EyeOJob</p>
          <p>Made for people in the middle of a job search.</p>
        </div>
      </div>
    </footer>
  );
}

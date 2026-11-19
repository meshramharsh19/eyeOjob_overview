import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '../common/Logo';
import { ButtonLink } from '../common/Button';
import { LOGIN_URL, NAV_LINKS, REGISTER_URL } from '../../config/site';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape, return focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, []);

  return (
    <header
      data-hero-enter
      data-nav
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open
          ? 'bg-white/85 shadow-[0_1px_0_rgb(17_24_39/0.06)] backdrop-blur-xl backdrop-saturate-150'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow"
      >
        Skip to content
      </a>
      <nav className="shell flex h-16 items-center justify-between gap-6" aria-label="Main">
        <a href="#top" aria-label="EyeOJob home" className="rounded-md">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-md px-3 py-2 text-[0.9375rem] text-[#374151] transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href={LOGIN_URL} variant="quiet" trackEvent="login_click" trackProps={{ location: 'nav' }}>
            Log in
          </ButtonLink>
          <ButtonLink href={REGISTER_URL} trackEvent="signup_click" trackProps={{ location: 'nav' }}>
            Get started
          </ButtonLink>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <ul className="shell flex flex-col py-4">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 font-display text-2xl font-bold tracking-[-0.03em] text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="shell flex flex-col gap-3 pb-10 pt-2">
          <ButtonLink href={REGISTER_URL} size="lg" trackEvent="signup_click" trackProps={{ location: 'mobile_menu' }}>
            Get started
          </ButtonLink>
          <ButtonLink href={LOGIN_URL} size="lg" variant="secondary" trackEvent="login_click" trackProps={{ location: 'mobile_menu' }}>
            Log in
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

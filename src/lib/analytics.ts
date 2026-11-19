/**
 * Privacy-safe event tracking.
 *
 * Only a fixed set of event names and short, non-personal properties are allowed.
 * Never pass email contents, addresses, names or free text typed by a visitor.
 *
 * Providers: Plausible or GA4 (configured by env), otherwise events are pushed to
 * window.dataLayer if a tag manager is present, and logged in development.
 */

export type AnalyticsEvent =
  | 'hero_cta_click'
  | 'signup_click'
  | 'login_click'
  | 'demo_video_start'
  | 'demo_video_complete'
  | 'faq_toggle';

type SafeProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    plausible?: (event: string, options?: { props?: SafeProps }) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

const provider = import.meta.env.VITE_ANALYTICS_PROVIDER || '';
const MAX_VALUE_LENGTH = 64;

function sanitize(props: SafeProps = {}): SafeProps {
  const clean: SafeProps = {};
  for (const [key, value] of Object.entries(props)) {
    if (typeof value === 'string') {
      // Drop anything that looks like an email address; trim long strings.
      if (/@/.test(value)) continue;
      clean[key] = value.slice(0, MAX_VALUE_LENGTH);
    } else {
      clean[key] = value;
    }
  }
  return clean;
}

export function track(event: AnalyticsEvent, props?: SafeProps) {
  if (typeof window === 'undefined') return;
  const safe = sanitize(props);

  try {
    if (provider === 'plausible' && window.plausible) {
      window.plausible(event, { props: safe });
    } else if (provider === 'ga4' && window.gtag) {
      window.gtag('event', event, safe);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event, ...safe });
    }
  } catch {
    // Analytics must never break the page.
  }

  if (import.meta.env.DEV) {
    console.debug('[analytics]', event, safe);
  }
}

/** Loads the analytics script once, after the page is interactive. */
export function initAnalytics() {
  if (typeof window === 'undefined' || !provider) return;
  const load = () => {
    if (provider === 'plausible' && import.meta.env.VITE_PLAUSIBLE_DOMAIN) {
      const s = document.createElement('script');
      s.defer = true;
      s.dataset.domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN;
      s.src = 'https://plausible.io/js/script.js';
      document.head.appendChild(s);
      window.plausible =
        window.plausible ||
        ((...args: unknown[]) => {
          const w = window as unknown as { plausible: { q?: unknown[] } };
          (w.plausible.q = w.plausible.q || []).push(args);
        });
    }
    if (provider === 'ga4' && import.meta.env.VITE_GA4_ID) {
      const id = import.meta.env.VITE_GA4_ID;
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', id, { anonymize_ip: true });
    }
  };
  if ('requestIdleCallback' in window) {
    (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(load);
  } else {
    setTimeout(load, 1500);
  }
}

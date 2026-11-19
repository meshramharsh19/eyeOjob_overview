/**
 * Every external URL the marketing site uses lives here and comes from env vars.
 * The site never authenticates users itself — it only links to the existing app.
 */

const trimSlash = (url: string) => url.replace(/\/+$/, '');
const withLeadingSlash = (path: string) => (path.startsWith('/') ? path : `/${path}`);

const env = import.meta.env;

export const SITE_URL = trimSlash(env.VITE_SITE_URL || 'https://www.eyeojob.in');
export const APP_URL = trimSlash(env.VITE_APP_URL || 'https://eyeojob.in');
/** Not called from the browser. Kept for completeness and future status pages. */
export const API_URL = trimSlash(env.VITE_API_URL || 'https://eyeojob.in');

export const LOGIN_URL = `${APP_URL}${withLeadingSlash(env.VITE_LOGIN_PATH || '/login')}`;
export const REGISTER_URL = `${APP_URL}${withLeadingSlash(env.VITE_REGISTER_PATH || '/register')}`;

export const NAV_LINKS = [
  { label: 'Product', href: '#solution' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Demos', href: '#demos' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'FAQ', href: '#faq' },
] as const;

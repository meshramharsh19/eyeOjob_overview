/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_APP_URL?: string;
  readonly VITE_API_URL?: string;
  readonly VITE_LOGIN_PATH?: string;
  readonly VITE_REGISTER_PATH?: string;
  readonly VITE_ANALYTICS_PROVIDER?: 'plausible' | 'ga4' | '';
  readonly VITE_PLAUSIBLE_DOMAIN?: string;
  readonly VITE_GA4_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

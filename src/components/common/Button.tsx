import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { track, type AnalyticsEvent } from '../../lib/analytics';

type Variant = 'primary' | 'secondary' | 'quiet' | 'inverse';
type Size = 'md' | 'lg';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  /** Analytics event fired on click. Never include personal data in trackProps. */
  trackEvent?: AnalyticsEvent;
  trackProps?: Record<string, string>;
}

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium tracking-[-0.01em] transition-[background-color,color,box-shadow,transform] duration-200 ease-out active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-[3px]';

const variants: Record<Variant, string> = {
  primary:
    'bg-brand text-white shadow-[0_1px_0_rgb(255_255_255/0.2)_inset,0_8px_20px_-8px_rgb(37_99_235/0.6)] hover:bg-[#1d4fd8] focus-visible:outline-brand',
  secondary:
    'bg-white text-ink ring-1 ring-inset ring-line hover:ring-[#cbd5e1] hover:bg-[#fbfcfd] focus-visible:outline-brand',
  quiet: 'text-ink hover:text-brand focus-visible:outline-brand',
  inverse: 'bg-white text-night hover:bg-brand-50 focus-visible:outline-white',
};

const sizes: Record<Size, string> = {
  md: 'h-10 px-4 text-[0.9375rem] rounded-[10px]',
  lg: 'h-12 px-6 text-base rounded-[12px]',
};

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  trackEvent,
  trackProps,
  onClick,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={(e) => {
        if (trackEvent) track(trackEvent, trackProps);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

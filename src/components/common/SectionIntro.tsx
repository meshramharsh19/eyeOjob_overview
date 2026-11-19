import type { ReactNode } from 'react';

interface SectionIntroProps {
  id?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

/** Headline + supporting paragraph. No eyebrow labels — the headline does the work. */
export function SectionIntro({ id, title, children, align = 'left', tone = 'light', className = '' }: SectionIntroProps) {
  const center = align === 'center';
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-[46rem] ${className}`} data-intro>
      <h2 id={id} className={`text-headline ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {children && (
        <p
          className={`text-lede mt-5 ${center ? 'mx-auto' : ''} max-w-[38rem] ${
            tone === 'dark' ? 'text-[#94A3B8]' : 'text-muted'
          }`}
        >
          {children}
        </p>
      )}
    </div>
  );
}

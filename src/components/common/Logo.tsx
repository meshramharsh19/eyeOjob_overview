interface LogoProps {
  className?: string;
  tone?: 'ink' | 'white';
  showWordmark?: boolean;
}

/**
 * The EyeOJob mark: an "O" held inside four focus brackets — the product idea
 * (bringing scattered applications into focus) in one glyph.
 */
export function LogoMark({ className = 'h-7 w-7', tone = 'ink' }: Omit<LogoProps, 'showWordmark'>) {
  const stroke = tone === 'white' ? '#FFFFFF' : '#111827';
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <path d="M3 10V5.5A2.5 2.5 0 0 1 5.5 3H10" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M22 3h4.5A2.5 2.5 0 0 1 29 5.5V10" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M29 22v4.5a2.5 2.5 0 0 1-2.5 2.5H22" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M10 29H5.5A2.5 2.5 0 0 1 3 26.5V22" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="16" cy="16" r="6.25" stroke="#2563EB" strokeWidth="2.6" />
      <circle cx="16" cy="16" r="1.9" fill="#2563EB" />
    </svg>
  );
}

export function Logo({ className = '', tone = 'ink', showWordmark = true }: LogoProps) {
  if (!showWordmark) {
    return <LogoMark tone={tone} className={className} />;
  }

  return (
    <img
      src={tone === 'white' ? '/logo-dark.png' : '/logo-light.png'}
      alt="EyeOJob"
      className={`h-25 w-auto ${className}`}
    />
  );
}

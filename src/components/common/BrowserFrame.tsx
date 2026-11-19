import type { ReactNode } from 'react';

interface BrowserFrameProps {
  url?: string;
  children: ReactNode;
  className?: string;
}

/** Minimal app window used around product mockups. */
export function BrowserFrame({ url = 'app.eyeojob.in/dashboard', children, className = '' }: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-[var(--radius-frame)] bg-white shadow-[var(--shadow-frame)] ring-1 ring-[#e3e8ef] ${className}`}
    >
      <div className="flex h-9 items-center gap-3 border-b border-line bg-[#fafbfc] px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e2e6ec]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e2e6ec]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e2e6ec]" />
        </div>
        <div className="mx-auto flex h-5 min-w-0 max-w-[60%] items-center rounded-md bg-[#f0f2f5] px-3 text-[11px] text-muted">
          <span className="truncate">{url}</span>
        </div>
        <div className="w-[42px]" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

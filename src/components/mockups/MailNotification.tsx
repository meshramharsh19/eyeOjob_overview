import type { Status } from '../../data/applications';
import { StatusBadge } from '../common/StatusBadge';
import { FocusBrackets } from '../common/FocusBrackets';

interface MailNotificationProps {
  from: string;
  subject: string;
  meta: string;
  status: Status;
  className?: string;
  withBrackets?: boolean;
}

/** Small "email just arrived and was understood" card used around the hero. */
export function MailNotification({ from, subject, meta, status, className = '', withBrackets = true }: MailNotificationProps) {
  return (
    <div className={`relative ${className}`}>
      {withBrackets && <FocusBrackets className="-inset-2" size={12} />}
      <div className="w-[268px] rounded-[14px] bg-white/95 p-3.5 shadow-[var(--shadow-float)] ring-1 ring-black/5 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-[13px] font-semibold text-ink">{from}</p>
          <StatusBadge status={status} />
        </div>
        <p className="mt-1 truncate text-[12.5px] text-[#334155]">{subject}</p>
        <p className="mt-1.5 text-[11.5px] text-muted">{meta}</p>
      </div>
    </div>
  );
}

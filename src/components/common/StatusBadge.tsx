import type { Status } from '../../data/applications';

export const STATUS_STYLE: Record<Status, { bg: string; fg: string; dot: string }> = {
  Applied: { bg: '#EEF4FF', fg: '#1E40AF', dot: '#3B82F6' },
  Assessment: { bg: '#FEF6E4', fg: '#92400E', dot: '#D97706' },
  Interview: { bg: '#EDE9FE', fg: '#5B21B6', dot: '#7C3AED' },
  Offer: { bg: '#E8F7EE', fg: '#166534', dot: '#16A34A' },
  Rejected: { bg: '#F1F5F9', fg: '#475569', dot: '#94A3B8' },
};

interface StatusBadgeProps {
  status: Status;
  size?: 'sm' | 'md';
  className?: string;
}

export function StatusBadge({ status, size = 'sm', className = '' }: StatusBadgeProps) {
  const s = STATUS_STYLE[status];
  return (
    <span
      data-badge
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      } ${className}`}
      style={{ backgroundColor: s.bg, color: s.fg }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.dot }} />
      {status}
    </span>
  );
}

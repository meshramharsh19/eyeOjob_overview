import { LogoMark } from '../common/Logo';
import { StatusBadge } from '../common/StatusBadge';
import { ACTIVITY, APPLICATIONS, DASHBOARD_STATS } from '../../data/applications';
import { STATUS_STYLE } from '../common/StatusBadge';

/** PLACEHOLDER PRODUCT UI — the dashboard as it reads on a phone-sized screen. */
export function DashboardCompact() {
  return (
    <div data-dashboard className="overflow-hidden rounded-[22px] bg-paper ring-1 ring-line shadow-[var(--shadow-frame)]">
      <div className="flex items-center justify-between border-b border-line bg-white px-4 py-3">
        <span className="flex items-center gap-2">
          <LogoMark className="h-5 w-5" />
          <span className="font-display text-[15px] font-extrabold tracking-[-0.04em]">EyeOJob</span>
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-success" /> Gmail synced
        </span>
      </div>
      <div className="space-y-3 p-3.5">
        <div className="grid grid-cols-2 gap-2.5">
          {DASHBOARD_STATS.map((s) => (
            <div key={s.label} data-stat className="rounded-xl border border-line bg-white px-3 py-2.5">
              <p className="text-[11px] text-muted">{s.label}</p>
              <p className="tabular mt-0.5 font-display text-[24px] font-bold leading-none tracking-[-0.04em]">
                <span data-count-to={s.value}>{s.value}</span>
              </p>
            </div>
          ))}
        </div>
        <div data-dash-table className="rounded-xl border border-line bg-white">
          <p className="border-b border-line px-3.5 py-2.5 text-[13px] font-semibold">Recent applications</p>
          {APPLICATIONS.slice(0, 5).map((r) => (
            <div key={r.id} data-row className="flex items-center gap-2.5 border-b border-[#f0f2f5] px-3.5 py-2.5 last:border-b-0">
              <span
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-[10px] font-bold text-ink/70"
                style={{ backgroundColor: r.tint }}
              >
                {r.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium">{r.company}</span>
                <span className="block truncate text-[11.5px] text-muted">{r.role}</span>
              </span>
              <StatusBadge status={r.status} />
            </div>
          ))}
        </div>
        <div data-dash-activity className="rounded-xl border border-line bg-white p-3.5">
          <p className="text-[13px] font-semibold">Recent activity</p>
          <ul className="mt-2.5 space-y-2.5">
            {ACTIVITY.slice(0, 3).map((a) => (
              <li key={a.id} data-activity className="flex items-start gap-2.5 text-[12px] text-[#334155]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: STATUS_STYLE[a.status].dot }} />
                <span className="flex-1">{a.text}</span>
                <span className="text-[11px] text-muted">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

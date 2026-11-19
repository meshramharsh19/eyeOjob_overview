import { LayoutDashboard, Briefcase, TrendingUp, Mail, Settings, Search } from 'lucide-react';
import { LogoMark } from '../common/Logo';
import { StatusBadge, STATUS_STYLE } from '../common/StatusBadge';
import { ACTIVITY, APPLICATIONS, DASHBOARD_STATS, type Status } from '../../data/applications';

/**
 * PLACEHOLDER PRODUCT UI — a faithful-looking EyeOJob dashboard built in HTML.
 * Designed at 1200×760 and scaled by <ScaledCanvas>. Replace with real screenshots
 * if preferred; animation hooks rely on the data-* attributes below.
 */

export const DASHBOARD_SIZE = { width: 1200, height: 724 } as const;

const NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Applications', icon: Briefcase },
  { label: 'Analytics', icon: TrendingUp },
  { label: 'Gmail', icon: Mail },
  { label: 'Settings', icon: Settings },
];

const BREAKDOWN: { status: Status; count: number }[] = [
  { status: 'Applied', count: 24 },
  { status: 'Assessment', count: 7 },
  { status: 'Interview', count: 6 },
  { status: 'Offer', count: 1 },
  { status: 'Rejected', count: 10 },
];

export function Sidebar() {
  return (
    <aside data-dash-sidebar className="flex w-[216px] shrink-0 flex-col border-r border-line bg-[#fbfcfd] px-4 py-5">
      <div className="flex items-center gap-2 px-2">
        <LogoMark className="h-6 w-6" />
        <span className="font-display text-[17px] font-extrabold tracking-[-0.04em]">EyeOJob</span>
      </div>
      <nav className="mt-8 space-y-1" aria-hidden="true">
        {NAV.map(({ label, icon: Icon, active }) => (
          <div
            key={label}
            data-dash-nav
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[13.5px] ${
              active ? 'bg-white font-semibold text-ink shadow-[0_1px_2px_rgb(17_24_39/0.06)] ring-1 ring-line' : 'text-muted'
            }`}
          >
            <Icon size={16} strokeWidth={active ? 2.2 : 1.8} className={active ? 'text-brand' : ''} />
            {label}
          </div>
        ))}
      </nav>
      <div className="mt-auto rounded-xl border border-line bg-white p-3">
        <div className="flex items-center gap-2 text-[12.5px] font-semibold">
          <span className="h-2 w-2 rounded-full bg-success" />
          Gmail connected
        </div>
        <p className="mt-1 text-[11.5px] text-muted">riya.k@gmail.com</p>
        <p className="mt-2 text-[11.5px] text-muted">Last sync 4 min ago</p>
      </div>
    </aside>
  );
}

export function StatTiles() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {DASHBOARD_STATS.map((s) => (
        <div key={s.label} data-stat className="rounded-xl border border-line bg-white px-4 py-3.5">
          <p className="text-[12px] font-medium text-muted">{s.label}</p>
          <p className="tabular mt-1 font-display text-[30px] font-bold leading-none tracking-[-0.04em] text-ink">
            <span data-count-to={s.value}>{s.value}</span>
          </p>
          <p className="mt-2 text-[11.5px] text-muted">{s.note}</p>
        </div>
      ))}
    </div>
  );
}

export function ApplicationTable({ rows = APPLICATIONS }: { rows?: typeof APPLICATIONS }) {
  return (
    <div data-dash-table className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="text-[13.5px] font-semibold">Recent applications</p>
        <div className="flex h-7 w-[180px] items-center gap-2 rounded-md bg-[#f3f5f8] px-2.5 text-[11.5px] text-muted">
          <Search size={13} /> Search applications
        </div>
      </div>
      <div className="grid grid-cols-[1.6fr_1.4fr_1fr_0.9fr_0.6fr] gap-3 border-b border-line bg-[#fafbfc] px-4 py-2 text-[11px] font-medium text-muted">
        <span>Company</span>
        <span>Role</span>
        <span>Platform</span>
        <span>Status</span>
        <span className="text-right">Updated</span>
      </div>
      {rows.map((r) => (
        <div
          key={r.id}
          data-row
          className="grid grid-cols-[1.6fr_1.4fr_1fr_0.9fr_0.6fr] items-center gap-3 border-b border-[#f0f2f5] px-4 py-[9px] text-[12.5px] last:border-b-0"
        >
          <span className="flex min-w-0 items-center gap-2.5 font-medium text-ink">
            <span
              className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-[9.5px] font-bold text-ink/70"
              style={{ backgroundColor: r.tint }}
            >
              {r.initials}
            </span>
            <span className="truncate">{r.company}</span>
          </span>
          <span className="truncate text-[#334155]">{r.role}</span>
          <span className="truncate text-muted">{r.platform}</span>
          <span>
            <StatusBadge status={r.status} />
          </span>
          <span className="tabular text-right text-muted">{r.date}</span>
        </div>
      ))}
    </div>
  );
}

export function StatusBreakdown() {
  const total = BREAKDOWN.reduce((a, b) => a + b.count, 0);
  return (
    <div data-dash-breakdown className="rounded-xl border border-line bg-white p-4">
      <p className="text-[13.5px] font-semibold">Application status</p>
      <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-[#f1f5f9]">
        {BREAKDOWN.map((b) => (
          <span
            key={b.status}
            data-breakdown-bar
            className="h-full origin-left"
            style={{ width: `${(b.count / total) * 100}%`, backgroundColor: STATUS_STYLE[b.status].dot }}
          />
        ))}
      </div>
      <ul className="mt-3 space-y-1.5">
        {BREAKDOWN.map((b) => (
          <li key={b.status} className="flex items-center justify-between text-[12px]">
            <span className="flex items-center gap-2 text-[#334155]">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS_STYLE[b.status].dot }} />
              {b.status}
            </span>
            <span className="tabular font-medium text-ink">{b.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ActivityFeed() {
  return (
    <div data-dash-activity className="rounded-xl border border-line bg-white p-4">
      <p className="text-[13.5px] font-semibold">Recent activity</p>
      <ul className="mt-3 space-y-3">
        {ACTIVITY.map((a) => (
          <li key={a.id} data-activity className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: STATUS_STYLE[a.status].dot }} />
            <span className="min-w-0 flex-1 text-[12px] leading-snug text-[#334155]">{a.text}</span>
            <span className="text-[11px] text-muted">{a.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The full dashboard composition. */
export function Dashboard() {
  return (
    <div className="flex h-full w-full bg-paper text-ink" data-dashboard>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col gap-4 p-6">
        <div className="flex items-end justify-between" data-dash-header>
          <div>
            <p className="text-[12.5px] text-muted">Good morning, Riya</p>
            <p className="font-display text-[24px] font-bold tracking-[-0.035em]">Your job search</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[12px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Up to date with Gmail
          </div>
        </div>
        <StatTiles />
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_272px] gap-4">
          <ApplicationTable />
          <div className="flex flex-col gap-4">
            <StatusBreakdown />
            <ActivityFeed />
          </div>
        </div>
      </div>
    </div>
  );
}

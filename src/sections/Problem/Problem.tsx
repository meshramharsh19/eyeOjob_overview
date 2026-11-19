import { useRef, type CSSProperties } from 'react';
import { StatusBadge } from '../../components/common/StatusBadge';
import { APPLICATIONS } from '../../data/applications';
import { CHAOS_EMAILS, CHAOS_PINGS, CHAOS_SHEET_ROWS } from '../../data/emails';
import { useScene } from '../../hooks/useScene';
import { problemScene } from './problem.anim';

const PROBLEMS = [
  {
    title: 'Applications are scattered across platforms.',
    body: 'LinkedIn, Naukri, company career pages, referral forms. Each keeps its own record, and none of them talk to each other.',
    group: 'platform',
  },
  {
    title: 'Important updates are buried in email.',
    body: 'The assessment link, the interview invite, the quiet rejection — mixed in with newsletters, OTPs and everything else.',
    group: 'email',
  },
  {
    title: 'Progress is hard to see.',
    body: 'Without one view, you can’t easily tell how many applications are live, which went quiet, or what needs you next.',
    group: 'ping',
  },
] as const;

const PLATFORMS = ['LinkedIn', 'Naukri', 'Workday portal', 'Greenhouse'];

/* Scattered positions (percent of the stage) and rotation for each fragment. */
const LAYOUT = {
  platform: [
    { l: 4, t: 6, r: -6 },
    { l: 62, t: 3, r: 5 },
    { l: 70, t: 46, r: -4 },
    { l: 2, t: 58, r: 4 },
  ],
  sheet: { l: 46, t: 70, r: -3 },
  email: [
    { l: 16, t: 20, r: 3 },
    { l: 40, t: 12, r: -5 },
    { l: 8, t: 40, r: -2 },
    { l: 44, t: 52, r: 4 },
  ],
  ping: [
    { l: 66, t: 24, r: 6 },
    { l: 26, t: 82, r: -5 },
    { l: 2, t: 84, r: 3 },
    { l: 72, t: 86, r: -2 },
  ],
};

export function Problem() {
  const root = useRef<HTMLElement>(null);
  useScene(root, problemScene);

  const rows = APPLICATIONS.slice(0, 6);

  return (
    <section ref={root} aria-labelledby="problem-title" className="relative overflow-x-clip bg-paper">
      <div data-problem-pin className="shell grid min-h-[100svh] items-center gap-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-0">
        {/* Copy */}
        <div className="max-w-[34rem]">
          <h2 id="problem-title" className="text-headline-sm text-ink">
            Job searching is already hard. Tracking it shouldn’t be.
          </h2>
          <ol className="mt-10 space-y-7">
            {PROBLEMS.map((p) => (
              <li key={p.title} data-problem-item className="border-l-2 border-line pl-5 transition-colors" data-group={p.group}>
                <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[0.98rem] leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Stage: chaos → clarity */}
        <div
          data-problem-stage
          className="relative mx-auto aspect-[4/5] w-full max-w-[620px] sm:aspect-[1/1] lg:max-w-[min(620px,80svh)]"
          aria-label="Scattered job emails, spreadsheet rows and reminders coming together into one organized list"
          role="img"
        >
          {/* The organized result */}
          <div
            data-clarity-card
            className="absolute left-1/2 top-1/2 z-0 w-[min(440px,94%)] -translate-x-1/2 -translate-y-1/2 rounded-[16px] bg-white p-4 shadow-[var(--shadow-frame)] ring-1 ring-line sm:p-5"
          >
            <div data-clarity-header className="flex items-baseline justify-between border-b border-line pb-3">
              <p className="font-display text-[17px] font-bold tracking-[-0.03em]">All applications</p>
              <p className="tabular text-[12px] text-muted">48 tracked · 6 interviews</p>
            </div>
            <ul className="mt-1">
              {rows.map((r) => (
                <li
                  key={r.id}
                  data-clarity-row
                  className="flex items-center gap-3 border-b border-[#f0f2f5] py-2.5 last:border-b-0"
                >
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-[10px] font-bold text-ink/70"
                    style={{ backgroundColor: r.tint }}
                  >
                    {r.initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold text-ink">{r.company}</span>
                    <span className="block truncate text-[11.5px] text-muted">
                      {r.role} · {r.platform}
                    </span>
                  </span>
                  <StatusBadge status={r.status} />
                </li>
              ))}
            </ul>
          </div>

          {/* The chaos */}
          {PLATFORMS.map((name, i) => (
            <div
              key={name}
              data-fragment
              data-group="platform"
              data-target={i}
              className="absolute z-10 flex items-center gap-2 whitespace-nowrap rounded-lg bg-white px-3 py-2 text-[12.5px] font-medium text-[#334155] shadow-[var(--shadow-chip)] ring-1 ring-line"
              data-rot={LAYOUT.platform[i].r}
              style={pos(LAYOUT.platform[i])}
            >
              <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
              {name}
              <span className="hidden text-muted sm:inline">· 3 tabs open</span>
            </div>
          ))}

          <div
            data-fragment
            data-group="platform"
            data-target={4}
            className="absolute z-10 w-[190px] sm:w-[230px] overflow-hidden rounded-md bg-white text-[11px] shadow-[var(--shadow-chip)] ring-1 ring-[#d1d5db]"
            data-rot={LAYOUT.sheet.r}
            style={pos(LAYOUT.sheet)}
          >
            <div className="grid grid-cols-4 bg-[#f3f4f6] text-[10px] font-semibold text-[#6b7280]">
              {['Company', 'Role', 'Site', 'Status'].map((h) => (
                <span key={h} className="border-r border-[#e5e7eb] px-1.5 py-1 last:border-r-0">
                  {h}
                </span>
              ))}
            </div>
            {CHAOS_SHEET_ROWS.map((row, i) => (
              <div key={i} className="grid grid-cols-4 border-t border-[#e5e7eb] text-[#374151]">
                {row.map((c, j) => (
                  <span key={j} className="truncate border-r border-[#e5e7eb] px-1.5 py-1 last:border-r-0">
                    {c || ' '}
                  </span>
                ))}
              </div>
            ))}
          </div>

          {CHAOS_EMAILS.map((m, i) => (
            <div
              key={m.id}
              data-fragment
              data-group="email"
              data-target={i + 1}
              className="absolute z-10 w-[190px] sm:w-[230px] rounded-[10px] bg-white px-3 py-2.5 shadow-[var(--shadow-chip)] ring-1 ring-line"
              data-rot={LAYOUT.email[i].r}
              style={pos(LAYOUT.email[i])}
            >
              <p className="truncate text-[11px] text-muted">{m.from}</p>
              <p className="mt-0.5 truncate text-[12.5px] font-medium text-ink">{m.subject}</p>
            </div>
          ))}

          {CHAOS_PINGS.map((p, i) => (
            <div
              key={p}
              data-fragment
              data-group="ping"
              data-target="header"
              className="absolute z-10 rounded-full bg-ink px-3 py-1.5 text-[11.5px] font-medium text-white shadow-[var(--shadow-chip)]"
              data-rot={LAYOUT.ping[i].r}
              style={pos(LAYOUT.ping[i])}
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Position + rotation for a fragment. Rotation is applied by the scene (GSAP) so it can resolve to 0. */
function pos({ l, t }: { l: number; t: number; r: number }): CSSProperties {
  return { left: `${l}%`, top: `${t}%` };
}

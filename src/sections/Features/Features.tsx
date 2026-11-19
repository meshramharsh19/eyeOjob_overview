import { useRef, useState, type ReactNode } from 'react';
import { Mail } from 'lucide-react';
import { StatusBadge, STATUS_STYLE } from '../../components/common/StatusBadge';
import { APPLICATIONS, WEEKLY, type Status } from '../../data/applications';
import { useScene } from '../../hooks/useScene';
import { featuresScene } from './features.anim';

interface TileProps {
  title: string;
  body: string;
  className?: string;
  tone?: 'card' | 'tint' | 'night';
  children: ReactNode;
}

function Tile({ title, body, className = '', tone = 'card', children }: TileProps) {
  const tones = {
    card: 'bg-white ring-1 ring-line',
    tint: 'bg-brand-50 ring-1 ring-brand-100',
    night: 'bg-night text-white',
  };
  return (
    <article data-tile className={`flex flex-col overflow-hidden rounded-[20px] p-6 sm:p-7 ${tones[tone]} ${className}`}>
      <h3 className={`font-display text-[1.25rem] font-bold tracking-[-0.03em] ${tone === 'night' ? 'text-white' : 'text-ink'}`}>
        {title}
      </h3>
      <p className={`mt-2 max-w-[30rem] text-[0.95rem] leading-relaxed ${tone === 'night' ? 'text-[#94A3B8]' : 'text-muted'}`}>
        {body}
      </p>
      <div className="mt-7 flex flex-1 flex-col justify-end">{children}</div>
    </article>
  );
}

const INBOX = [
  { from: 'Northwind Labs', subject: 'Interview: Frontend Engineer', job: true },
  { from: 'Bank alerts', subject: 'Your one-time password is 4821', job: false },
  { from: 'Workday', subject: 'Kestrel Health — application received', job: true },
  { from: 'Weekend Deals', subject: '40% off everything until Sunday', job: false },
  { from: 'Greenhouse', subject: 'Your online assessment is ready', job: true },
];

const STATUSES: Status[] = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

function StatusDemo() {
  const [status, setStatus] = useState<Status>('Interview');
  return (
    <div className="rounded-[14px] bg-white p-4 ring-1 ring-line">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-semibold text-ink">Northwind Labs</p>
          <p className="truncate text-[12px] text-muted">Frontend Engineer</p>
        </div>
        <StatusBadge status={status} size="md" />
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Change the example status">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={status === s}
            onClick={() => setStatus(s)}
            className={`rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors ${
              status === s ? 'bg-ink text-white' : 'bg-paper text-[#475569] hover:bg-[#e9edf2]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Features() {
  const root = useRef<HTMLElement>(null);
  useScene(root, featuresScene);
  const maxWeek = Math.max(...WEEKLY);

  return (
    <section ref={root} aria-labelledby="features-title" className="bg-white py-24 sm:py-32">
      <div className="shell">
        <div className="max-w-[46rem]">
          <h2 id="features-title" className="text-headline text-ink">
            Everything you need to stay organized.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-6 lg:mt-16">
          {/* 1. Gmail integration */}
          <Tile
            className="md:col-span-3 lg:col-span-2"
            title="Gmail integration"
            body="Connect once through Google. EyeOJob keeps checking for new job emails so you don’t have to."
          >
            <div className="rounded-[14px] bg-paper p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-brand ring-1 ring-line">
                  <Mail size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-ink">riya.k@gmail.com</p>
                  <p className="text-[12px] text-muted">Last sync 4 min ago</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-success" aria-label="Connected" />
              </div>
              <ul className="mt-4 space-y-2 border-t border-line pt-4 text-[12.5px]">
                <li className="flex justify-between gap-3">
                  <span className="truncate text-[#334155]">Interview: Frontend Engineer</span>
                  <span className="shrink-0 text-muted">2h</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span className="truncate text-[#334155]">Your online assessment is ready</span>
                  <span className="shrink-0 text-muted">5h</span>
                </li>
              </ul>
            </div>
          </Tile>

          {/* 2. Classification */}
          <Tile
            tone="night"
            className="md:col-span-3 lg:col-span-4"
            title="Intelligent email classification"
            body="Every email is checked first. Job-related messages continue; OTPs, offers from shops and newsletters are left alone."
          >
            <ul className="divide-y divide-white/[0.07] overflow-hidden rounded-[14px] bg-night-2 ring-1 ring-white/10">
              {INBOX.map((m) => (
                <li key={m.subject} data-inbox-row className="flex items-center gap-3 px-4 py-2.5">
                  <span className={`w-[84px] shrink-0 truncate text-[12.5px] sm:w-[104px] ${m.job ? 'font-semibold text-white' : 'text-[#64748B]'}`}>
                    {m.from}
                  </span>
                  <span className={`min-w-0 flex-1 truncate text-[12.5px] ${m.job ? 'text-[#CBD5E1]' : 'text-[#64748B]'}`}>
                    {m.subject}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      m.job ? 'bg-brand text-white' : 'bg-white/[0.06] text-[#64748B]'
                    }`}
                  >
                    {m.job ? 'Job' : 'Skipped'}
                  </span>
                </li>
              ))}
            </ul>
          </Tile>

          {/* 3. Extraction */}
          <Tile
            tone="tint"
            className="md:col-span-3"
            title="AI-powered data extraction"
            body="Emails from known applicant tracking systems are read by dedicated parsers. For everything else, AI-assisted extraction finds the details."
          >
            <div className="rounded-[14px] bg-white p-4 ring-1 ring-brand-100">
              <p className="text-[12.5px] leading-relaxed text-[#475569]">
                “…excited to invite you to interview for the <b className="font-semibold text-ink">Frontend Engineer</b>{' '}
                position at <b className="font-semibold text-ink">Northwind Labs</b>…”
              </p>
              <dl className="mt-3 grid gap-2 border-t border-line pt-3 sm:grid-cols-3">
                {[
                  ['Company', 'Northwind Labs'],
                  ['Role', 'Frontend Engineer'],
                  ['Platform', 'LinkedIn'],
                ].map(([k, v]) => (
                  <div key={k} className="min-w-0">
                    <dt className="text-[11px] text-muted">{k}</dt>
                    <dd className="truncate text-[12.5px] font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Tile>

          {/* 4. Centralized tracking */}
          <Tile
            className="md:col-span-3"
            title="Centralized application tracking"
            body="LinkedIn, Naukri, Workday, Greenhouse or a company’s own site — every application lands in the same list."
          >
            <div className="overflow-hidden rounded-[14px] ring-1 ring-line">
              {APPLICATIONS.slice(0, 4).map((r) => (
                <div key={r.id} className="flex items-center gap-3 border-b border-line bg-white px-4 py-2.5 last:border-b-0">
                  <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-ink">{r.company}</span>
                  <span className="hidden w-[92px] shrink-0 truncate text-[12px] text-muted min-[400px]:block">{r.platform}</span>
                  <StatusBadge status={r.status} />
                </div>
              ))}
            </div>
          </Tile>

          {/* 5. Status management (interactive) */}
          <Tile
            className="md:col-span-3 lg:col-span-2"
            title="Status management"
            body="Statuses update from your emails, and you stay in control. Try changing this one."
          >
            <StatusDemo />
          </Tile>

          {/* 6. Analytics */}
          <Tile
            className="md:col-span-3 lg:col-span-4"
            title="Job search analytics"
            body="See how many applications you send each week and how they are spread across stages."
          >
            <div className="grid gap-6 sm:grid-cols-[1.4fr_1fr] sm:items-end">
              <div>
                <p className="text-[12px] text-muted">Applications per week</p>
                <div className="mt-3 flex h-[112px] items-end gap-2" aria-label={`Weekly applications: ${WEEKLY.join(', ')}`} role="img">
                  {WEEKLY.map((v, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                      <span
                        data-bar
                        className={`w-full origin-bottom rounded-t-[5px] ${i === WEEKLY.length - 1 ? 'bg-brand' : 'bg-[#c7d7fb]'}`}
                        style={{ height: `${(v / maxWeek) * 92}px` }}
                      />
                      <span className="tabular text-[10.5px] text-muted">W{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ul className="space-y-2">
                {(['Applied', 'Assessment', 'Interview', 'Offer'] as Status[]).map((s, i) => (
                  <li key={s} className="flex items-center gap-3 text-[12.5px]">
                    <span className="w-[78px] text-[#475569]">{s}</span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper">
                      <span
                        data-bar
                        className="block h-full origin-left rounded-full"
                        style={{ width: `${[100, 29, 25, 4][i]}%`, backgroundColor: STATUS_STYLE[s].dot }}
                      />
                    </span>
                    <span className="tabular w-5 text-right font-medium text-ink">{[24, 7, 6, 1][i]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

import { useRef, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DEMO_EMAIL, DEMO_RECORD } from '../../data/emails';
import { useScene } from '../../hooks/useScene';
import { emailIntelligenceScene } from './emailIntelligence.anim';

/** A phrase in the email that the pipeline "finds". */
function Found({ id, children }: { id: string; children: ReactNode }) {
  return (
    <span data-ei-target={id} data-ei-mark className="rounded-[4px] bg-brand/10 px-0.5 font-medium text-ink">
      {children}
    </span>
  );
}

const FIELDS = [
  { id: 'company', label: 'Company', value: DEMO_RECORD.company },
  { id: 'role', label: 'Role', value: DEMO_RECORD.role },
  { id: 'platform', label: 'Platform', value: DEMO_RECORD.platform },
] as const;

export function EmailIntelligence() {
  const root = useRef<HTMLElement>(null);
  useScene(root, emailIntelligenceScene);

  return (
    <section
      ref={root}
      aria-labelledby="ei-title"
      className="dot-grid-night relative overflow-x-clip bg-night text-white"
    >
      <div data-ei-pin className="shell flex min-h-[100svh] flex-col justify-center py-24 lg:py-12">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-12 lg:gap-y-8 ei-grid">
          <div className="mb-6 lg:mb-0 lg:self-end lg:[grid-area:intro]">
            <h2 id="ei-title" className="text-headline-sm text-white">
              Your inbox becomes an organized job search.
            </h2>
            <p className="mt-4 max-w-[30rem] text-[1.0625rem] leading-relaxed text-[#94A3B8]">
              Follow one email through EyeOJob: classified, read, and saved as an application record.
            </p>
          </div>

          {/* The email */}
          <article
            data-ei-email
            aria-label="Example recruiter email"
            className="relative rounded-[18px] bg-white p-5 text-[#334155] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:p-7 lg:[grid-area:email]"
          >
            <header data-ei-target="header" className="border-b border-line pb-4">
              <h3 className="font-display text-[1.125rem] font-bold leading-snug tracking-[-0.02em] text-ink sm:text-[1.25rem]">
                {DEMO_EMAIL.subject}
              </h3>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[13px]">
                <p>
                  <span className="font-semibold text-ink">{DEMO_EMAIL.fromName}</span>{' '}
                  <span className="text-muted">&lt;{DEMO_EMAIL.fromAddress}&gt;</span>
                </p>
                <p className="text-muted">{DEMO_EMAIL.date}</p>
              </div>
              <p className="mt-0.5 text-[13px] text-muted">to {DEMO_EMAIL.to}</p>
            </header>

            <div className="space-y-3.5 pt-4 text-[14.5px] leading-[1.7] sm:text-[15px]">
              <p>Hi Riya,</p>
              <p>
                Thank you for applying for the <Found id="role">Full-Stack Developer</Found> role at{' '}
                <Found id="company">Halden Systems</Found>. We enjoyed reviewing your profile and would like to invite
                you to the next step: an <Found id="status">online assessment</Found>.
              </p>
              <p>{DEMO_EMAIL.closing}</p>
              <p className="text-[13.5px] text-muted">
                Halden Systems Talent Team
                <br />
                Sent via <Found id="platform">Greenhouse</Found>
              </p>
            </div>

            {/* Autofocus brackets that travel between the phrases (desktop) */}
            <span data-ei-focus aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
              {(['tl', 'tr', 'br', 'bl'] as const).map((c) => (
                <span
                  key={c}
                  data-ei-corner={c}
                  className="absolute left-0 top-0 block h-[14px] w-[14px] border-brand"
                  style={{
                    borderTopWidth: c[0] === 't' ? 2 : 0,
                    borderBottomWidth: c[0] === 'b' ? 2 : 0,
                    borderLeftWidth: c[1] === 'l' ? 2 : 0,
                    borderRightWidth: c[1] === 'r' ? 2 : 0,
                  }}
                />
              ))}
            </span>
          </article>

          {/* What EyeOJob understood */}
          <div className="space-y-3 lg:self-start lg:[grid-area:panel]" data-ei-panel>
            <div data-ei-step="header" className="rounded-[14px] border border-white/10 bg-night-2 px-5 py-4">
              <p className="text-[13px] text-[#94A3B8]">Classification</p>
              <p data-ei-value className="mt-1 flex items-center gap-2 text-[15px] font-semibold text-white">
                <Check size={16} strokeWidth={3} className="text-electric" />
                {DEMO_RECORD.classification}
              </p>
            </div>

            <div className="overflow-hidden rounded-[14px] border border-white/10 bg-night-2">
              <p className="border-b border-white/10 px-5 py-3 text-[13px] text-[#94A3B8]">Extracted details</p>
              <dl>
                {FIELDS.map((f) => (
                  <div
                    key={f.id}
                    data-ei-step={f.id}
                    className="flex items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-3.5"
                  >
                    <dt className="text-[13.5px] text-[#94A3B8]">{f.label}</dt>
                    <dd data-ei-value className="truncate text-[15px] font-semibold text-white">
                      {f.value}
                    </dd>
                  </div>
                ))}
                <div data-ei-step="status" className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-[13.5px] text-[#94A3B8]">Status</dt>
                  <dd data-ei-value>
                    <StatusBadge status={DEMO_RECORD.status} size="md" />
                  </dd>
                </div>
              </dl>
            </div>

            <div
              data-ei-step="record"
              className="flex items-center gap-3 rounded-[14px] border border-success/40 bg-success/10 px-5 py-4"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-success text-white">
                <Check size={16} strokeWidth={3} />
              </span>
              <div data-ei-value>
                <p className="text-[15px] font-semibold text-white">Saved to your applications</p>
                <p className="text-[13px] text-[#94A3B8]">
                  {DEMO_RECORD.company} · {DEMO_RECORD.role} · received {DEMO_RECORD.received}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

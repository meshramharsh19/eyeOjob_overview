import { useRef } from 'react';
import { Check, Mail } from 'lucide-react';
import { SectionIntro } from '../../components/common/SectionIntro';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useScene } from '../../hooks/useScene';
import { howItWorksScene } from './howItWorks.anim';

function ConnectVisual() {
  return (
    <div className="rounded-[14px] border border-line bg-white p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand">
          <Mail size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13.5px] font-semibold text-ink">Gmail</p>
          <p className="truncate text-[12px] text-muted">riya.k@gmail.com</p>
        </div>
        <span data-flow-connected className="inline-flex items-center gap-1 rounded-full bg-[#E8F7EE] px-2 py-1 text-[11.5px] font-medium text-[#166534]">
          <Check size={12} strokeWidth={3} /> Connected
        </span>
      </div>
      <p className="mt-3 border-t border-line pt-3 text-[12px] leading-relaxed text-muted">
        Signed in through Google’s consent screen. EyeOJob starts looking for job emails.
      </p>
    </div>
  );
}

function DetectVisual() {
  return (
    <div className="rounded-[14px] border border-line bg-white p-4 text-[12.5px] leading-relaxed text-[#334155]">
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 truncate text-[11.5px] text-muted">no-reply@us.greenhouse-mail.io</p>
        <span data-flow-tag className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand">
          Job-related
        </span>
      </div>
      <p className="mt-2">
        Thanks for applying for the{' '}
        <mark data-flow-mark className="rounded bg-brand/[0.08] px-0.5 text-ink ring-1 ring-brand/55">
          Full-Stack Developer
        </mark>{' '}
        role at{' '}
        <mark data-flow-mark className="rounded bg-brand/[0.08] px-0.5 text-ink ring-1 ring-brand/55">
          Halden Systems
        </mark>
        . Your next step is an{' '}
        <mark data-flow-mark className="rounded bg-brand/[0.08] px-0.5 text-ink ring-1 ring-brand/55">
          online assessment
        </mark>
        .
      </p>
    </div>
  );
}

function RecordVisual() {
  return (
    <div className="rounded-[14px] border border-line bg-white">
      <div className="flex items-center gap-3 p-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#FEF3C7] text-[11px] font-bold text-ink/70">HS</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13.5px] font-semibold text-ink">Halden Systems</p>
          <p className="truncate text-[12px] text-muted">Full-Stack Developer · Greenhouse</p>
        </div>
        <StatusBadge status="Assessment" />
      </div>
      <p className="border-t border-line px-4 py-3 text-[12px] text-muted">Added to your applications · 11 Nov</p>
    </div>
  );
}

const STEPS = [
  {
    title: 'Connect Gmail',
    body: 'Sign in with Google and approve access. There’s nothing to forward and no spreadsheet to set up.',
    Visual: ConnectVisual,
  },
  {
    title: 'Detect and extract',
    body: 'EyeOJob classifies incoming email, keeps the job-related messages, and reads the company, role, platform and stage from each.',
    Visual: DetectVisual,
  },
  {
    title: 'Organize in your dashboard',
    body: 'Each email creates or updates an application record, so your dashboard reflects what actually happened.',
    Visual: RecordVisual,
  },
];

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  useScene(root, howItWorksScene);

  return (
    <section ref={root} id="how-it-works" aria-labelledby="how-title" className="bg-white py-24 sm:py-32">
      <div className="shell">
        <SectionIntro id="how-title" title="From inbox to insight. Automatically.">
          Three stages, and you only do the first one.
        </SectionIntro>

        <div className="relative mt-14 lg:mt-20">
          {/* Connector: horizontal on desktop, vertical on smaller screens */}
          <div aria-hidden="true" className="absolute left-0 right-0 top-[19px] hidden h-px bg-line lg:block">
            <div data-flow-line="x" className="h-full origin-left bg-brand" />
          </div>
          <div aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-px bg-line lg:hidden">
            <div data-flow-line="y" className="h-full w-full origin-top bg-brand" />
          </div>

          <ol className="relative grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-3 lg:gap-10">
            {STEPS.map(({ title, body, Visual }, i) => (
              <li key={title} data-flow-step className="relative min-w-0 pl-14 lg:pl-0">
                <span
                  data-flow-dot
                  className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full bg-white font-display text-[15px] font-bold text-ink ring-1 ring-line lg:relative"
                >
                  {i + 1}
                </span>
                <h3 className="text-title mt-0 text-ink lg:mt-7">{title}</h3>
                <p className="mt-3 max-w-[24rem] text-[0.98rem] leading-relaxed text-muted">{body}</p>
                <div data-flow-visual className="mt-6 max-w-[26rem]">
                  <Visual />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

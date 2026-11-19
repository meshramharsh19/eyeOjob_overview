import { useRef, type ReactNode } from 'react';
import { Mail } from 'lucide-react';
import { SectionIntro } from '../../components/common/SectionIntro';
import { StatusBadge, STATUS_STYLE } from '../../components/common/StatusBadge';
import type { Status } from '../../data/applications';
import { useScene } from '../../hooks/useScene';
import { pipelineScene } from './pipeline.anim';

interface MiniCard {
  company: string;
  role: string;
}

const COLUMNS: { status: Status; count: number; cards: MiniCard[]; event?: string }[] = [
  {
    status: 'Applied',
    count: 24,
    cards: [
      { company: 'Brightwave Analytics', role: 'Data Analyst' },
      { company: 'Kestrel Health', role: 'Software Engineer I' },
    ],
    event: 'Application confirmation · 21 Oct',
  },
  { status: 'Assessment', count: 7, cards: [{ company: 'Halden Systems', role: 'Full-Stack Developer' }], event: 'Assessment invite · 25 Oct' },
  { status: 'Interview', count: 6, cards: [{ company: 'Northwind Labs', role: 'Frontend Engineer' }], event: 'Interview request · 30 Oct' },
  { status: 'Offer', count: 1, cards: [], event: 'Offer email · 6 Nov' },
  { status: 'Rejected', count: 10, cards: [{ company: 'Orbital Freight', role: 'Backend Developer' }] },
];

const TRAVELER = { company: 'Meridian Pay', role: 'React Developer' };
const STAGES: Status[] = ['Applied', 'Assessment', 'Interview', 'Offer'];

function Card({ company, role, children }: MiniCard & { children?: ReactNode }) {
  return (
    <div className="rounded-[10px] bg-white p-3 shadow-[0_1px_2px_rgb(17_24_39/0.05)] ring-1 ring-line">
      <p className="truncate text-[13px] font-semibold text-ink">{company}</p>
      <p className="truncate text-[12px] text-muted">{role}</p>
      {children}
    </div>
  );
}

export function ApplicationPipeline() {
  const root = useRef<HTMLElement>(null);
  useScene(root, pipelineScene);

  return (
    <section ref={root} aria-labelledby="pipeline-title" className="bg-paper py-24 sm:py-32">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <SectionIntro id="pipeline-title" title="Know where every opportunity stands.">
            Applications move through stages. EyeOJob shows each one in the stage it has reached, with the email that
            moved it there.
          </SectionIntro>
          <p className="max-w-[26rem] text-[0.92rem] leading-relaxed text-muted lg:justify-self-end">
            <span className="mr-2 inline-block rounded-full bg-white px-2 py-0.5 text-[12px] font-medium text-ink ring-1 ring-line">
              Illustration
            </span>
            The moving card below is a demonstration. In EyeOJob, a status changes when a processed email signals a new
            stage — or when you change it yourself.
          </p>
        </div>

        <div className="no-scrollbar -mx-[var(--gutter)] mt-12 overflow-x-auto px-[var(--gutter)] [--gutter:clamp(1.25rem,0.6rem+3vw,3rem)] lg:mx-0 lg:mt-16 lg:overflow-visible lg:px-0">
          <div data-board className="relative grid min-w-[1000px] grid-cols-5 gap-3 lg:min-w-0">
            {COLUMNS.map((col) => {
              const stageIndex = STAGES.indexOf(col.status);
              const isOffer = col.status === 'Offer';
              return (
                <div key={col.status} data-column={col.status} className="rounded-[16px] bg-[#eceff4] p-2.5">
                  <div className="flex items-center justify-between px-1.5 pb-3 pt-1">
                    <span className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS_STYLE[col.status].dot }} />
                      {col.status}
                    </span>
                    <span className="tabular text-[12px] text-muted">{col.count}</span>
                  </div>

                  <div className="space-y-2">
                    {stageIndex >= 0 && (
                      <div data-slot={stageIndex} className={`relative ${isOffer ? '' : 'hidden lg:block'}`}>
                        {/* Static copy: visible on smaller screens (final state) and as the landing slot on desktop */}
                        <div className={isOffer ? 'lg:invisible' : 'invisible'} data-slot-static>
                          <Card {...TRAVELER}>
                            <StatusBadge status={col.status} className="mt-2" />
                          </Card>
                        </div>
                        <div
                          data-slot-outline
                          aria-hidden="true"
                          className="absolute inset-0 hidden rounded-[10px] border border-dashed border-[#cdd3dc] lg:block"
                        />
                      </div>
                    )}
                    {col.cards.map((c) => (
                      <Card key={c.company} {...c} />
                    ))}
                  </div>

                  {col.event && (
                    <p
                      data-event={stageIndex}
                      className={`mt-3 items-center gap-1.5 px-1.5 text-[11.5px] text-muted ${isOffer ? 'flex' : 'hidden lg:flex'}`}
                    >
                      <Mail size={12} className="shrink-0" />
                      <span className="truncate">{col.event}</span>
                    </p>
                  )}
                </div>
              );
            })}

            {/* The travelling card (desktop) */}
            <div data-traveler aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block">
              <div className="rounded-[10px] bg-white p-3 shadow-[0_18px_40px_-16px_rgb(37_99_235/0.45)] ring-2 ring-brand">
                <p className="truncate text-[13px] font-semibold text-ink">{TRAVELER.company}</p>
                <p className="truncate text-[12px] text-muted">{TRAVELER.role}</p>
                <div className="relative mt-2 h-[22px]">
                  {STAGES.map((s) => (
                    <span key={s} data-traveler-badge={s} className="absolute left-0 top-0">
                      <StatusBadge status={s} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

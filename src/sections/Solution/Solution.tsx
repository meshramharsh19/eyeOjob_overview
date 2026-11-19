import { useRef } from 'react';
import { SectionIntro } from '../../components/common/SectionIntro';
import { BrowserFrame } from '../../components/common/BrowserFrame';
import { ScaledCanvas } from '../../components/mockups/ScaledCanvas';
import { Dashboard, DASHBOARD_SIZE } from '../../components/mockups/Dashboard';
import { DashboardCompact } from '../../components/mockups/DashboardCompact';
import { useScene } from '../../hooks/useScene';
import { solutionScene } from './solution.anim';

const NOTES = [
  {
    title: 'Your numbers, current',
    body: 'Total applications, what’s still in progress, interviews and offers — counted from your records, not from memory.',
  },
  {
    title: 'One table for everything',
    body: 'Company, role, platform, status and the last update for every application, wherever you applied.',
  },
  {
    title: 'What changed, and when',
    body: 'Recent activity shows the latest updates EyeOJob picked up from your inbox.',
  },
];

export function Solution() {
  const root = useRef<HTMLElement>(null);
  useScene(root, solutionScene);

  return (
    <section ref={root} id="solution" aria-labelledby="solution-title" className="bg-paper pb-24 pt-28 sm:pb-32 lg:pt-40">
      <div className="shell">
        <SectionIntro id="solution-title" align="center" title="Meet your job search command center.">
          Every application you’ve sent, what each one is waiting on, and what moved recently — on one screen.
        </SectionIntro>

        {/* Desktop & tablet: the full dashboard */}
        <div className="mx-auto mt-14 hidden max-w-[1200px] md:block lg:mt-20">
          <div data-solution-mask className="will-change-[clip-path]">
            <div data-solution-lens>
              <BrowserFrame>
                <ScaledCanvas designWidth={DASHBOARD_SIZE.width} designHeight={DASHBOARD_SIZE.height}>
                  <Dashboard />
                </ScaledCanvas>
              </BrowserFrame>
            </div>
          </div>
        </div>

        {/* Phones: the same information, laid out for a narrow screen */}
        <div className="mx-auto mt-12 max-w-[420px] md:hidden" data-solution-compact>
          <DashboardCompact />
        </div>

        <div className="mx-auto mt-14 grid max-w-[1100px] gap-8 sm:grid-cols-3 sm:gap-10 lg:mt-16">
          {NOTES.map((n) => (
            <div key={n.title} data-solution-note className="border-t border-[#d8dde5] pt-5">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">{n.title}</h3>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{n.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

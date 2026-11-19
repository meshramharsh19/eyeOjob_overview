import { StatusBadge } from '../../components/common/StatusBadge';
import type { Status } from '../../data/applications';

const PANELS: {
  who: string;
  situation: string;
  benefit: string;
  example: { company: string; role: string; status: Status };
  tone: 'paper' | 'tint' | 'night';
}[] = [
  {
    who: 'Students',
    situation: 'Internships, campus drives and off-campus applications, all at the same time.',
    benefit:
      'Keep placement emails and your own applications in one list, and spot assessment invites before their deadlines slip past.',
    example: { company: 'Brightwave Analytics', role: 'Data Analyst Intern', status: 'Assessment' },
    tone: 'paper',
  },
  {
    who: 'Fresh graduates',
    situation: 'Applying widely, hearing back slowly.',
    benefit:
      'When applications go out every week, EyeOJob keeps the count — what’s still open, what went quiet, and what turned into an interview.',
    example: { company: 'Kestrel Health', role: 'Software Engineer I', status: 'Applied' },
    tone: 'tint',
  },
  {
    who: 'Working professionals',
    situation: 'Searching quietly, around a full-time job.',
    benefit:
      'Recruiter emails land in a busy inbox. EyeOJob pulls them out and keeps your search organized, without a spreadsheet to maintain.',
    example: { company: 'Northwind Labs', role: 'Senior Frontend Engineer', status: 'Interview' },
    tone: 'night',
  },
];

const TONES = {
  paper: { panel: 'bg-paper', title: 'text-ink', text: 'text-[#475569]', who: 'text-muted' },
  tint: { panel: 'bg-brand-50', title: 'text-ink', text: 'text-[#475569]', who: 'text-brand' },
  night: { panel: 'bg-night', title: 'text-white', text: 'text-[#94A3B8]', who: 'text-electric' },
};

export function Audience() {
  return (
    <section aria-labelledby="audience-title" className="bg-white py-24 sm:py-32">
      <div className="shell">
        <h2 id="audience-title" className="text-headline max-w-[44rem] text-ink">
          Who is it for?
        </h2>
        <p className="text-lede mt-5 max-w-[36rem] text-muted">
          Anyone sending more applications than they can comfortably keep in their head.
        </p>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3">
          {PANELS.map((p) => {
            const t = TONES[p.tone];
            return (
              <article key={p.who} className={`flex min-h-[26rem] flex-col rounded-[24px] p-7 sm:p-8 ${t.panel}`}>
                <h3 className={`text-[0.95rem] font-semibold ${t.who}`}>{p.who}</h3>
                <p className={`mt-4 font-display text-[1.625rem] font-bold leading-[1.12] tracking-[-0.035em] ${t.title}`}>
                  {p.situation}
                </p>
                <p className={`mt-4 text-[0.98rem] leading-relaxed ${t.text}`}>{p.benefit}</p>
                <div className="mt-auto pt-8">
                  <div className="flex items-center gap-3 rounded-[12px] bg-white px-4 py-3 shadow-[0_1px_2px_rgb(17_24_39/0.06)] ring-1 ring-black/5">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-ink">{p.example.company}</p>
                      <p className="truncate text-[12px] text-muted">{p.example.role}</p>
                    </div>
                    <StatusBadge status={p.example.status} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

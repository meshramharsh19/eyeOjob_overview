import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ as ITEMS } from '../../data/faq';
import { track } from '../../lib/analytics';

export function FAQ() {
  const [open, setOpen] = useState<string | null>(ITEMS[0]?.id ?? null);
  const base = useId();

  const toggle = (id: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    track('faq_toggle', { question: id, action: next === id ? 'open' : 'close' });
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-paper py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="faq-title" className="text-headline-sm text-ink">
            Questions, answered.
          </h2>
          <p className="mt-5 max-w-[22rem] text-[1rem] leading-relaxed text-muted">
            How EyeOJob reads your email, what it keeps, and how you stay in control.
          </p>
        </div>

        <div className="border-t border-[#dde2e9]">
          {ITEMS.map((item) => {
            const isOpen = open === item.id;
            const btnId = `${base}-${item.id}-q`;
            const panelId = `${base}-${item.id}-a`;
            return (
              <div key={item.id} className="border-b border-[#dde2e9]">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink transition-colors hover:text-brand sm:py-6 sm:text-[1.125rem]"
                  >
                    {item.question}
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="accordion-panel"
                  data-open={isOpen}
                  inert={!isOpen}
                >
                  <div>
                    <div className="max-w-[44rem] space-y-3 pb-6 text-[1rem] leading-relaxed text-[#475569]">
                      {item.answer.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

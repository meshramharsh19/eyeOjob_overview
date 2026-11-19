import { PRIVACY_POINTS } from '../../data/privacy';

export function Privacy() {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="bg-paper py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="privacy-title" className="text-headline-sm text-ink">
            Your career data deserves care.
          </h2>
          <p className="text-lede mt-5 max-w-[30rem] text-muted">
            EyeOJob needs to read your email to do its job. Here is plainly what that means, and how you stay in
            control of it.
          </p>
        </div>

        <dl className="divide-y divide-[#dde2e9] border-y border-[#dde2e9]">
          {PRIVACY_POINTS.map((p) => (
            <div key={p.id} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:gap-8">
              <dt className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">{p.title}</dt>
              <dd className="text-[0.98rem] leading-relaxed text-[#475569]">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

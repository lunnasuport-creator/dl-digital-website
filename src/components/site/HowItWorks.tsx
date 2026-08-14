import { useI18n } from "@/lib/i18n";

export function HowItWorks() {
  const { t } = useI18n();

  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.nav.how}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight">
            {t.how.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{t.how.subtitle}</p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {t.how.steps.map((step, i) => (
            <li key={step.name} className="relative rounded-2xl border border-border bg-card p-7 shadow-soft">
              <span className="font-display text-4xl text-accent">{`0${i + 1}`}</span>
              <h3 className="mt-3 text-xl">{step.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 text-sm leading-relaxed text-muted-foreground">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="mt-0.5 shrink-0 text-foreground"
            aria-hidden
          >
            <path d="M3 6h18v12H3z M3 7l9 6 9-6" />
          </svg>
          {t.how.note}
        </p>
      </div>
    </section>
  );
}

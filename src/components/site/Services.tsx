import { useI18n } from "@/lib/i18n";

const icons = [
  "M4 5h16v14H4z M4 9h16",
  "M4 20l4-1 9-9-3-3-9 9zM14 5l3 3",
  "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18",
  "M12 3l7 4v6c0 4-3 6-7 8-4-2-7-4-7-8V7z",
  "M4 6h16v9H4z M8 19h8",
];

export function Services() {
  const { t } = useI18n();

  return (
    <section id="services" className="border-y border-border bg-surface py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.nav.services}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight">
            {t.services.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t.services.subtitle}
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item, i) => (
            <li
              key={item.name}
              className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors group-hover:border-accent">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d={icons[i % icons.length]} />
                </svg>
              </span>
              <h3 className="mt-5 text-xl">{item.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

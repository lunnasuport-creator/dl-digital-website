import { useI18n } from "@/lib/i18n";
import { portfolioProjects } from "./portfolio-projects";


export function Portfolio() {
  const { t } = useI18n();

  return (
    <section id="portfolio" className="border-y border-border bg-surface py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.nav.portfolio}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight">
            {t.portfolio.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t.portfolio.subtitle}
          </p>
        </div>

        <ul className="mt-12 grid gap-8">
          {t.portfolio.items.map((project, i) => {
            const meta = portfolioProjects[i % portfolioProjects.length]!;
            return (
              <li
                key={project.name}
                className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-soft lg:grid-cols-2"
              >
                <div className="bg-muted">
                  <img
                    src={meta.image}
                    alt={project.name}
                    loading="lazy"
                    width={1895}
                    height={900}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-col justify-center gap-4 p-8 md:p-11">
                  <p className="eyebrow">{project.meta}</p>
                  <h3 className="text-2xl md:text-3xl">{project.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{project.text}</p>
                  <a
                    href={meta.url || "#contact"}
                    {...(meta.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
                  >
                    {t.portfolio.view}
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </li>
            );
          })}

        </ul>
      </div>
    </section>
  );
}

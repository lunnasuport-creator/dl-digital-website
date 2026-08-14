import { useI18n } from "@/lib/i18n";

export function FinalCta() {
  const { t } = useI18n();

  return (
    <section className="border-y border-border bg-primary py-20 text-primary-foreground md:py-24">
      <div className="container-page text-center">
        <h2 className="mx-auto max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-[2.9rem]">
          {t.final.title}
        </h2>
        <a
          href="#contact"
          className="mt-9 inline-flex items-center justify-center rounded-full bg-background px-8 py-4 text-sm font-semibold text-foreground shadow-lift transition-transform hover:-translate-y-0.5"
        >
          {t.cta}
        </a>
      </div>
    </section>
  );
}

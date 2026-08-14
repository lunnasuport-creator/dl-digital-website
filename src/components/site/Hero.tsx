import heroImage from "@/assets/hero-devices.jpg";
import { useI18n } from "@/lib/i18n";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappHref } from "./whatsapp";


export function Hero() {
  const { t } = useI18n();

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] size-[38rem] rounded-full bg-accent/12 blur-3xl"
      />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="animate-rise">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1 className="mt-5 text-4xl leading-[1.08] sm:text-5xl lg:text-[3.65rem]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {t.hero.text}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lift transition-transform hover:-translate-y-0.5"
            >
              {t.cta}
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {t.hero.secondary}
            </a>
          </div>
          <a
            href={whatsappHref(t.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            <WhatsAppIcon className="size-4" />
            {t.whatsapp.cta}
          </a>

        </div>

        <div className="animate-rise [animation-delay:120ms]">
          <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-lift">
            <img
              src={heroImage}
              alt={t.hero.imageAlt}
              width={1280}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

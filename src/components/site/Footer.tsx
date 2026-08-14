import { useI18n } from "@/lib/i18n";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappHref } from "./whatsapp";


export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-background py-14">
      <div className="container-page flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl">DL Digital</p>
          <p className="mt-2 text-sm text-muted-foreground">{t.tagline}</p>
        </div>
        <div className="text-sm md:text-right">
          <p className="eyebrow">{t.footer.contact}</p>
          <a
            href="mailto:lunnasuport@gmail.com"
            className="mt-2 inline-block font-medium text-foreground underline-offset-4 hover:underline"
          >
            lunnasuport@gmail.com
          </a>
          <div className="mt-2">
            <a
              href={whatsappHref(t.whatsapp.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-foreground underline-offset-4 hover:underline md:justify-end"
            >
              <WhatsAppIcon className="size-4" />
              {t.whatsapp.footer}
            </a>
          </div>
        </div>
      </div>

      <div className="container-page mt-10 border-t border-border pt-6">
        <p className="text-xs text-muted-foreground">{t.footer.rights}</p>
      </div>
    </footer>
  );
}

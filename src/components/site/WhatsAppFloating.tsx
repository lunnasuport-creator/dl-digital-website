import { useI18n } from "@/lib/i18n";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappHref } from "./whatsapp";

export function WhatsAppFloating() {
  const { t } = useI18n();
  const label = t.whatsapp.floating;

  return (
    <a
      href={whatsappHref(t.whatsapp.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-card py-2.5 pl-2.5 pr-2.5 text-sm font-semibold text-foreground shadow-lift transition-all hover:-translate-y-0.5 hover:pr-4"
    >
      <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <WhatsAppIcon className="size-5" />
      </span>
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[14rem] group-hover:opacity-100 group-focus-visible:max-w-[14rem] group-focus-visible:opacity-100 sm:inline">
        {label}
      </span>
    </a>
  );
}

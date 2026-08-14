import { useState } from "react";
import { dictionaries, useI18n } from "@/lib/i18n";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappHref } from "./whatsapp";


type Errors = {
  name?: string;
  email?: string;
  business?: string;
  businessType?: string;
  services?: string;
  hasSite?: string;
  siteUrl?: string;
  message?: string;
};

const FORM_NAME = "dl-digital-lead";
const emailRe = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function normalizeUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function isValidUrl(value: string) {
  try {
    const url = new URL(normalizeUrl(value));
    return url.hostname.includes(".");
  } catch {
    return false;
  }
}

export function LeadForm() {
  const { t, lang } = useI18n();
  const L = t.lead;
  const en = dictionaries.en.lead;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [hasSite, setHasSite] = useState<"" | "yes" | "no">("");
  const [siteUrl, setSiteUrl] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const toggleService = (value: string) => {
    setServices((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value],
    );
  };

  const validate = () => {
    const next: Errors = {};
    if (!name.trim() || name.trim().length > 100) next.name = L.errors.name;
    if (!emailRe.test(email.trim()) || email.trim().length > 255) next.email = L.errors.email;
    if (!business.trim() || business.trim().length > 120) next.business = L.errors.business;
    if (!businessType) next.businessType = L.errors.businessType;
    if (services.length === 0) next.services = L.errors.service;
    if (!hasSite) next.hasSite = L.errors.hasSite;
    if (hasSite === "yes" && !isValidUrl(siteUrl)) next.siteUrl = L.errors.siteUrl;
    if (!message.trim() || message.trim().length > 2000) next.message = L.errors.message;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus("sending");

    const body = new URLSearchParams({
      "form-name": FORM_NAME,
      language: lang.toUpperCase(),
      name: name.trim(),
      email: email.trim(),
      business_name: business.trim(),
      business_type: businessType,
      services_needed: services.join(", "),
      has_website: hasSite === "yes" ? "Yes" : "No",
      website_url: hasSite === "yes" ? normalizeUrl(siteUrl) : "",
      message: message.trim(),
    });

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error("submit failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-xl border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/25";
  const labelCls = "block text-sm font-semibold text-foreground";

  if (status === "success") {
    return (
      <section id="contact" className="py-20 md:py-28">
        <div className="container-page">
          <div
            role="status"
            aria-live="polite"
            className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-10 text-center shadow-lift animate-rise"
          >
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/20">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M5 13l4 4 10-10" />
              </svg>
            </span>
            <h2 className="mt-6 text-3xl">{L.successTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{L.successText}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{t.nav.contact}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight">{L.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{L.text}</p>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{t.how.note}</p>
          <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.whatsapp.contactPrompt}
            </p>
            <a
              href={whatsappHref(t.whatsapp.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <WhatsAppIcon className="size-4" />
              {t.whatsapp.cta}
            </a>
          </div>
        </div>


        <form
          name={FORM_NAME}
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={onSubmit}
          noValidate
          className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-9"
        >
          <input type="hidden" name="form-name" value={FORM_NAME} />
          <input type="hidden" name="language" value={lang.toUpperCase()} />
          <p className="hidden">
            <label>
              Do not fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="lead-name">
                {L.name}
              </label>
              <input
                id="lead-name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
                autoComplete="name"
                className={`mt-2 ${field}`}
              />
              {errors.name && <p className="mt-1.5 text-sm text-destructive">{errors.name}</p>}
            </div>
            <div>
              <label className={labelCls} htmlFor="lead-email">
                {L.email}
              </label>
              <input
                id="lead-email"
                name="email"
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                maxLength={255}
                autoComplete="email"
                className={`mt-2 ${field}`}
              />
              {errors.email && <p className="mt-1.5 text-sm text-destructive">{errors.email}</p>}
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="lead-business">
                {L.business}
              </label>
              <input
                id="lead-business"
                name="business_name"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                required
                maxLength={120}
                autoComplete="organization"
                className={`mt-2 ${field}`}
              />
              {errors.business && (
                <p className="mt-1.5 text-sm text-destructive">{errors.business}</p>
              )}
            </div>
            <div>
              <label className={labelCls} htmlFor="lead-type">
                {L.businessType}
              </label>
              <select
                id="lead-type"
                name="business_type"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                required
                className={`mt-2 ${field}`}
              >
                <option value="">{L.select}</option>
                {L.businessTypes.map((label, i) => (
                  <option key={label} value={en.businessTypes[i] ?? label}>
                    {label}
                  </option>
                ))}
              </select>
              {errors.businessType && (
                <p className="mt-1.5 text-sm text-destructive">{errors.businessType}</p>
              )}
            </div>
          </div>

          <fieldset className="mt-6">
            <legend className={labelCls}>{L.service}</legend>
            <p className="mt-1 text-sm text-muted-foreground">{L.serviceHint}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {L.services.map((label, i) => {
                const value = en.services[i] ?? label;
                const checked = services.includes(value);
                return (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                      checked ? "border-ring bg-accent/10" : "border-input hover:bg-muted"
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="services_needed"
                      value={value}
                      checked={checked}
                      onChange={() => toggleService(value)}
                      className="size-4 accent-primary"
                    />
                    {label}
                  </label>
                );
              })}
            </div>
            {errors.services && (
              <p className="mt-1.5 text-sm text-destructive">{errors.services}</p>
            )}
          </fieldset>

          <fieldset className="mt-6">
            <legend className={labelCls}>{L.hasSite}</legend>
            <div className="mt-3 flex gap-2">
              {(
                [
                  ["yes", L.yes, "Yes"],
                  ["no", L.no, "No"],
                ] as const
              ).map(([key, label, value]) => (
                <label
                  key={key}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-3 text-sm transition-colors ${
                    hasSite === key ? "border-ring bg-accent/10" : "border-input hover:bg-muted"
                  }`}
                >
                  <input
                    type="radio"
                    name="has_website"
                    value={value}
                    checked={hasSite === key}
                    onChange={() => setHasSite(key)}
                    className="size-4 accent-primary"
                  />
                  {label}
                </label>
              ))}
            </div>
            {errors.hasSite && <p className="mt-1.5 text-sm text-destructive">{errors.hasSite}</p>}
          </fieldset>

          {hasSite === "yes" && (
            <div className="mt-5 animate-rise">
              <label className={labelCls} htmlFor="lead-url">
                {L.siteUrl}
              </label>
              <input
                id="lead-url"
                name="website_url"
                type="url"
                inputMode="url"
                placeholder="https://"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
                className={`mt-2 ${field}`}
              />
              {errors.siteUrl && <p className="mt-1.5 text-sm text-destructive">{errors.siteUrl}</p>}
            </div>
          )}

          <div className="mt-5">
            <label className={labelCls} htmlFor="lead-message">
              {L.message}
            </label>
            <textarea
              id="lead-message"
              name="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              maxLength={2000}
              className={`mt-2 ${field} resize-y`}
            />
            {errors.message && <p className="mt-1.5 text-sm text-destructive">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-7 w-full rounded-full bg-primary px-6 py-4 text-sm font-bold tracking-widest text-primary-foreground shadow-lift transition-transform hover:-translate-y-0.5 disabled:opacity-70"
          >
            {status === "sending" ? L.sending : L.submit}
          </button>

          {status === "error" && (
            <p role="alert" className="mt-3 text-center text-sm text-destructive">
              {L.errors.generic}
            </p>
          )}
          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            {L.privacy}
          </p>
        </form>
      </div>
    </section>
  );
}

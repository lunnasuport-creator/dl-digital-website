import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Portfolio } from "@/components/site/Portfolio";
import { LeadForm } from "@/components/site/LeadForm";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloating } from "@/components/site/WhatsAppFloating";
import { I18nProvider } from "@/lib/i18n";


const title = "DL Digital — Websites & Digital Presence for Small Businesses";
const description =
  "DL Digital creates professional websites, redesigns, Google presence and branding for small businesses in the United States. Request a free analysis.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <I18nProvider>
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Portfolio />
        <LeadForm />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloating />
    </I18nProvider>

  );
}

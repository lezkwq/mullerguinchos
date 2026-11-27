import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { FloatingContactBar } from "@/components/FloatingContactBar";
import { COMPANY } from "@/data/guinchos-muller";

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: COMPANY.name,
  description: "Serviços de guincho e transporte de veículos em Blumenau - SC.",
  telephone: "+55-47-99648-2648",
  areaServed: COMPANY.region,
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Johann Ohf, 3100 - Velha Central",
    addressLocality: "Blumenau",
    addressRegion: "SC",
    postalCode: "89046-116",
    addressCountry: "BR",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: String(COMPANY.reviewCount),
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guinchos Müller | Guincho e Transporte em Blumenau SC" },
      {
        name: "description",
        content:
          "Serviços de guincho e transporte de veículos em Blumenau - SC. Consulte a equipe Müller pelo WhatsApp (47) 99648-2648.",
      },
      {
        property: "og:title",
        content: "Guinchos Müller | Guincho e Transporte em Blumenau SC",
      },
      {
        property: "og:description",
        content: "Serviços de guincho e transporte de veículos em Blumenau - SC.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA) }}
      />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CtaBannerSection />
        <ReviewsSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingContactBar />
    </div>
  );
}

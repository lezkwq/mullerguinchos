import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { FloatingContactBar } from "@/components/FloatingContactBar";
import { COMPANY } from "@/data/guinchos-muller";
import heroImage from "@/assets/muller-hero-desktop.jpg";

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.name,
  description: "Serviço de guincho e transporte de veículos em Blumenau - SC.",
  telephone: "+55-47-99648-2648",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Johann Ohf, 3100 - Velha Central",
    addressLocality: "Blumenau",
    addressRegion: "SC",
    postalCode: "89046-116",
    addressCountry: "BR",
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guinchos Müller | Guincho e Transporte de Veículos em Blumenau" },
      {
        name: "description",
        content:
          "Guinchos Müller em Blumenau - SC. Serviço de guincho e transporte de veículos. Entre em contato pelo WhatsApp e consulte o atendimento.",
      },
      { property: "og:title", content: "Guinchos Müller | Blumenau - SC" },
      {
        property: "og:description",
        content:
          "Serviço de guincho e transporte de veículos em Blumenau. Consulte o atendimento com a Müller.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImage },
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
        <ServicesSection />
        <AboutSection />
        <CtaBannerSection />
        <ReviewsSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingContactBar />
    </div>
  );
}

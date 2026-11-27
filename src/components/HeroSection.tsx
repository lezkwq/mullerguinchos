import { CarFront, MapPin, Truck } from "lucide-react";
import mullerHero from "@/assets/muller-hero-desktop.jpg";
import mullerHeroMobile from "@/assets/muller-hero-mobile.jpg";
import { COMPANY, HERO_SERVICES } from "@/data/guinchos-muller";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const SERVICE_ICONS = {
  truck: Truck,
  carFront: CarFront,
  mapPin: MapPin,
} as const;

export function HeroSection() {
  return (
    <>
      <section id="inicio" className="relative w-full overflow-hidden bg-surface-black">
        <div className="relative flex min-h-[calc(100svh-4rem)] items-center">
          <img
            src={mullerHeroMobile}
            alt="Guincho da Müller transportando um veículo"
            fetchPriority="high"
            className="animate-hero-zoom absolute inset-0 h-full w-full object-cover object-center md:hidden"
          />
          <img
            src={mullerHero}
            alt="Guincho da Müller transportando um veículo"
            fetchPriority="high"
            className="animate-hero-zoom absolute inset-0 hidden h-full w-full object-cover object-[58%_55%] md:block"
          />
          <div className="hero-overlay absolute inset-0" aria-hidden="true" />

          <div className="relative z-10 w-full px-6 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-surface-black/65 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-primary uppercase backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                Guincho e transporte de veículos • Blumenau - SC
              </div>

              <div className="border-l-4 border-primary pl-4 sm:pl-5">
                <h1 className="text-3xl font-extrabold tracking-tight text-secondary-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                  GUINCHOS MÜLLER: GUINCHO E TRANSPORTE DE VEÍCULOS
                </h1>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary-foreground/90 sm:text-lg">
                Precisa de atendimento para seu veículo? Fale com a Müller pelo WhatsApp e consulte
                as opções para o seu caso.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand px-7 py-3.5 text-sm uppercase sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  CHAMAR NO WHATSAPP
                </a>
              </div>

              <p className="mt-6 flex items-center gap-2 text-xs font-medium text-secondary-foreground/80 sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{COMPANY.addressShort}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <aside
        aria-label="Serviços e atendimento"
        className="bg-primary px-5 py-9 text-primary-foreground sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xl font-extrabold tracking-wide uppercase sm:text-2xl">
            CONTE COM A MÜLLER
          </h2>
          <div className="mt-2.5 h-1 w-12 bg-surface-black" aria-hidden="true" />

          <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {HERO_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <li key={service.id} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface-black text-primary shadow-sm">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold leading-snug text-primary-foreground sm:text-base">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-snug text-primary-foreground/85 sm:text-sm">
                      {service.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      <section
        aria-label="Contato rápido"
        className="border-b border-border bg-background shadow-xs"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center text-base font-bold tracking-tight text-foreground sm:text-left sm:text-lg lg:text-xl">
            GUINCHOS MÜLLER: GUINCHO E TRANSPORTE DE VEÍCULOS EM BLUMENAU
          </p>
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand shrink-0 px-6 py-2.5 text-xs uppercase sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            CHAMAR NO WHATSAPP
          </a>
        </div>
      </section>
    </>
  );
}

import { ArrowUpRight, CarFront, MapPin, Truck } from "lucide-react";
import { COMPANY, SERVICES } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const SERVICE_ICONS = { truck: Truck, carFront: CarFront, mapPin: MapPin } as const;

export function ServicesSection() {
  return (
    <section id="servicos" className="services-section bg-surface-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Como a Müller pode ajudar</p>
            <h2 className="mt-3 max-w-2xl text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl">
              Transporte seguro começa com uma boa conversa.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Conte o que você precisa. A equipe confirma os detalhes e a disponibilidade com você.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <Reveal key={service.id} delayMs={index * 80}>
                <article className="service-card group h-full border border-border bg-card p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center bg-secondary text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.15em] text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-bold text-foreground">{service.title}</h3>
                  <p className="mt-2 min-h-16 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-wide text-secondary uppercase transition-colors group-hover:text-primary-hover"
                  >
                    Consultar pelo WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 bg-secondary px-6 py-5 text-white sm:flex-row sm:items-center sm:px-8">
          <p className="text-sm font-medium">
            Precisa levar seu veículo? Consulte o atendimento da Müller.
          </p>
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand rounded-sm px-5 py-3 text-xs uppercase"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar com a Müller
          </a>
        </div>
      </div>
    </section>
  );
}

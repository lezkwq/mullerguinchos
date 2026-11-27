import { ArrowUpRight, CarFront, MapPin, Truck } from "lucide-react";
import operationPhoto from "@/assets/muller-operacao-transporte.jpg";
import { COMPANY, SERVICES } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const SERVICE_ICONS = { truck: Truck, carFront: CarFront, mapPin: MapPin } as const;

export function ServicesSection() {
  return (
    <section id="servicos" className="services-section bg-surface-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="grid gap-5 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-7">
            <p className="eyebrow">Guincho e transporte</p>
            <h2 className="mt-3 max-w-3xl text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              O cuidado com o veículo começa no caminho.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground md:col-span-5 md:pb-1">
            Conte à Müller o que você precisa. A equipe confirma os detalhes e a disponibilidade
            para o seu atendimento.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          <Reveal className="lg:col-span-5">
            <figure className="service-photo relative aspect-[4/5] overflow-hidden bg-secondary">
              <img
                src={operationPhoto}
                alt="Caminhão azul da Müller transportando veículos em uma plataforma"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface-black/90 via-surface-black/55 to-transparent px-5 pt-16 pb-5 text-sm font-semibold text-white sm:px-6 sm:pb-6">
                Transporte de veículos
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col lg:col-span-7">
            <div className="border-t border-border">
              {SERVICES.slice(0, 2).map((service) => {
                const Icon = SERVICE_ICONS[service.icon];
                return (
                  <Reveal key={service.id}>
                    <article className="service-row grid gap-4 border-b border-border py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:py-7">
                      <span className="flex h-12 w-12 items-center justify-center bg-secondary text-primary sm:h-14 sm:w-14">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                          {service.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {service.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-auto pt-6">
              <div className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary-hover"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-foreground">Em Blumenau - SC</p>
                    <p className="mt-1 text-sm text-muted-foreground">{COMPANY.address}</p>
                  </div>
                </div>
                <a
                  href={COMPANY.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 text-xs font-bold tracking-wide text-secondary uppercase hover:text-primary-hover"
                >
                  Ver no mapa <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand mt-6 min-h-12 rounded-sm px-6 py-3 text-sm uppercase"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Consultar atendimento
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

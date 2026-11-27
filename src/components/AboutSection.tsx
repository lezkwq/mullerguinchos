import { ArrowUpRight, MapPin, Star } from "lucide-react";
import { COMPANY } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function AboutSection() {
  return (
    <section id="sobre" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-12">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">Guinchos Müller, Blumenau</p>
          <h2 className="mt-3 max-w-2xl text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Cuidado com o seu veículo, do primeiro contato ao transporte.
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              A Guinchos Müller é uma empresa de transporte em Blumenau - SC, com serviço de guincho
              e transporte de veículos.
            </p>
            <p>
              Cada solicitação começa com uma conversa. Informe o veículo, onde ele está e o
              destino. A equipe ajuda a confirmar os detalhes e a disponibilidade para o
              atendimento.
            </p>
          </div>
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand mt-7 rounded-sm px-6 py-3 text-sm uppercase"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar com a Müller
          </a>
        </Reveal>

        <Reveal delayMs={100} className="lg:col-span-5">
          <div className="about-panel relative overflow-hidden bg-secondary p-7 text-white sm:p-9">
            <div
              className="absolute top-0 right-0 h-28 w-28 translate-x-8 -translate-y-8 rotate-45 border border-white/10"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-center gap-2 text-primary">
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                <span className="text-xs font-bold tracking-[0.16em] uppercase">
                  Avaliação no Google
                </span>
              </div>
              <p className="mt-4 text-5xl font-extrabold tracking-tight">
                {COMPANY.rating}
                <span className="ml-2 text-xl text-white/55">/ 5</span>
              </p>
              <p className="mt-2 text-sm text-white/65">
                Com base em {COMPANY.reviewCount} avaliações
              </p>
              <div className="my-7 h-px bg-white/15" />
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">Estamos em Blumenau</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{COMPANY.address}</p>
                </div>
              </div>
              <a
                href={COMPANY.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-xs font-bold tracking-wide text-primary uppercase hover:text-white"
              >
                Abrir no Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

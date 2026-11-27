import { ArrowUpRight, MapPin } from "lucide-react";
import { COMPANY } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="about-section overflow-hidden bg-secondary py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-12 md:items-center lg:gap-16 lg:px-12">
        <Reveal className="md:col-span-7">
          <p className="eyebrow eyebrow-light">A empresa</p>
          <h2 className="mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Transporte de veículos com atendimento direto em Blumenau.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            A Guinchos Müller trabalha com serviço de guincho e transporte de veículos. Cada pedido
            é conversado com a equipe, que confirma as informações e a disponibilidade para o
            trajeto solicitado.
          </p>
        </Reveal>

        <Reveal delayMs={100} className="md:col-span-5">
          <div className="about-location border-l-2 border-primary pl-6 sm:pl-8">
            <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Base em</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Blumenau<span className="text-primary">, SC</span>
            </p>
            <div className="mt-6 flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-white/75">{COMPANY.address}</p>
            </div>
            <a
              href={COMPANY.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 border border-white/30 px-4 py-2 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:border-primary hover:text-primary"
            >
              Abrir localização <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

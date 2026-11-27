import { Star } from "lucide-react";
import { COMPANY } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function AboutSection() {
  return (
    <section id="sobre" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground uppercase sm:text-3xl lg:text-4xl">
            SOBRE A MÜLLER
          </h2>
          <div className="mx-auto mt-3.5 h-1 w-14 bg-primary" aria-hidden="true" />
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl">
          <Reveal className="space-y-4 text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p className="font-medium text-foreground">
              A Guinchos Müller oferece serviços de guincho e transporte de veículos em Blumenau -
              SC. Para consultar o atendimento, fale com a equipe e conte o que você precisa.
            </p>
            <p>
              Informe onde o veículo está, o destino e os detalhes do transporte para que a equipe
              possa orientar você.
            </p>
            <p>
              A empresa está localizada no bairro Velha Central. A disponibilidade e as condições do
              serviço podem ser confirmadas diretamente com a Müller.
            </p>
            <p>
              A avaliação média no Google é de {COMPANY.rating} estrelas, com {COMPANY.reviewCount}
              avaliações.
            </p>
          </Reveal>
          <Reveal delayMs={100} className="mt-7 text-center">
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand px-7 py-3 text-sm uppercase"
            >
              <WhatsAppIcon className="h-5 w-5" />
              FALAR COM A MÜLLER
            </a>
          </Reveal>
        </div>

        {/* Section 5: Trust Indicators (split yellow / dark charcoal block matching reference) */}
        <Reveal delayMs={150} className="mt-14">
          <div className="grid grid-cols-1 overflow-hidden rounded-lg shadow-md sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center bg-primary px-6 py-9 text-center text-primary-foreground sm:py-10">
              <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">GUINCHO</span>
              <span className="mt-2 text-xs font-semibold tracking-wider uppercase sm:text-sm">
                Consulte o atendimento para o seu veículo
              </span>
            </div>

            <div className="flex flex-col items-center justify-center bg-surface-charcoal px-6 py-9 text-center text-secondary-foreground sm:py-10">
              <div className="mb-2 flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                {COMPANY.rating} ESTRELAS
              </span>
              <span className="mt-2 text-xs font-medium text-secondary-foreground/85 sm:text-sm">
                Nota no Google • {COMPANY.reviewCount} avaliações
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

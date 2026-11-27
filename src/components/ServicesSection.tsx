import { MapPin, MessageCircle, Route } from "lucide-react";
import { COMPANY } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const HOW_TO_REQUEST = [
  {
    title: "Chame no WhatsApp",
    description: "Você fala diretamente com a equipe da Müller.",
    icon: MessageCircle,
  },
  {
    title: "Envie sua localização",
    description: "Conte onde o carro está e para onde precisa ser levado.",
    icon: MapPin,
  },
  {
    title: "Combine o atendimento",
    description: "A equipe confirma as informações e orienta os próximos passos.",
    icon: Route,
  },
];

export function ServicesSection() {
  return (
    <section
      id="como-pedir"
      className="border-t border-border bg-surface-light py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-primary-hover uppercase">
            GUINCHO E TRANSPORTE DE VEÍCULOS EM BLUMENAU
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            PRECISA DE AJUDA? É SÓ CHAMAR.
          </h2>
          <div className="mx-auto mt-3.5 h-1 w-14 bg-primary" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Mande uma mensagem com os detalhes do veículo e receba orientação da equipe Müller.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOW_TO_REQUEST.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delayMs={index * 80}>
                <article className="h-full rounded-lg border border-border bg-card p-6 shadow-sm">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8 text-center">
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand px-7 py-3.5 text-sm uppercase sm:text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            CHAMAR NO WHATSAPP
          </a>
        </Reveal>
      </div>
    </section>
  );
}

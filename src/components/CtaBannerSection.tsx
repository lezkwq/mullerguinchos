import { MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function CtaBannerSection() {
  return (
    <section
      aria-label="Solicitar reboque pelo WhatsApp"
      className="w-full overflow-hidden bg-surface-charcoal"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-center bg-surface-charcoal px-6 py-12 text-secondary-foreground sm:px-10 lg:col-span-5 lg:px-12 xl:px-14">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
              PRECISA DE UM GUINCHO? FALE COM A MÜLLER.
            </h2>
            <div className="mt-4 h-1 w-14 bg-primary" aria-hidden="true" />
            <p className="mt-5 text-sm leading-relaxed text-secondary-foreground/85 sm:text-base">
              Envie sua localização e o destino pelo WhatsApp para consultar o atendimento para o
              seu veículo.
            </p>
            <div className="mt-8">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-brand px-6 py-3 text-xs uppercase sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                CHAMAR NO WHATSAPP
              </a>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col items-start justify-center gap-5 bg-primary px-6 py-10 text-primary-foreground sm:px-10 lg:col-span-7 lg:px-14">
          <div className="flex items-center gap-2 text-sm font-bold tracking-wider uppercase">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            Atendimento em Blumenau - SC
          </div>
          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center gap-3 text-2xl font-extrabold tracking-tight sm:text-4xl"
          >
            <Phone className="h-6 w-6 shrink-0" aria-hidden="true" />
            {COMPANY.phoneDisplay}
          </a>
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-surface-black bg-surface-black px-6 py-3 text-sm font-bold tracking-wider text-primary uppercase transition-colors hover:bg-surface-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <WhatsAppIcon className="h-5 w-5" />
            CHAMAR NO WHATSAPP
          </a>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Phone } from "lucide-react";
import { COMPANY } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function CtaBannerSection() {
  return (
    <section
      aria-label="Fale com a Guinchos Müller"
      className="cta-band overflow-hidden bg-secondary text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-12 md:items-center lg:px-12 lg:py-16">
        <Reveal className="md:col-span-7">
          <p className="eyebrow eyebrow-light">Conte com a Müller</p>
          <h2 className="mt-3 max-w-2xl text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
            Precisa transportar seu veículo? Fale com a Müller.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            Diga o que você precisa e consulte o atendimento pelo WhatsApp.
          </p>
        </Reveal>
        <Reveal delayMs={80} className="flex flex-col items-start gap-4 md:col-span-5 md:items-end">
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand rounded-sm px-6 py-3.5 text-sm uppercase"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chamar no WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-primary"
          >
            <Phone className="h-4 w-4" aria-hidden="true" /> {COMPANY.phoneDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

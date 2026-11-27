import { MapPin, MoveDown } from "lucide-react";
import desktopPhoto from "@/assets/muller-hero-desktop.jpg";
import mobilePhoto from "@/assets/muller-hero-mobile.jpg";
import { COMPANY } from "@/data/guinchos-muller";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-label="Guinchos Müller em Blumenau"
      className="hero relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-surface-black md:items-center"
    >
      <picture className="absolute inset-0 -z-20 block h-full w-full">
        <source media="(max-width: 767px)" srcSet={mobilePhoto} />
        <img
          src={desktopPhoto}
          alt="Caminhão plataforma da Guinchos Müller transportando um veículo"
          fetchPriority="high"
          className="hero-photo h-full w-full object-contain md:object-cover"
        />
      </picture>
      <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-20 sm:px-8 sm:pb-16 md:pb-20 lg:px-12">
        <div className="max-w-3xl text-white">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/85 uppercase sm:text-sm">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            Guinchos Müller <span className="text-primary">/</span> Blumenau - SC
          </p>
          <h1 className="mt-5 max-w-3xl text-[2.35rem] leading-[1.04] font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
            Precisou de guincho? <span className="text-primary">Conte com a Müller.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-lg">
            Serviço de guincho e transporte de veículos em Blumenau. Fale com a equipe e consulte o
            atendimento para o seu veículo.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand rounded-sm px-6 py-3.5 text-sm uppercase sm:px-7"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 px-1 py-3 text-sm font-semibold text-white/90 transition-colors hover:text-primary"
            >
              Conheça os serviços <MoveDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-7 flex items-center gap-2 text-xs font-medium text-white/75 sm:text-sm">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            {COMPANY.region}
          </p>
        </div>
      </div>
      <div className="hero-index absolute right-8 bottom-8 hidden items-center gap-3 text-[10px] tracking-[0.22em] text-white/80 uppercase lg:flex">
        <span>01</span>
        <span className="h-px w-10 bg-white/50" aria-hidden="true" />
        <span>Guincho e transporte</span>
      </div>
    </section>
  );
}

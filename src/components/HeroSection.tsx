import desktopPhoto from "@/assets/muller-hero-desktop.jpg";
import mobilePhoto from "@/assets/muller-hero-mobile.jpg";
import { COMPANY } from "@/data/guinchos-muller";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-label="Guinchos Müller em Blumenau"
      className="hero relative isolate flex items-end overflow-hidden bg-surface-black md:items-center"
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
          <h1 className="max-w-3xl text-[2.6rem] leading-[1.02] font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
            Precisou de guincho? <span className="block text-primary">Conte com a Müller.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            Serviço de guincho e transporte de veículos em Blumenau. Fale com a equipe e consulte o
            atendimento para o seu veículo.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand min-h-14 rounded-sm px-7 py-4 text-sm uppercase sm:px-8"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Instagram, MapPin, Navigation, Phone } from "lucide-react";
import { COMPANY, NAV_ITEMS } from "@/data/guinchos-muller";
import { GuinchosMullerLogo } from "@/components/GuinchosMullerLogo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function Footer() {
  return (
    <footer
      id="contato"
      className="border-t border-white/10 bg-surface-black pb-20 text-white md:pb-0"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3 lg:gap-14 lg:px-12 lg:py-16">
        <div>
          <GuinchosMullerLogo size="lg" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Serviço de guincho e transporte de veículos em Blumenau - SC. Consulte o atendimento com
            a equipe.
          </p>
          <a
            href={COMPANY.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/75 hover:text-primary"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" /> Instagram
          </a>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Navegação</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-white/65 transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
            Fale com a Müller
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                {COMPANY.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{COMPANY.address}</span>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand rounded-sm px-4 py-2.5 text-xs uppercase"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={COMPANY.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-brand rounded-sm px-4 py-2.5 text-xs uppercase"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Google Maps
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-center text-xs text-white/45 sm:px-8 lg:px-12">
          © 2026 Guinchos Müller. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

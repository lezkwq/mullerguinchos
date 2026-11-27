import { ExternalLink, Star } from "lucide-react";
import { COMPANY, REVIEWS } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";

export function ReviewsSection() {
  return (
    <section id="avaliacoes" className="bg-surface-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <Reveal className="text-center">
          <p className="eyebrow">A experiência de quem avaliou</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Avaliações no Google
          </h2>
          <div className="mt-6 inline-flex flex-col items-center gap-1.5 border border-border bg-card px-6 py-4 shadow-xs">
            <div className="flex items-center gap-1" aria-label="Avaliação geral de 5,0 estrelas">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" aria-hidden="true" />
              ))}
            </div>
            <p className="text-base font-extrabold text-foreground sm:text-lg">
              {COMPANY.rating} de 5 estrelas
            </p>
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {COMPANY.reviewCount} avaliações
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.author} delayMs={index * 70}>
              <article className="flex h-full min-h-48 flex-col justify-between border border-border bg-card p-6">
                {review.text ? (
                  <blockquote className="text-sm leading-relaxed text-muted-foreground">
                    “{review.text}”
                  </blockquote>
                ) : (
                  <p className="text-sm italic text-muted-foreground">
                    Sem comentário textual disponível.
                  </p>
                )}
                <p className="mt-6 border-t border-border pt-4 text-xs font-bold tracking-wide text-foreground">
                  {review.author}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-9 text-center">
          <a
            href={COMPANY.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-brand rounded-sm px-6 py-3 text-xs uppercase sm:text-sm"
          >
            Consultar no Google <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

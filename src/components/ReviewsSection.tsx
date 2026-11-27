import { ExternalLink, Star } from "lucide-react";
import { COMPANY, REVIEWS } from "@/data/guinchos-muller";
import { Reveal } from "@/components/Reveal";

export function ReviewsSection() {
  return (
    <section id="avaliacoes" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-14 lg:px-12">
        <Reveal className="md:col-span-4">
          <p className="eyebrow">Opiniões no Google</p>
          <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl">
            A confiança aparece nas avaliações.
          </h2>
          <div className="mt-7 flex items-end gap-3">
            <span className="text-6xl leading-none font-extrabold tracking-tight text-secondary sm:text-7xl">
              {COMPANY.rating}
            </span>
            <span className="pb-1 text-sm text-muted-foreground">/ 5</span>
          </div>
          <div
            className="mt-3 flex items-center gap-1"
            aria-label="Avaliação geral de 5,0 estrelas"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
            ))}
            <span className="ml-2 text-xs text-muted-foreground">
              {COMPANY.reviewCount} avaliações
            </span>
          </div>
          <a
            href={COMPANY.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-brand mt-7 rounded-sm px-5 py-3 text-xs uppercase"
          >
            Ver no Google <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="md:col-span-8">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.author} delayMs={index * 80}>
              <article className="review-quote border-t border-border py-7 sm:py-9">
                <blockquote className="max-w-3xl text-base leading-relaxed font-medium text-foreground sm:text-lg lg:text-xl">
                  “{review.text}”
                </blockquote>
                <p className="mt-5 text-xs font-bold tracking-[0.12em] text-muted-foreground uppercase">
                  {review.author}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

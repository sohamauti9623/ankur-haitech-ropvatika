import Reveal from "./Reveal";
import { reviews, business } from "@/lib/site";
import { StarIcon } from "./icons";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon
          key={i}
          className={`h-4 w-4 ${i < count ? "text-gold" : "text-forest/15"}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Rating summary */}
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald">
              Loved by visitors
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-forest text-balance sm:text-5xl">
              Rated {business.rating.toFixed(1)} by the people who plant here
            </h2>
            <div className="mt-7 flex items-center gap-4 rounded-3xl bg-forest p-6 text-ivory shadow-soft">
              <p className="font-display text-6xl font-semibold text-gold-soft">
                {business.rating.toFixed(1)}
              </p>
              <div>
                <Stars count={4} />
                <p className="mt-2 text-sm text-ivory/75">
                  Based on {business.reviewCount} Google reviews
                </p>
              </div>
            </div>
            <p className="mt-6 text-base leading-relaxed text-forest/65">
              &ldquo;One of the biggest &amp; most popular nurseries in
              Latur.&rdquo; Real words from real growers who visit before every
              planting season.
            </p>
          </Reveal>

          {/* Review cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {reviews.map((r, i) => (
              <Reveal
                key={r.name}
                delay={i * 90}
                className={i === 0 ? "sm:col-span-2" : ""}
              >
                <figure className="flex h-full flex-col rounded-3xl border border-forest/8 bg-ivory p-6 shadow-soft">
                  <Stars count={r.rating} />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-forest/80">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-forest/8 pt-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald font-display text-lg font-semibold text-ivory">
                      {r.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-forest">{r.name}</p>
                      <p className="text-xs text-bark">
                        {r.meta} · {r.date}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

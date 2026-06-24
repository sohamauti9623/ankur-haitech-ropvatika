import Image from "next/image";
import Reveal from "./Reveal";
import { collection } from "@/lib/site";
import { ArrowIcon } from "./icons";

export default function Collection() {
  return (
    <section id="collection" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald">
            What we grow
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-forest text-balance sm:text-5xl">
            A collection for every garden &amp; farm
          </h2>
          <p className="mt-5 text-lg text-forest/70">
            From fragrant blooms to prized sandalwood — explore a few of the
            hundreds of varieties waiting at the nursery.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {collection.map((plant, i) => (
            <Reveal
              key={plant.name}
              delay={(i % 3) * 90}
              className={plant.featured ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
            >
              <article
                className={`group relative h-full overflow-hidden rounded-3xl bg-forest shadow-soft transition-all duration-500 hover:shadow-lift ${
                  plant.featured ? "min-h-[26rem] lg:min-h-[34rem]" : "min-h-[22rem]"
                }`}
              >
                <Image
                  src={plant.image}
                  alt={plant.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/55 to-transparent" />

                {plant.featured && (
                  <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">
                    ★ Our specialty
                  </span>
                )}

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    {plant.category}
                  </span>
                  <h3 className="mt-1.5 flex items-baseline gap-2 font-display text-2xl font-semibold text-ivory">
                    {plant.name}
                    {plant.hindi && (
                      <span className="font-deva text-base font-normal text-mist">
                        {plant.hindi}
                      </span>
                    )}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory/80">
                    {plant.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href="#visit"
            className="group inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-pine"
          >
            Visit to see the full collection
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

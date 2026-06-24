import Image from "next/image";
import { business, stats, HERO_IMAGE } from "@/lib/site";
import { StarIcon, PinIcon, ArrowIcon, PhoneIcon } from "./icons";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-dvh w-full overflow-hidden">
      {/* Background image */}
      <Image
        src={HERO_IMAGE}
        alt="Ankur Haitech Ropvatika — rows of plants and saplings at the nursery"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/45 to-forest/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest/80 via-transparent to-transparent" />

      <div className="relative mx-auto flex min-h-dvh max-w-7xl flex-col justify-center px-5 pt-28 pb-16 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-soft/40 bg-forest/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-gold-soft backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {business.tagline}
          </span>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.98] text-ivory text-balance sm:text-6xl lg:text-7xl">
            Grow something
            <span className="block italic text-gold-soft">that lasts.</span>
          </h1>

          <p className="mt-3 font-deva text-2xl text-mist sm:text-3xl">
            {business.nameHi}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {business.blurb}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#collection"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest shadow-lift transition-all hover:bg-gold-soft"
            >
              Explore the collection
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 bg-ivory/10 px-7 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition-colors hover:bg-ivory/20"
            >
              <PhoneIcon className="h-4 w-4" />
              {business.phoneDisplay}
            </a>
          </div>

          {/* Rating + location chips */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-ivory/90">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon
                    key={i}
                    className={`h-4 w-4 ${i < 4 ? "text-gold" : "text-ivory/30"}`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">
                {business.rating.toFixed(1)} · {business.reviewCount} Google reviews
              </span>
            </div>
            <span className="hidden h-4 w-px bg-ivory/25 sm:block" />
            <div className="flex items-center gap-2 text-sm">
              <PinIcon className="h-4 w-4 text-gold-soft" />
              Khadgaon, Latur · Maharashtra
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="border-t border-ivory/15 bg-forest/40 backdrop-blur-md">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:px-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="px-2 py-5 text-center md:py-6">
                <dt className="font-display text-2xl font-semibold text-gold-soft sm:text-3xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs text-ivory/75 sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

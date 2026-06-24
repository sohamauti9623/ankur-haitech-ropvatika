import Image from "next/image";
import Reveal from "./Reveal";
import { business } from "@/lib/site";
import { SproutIcon } from "./icons";

const U = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export default function About() {
  return (
    <section id="about" className="relative bg-ivory py-24 sm:py-32">
      <div className="leaf-pattern absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Image stack */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src={U("1416879595882-3373a0480b5b", 900)}
              alt="Young plants growing in rows at the nursery"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-56 rounded-3xl bg-forest p-6 text-ivory shadow-lift sm:block">
            <SproutIcon className="h-8 w-8 text-gold-soft" />
            <p className="mt-3 font-display text-lg leading-snug">
              Home of Dhananjay Raut&apos;s Chandan saplings
            </p>
            <p className="mt-1 text-sm text-ivory/70">Shipped across India</p>
          </div>
          <div className="absolute -left-4 -top-6 hidden h-24 w-24 place-items-center rounded-2xl border border-gold/30 bg-cream text-center shadow-soft md:grid">
            <div>
              <p className="font-display text-2xl font-semibold text-forest">20+</p>
              <p className="text-[11px] uppercase tracking-wider text-bark">Years</p>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={120}>
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald">
            Rooted in Latur
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-forest text-balance sm:text-5xl">
            A nursery grown over a generation
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-forest/75">
            For years, {business.name} has been the place farmers, gardeners and
            families across the Latur region come to before they plant. What
            started as a love for green has grown into the area&apos;s largest
            living collection — flowers, fruit, ornamentals and trees.
          </p>
          <p className="mt-4 text-base leading-relaxed text-forest/65">
            Under owner {business.owner}, the nursery earned a name far beyond
            Latur for its Chandan (sandalwood) cultivation — saplings now planted
            on farms across the country. Every visitor leaves with healthy stock
            and honest advice on how to help it thrive.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "All kinds of flowers, plants & trees",
              "Sandalwood (Chandan) specialists",
              "Guidance for farmers & home gardens",
              "Healthy, well-rooted plants",
            ].map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-2xl bg-cream/70 px-4 py-3 text-sm font-medium text-forest"
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald text-ivory">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

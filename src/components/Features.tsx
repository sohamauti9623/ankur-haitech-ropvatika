import Reveal from "./Reveal";
import { features } from "@/lib/site";
import { iconMap } from "./icons";

export default function Features() {
  return (
    <section id="why" className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-soft">
              Why growers choose us
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl">
              More than plants — a partner in growing
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-lg leading-relaxed text-ivory/75">
              Farmers from across the district visit before planting season for a
              reason. Here&apos;s what keeps people coming back to {`Ankur Haitech`}.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = iconMap[f.icon as keyof typeof iconMap];
            return (
              <Reveal key={f.title} delay={i * 90}>
                <div className="group h-full rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-ivory/[0.07]">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/15 text-gold-soft transition-colors group-hover:bg-gold group-hover:text-forest">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-ivory">
                    {f.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/70">
                    {f.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
